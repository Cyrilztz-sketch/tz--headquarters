#!/usr/bin/env python3
"""TZ总部 minimal dispatcher (phase 2: Antigravity + WorkBuddy Code).

One task = one agent, one attempt, no retries, no polling, no automatic
fallback to another agent or to a paid model. Records every task in
ledger/tasks.jsonl with quota snapshots when the agent exposes them.
Node states live in ledger/nodes.json:
  可用 / 执行中 / 额度耗尽 / 需要登录 / 执行失败 / 等待验收 / 已完成 /
  暂时禁用 / 节点异常 / 能力受限 / 等待核查
Dispatch is refused while a node is in a protected state:
  额度耗尽 / 需要登录 / 暂时禁用 / 节点异常 / 能力受限
Workers run as the unprivileged `tzagent` user with HOME inside the
persistent workspace. Lightweight dispatch rule: prompts carry only the
task goal, necessary files, constraints and acceptance criteria — never
unrelated chat history.
"""
import argparse
import contextlib
import fcntl
import json
import os
import signal
import subprocess
import sys
import tempfile
import time
from datetime import datetime, timezone

ROOT = os.environ.get("TZ_DISPATCH_ROOT", "/home/hatch/workspace/tz-hq")
AGENT_HOME = os.environ.get("TZ_AGENT_HOME", f"{ROOT}/agent-home")
LEDGER = os.environ.get("TZ_DISPATCH_LEDGER", f"{ROOT}/ledger/tasks.jsonl")
NODES = os.environ.get("TZ_DISPATCH_NODES", f"{ROOT}/ledger/nodes.json")
LOCK = os.environ.get("TZ_DISPATCH_LOCK", f"{ROOT}/ledger/.lock")

AGENTS = {
    "antigravity": {
        "bin": os.environ.get("TZ_DISPATCH_BIN_ANTIGRAVITY", f"{ROOT}/bin/agy")},
    "workbuddy": {
        "bin": os.environ.get(
            "TZ_DISPATCH_BIN_WORKBUDDY",
            f"{ROOT}/workbuddy/node_modules/.bin/codebuddy")},
    "codex": {
        "bin": os.environ.get(
            "TZ_DISPATCH_BIN_CODEX",
            f"{ROOT}/codex/node_modules/.bin/codex")},
}
# Node states that must not be overwritten and that refuse new dispatch.
BLOCKED_STATES = ("额度耗尽", "需要登录", "暂时禁用", "节点异常", "能力受限")
PROTECTED_STATES = BLOCKED_STATES
QUOTA_MARKERS = ("RESOURCE_EXHAUSTED", "quota", "额度", "积分不足", "积分已用完")
DUPLICATE_BLOCKING_STATUSES = (
    "running", "succeeded", "failed", "timeout", "cancelled",
    "needs_review", "accepted", "acceptance_failed",
)

# V3.1: the independent verifier is Muse (the dispatcher operator).
# Log/acceptance text must name Muse; never attribute verification to a
# model that was not actually called (the HQ-MXZJ5XXZ-IDEM "Claude" log
# line was a write-back wording error, corrected with a record kept).
VERIFIER = "Muse"
TRIGGER_TYPES = ("auto_claim", "chat", "manual", "scheduled", "unknown")

LAST_LEDGER_BAD_LINES = 0
LEDGER_BAD_LINES = 0


def now_iso():
    return datetime.now(timezone.utc).astimezone().isoformat(timespec="seconds")


@contextlib.contextmanager
def file_lock(path=None):
    """Cross-process advisory lock shared by ledger and node updates."""
    path = LOCK if path is None else path
    parent = os.path.dirname(path)
    if parent:
        os.makedirs(parent, exist_ok=True)
    with open(path, "a+", encoding="utf-8") as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        try:
            yield
        finally:
            fcntl.flock(lock, fcntl.LOCK_UN)


def _read_ledger_unlocked():
    """Read JSONL, skipping malformed lines; returns (entries, bad, details)."""
    if not os.path.exists(LEDGER):
        return [], 0, []
    entries = []
    bad_lines = []
    with open(LEDGER, encoding="utf-8", errors="replace") as f:
        for lineno, raw in enumerate(f, 1):
            line = raw.strip()
            if not line:
                continue
            try:
                obj = json.loads(line)
            except (json.JSONDecodeError, ValueError) as e:
                bad_lines.append({"line": lineno, "error": str(e)[:200]})
                continue
            if not isinstance(obj, dict):
                bad_lines.append({"line": lineno, "error": "not a JSON object"})
                continue
            entries.append(obj)
    return entries, len(bad_lines), bad_lines


def ledger_entries_with_stats():
    global LAST_LEDGER_BAD_LINES, LEDGER_BAD_LINES
    entries, bad, details = _read_ledger_unlocked()
    LAST_LEDGER_BAD_LINES = bad
    LEDGER_BAD_LINES = bad
    if bad:
        print(f"WARNING: skipped {bad} corrupted line(s) in {LEDGER}",
              file=sys.stderr)
    stats = {
        "bad_lines": bad,
        "total_lines": len(entries) + bad,
        "details": details,
    }
    return entries, stats


def ledger_entries():
    entries, _ = ledger_entries_with_stats()
    return entries


def _append_ledger_unlocked(entry):
    parent = os.path.dirname(LEDGER)
    if parent:
        os.makedirs(parent, exist_ok=True)
    with open(LEDGER, "a", encoding="utf-8") as f:
        f.write(json.dumps(entry, ensure_ascii=False) + "\n")
        f.flush()
        os.fsync(f.fileno())


def append_ledger(entry):
    with file_lock():
        _append_ledger_unlocked(entry)


def load_nodes():
    if os.path.exists(NODES):
        try:
            with open(NODES, encoding="utf-8") as f:
                data = json.load(f)
            if isinstance(data, dict):
                return data
        except (json.JSONDecodeError, ValueError, OSError):
            return {}
    return {}


def _atomic_write_json(path, payload):
    parent = os.path.dirname(path) or "."
    os.makedirs(parent, exist_ok=True)
    fd, tmp = tempfile.mkstemp(
        prefix=f".{os.path.basename(path)}.", suffix=".tmp", dir=parent)
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as f:
            json.dump(payload, f, ensure_ascii=False, indent=2)
            f.flush()
            os.fsync(f.fileno())
        os.replace(tmp, path)
    except BaseException:
        try:
            os.unlink(tmp)
        except OSError:
            pass
        raise


def _update_node_state_locked(agent, state, note=None, extra=None):
    nodes = load_nodes()
    node = dict(nodes.get(agent, {}))
    node.update({"status": state, "updated_at": now_iso()})
    if note:
        node["note"] = note
    if extra:
        node.update(extra)
    nodes[agent] = node
    _atomic_write_json(NODES, nodes)
    return node


def set_node_state(agent, state, note=None, extra=None):
    with file_lock():
        return _update_node_state_locked(agent, state, note, extra)


def _norm_cwd(cwd):
    if not cwd:
        return ""
    return os.path.normpath(os.path.abspath(cwd))


def _latest_by_task(entries):
    latest = {}
    order = []
    for e in entries:
        tid = e.get("task_id")
        if not tid:
            continue
        if tid not in latest:
            order.append(tid)
        latest[tid] = e
    return latest, order


def _proc_start_ticks(pid):
    try:
        with open(f"/proc/{pid}/stat", encoding="utf-8", errors="replace") as f:
            data = f.read()
        rp = data.rfind(")")
        if rp == -1:
            return None
        fields = data[rp + 2:].split()
        # field 22 (starttime) is index 19 after pid/comm/state parsing.
        if len(fields) > 19:
            return int(fields[19])
    except (OSError, ValueError, TypeError):
        return None
    return None


def process_status(pid, expected_start_ticks=None):
    """Return 'alive', 'dead' or 'unknown' without guessing."""
    try:
        pid = int(pid)
    except (TypeError, ValueError):
        return "unknown"
    if pid <= 0:
        return "unknown"
    try:
        os.kill(pid, 0)
    except ProcessLookupError:
        return "dead"
    except PermissionError:
        return "unknown"
    except (OverflowError, ValueError):
        return "dead"
    except OSError:
        return "unknown"
    # The process exists; inspect /proc to reject zombies and PID reuse.
    try:
        with open(f"/proc/{pid}/stat", encoding="utf-8", errors="replace") as f:
            data = f.read()
    except FileNotFoundError:
        return "dead"
    except PermissionError:
        return "unknown"
    except OSError:
        return "alive"
    rp = data.rfind(")")
    if rp == -1:
        return "unknown"
    fields = data[rp + 2:].split()
    if not fields:
        return "unknown"
    if fields[0] in ("Z", "X", "x"):
        return "dead"
    if expected_start_ticks is not None and len(fields) > 19:
        try:
            if int(fields[19]) != int(expected_start_ticks):
                return "unknown"
        except (TypeError, ValueError):
            pass
    return "alive"


def _agent_cmd(argv):
    if os.environ.get("TZ_DISPATCH_NO_RUNUSER"):
        return list(argv)
    return ["runuser", "-u", "tzagent", "--", "env",
            f"HOME={AGENT_HOME}", f"CODEX_HOME={AGENT_HOME}/.codex",
            "TERM=xterm",
            f"PATH={ROOT}/bin:{ROOT}/workbuddy/node_modules/.bin:"
            "/opt/hatch-image/bin:/usr/local/bin:/usr/bin:/bin"] + list(argv)


def run_as_agent(argv, cwd, timeout):
    # stdin=DEVNULL: codex exec otherwise waits for additional stdin input
    # and never starts the turn (observed 2026-12-22, TZ-0005 timeout).
    return subprocess.run(_agent_cmd(argv), cwd=cwd, capture_output=True,
                          text=True, timeout=timeout, stdin=subprocess.DEVNULL)


_ORIGINAL_RUN_AS_AGENT = run_as_agent


def quota_snapshot(agent, cwd):
    """Best-effort quota readback; unknown stays unknown, never estimated."""
    if agent in ("workbuddy", "codex"):
        # No verified non-interactive quota query; filled in from the
        # official profile/usage page or CLI session when available.
        return {"status": "unknown", "captured_at": now_iso(),
                "error": "no non-interactive quota query verified yet"}
    try:
        r = run_as_agent([AGENTS[agent]["bin"], "usage", "--json"],
                         cwd=cwd, timeout=60)
        text = (r.stdout or "").strip()
        if r.returncode == 0 and text:
            try:
                return {"status": "ok", "captured_at": now_iso(),
                        "data": json.loads(text)}
            except json.JSONDecodeError:
                return {"status": "ok_text", "captured_at": now_iso(),
                        "data": text[:4000]}
        return {"status": "unknown", "captured_at": now_iso(),
                "error": (r.stderr or r.stdout or "").strip()[:500]}
    except Exception as e:  # noqa: BLE001 - record, never crash the ledger
        return {"status": "unknown", "captured_at": now_iso(),
                "error": f"{type(e).__name__}: {e}"[:500]}


def build_argv(agent, args):
    binary = AGENTS[agent]["bin"]
    if agent == "antigravity":
        argv = [binary, "-p", args.prompt, "--output-format", "json",
                "--mode", args.mode]
    elif agent == "codex":
        sandbox = {"accept-edits": "workspace-write", "auto": "workspace-write",
                   "plan": "read-only"}[args.mode]
        argv = [binary, "exec", "--json", "--skip-git-repo-check",
                "-s", sandbox, "-C", args.cwd,
                "-c", 'approval_policy="never"']
        if args.model:
            argv += ["-m", args.model]
        if args.effort:
            argv += ["-c", f'model_reasoning_effort="{args.effort}"']
        argv += [args.prompt]
        return argv
    else:  # workbuddy
        mode = {"accept-edits": "acceptEdits", "auto": "auto",
                "plan": "plan"}[args.mode]
        argv = [binary, "-p", args.prompt, "--output-format", "json",
                "--permission-mode", mode]
        if args.max_turns:
            argv += ["--max-turns", str(args.max_turns)]
    if args.model:
        argv += ["--model", args.model]
    if args.effort:
        effort = args.effort
        if agent == "workbuddy" and effort == "none":
            effort = "minimal"
        argv += ["--effort", effort]
    return argv


def _summary(entry):
    return {k: entry.get(k) for k in
            ("task_id", "agent", "status", "node_status",
             "started_at", "ended_at", "duration_s", "model")}


def _write_log(path, content):
    if content is None:
        content = ""
    if isinstance(content, bytes):
        content = content.decode("utf-8", errors="replace")
    with open(path, "w", encoding="utf-8") as f:
        f.write(content)


def _warn_bad_lines(bad):
    if bad:
        print(f"WARNING: skipped {bad} corrupted line(s) in {LEDGER}",
              file=sys.stderr)


def _record_final(entry, agent, state, note):
    with file_lock():
        entries, _, _ = _read_ledger_unlocked()
        latest = None
        for e in entries:
            if e.get("task_id") == entry.get("task_id"):
                latest = e
        if latest and latest.get("status") == "cancelled":
            # A concurrent cancel wins; keep the task marked cancelled while
            # still recording the child's final exit data.
            entry = dict(entry)
            entry["status"] = "cancelled"
            entry["node_status"] = latest.get("node_status", "等待核查")
            entry["cancelled_at"] = latest.get("cancelled_at")
            entry["child_status"] = latest.get("child_status")
            entry["note"] = "task cancelled; child exit recorded"
            _append_ledger_unlocked(entry)
            return
        _append_ledger_unlocked(entry)
        nodes = load_nodes()
        node = dict(nodes.get(agent, {}))
        node.update({"status": state, "updated_at": now_iso(), "note": note})
        nodes[agent] = node
        _atomic_write_json(NODES, nodes)


def cmd_dispatch(args):
    cwd_key = _norm_cwd(args.cwd)
    idem = getattr(args, "idempotency_key", None)
    argv = build_argv(args.agent, args)
    proc = None
    spawn_error = None

    with file_lock():
        entries, bad, _ = _read_ledger_unlocked()
        _warn_bad_lines(bad)

        # Same idempotency key: return the existing task, never re-execute.
        if idem:
            existing_tid = None
            for e in entries:
                if e.get("idempotency_key") == idem and e.get("task_id"):
                    existing_tid = e.get("task_id")
                    break
            if existing_tid:
                existing = None
                for e in entries:
                    if e.get("task_id") == existing_tid:
                        existing = e
                print(json.dumps(_summary(existing or {
                    "task_id": existing_tid, "status": "unknown"}),
                    ensure_ascii=False))
                return 0

        # Same task, one agent, one attempt: refuse duplicates outright.
        for e in entries:
            if e.get("task_id") == args.task_id and e.get("status") in (
                    DUPLICATE_BLOCKING_STATUSES):
                print(f"REFUSED: task {args.task_id} already recorded with "
                      f"status={e.get('status')}; duplicate dispatch is not "
                      "allowed.", file=sys.stderr)
                return 2

        nodes = load_nodes()
        node = nodes.get(args.agent, {})
        if node.get("status") in BLOCKED_STATES:
            print(f"REFUSED: node {args.agent} is {node['status']}"
                  f" ({node.get('note', '')}); no dispatch, no auto-retry, "
                  "no fallback to another agent.", file=sys.stderr)
            return 3

        # One running write task (mode != plan) per cwd; plan tasks are
        # read-only and may run in parallel with each other and with writes.
        if args.mode != "plan":
            latest, _ = _latest_by_task(entries)
            for tid, e in latest.items():
                if tid == args.task_id:
                    continue
                if e.get("status") != "running":
                    continue
                if e.get("mode", "accept-edits") == "plan":
                    continue
                if _norm_cwd(e.get("cwd")) == cwd_key:
                    print(f"REFUSED: cwd {args.cwd} already has running write "
                          f"task {tid} (agent={e.get('agent')}, "
                          f"mode={e.get('mode', 'accept-edits')}); wait for "
                          "it or use --mode plan.", file=sys.stderr)
                    return 4

        try:
            if run_as_agent is _ORIGINAL_RUN_AS_AGENT:
                # Start the real worker before registering so its PID is in
                # the running record; still inside the lock for atomicity.
                cmd = _agent_cmd(argv)
                try:
                    proc = subprocess.Popen(
                        cmd, cwd=args.cwd, stdout=subprocess.PIPE,
                        stderr=subprocess.PIPE, text=True,
                        stdin=subprocess.DEVNULL)
                    pid = proc.pid
                    ticks = _proc_start_ticks(pid)
                except OSError as e:
                    spawn_error = e
                    pid = os.getpid()
                    ticks = _proc_start_ticks(pid)
            else:
                # Test/embedded override of run_as_agent.
                pid = os.getpid()
                ticks = _proc_start_ticks(pid)
            entry = {
                "task_id": args.task_id,
                "task": args.prompt,
                "agent": args.agent,
                # V3.1 real trigger + segmented timing. Unknown stays
                # unknown; never infer auto-claim from task status.
                "trigger_type": getattr(args, "trigger", None) or "unknown",
                "claimed_at": now_iso(),
                "created_at": getattr(args, "created_at", None),
                "verified_at": None,
                "verifier": VERIFIER,
                "started_at": now_iso(),
                "ended_at": None,
                "status": "running",
                "node_status": "执行中",
                "cwd": args.cwd,
                "mode": args.mode,
                "pid": pid,
                "pid_start_ticks": ticks,
                "idempotency_key": idem,
                "artifacts": [a for a in args.artifacts.split(",") if a],
                "acceptance": None,
                "model": args.model or "unknown",
                "quota_before": None,
                "quota_after": None,
                "attempts": 1,
            }
            # Atomic check + registration: the running record is appended
            # while the lock is still held so concurrent dispatchers see it.
            _append_ledger_unlocked(entry)
            node = dict(node)
            node.update({"status": "执行中", "updated_at": now_iso(),
                         "note": f"task {args.task_id}"})
            nodes[args.agent] = node
            _atomic_write_json(NODES, nodes)
        except BaseException:
            if proc is not None and proc.poll() is None:
                try:
                    proc.kill()
                    proc.communicate(timeout=2)
                except Exception:  # noqa: BLE001
                    pass
            raise

    # Quota snapshot is best-effort and may run an external command; keep it
    # outside the registration lock.
    entry["quota_before"] = quota_snapshot(args.agent, args.cwd)

    log_dir = os.path.join(ROOT, "logs")
    os.makedirs(log_dir, exist_ok=True)
    log_out = os.path.join(log_dir, f"{args.task_id}.stdout.json")
    log_err = os.path.join(log_dir, f"{args.task_id}.stderr.log")
    started = time.time()
    try:
        if spawn_error is not None:
            raise spawn_error
        if proc is not None:
            try:
                stdout, stderr = proc.communicate(timeout=args.timeout)
                r = subprocess.CompletedProcess(
                    cmd, proc.returncode, stdout, stderr)
            except subprocess.TimeoutExpired:
                proc.kill()
                out, err = proc.communicate()
                raise subprocess.TimeoutExpired(
                    cmd, args.timeout, output=out, stderr=err)
        else:
            r = run_as_agent(argv, cwd=args.cwd, timeout=args.timeout)
        stdout = getattr(r, "stdout", "") or ""
        stderr = getattr(r, "stderr", "") or ""
        _write_log(log_out, stdout)
        _write_log(log_err, stderr)
        entry["exit_code"] = r.returncode
        entry["status"] = "succeeded" if r.returncode == 0 else "failed"
        if r.returncode != 0:
            entry["failure_reason"] = (stderr or stdout or "").strip()[-1000:]
        try:
            env = json.loads(stdout)
            if isinstance(env, dict):
                for key in ("model", "model_name", "modelName"):
                    if env.get(key):
                        entry["model"] = env[key]
                        break
                if env.get("usage"):
                    entry["usage"] = env["usage"]
                if env.get("total_cost_usd") is not None:
                    entry["reported_cost"] = env["total_cost_usd"]
        except Exception:  # noqa: BLE001
            pass
    except subprocess.TimeoutExpired as e:
        entry["status"] = "timeout"
        entry["failure_reason"] = f"exceeded {args.timeout}s; not retried"
        _write_log(log_out, e.stdout)
        _write_log(log_err, e.stderr)
    except Exception as e:  # noqa: BLE001 - always close the running record
        if proc is not None and proc.poll() is None:
            try:
                proc.kill()
                proc.communicate(timeout=2)
            except Exception:  # noqa: BLE001
                pass
        entry["status"] = "failed"
        entry["exit_code"] = None
        entry["failure_reason"] = f"{type(e).__name__}: {e}"[:1000]
        _write_log(log_out, "")
        _write_log(log_err, entry["failure_reason"])
    entry["ended_at"] = now_iso()
    entry["duration_s"] = round(time.time() - started, 1)
    entry["quota_after"] = quota_snapshot(args.agent, args.cwd)
    entry["logs"] = {"stdout": log_out, "stderr": log_err}

    if entry["status"] == "succeeded":
        entry["node_status"] = "等待验收"
        _record_final(entry, args.agent, "等待验收",
                      f"task {args.task_id}")
    elif any(m in (entry.get("failure_reason") or "") for m in QUOTA_MARKERS):
        entry["node_status"] = "额度耗尽"
        _record_final(entry, args.agent, "额度耗尽",
                      f"task {args.task_id} quota error; no auto-retry")
    else:
        entry["node_status"] = "执行失败"
        _record_final(entry, args.agent, "执行失败",
                      f"task {args.task_id}")
    print(json.dumps(_summary(entry), ensure_ascii=False))
    return 0 if entry["status"] == "succeeded" else 1


def cmd_accept(args):
    """Record Muse's independent acceptance; node returns to 可用/已完成.

    Protected node states (quota exhausted, login required, disabled,
    abnormal, capability limited) are never overwritten.
    """
    with file_lock():
        _append_ledger_unlocked({
            "task_id": args.task_id,
            "status": "accepted" if args.ok else "acceptance_failed",
            "accepted_at": now_iso(),
            "verified_at": now_iso(),
            "verifier": VERIFIER,
            "agent": args.agent,
            "acceptance": args.result,
        })
        nodes = load_nodes()
        cur = nodes.get(args.agent, {})
        if cur.get("status") in PROTECTED_STATES:
            print(f"acceptance recorded for {args.task_id}")
            print(f"WARNING: node {args.agent} is {cur.get('status')}; "
                  "protected state kept.", file=sys.stderr)
            return 0
        node = dict(cur)
        node.update({
            "status": "可用" if args.ok else "执行失败",
            "updated_at": now_iso(),
            "note": f"task {args.task_id} acceptance recorded",
        })
        nodes[args.agent] = node
        _atomic_write_json(NODES, nodes)
    print(f"acceptance recorded for {args.task_id}")
    return 0


def cmd_recover(args):
    """Check running records; mark unconfirmable/dead ones for review.

    Never re-dispatches automatically.
    """
    task_filter = getattr(args, "task_id", None)
    checked = 0
    alive = []
    needs_review = []
    with file_lock():
        entries, bad, _ = _read_ledger_unlocked()
        _warn_bad_lines(bad)
        latest, _ = _latest_by_task(entries)
        for tid, e in latest.items():
            if task_filter and tid != task_filter:
                continue
            if e.get("status") != "running":
                continue
            checked += 1
            pid = None
            ticks = None
            for prev in entries:
                if prev.get("task_id") == tid and prev.get("pid") is not None:
                    pid = prev.get("pid")
                    ticks = prev.get("pid_start_ticks")
            st = process_status(pid, ticks) if pid is not None else "unknown"
            if st == "alive":
                alive.append(tid)
                continue
            if st == "dead":
                reason = "process no longer alive"
            else:
                reason = "cannot confirm process state (missing/unreadable pid)"
            rec = {
                "task_id": tid,
                "agent": e.get("agent"),
                "cwd": e.get("cwd"),
                "mode": e.get("mode"),
                "started_at": e.get("started_at"),
                "pid": pid,
                "status": "needs_review",
                "node_status": "等待核查",
                "review_status": "等待核查",
                "recovered_at": now_iso(),
                "ended_at": now_iso(),
                "reason": reason,
                "auto_retry": False,
                "note": f"{reason}; waiting for manual review, no redispatch",
            }
            _append_ledger_unlocked(rec)
            needs_review.append(tid)
            agent = e.get("agent")
            if agent:
                nodes = load_nodes()
                node = dict(nodes.get(agent, {}))
                if node.get("status") == "执行中" and (
                        not node.get("note") or tid in str(node.get("note"))):
                    node.update({"status": "等待核查", "updated_at": now_iso(),
                                 "note": f"task {tid} waiting for review"})
                    nodes[agent] = node
                    _atomic_write_json(NODES, nodes)
    print(json.dumps({"checked": checked, "alive": alive,
                      "needs_review": needs_review}, ensure_ascii=False))
    return 0


def _terminate_pid(pid, expected_start_ticks=None):
    """Send SIGTERM once and report the child state truthfully."""
    if pid is None:
        return "等待核查"
    st = process_status(pid, expected_start_ticks)
    if st == "dead":
        return "未运行"
    if st == "unknown":
        return "等待核查"
    if int(pid) == os.getpid():
        # Never signal the process executing cancel itself.
        return "仍在运行"
    try:
        os.kill(int(pid), signal.SIGTERM)
    except ProcessLookupError:
        return "未运行"
    except PermissionError:
        return "等待核查"
    except (OverflowError, ValueError, OSError):
        return "等待核查"
    deadline = time.time() + 1.0
    while time.time() < deadline:
        if process_status(pid, expected_start_ticks) == "dead":
            return "已终止"
        time.sleep(0.05)
    st2 = process_status(pid, expected_start_ticks)
    if st2 == "dead":
        return "已终止"
    if st2 == "alive":
        return "仍在运行"
    return "等待核查"


def cmd_cancel(args):
    """Mark a running task cancelled and record the child process state."""
    with file_lock():
        entries, bad, _ = _read_ledger_unlocked()
        _warn_bad_lines(bad)
        matching = [e for e in entries if e.get("task_id") == args.task_id]
        if not matching:
            print(f"REFUSED: task {args.task_id} not found", file=sys.stderr)
            return 2
        latest = matching[-1]
        if latest.get("status") == "cancelled":
            print(f"task {args.task_id} already cancelled")
            return 0
        if latest.get("status") != "running":
            print(f"REFUSED: task {args.task_id} is not running "
                  f"(status={latest.get('status')}); cannot cancel.",
                  file=sys.stderr)
            return 2
        pid = None
        ticks = None
        agent = getattr(args, "agent", None)
        cwd = None
        started_at = None
        for e in matching:
            if e.get("pid") is not None:
                pid = e.get("pid")
                ticks = e.get("pid_start_ticks")
            if e.get("agent"):
                agent = e.get("agent")
            if e.get("cwd"):
                cwd = e.get("cwd")
            if e.get("started_at"):
                started_at = e.get("started_at")
        child_status = _terminate_pid(pid, ticks)
        node_status = "等待核查" if child_status == "等待核查" else "可用"
        entry = {
            "task_id": args.task_id,
            "agent": agent,
            "cwd": cwd,
            "started_at": started_at,
            "pid": pid,
            "status": "cancelled",
            "node_status": node_status,
            "cancelled_at": now_iso(),
            "ended_at": now_iso(),
            "child_status": child_status,
            "child_process_status": child_status,
            "note": getattr(args, "reason", None) or "cancelled by operator",
        }
        _append_ledger_unlocked(entry)
        if agent:
            nodes = load_nodes()
            node = dict(nodes.get(agent, {}))
            if node.get("status") == "执行中" and (
                    not node.get("note") or args.task_id in str(node.get("note"))):
                if child_status in ("未运行", "已终止"):
                    node.update({"status": "可用", "updated_at": now_iso(),
                                 "note": f"task {args.task_id} cancelled"})
                    nodes[agent] = node
                    _atomic_write_json(NODES, nodes)
                elif child_status == "等待核查":
                    node.update({"status": "等待核查", "updated_at": now_iso(),
                                 "note": f"task {args.task_id} cancel child "
                                          "state unknown; waiting review"})
                    nodes[agent] = node
                    _atomic_write_json(NODES, nodes)
    print(json.dumps({
        "task_id": args.task_id, "status": "cancelled",
        "child_status": child_status,
    }, ensure_ascii=False))
    return 0


def cmd_nodes(_args):
    print(json.dumps(load_nodes(), ensure_ascii=False, indent=2))
    return 0


def main():
    ap = argparse.ArgumentParser(description="TZ总部 minimal dispatcher")
    sub = ap.add_subparsers(dest="cmd")
    d = sub.add_parser("dispatch")
    d.add_argument("--task-id", required=True)
    d.add_argument("--agent", required=True, choices=sorted(AGENTS))
    d.add_argument("--cwd", required=True)
    d.add_argument("--prompt", required=True)
    d.add_argument("--model", default=None)
    d.add_argument("--effort", default=None,
                   choices=["none", "low", "medium", "high", "xhigh", "max"])
    d.add_argument("--mode", default="accept-edits",
                   choices=["accept-edits", "auto", "plan"])
    d.add_argument("--timeout", type=int, default=900)
    d.add_argument("--max-turns", type=int, default=None)
    d.add_argument("--artifacts", default="",
                   help="comma-separated expected artifact paths (relative to cwd)")
    d.add_argument("--idempotency-key", default=None,
                   help="same key returns the existing task instead of re-running")
    d.add_argument("--trigger", default="unknown", choices=TRIGGER_TYPES,
                   help="real claim trigger: auto_claim/chat/manual/scheduled/unknown")
    d.add_argument("--created-at", default=None,
                   help="task creation time (ISO) when known; queue wait is "
                        "measured separately from execution")
    a = sub.add_parser("accept")
    a.add_argument("--task-id", required=True)
    a.add_argument("--agent", required=True, choices=sorted(AGENTS))
    a.add_argument("--result", required=True)
    a.add_argument("--ok", action="store_true")
    sub.add_parser("nodes")
    r = sub.add_parser("recover")
    r.add_argument("--task-id", default=None)
    c = sub.add_parser("cancel")
    c.add_argument("--task-id", required=True)
    c.add_argument("--agent", default=None, choices=sorted(AGENTS))
    c.add_argument("--reason", default=None)
    args = ap.parse_args()
    if args.cmd == "dispatch":
        return cmd_dispatch(args)
    if args.cmd == "accept":
        return cmd_accept(args)
    if args.cmd == "nodes":
        return cmd_nodes(args)
    if args.cmd == "recover":
        return cmd_recover(args)
    if args.cmd == "cancel":
        return cmd_cancel(args)
    ap.print_help()
    return 2


if __name__ == "__main__":
    sys.exit(main())

#!/usr/bin/env python3
"""Export TZ总部 unified status data for the future visual Space.

All values come from real records (ledger/nodes.json + ledger/tasks.jsonl).
Anything not recorded is exported as "unknown" — never simulated.
"""
import json
import os
from datetime import datetime, timezone

ROOT = "/home/hatch/workspace/tz-hq"
NODES = f"{ROOT}/ledger/nodes.json"
LEDGER = f"{ROOT}/ledger/tasks.jsonl"

AGENT_META = {
    "muse": {"name": "Muse", "avatar": "muse", "role": "总调度"},
    "workbuddy": {"name": "WorkBuddy", "avatar": "workbuddy",
                  "role": "常规代码/测试/文档/数据整理（优先执行）"},
    "antigravity": {"name": "Antigravity", "avatar": "antigravity",
                    "role": "常规开发/功能实现/独立模块"},
    "codex": {"name": "Codex", "avatar": "codex",
              "role": "核心架构/复杂问题/关键审查/重要验收"},
}


def load_json(path, default):
    if os.path.exists(path):
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    return default


def main():
    nodes = load_json(NODES, {})
    tasks = []
    if os.path.exists(LEDGER):
        with open(LEDGER, encoding="utf-8") as f:
            for line in f:
                if line.strip():
                    tasks.append(json.loads(line))

    agents = []
    for key, meta in AGENT_META.items():
        node = nodes.get(key, {})
        # Ledger is append-only: keep only the latest entry per task_id
        # for status counting (running -> succeeded/failed/accepted...).
        latest = {}
        for t in tasks:
            if t.get("agent") == key and t.get("task_id"):
                latest[t["task_id"]] = t
        mine = list(latest.values())
        by_task = {}
        for t in tasks:
            if t.get("agent") == key and t.get("task_id"):
                by_task.setdefault(t["task_id"], []).append(t.get("status"))
        done_ids = [i for i, ss in by_task.items()
                    if "succeeded" in ss or "accepted" in ss]
        failed_ids = [i for i, ss in by_task.items()
                      if i not in done_ids and
                      any(s in ("failed", "timeout") for s in ss)]
        running = [t for t in mine if t.get("status") == "running"]
        agents.append({
            "id": key,
            "name": meta["name"],
            "avatar": meta["avatar"],
            "role": meta["role"],
            "online_status": node.get("status", "unknown"),
            "login_status": node.get("login_status", "unknown"),
            "quota_status": node.get("quota_status", node.get("status", "unknown")),
            "quota_source": node.get("quota_source", "unknown"),
            "quota_updated_at": node.get("quota_updated_at", node.get("updated_at", "unknown")),
            "quota_reset_at": node.get("reset_at", "unknown"),
            # V3.1 quota provenance; unknown stays unknown, local/cloud
            # WorkBuddy pools are never merged here.
            "quota_kind": node.get("quota_kind", "unknown"),
            "quota_valid_until": node.get("quota_valid_until", "unknown"),
            "plan": node.get("plan", "unknown"),
            "current_model": node.get("current_model", "unknown"),
            "current_task": running[-1]["task_id"] if running else None,
            "completed_tasks": len(done_ids),
            "failed_tasks": len(failed_ids),
            "note": node.get("note", ""),
        })

    task_rows = [{
        "task_id": t.get("task_id"),
        "agent": t.get("agent"),
        "status": t.get("status"),
        "node_status": t.get("node_status", "unknown"),
        "model": t.get("model", "unknown"),
        "trigger_type": t.get("trigger_type", "unknown"),
        "created_at": t.get("created_at"),
        "claimed_at": t.get("claimed_at"),
        "started_at": t.get("started_at"),
        "ended_at": t.get("ended_at"),
        "verified_at": t.get("verified_at"),
        "verifier": t.get("verifier", "unknown"),
        "duration_s": t.get("duration_s"),
        "artifacts": t.get("artifacts", []),
        "acceptance": t.get("acceptance"),
    } for t in tasks]

    out = {
        "generated_at": datetime.now(timezone.utc).astimezone().isoformat(timespec="seconds"),
        "agents": agents,
        "tasks": task_rows,
    }
    print(json.dumps(out, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()

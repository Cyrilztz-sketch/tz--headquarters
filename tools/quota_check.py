#!/usr/bin/env python3
"""额度自动核对：脚本实测可查成员，回写 ledger/nodes.json。
Antigravity: agy usage --json 实测。Codex/WorkBuddy/豆包/Muse 无非交互查询，
保留快照并标注来源时间，不虚构。"""
import json, subprocess, datetime, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
LEDGER = ROOT / "ledger" / "nodes.json"
now = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=8)))
nodes = json.loads(LEDGER.read_text(encoding="utf-8"))
# Antigravity 实测
try:
    out = subprocess.run(["runuser","-u","tzagent","--","env",
        f"HOME={ROOT}/agent-home", str(ROOT/"bin"/"agy"), "usage","--json"],
        capture_output=True, text=True, timeout=60)
    data = json.loads(out.stdout)
    bucket = data["command"]["data"]["groups"][0]["buckets"][0]
    frac, reset = bucket["remaining_fraction"], bucket["reset_time"]
    ag = nodes.setdefault("antigravity", {})
    ag.update(status="额度耗尽" if frac==0 else "可用",
        quota_status=f"周额度剩余{int(frac*100)}%",
        quota_source="agy usage --json 实测",
        quota_updated_at=now.isoformat(), updated_at=now.isoformat(),
        reset_at=reset)
    print(f"antigravity remaining={frac} reset={reset}")
except Exception as e:
    print(f"antigravity check failed: {e} (保留快照，标待核查)")
    nodes.setdefault("antigravity",{})["quota_status"]="待核查（查询失败）"
LEDGER.write_text(json.dumps(nodes, ensure_ascii=False, indent=2), encoding="utf-8")
print("ledger updated", now.isoformat())

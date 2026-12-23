#!/bin/bash
# TZ总部 bootstrap: recreate the unprivileged agent user and directory
# permissions after a VM replacement. Programs, agent HOME (login state),
# projects and the task ledger all live in this persistent workspace.
set -euo pipefail
ROOT=/home/hatch/workspace/tz-hq
id tzagent >/dev/null 2>&1 || useradd -u 1000 -M -d "$ROOT/agent-home" -s /bin/bash tzagent
chmod o+x /home/hatch /home/hatch/workspace
chmod 711 "$ROOT"
mkdir -p "$ROOT"/{bin,agent-home,projects,ledger,logs,tools,docs,downloads}
chown -R tzagent:tzagent "$ROOT/bin" "$ROOT/agent-home" "$ROOT/projects"
chmod 700 "$ROOT/agent-home"
chmod 755 "$ROOT/bin" "$ROOT/projects"
if [ -x "$ROOT/bin/agy" ]; then
  runuser -u tzagent -- env HOME="$ROOT/agent-home" "$ROOT/bin/agy" --version
else
  echo "agy binary missing; reinstall from https://antigravity.google/cli/install.sh --dir $ROOT/bin" >&2
  exit 1
fi

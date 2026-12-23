# 恢复指南（新对话 / 环境重启）

1. 先读本目录 PROJECT.md、STATUS.md、AGENTS.md、ROUTING.md，
   不要依赖完整历史对话。
2. 环境重建：运行 `tools/bootstrap.sh`（重建 tzagent 用户与权限，
   校验 agy 存在）。程序、登录态、账本都在本工作区，跨重启保留。
3. 查节点状态：`python3 tools/dispatch.py nodes`；
   查任务账本：`ledger/tasks.jsonl`（追加式，勿改历史行）。
4. 登录态验证（只读，不消耗额度）：
   - Antigravity：`agy login --status`、`agy usage --json`
   - WorkBuddy：官网「套餐与积分」页查积分；CLI 登录态在 agent-home/.codebuddy
   - Codex：`codex login status`
   以上均以 tzagent 身份、HOME=agent-home 运行，工作目录须在 tz-hq 内
   （Codex 会向上查找项目配置，勿在 /home/hatch 下以 tzagent 运行）。
5. 派发任务：`python3 tools/dispatch.py dispatch --task-id <唯一ID>
   --agent <antigravity|workbuddy|codex> --cwd <项目目录> --prompt <轻量提示>`
   验收后：`python3 tools/dispatch.py accept --task-id <ID> --agent <agent>
   --ok --result <验收结论>`。
6. 额度耗尽/需要登录节点会被调度器拒绝；等额度刷新或用户重新授权，
   不要自动重试、不要转交其他 Agent、不要切换付费模型。
7. 导出空间数据：`python3 tools/export_status.py`。

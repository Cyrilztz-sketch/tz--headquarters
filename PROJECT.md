# TZ总部

## 目标
多 Agent 协作管理系统：Muse 任总调度，指挥 Codex、Antigravity、WorkBuddy 等
AI 工具完成工作，最终通过 Muse 自定义空间可视化管理。优先利用已有订阅与
免费额度，减少 Codex 消耗，避免多 Agent 重复工作。

## 架构
- 调度层：Muse + `tools/dispatch.py`（任务账本 `ledger/tasks.jsonl`，
  节点状态 `ledger/nodes.json`，日志 `logs/`）。
- 执行层：各 Agent CLI 以普通用户 `tzagent`(uid 1000) 运行，
  HOME=`agent-home/`（登录态与配置持久化），程序装在工作区内。
- 交接方式：文件 + 账本，不传递聊天历史。同一任务一个 Agent、一次尝试。
- 未来界面：Muse 全栈空间读统一数据结构（见 `ledger/nodes.json` 与
  `tools/export_status.py` 输出），近实时轮询刷新。

## 进度
- 第一阶段（2026-12-22）：Antigravity CLI 接入并验收通过。
- 第二阶段（2026-12-22）：WorkBuddy Code CLI 接入，跨 Agent 文件交接验收通过。
- 第三阶段（进行中）：Codex CLI 接入、项目记忆、三节点调度、空间数据准备。
- 未接入：豆包、DeepSeek（无官方 Agent CLI）；本地电脑连接（SSH/Chrome 扩展）未开启。

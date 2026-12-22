# 统一数据接口

场景显示逻辑不直接依赖任何具体调度器。宿主通过数据适配层把自己的数据映射为核心输入；
数据源可切换：Muse 空间数据库 / Windows 本地 TZ 调度器 / Mac 本地 TZ 调度器 / 未来统一远程同步服务。

## 核心输入（src/office.ts）
```ts
interface OfficeMember {
  id: string;            // muse | codex | antigravity | workbuddy | doubao | deepseek
  name: string;
  status: string;        // 可用 | 执行中 | 额度耗尽 | 需要登录 | 等待验收 | 待接入 | 通道 | 未知
  busy: boolean;         // 真实执行中 → 打字/鼠标/思考动画
  awaiting: boolean;     // 等待验收 → 举手 + ✓
  failed?: boolean;      // 近期失败 → 红色 !
  completed?: boolean;   // 刚完成 → 庆祝 + 绿色 ✓
  inMeeting?: boolean;   // 多 Agent 实际协作 → 进入玻璃会议室
  bubble?: string;       // 本地预设气泡（基于真实状态，禁止调用大模型生成）
  stale?: boolean;       // 数据过期 → 待同步标记
}
interface OfficeStats {  // 数据墙
  todayDone; totalDone; running; awaiting; queued; availableMembers;
  runningProject: string; updatedLabel: string; availableNames: string;
}
```
董事长「张同舟」为虚拟形象，由核心内置渲染，不占额度、不接受派活。

## 标准任务/成员字段（各平台调度器同步时对齐）
项目ID、任务ID、任务名称、执行成员、执行设备（cloud|windows|mac）、当前状态
（queued|running|awaiting_acceptance|accepted|failed|cancelled|needs_check）、
当前步骤、总步骤数、步骤明细[{label,state:done|doing|todo|failed}]、
开始时间、最后更新时间、执行日志摘要、任务产物路径、异常信息、
额度文本及其来源/更新时间/刷新时间、当前模型、登录状态。
有真实步骤才显示百分比；禁止按时间推算虚假进度。

## 铁律（两端一致）
禁止模拟执行结果、虚构额度/在线状态；额度耗尽或需要登录禁止派发、不自动重试、不自动转交、
不切换付费模型；DeepSeek 必须标识为 WorkBuddy 模型通道；未接入成员灰化禁用；
动画/气泡/猫咪/昼夜全部本地逻辑，不消耗 Agent Token。

## V2.1 补充
- OfficeMember 新增可选 `title`（近景标签显示姓名+职务，远景仅姓名）。
- createOffice 第三参数可选 onCameraEvent：手动操作停巡查、长按跟随状态回调宿主 UI。
- OfficeHandle 新增 setLabelsVisible / exitFollow / debugState。
- 闲逛/猫咪/气泡等生活动画为核心本地表现，不回写宿主数据、不改变成员真实状态。

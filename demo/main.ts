// Standalone demo — DEMO DATA ONLY, clearly labelled, never touches the
// real ledger. Shows how any host (Windows/Mac TZ platform, plain web
// page) embeds the portable office core and feeds it OfficeMember[] /
// OfficeStats through its own data adapter.
import { createOffice, type OfficeMember } from "../src/office";

const members: OfficeMember[] = [
  { id: "muse", name: "Muse", title: "总经理", status: "可用", busy: true, awaiting: false, bubble: "正在协调演示任务。" },
  { id: "codex", name: "Codex", title: "技术总监", status: "可用", busy: true, awaiting: false, bubble: "正在检查代码。" },
  { id: "antigravity", name: "Antigravity", title: "高级开发工程师", status: "额度耗尽", busy: false, awaiting: false, bubble: "额度恢复后我再上班。" },
  { id: "workbuddy", name: "WorkBuddy", title: "综合执行工程师", status: "执行中", busy: true, awaiting: true, bubble: "报告已经整理好了！" },
  { id: "doubao", name: "豆包", title: "中文资料助理", status: "待接入", busy: false, awaiting: false, bubble: "我还没正式入职呢。" },
  { id: "deepseek", name: "DeepSeek", title: "逻辑分析师", status: "通道", busy: false, awaiting: false, bubble: "逻辑分析待命（WB通道）。" },
];
const box = document.getElementById("office")!;
const notice = document.getElementById("notice")!;
const office = createOffice(box, (id) => {
  notice.textContent = `点击了：${id}（演示版仅提示，真实平台在此打开详情/派活）`;
});
office.update(members, {
  todayDone: 2, totalDone: 4, running: 2, awaiting: 1, queued: 0,
  availableMembers: 4, runningProject: "演示项目（非真实数据）",
  updatedLabel: "演示数据", availableNames: "Muse · Codex · WorkBuddy",
});
office.setEnvironment("auto", "standard", true, false);
document.getElementById("patrol")!.addEventListener("click", () => office.setPatrol(true));
document.getElementById("home")!.addEventListener("click", () => office.resetView());
document.getElementById("working")!.addEventListener("click", () => office.focusWorking());
let night = false;
document.getElementById("night")!.addEventListener("click", () => {
  night = !night;
  office.setEnvironment(night ? "night" : "day", "standard", true, false);
});

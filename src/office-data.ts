// Data adapter layer: the ONLY place that knows about the Muse Space
// database shape. It maps server rows into the portable office core's
// input types (office.ts), so a future Windows/Mac TZ platform can feed
// the same scene from its own scheduler by implementing this mapping
// against the standard fields (project/task/member/device/steps/log/
// artifacts/error/quota-source) without touching scene or characters.
import type { ApiResponse } from "./api";
import type { api } from "./api";
import type { OfficeMember, OfficeStats } from "./office";

export type SpaceState = ApiResponse<typeof api, "getState">;
export type SpaceMember = SpaceState["members"][number];
export type SpaceTask = SpaceState["tasks"][number];

export const STALE_MS = 60 * 60 * 1000;

export function isStale(lastSyncAt: string | null, now = Date.now()): boolean {
  if (!lastSyncAt) return true;
  const t = new Date(lastSyncAt).getTime();
  return Number.isNaN(t) || now - t > STALE_MS;
}

function bubbleFor(m: SpaceMember, state: SpaceState, active?: SpaceTask): string {
  const { stats } = state;
  switch (m.id) {
    case "muse":
      if (stats.awaiting > 0) return `还有${stats.awaiting}项任务等待验收。`;
      if (stats.running > 0) return `正在协调${stats.running}个任务。`;
      if (stats.queued > 0) return `有${stats.queued}个任务待领取。`;
      return "办公室运转正常。";
    case "codex":
      return active?.status === "running" ? "正在检查代码。"
        : active?.status === "awaiting_acceptance" ? "审查完成，请验收。"
        : "等待核心与疑难任务。";
    case "antigravity":
      return m.status === "额度耗尽" ? "额度恢复后我再上班。"
        : active ? "正在写新功能。" : "常规开发交给我。";
    case "workbuddy":
      return active?.status === "awaiting_acceptance" ? "报告已经整理好了！"
        : active?.status === "running" ? "正在处理任务，马上好。"
        : "随时可以开工。";
    case "doubao":
      return "我还没正式入职呢。";
    case "deepseek":
      return active ? "经WorkBuddy通道分析中。" : "逻辑分析待命（WB通道）。";
    default:
      return "";
  }
}

export function toOfficeMembers(state: SpaceState, now = Date.now()): OfficeMember[] {
  const stale = isStale(state.lastSyncAt, now);
  const collabRunning = state.tasks.filter(
    (t) => t.mode === "collab" && t.status === "running");
  const meetingIds = new Set(
    collabRunning.length >= 2 ? collabRunning.map((t) => t.memberId) : []);
  return state.members
    .filter((m) => m.id !== "reserved")
    .map((m) => {
      const mine = state.tasks.filter((t) => t.memberId === m.id);
      const active = mine.find((t) =>
        ["running", "awaiting_acceptance", "queued"].includes(t.status));
      const latest = mine[0];
      const recentMs = latest
        ? now - new Date(latest.endedAt ?? latest.updatedAt).getTime()
        : Infinity;
      const completed = !active && latest?.status === "accepted" && recentMs < 10 * 60 * 1000;
      const failed = !active && m.status !== "额度耗尽"
        && latest?.status === "failed" && recentMs < 6 * 60 * 60 * 1000;
      const awaiting = active?.status === "awaiting_acceptance";
      return {
        id: m.id,
        name: m.name,
        title: m.title,
        status: awaiting && m.status === "可用" ? "等待验收" : m.status,
        busy: active?.status === "running" || m.status === "执行中",
        awaiting,
        failed,
        completed,
        inMeeting: meetingIds.has(m.id),
        bubble: failed ? "刚才的任务出问题了。" : bubbleFor(m, state, active),
        stale: stale && !["待接入", "预留"].includes(m.status),
      };
    });
}

export function toOfficeStats(
  state: SpaceState,
  updatedLabel: string,
): OfficeStats {
  const runningTask = state.tasks.find((t) => t.status === "running")
    ?? state.tasks.find((t) => t.status === "awaiting_acceptance")
    ?? state.tasks.find((t) => t.status === "queued");
  const project = runningTask
    ? state.projects.find((p) => p.id === runningTask.projectId)
    : undefined;
  return {
    todayDone: state.stats.todayDone,
    totalDone: state.stats.totalDone,
    running: state.stats.running,
    awaiting: state.stats.awaiting,
    queued: state.stats.queued,
    availableMembers: state.stats.availableMembers,
    runningProject: project?.name ?? "暂无进行中项目",
    updatedLabel,
    availableNames: state.members
      .filter((m) => m.status === "可用" || m.status === "通道")
      .map((m) => m.name)
      .join(" · "),
  };
}

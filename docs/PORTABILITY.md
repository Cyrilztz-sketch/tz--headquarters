# 可移植性核查与接入说明（2026-12-22 实测）

## 核查结论
- Muse 空间前端源码位于工作区 `~/workspace/ts-spaces/tzzong-bu/client/src/`，可完整读取与导出（本包即由此导出）。
- 办公室核心 `office.ts` 只 import `three`，不引用 Muse SDK、空间数据库或私有接口；已用打包工具在 Muse 环境外构建独立演示版（demo/，含 Three.js，0.59MB），普通浏览器可直接打开——**跨平台运行已实测成立，不是假设**。
- 全部模型/贴图为程序化生成（Canvas 纹理 + Three.js 几何体），无外部素材版权问题，可合法复用；Three.js 为 MIT 许可，许可证随包附带。
- 限制：Muse 空间外壳（派活表单、任务/项目/成员页、服务端动作、数据库）依赖 Muse 平台（@hatch/space-sdk、空间数据库、桥接唤起），**不可直接移植**到 Windows；电脑端需用自己的 UI 与调度器对接核心。核心与外壳的边界即 `office.ts` + 数据适配层。

## Muse 专属依赖清单（仅外壳，核心不用）
@hatch/space-sdk（动作/数据库/桥接）、空间 SQLite（app.db）、ctx.agent.spawnTask 桥接唤起、
React/TanStack Query/lucide-react（外壳 UI，可替换为任意框架）。

## Windows TZ 平台接入步骤（交给电脑端 Codex）
1. 复制 `src/office.ts` 到电脑端项目，`npm i three@0.180.0`。
2. 按 DATA-INTERFACE.md 写适配器：把 Windows 调度器的成员/任务/额度映射为 OfficeMember[]/OfficeStats，设备字段填 `windows`。
3. 布局：左 18% 成员、中央 62% 办公室、右 20% 进度/异常、底部项目/任务/派活/日志/设置；点击回调 id 打开对应详情。
4. 状态变化时调用 `office.update(...)`（建议 2–5 秒轮询本地调度器或事件推送；禁止为刷新调用大模型）。
5. 画质按机器性能选 high/standard/eco；全屏用容器 requestFullscreen。

## 维护说明
- 改场景/人物/动画只改 `office.ts`，两端同步同一文件，避免分叉。
- 改数据来源只改各自适配层，不动核心。
- 新增成员：在核心 LOOK/SEATS 增加形象与工位，适配层输出对应 id；未接入前保持灰化。
- 旧版恢复：Muse 空间 V1 备份在 `~/workspace/tz-hq/backups/tzzong-bu-v1-2026-12-22/`。

## V2.1 更新（2026-12-22）
- 核心新增 CameraRig（镜头数学，可单测）、导航网格+A*、人物关节状态机；仍只依赖 three。
- 独立演示版已用 V2.1 核心重新打包（demo/office-demo.js，0.62MB），手势与空间版一致。
- 自动测试 tests/camera-nav.test.ts 覆盖锚点缩放/平移/旋转/寻路；iPhone 真机多点触控待用户验收。
- V2.0 备份：tz-hq/backups/tzzong-bu-v2.0-2026-12-22/ 与 pre-v21 压缩包。

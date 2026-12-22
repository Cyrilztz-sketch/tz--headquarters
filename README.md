# TZ总部办公室核心 V2.1（可移植源码包）

同一套 3D 微缩办公室同时服务于：电脑端 TZ 平台（主工作平台）与手机端 Muse 空间（移动查看/远程管理）。
两端共用场景、人物、动画、品牌视觉与任务状态映射，仅布局与画质不同。

## 目录
- `src/office.ts` — 办公室核心：3D 场景、人物模型与状态动画、家具装饰、猫咪与趣味互动（吉他/咖啡机/街机）、昼夜灯光、镜头控制 V2.1（单指平移、双指锚点缩放/旋转/俯仰、双击聚焦、长按跟随、滚轮锚点缩放、WASD、遮挡淡化、远近标签）、人物关节动画（走路/起立/落座/工作/休息）与 A* 寻路避障、数据墙、TZ 品牌标识。**唯一运行时依赖：three**，不依赖 Muse 数据库、私有接口或运行环境。
- `src/office-data.ts` — 数据适配层示例（Muse 空间版）：把宿主数据映射为核心输入类型。Windows/Mac 平台照此写自己的适配器即可。
- `demo/` — 独立演示版：`index.html` + 已打包的 `office-demo.js`（含 Three.js），双击或用任意静态服务器打开即可在普通电脑浏览器运行。**使用明确标注的演示数据，不连接、不污染真实账本。**
- `docs/DATA-INTERFACE.md` — 统一数据接口说明。
- `docs/PORTABILITY.md` — 可移植性核查结论、Muse 专属依赖清单、Windows 接入说明与维护说明。

## 本地运行演示
直接用浏览器打开 `demo/index.html`（无需安装）。或：
`npx serve demo` 后访问提示地址。

## 在自己的项目中使用核心
```bash
npm install three@0.180.0
npm install -D typescript @types/three
```
```ts
import { createOffice } from "./src/office";
const office = createOffice(document.getElementById("office")!, (id) => {
  // id: 成员 id / chairman / meeting / datawall / cat-cream / cat-british
  //     / guitar / coffee / arcade / rest / reserved
});
office.update(members, stats);            // 真实状态驱动人物动作
office.setEnvironment("auto", "standard", true, false); // 昼夜/画质/环境动画/音效
office.setPatrol(true);                   // 自动巡查（手动操作自动停止）
office.setLabelsVisible(true);            // 人物标签开关
office.exitFollow();                      // 退出长按跟随
office.focusWorking();                    // 聚焦工作中员工
office.resetView(); office.dispose();
```

## 依赖与版本
- three 0.180.0（MIT，许可证见 demo/THREE-LICENSE.txt）
- 核心源码 TypeScript 5.6+，目标 ES2022；无其他运行时依赖，无外部贴图/模型文件（全部程序化生成，可合法复用）。
- Muse 空间外壳（非核心）另用 React 19.2.5 / @tanstack/react-query 5.100.10 / lucide-react / drizzle-orm 0.45.2 / zod 4.4.3，见 PORTABILITY.md。

## 布局约定（双端）
- 手机竖屏：状态栏 → 3D 办公室（首屏约 50%）→ 当前进度 → 员工卡片 → 统计。
- 电脑横屏：左约 18% 成员/状态/额度，中央约 62% 大型 3D 办公室，右约 20% 任务进度/步骤/异常，底部项目/任务/派活/日志/设置入口；支持全屏沉浸、鼠标旋转、滚轮缩放、点击人物、镜头聚焦；适配 1080P/2K/4K 与常见笔记本（核心按容器尺寸自适应，画质三档按性能选择）。

## V2.1 变更（2026-12-22）
- 镜头：地图式手势。单指拖动=平移（地面点跟手）；双指张合以双指中点射线锚点缩放（电吉他/猫咪放大后仍在指尖附近）；双指旋转转视角、双指上下滑调俯仰；双指松开一指无跳动续平移；双击聚焦；长按人物跟随；电脑左键平移/右键旋转/滚轮按指针缩放/WASD/Esc/R。阻尼+惯性、缩放/俯仰/边界限制、防入地、地面圆盘防空白。
- 遮挡：玻璃边框减细、反射降低；墙/玻璃/书柜/隔断位于镜头与焦点之间自动淡化；标签远景姓名、近景姓名+职务，防重叠与边缘裁切，可隐藏。
- 人物：头/躯干/上臂/前臂/大腿/小腿独立关节；真实迈步（步频与移速匹配）、起立/落座过渡、打字/鼠标/思考/伸懒腰、喝水/手机/文件、庆祝/举手待验收；状态变化走过去（休息区↔工位、会议室），不再滑行/瞬移。
- 寻路：导航网格 + A*（二叉堆），避开桌椅、玻璃隔断（真实门洞）、沙发、会议桌、书柜、咖啡站等；禁止穿墙穿桌。
- 生活感（纯本地、不耗 Token、不改账本）：Codex 喝咖啡/思考、WorkBuddy 整理文件、Muse 巡视/看板、Antigravity 额度耗尽玩街机/买零食、董事长弹吉他/沙发休息/看窗外；猫咪对角步态、伸懒腰、舔爪、睡觉、跳沙发/猫爬架、短距离跟随董事长；员工路过猫咪停下互动。低频错开，最多两人同时闲逛；环境动画开关可关。
- 性能：远处人物降频姿态更新、遮挡检测限频且仅镜头移动时、后台暂停、省电档保留。
- 自动测试：`tests/camera-nav.test.ts`（锚点缩放误差<1px、平移跟手、旋转锚点、寻路避障/门洞）全部通过。iPhone 真机多点触控仍待用户实测，未以鼠标/合成事件代替真机结论。

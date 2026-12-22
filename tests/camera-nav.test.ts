import * as THREE from "three";
import { CameraRig, findPath, navLineClear } from "./client/src/office";
const W = 390, H = 430, FOV = 37;
let fails = 0;
const check = (name: string, ok: boolean, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"} ${name} ${detail}`);
  if (!ok) fails++;
};
// 1. pinch anchor: guitar (top-left chairman office) stays under midpoint
for (const [label, anchor] of [
  ["guitar", new THREE.Vector3(-5.78, 1.2, -3.05)],
  ["rest-sofa/cat", new THREE.Vector3(6.0, 0.8, 2.0)],
  ["chairman", new THREE.Vector3(-7.6, 1.4, -5.9)],
] as const) {
  const rig = new CameraRig(); rig.radius = 27.5;
  const before = rig.project(anchor, W, H, FOV)!;
  const targetBefore = rig.target.clone();
  // simulate pinch: radius halves in 12 steps, midpoint drifts +30,-18px
  for (let i = 1; i <= 12; i++) {
    rig.radius = 27.5 * Math.pow(0.5, i / 12);
    rig.clamp();
    rig.pinAnchor(anchor, before.x + 30 * i / 12, before.y - 18 * i / 12, W, H, FOV);
  }
  const after = rig.project(anchor, W, H, FOV)!;
  const err = Math.hypot(after.x - (before.x + 30), after.y - (before.y - 18));
  check(`pinch anchor ${label}`, err < 2, `err=${err.toFixed(2)}px radius=${rig.radius.toFixed(1)} targetMoved=${rig.target.distanceTo(targetBefore).toFixed(2)}`);
  // zoom in further to face detail
  rig.radius = 3.4; rig.clamp(); rig.pinAnchor(anchor, W/2, H/2, W, H, FOV);
  const c = rig.project(anchor, W, H, FOV)!;
  check(`deep zoom ${label}`, Math.hypot(c.x - W/2, c.y - H/2) < 3, `centre err=${Math.hypot(c.x-W/2,c.y-H/2).toFixed(2)}px`);
}
// 2. one-finger pan: content follows finger
{
  const rig = new CameraRig();
  const pt = new THREE.Vector3(-4.3, 0.6, -0.8);
  const a = rig.project(pt, W, H, FOV)!;
  rig.panByPixels(70, 45, W, H, FOV, a.x, a.y);
  const b = rig.project(pt, W, H, FOV)!;
  check("pan follows finger", Math.abs(b.x - a.x - 70) < 6 && Math.abs(b.y - a.y - 45) < 8,
    `dx=${(b.x-a.x).toFixed(1)} dy=${(b.y-a.y).toFixed(1)}`);
  // pan after zoom-in still works and target clamps inside office
  rig.radius = 4; rig.clamp();
  for (let i = 0; i < 40; i++) rig.panByPixels(-120, 0, W, H, FOV);
  check("pan clamp", Math.abs(rig.target.x) <= 10.6 && Math.abs(rig.target.z) <= 7.6,
    `target=${rig.target.x.toFixed(1)},${rig.target.z.toFixed(1)}`);
}
// 3. two-finger rotate + tilt with anchor pin
{
  const rig = new CameraRig();
  const anchor = new THREE.Vector3(7.4, 1, -4.5);
  const a = rig.project(anchor, W, H, FOV)!;
  rig.theta += 0.5; rig.phi -= 0.25; rig.clamp();
  rig.pinAnchor(anchor, a.x, a.y, W, H, FOV);
  const b = rig.project(anchor, W, H, FOV)!;
  check("rotate+tilt anchor", Math.hypot(b.x-a.x, b.y-a.y) < 2,
    `err=${Math.hypot(b.x-a.x,b.y-a.y).toFixed(2)}px theta=${rig.theta.toFixed(2)} phi=${rig.phi.toFixed(2)}`);
  rig.phi = 3; rig.clamp();
  const camY = rig.target.y + rig.radius * Math.cos(rig.phi);
  check("phi floor clamp", camY >= 0.45, `camY=${camY.toFixed(2)} phi=${rig.phi.toFixed(2)}`);
}
// 4. pathfinding: rest sofa -> workbuddy desk approach, no obstacle crossing
const segClear = (pts: THREE.Vector3[]) => {
  for (let i = 1; i < pts.length; i++) {
    if (!navLineClear(pts[i-1]!.x, pts[i-1]!.z, pts[i]!.x, pts[i]!.z)) return false;
  }
  return true;
};
{
  const pts = findPath(new THREE.Vector3(6.25, 0, 3.35), new THREE.Vector3(-1.0, 0, 1.15));
  check("path sofa->desk clear", segClear(pts) && pts.length >= 2, `pts=${pts.length} ${pts.map(p=>`(${p.x.toFixed(1)},${p.z.toFixed(1)})`).join(" ")}`);
  const pts2 = findPath(new THREE.Vector3(-7.6, 0, -6.68), new THREE.Vector3(-6.35, 0, -3.55));
  check("path chairman->guitar inside office", segClear(pts2) && pts2.every(p => p.x < -5.1),
    pts2.map(p=>`(${p.x.toFixed(1)},${p.z.toFixed(1)})`).join(" "));
  const pts3 = findPath(new THREE.Vector3(-3.5, 0, -6.68), new THREE.Vector3(8.5, 0, -0.5));
  // muse must exit through door gap x in [-2.6,-1.6] at z=-2.35
  let doorOk = false;
  for (let i = 1; i < pts3.length; i++) {
    const a = pts3[i-1]!, b = pts3[i]!;
    if ((a.z + 2.35) * (b.z + 2.35) <= 0 && a.z !== b.z) {
      const x = a.x + (b.x - a.x) * ((-2.35 - a.z) / (b.z - a.z));
      if (x > -2.75 && x < -1.45) doorOk = true;
    }
  }
  check("path muse->coffee via door", segClear(pts3) && doorOk,
    pts3.map(p=>`(${p.x.toFixed(1)},${p.z.toFixed(1)})`).join(" "));
  const pts4 = findPath(new THREE.Vector3(6.25, 0, 3.35), new THREE.Vector3(7.4, 0, -2.6));
  check("path sofa->meeting approach clear", segClear(pts4),
    pts4.map(p=>`(${p.x.toFixed(1)},${p.z.toFixed(1)})`).join(" "));
}
console.log(fails ? `${fails} FAILURES` : "ALL PASS");
process.exit(fails ? 1 : 0);

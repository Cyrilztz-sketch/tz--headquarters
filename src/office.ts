// TZ总部 V2.1 miniature 3D office (Three.js, all local animation — no model
// calls). Character poses/badges/bubbles mirror real member status passed
// from the server; cats, guitar, coffee machine, idle life and day/night are
// local ambience only and never imply real work or consume model quota.
// V2.1: map-style camera (one-finger pan, two-finger anchor pinch / rotate /
// tilt, double-tap focus, long-press follow), articulated characters with
// walk / stand / sit cycles, A* pathfinding around furniture, occluder fade.
import * as THREE from "three";

export interface OfficeMember {
  id: string; name: string; title?: string; status: string;
  busy: boolean; awaiting: boolean;
  failed?: boolean; completed?: boolean; inMeeting?: boolean;
  bubble?: string; stale?: boolean;
}
export type CameraEvent =
  | { type: "manual" }
  | { type: "follow"; id: string | null };
export interface OfficeStats {
  todayDone: number; totalDone: number; running: number; awaiting: number;
  queued: number; availableMembers: number;
  runningProject: string; updatedLabel: string; availableNames: string;
}
export type EnvMode = "auto" | "day" | "night";
export type Quality = "high" | "standard" | "eco";
export interface OfficeHandle {
  update: (members: OfficeMember[], stats: OfficeStats) => void;
  focusMember: (id: string | null) => void;
  focusWorking: () => void;
  setPatrol: (on: boolean) => void;
  resetView: () => void;
  setLabelsVisible: (on: boolean) => void;
  exitFollow: () => void;
  setEnvironment: (mode: EnvMode, quality: Quality, envAnim: boolean, sound: boolean) => void;
  fps: () => number;
  /** Camera + character snapshot for automated gesture/animation checks. */
  debugState: () => {
    theta: number; phi: number; radius: number;
    target: [number, number, number]; followId: string | null;
    characters: Record<string, { x: number; z: number; mode: string; sit: number }>;
  };
  dispose: () => void;
}

const LOOK: Record<string, {
  outfit: number; pants: number; hair: number; skin: number; accent: number;
  shoes: number; grey?: boolean;
}> = {
  chairman: { outfit: 0x212329, pants: 0x2c2e33, hair: 0x17181c, skin: 0xf2c9a4, accent: 0xd4a72c, shoes: 0xf2efe8 },
  muse: { outfit: 0x23262b, pants: 0x23262b, hair: 0x3a3a3c, skin: 0xeec39c, accent: 0xd4a72c, shoes: 0x1c1c1e },
  codex: { outfit: 0x2e3138, pants: 0x3a3f47, hair: 0x24262b, skin: 0xeec39c, accent: 0x9fc4e8, shoes: 0x33322f },
  antigravity: { outfit: 0xf5f2ea, pants: 0x8fa8c8, hair: 0x5b4636, skin: 0xf2c9a4, accent: 0x8b6fd8, shoes: 0xffffff },
  workbuddy: { outfit: 0x2e8b74, pants: 0x35544c, hair: 0x243b35, skin: 0xf2c9a4, accent: 0xf2c230, shoes: 0xffffff },
  doubao: { outfit: 0xf3d9cf, pants: 0xd8c8bc, hair: 0x6b4a3a, skin: 0xf6d3b3, accent: 0xe88ca0, shoes: 0xffffff, grey: true },
  deepseek: { outfit: 0x3f6fb5, pants: 0x2f4a6e, hair: 0x22344d, skin: 0xeec39c, accent: 0x9fc4e8, shoes: 0x2b2f36 },
};
// desk centres; exec desks face the room (+z), employee desks face -z
const SEATS: Record<string, [number, number]> = {
  chairman: [-7.6, -4.9], muse: [-3.5, -4.9],
  codex: [-7.6, -0.8], antigravity: [-4.3, -0.8], workbuddy: [-1.0, -0.8],
  doubao: [-7.6, 2.2], deepseek: [-4.3, 2.2],
};
const RESERVED: [number, number] = [-1.0, 2.2];
const SOFA: [number, number] = [6.0, 2.0];
const MEETING_SEATS: Array<[number, number, number]> = [
  [6.1, -3.55, Math.PI], [7.4, -3.55, Math.PI], [8.7, -3.55, Math.PI],
  [6.1, -5.45, 0], [7.4, -5.45, 0], [8.7, -5.45, 0],
];

function mat(color: number, rough = 0.85, metal = 0.02) {
  return new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal });
}
function box(w: number, h: number, d: number, color: number, x = 0, y = 0, z = 0, rough = 0.85) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color, rough));
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  return m;
}
function cyl(rt: number, rb: number, h: number, color: number, x = 0, y = 0, z = 0, seg = 20, rough = 0.85) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat(color, rough));
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  return m;
}
function ball(r: number, color: number, x = 0, y = 0, z = 0, rough = 0.65) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 18), mat(color, rough));
  m.position.set(x, y, z); m.castShadow = true;
  return m;
}
function canvasTexture(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
  const ctx = cv.getContext("2d"); if (ctx) draw(ctx);
  const tex = new THREE.CanvasTexture(cv); tex.anisotropy = 4;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
const woodTex = () => canvasTexture(512, 512, (c) => {
  c.fillStyle = "#e3cda6"; c.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 8; i++) {
    c.fillStyle = i % 2 ? "#dec49c" : "#e8d2ac";
    c.fillRect(0, i * 64, 512, 64);
    c.strokeStyle = "rgba(160,128,84,0.35)"; c.lineWidth = 2;
    c.beginPath(); c.moveTo(0, i * 64); c.lineTo(512, i * 64); c.stroke();
    c.strokeStyle = "rgba(176,144,96,0.18)";
    for (let j = 0; j < 5; j++) {
      const y = i * 64 + 10 + j * 12;
      c.beginPath(); c.moveTo(0, y);
      c.bezierCurveTo(150, y + 3, 340, y - 3, 512, y + 2); c.stroke();
    }
    c.fillStyle = "rgba(160,128,84,0.4)";
    c.fillRect((i * 197) % 512, i * 64, 3, 64);
  }
});

const STATUS_COLOR: Record<string, string> = {
  "可用": "#2e8b5b", "执行中": "#3f6fb5", "额度耗尽": "#d97706",
  "需要登录": "#c0392b", "等待验收": "#7c5cbf", "待接入": "#9a958c",
  "通道": "#4a7fb5", "董事长": "#b8860b", "未知": "#9a958c",
};
function badgeSprite(name: string, status: string, sub?: string) {
  // sub present = near view (name + title/status); absent = far view (name only)
  const tex = canvasTexture(440, 140, (c) => {
    c.clearRect(0, 0, 440, 140);
    c.fillStyle = "rgba(255,252,246,0.96)";
    c.beginPath(); c.roundRect(46, 8, 348, 88, 40); c.fill();
    c.strokeStyle = "rgba(60,55,45,0.20)"; c.lineWidth = 3; c.stroke();
    c.fillStyle = STATUS_COLOR[status] ?? "#9a958c";
    c.beginPath(); c.arc(92, 52, 14, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#ffffff"; c.beginPath(); c.arc(92, 52, 6, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#23231f"; c.textBaseline = "middle";
    c.font = "700 40px sans-serif";
    c.fillText(name, 120, sub ? 38 : 54);
    if (sub) {
      c.fillStyle = "#7a7466";
      c.font = sub.length > 14 ? "24px sans-serif" : "27px sans-serif";
      c.fillText(sub, 122, 78);
    }
    c.fillStyle = "rgba(255,252,246,0.96)";
    c.beginPath(); c.moveTo(204, 94); c.lineTo(236, 94); c.lineTo(220, 120); c.closePath(); c.fill();
  });
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
  sp.scale.set(2.5, 0.8, 1); sp.renderOrder = 20;
  return sp;
}
function bubbleSprite(text: string) {
  const tex = canvasTexture(512, 150, (c) => {
    c.clearRect(0, 0, 512, 150);
    c.fillStyle = "rgba(255,255,255,0.97)";
    c.beginPath(); c.roundRect(16, 10, 480, 96, 34); c.fill();
    c.strokeStyle = "rgba(31,92,70,0.35)"; c.lineWidth = 3; c.stroke();
    c.fillStyle = "#2b2b28"; c.font = "500 37px sans-serif";
    c.textAlign = "center"; c.textBaseline = "middle";
    const shown = text.length > 16 ? `${text.slice(0, 16)}…` : text;
    c.fillText(shown, 256, 60);
    c.fillStyle = "rgba(255,255,255,0.97)";
    c.beginPath(); c.moveTo(232, 104); c.lineTo(268, 104); c.lineTo(244, 134); c.closePath(); c.fill();
  });
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({
    map: tex, transparent: true, depthTest: false, opacity: 0,
  }));
  sp.scale.set(2.7, 0.79, 1); sp.renderOrder = 21;
  return sp;
}
function iconSprite(text: string, color: string) {
  const tex = canvasTexture(128, 128, (c) => {
    c.clearRect(0, 0, 128, 128);
    c.fillStyle = color; c.beginPath(); c.arc(64, 64, 48, 0, Math.PI * 2); c.fill();
    c.strokeStyle = "rgba(255,255,255,0.9)"; c.lineWidth = 6; c.stroke();
    c.fillStyle = "#fff"; c.font = "700 60px sans-serif";
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(text, 64, 69);
  });
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
  sp.scale.set(0.58, 0.58, 1); sp.renderOrder = 22;
  return sp;
}

interface Dest { pos: THREE.Vector3; approach: THREE.Vector3; rotY: number; kind: "seat" | "sofa" | "stand" }
interface Character {
  group: THREE.Group; body: THREE.Group; head: THREE.Group; eyes: THREE.Mesh[];
  shoulderL: THREE.Group; shoulderR: THREE.Group;
  elbowL: THREE.Group; elbowR: THREE.Group;
  thighL: THREE.Group; thighR: THREE.Group;
  shinL: THREE.Group; shinR: THREE.Group;
  cup: THREE.Group; phone: THREE.Mesh; file: THREE.Mesh;
  badgeShort: THREE.Sprite | null; badgeFull: THREE.Sprite | null;
  badgeKey: string; badgeLift: number; badgeShift: number;
  icon: THREE.Sprite | null; bubble: THREE.Sprite | null; bubbleText: string;
  member: OfficeMember; phase: number;
  home: Dest; dest: Dest; baseRotY: number;
  mode: "seated" | "rising" | "walking" | "sitting" | "standing";
  sit: number; // 1 = fully seated, 0 = standing
  path: THREE.Vector3[]; pathIdx: number; walkPhase: number; moving: boolean;
  waveUntil: number; placed: boolean;
  idleNext: number; actionUntil: number; actionKind: string;
  tripHome: boolean; stuckTime: number; lastX: number; lastZ: number; catNext: number;
  seatApproach: THREE.Vector3;
}

function makeCharacter(id: string): Character {
  const look = LOOK[id] ?? LOOK.codex!;
  const grey = look.grey === true;
  const outfit = grey ? 0xcac2b4 : look.outfit;
  const pants = grey ? 0xb9b3a8 : look.pants;
  const skin = grey ? 0xdcd4c6 : look.skin;
  const hairC = grey ? 0xa89f92 : look.hair;
  const g = new THREE.Group();
  // body group lifts when standing; hips/torso/head/arms ride on it
  const body = new THREE.Group(); g.add(body);
  const hips = ball(0.34, pants, 0, 0.68, 0.02); hips.scale.set(1.05, 0.72, 0.95);
  const torso = cyl(0.29, 0.37, 0.74, outfit, 0, 1.08, 0);
  const shoulders = ball(0.35, outfit, 0, 1.42, 0); shoulders.scale.set(1.12, 0.68, 0.9);
  body.add(hips, torso, shoulders);
  // clothing details (front = +z local)
  if (id === "muse") {
    body.add(box(0.30, 0.56, 0.05, 0xffffff, 0, 1.24, 0.31),
      box(0.09, 0.46, 0.06, look.accent, 0, 1.18, 0.34),
      box(0.13, 0.13, 0.04, 0xffffff, -0.22, 1.36, 0.30));
  } else if (id === "chairman") {
    body.add(box(0.05, 0.6, 0.04, 0x3c3f46, 0, 1.16, 0.33),
      ball(0.055, look.accent, 0.2, 1.38, 0.31));
  } else if (id === "codex") { // hoodie pocket + drawstrings + hood lump
    const hood = ball(0.30, outfit, 0, 1.52, -0.24); hood.scale.set(1, 0.8, 0.7);
    body.add(hood, box(0.34, 0.18, 0.05, 0x26292f, 0, 0.92, 0.33),
      box(0.035, 0.3, 0.03, 0xd8dce2, -0.09, 1.3, 0.35),
      box(0.035, 0.3, 0.03, 0xd8dce2, 0.09, 1.3, 0.35));
  } else if (id === "antigravity") { // white tech wear, colourful stripes
    body.add(box(0.62, 0.09, 0.05, 0x2ea8a0, 0, 1.28, 0.30),
      box(0.62, 0.09, 0.05, 0x8b6fd8, 0, 1.16, 0.32),
      box(0.62, 0.09, 0.05, 0xf2c230, 0, 1.04, 0.33));
    const phones = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.045, 10, 24, Math.PI),
      mat(0x3a3f47, 0.5));
    phones.position.set(0, 1.5, 0.08); phones.rotation.set(0.5, 0, Math.PI);
    phones.castShadow = true; body.add(phones);
  } else if (id === "workbuddy") {
    body.add(box(0.05, 0.62, 0.04, 0xe8f4ee, 0, 1.16, 0.33),
      ball(0.07, look.accent, -0.2, 1.34, 0.30));
  } else if (id === "doubao") {
    body.add(box(0.4, 0.22, 0.05, 0xffffff, 0, 1.28, 0.30),
      ball(0.06, look.accent, 0, 1.14, 0.35));
  } else if (id === "deepseek") {
    body.add(box(0.05, 0.6, 0.04, 0xdce9f7, 0, 1.16, 0.33),
      box(0.2, 0.12, 0.04, 0xffffff, 0.19, 1.32, 0.31));
  }
  // head + face
  const head = new THREE.Group(); head.position.set(0, 1.78, 0);
  head.add(ball(0.34, skin, 0, 0, 0, 0.55));
  head.add(ball(0.09, skin, -0.34, -0.02, 0), ball(0.09, skin, 0.34, -0.02, 0)); // ears
  const hair = ball(0.36, hairC, 0, 0.10, -0.06, 0.75); hair.scale.set(1, 0.82, 1);
  head.add(hair);
  if (id === "codex") { // messy spikes
    for (const [x, rz] of [[-0.2, 0.5], [-0.05, 0.15], [0.12, -0.3], [0.24, -0.6]] as const) {
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.3, 10), mat(hairC, 0.8));
      spike.position.set(x, 0.38, -0.02); spike.rotation.z = rz; spike.castShadow = true;
      head.add(spike);
    }
  } else if (id === "doubao") { // buns + long back hair
    head.add(ball(0.15, hairC, -0.3, 0.3, -0.05), ball(0.15, hairC, 0.3, 0.3, -0.05),
      box(0.52, 0.62, 0.16, hairC, 0, -0.28, -0.28));
    const fringe = ball(0.35, hairC, 0, 0.16, 0.1, 0.8); fringe.scale.set(1, 0.55, 0.9);
    head.add(fringe);
  } else if (id === "antigravity") {
    const sweep = ball(0.3, hairC, 0.12, 0.24, 0.08, 0.8); sweep.scale.set(1.1, 0.55, 0.9);
    head.add(sweep);
  } else { // neat fringe line
    const fringe = ball(0.35, hairC, 0, 0.2, 0.07, 0.8); fringe.scale.set(1, 0.5, 0.92);
    head.add(fringe);
  }
  const eyes: THREE.Mesh[] = [];
  for (const s of [-1, 1]) {
    const eye = ball(0.045, 0x23231f, 0.125 * s, 0.0, 0.315, 0.35);
    eye.scale.set(0.85, 1.25, 0.5); head.add(eye); eyes.push(eye);
    const brow = box(0.11, 0.025, 0.02, hairC, 0.125 * s, 0.13, 0.325);
    brow.rotation.z = -0.12 * s; head.add(brow);
    const cheek = ball(0.065, 0xf0a58e, 0.21 * s, -0.11, 0.26, 0.8);
    cheek.scale.z = 0.35; head.add(cheek);
  }
  head.add(ball(0.035, skin, 0, -0.07, 0.34));
  const mouth = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.016, 8, 20, Math.PI),
    mat(0xa85f4f, 0.6));
  mouth.position.set(0, -0.15, 0.315); mouth.rotation.z = Math.PI; head.add(mouth);
  if (id === "codex" || id === "deepseek") { // glasses
    const gc = id === "codex" ? 0x1c1c1e : 0x5a6b7d;
    for (const s of [-1, 1]) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.018, 8, 28), mat(gc, 0.4, 0.3));
      ring.position.set(0.13 * s, 0.01, 0.33); head.add(ring);
      head.add(box(0.03, 0.03, 0.3, gc, 0.26 * s, 0.05, 0.16));
    }
    head.add(box(0.07, 0.025, 0.03, gc, 0, 0.03, 0.34));
  }
  body.add(head);
  // arms: shoulder pivot -> upper arm -> elbow pivot -> forearm + hand + props
  const mkArm = (side: number) => {
    const shoulder = new THREE.Group(); shoulder.position.set(0.4 * side, 1.44, 0.04);
    const upper = cyl(0.105, 0.095, 0.5, outfit, 0.02 * side, -0.24, 0);
    shoulder.add(upper);
    const elbow = new THREE.Group(); elbow.position.set(0.03 * side, -0.48, 0);
    const fore = cyl(0.085, 0.075, 0.44, outfit, 0, -0.2, 0);
    const hand = ball(0.095, skin, 0, -0.45, 0.02, 0.55);
    elbow.add(fore, hand);
    shoulder.add(elbow);
    body.add(shoulder);
    return { shoulder, elbow };
  };
  const armL = mkArm(-1); const armR = mkArm(1);
  // hand props (toggled by action): coffee cup, phone, file folder
  const cup = new THREE.Group(); cup.position.set(0, -0.52, 0.08);
  cup.add(cyl(0.075, 0.06, 0.16, 0xffffff, 0, 0, 0, 14, 0.4),
    cyl(0.064, 0.064, 0.015, 0x6b4a2f, 0, 0.085, 0, 14, 0.3));
  cup.visible = false; armR.elbow.add(cup);
  const phone = box(0.15, 0.28, 0.03, 0x2b2f36, 0, -0.55, 0.08, 0.35);
  phone.rotation.x = 0.5; phone.visible = false; armL.elbow.add(phone);
  const file = box(0.34, 0.44, 0.035, 0xf2d492, 0, -0.58, 0.1, 0.7);
  file.rotation.x = 0.35; file.visible = false; armL.elbow.add(file);
  // legs: hip pivot -> thigh -> knee pivot -> shin + shoe (root space, so the
  // hip height animates between chair height and standing height)
  const mkLeg = (side: number) => {
    const thigh = new THREE.Group(); thigh.position.set(0.17 * side, 0.64, 0.02);
    thigh.add(cyl(0.13, 0.115, 0.52, pants, 0, -0.26, 0));
    const shin = new THREE.Group(); shin.position.set(0, -0.52, 0);
    shin.add(cyl(0.105, 0.09, 0.54, pants, 0, -0.27, 0));
    const shoe = box(0.17, 0.1, 0.34, look.shoes, 0, -0.54, 0.09, 0.6);
    shin.add(shoe);
    thigh.add(shin);
    g.add(thigh);
    return { thigh, shin };
  };
  const legL = mkLeg(-1); const legR = mkLeg(1);
  if (grey) g.traverse((o) => {
    if (o instanceof THREE.Mesh) {
      const m = o.material as THREE.MeshStandardMaterial;
      m.transparent = true; m.opacity = 0.72;
    }
  });
  const home: Dest = { pos: new THREE.Vector3(), approach: new THREE.Vector3(), rotY: 0, kind: "seat" };
  return {
    group: g, body, head, eyes,
    shoulderL: armL.shoulder, shoulderR: armR.shoulder,
    elbowL: armL.elbow, elbowR: armR.elbow,
    thighL: legL.thigh, thighR: legR.thigh, shinL: legL.shin, shinR: legR.shin,
    cup, phone, file,
    badgeShort: null, badgeFull: null, badgeKey: "", badgeLift: 0, badgeShift: 0,
    icon: null, bubble: null, bubbleText: "",
    member: { id, name: id, status: "未知", busy: false, awaiting: false },
    phase: Math.random() * Math.PI * 2,
    home, dest: { pos: new THREE.Vector3(), approach: new THREE.Vector3(), rotY: 0, kind: "seat" }, baseRotY: 0,
    mode: "seated", sit: 1, path: [], pathIdx: 0, walkPhase: Math.random() * 6,
    moving: false, waveUntil: 0, placed: false,
    idleNext: 16 + Math.random() * 34, actionUntil: 0, actionKind: "",
    tripHome: true, stuckTime: 0, lastX: 0, lastZ: 0, catNext: 0,
    seatApproach: new THREE.Vector3(),
  };
}

interface Cat {
  group: THREE.Group; tail: THREE.Group; head: THREE.Group;
  legs: THREE.Group[]; eyes: THREE.Mesh[];
  state: "walk" | "sit" | "sleep" | "stretch" | "lick";
  until: number; stateAt: number;
  target: THREE.Vector3; speed: number; phase: number; hopUntil: number;
  jumpFromY: number; jumpDist: number;
  heart: THREE.Sprite | null; name: string;
}
function makeCat(name: string, body: number, belly: number, fluffy: boolean): Cat {
  const g = new THREE.Group();
  const s = fluffy ? 1.18 : 1.05;
  const torso = ball(0.30 * s, body, 0, 0.34, 0, 0.95); torso.scale.set(0.92, 0.82, 1.25);
  const chest = ball(0.24 * s, belly, 0, 0.3, 0.2, 0.95); chest.scale.set(0.9, 0.8, 0.9);
  g.add(torso, chest);
  const head = new THREE.Group(); head.position.set(0, 0.52, 0.36);
  const skull = ball(0.24 * s, body, 0, 0, 0, 0.95); skull.scale.set(1.05, 0.92, 0.95);
  head.add(skull);
  if (fluffy) {
    head.add(ball(0.16, body, -0.18, -0.1, 0.08, 0.95), ball(0.16, body, 0.18, -0.1, 0.08, 0.95));
  }
  for (const sd of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.17, 10), mat(body, 0.95));
    ear.position.set(0.15 * sd, 0.22, -0.02); ear.rotation.z = -0.25 * sd;
    ear.castShadow = true; head.add(ear);
    const inner = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.09, 8), mat(0xf2b8c6, 0.9));
    inner.position.set(0.15 * sd, 0.2, 0.05); inner.rotation.z = -0.25 * sd; head.add(inner);
  }
  const eyes: THREE.Mesh[] = [];
  for (const sd of [-1, 1]) {
    const eye = ball(0.032, 0x2b2b28, 0.1 * sd, 0.03, 0.21, 0.3);
    eye.scale.set(0.8, 1.3, 0.5); head.add(eye); eyes.push(eye);
  }
  head.add(ball(0.03, 0xe88ca0, 0, -0.05, 0.23));
  g.add(head);
  const legs: THREE.Group[] = [];
  const legLen = fluffy ? 0.2 : 0.3;
  for (const [lx, lz] of [[-0.16, 0.22], [0.16, 0.22], [-0.16, -0.24], [0.16, -0.24]] as const) {
    const leg = new THREE.Group(); leg.position.set(lx, legLen + 0.06, lz);
    leg.add(cyl(0.065, 0.055, legLen, body, 0, -legLen / 2, 0, 12, 0.95),
      ball(0.07, belly, 0, -legLen, 0.03, 0.95));
    g.add(leg); legs.push(leg);
  }
  const tail = new THREE.Group(); tail.position.set(0, 0.44, -0.36);
  let parent: THREE.Group = tail;
  for (let i = 0; i < 3; i++) {
    const seg = new THREE.Group(); seg.position.set(0, i === 0 ? 0 : 0.16, i === 0 ? -0.05 : -0.03);
    seg.add(cyl(fluffy ? 0.085 : 0.055, fluffy ? 0.075 : 0.045, 0.2, body, 0, 0.09, 0, 12, 0.95));
    seg.rotation.x = -0.5 + i * 0.35;
    parent.add(seg); parent = seg;
  }
  g.add(tail);
  return {
    group: g, tail, head, legs, eyes, state: "sit", until: 0, stateAt: 0,
    target: new THREE.Vector3(), speed: 0.55, phase: Math.random() * 9,
    hopUntil: 0, jumpFromY: 0, jumpDist: 1, heart: null, name,
  };
}

// ---- furniture ----
interface ScreenInfo {
  canvas: HTMLCanvasElement; tex: THREE.CanvasTexture;
  kind: "code" | "doc" | "chart" | "plan"; memberId: string; seed: number;
}
const screens: ScreenInfo[] = [];
function makeScreen(memberId: string, kind: ScreenInfo["kind"], w = 0.92, h = 0.58) {
  const canvas = document.createElement("canvas"); canvas.width = 256; canvas.height = 160;
  const tex = new THREE.CanvasTexture(canvas); tex.colorSpace = THREE.SRGBColorSpace;
  const info: ScreenInfo = { canvas, tex, kind, memberId, seed: Math.random() * 100 };
  screens.push(info);
  const g = new THREE.Group();
  g.add(box(w + 0.07, h + 0.07, 0.05, 0x2b2f36, 0, 0, 0, 0.45));
  const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ map: tex }));
  face.position.z = 0.028; g.add(face);
  g.add(cyl(0.035, 0.035, 0.3, 0x3a3a38, 0, -h / 2 - 0.16, -0.03),
    box(0.34, 0.035, 0.24, 0x3a3a38, 0, -h / 2 - 0.32, 0));
  return g;
}
function drawScreen(info: ScreenInfo, busy: boolean, t: number, night: boolean) {
  const c = info.canvas.getContext("2d"); if (!c) return;
  const dark = info.kind === "code" || night;
  c.fillStyle = dark ? "#1d2733" : "#f7f5ee"; c.fillRect(0, 0, 256, 160);
  c.fillStyle = dark ? "#2b3a4a" : "#e6e0d0"; c.fillRect(0, 0, 256, 20);
  for (let i = 0; i < 3; i++) {
    c.fillStyle = ["#e0655f", "#e8b84b", "#5fae7a"][i]!;
    c.beginPath(); c.arc(14 + i * 16, 10, 4.5, 0, Math.PI * 2); c.fill();
  }
  if (info.kind === "code") {
    const colors = ["#8fd0a8", "#9fc4e8", "#e8c98a", "#c9a8e8", "#d8e2ec"];
    const scroll = busy ? Math.floor(t * 2.2) : 0;
    for (let row = 0; row < 9; row++) {
      const r = row + scroll;
      let x = 14 + ((r * 37 + info.seed) % 3) * 18;
      const segs = 2 + ((r * 13) % 3);
      for (let sIdx = 0; sIdx < segs; sIdx++) {
        const w = 26 + ((r * 29 + sIdx * 41) % 52);
        c.fillStyle = colors[(r + sIdx) % colors.length]!;
        c.globalAlpha = busy ? 0.95 : 0.45;
        c.beginPath(); c.roundRect(x, 32 + row * 14, Math.min(w, 240 - x), 7, 3.5); c.fill();
        x += w + 10; if (x > 225) break;
      }
    }
    c.globalAlpha = 1;
    if (busy && Math.floor(t * 2) % 2 === 0) { c.fillStyle = "#ffffff"; c.fillRect(238, 140, 3, 12); }
  } else if (info.kind === "doc") {
    c.fillStyle = dark ? "#d8e2ec" : "#4a463c"; c.font = "700 15px sans-serif";
    c.fillText("工作文档", 16, 44);
    for (let row = 0; row < 6; row++) {
      c.fillStyle = dark ? "#5a6b7d" : "#c9c2ae";
      c.beginPath(); c.roundRect(16, 58 + row * 15, 224 - ((row * 53) % 70), 7, 3.5); c.fill();
    }
    if (busy) { c.fillStyle = "#2e8b74"; c.fillRect(16, 58 + (Math.floor(t) % 6) * 15, 60, 7); }
  } else if (info.kind === "chart") {
    c.strokeStyle = dark ? "#5a6b7d" : "#b9c9bc"; c.lineWidth = 2;
    c.beginPath(); c.moveTo(24, 138); c.lineTo(24, 34); c.lineTo(238, 138); c.stroke();
    const bars = [46, 72, 58, 92, 80, 108];
    bars.forEach((bh, i) => {
      const grow = busy ? Math.sin(t * 2 + i) * 5 : 0;
      c.fillStyle = ["#2e8b74", "#3f6fb5", "#d4a72c"][i % 3]!;
      c.fillRect(40 + i * 34, 138 - bh - grow, 22, bh + grow);
    });
  } else { // plan board
    const cols = ["#f2c230", "#8fd0a8", "#9fc4e8", "#f0a58e"];
    for (let col = 0; col < 3; col++) {
      c.fillStyle = dark ? "#2b3a4a" : "#eee8da"; c.fillRect(14 + col * 82, 30, 72, 118);
      for (let row = 0; row < 3; row++) {
        c.fillStyle = cols[(col + row) % 4]!;
        c.globalAlpha = busy && row === Math.floor(t) % 3 && col === 1 ? 1 : 0.75;
        c.beginPath(); c.roundRect(20 + col * 82, 38 + row * 38, 60, 30, 5); c.fill();
      }
    }
    c.globalAlpha = 1;
  }
  info.tex.needsUpdate = true;
}

function chair(color: number, exec = false) {
  const g = new THREE.Group();
  const seat = box(0.66, 0.13, 0.62, color, 0, 0.55, 0, 0.95);
  const back = box(0.62, exec ? 1.0 : 0.82, 0.12, color, 0, exec ? 1.18 : 1.05, 0.34, 0.95);
  back.rotation.x = 0.09;
  g.add(seat, back);
  if (exec) g.add(box(0.4, 0.2, 0.1, color, 0, 1.78, 0.4, 0.95));
  for (const s of [-1, 1]) {
    g.add(box(0.08, 0.3, 0.08, 0x55534e, 0.38 * s, 0.72, 0.12),
      box(0.1, 0.06, 0.44, 0x3a3a38, 0.38 * s, 0.9, 0.05));
  }
  g.add(cyl(0.045, 0.045, 0.48, 0x9a9a94, 0, 0.28, 0.05, 12, 0.4));
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const leg = box(0.42, 0.05, 0.08, 0x55534e, Math.cos(a) * 0.2, 0.07, 0.05 + Math.sin(a) * 0.2, 0.5);
    leg.rotation.y = -a; g.add(leg);
    g.add(ball(0.055, 0x33322f, Math.cos(a) * 0.4, 0.055, 0.05 + Math.sin(a) * 0.4, 0.5));
  }
  return g;
}

interface DeskOpts {
  id: string; name: string; dual?: boolean; dark?: boolean; exec?: boolean;
  accent: number; chairColor: number; kind: ScreenInfo["kind"];
}
function desk(o: DeskOpts) {
  const g = new THREE.Group();
  const w = o.exec ? 2.7 : 2.15;
  const topColor = o.dark ? 0x6b4a33 : 0xd9b98c;
  const top = box(w, 0.11, 1.05, topColor, 0, 0.8, 0, 0.55);
  g.add(top, box(w - 0.15, 0.05, 0.95, o.dark ? 0x5d3f2b : 0xc7a878, 0, 0.73, 0));
  for (const s of [-1, 1]) {
    g.add(box(0.09, 0.72, 0.92, o.dark ? 0x54382a : 0xb99a6e, (w / 2 - 0.14) * s, 0.36, 0));
  }
  // drawer unit + handle
  g.add(box(0.62, 0.62, 0.85, o.dark ? 0x5d3f2b : 0xcdb088, w / 2 - 0.48, 0.38, 0));
  for (let i = 0; i < 3; i++) {
    g.add(box(0.5, 0.03, 0.03, 0x8a7f68, w / 2 - 0.48, 0.58 - i * 0.2, 0.45, 0.4));
  }
  // monitors (screen faces +z local = toward chair)
  const monY = 1.32;
  if (o.dual) {
    const m1 = makeScreen(o.id, o.kind); m1.position.set(-0.52, monY, -0.3); m1.rotation.y = 0.16;
    const m2 = makeScreen(o.id, o.kind === "code" ? "chart" : "doc");
    m2.position.set(0.52, monY, -0.3); m2.rotation.y = -0.16;
    g.add(m1, m2);
  } else {
    const m1 = makeScreen(o.id, o.kind); m1.position.set(-0.15, monY, -0.3);
    g.add(m1);
  }
  if (o.exec) { // laptop
    const lap = new THREE.Group(); lap.position.set(0.95, 0.87, 0.12); lap.rotation.y = -0.4;
    lap.add(box(0.62, 0.035, 0.44, 0xb9bcc2, 0, 0, 0, 0.35));
    const lid = makeScreen(o.id, "plan", 0.56, 0.36);
    lid.position.set(0, 0.22, -0.2); lid.rotation.x = -0.18; lap.add(lid);
    g.add(lap);
  }
  // keyboard, mouse, mug, papers, sticky notes, mini plant, phone
  g.add(box(0.88, 0.04, 0.32, 0xf2efe8, o.dual ? 0 : -0.15, 0.88, 0.24, 0.6));
  for (let r = 0; r < 3; r++) for (let i = 0; i < 10; i++) {
    g.add(box(0.065, 0.015, 0.06, 0xd8d2c6, (o.dual ? 0 : -0.15) - 0.38 + i * 0.084, 0.905, 0.16 + r * 0.085));
  }
  const mouse = ball(0.075, 0x55534e, 0.68, 0.89, 0.24, 0.45); mouse.scale.set(0.85, 0.55, 1.25);
  g.add(mouse);
  const mug = cyl(0.075, 0.065, 0.17, o.accent, -w / 2 + 0.3, 0.95, 0.2, 16, 0.4);
  const coffeeTop = cyl(0.062, 0.062, 0.015, 0x6b4a2f, -w / 2 + 0.3, 1.03, 0.2, 16, 0.3);
  g.add(mug, coffeeTop);
  const paper = box(0.42, 0.025, 0.3, 0xffffff, -w / 2 + 0.42, 0.87, -0.22);
  paper.rotation.y = 0.18; g.add(paper);
  const noteColors = [0xf2c230, 0xf0a58e, 0x8fd0a8];
  noteColors.forEach((nc, i) => {
    const note = box(0.14, 0.14, 0.012, nc, (o.dual ? -1.06 : -0.72) + i * 0.02, 1.18 + i * 0.17, -0.24);
    note.rotation.z = (i - 1) * 0.12; g.add(note);
  });
  const mini = new THREE.Group(); mini.position.set(w / 2 - 0.28, 0.86, -0.32);
  mini.add(cyl(0.09, 0.07, 0.14, 0xb5764f, 0, 0.07, 0, 12),
    ball(0.13, 0x5d8a5f, 0, 0.26, 0, 0.9), ball(0.1, 0x6f9d6c, 0.09, 0.2, 0.04, 0.9));
  g.add(mini);
  g.add(box(0.16, 0.025, 0.3, 0x2b2f36, 0.92, 0.87, 0.34, 0.35));
  // nameplate on front edge, TZ mark + name
  const plateTex = canvasTexture(320, 80, (c) => {
    c.fillStyle = "#1f5c46"; c.fillRect(0, 0, 320, 80);
    c.fillStyle = "#d4a72c"; c.font = "700 34px monospace"; c.fillText("TZ", 18, 52);
    c.fillStyle = "#ffffff"; c.font = "600 32px sans-serif";
    c.fillText(o.name, 92, 52);
  });
  const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.18),
    new THREE.MeshBasicMaterial({ map: plateTex }));
  plate.position.set(-w / 2 + 0.55, 0.62, 0.54); plate.rotation.x = -0.1;
  g.add(plate);
  // personal extras
  if (o.id === "codex") { // headphone stand
    g.add(cyl(0.03, 0.03, 0.42, 0x33322f, -0.95, 1.07, -0.3, 10));
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.035, 8, 24, Math.PI),
      mat(0x23262b, 0.5));
    band.position.set(-0.95, 1.28, -0.3); band.castShadow = true; g.add(band);
    g.add(ball(0.09, 0x23262b, -1.12, 1.26, -0.3), ball(0.09, 0x23262b, -0.78, 1.26, -0.3));
  }
  if (o.id === "workbuddy") { // little figurine + trophy
    g.add(ball(0.09, 0xf2c230, 0.95, 0.98, -0.3), cyl(0.05, 0.07, 0.14, 0x2e8b74, 0.95, 0.9, -0.3, 12));
  }
  if (o.id === "antigravity") { // colourful desk lamp
    g.add(cyl(0.09, 0.11, 0.04, 0x8b6fd8, 0.92, 0.88, -0.3, 14),
      cyl(0.025, 0.025, 0.44, 0x8b6fd8, 0.88, 1.1, -0.3, 8));
    const shade = cyl(0.07, 0.13, 0.16, 0xf2c230, 0.78, 1.34, -0.22, 14);
    shade.rotation.z = 0.5; g.add(shade);
  }
  if (o.id === "deepseek") { // book stack
    g.add(box(0.34, 0.06, 0.26, 0x3f6fb5, 0.9, 0.89, -0.28),
      box(0.3, 0.05, 0.24, 0xe8e2d6, 0.9, 0.95, -0.28),
      box(0.26, 0.05, 0.2, 0x2f4a6e, 0.9, 1.0, -0.28));
  }
  if (o.id === "doubao") { // plush
    g.add(ball(0.13, 0xf3d9cf, 0.9, 0.98, -0.28, 0.95),
      ball(0.06, 0xf3d9cf, 0.8, 1.12, -0.28, 0.95), ball(0.06, 0xf3d9cf, 1.0, 1.12, -0.28, 0.95));
  }
  const ch = chair(o.chairColor, o.exec);
  ch.position.set(0, 0, 1.02); g.add(ch);
  return g;
}

function plant(x: number, z: number, s = 1) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s);
  g.add(cyl(0.24, 0.18, 0.4, 0xb5764f, 0, 0.2, 0, 16, 0.9),
    cyl(0.26, 0.26, 0.07, 0xa06844, 0, 0.42, 0, 16, 0.9),
    cyl(0.04, 0.05, 0.55, 0x5b4636, 0, 0.65, 0, 10));
  const greens = [0x5d8a5f, 0x6f9d6c, 0x4e7a52, 0x7fae7a];
  greens.forEach((gc, i) => {
    const leaf = ball(0.3 - i * 0.03, gc, Math.cos(i * 1.9) * 0.2, 1.05 + (i % 2) * 0.22,
      Math.sin(i * 1.9) * 0.2, 0.95);
    leaf.scale.y = 1.25; g.add(leaf);
  });
  return g;
}
function bookshelf(w = 2.2, h = 2.5) {
  const g = new THREE.Group();
  g.userData.occluder = true;
  g.add(box(w, h, 0.08, 0xa8845e, 0, h / 2, -0.18));
  for (const s of [-1, 1]) g.add(box(0.08, h, 0.42, 0xc7a878, (w / 2 - 0.04) * s, h / 2, 0));
  g.add(box(w, 0.08, 0.42, 0xc7a878, 0, h - 0.04, 0), box(w, 0.1, 0.42, 0xb99a6e, 0, 0.05, 0));
  const colors = [0xc94f4f, 0x3f6fb5, 0x2e8b74, 0xd4a72c, 0x8b6fd8, 0xe8e2d6, 0x35544c];
  const rows = Math.max(2, Math.floor(h / 0.72));
  for (let r = 0; r < rows; r++) {
    const y = 0.14 + r * 0.72;
    g.add(box(w - 0.16, 0.06, 0.38, 0xb99a6e, 0, y, 0));
    let x = -w / 2 + 0.22;
    let i = 0;
    while (x < w / 2 - 0.3) {
      if ((r * 7 + i) % 6 === 5) { // gap with box / plant
        g.add(box(0.3, 0.34, 0.3, 0xe8dcc4, x + 0.13, y + 0.2, 0));
        x += 0.42;
      } else {
        const bh = 0.42 + ((i * 7 + r * 3) % 3) * 0.07;
        const book = box(0.11, bh, 0.28, colors[(i + r * 3) % colors.length]!, x, y + 0.03 + bh / 2, 0);
        if ((i + r) % 7 === 6) book.rotation.z = 0.14;
        g.add(book); x += 0.15;
      }
      i++;
    }
  }
  return g;
}
function sofa(w: number, color: number, cushion: number) {
  const g = new THREE.Group();
  g.add(box(w, 0.5, 1.1, color, 0, 0.42, 0, 0.98),
    box(w, 0.8, 0.3, color, 0, 0.88, -0.44, 0.98));
  for (const s of [-1, 1]) g.add(box(0.32, 0.62, 1.1, color, (w / 2 - 0.16) * s, 0.66, 0, 0.98));
  const n = Math.max(2, Math.round(w / 1.1));
  for (let i = 0; i < n; i++) {
    const cx = -w / 2 + (i + 0.5) * (w / n);
    g.add(box(w / n - 0.1, 0.16, 0.78, cushion, cx, 0.72, 0.08, 0.98));
    const backPillow = box(w / n - 0.16, 0.5, 0.16, cushion, cx, 0.95, -0.3, 0.98);
    backPillow.rotation.x = -0.16; g.add(backPillow);
  }
  const throwPillow = box(0.42, 0.42, 0.14, 0xd4a72c, -w / 2 + 0.55, 0.92, -0.18, 0.98);
  throwPillow.rotation.set(-0.2, 0.2, 0.15); g.add(throwPillow);
  const throw2 = box(0.4, 0.4, 0.14, 0xe8dcc4, w / 2 - 0.55, 0.92, -0.18, 0.98);
  throw2.rotation.set(-0.2, -0.15, -0.1); g.add(throw2);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    g.add(cyl(0.035, 0.035, 0.18, 0x6b4a2f, (w / 2 - 0.25) * sx, 0.09, 0.42 * sz, 8));
  }
  return g;
}
function glassWall(len: number, h = 2.7, doorAt?: number) {
  // Slim frames, low-reflection glass; optional door gap (centre offset from
  // wall centre) so characters/cats can really walk in and out. Tagged as an
  // occluder: fades when it sits between camera and the focus point.
  const g = new THREE.Group();
  g.userData.occluder = true;
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xd8ecf2, transparent: true, opacity: 0.15, roughness: 0.35, metalness: 0,
  });
  const frame = 0x46685a;
  const segments: Array<[number, number]> = doorAt === undefined
    ? [[-len / 2, len / 2]]
    : [[-len / 2, doorAt - 0.5], [doorAt + 0.5, len / 2]];
  for (const [x0, x1] of segments) {
    const segLen = x1 - x0;
    if (segLen < 0.08) continue;
    const cx = (x0 + x1) / 2;
    const glass = new THREE.Mesh(new THREE.BoxGeometry(segLen, h, 0.035), glassMat);
    glass.position.set(cx, h / 2, 0); glass.userData.noAnchor = true; g.add(glass);
    g.add(box(segLen, 0.055, 0.07, frame, cx, h + 0.01, 0, 0.5),
      box(segLen, 0.07, 0.07, frame, cx, 0.035, 0, 0.5));
    const posts = Math.max(1, Math.round(segLen / 1.6));
    for (let i = 0; i <= posts; i++) {
      g.add(box(0.045, h, 0.055, frame, x0 + (i * segLen) / posts, h / 2, 0, 0.5));
    }
    // frosted TZ band
    const bandTex = canvasTexture(512, 64, (c) => {
      c.clearRect(0, 0, 512, 64);
      c.fillStyle = "rgba(255,255,255,0.4)"; c.fillRect(0, 0, 512, 64);
      c.fillStyle = "rgba(31,92,70,0.7)"; c.font = "700 36px monospace";
      c.textAlign = "center"; c.fillText("TZ · TZ · TZ · TZ", 256, 44);
    });
    bandTex.wrapS = THREE.RepeatWrapping;
    const band = new THREE.Mesh(new THREE.PlaneGeometry(segLen, 0.26),
      new THREE.MeshBasicMaterial({
        map: bandTex, transparent: true, opacity: 0.75, side: THREE.DoubleSide,
      }));
    band.position.set(cx, 1.55, 0.03); band.userData.noAnchor = true; g.add(band);
  }
  if (doorAt !== undefined) { // door header above the gap
    g.add(box(1.0, 0.055, 0.07, frame, doorAt, h + 0.01, 0, 0.5));
  }
  return g;
}

// ---- camera rig: spherical orbit state + exact screen-space gesture math ----
// Exported so gesture behaviour (anchor pinch, pan, rotate) is unit-testable
// outside the browser; createOffice drives one rig as its desired camera.
export class CameraRig {
  theta = 0.72; phi = 0.96; radius = 24;
  target = new THREE.Vector3(0, 0.6, -0.7);
  private _pos = new THREE.Vector3();
  private _fwd = new THREE.Vector3();
  private _right = new THREE.Vector3();
  private _up = new THREE.Vector3();
  private _v = new THREE.Vector3();
  clamp(): void {
    this.radius = THREE.MathUtils.clamp(this.radius, 3.4, 34);
    this.theta = THREE.MathUtils.clamp(this.theta, -1.15, 2.25);
    const phiFloor = Math.acos(
      THREE.MathUtils.clamp((0.5 - this.target.y) / this.radius, -1, 1));
    this.phi = THREE.MathUtils.clamp(this.phi, 0.16, Math.min(1.42, phiFloor));
    this.target.x = THREE.MathUtils.clamp(this.target.x, -10.6, 10.6);
    this.target.z = THREE.MathUtils.clamp(this.target.z, -7.6, 7.6);
    this.target.y = THREE.MathUtils.clamp(this.target.y, 0.15, 2.8);
  }
  frame() {
    this._pos.set(
      this.target.x + this.radius * Math.sin(this.phi) * Math.sin(this.theta),
      this.target.y + this.radius * Math.cos(this.phi),
      this.target.z + this.radius * Math.sin(this.phi) * Math.cos(this.theta));
    this._fwd.subVectors(this.target, this._pos).normalize();
    this._right.crossVectors(this._fwd, new THREE.Vector3(0, 1, 0)).normalize();
    this._up.crossVectors(this._right, this._fwd);
    return { pos: this._pos, fwd: this._fwd, right: this._right, up: this._up };
  }
  /** World point where a screen ray meets the horizontal plane y=target.y. */
  groundPoint(sx: number, sy: number, w: number, h: number, fovDeg: number):
    THREE.Vector3 | null {
    const { pos, fwd, right, up } = this.frame();
    const tanH = Math.tan(THREE.MathUtils.degToRad(fovDeg / 2));
    const ndcX = (sx / w) * 2 - 1;
    const ndcY = 1 - (sy / h) * 2;
    this._v.copy(fwd)
      .addScaledVector(right, ndcX * tanH * (w / h))
      .addScaledVector(up, ndcY * tanH)
      .normalize();
    if (Math.abs(this._v.y) < 0.02) return null;
    const t = (this.target.y - pos.y) / this._v.y;
    if (t < 0) return null;
    return pos.clone().addScaledVector(this._v, t);
  }
  /** Move scene content by (dx, dy) screen pixels: the ground point under
   *  the finger stays under the finger (exact ray/plane tracking). */
  panByPixels(dx: number, dy: number, w: number, h: number, fovDeg: number,
    atX = w / 2, atY = h / 2): void {
    const a = this.groundPoint(atX, atY, w, h, fovDeg);
    const b = this.groundPoint(atX + dx, atY + dy, w, h, fovDeg);
    if (a && b) {
      this.target.x -= b.x - a.x;
      this.target.z -= b.z - a.z;
    } else {
      const { right, fwd } = this.frame();
      const sc = (2 * this.radius * Math.tan(THREE.MathUtils.degToRad(fovDeg / 2)))
        / Math.max(1, h);
      this.target.addScaledVector(right, -dx * sc);
      this._v.set(fwd.x, 0, fwd.z).normalize();
      this.target.addScaledVector(this._v, dy * sc);
    }
    this.clamp();
  }
  project(world: THREE.Vector3, w: number, h: number, fovDeg: number):
    { x: number; y: number } | null {
    const { pos, fwd, right, up } = this.frame();
    this._v.subVectors(world, pos);
    const zc = this._v.dot(fwd);
    if (zc < 0.1) return null;
    const tanH = Math.tan(THREE.MathUtils.degToRad(fovDeg / 2));
    const ndcX = this._v.dot(right) / (zc * tanH * (w / h));
    const ndcY = this._v.dot(up) / (zc * tanH);
    return { x: ((ndcX + 1) / 2) * w, y: ((1 - ndcY) / 2) * h };
  }
  /** After zoom/rotate/tilt, shift target so `anchor` stays at (sx, sy). */
  pinAnchor(anchor: THREE.Vector3, sx: number, sy: number,
    w: number, h: number, fovDeg: number): void {
    for (let i = 0; i < 14; i++) {
      const p = this.project(anchor, w, h, fovDeg);
      if (!p) return;
      const ex = sx - p.x; const ey = sy - p.y;
      if (Math.abs(ex) < 0.4 && Math.abs(ey) < 0.4) return;
      this.panByPixels(ex, ey, w, h, fovDeg, sx, sy);
    }
  }
}

// ---- lightweight navigation grid + A* (local, no engine) ----
// Obstacle rectangles match the built layout: desks, chairs, glass partitions
// (with real door gaps), meeting table, sofas, shelves, coffee station, etc.
export const NAV = { x0: -9.9, z0: -6.9, cell: 0.34, nx: 59, nz: 41 };
const OBSTACLES: Array<[number, number, number, number]> = [
  // perimeter walls / floor edge
  [-10.3, -7.3, -9.98, 7.3], [9.98, -7.3, 10.3, 7.3],
  [-10.3, -7.3, 10.3, -6.98], [-10.3, 6.98, 10.3, 7.3],
  // glass partitions (door gaps left open)
  [-9.95, -2.48, -6.5, -2.22], [-5.5, -2.48, -5.25, -2.22], [-5.38, -6.9, -5.12, -2.35],
  [-5.35, -2.48, -2.6, -2.22], [-1.73, -6.9, -1.47, -2.35],
  [4.95, -2.33, 5.1, -2.07], [6.1, -2.33, 9.85, -2.07], [4.82, -6.9, 5.08, -2.2],
  // chairman office furniture
  [-8.85, -3.6, -6.55, -2.5], [-6.45, -3.3, -5.85, -2.7], [-9.85, -5.5, -9.05, -4.7],
  [-10.0, -6.65, -9.1, -6.05], [-10.0, -4.75, -9.55, -2.65], [-9.85, -3.05, -9.25, -2.45],
  // muse office
  [-5.8, -6.95, -4.2, -6.45], [-3.9, -3.75, -3.1, -2.95],
  [-2.28, -6.72, -1.68, -6.12], [-5.4, -3.1, -4.6, -2.5],
  // data wall cabinet + plants
  [0.25, -6.9, 3.95, -6.2], [-0.25, -6.8, 0.55, -6.0], [3.65, -6.8, 4.45, -6.0],
  // meeting room
  [5.45, -5.4, 9.35, -3.6], [9.1, -6.9, 9.9, -6.1], [4.95, -6.9, 5.75, -6.1],
  // rest area
  [4.25, 1.4, 7.75, 2.6], [5.15, 2.75, 6.85, 4.45], [2.9, 2.75, 4.3, 4.05],
  [8.9, -1.75, 9.8, 0.75], [9.1, 0.8, 9.8, 1.5], [9.15, 2.1, 9.85, 3.7],
  [2.45, 5.25, 3.55, 6.25], [9.3, 4.3, 9.9, 6.3], [7.75, 1.15, 8.55, 1.85],
  [8.5, 5.5, 9.3, 6.3], [2.2, -1.9, 3.0, -1.1],
  // front lounge
  [-7.3, 4.3, -5.5, 6.1], [-8.1, 4.8, -7.3, 5.6], [-5.5, 4.8, -4.7, 5.6],
  [-6.85, 6.05, -5.95, 6.85], [-9.7, 3.85, -8.9, 4.75], [-4.3, 6.2, 3.2, 6.9],
  [-9.9, 6.0, -9.1, 6.85], [-0.6, 4.2, 0.2, 5.0],
];
for (const [id, [x, z]] of Object.entries(SEATS)) {
  const exec = id === "chairman" || id === "muse";
  const w = exec ? 2.7 : 2.15;
  OBSTACLES.push([x - w / 2 - 0.08, z - 0.62, x + w / 2 + 0.08, z + 0.62]);
  // chair block (approach point behind it stays free)
  const cz = exec ? z - 1.02 : z + 1.02;
  OBSTACLES.push([x - 0.45, cz - 0.42, x + 0.45, cz + 0.42]);
  if (!exec) OBSTACLES.push([x - 1.15, z - 0.72, x + 1.15, z - 0.52]); // divider
}
OBSTACLES.push([RESERVED[0] - 1.15, RESERVED[1] - 0.62, RESERVED[0] + 1.15, RESERVED[1] + 0.62]);
OBSTACLES.push([RESERVED[0] - 0.45, RESERVED[1] + 0.6, RESERVED[0] + 0.45, RESERVED[1] + 1.44]);

export const navBlocked = new Uint8Array(NAV.nx * NAV.nz);
for (let j = 0; j < NAV.nz; j++) {
  for (let i = 0; i < NAV.nx; i++) {
    const cx = NAV.x0 + (i + 0.5) * NAV.cell;
    const cz = NAV.z0 + (j + 0.5) * NAV.cell;
    for (const [x0, z0, x1, z1] of OBSTACLES) {
      if (cx > x0 - 0.12 && cx < x1 + 0.12 && cz > z0 - 0.12 && cz < z1 + 0.12) {
        navBlocked[j * NAV.nx + i] = 1;
        break;
      }
    }
  }
}
function navCell(x: number, z: number): [number, number] {
  return [
    THREE.MathUtils.clamp(Math.floor((x - NAV.x0) / NAV.cell), 0, NAV.nx - 1),
    THREE.MathUtils.clamp(Math.floor((z - NAV.z0) / NAV.cell), 0, NAV.nz - 1),
  ];
}
function navFree(i: number, j: number): boolean {
  return i >= 0 && j >= 0 && i < NAV.nx && j < NAV.nz && navBlocked[j * NAV.nx + i] === 0;
}
function navSnap(x: number, z: number): [number, number] {
  const [ci, cj] = navCell(x, z);
  if (navFree(ci, cj)) return [ci, cj];
  for (let r = 1; r < 9; r++) {
    let best: [number, number] | null = null; let bestD = Infinity;
    for (let dj = -r; dj <= r; dj++) {
      for (let di = -r; di <= r; di++) {
        if (Math.max(Math.abs(di), Math.abs(dj)) !== r) continue;
        const i = ci + di; const j = cj + dj;
        if (!navFree(i, j)) continue;
        const d = di * di + dj * dj;
        if (d < bestD) { bestD = d; best = [i, j]; }
      }
    }
    if (best) return best;
  }
  return [ci, cj];
}
export function navLineClear(ax: number, az: number, bx: number, bz: number): boolean {
  const dist = Math.hypot(bx - ax, bz - az);
  const steps = Math.max(1, Math.ceil(dist / 0.16));
  for (let s = 0; s <= steps; s++) {
    const x = ax + ((bx - ax) * s) / steps;
    const z = az + ((bz - az) * s) / steps;
    const [i, j] = navCell(x, z);
    if (!navFree(i, j)) return false;
  }
  return true;
}
/** A* path on the nav grid, line-of-sight smoothed. Points are floor (y=0). */
export function findPath(from: THREE.Vector3, to: THREE.Vector3): THREE.Vector3[] {
  const [si, sj] = navSnap(from.x, from.z);
  const [ti, tj] = navSnap(to.x, to.z);
  const start = sj * NAV.nx + si; const goal = tj * NAV.nx + ti;
  const gScore = new Float32Array(NAV.nx * NAV.nz).fill(Infinity);
  const came = new Int32Array(NAV.nx * NAV.nz).fill(-1);
  const closed = new Uint8Array(NAV.nx * NAV.nz);
  const open: Array<[number, number]> = [[0, start]];
  const heapPush = (item: [number, number]) => {
    open.push(item);
    let i = open.length - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (open[parent]![0] <= open[i]![0]) break;
      [open[parent], open[i]] = [open[i]!, open[parent]!];
      i = parent;
    }
  };
  const heapPop = (): [number, number] => {
    const top = open[0]!;
    const last = open.pop()!;
    if (open.length) {
      open[0] = last;
      let i = 0;
      for (;;) {
        const l = i * 2 + 1; const r = l + 1;
        let smallest = i;
        if (l < open.length && open[l]![0] < open[smallest]![0]) smallest = l;
        if (r < open.length && open[r]![0] < open[smallest]![0]) smallest = r;
        if (smallest === i) break;
        [open[smallest], open[i]] = [open[i]!, open[smallest]!];
        i = smallest;
      }
    }
    return top;
  };
  gScore[start] = 0;
  const h = (idx: number) => {
    const i = idx % NAV.nx; const j = Math.floor(idx / NAV.nx);
    return Math.hypot(i - ti, j - tj);
  };
  let found = start === goal;
  let guard = 0;
  while (open.length && guard++ < 40000) {
    const [, cur] = heapPop();
    if (cur === goal) { found = true; break; }
    if (closed[cur]) continue;
    closed[cur] = 1;
    const ci = cur % NAV.nx; const cj = Math.floor(cur / NAV.nx);
    for (let dj = -1; dj <= 1; dj++) {
      for (let di = -1; di <= 1; di++) {
        if (di === 0 && dj === 0) continue;
        const i = ci + di; const j = cj + dj;
        if (!navFree(i, j)) continue;
        if (di !== 0 && dj !== 0 && (!navFree(ci + di, cj) || !navFree(ci, cj + dj))) continue;
        const idx = j * NAV.nx + i;
        if (closed[idx]) continue;
        const ng = gScore[cur]! + Math.hypot(di, dj);
        if (ng < gScore[idx]!) {
          gScore[idx] = ng; came[idx] = cur;
          heapPush([ng + h(idx), idx]);
        }
      }
    }
  }
  const pts: THREE.Vector3[] = [];
  if (found) {
    let cur = goal;
    const cells: number[] = [];
    while (cur !== -1) { cells.push(cur); if (cur === start) break; cur = came[cur]!; }
    cells.reverse();
    for (const idx of cells) {
      const i = idx % NAV.nx; const j = Math.floor(idx / NAV.nx);
      pts.push(new THREE.Vector3(
        NAV.x0 + (i + 0.5) * NAV.cell, 0, NAV.z0 + (j + 0.5) * NAV.cell));
    }
  }
  pts.push(new THREE.Vector3(to.x, 0, to.z));
  // greedy smoothing: skip points with clear line of sight
  const smooth: THREE.Vector3[] = [];
  let anchor = new THREE.Vector3(from.x, 0, from.z);
  let idx = 0;
  while (idx < pts.length) {
    let far = idx;
    for (let k = pts.length - 1; k > idx; k--) {
      if (navLineClear(anchor.x, anchor.z, pts[k]!.x, pts[k]!.z)) { far = k; break; }
    }
    smooth.push(pts[far]!);
    anchor = pts[far]!;
    idx = far + 1;
  }
  return smooth;
}

export function createOffice(
  container: HTMLElement,
  onSelect: (id: string) => void,
  onCameraEvent?: (e: CameraEvent) => void,
): OfficeHandle {
  screens.length = 0;
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  container.appendChild(renderer.domElement);
  renderer.domElement.style.display = "block";
  renderer.domElement.style.touchAction = "none";

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xdfe9dc);
  scene.fog = new THREE.Fog(0xdfe9dc, 42, 78);
  const camera = new THREE.PerspectiveCamera(37, 1, 0.1, 140);

  const hemi = new THREE.HemisphereLight(0xfff6e8, 0xcfd8c8, 1.05);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffe9c4, 2.1);
  sun.position.set(9, 15, 5); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -14; sun.shadow.camera.right = 14;
  sun.shadow.camera.top = 14; sun.shadow.camera.bottom = -14;
  sun.shadow.bias = -0.0004; sun.shadow.radius = 4;
  scene.add(sun);
  const fill = new THREE.DirectionalLight(0xdceaff, 0.45);
  fill.position.set(-9, 9, 11); scene.add(fill);
  const lampLights: THREE.PointLight[] = [];
  const bulbMats: THREE.MeshStandardMaterial[] = [];
  const busyLights: THREE.PointLight[] = [];
  for (let i = 0; i < 2; i++) {
    const pl = new THREE.PointLight(0xffd9a0, 0, 7, 1.6);
    scene.add(pl); busyLights.push(pl);
  }

  const room = new THREE.Group(); scene.add(room);
  const pickables: THREE.Object3D[] = [];
  const pick = (obj: THREE.Object3D, id: string) => {
    obj.userData.selectId = id; room.add(obj); pickables.push(obj); return obj;
  };

  // floor: wood planks on a model plinth, rugs per zone
  const floorTex = woodTex();
  floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping; floorTex.repeat.set(3, 2.2);
  const floor = new THREE.Mesh(new THREE.BoxGeometry(20.4, 0.3, 14.4),
    new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.72 }));
  floor.position.y = -0.15; floor.receiveShadow = true; room.add(floor);
  room.add(box(21.2, 0.36, 15.2, 0x8a6f4d, 0, -0.42, 0, 0.7));
  // soft ground disc so rotated/tilted views never show a blank void
  const groundMat = new THREE.MeshStandardMaterial({ color: 0xcdd8c4, roughness: 1 });
  const ground = new THREE.Mesh(new THREE.CircleGeometry(58, 48), groundMat);
  ground.rotation.x = -Math.PI / 2; ground.position.y = -0.7;
  ground.userData.noAnchor = true; scene.add(ground);
  room.add(box(21.2, 0.1, 15.2, 0x35544c, 0, -0.62, 0, 0.7));
  const rug = (w: number, d: number, color: number, x: number, z: number, round = false) => {
    const r = round
      ? cyl(w / 2, w / 2, 0.035, color, x, 0.02, z, 40, 1)
      : box(w, 0.035, d, color, x, 0.02, z, 1);
    r.receiveShadow = true; room.add(r); return r;
  };
  rug(4.2, 4.2, 0xe4d9c2, -7.6, -4.6);            // chairman
  rug(3.6, 4.2, 0xd8e2d2, -3.5, -4.6);            // muse
  rug(9.6, 6.4, 0xe9e4d4, -4.3, 0.7);             // employees
  rug(4.6, 4.2, 0xdce6da, 7.4, -4.5);             // meeting
  rug(7.4, 6.2, 0xe6dcc6, 6.0, 2.6);              // rest
  rug(3.2, 3.2, 0xd8e2d2, -6.4, 5.2, true);       // front lounge
  // TZ floor medallion in the walkway
  const medallionTex = canvasTexture(256, 256, (c) => {
    c.clearRect(0, 0, 256, 256);
    c.fillStyle = "#1f5c46"; c.beginPath(); c.arc(128, 128, 118, 0, Math.PI * 2); c.fill();
    c.strokeStyle = "#d4a72c"; c.lineWidth = 7;
    c.beginPath(); c.arc(128, 128, 104, 0, Math.PI * 2); c.stroke();
    c.fillStyle = "#ffffff"; c.font = "700 92px monospace";
    c.textAlign = "center"; c.fillText("TZ", 128, 162);
  });
  const medallion = new THREE.Mesh(new THREE.CircleGeometry(0.85, 40),
    new THREE.MeshBasicMaterial({ map: medallionTex, transparent: true }));
  medallion.rotation.x = -Math.PI / 2; medallion.position.set(0.9, 0.045, 0.9);
  room.add(medallion);

  // walls: warm white, deep-green wainscot, wood trim
  const wall = (w: number, h: number, d: number, x: number, y: number, z: number, color = 0xfaf5ec) => {
    const m = box(w, h, d, color, x, y, z, 0.95);
    m.userData.occluder = true; room.add(m); return m;
  };
  wall(20.4, 5.6, 0.3, 0, 2.8, -7.2);
  wall(0.3, 5.6, 14.4, -10.2, 2.8, 0, 0xf5efe2);
  wall(20.4, 1.05, 0.34, 0, 0.52, -7.18, 0x35544c);
  wall(0.34, 1.05, 14.4, -10.18, 0.52, 0, 0x35544c);
  wall(20.4, 0.14, 0.36, 0, 1.12, -7.17, 0xd9b98c);
  wall(20.4, 0.18, 0.36, 0, 5.5, -7.17, 0xd9cdb4);

  // windows with redrawn sky per day phase
  const skyCanvas = document.createElement("canvas"); skyCanvas.width = 512; skyCanvas.height = 340;
  const skyTex = new THREE.CanvasTexture(skyCanvas); skyTex.colorSpace = THREE.SRGBColorSpace;
  const drawSky = (phase: string) => {
    const c = skyCanvas.getContext("2d"); if (!c) return;
    const palettes: Record<string, [string, string, string]> = {
      dawn: ["#f6c9a0", "#f9e3c2", "#cfe0c0"], day: ["#a8d4f0", "#e2f2e4", "#c4dfae"],
      dusk: ["#e88a5f", "#f6c98f", "#9db98e"], night: ["#16233d", "#24365a", "#2c4034"],
      late: ["#0d1626", "#1a2947", "#22352a"],
    };
    const [top, mid, ground] = palettes[phase] ?? palettes.day!;
    const grad = c.createLinearGradient(0, 0, 0, 340);
    grad.addColorStop(0, top); grad.addColorStop(0.72, mid); grad.addColorStop(1, ground);
    c.fillStyle = grad; c.fillRect(0, 0, 512, 340);
    if (phase === "night" || phase === "late") {
      c.fillStyle = "#f4ead0"; c.beginPath(); c.arc(428, 62, 27, 0, Math.PI * 2); c.fill();
      c.fillStyle = top; c.beginPath(); c.arc(442, 54, 23, 0, Math.PI * 2); c.fill();
      c.fillStyle = "rgba(255,255,255,0.9)";
      for (let i = 0; i < 46; i++) {
        c.fillRect((i * 113) % 512, (i * 67) % 190, 2.4, 2.4);
      }
    } else {
      c.fillStyle = phase === "day" ? "#fff3c4" : "#ffb066";
      c.beginPath(); c.arc(phase === "dusk" ? 400 : 430, phase === "day" ? 58 : 150,
        phase === "day" ? 32 : 40, 0, Math.PI * 2); c.fill();
      c.fillStyle = "rgba(255,255,255,0.85)";
      for (const [x, y, r] of [[90, 62, 25], [132, 54, 19], [300, 46, 21], [210, 84, 16]] as const) {
        c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
      }
    }
    c.fillStyle = phase === "night" || phase === "late" ? "#31473a" : "#a8c3a0";
    c.beginPath(); c.moveTo(0, 340); c.quadraticCurveTo(140, 228, 300, 288);
    c.quadraticCurveTo(420, 326, 512, 276); c.lineTo(512, 340); c.closePath(); c.fill();
    c.fillStyle = phase === "night" || phase === "late" ? "#22344d" : "#8fb4c9";
    for (const [x, w, h] of [[26, 46, 128], [88, 36, 92], [376, 42, 110], [434, 34, 80]] as const) {
      c.fillRect(x, 340 - h, w, h);
      if (phase === "night" || phase === "late") {
        c.fillStyle = "#ffd98a";
        for (let wy = 340 - h + 12; wy < 326; wy += 18) {
          for (let wx = x + 7; wx < x + w - 8; wx += 14) {
            if ((wx * 7 + wy * 13) % 3 !== 0) c.fillRect(wx, wy, 6, 8);
          }
        }
        c.fillStyle = "#22344d";
      }
    }
    skyTex.needsUpdate = true;
  };
  drawSky("day");
  const addWindow = (x: number, y: number, z: number, w: number, h: number, rotY = 0) => {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rotY;
    const pane = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ map: skyTex }));
    g.add(pane);
    g.add(box(w + 0.18, 0.12, 0.1, 0xd9cdb4, 0, h / 2 + 0.04, 0.02),
      box(w + 0.18, 0.12, 0.1, 0xd9cdb4, 0, -h / 2 - 0.04, 0.02),
      box(0.12, h + 0.18, 0.1, 0xd9cdb4, -w / 2 - 0.04, 0, 0.02),
      box(0.12, h + 0.18, 0.1, 0xd9cdb4, w / 2 + 0.04, 0, 0.02),
      box(0.07, h, 0.07, 0xe4dac6, 0, 0, 0.03),
      box(w, 0.07, 0.07, 0xe4dac6, 0, 0, 0.03));
    // sheer curtain sides
    for (const s of [-1, 1]) {
      const curtain = box(0.34, h + 0.1, 0.06, 0xf3ead8, (w / 2 - 0.12) * s, 0, 0.09, 1);
      g.add(curtain);
    }
    room.add(g);
  };
  addWindow(-7.6, 3.35, -7.02, 3.4, 2.5);
  addWindow(-3.5, 3.35, -7.02, 2.9, 2.5);
  addWindow(-10.02, 3.35, 1.4, 3.6, 2.5, Math.PI / 2);
  addWindow(-10.02, 3.35, 5.4, 2.6, 2.5, Math.PI / 2);

  // brand sign on back wall
  const signTex = canvasTexture(1280, 240, (c) => {
    c.clearRect(0, 0, 1280, 240);
    c.fillStyle = "#1f5c46";
    c.beginPath(); c.roundRect(8, 28, 150, 150, 30); c.fill();
    c.fillStyle = "#ffffff"; c.font = "700 88px monospace"; c.textAlign = "center";
    c.fillText("TZ", 83, 138);
    c.fillStyle = "#d4a72c"; c.fillRect(8, 192, 150, 10);
    c.textAlign = "left"; c.fillStyle = "#1f5c46"; c.font = "700 92px monospace";
    c.fillText("TZ HEADQUARTERS", 196, 116);
    c.fillStyle = "#8a7f68"; c.font = "52px sans-serif";
    c.fillText("T Z 总 部", 200, 190);
  });
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(7.6, 1.42),
    new THREE.MeshBasicMaterial({ map: signTex, transparent: true }));
  sign.position.set(2.1, 4.85, -7.0); room.add(sign);

  // data wall with real stats
  const dataCanvas = document.createElement("canvas");
  dataCanvas.width = 720; dataCanvas.height = 440;
  const dataTex = new THREE.CanvasTexture(dataCanvas); dataTex.colorSpace = THREE.SRGBColorSpace;
  const dataWall = new THREE.Mesh(new THREE.PlaneGeometry(3.7, 2.26),
    new THREE.MeshBasicMaterial({ map: dataTex }));
  dataWall.position.set(2.1, 2.62, -6.98);
  room.add(box(3.9, 2.46, 0.1, 0x22352c, 2.1, 2.62, -7.05, 0.4));
  pick(dataWall, "datawall");
  const drawDataWall = (s: OfficeStats) => {
    const c = dataCanvas.getContext("2d"); if (!c) return;
    const grad = c.createLinearGradient(0, 0, 720, 440);
    grad.addColorStop(0, "#1c2f28"); grad.addColorStop(1, "#274a3a");
    c.fillStyle = grad; c.fillRect(0, 0, 720, 440);
    c.strokeStyle = "rgba(143,208,168,0.25)"; c.lineWidth = 1;
    for (let x = 0; x < 720; x += 45) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 440); c.stroke(); }
    c.fillStyle = "#d4a72c"; c.font = "700 30px monospace"; c.fillText("TZ", 34, 52);
    c.fillStyle = "#eaf4ec"; c.font = "700 34px sans-serif"; c.fillText("总部数据墙", 92, 54);
    c.fillStyle = "#8fd0a8"; c.font = "24px sans-serif";
    c.fillText(`当前项目：${s.runningProject}`, 34, 98);
    const cells: Array<[string, number]> = [
      ["今日完成", s.todayDone], ["正在执行", s.running],
      ["等待验收", s.awaiting], ["待领取", s.queued],
      ["累计完成", s.totalDone], ["可用成员", s.availableMembers],
    ];
    cells.forEach(([label, v], i) => {
      const x = 34 + (i % 3) * 228; const y = 126 + Math.floor(i / 3) * 118;
      c.fillStyle = "rgba(255,255,255,0.07)";
      c.beginPath(); c.roundRect(x, y, 204, 100, 16); c.fill();
      c.fillStyle = "#a8d8bc"; c.font = "25px sans-serif"; c.fillText(label, x + 20, y + 40);
      c.fillStyle = "#ffffff"; c.font = "700 48px sans-serif"; c.fillText(String(v), x + 20, y + 90);
    });
    c.fillStyle = "#a8d8bc"; c.font = "23px sans-serif";
    c.fillText(`可用：${s.availableNames || "—"}`, 34, 396);
    c.fillStyle = "#7fae92"; c.font = "21px sans-serif";
    c.fillText(`最近更新 ${s.updatedLabel}`, 34, 426);
    dataTex.needsUpdate = true;
  };
  drawDataWall({
    todayDone: 0, totalDone: 0, running: 0, awaiting: 0, queued: 0,
    availableMembers: 0, runningProject: "—", updatedLabel: "—", availableNames: "",
  });
  // low cabinet under data wall
  const cabinet = new THREE.Group(); cabinet.position.set(2.1, 0, -6.55);
  cabinet.add(box(3.6, 0.72, 0.55, 0xc7a878, 0, 0.4, 0),
    box(3.7, 0.07, 0.62, 0xd9b98c, 0, 0.79, 0));
  for (let i = 0; i < 4; i++) cabinet.add(box(0.03, 0.5, 0.03, 0x8a7f68, -1.35 + i * 0.9, 0.42, 0.29));
  room.add(cabinet);
  room.add(plant(0.15, -6.4, 0.95), plant(4.05, -6.4, 0.95));

  // pendant lamps
  const pendant = (x: number, z: number, withLight: boolean) => {
    const g = new THREE.Group(); g.position.set(x, 0, z);
    g.add(cyl(0.018, 0.018, 1.5, 0x55534e, 0, 4.85, 0, 8));
    const shade = cyl(0.13, 0.34, 0.34, 0x35544c, 0, 3.98, 0, 24, 0.45);
    g.add(shade);
    const bulbMat = new THREE.MeshStandardMaterial({
      color: 0xfff2d8, emissive: 0xffd9a0, emissiveIntensity: 0.25, roughness: 0.4,
    });
    bulbMats.push(bulbMat);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), bulbMat);
    bulb.position.y = 3.84; g.add(bulb);
    if (withLight) {
      const pl = new THREE.PointLight(0xffd9a0, 0, 10, 1.7);
      pl.position.set(x, 3.7, z); scene.add(pl); lampLights.push(pl);
    }
    room.add(g);
  };
  pendant(-7.6, -4.6, true); pendant(-3.5, -4.6, false);
  pendant(-4.3, 0.7, true); pendant(7.4, -4.5, true);
  pendant(6.0, 2.6, true); pendant(-6.4, 5.2, false);

  // ---- chairman office (张同舟) ----
  const chairGlassF = glassWall(4.7, 2.7, 1.6); chairGlassF.position.set(-7.6, 0, -2.35); room.add(chairGlassF);
  const chairGlassR = glassWall(4.5); chairGlassR.position.set(-5.25, 0, -4.6);
  chairGlassR.rotation.y = Math.PI / 2; room.add(chairGlassR);
  const tzPlaqueTex = canvasTexture(512, 160, (c) => {
    c.fillStyle = "#1f5c46"; c.beginPath(); c.roundRect(0, 0, 512, 160, 24); c.fill();
    c.fillStyle = "#d4a72c"; c.font = "700 64px monospace"; c.fillText("TZ", 30, 102);
    c.fillStyle = "#ffffff"; c.font = "600 44px sans-serif"; c.fillText("董事长办公室", 160, 100);
  });
  const tzPlaque = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 0.53),
    new THREE.MeshBasicMaterial({ map: tzPlaqueTex }));
  tzPlaque.position.set(-8.9, 2.15, -2.28); room.add(tzPlaque);
  const chairmanDesk = desk({
    id: "chairman", name: "张同舟 · 董事长", dual: true, dark: true, exec: true,
    accent: 0x2b2f36, chairColor: 0x3a3f47, kind: "plan",
  });
  chairmanDesk.position.set(SEATS.chairman![0], 0, SEATS.chairman![1]);
  chairmanDesk.rotation.y = Math.PI;
  pick(chairmanDesk, "chairman");
  // silver sedan model, black roof, on the desk
  const car = new THREE.Group(); car.position.set(-8.62, 0.87, -5.28); car.rotation.y = 0.5;
  const carBody = box(0.92, 0.17, 0.4, 0xc9ccd2, 0, 0.13, 0, 0.3);
  const carNose = box(0.3, 0.12, 0.38, 0xb9bcc2, 0.52, 0.1, 0, 0.3);
  const carCabin = box(0.48, 0.16, 0.36, 0x17181c, -0.05, 0.29, 0, 0.25);
  car.add(carBody, carNose, carCabin, box(0.94, 0.05, 0.42, 0x8a8f98, 0, 0.04, 0, 0.4));
  for (const [wx, wz] of [[-0.32, 0.2], [0.34, 0.2], [-0.32, -0.2], [0.34, -0.2]] as const) {
    const wheel = cyl(0.085, 0.085, 0.05, 0x1c1c1e, wx, 0.085, wz, 16, 0.6);
    wheel.rotation.x = Math.PI / 2; car.add(wheel);
    const hub = cyl(0.04, 0.04, 0.055, 0xd8dce2, wx, 0.085, wz, 12, 0.3);
    hub.rotation.x = Math.PI / 2; car.add(hub);
  }
  car.add(box(0.03, 0.06, 0.3, 0xfff2c4, 0.68, 0.12, 0, 0.3));
  room.add(car);
  // bookshelf + file cabinet + plan board + drawings (left wall)
  const chairShelf = bookshelf(2.0, 2.6);
  chairShelf.position.set(-9.78, 0, -3.7); chairShelf.rotation.y = Math.PI / 2; room.add(chairShelf);
  const fileCab = new THREE.Group(); fileCab.position.set(-9.55, 0, -6.35);
  fileCab.add(box(0.85, 1.5, 0.55, 0x9aa39c, 0, 0.75, 0, 0.5));
  for (let i = 0; i < 4; i++) {
    fileCab.add(box(0.68, 0.28, 0.03, 0x8a948c, 0, 0.28 + i * 0.34, 0.29, 0.5),
      box(0.3, 0.035, 0.03, 0x55534e, 0, 0.28 + i * 0.34, 0.32, 0.4));
  }
  room.add(fileCab);
  const planTex = canvasTexture(512, 360, (c) => {
    c.fillStyle = "#ffffff"; c.fillRect(0, 0, 512, 360);
    c.fillStyle = "#1f5c46"; c.font = "700 36px sans-serif"; c.fillText("项目计划板", 28, 54);
    const cols = ["#f2c230", "#8fd0a8", "#9fc4e8"];
    const labels = ["德阳检测", "ETS知识库", "TZ总部"];
    labels.forEach((label, col) => {
      c.fillStyle = "#f2efe4"; c.fillRect(24 + col * 162, 78, 148, 252);
      c.fillStyle = "#4a463c"; c.font = "600 25px sans-serif"; c.fillText(label, 40 + col * 162, 116);
      for (let r = 0; r < 3; r++) {
        c.fillStyle = cols[(col + r) % 3]!;
        c.beginPath(); c.roundRect(38 + col * 162, 134 + r * 62, 120, 48, 8); c.fill();
      }
    });
  });
  const planBoard = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.34),
    new THREE.MeshBasicMaterial({ map: planTex }));
  planBoard.rotation.y = Math.PI / 2; planBoard.position.set(-10.0, 2.6, -6.1); room.add(planBoard);
  const drawingTex = canvasTexture(420, 320, (c) => {
    c.fillStyle = "#f4f8fb"; c.fillRect(0, 0, 420, 320);
    c.strokeStyle = "#c3d9ea"; c.lineWidth = 1.5;
    for (let x = 0; x < 420; x += 30) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 320); c.stroke(); }
    for (let y = 0; y < 320; y += 30) { c.beginPath(); c.moveTo(0, y); c.lineTo(420, y); c.stroke(); }
    c.strokeStyle = "#2f5d84"; c.lineWidth = 4;
    c.strokeRect(60, 60, 190, 150); c.beginPath(); c.arc(320, 190, 56, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.moveTo(60, 262); c.lineTo(360, 262); c.stroke();
    c.fillStyle = "#2f5d84"; c.font = "600 24px sans-serif"; c.fillText("工程图纸", 60, 42);
  });
  const guestSofa = sofa(2.3, 0x35544c, 0x46685a);
  guestSofa.position.set(-7.7, 0, -3.0); guestSofa.rotation.y = Math.PI; room.add(guestSofa);
  room.add(cyl(0.42, 0.42, 0.06, 0x6b4a2f, -6.15, 0.52, -3.0, 24, 0.5),
    cyl(0.05, 0.05, 0.5, 0x54382a, -6.15, 0.26, -3.0, 10));
  room.add(plant(-9.55, -2.75, 0.9));

  // electric guitar (modern double-cutaway solid body) + amp
  const guitar = new THREE.Group();
  guitar.position.set(-5.78, 0.06, -3.05); guitar.rotation.set(-0.1, 0.95, 0.06);
  guitar.scale.setScalar(1.18);
  const bodyShape = new THREE.Shape();
  bodyShape.moveTo(0, -0.52);
  bodyShape.bezierCurveTo(0.42, -0.52, 0.5, -0.18, 0.4, 0.08);
  bodyShape.bezierCurveTo(0.34, 0.22, 0.2, 0.2, 0.17, 0.34);   // lower horn cutaway
  bodyShape.bezierCurveTo(0.15, 0.46, 0.24, 0.52, 0.14, 0.56); // upper horn tip
  bodyShape.bezierCurveTo(0.05, 0.5, 0.06, 0.4, 0, 0.4);
  bodyShape.bezierCurveTo(-0.06, 0.4, -0.05, 0.5, -0.14, 0.56);
  bodyShape.bezierCurveTo(-0.24, 0.52, -0.15, 0.46, -0.17, 0.34);
  bodyShape.bezierCurveTo(-0.2, 0.2, -0.34, 0.22, -0.4, 0.08);
  bodyShape.bezierCurveTo(-0.5, -0.18, -0.42, -0.52, 0, -0.52);
  const guitarBody = new THREE.Mesh(
    new THREE.ExtrudeGeometry(bodyShape, { depth: 0.13, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03 }),
    mat(0x8a3324, 0.32, 0.08));
  guitarBody.position.set(0, 0.62, -0.065); guitarBody.castShadow = true;
  guitar.add(guitarBody);
  const pickguard = new THREE.Mesh(
    new THREE.ExtrudeGeometry(bodyShape, { depth: 0.015, bevelEnabled: false }),
    mat(0xf2ead8, 0.5));
  pickguard.scale.set(0.78, 0.8, 1); pickguard.position.set(0, 0.56, 0.1);
  guitar.add(pickguard);
  guitar.add(box(0.3, 0.07, 0.04, 0x2b2f36, 0, 0.78, 0.12, 0.4),   // pickups
    box(0.3, 0.07, 0.04, 0x2b2f36, 0, 0.56, 0.12, 0.4),
    box(0.34, 0.05, 0.04, 0xc9ccd2, 0, 0.38, 0.12, 0.3));          // bridge
  for (const [kx, ky] of [[0.24, 0.34], [0.3, 0.5]] as const) {
    const knob = cyl(0.045, 0.045, 0.05, 0xf2ead8, kx, ky, 0.13, 14, 0.4);
    knob.rotation.x = Math.PI / 2; guitar.add(knob);
  }
  const neck = box(0.13, 1.05, 0.06, 0x6b4a2f, 0, 1.62, 0.02, 0.5);
  guitar.add(neck, box(0.11, 1.0, 0.02, 0x3a2a1e, 0, 1.62, 0.06, 0.5));
  for (let i = 0; i < 8; i++) guitar.add(box(0.12, 0.012, 0.015, 0xc9ccd2, 0, 1.22 + i * 0.115, 0.075, 0.3));
  const headstock = box(0.16, 0.34, 0.055, 0x8a3324, 0.03, 2.3, 0.02, 0.4);
  headstock.rotation.z = -0.12; guitar.add(headstock);
  for (let i = 0; i < 6; i++) {
    guitar.add(ball(0.028, 0xd8dce2, -0.1, 2.16 + i * 0.055, 0.05, 0.3));
  }
  const guitarStrings: THREE.Mesh[] = [];
  for (let i = 0; i < 6; i++) {
    const str = box(0.008, 1.95, 0.008, 0xe8ecf2, -0.05 + i * 0.02, 1.32, 0.14, 0.25);
    guitar.add(str); guitarStrings.push(str);
  }
  // stand
  guitar.add(box(0.5, 0.05, 0.4, 0x33322f, 0, 0.03, -0.05),
    cyl(0.025, 0.025, 0.7, 0x55534e, 0, 0.35, -0.16, 8));
  pick(guitar, "guitar");
  const amp = new THREE.Group(); amp.position.set(-5.85, 0, -3.95); amp.rotation.y = 0.9;
  const grilleTex = canvasTexture(256, 200, (c) => {
    c.fillStyle = "#2b2b28"; c.fillRect(0, 0, 256, 200);
    c.strokeStyle = "rgba(216,190,140,0.5)"; c.lineWidth = 2;
    for (let x = 0; x < 256; x += 9) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 200); c.stroke(); }
    for (let y = 0; y < 200; y += 9) { c.beginPath(); c.moveTo(0, y); c.lineTo(256, y); c.stroke(); }
  });
  amp.add(box(0.78, 0.68, 0.42, 0x3a2f28, 0, 0.36, 0, 0.7));
  const grille = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.5),
    new THREE.MeshBasicMaterial({ map: grilleTex }));
  grille.position.set(0, 0.32, 0.22); amp.add(grille);
  amp.add(box(0.66, 0.1, 0.03, 0xd4a72c, 0, 0.62, 0.22, 0.4));
  for (let i = 0; i < 4; i++) {
    const knob = cyl(0.032, 0.032, 0.04, 0xf2ead8, -0.2 + i * 0.13, 0.62, 0.25, 12, 0.4);
    knob.rotation.x = Math.PI / 2; amp.add(knob);
  }
  pick(amp, "guitar");

  // cats live in the chairman office
  const catCream = makeCat("奶油", 0xf3e3c2, 0xfbf4e2, true);
  catCream.group.scale.setScalar(1.3);
  catCream.group.position.set(-6.35, 0, -2.78);
  catCream.target.set(-6.35, 0, -2.78);
  pick(catCream.group, "cat-cream");
  const catBritish = makeCat("英短", 0x9aa3ad, 0xc9ced4, false);
  catBritish.group.scale.setScalar(1.3);
  catBritish.group.position.set(-8.95, 0, -2.82);
  catBritish.target.set(-8.95, 0, -2.82);
  pick(catBritish.group, "cat-british");
  const cats = [catCream, catBritish];
  // cat tree + bowls + scratcher
  const catTree = new THREE.Group(); catTree.position.set(-9.45, 0, -5.1);
  catTree.add(cyl(0.3, 0.34, 0.08, 0xd8c8ae, 0, 0.04, 0, 18, 0.95),
    cyl(0.09, 0.09, 1.15, 0xc9b28c, 0, 0.62, 0, 12, 0.95),
    cyl(0.34, 0.34, 0.1, 0xe8dcc4, 0, 1.24, 0, 20, 0.95),
    cyl(0.26, 0.26, 0.08, 0xe8dcc4, 0.3, 0.72, 0.15, 18, 0.95));
  room.add(catTree);
  room.add(cyl(0.16, 0.12, 0.09, 0xe88ca0, -8.95, 0.05, -2.75, 16, 0.5),
    cyl(0.16, 0.12, 0.09, 0x9fc4e8, -8.55, 0.05, -2.75, 16, 0.5));

  // ---- Muse GM office (overlooks employees) ----
  const museGlassF = glassWall(3.7, 2.7, 1.4); museGlassF.position.set(-3.5, 0, -2.35); room.add(museGlassF);
  const museGlassR = glassWall(4.5); museGlassR.position.set(-1.6, 0, -4.6);
  museGlassR.rotation.y = Math.PI / 2; room.add(museGlassR);
  const museDesk = desk({
    id: "muse", name: "Muse · 总经理", dual: true, exec: true,
    accent: 0xd4a72c, chairColor: 0x35544c, kind: "plan",
  });
  museDesk.position.set(SEATS.muse![0], 0, SEATS.muse![1]);
  museDesk.rotation.y = Math.PI;
  pick(museDesk, "muse");
  const boardTex = canvasTexture(512, 360, (c) => {
    c.fillStyle = "#ffffff"; c.fillRect(0, 0, 512, 360);
    c.fillStyle = "#1f5c46"; c.font = "700 36px sans-serif"; c.fillText("任务调度看板", 28, 54);
    const rows: Array<[string, string]> = [
      ["WorkBuddy", "#2e8b74"], ["Antigravity", "#d97706"],
      ["Codex", "#3f6fb5"], ["等待验收", "#7c5cbf"],
    ];
    rows.forEach(([label, color], i) => {
      c.fillStyle = color; c.beginPath(); c.arc(48, 106 + i * 60, 13, 0, Math.PI * 2); c.fill();
      c.fillStyle = "#4a463c"; c.font = "29px sans-serif"; c.fillText(label, 78, 116 + i * 60);
      c.fillStyle = "#d8d2c6"; c.beginPath();
      c.roundRect(300, 92 + i * 60, 170 - i * 24, 22, 11); c.fill();
    });
  });
  const taskBoard = new THREE.Mesh(new THREE.PlaneGeometry(1.85, 1.3),
    new THREE.MeshBasicMaterial({ map: boardTex }));
  taskBoard.rotation.y = -Math.PI / 2; taskBoard.position.set(-1.72, 2.15, -4.9); room.add(taskBoard);
  const museShelf = bookshelf(1.5, 2.2);
  museShelf.position.set(-5.0, 0, -6.72); room.add(museShelf);
  room.add(plant(-1.98, -6.42, 0.95), plant(-5.0, -2.8, 0.8));
  const visitorChair = chair(0x7d9b84);
  visitorChair.position.set(-3.5, 0, -3.35); visitorChair.rotation.y = Math.PI;
  room.add(visitorChair);

  // ---- employee desks + characters ----
  const characters = new Map<string, Character>();
  const deskDefs: DeskOpts[] = [
    { id: "codex", name: "Codex · 技术总监", dual: true, accent: 0x3a3f47, chairColor: 0x3a3f47, kind: "code" },
    { id: "antigravity", name: "Antigravity · AGY", dual: false, accent: 0xf2c230, chairColor: 0x8fa8c8, kind: "code" },
    { id: "workbuddy", name: "WorkBuddy · WB", dual: true, accent: 0x2e8b74, chairColor: 0x2e8b74, kind: "doc" },
    { id: "doubao", name: "豆包 · 待接入", dual: false, accent: 0xe88ca0, chairColor: 0xcbb9ae, kind: "doc" },
    { id: "deepseek", name: "DeepSeek · WB通道", dual: true, accent: 0x3f6fb5, chairColor: 0x3f6fb5, kind: "chart" },
  ];
  for (const def of deskDefs) {
    const [x, z] = SEATS[def.id]!;
    const d = desk(def); d.position.set(x, 0, z);
    pick(d, def.id);
    // desk divider with accent strip
    const divider = box(2.2, 0.85, 0.06, 0xe8e2d6, x, 1.15, z - 0.62, 0.95);
    divider.userData.occluder = true;
    room.add(divider, box(2.2, 0.09, 0.07, def.accent, x, 1.6, z - 0.62, 0.7));
  }
  const reservedDesk = desk({
    id: "reserved", name: "预留工位 · 招聘中", accent: 0xd4a72c,
    chairColor: 0x9a958c, kind: "doc",
  });
  reservedDesk.position.set(RESERVED[0], 0, RESERVED[1]);
  pick(reservedDesk, "reserved");
  const hireTex = canvasTexture(320, 200, (c) => {
    c.fillStyle = "#fff8ea"; c.fillRect(0, 0, 320, 200);
    c.strokeStyle = "#d4a72c"; c.lineWidth = 9; c.strokeRect(8, 8, 304, 184);
    c.fillStyle = "#1f5c46"; c.font = "700 72px sans-serif"; c.textAlign = "center";
    c.fillText("招聘中", 160, 102);
    c.fillStyle = "#8a7f68"; c.font = "30px sans-serif"; c.fillText("预留工位 · TZ", 160, 158);
  });
  const hire = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.6),
    new THREE.MeshBasicMaterial({ map: hireTex }));
  hire.position.set(RESERVED[0], 1.35, RESERVED[1] - 0.15); hire.rotation.x = -0.1;
  pick(hire, "reserved");

  const seatDest = (id: string): Dest => {
    const [x, z] = SEATS[id]!;
    if (id === "chairman" || id === "muse") {
      return {
        pos: new THREE.Vector3(x, 0, z - 1.02),
        approach: new THREE.Vector3(x, 0, z - 1.78), rotY: 0, kind: "seat",
      };
    }
    return {
      pos: new THREE.Vector3(x, 0, z + 1.02),
      approach: new THREE.Vector3(x, 0, z + 1.95), rotY: Math.PI, kind: "seat",
    };
  };
  for (const id of ["chairman", "muse", "codex", "antigravity", "workbuddy", "doubao", "deepseek"]) {
    const ch = makeCharacter(id);
    const pose = seatDest(id);
    ch.group.position.copy(pose.pos);
    ch.group.rotation.y = pose.rotY;
    ch.home = pose;
    ch.dest = { pos: pose.pos.clone(), approach: pose.approach.clone(), rotY: pose.rotY, kind: pose.kind };
    ch.baseRotY = pose.rotY;
    ch.lastX = pose.pos.x; ch.lastZ = pose.pos.z;
    ch.seatApproach.copy(pose.approach);
    pick(ch.group, id);
    characters.set(id, ch);
  }
  // chairman is a virtual presence, always seated at his desk
  const chairman = characters.get("chairman")!;
  chairman.member = {
    id: "chairman", name: "张同舟", title: "董事长", status: "董事长",
    busy: false, awaiting: false, bubble: "大家辛苦了，按计划推进。",
  };

  // ---- glass meeting room ----
  const meetGlassF = glassWall(4.9, 2.7, -1.8); meetGlassF.position.set(7.4, 0, -2.2); room.add(meetGlassF);
  const meetGlassL = glassWall(4.7); meetGlassL.position.set(4.95, 0, -4.55);
  meetGlassL.rotation.y = Math.PI / 2; room.add(meetGlassL);
  const meeting = new THREE.Group(); meeting.position.set(7.4, 0, -4.5);
  const tableTop = cyl(1, 1, 0.11, 0xd9b98c, 0, 0.78, 0, 36, 0.5);
  tableTop.scale.set(1.95, 1, 0.85);
  meeting.add(tableTop, box(3.0, 0.08, 0.5, 0xb99a6e, 0, 0.68, 0));
  for (const sx of [-1.45, 1.45]) {
    meeting.add(box(0.12, 0.72, 0.9, 0xa8845e, sx, 0.36, 0));
  }
  MEETING_SEATS.forEach(([mx, mz, rot]) => {
    const ch = chair(0x7d9b84);
    ch.position.set(mx - 7.4, 0, mz + 4.5);
    ch.rotation.y = rot + Math.PI;
    meeting.add(ch);
  });
  // papers, cups, laptop, plant on table
  meeting.add(box(0.46, 0.03, 0.34, 0xffffff, -0.9, 0.86, 0.25),
    box(0.42, 0.03, 0.3, 0xe8f0e8, 0.75, 0.86, -0.28),
    box(0.4, 0.03, 0.3, 0xffffff, 1.35, 0.86, 0.3));
  for (const [cx, cz] of [[-1.3, -0.3], [0.1, 0.42], [1.1, -0.42]] as const) {
    meeting.add(cyl(0.07, 0.06, 0.15, 0xffffff, cx, 0.92, cz, 14, 0.4),
      cyl(0.058, 0.058, 0.015, 0x6b4a2f, cx, 0.995, cz, 14, 0.3));
  }
  const meetLap = new THREE.Group(); meetLap.position.set(-0.25, 0.85, -0.3); meetLap.rotation.y = 0.3;
  meetLap.add(box(0.6, 0.035, 0.42, 0xb9bcc2, 0, 0, 0, 0.35));
  const meetLid = makeScreen("meeting", "chart", 0.54, 0.35);
  meetLid.position.set(0, 0.21, -0.19); meetLid.rotation.x = -0.15; meetLap.add(meetLid);
  meeting.add(meetLap);
  const meetPlant = plant(0, 0, 0.5); meetPlant.position.set(0.55, 0.84, 0.05); meeting.add(meetPlant);
  pick(meeting, "meeting");
  // big screen + whiteboard with flow chart
  const meetScreen = makeScreen("meeting", "chart", 2.5, 1.45);
  meetScreen.position.set(7.4, 2.9, -6.95); room.add(meetScreen);
  room.add(box(2.7, 1.65, 0.08, 0x2f3a34, 7.4, 2.9, -7.02, 0.4));
  const flowTex = canvasTexture(512, 384, (c) => {
    c.fillStyle = "#ffffff"; c.fillRect(0, 0, 512, 384);
    c.fillStyle = "#1f5c46"; c.font = "700 34px sans-serif"; c.fillText("协作流程", 28, 52);
    const steps = ["需求", "拆分", "执行", "审查", "验收"];
    steps.forEach((label, i) => {
      const x = 40 + i * 92; const y = 150 + (i % 2) * 90;
      c.fillStyle = ["#8fd0a8", "#9fc4e8", "#f2c230", "#f0a58e", "#7c5cbf"][i]!;
      c.beginPath(); c.roundRect(x - 36, y - 34, 78, 68, 14); c.fill();
      c.fillStyle = "#2b2b28"; c.font = "600 27px sans-serif"; c.textAlign = "center";
      c.fillText(label, x + 3, y + 10); c.textAlign = "left";
      if (i < 4) {
        c.strokeStyle = "#8a7f68"; c.lineWidth = 4;
        c.beginPath(); c.moveTo(x + 44, y); c.lineTo(x + 92 - 38, 150 + ((i + 1) % 2) * 90); c.stroke();
      }
    });
    c.fillStyle = "#8a7f68"; c.font = "24px sans-serif";
    c.fillText("TZ HEADQUARTERS · 会议室", 28, 348);
  });
  const whiteboard = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.42),
    new THREE.MeshBasicMaterial({ map: flowTex }));
  whiteboard.rotation.y = Math.PI / 2; whiteboard.position.set(5.08, 2.3, -4.5); room.add(whiteboard);
  room.add(plant(9.5, -6.5, 1.0), plant(5.35, -6.5, 0.85));

  // ---- rest area ----
  const restSofa = sofa(3.4, 0x8fae94, 0xa8c4ac);
  restSofa.position.set(SOFA[0], 0, SOFA[1]);
  pick(restSofa, "rest");
  const armchair = sofa(1.35, 0xd8c8ae, 0xe8dcc4);
  armchair.position.set(3.6, 0, 3.4); armchair.rotation.y = 0.7; room.add(armchair);
  const coffeeTable = new THREE.Group(); coffeeTable.position.set(SOFA[0], 0, SOFA[1] + 1.6);
  coffeeTable.add(cyl(0.85, 0.85, 0.07, 0xd9b98c, 0, 0.44, 0, 32, 0.5),
    cyl(0.07, 0.09, 0.42, 0xb99a6e, 0, 0.21, 0, 12),
    box(0.4, 0.05, 0.3, 0x3f6fb5, -0.25, 0.51, 0.1),
    cyl(0.07, 0.06, 0.15, 0xffffff, 0.35, 0.56, -0.15, 14, 0.4));
  room.add(coffeeTable);
  // floor lamp
  const floorLamp = new THREE.Group(); floorLamp.position.set(8.15, 0, 1.5);
  floorLamp.add(cyl(0.24, 0.28, 0.06, 0x55534e, 0, 0.03, 0, 18),
    cyl(0.03, 0.03, 1.6, 0x8a7f68, 0, 0.85, 0, 10));
  const lampShadeMat = new THREE.MeshStandardMaterial({
    color: 0xf6e8c8, emissive: 0xffd9a0, emissiveIntensity: 0.2, roughness: 0.9,
  });
  bulbMats.push(lampShadeMat);
  const lampShade = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.36, 0.44, 22, 1, true), lampShadeMat);
  lampShade.position.y = 1.78; floorLamp.add(lampShade);
  room.add(floorLamp);
  // coffee station (clickable machine) + water dispenser + snack cabinet
  const coffeeStation = new THREE.Group(); coffeeStation.position.set(9.35, 0, -0.5);
  coffeeStation.rotation.y = -Math.PI / 2;
  coffeeStation.add(box(2.4, 0.92, 0.62, 0xc7a878, 0, 0.46, 0),
    box(2.5, 0.07, 0.7, 0x6b4a33, 0, 0.96, 0, 0.5),
    box(2.4, 0.06, 0.4, 0xb99a6e, 0, 1.95, -0.1));
  for (let i = 0; i < 5; i++) {
    coffeeStation.add(cyl(0.065, 0.055, 0.14,
      [0xffffff, 0x2e8b74, 0xd4a72c, 0xe88ca0, 0x3f6fb5][i]!, -0.9 + i * 0.24, 2.05, -0.1, 12, 0.4));
  }
  const coffeeMachine = new THREE.Group(); coffeeMachine.position.set(-0.55, 1.0, 0.02);
  coffeeMachine.add(box(0.62, 0.72, 0.52, 0x2b2f36, 0, 0.36, 0, 0.4),
    box(0.5, 0.16, 0.06, 0x9fc4e8, 0, 0.6, 0.27, 0.3),
    cyl(0.05, 0.05, 0.16, 0xc9ccd2, 0, 0.34, 0.26, 12, 0.3),
    box(0.44, 0.04, 0.36, 0x55534e, 0, 0.03, 0.18, 0.4));
  const brewLightMat = new THREE.MeshStandardMaterial({
    color: 0x5fae7a, emissive: 0x2e8b5b, emissiveIntensity: 0.4, roughness: 0.4,
  });
  const brewLight = new THREE.Mesh(new THREE.SphereGeometry(0.035, 12, 10), brewLightMat);
  brewLight.position.set(0.2, 0.62, 0.29); coffeeMachine.add(brewLight);
  const brewCup = cyl(0.075, 0.06, 0.15, 0xffffff, 0, 0.13, 0.26, 14, 0.4);
  const brewLiquid = cyl(0.062, 0.062, 0.02, 0x6b4a2f, 0, 0.15, 0.26, 14, 0.25);
  brewLiquid.scale.y = 0.2;
  coffeeMachine.add(brewCup, brewLiquid);
  coffeeStation.add(coffeeMachine);
  coffeeStation.add(cyl(0.16, 0.13, 0.34, 0xe8e2d6, 0.45, 1.17, 0, 14, 0.6),
    box(0.4, 0.5, 0.3, 0x35544c, 0.92, 1.25, -0.05));
  pick(coffeeStation, "coffee");
  const dispenser = new THREE.Group(); dispenser.position.set(9.45, 0, 1.15);
  dispenser.rotation.y = -Math.PI / 2;
  dispenser.add(box(0.55, 1.15, 0.55, 0xf2efe8, 0, 0.58, 0, 0.5),
    cyl(0.24, 0.24, 0.52, 0x9fc4e8, 0, 1.44, 0, 18, 0.25),
    box(0.1, 0.08, 0.06, 0xc0392b, -0.12, 0.92, 0.3),
    box(0.1, 0.08, 0.06, 0x3f6fb5, 0.12, 0.92, 0.3),
    cyl(0.06, 0.05, 0.13, 0xffffff, 0, 0.68, 0.3, 12, 0.4));
  room.add(dispenser);
  const snackCab = new THREE.Group(); snackCab.position.set(9.5, 0, 2.9);
  snackCab.rotation.y = -Math.PI / 2;
  snackCab.add(box(1.5, 2.0, 0.5, 0x35544c, 0, 1.0, -0.05, 0.6));
  const snackColors = [0xf2c230, 0xe88ca0, 0x8fd0a8, 0x9fc4e8, 0xf0a58e, 0xc94f4f];
  for (let shelfIdx = 0; shelfIdx < 4; shelfIdx++) {
    snackCab.add(box(1.34, 0.05, 0.4, 0xd9b98c, 0, 0.32 + shelfIdx * 0.46, 0.08));
    for (let i = 0; i < 5; i++) {
      snackCab.add(box(0.2, 0.3, 0.16, snackColors[(shelfIdx * 5 + i) % snackColors.length]!,
        -0.52 + i * 0.27, 0.5 + shelfIdx * 0.46, 0.1, 0.7));
    }
  }
  const snackGlass = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.85, 0.04),
    new THREE.MeshStandardMaterial({ color: 0xcfe6ee, transparent: true, opacity: 0.22, roughness: 0.15 }));
  snackGlass.position.set(0, 1.05, 0.24); snackCab.add(snackGlass);
  pick(snackCab, "rest");
  // mini arcade
  const arcade = new THREE.Group(); arcade.position.set(3.0, 0, 5.75); arcade.rotation.y = 0.55;
  arcade.add(box(0.85, 1.7, 0.7, 0x35544c, 0, 0.85, 0, 0.55),
    box(0.9, 0.28, 0.72, 0xd4a72c, 0, 1.82, 0, 0.55));
  const arcadeCanvas = document.createElement("canvas");
  arcadeCanvas.width = 256; arcadeCanvas.height = 300;
  const arcadeTex = new THREE.CanvasTexture(arcadeCanvas); arcadeTex.colorSpace = THREE.SRGBColorSpace;
  const drawArcade = (t: number) => {
    const c = arcadeCanvas.getContext("2d"); if (!c) return;
    c.fillStyle = "#16233d"; c.fillRect(0, 0, 256, 300);
    c.fillStyle = "#8fd0a8"; c.font = "700 30px monospace"; c.textAlign = "center";
    c.fillText("TZ ARCADE", 128, 48);
    const cols = ["#f2c230", "#e88ca0", "#9fc4e8", "#8fd0a8"];
    for (let r = 0; r < 4; r++) for (let i = 0; i < 6; i++) {
      c.fillStyle = cols[(r + i) % 4]!;
      if ((r * 6 + i + Math.floor(t)) % 9 !== 0) c.fillRect(24 + i * 36, 80 + r * 26, 30, 18);
    }
    c.fillStyle = "#ffffff";
    const bx = 128 + Math.sin(t * 1.7) * 70; const by = 250 - Math.abs(Math.sin(t * 2.3)) * 60;
    c.beginPath(); c.arc(bx, by, 9, 0, Math.PI * 2); c.fill();
    c.fillRect(128 + Math.sin(t * 1.7) * 70 - 36, 272, 72, 10);
    arcadeTex.needsUpdate = true;
  };
  drawArcade(0);
  const arcadeScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.74),
    new THREE.MeshBasicMaterial({ map: arcadeTex }));
  arcadeScreen.position.set(0, 1.28, 0.36); arcadeScreen.rotation.x = -0.08; arcade.add(arcadeScreen);
  arcade.add(box(0.8, 0.08, 0.34, 0x2b2f36, 0, 0.78, 0.42, 0.5));
  const stick = cyl(0.02, 0.02, 0.2, 0xc9ccd2, -0.2, 0.92, 0.44, 8, 0.3);
  stick.rotation.x = 0.25; arcade.add(stick, ball(0.055, 0xc0392b, -0.2, 1.02, 0.47, 0.35));
  for (let i = 0; i < 3; i++) {
    arcade.add(cyl(0.045, 0.045, 0.03, snackColors[i]!, 0.08 + i * 0.14, 0.84, 0.48, 14, 0.35));
  }
  pick(arcade, "arcade");
  room.add(plant(8.9, 5.9, 1.15), plant(2.6, -1.5, 1.0), plant(9.4, 4.6, 0.9));
  const restShelf = bookshelf(1.9, 2.2);
  restShelf.position.set(9.62, 0, 5.3); restShelf.rotation.y = -Math.PI / 2; room.add(restShelf);

  // front lounge: round table, easel with drawing, planters
  const loungeTable = new THREE.Group(); loungeTable.position.set(-6.4, 0, 5.2);
  loungeTable.add(cyl(0.85, 0.85, 0.08, 0xd9b98c, 0, 0.74, 0, 32, 0.5),
    cyl(0.09, 0.13, 0.7, 0xb99a6e, 0, 0.37, 0, 12),
    box(0.44, 0.04, 0.32, 0xffffff, 0.15, 0.8, 0.1),
    cyl(0.07, 0.06, 0.15, 0x2e8b74, -0.4, 0.86, -0.2, 14, 0.4));
  room.add(loungeTable);
  for (const [cx, cz, rot] of [[-7.7, 5.2, Math.PI / 2], [-5.1, 5.2, -Math.PI / 2], [-6.4, 6.45, Math.PI]] as const) {
    const ch = chair(0x7d9b84); ch.position.set(cx, 0, cz); ch.rotation.y = rot + Math.PI;
    room.add(ch);
  }
  const easel = new THREE.Group(); easel.position.set(-9.3, 0, 4.3); easel.rotation.y = Math.PI / 2 + 0.25;
  easel.add(box(0.08, 2.1, 0.08, 0x8a6f4d, -0.55, 1.0, 0), box(0.08, 2.1, 0.08, 0x8a6f4d, 0.55, 1.0, 0),
    box(1.3, 0.08, 0.1, 0x8a6f4d, 0, 0.55, 0.05));
  const easelBoard = new THREE.Mesh(new THREE.PlaneGeometry(1.45, 1.1),
    new THREE.MeshBasicMaterial({ map: drawingTex }));
  easelBoard.position.set(0, 1.35, 0.06); easelBoard.rotation.x = -0.07; easel.add(easelBoard);
  room.add(easel);
  for (let i = 0; i < 4; i++) {
    const planter = new THREE.Group(); planter.position.set(-3.4 + i * 1.9, 0, 6.55);
    planter.add(box(1.7, 0.42, 0.55, 0xc7a878, 0, 0.21, 0, 0.8));
    for (let j = 0; j < 4; j++) {
      planter.add(ball(0.24, [0x5d8a5f, 0x6f9d6c, 0x7fae7a, 0x4e7a52][j]!,
        -0.6 + j * 0.4, 0.58, 0, 0.95));
    }
    room.add(planter);
  }
  room.add(plant(-9.5, 6.4, 1.1), plant(0.9, -6.5, 0.8), plant(-0.2, 4.6, 0.9));
  // wall clock + framed posters on left wall
  const clockTex = canvasTexture(200, 200, (c) => {
    c.fillStyle = "#ffffff"; c.beginPath(); c.arc(100, 100, 94, 0, Math.PI * 2); c.fill();
    c.strokeStyle = "#35544c"; c.lineWidth = 10; c.stroke();
    c.fillStyle = "#2b2b28";
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      c.beginPath(); c.arc(100 + Math.sin(a) * 76, 100 - Math.cos(a) * 76, i % 3 === 0 ? 6 : 3.5, 0, Math.PI * 2); c.fill();
    }
    c.strokeStyle = "#2b2b28"; c.lineWidth = 9; c.lineCap = "round";
    c.beginPath(); c.moveTo(100, 100); c.lineTo(100, 48); c.stroke();
    c.lineWidth = 6; c.beginPath(); c.moveTo(100, 100); c.lineTo(142, 122); c.stroke();
    c.fillStyle = "#d4a72c"; c.beginPath(); c.arc(100, 100, 9, 0, Math.PI * 2); c.fill();
  });
  const wallClock = new THREE.Mesh(new THREE.CircleGeometry(0.42, 36),
    new THREE.MeshBasicMaterial({ map: clockTex, transparent: true }));
  wallClock.rotation.y = Math.PI / 2; wallClock.position.set(-10.0, 3.9, -0.6); room.add(wallClock);

  // ---- environment: Beijing day/night, quality, sound ----
  let envMode: EnvMode = "auto";
  let quality: Quality = "standard";
  let envAnim = true;
  let soundOn = false;
  let phase = "day";
  const envTarget = {
    bg: new THREE.Color(0xdfe9dc), hemi: 1.05, sun: 2.1,
    sunColor: new THREE.Color(0xffe9c4), fill: 0.45, lamp: 0, bulb: 0.25,
    exposure: 1.12,
  };
  const PHASES: Record<string, typeof envTarget> = {
    dawn: { bg: new THREE.Color(0xf2e2cc), hemi: 0.95, sun: 1.7, sunColor: new THREE.Color(0xffc98f), fill: 0.35, lamp: 6, bulb: 0.9, exposure: 1.08 },
    day: { bg: new THREE.Color(0xdfe9dc), hemi: 1.05, sun: 2.1, sunColor: new THREE.Color(0xffe9c4), fill: 0.45, lamp: 0, bulb: 0.25, exposure: 1.12 },
    dusk: { bg: new THREE.Color(0xf0d9bd), hemi: 0.85, sun: 1.45, sunColor: new THREE.Color(0xffa866), fill: 0.3, lamp: 10, bulb: 1.4, exposure: 1.06 },
    night: { bg: new THREE.Color(0x1d2a3d), hemi: 0.42, sun: 0.35, sunColor: new THREE.Color(0x9fc4e8), fill: 0.12, lamp: 26, bulb: 2.2, exposure: 1.0 },
    late: { bg: new THREE.Color(0x141f30), hemi: 0.3, sun: 0.22, sunColor: new THREE.Color(0x8fb4d8), fill: 0.08, lamp: 20, bulb: 1.9, exposure: 0.96 },
  };
  const beijingHour = () => {
    try {
      return Number(new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Shanghai", hour: "numeric", hour12: false,
      }).format(new Date())) % 24;
    } catch { return new Date().getHours(); }
  };
  const applyEnv = () => {
    const h = beijingHour();
    const next = envMode === "day" ? "day" : envMode === "night" ? "night"
      : h >= 6 && h < 9 ? "dawn" : h >= 9 && h < 17 ? "day"
      : h >= 17 && h < 19 ? "dusk" : h >= 19 ? "night" : "late";
    if (next !== phase) { phase = next; drawSky(phase); }
    const p = PHASES[phase]!;
    envTarget.bg.copy(p.bg); envTarget.hemi = p.hemi; envTarget.sun = p.sun;
    envTarget.sunColor.copy(p.sunColor); envTarget.fill = p.fill;
    envTarget.lamp = p.lamp; envTarget.bulb = p.bulb; envTarget.exposure = p.exposure;
  };
  applyEnv();
  const applyQuality = () => {
    const dpr = window.devicePixelRatio || 1;
    renderer.setPixelRatio(quality === "high" ? Math.min(dpr, 2)
      : quality === "standard" ? Math.min(dpr, 1.35) : 1);
    sun.castShadow = quality !== "eco";
    const size = quality === "high" ? 2048 : 1024;
    if (sun.shadow.mapSize.x !== size) {
      sun.shadow.mapSize.set(size, size);
      if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; }
    }
    resize();
  };
  let audioCtx: AudioContext | null = null;
  const pluck = () => {
    if (!soundOn) return;
    try {
      audioCtx ??= new AudioContext();
      const notes = [329.63, 392, 493.88, 659.25];
      notes.forEach((freq, i) => {
        const osc = audioCtx!.createOscillator();
        const gain = audioCtx!.createGain();
        osc.type = "triangle"; osc.frequency.value = freq;
        const start = audioCtx!.currentTime + i * 0.07;
        gain.gain.setValueAtTime(0.12, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.7);
        osc.connect(gain).connect(audioCtx!.destination);
        osc.start(start); osc.stop(start + 0.75);
      });
    } catch { /* sound is optional */ }
  };

  // interaction fx state
  let strumUntil = 0; let brewUntil = 0; let arcadeUntil = 0;
  const softDot = canvasTexture(96, 96, (c) => {
    const grad = c.createRadialGradient(48, 48, 4, 48, 48, 46);
    grad.addColorStop(0, "rgba(255,255,255,0.95)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = grad; c.fillRect(0, 0, 96, 96);
  });
  const steam: THREE.Sprite[] = [];
  for (let i = 0; i < 7; i++) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({
      map: softDot, transparent: true, opacity: 0, depthWrite: false,
    }));
    sp.scale.set(0.22, 0.22, 1);
    sp.position.set(9.07, 2.0, -1.05);
    scene.add(sp); steam.push(sp);
  }
  const noteSprite = iconSprite("♪", "#8a3324");
  noteSprite.position.set(-5.78, 2.9, -3.0);
  (noteSprite.material as THREE.SpriteMaterial).opacity = 0;
  noteSprite.material.transparent = true;
  scene.add(noteSprite);

  // ---- camera control (V2.1 map-style gestures) ----
  // One finger / left mouse: pan. Two fingers: pinch zoom anchored at the
  // finger midpoint (raycast world anchor stays under the midpoint), twist
  // to rotate, two-finger vertical slide to tilt. Right mouse drag rotates,
  // wheel zooms at the cursor, double-tap/click focuses, long-press a person
  // to follow, WASD/arrows pan, Esc exits follow/focus.
  const view = { theta: 0.72, phi: 0.96, radius: 24, target: new THREE.Vector3(0, 0.6, -0.7) };
  const desired = new CameraRig();
  const HOME = { theta: 0.72, phi: 0.96, radius: 24, target: new THREE.Vector3(0, 0.6, -0.7) };
  let patrol = false; let patrolIdx = 0; let patrolTimer = -10;
  let followId: string | null = null;
  let labelsVisible = true;
  let gesturing = false;
  const patrolOrder = ["chairman", "muse", "codex", "antigravity", "workbuddy", "deepseek", "doubao"];
  const clampDesired = () => desired.clamp();
  const stopPatrol = () => {
    if (patrol) { patrol = false; onCameraEvent?.({ type: "manual" }); }
  };
  const setFollow = (id: string | null) => {
    if (followId !== id) { followId = id; onCameraEvent?.({ type: "follow", id }); }
  };
  const focusMember = (id: string | null) => {
    patrol = false;
    if (!id) { resetView(); return; }
    const ch = characters.get(id);
    if (ch) {
      desired.target.set(ch.group.position.x, 1.1, ch.group.position.z);
    } else if (SEATS[id]) {
      const [x, z] = SEATS[id]!;
      desired.target.set(x, 1.05, z + 0.2);
    } else { resetView(); return; }
    desired.radius = 8.5; desired.phi = 1.02;
    desired.theta = id === "chairman" || id === "muse" ? 0.55 : 0.85;
    clampDesired();
  };
  const resetView = () => {
    patrol = false; setFollow(null);
    desired.theta = HOME.theta; desired.phi = HOME.phi;
    desired.radius = HOME.radius; desired.target.copy(HOME.target);
    clampDesired();
  };
  const focusWorking = () => {
    const busy = [...characters.values()].find((c) => c.member.busy && c.member.id !== "chairman");
    const awaiting = [...characters.values()].find((c) => c.member.awaiting);
    focusMember((busy ?? awaiting)?.member.id ?? "muse");
  };

  const _v = new THREE.Vector3(); // scratch, reused every frame
  // screen-space gesture math delegates to the (unit-tested) CameraRig
  const panByPixels = (dx: number, dy: number, atX?: number, atY?: number) =>
    desired.panByPixels(dx, dy,
      container.clientWidth || 360, container.clientHeight || 320, camera.fov, atX, atY);
  const pinAnchor = (anchor: THREE.Vector3, sx: number, sy: number) =>
    desired.pinAnchor(anchor, sx, sy,
      container.clientWidth || 360, container.clientHeight || 320, camera.fov);
  const raycaster = new THREE.Raycaster();
  /** World point under a screen point: real objects first (glass, labels and
   *  decorative overlays excluded), reference plane as fallback. */
  const anchorAt = (clientX: number, clientY: number): THREE.Vector3 => {
    const rect = el.getBoundingClientRect();
    const ndc = new THREE.Vector2(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects([...pickables, floor], true);
    for (const hit of hits) {
      if (hit.object instanceof THREE.Sprite) continue;
      if (hit.object.userData.noAnchor) continue;
      const m = (hit.object as THREE.Mesh).material as THREE.Material | undefined;
      if (m && m.transparent && m.opacity < 0.45) continue; // glass
      return hit.point.clone();
    }
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.75);
    const out = new THREE.Vector3();
    if (raycaster.ray.intersectPlane(plane, out)) return out;
    return desired.target.clone();
  };
  const pickAt = (clientX: number, clientY: number): string | null => {
    const rect = el.getBoundingClientRect();
    const ndc = new THREE.Vector2(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects(pickables, true);
    for (const hit of hits) {
      if (hit.object instanceof THREE.Sprite) continue;
      let obj: THREE.Object3D | null = hit.object;
      while (obj && !obj.userData.selectId) obj = obj.parent;
      if (obj?.userData.selectId) return String(obj.userData.selectId);
    }
    return null;
  };
  const focusPoint = (clientX: number, clientY: number) => {
    const anchor = anchorAt(clientX, clientY);
    anchor.y = THREE.MathUtils.clamp(anchor.y, 0.3, 2.2);
    desired.target.copy(anchor);
    desired.radius = desired.radius < 5.5 ? 13 : Math.max(4.2, desired.radius * 0.52);
    desired.phi = THREE.MathUtils.clamp(desired.phi, 0.7, 1.12);
    clampDesired();
  };

  const interact = (id: string, now: number) => {
    const ch = characters.get(id);
    if (ch) ch.waveUntil = now + 2.2;
    if (id === "cat-cream" || id === "cat-british") {
      const cat = id === "cat-cream" ? catCream : catBritish;
      cat.hopUntil = now + 0.55; cat.state = "sit"; cat.until = now + 2.5;
      if (!cat.heart) {
        cat.heart = iconSprite("♥", "#e0658a");
        cat.heart.scale.set(0.42, 0.42, 1);
        cat.group.add(cat.heart);
      }
      cat.heart.position.set(0, 1.05, 0.2);
      (cat.heart.material as THREE.SpriteMaterial).opacity = 1;
    }
    if (id === "guitar") { strumUntil = now + 1.6; pluck(); }
    if (id === "coffee") brewUntil = now + 3.2;
    if (id === "arcade") arcadeUntil = now + 2.5;
  };

  interface Ptr { x: number; y: number; button: number; type: string }
  const pointers = new Map<number, Ptr>();
  let downAt = 0; let downPos = { x: 0, y: 0 }; let downId = -1;
  let dragMoved = false; let longPressed = false;
  let longTimer: ReturnType<typeof setTimeout> | null = null;
  let lastTapAt = 0; let lastTapPos = { x: 0, y: 0 };
  // two-finger gesture state
  let pinch: {
    dist: number; angle: number; midX: number; midY: number;
    anchor: THREE.Vector3; tiltMode: boolean;
  } | null = null;
  // inertia (screen px / second for pan, rad / second for rotate)
  const inertia = { panX: 0, panY: 0, theta: 0, phi: 0 };
  let lastMoveAt = 0;
  const el = renderer.domElement;
  el.tabIndex = 0;
  el.style.outline = "none";
  el.setAttribute("aria-label",
    "3D微缩办公室：单指拖动平移，双指缩放旋转，双击聚焦，长按人物跟随，单击人物查看详情");
  el.addEventListener("contextmenu", (e) => e.preventDefault());

  const beginPinch = () => {
    const [a, b] = [...pointers.values()];
    if (!a || !b) return;
    const midX = (a.x + b.x) / 2; const midY = (a.y + b.y) / 2;
    pinch = {
      dist: Math.hypot(a.x - b.x, a.y - b.y),
      angle: Math.atan2(b.y - a.y, b.x - a.x),
      midX, midY, anchor: anchorAt(midX, midY), tiltMode: false,
    };
    if (longTimer) { clearTimeout(longTimer); longTimer = null; }
  };
  el.addEventListener("pointerdown", (e) => {
    el.focus({ preventScroll: true });
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, button: e.button, type: e.pointerType });
    try { el.setPointerCapture(e.pointerId); } catch { /* noop */ }
    gesturing = true;
    inertia.panX = inertia.panY = inertia.theta = inertia.phi = 0;
    stopPatrol();
    if (pointers.size === 1) {
      downAt = performance.now(); downPos = { x: e.clientX, y: e.clientY };
      downId = e.pointerId; dragMoved = false; longPressed = false;
      if (e.pointerType === "touch" || e.pointerType === "pen") {
        const sx = e.clientX; const sy = e.clientY;
        longTimer = setTimeout(() => {
          if (pointers.size !== 1 || dragMoved) return;
          const id = pickAt(sx, sy);
          if (id && characters.has(id)) {
            longPressed = true;
            setFollow(id);
            desired.radius = Math.min(desired.radius, 8);
            clampDesired();
            try { navigator.vibrate?.(12); } catch { /* noop */ }
          }
        }, 550);
      }
    } else if (pointers.size === 2) {
      dragMoved = true;
      beginPinch();
    }
  });
  el.addEventListener("pointermove", (e) => {
    const prev = pointers.get(e.pointerId); if (!prev) return;
    const dx = e.clientX - prev.x; const dy = e.clientY - prev.y;
    pointers.set(e.pointerId, { ...prev, x: e.clientX, y: e.clientY });
    const now = performance.now();
    const dtMove = Math.max(8, now - lastMoveAt) / 1000;
    lastMoveAt = now;
    if (pointers.size === 2 && pinch) {
      const [a, b] = [...pointers.values()];
      if (!a || !b) return;
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      const angle = Math.atan2(b.y - a.y, b.x - a.x);
      const midX = (a.x + b.x) / 2; const midY = (a.y + b.y) / 2;
      const midDx = midX - pinch.midX; const midDy = midY - pinch.midY;
      let dAngle = angle - pinch.angle;
      while (dAngle > Math.PI) dAngle -= Math.PI * 2;
      while (dAngle < -Math.PI) dAngle += Math.PI * 2;
      const distRatio = pinch.dist > 0 ? dist / pinch.dist : 1;
      // two-finger vertical slide (fingers moving together) tilts the view
      if (!pinch.tiltMode && Math.abs(midDy) > 3 && Math.abs(midDy) > Math.abs(midDx) * 1.7
        && Math.abs(distRatio - 1) < 0.012 && Math.abs(dAngle) < 0.012) {
        pinch.tiltMode = true;
      }
      if (pinch.tiltMode && Math.abs(distRatio - 1) < 0.03 && Math.abs(dAngle) < 0.03) {
        desired.phi -= midDy * 0.0032;
        clampDesired();
        const rect = el.getBoundingClientRect();
        pinAnchor(pinch.anchor, midX - rect.left, midY - rect.top);
      } else {
        pinch.tiltMode = false;
        if (dist > 0 && pinch.dist > 0) desired.radius /= distRatio;
        if (Math.abs(dAngle) > 0.0015) desired.theta += dAngle * 0.9;
        clampDesired();
        const rect = el.getBoundingClientRect();
        pinAnchor(pinch.anchor, midX - rect.left, midY - rect.top);
      }
      pinch.dist = dist; pinch.angle = angle; pinch.midX = midX; pinch.midY = midY;
      return;
    }
    if (pointers.size !== 1) return;
    if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 7) {
      dragMoved = true;
      if (longTimer) { clearTimeout(longTimer); longTimer = null; }
    }
    if (!dragMoved) return;
    const rotating = prev.button === 2 || prev.button === 1 || e.altKey;
    if (rotating) {
      desired.theta -= dx * 0.0052;
      desired.phi -= dy * 0.0042;
      clampDesired();
      inertia.theta = -dx * 0.0052 / dtMove;
      inertia.phi = -dy * 0.0042 / dtMove;
    } else {
      if (followId) setFollow(null); // manual pan leaves follow mode
      const rect = el.getBoundingClientRect();
      panByPixels(dx, dy, prev.x - rect.left, prev.y - rect.top);
      inertia.panX = dx / dtMove;
      inertia.panY = dy / dtMove;
    }
  });
  const endPointer = (e: PointerEvent) => {
    const wasSingle = pointers.size === 1 && e.pointerId === downId;
    const quick = performance.now() - downAt < 350;
    const still = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) < 9;
    pointers.delete(e.pointerId);
    if (longTimer) { clearTimeout(longTimer); longTimer = null; }
    if (pointers.size === 1 && pinch) {
      // one finger lifted: remaining finger continues as pan, no jump
      pinch = null;
      const [rest] = [...pointers.entries()];
      if (rest) {
        downId = rest[0];
        downPos = { x: rest[1].x, y: rest[1].y };
        downAt = performance.now();
        dragMoved = true; // suppress tap after a pinch
      }
      return;
    }
    if (pointers.size === 0) {
      pinch = null;
      gesturing = false;
      // cap inertia so a flick glides but never flies away
      inertia.panX = THREE.MathUtils.clamp(inertia.panX, -900, 900);
      inertia.panY = THREE.MathUtils.clamp(inertia.panY, -900, 900);
      inertia.theta = THREE.MathUtils.clamp(inertia.theta, -1.6, 1.6);
      inertia.phi = THREE.MathUtils.clamp(inertia.phi, -1.2, 1.2);
      if (performance.now() - lastMoveAt > 90) {
        inertia.panX = inertia.panY = inertia.theta = inertia.phi = 0;
      }
    }
    if (!wasSingle || !quick || !still || dragMoved || longPressed) return;
    inertia.panX = inertia.panY = 0;
    const now = performance.now();
    const isDouble = now - lastTapAt < 360
      && Math.hypot(e.clientX - lastTapPos.x, e.clientY - lastTapPos.y) < 52;
    lastTapAt = now; lastTapPos = { x: e.clientX, y: e.clientY };
    if (isDouble) {
      stopPatrol(); setFollow(null);
      focusPoint(e.clientX, e.clientY);
      lastTapAt = 0;
      return;
    }
    const id = pickAt(e.clientX, e.clientY);
    if (id) {
      interact(id, clock.getElapsedTime());
      onSelect(id);
    }
  };
  el.addEventListener("pointerup", endPointer);
  el.addEventListener("pointercancel", (e) => {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinch = null;
    if (pointers.size === 0) gesturing = false;
    if (longTimer) { clearTimeout(longTimer); longTimer = null; }
  });
  el.addEventListener("wheel", (e) => {
    e.preventDefault();
    stopPatrol();
    const rect = el.getBoundingClientRect();
    if (e.shiftKey) { // trackpad / shift-wheel pan
      if (followId) setFollow(null);
      panByPixels(-e.deltaX, -e.deltaY);
      return;
    }
    const anchor = anchorAt(e.clientX, e.clientY);
    const factor = Math.exp(e.deltaY * (e.ctrlKey ? 0.01 : 0.0016));
    desired.radius *= factor;
    clampDesired();
    pinAnchor(anchor, e.clientX - rect.left, e.clientY - rect.top);
  }, { passive: false });
  el.addEventListener("dblclick", (e) => {
    // pointerup double-tap path already handles touch; mouse dblclick may
    // double-fire after two taps, so only act if no recent tap handled it
    if (performance.now() - lastTapAt < 500) return;
    stopPatrol(); setFollow(null);
    focusPoint(e.clientX, e.clientY);
  });
  const keysDown = new Set<string>();
  el.addEventListener("keydown", (e) => {
    const k = e.key.toLowerCase();
    if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(k)) e.preventDefault();
    if (k === "escape") {
      if (followId) setFollow(null);
      else resetView();
      return;
    }
    if (k === "r") { resetView(); return; }
    keysDown.add(k);
    stopPatrol();
  });
  el.addEventListener("keyup", (e) => keysDown.delete(e.key.toLowerCase()));
  el.addEventListener("blur", () => keysDown.clear());

  scene.traverse((o) => {
    if (o instanceof THREE.Mesh && o.castShadow) {
      o.geometry.computeBoundingSphere();
      if ((o.geometry.boundingSphere?.radius ?? 1) < 0.17) o.castShadow = false;
    }
  });
  // ---- occluder fade registry (glass, walls, shelves, dividers) ----
  interface Occluder {
    mats: Array<{ mat: THREE.MeshStandardMaterial | THREE.MeshBasicMaterial; base: number }>;
    fade: number; // 0 = normal, 1 = faded
    wantFade: boolean;
  }
  const occluders: Occluder[] = [];
  const occluderMeshes: THREE.Mesh[] = [];
  room.traverse((o) => {
    if (!o.userData.occluder) return;
    const occ: Occluder = { mats: [], fade: 0, wantFade: false };
    o.traverse((m) => {
      if (m instanceof THREE.Mesh) {
        const mat = m.material as THREE.MeshStandardMaterial;
        if (!occ.mats.some((x) => x.mat === mat)) {
          occ.mats.push({ mat, base: mat.opacity });
        }
        m.userData.occ = occ;
        occluderMeshes.push(m);
      }
    });
    if (occ.mats.length) occluders.push(occ);
  });
  let lastOcclusionCheck = -1;
  const lastOccCam = new THREE.Vector3(1e9, 0, 0);
  const updateOcclusion = (t: number, dt: number) => {
    if (t - lastOcclusionCheck > 0.2
      && (camera.position.distanceToSquared(lastOccCam) > 0.04 || followId)) {
      lastOccCam.copy(camera.position);
      lastOcclusionCheck = t;
      const focus = followId && characters.get(followId)
        ? _v.set(characters.get(followId)!.group.position.x, 1.3,
            characters.get(followId)!.group.position.z).clone()
        : desired.target.clone();
      const dist = camera.position.distanceTo(focus);
      raycaster.set(camera.position,
        focus.clone().sub(camera.position).normalize());
      raycaster.far = Math.max(0.5, dist - 0.55);
      const hits = raycaster.intersectObjects(occluderMeshes, false);
      for (const occ of occluders) occ.wantFade = false;
      for (const hit of hits) {
        const occ = hit.object.userData.occ as Occluder | undefined;
        if (occ) occ.wantFade = true;
      }
      raycaster.far = Infinity;
    }
    for (const occ of occluders) {
      const goal = occ.wantFade ? 1 : 0;
      if (Math.abs(occ.fade - goal) < 0.005) continue;
      occ.fade += (goal - occ.fade) * Math.min(1, dt * 7);
      for (const { mat, base } of occ.mats) {
        mat.transparent = true;
        mat.opacity = base * (1 - occ.fade * 0.88);
        mat.depthWrite = occ.fade < 0.4;
      }
    }
  };

  let firstSize = true;
  function resize() {
    const w = container.clientWidth || 360; const h = container.clientHeight || 320;
    renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix();
    if (firstSize) {
      firstSize = false;
      if (w / h < 1.05) { HOME.radius = 27.5; view.radius = 27.5; desired.radius = 27.5; }
      else if (w / h > 1.7) { HOME.radius = 21.5; view.radius = 21.5; desired.radius = 21.5; }
    }
  }
  resize();
  const ro = new ResizeObserver(resize); ro.observe(container);

  // ---- data update from adapter ----
  const sameDest = (a: Dest, b: Dest) =>
    a.kind === b.kind && a.pos.distanceToSquared(b.pos) < 0.001;
  const update = (members: OfficeMember[], stats: OfficeStats) => {
    drawDataWall(stats);
    const meetingIds = members.filter((m) => m.inMeeting).map((m) => m.id);
    const exhaustedIds = members.filter((m) => m.status === "额度耗尽").map((m) => m.id);
    for (const m of members) {
      const ch = characters.get(m.id); if (!ch) continue;
      ch.member = m;
      const badgeKey = `${m.name}|${m.title ?? ""}|${m.status}|${m.stale ? "stale" : ""}`;
      if (badgeKey !== ch.badgeKey) {
        ch.badgeKey = badgeKey;
        if (ch.badgeShort) ch.group.remove(ch.badgeShort);
        if (ch.badgeFull) ch.group.remove(ch.badgeFull);
        const sub = m.id === "deepseek" ? "WorkBuddy 通道"
          : `${m.title ? `${m.title} · ` : ""}${m.status}${m.stale ? " · 待同步" : ""}`;
        ch.badgeShort = badgeSprite(m.name, m.status);
        ch.badgeFull = badgeSprite(m.name, m.status, sub);
        ch.badgeShort.position.set(0, 2.62, 0);
        ch.badgeFull.position.set(0, 2.62, 0);
        ch.group.add(ch.badgeShort, ch.badgeFull);
      }
      if (ch.icon) { ch.group.remove(ch.icon); ch.icon = null; }
      const iconDef: Record<string, [string, string]> = {
        "额度耗尽": ["Z", "#d97706"], "需要登录": ["!", "#c0392b"],
        "等待验收": ["✓", "#7c5cbf"], "等待核查": ["?", "#d97706"],
      };
      const def = m.failed ? ["!", "#c0392b"] as [string, string]
        : m.awaiting ? iconDef["等待验收"]
        : m.completed ? ["✓", "#2e8b5b"] as [string, string]
        : m.stale ? ["◷", "#9a958c"] as [string, string]
        : iconDef[m.status];
      if (def) {
        ch.icon = iconSprite(def[0], def[1]);
        ch.icon.position.set(0.82, 2.98, 0);
        ch.group.add(ch.icon);
      }
      if (m.bubble && m.bubble !== ch.bubbleText) {
        ch.bubbleText = m.bubble;
        if (ch.bubble) ch.group.remove(ch.bubble);
        ch.bubble = bubbleSprite(m.bubble);
        ch.bubble.position.set(0, 3.5, 0);
        ch.group.add(ch.bubble);
      } else if (!m.bubble && ch.bubble) {
        ch.group.remove(ch.bubble); ch.bubble = null; ch.bubbleText = "";
      }
      // where the character belongs, driven by real status
      const meetingIdx = meetingIds.indexOf(m.id);
      const sofaIdx = exhaustedIds.indexOf(m.id);
      let home: Dest;
      if (meetingIdx >= 0 && MEETING_SEATS[meetingIdx]) {
        const [mx, mz, rot] = MEETING_SEATS[meetingIdx]!;
        const out = mz < -4.5 ? -1 : 1;
        home = {
          pos: new THREE.Vector3(mx, 0, mz),
          approach: new THREE.Vector3(mx, 0, mz + out * 0.95),
          rotY: rot, kind: "seat",
        };
      } else if (sofaIdx >= 0) {
        const sx = SOFA[0] + 0.55 + sofaIdx * 0.95;
        home = {
          pos: new THREE.Vector3(sx, 0.2, SOFA[1] + 0.02),
          // approach from south-east of the sofa, clear of the coffee table
          approach: new THREE.Vector3(7.5, 0, SOFA[1] + 1.3),
          rotY: 0.35, kind: "sofa",
        };
      } else {
        home = seatDest(m.id);
      }
      const homeChanged = !sameDest(ch.home, home);
      ch.home = home;
      ch.baseRotY = home.rotY;
      if (!ch.placed) {
        ch.placed = true;
        ch.dest = { pos: home.pos.clone(), approach: home.approach.clone(), rotY: home.rotY, kind: home.kind };
        ch.group.position.copy(home.pos);
        ch.group.rotation.y = home.rotY;
        ch.sit = home.kind === "stand" ? 0 : 1;
        ch.mode = home.kind === "stand" ? "standing" : "seated";
        ch.lastX = home.pos.x; ch.lastZ = home.pos.z;
        ch.seatApproach.copy(home.approach);
      } else if (homeChanged && ch.tripHome) {
        // real status moved them: state machine walks there (no teleport)
        ch.dest = { pos: home.pos.clone(), approach: home.approach.clone(), rotY: home.rotY, kind: home.kind };
        ch.path = [];
      } else if (!ch.tripHome && (m.busy || m.awaiting || m.inMeeting)) {
        // work arrived during an idle stroll: head back now
        ch.tripHome = true;
        ch.dest = { pos: home.pos.clone(), approach: home.approach.clone(), rotY: home.rotY, kind: home.kind };
        ch.path = [];
        ch.actionKind = "";
      }
    }
    // chairman badge/bubble once
    if (!chairman.badgeShort) {
      chairman.badgeShort = badgeSprite("张同舟", "董事长");
      chairman.badgeFull = badgeSprite("张同舟", "董事长", "董事长");
      chairman.badgeShort.position.set(0, 2.62, 0);
      chairman.badgeFull.position.set(0, 2.62, 0);
      chairman.group.add(chairman.badgeShort, chairman.badgeFull);
      chairman.bubbleText = chairman.member.bubble ?? "";
      chairman.bubble = bubbleSprite(chairman.bubbleText);
      chairman.bubble.position.set(0, 3.5, 0);
      chairman.group.add(chairman.bubble);
      chairman.placed = true;
    }
  };

  // ---- animation ----
  let raf = 0;
  let fpsEma = 60;
  let frameNo = 0;
  let lastScreenDraw = -1; let lastArcadeDraw = -1; let lastEnvCheck = 0;
  let bubbleIdx = 0; let bubbleUntil = 0; let activeBubble: Character | null = null;
  const clock = new THREE.Clock();
  const catSpots: Array<[number, number, number]> = [
    [-8.7, 0, -3.35], [-6.5, 0, -3.5], [-8.9, 0, -5.9], [-6.1, 0, -4.3],
    [-7.15, 0.82, -3.05], [-8.25, 0.82, -3.05], [-9.45, 1.3, -5.1],
    [-7.6, 0, -2.85], [-5.85, 0, -5.6],
  ];
  // Idle-life destinations (local ambience only; never changes real status).
  interface IdleSpot { x: number; y?: number; z: number; rotY: number; kind: Dest["kind"]; action: string }
  const IDLE_SPOTS: Record<string, IdleSpot[]> = {
    chairman: [
      { x: -6.35, z: -3.55, rotY: 0.9, kind: "stand", action: "guitar" },
      { x: -7.7, y: 0.2, z: -3.0, rotY: Math.PI, kind: "sofa", action: "rest" },
      { x: -8.7, z: -6.35, rotY: Math.PI, kind: "stand", action: "look" },
    ],
    muse: [
      { x: -3.5, z: -2.95, rotY: 0, kind: "stand", action: "patrol" },
      { x: -2.35, z: -4.9, rotY: Math.PI / 2, kind: "stand", action: "board" },
      { x: 8.5, z: -0.5, rotY: Math.PI / 2, kind: "stand", action: "coffee" },
    ],
    codex: [
      { x: 8.5, z: -1.05, rotY: Math.PI / 2, kind: "stand", action: "coffee" },
      { x: -4.95, z: 5.2, rotY: -Math.PI / 2, kind: "stand", action: "think" },
    ],
    antigravity: [
      { x: 3.0, z: 4.8, rotY: 0, kind: "stand", action: "arcade" },
      { x: 8.75, z: 2.9, rotY: Math.PI / 2, kind: "stand", action: "snack" },
      { x: 8.5, z: -0.5, rotY: Math.PI / 2, kind: "stand", action: "coffee" },
    ],
    workbuddy: [
      { x: 2.1, z: -5.75, rotY: Math.PI, kind: "stand", action: "files" },
      { x: 8.5, z: -0.5, rotY: Math.PI / 2, kind: "stand", action: "coffee" },
    ],
    deepseek: [
      { x: 8.85, z: 5.3, rotY: Math.PI / 2, kind: "stand", action: "read" },
      { x: -4.95, z: 5.2, rotY: -Math.PI / 2, kind: "stand", action: "read" },
    ],
  };
  const ACTION_DUR: Record<string, number> = {
    guitar: 9, rest: 10, look: 7, patrol: 7, board: 8, coffee: 8,
    think: 8, arcade: 10, snack: 7, files: 8, read: 9,
  };
  const damp = (cur: number, goal: number, rate: number, dt: number) =>
    cur + (goal - cur) * Math.min(1, dt * rate);
  const turnToward = (ch: Character, rotY: number, dt: number, rate = 6) => {
    let d = rotY - ch.group.rotation.y;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    ch.group.rotation.y += d * Math.min(1, dt * rate);
    return Math.abs(d);
  };
  const startWalk = (ch: Character) => {
    ch.path = findPath(ch.group.position, ch.dest.approach);
    ch.pathIdx = 0;
    ch.mode = "walking";
    ch.stuckTime = 0;
  };
  const goHome = (ch: Character, t: number) => {
    ch.tripHome = true;
    ch.actionKind = ""; ch.actionUntil = 0;
    ch.dest = {
      pos: ch.home.pos.clone(), approach: ch.home.approach.clone(),
      rotY: ch.home.rotY, kind: ch.home.kind,
    };
    ch.path = [];
    ch.idleNext = t + (ch.member.status === "额度耗尽" ? 50 + Math.random() * 50 : 24 + Math.random() * 40);
  };
  const eligibleIdle = (ch: Character) => {
    const m = ch.member;
    if (!envAnim || !ch.tripHome) return false;
    if (m.id === "doubao") return false;
    if (m.busy || m.awaiting || m.inMeeting || m.failed) return false;
    if (["待接入", "需要登录"].includes(m.status)) return false;
    return true;
  };
  const tickCharacter = (ch: Character, t: number, dt: number) => {
    const pos = ch.group.position;
    // idle trip trigger (staggered, at most two strollers at once)
    if ((ch.mode === "seated" || ch.mode === "standing") && t > ch.idleNext
      && eligibleIdle(ch) && ch.dest.pos.distanceToSquared(ch.home.pos) < 0.01) {
      const strollers = [...characters.values()].filter((c) => !c.tripHome).length;
      const spots = IDLE_SPOTS[ch.member.id];
      if (spots && strollers < 2) {
        const spot = spots[Math.floor(Math.random() * spots.length)]!;
        ch.tripHome = false;
        ch.actionKind = spot.action; ch.actionUntil = 0;
        ch.dest = {
          pos: new THREE.Vector3(spot.x, spot.y ?? 0, spot.z),
          approach: new THREE.Vector3(spot.x, 0, spot.z + (spot.kind === "sofa" ? -1.25 : 0)),
          rotY: spot.rotY, kind: spot.kind,
        };
        if (spot.kind === "sofa") ch.dest.approach.set(spot.x, 0, spot.z - 1.25);
        ch.path = [];
      } else {
        ch.idleNext = t + 8 + Math.random() * 10;
      }
    }
    // seated: only move if the destination seat/spot itself changed;
    // standing: move if not yet at the destination approach point
    const needMove = ch.mode === "seated"
      ? ch.dest.kind === "stand" || pos.distanceTo(ch.dest.pos) > 0.2
      : pos.distanceTo(ch.dest.approach) > 0.14;
    switch (ch.mode) {
      case "seated": {
        if (needMove) { ch.mode = "rising"; break; }
        turnToward(ch, t < ch.waveUntil && ch.baseRotY > 2 ? 0.75 : ch.dest.rotY, dt, 4);
        if (ch.actionKind && ch.actionUntil === 0) {
          ch.actionUntil = t + (ACTION_DUR[ch.actionKind] ?? 8);
        }
        if (ch.actionKind && t > ch.actionUntil && !ch.tripHome) goHome(ch, t);
        break;
      }
      case "rising": {
        ch.sit = Math.max(0, ch.sit - dt / 0.78);
        if (ch.sit < 0.6) {
          // step back clear of the chair/sofa we are leaving
          pos.x = damp(pos.x, ch.seatApproach.x, 3.2, dt);
          pos.z = damp(pos.z, ch.seatApproach.z, 3.2, dt);
        }
        pos.y = damp(pos.y, 0, 4, dt);
        if (ch.sit <= 0) startWalk(ch);
        break;
      }
      case "walking": {
        if (ch.actionKind === "cat" && t < ch.actionUntil) { ch.moving = false; break; }
        if (ch.actionKind === "cat") ch.actionKind = ch.tripHome ? "" : ch.actionKind;
        const target = ch.path[ch.pathIdx];
        if (!target) {
          if (ch.dest.kind === "stand") {
            ch.mode = "standing";
            if (ch.actionKind && ch.actionUntil === 0) {
              ch.actionUntil = t + (ACTION_DUR[ch.actionKind] ?? 8);
              if (ch.actionKind === "coffee") brewUntil = t + 3.4;
              if (ch.actionKind === "guitar") { strumUntil = t + 8; pluck(); }
            }
            if (ch.tripHome) ch.idleNext = t + (ch.member.status === "额度耗尽" ? 50 + Math.random() * 50 : 24 + Math.random() * 40);
          } else {
            ch.mode = "sitting";
          }
          ch.moving = false;
          break;
        }
        const dx = target.x - pos.x; const dz = target.z - pos.z;
        const dist = Math.hypot(dx, dz);
        if (dist < 0.12) { ch.pathIdx += 1; break; }
        const wantYaw = Math.atan2(dx, dz);
        const turnErr = turnToward(ch, wantYaw, dt, 7);
        const speed = (ch.member.id === "chairman" ? 1.2 : 1.45)
          * (turnErr > 0.9 ? 0.35 : 1) * Math.min(1, 0.35 + dist);
        // gentle separation from other walkers
        let sepX = 0; let sepZ = 0;
        for (const other of characters.values()) {
          if (other === ch || other.mode !== "walking") continue;
          const ox = pos.x - other.group.position.x;
          const oz = pos.z - other.group.position.z;
          const od = Math.hypot(ox, oz);
          if (od > 0.01 && od < 0.62) { sepX += (ox / od) * 0.35; sepZ += (oz / od) * 0.35; }
        }
        const step = Math.min(dist, speed * dt);
        pos.x += (dx / dist) * step + sepX * dt;
        pos.z += (dz / dist) * step + sepZ * dt;
        pos.y = damp(pos.y, 0, 6, dt);
        ch.walkPhase += (step * Math.PI) / 0.62; // stride-matched cadence
        ch.moving = true;
        // pause to greet a nearby cat (low frequency)
        if (envAnim && t > ch.catNext && ch.member.id !== "doubao") {
          for (const cat of cats) {
            if (cat.group.position.distanceTo(pos) < 1.05) {
              ch.catNext = t + 40 + Math.random() * 40;
              ch.actionKind = "cat";
              ch.actionUntil = t + 2.3;
              cat.state = "sit"; cat.until = t + 2.6;
              break;
            }
          }
        }
        // stuck watchdog: re-path once, never teleport
        if (Math.hypot(pos.x - ch.lastX, pos.z - ch.lastZ) < dt * 0.08) {
          ch.stuckTime += dt;
          if (ch.stuckTime > 2.5) { ch.stuckTime = 0; startWalk(ch); }
        } else ch.stuckTime = 0;
        break;
      }
      case "sitting": {
        turnToward(ch, ch.dest.rotY, dt, 5);
        pos.x = damp(pos.x, ch.dest.pos.x, 3.6, dt);
        pos.z = damp(pos.z, ch.dest.pos.z, 3.6, dt);
        pos.y = damp(pos.y, ch.dest.pos.y, 3.6, dt);
        ch.sit = Math.min(1, ch.sit + dt / 0.78);
        if (ch.sit >= 1 && pos.distanceTo(ch.dest.pos) < 0.08) {
          ch.mode = "seated";
          ch.seatApproach.copy(ch.dest.approach);
          if (ch.actionKind && ch.actionUntil === 0) {
            ch.actionUntil = t + (ACTION_DUR[ch.actionKind] ?? 8);
          }
          if (ch.tripHome) ch.idleNext = t + (ch.member.status === "额度耗尽" ? 50 + Math.random() * 50 : 24 + Math.random() * 40);
        }
        break;
      }
      case "standing": {
        if (needMove && pos.distanceTo(ch.dest.approach) > 0.14) { startWalk(ch); break; }
        turnToward(ch, ch.dest.rotY, dt, 4);
        if (ch.actionKind && t > ch.actionUntil && ch.actionUntil > 0 && !ch.tripHome) {
          goHome(ch, t);
        }
        break;
      }
    }
    ch.lastX = pos.x; ch.lastZ = pos.z;
  };

  interface Pose {
    shL: [number, number]; shR: [number, number]; elL: number; elR: number;
    head: [number, number, number]; pitch: number;
    cup: boolean; phone: boolean; file: boolean;
  }
  const poseFor = (ch: Character, t: number): Pose => {
    const m = ch.member;
    const p: Pose = {
      shL: [-0.12, 0.1], shR: [-0.12, -0.1], elL: -0.35, elR: -0.35,
      head: [0, 0, 0], pitch: 0.02, cup: false, phone: false, file: false,
    };
    const cycle = (t + ch.phase * 2.3) % 16;
    if (ch.mode === "walking") {
      const sw = Math.sin(ch.walkPhase);
      p.shL = [sw * 0.55, 0.12]; p.shR = [-sw * 0.55, -0.12];
      p.elL = -0.45 - Math.max(0, -sw) * 0.3;
      p.elR = -0.45 - Math.max(0, sw) * 0.3;
      p.pitch = 0.08; p.head = [0.05, Math.sin(t * 0.8 + ch.phase) * 0.14, 0];
      if (ch.actionKind === "cat" && t < ch.actionUntil) {
        p.pitch = 0.52; p.shR = [-0.85, -0.15]; p.elR = -0.25;
        p.shL = [-0.3, 0.2]; p.head = [0.42, 0, 0.1];
      }
      return p;
    }
    if (ch.mode === "rising" || ch.mode === "sitting") {
      const bump = Math.sin(ch.sit * Math.PI);
      p.pitch = 0.1 + bump * 0.34;
      p.shL = [-0.75, 0.22]; p.shR = [-0.75, -0.22];
      p.elL = -0.3; p.elR = -0.3; p.head = [0.18, 0, 0];
      return p;
    }
    if (ch.mode === "standing") {
      switch (ch.actionKind) {
        case "coffee":
          p.shR = [-0.95 + Math.sin(t * 2.2) * 0.07, -0.12]; p.elR = -0.5;
          p.shL = [-0.25, 0.14]; p.cup = t > ch.actionUntil - 4.5;
          if (p.cup && cycle % 5 > 3.6) { p.shR = [-1.9, -0.3]; p.elR = -0.7; p.head = [-0.14, 0, 0]; }
          break;
        case "arcade":
          p.shL = [-0.8 + Math.sin(t * 7) * 0.09, 0.16];
          p.shR = [-0.8 + Math.cos(t * 8.3) * 0.09, -0.16];
          p.elL = -0.55; p.elR = -0.55; p.pitch = 0.14; p.head = [0.16, Math.sin(t * 1.6) * 0.12, 0];
          break;
        case "guitar":
          p.shL = [-1.15, 0.55]; p.elL = -0.85;
          p.shR = [-0.55 + Math.sin(t * 9) * 0.22, -0.35]; p.elR = -0.75;
          p.pitch = 0.1; p.head = [0.2, 0.25, 0.12];
          break;
        case "files":
          p.shL = [-0.85, 0.2]; p.shR = [-0.85 + Math.sin(t * 3.4) * 0.16, -0.2];
          p.elL = -0.7; p.elR = -0.7; p.file = true; p.head = [0.3, Math.sin(t * 0.9) * 0.2, 0];
          p.pitch = 0.12;
          break;
        case "read":
          p.shL = [-0.7, 0.28]; p.shR = [-0.7, -0.28];
          p.elL = -0.95; p.elR = -0.95; p.file = true;
          p.head = [0.34, Math.sin(t * 0.6 + ch.phase) * 0.16, 0]; p.pitch = 0.08;
          break;
        case "board":
          p.shR = [-1.5 + Math.sin(t * 1.8) * 0.18, -0.25]; p.elR = -0.35;
          p.shL = [-0.4, 0.2]; p.elL = -0.8; p.file = true; p.head = [0, 0.2, 0];
          break;
        case "patrol": case "look":
          p.shL = [0.22, 0.16]; p.shR = [0.22, -0.16]; p.elL = -0.5; p.elR = -0.5;
          p.head = [0, Math.sin(t * 0.55 + ch.phase) * 0.5, 0];
          break;
        case "snack":
          p.shR = [-1.0, -0.15]; p.elR = -0.6; p.head = [0.22, 0, 0]; p.pitch = 0.1;
          break;
        case "think":
          p.shR = [-0.55, -0.3]; p.elR = -2.15; p.shL = [-0.2, 0.35]; p.elL = -1.5;
          p.head = [0.24, 0.18, 0.08];
          break;
        default:
          p.head = [0, Math.sin(t * 0.5 + ch.phase) * 0.3, 0];
      }
      if (t < ch.waveUntil) {
        p.shR = [-0.25, 2.55 + Math.sin(t * 9) * 0.35]; p.elR = -0.25;
      }
      return p;
    }
    // seated
    const exhausted = m.status === "额度耗尽";
    if (t < ch.waveUntil) {
      p.shR = [-0.25, 2.55 + Math.sin(t * 9) * 0.35]; p.elR = -0.25;
      p.shL = [-0.5, 0.12]; p.elL = -0.7;
      p.head = [-0.06, 0.2, 0.06];
    } else if (m.completed) {
      const bounce = Math.sin(t * 8 + ch.phase) * 0.18;
      p.shL = [-0.3, -2.6 + bounce]; p.shR = [-0.3, 2.6 - bounce];
      p.elL = -0.3; p.elR = -0.3; p.head = [-0.12, 0, 0];
    } else if (m.awaiting) {
      p.shR = [-0.35, 2.45 + Math.sin(t * 3.2) * 0.12]; p.elR = -0.2;
      p.shL = [-0.65, 0.3]; p.elL = -0.85; p.file = true;
      p.head = [-0.05, Math.sin(t * 0.9) * 0.2, 0];
    } else if (m.busy) {
      if (cycle < 9.5) { // typing, hands alternate on the keyboard
        p.shL = [-0.78 + Math.sin(t * 10.5 + ch.phase) * 0.07, 0.14];
        p.shR = [-0.78 + Math.sin(t * 10.5 + ch.phase + Math.PI) * 0.07, -0.14];
        p.elL = -0.62 + Math.sin(t * 10.5 + ch.phase + 0.7) * 0.1;
        p.elR = -0.62 + Math.sin(t * 10.5 + ch.phase + Math.PI + 0.7) * 0.1;
        p.pitch = 0.1;
        p.head = [0.14, Math.sin(t * 0.55 + ch.phase) * 0.3, 0]; // between monitors
      } else if (cycle < 12) { // mouse
        p.shL = [-0.7 + Math.sin(t * 6) * 0.04, 0.16]; p.elL = -0.6;
        p.shR = [-0.72, -0.34]; p.elR = -0.55 + Math.sin(t * 2.6) * 0.09;
        p.pitch = 0.11; p.head = [0.15, 0.22, 0];
      } else if (cycle < 14) { // think / read screen, lean in
        p.shR = [-0.5, -0.3]; p.elR = -2.1;
        p.shL = [-0.65, 0.16]; p.elL = -0.6;
        p.pitch = 0.17; p.head = [0.2, -0.12, 0.06];
      } else { // stretch, then back to work
        p.shL = [-0.5, -2.45]; p.shR = [-0.5, 2.45];
        p.elL = -0.25; p.elR = -0.25; p.head = [-0.18, 0, 0]; p.pitch = -0.04;
      }
    } else if (exhausted || ch.actionKind === "rest") {
      p.pitch = -0.06; // leaning back on the sofa
      if (cycle > 12.5) { // yawn
        p.shR = [-0.7, -0.25]; p.elR = -2.3; p.head = [-0.22, 0, 0.08];
        p.shL = [-0.2, 0.3]; p.elL = -0.5;
      } else if (cycle > 8) { // phone
        p.shL = [-0.62, 0.3]; p.elL = -0.95; p.phone = true;
        p.shR = [-0.35, -0.2]; p.elR = -0.7;
        p.head = [0.36, 0, 0];
      } else if (cycle > 5.5) { // drink
        p.shR = [-1.85, -0.32]; p.elR = -0.75; p.cup = true;
        p.shL = [-0.2, 0.3]; p.elL = -0.5; p.head = [-0.13, 0, 0];
      } else {
        p.shL = [-0.18, 0.34]; p.shR = [-0.18, -0.34];
        p.elL = -0.45; p.elR = -0.45;
        p.head = [0.14, Math.sin(t * 0.4 + ch.phase) * 0.3, 0.14];
      }
    } else if (m.status === "待接入") {
      p.shL = [-0.45, 0.14]; p.shR = [-0.45, -0.14];
      p.elL = -0.75; p.elR = -0.75; p.head = [0.2, 0, 0]; p.pitch = 0.06;
    } else if (!envAnim) {
      p.shL = [-0.62, 0.13]; p.shR = [-0.62, -0.13];
      p.elL = -0.65; p.elR = -0.65; p.head = [0.1, 0, 0]; p.pitch = 0.07;
    } else if (cycle > 13.8) { // drink water
      p.shR = [-1.85, -0.32]; p.elR = -0.75; p.cup = true;
      p.shL = [-0.62, 0.13]; p.elL = -0.65; p.head = [-0.13, 0, 0];
    } else if (cycle > 12.6) { // stretch
      p.shL = [-0.5, -2.45]; p.shR = [-0.5, 2.45];
      p.elL = -0.25; p.elR = -0.25; p.head = [-0.16, 0, 0]; p.pitch = -0.03;
    } else if (cycle > 10.8 && m.id !== "chairman") { // phone glance
      p.shL = [-0.62, 0.3]; p.elL = -0.95; p.phone = true;
      p.shR = [-0.62, -0.13]; p.elR = -0.65; p.head = [0.34, 0, 0];
    } else if (m.id === "chairman" && cycle > 10.8) { // read a file
      p.shL = [-0.7, 0.28]; p.shR = [-0.7, -0.28];
      p.elL = -0.95; p.elR = -0.95; p.file = true;
      p.head = [0.32, Math.sin(t * 0.6) * 0.14, 0]; p.pitch = 0.09;
    } else { // idle at desk: light typing / looking around
      p.shL = [-0.7 + Math.sin(t * 3.2 + ch.phase) * 0.035, 0.14];
      p.shR = [-0.7 + Math.cos(t * 2.9 + ch.phase) * 0.035, -0.14];
      p.elL = -0.62; p.elR = -0.62; p.pitch = 0.08;
      p.head = [0.12, Math.sin(t * 0.45 + ch.phase) * 0.34, 0];
    }
    if (m.failed) { p.head = [0.34, 0, 0.1]; p.pitch = 0.14; }
    return p;
  };
  const applyPose = (ch: Character, t: number, dt: number) => {
    const p = poseFor(ch, t);
    const rate = ch.mode === "walking" ? 16 : 9;
    ch.shoulderL.rotation.x = damp(ch.shoulderL.rotation.x, p.shL[0], rate, dt);
    ch.shoulderL.rotation.z = damp(ch.shoulderL.rotation.z, p.shL[1], rate, dt);
    ch.shoulderR.rotation.x = damp(ch.shoulderR.rotation.x, p.shR[0], rate, dt);
    ch.shoulderR.rotation.z = damp(ch.shoulderR.rotation.z, p.shR[1], rate, dt);
    ch.elbowL.rotation.x = damp(ch.elbowL.rotation.x, p.elL, rate, dt);
    ch.elbowR.rotation.x = damp(ch.elbowR.rotation.x, p.elR, rate, dt);
    ch.head.rotation.x = damp(ch.head.rotation.x, p.head[0], 7, dt);
    ch.head.rotation.y = damp(ch.head.rotation.y, p.head[1], 7, dt);
    ch.head.rotation.z = damp(ch.head.rotation.z, p.head[2], 7, dt);
    ch.body.rotation.x = damp(ch.body.rotation.x, p.pitch, 7, dt);
    ch.cup.visible = p.cup; ch.phone.visible = p.phone; ch.file.visible = p.file;
    // body lift + legs from sit amount and gait
    const celebrate = ch.member.completed === true && ch.mode === "seated";
    const bob = ch.mode === "walking" && ch.moving
      ? Math.abs(Math.sin(ch.walkPhase)) * 0.045
      : celebrate ? Math.abs(Math.sin(t * 6 + ch.phase)) * 0.07
      : Math.sin(t * 1.7 + ch.phase) * 0.012;
    const lift = 0.48 * (1 - ch.sit);
    ch.body.position.y = lift + bob;
    const hipY = 0.64 + lift + bob;
    ch.thighL.position.y = hipY; ch.thighR.position.y = hipY;
    const swing = ch.mode === "walking" && ch.moving ? Math.sin(ch.walkPhase) : 0;
    const sitThigh = -1.5 * ch.sit;
    const sitShin = 1.5 * ch.sit;
    ch.thighL.rotation.x = sitThigh + swing * 0.62 * (1 - ch.sit);
    ch.thighR.rotation.x = sitThigh - swing * 0.62 * (1 - ch.sit);
    const bendL = 0.12 + 0.85 * Math.max(0, -Math.cos(ch.walkPhase));
    const bendR = 0.12 + 0.85 * Math.max(0, Math.cos(ch.walkPhase));
    ch.shinL.rotation.x = sitShin + (ch.mode === "walking" && ch.moving ? bendL : 0.04) * (1 - ch.sit);
    ch.shinR.rotation.x = sitShin + (ch.mode === "walking" && ch.moving ? bendR : 0.04) * (1 - ch.sit);
    ch.thighL.rotation.z = 0.05 * (1 - ch.sit);
    ch.thighR.rotation.z = -0.05 * (1 - ch.sit);
    // blink
    const blinkCycle = (t + ch.phase * 1.7) % 3.6;
    const eyeScale = blinkCycle < 0.11 ? 0.12 : 1;
    for (const eye of ch.eyes) eye.scale.y = 1.25 * eyeScale;
    if (ch.icon) ch.icon.position.y = 2.98 + lift + Math.sin(t * 2.6 + ch.phase) * 0.07;
    if (ch.bubble) ch.bubble.position.y = 3.5 + lift;
  };

  let lastLabelCheck = -1;
  const updateLabels = (t: number, dt: number) => {
    const f = THREE.MathUtils.clamp(view.radius / 15, 0.5, 1.12);
    for (const ch of characters.values()) {
      const lift = 0.48 * (1 - ch.sit);
      const dist = camera.position.distanceTo(ch.group.position);
      const showFull = dist < 12.5 ? true : dist > 15 ? false
        : ch.badgeFull?.visible === true;
      if (ch.badgeShort) {
        ch.badgeShort.center.set(0.5 + ch.badgeShift, 0.5);
        ch.badgeShort.visible = labelsVisible && !showFull;
        ch.badgeShort.scale.set(2.5 * f, 0.8 * f, 1);
        ch.badgeShort.position.y = damp(ch.badgeShort.position.y,
          2.62 + lift + ch.badgeLift, 8, dt);
      }
      if (ch.badgeFull) {
        ch.badgeFull.center.set(0.5 + ch.badgeShift, 0.5);
        ch.badgeFull.visible = labelsVisible && showFull;
        ch.badgeFull.scale.set(2.5 * f, 0.8 * f, 1);
        ch.badgeFull.position.y = damp(ch.badgeFull.position.y,
          2.62 + lift + ch.badgeLift, 8, dt);
      }
    }
    if (t - lastLabelCheck < 0.15 || !labelsVisible) return;
    lastLabelCheck = t;
    // de-overlap: project badge centres, lift the lower one when colliding
    const w = container.clientWidth || 360; const h = container.clientHeight || 320;
    const items = [...characters.values()].map((ch) => {
      _v.copy(ch.group.position); _v.y += 2.62 + 0.48 * (1 - ch.sit);
      _v.project(camera);
      return { ch, x: ((_v.x + 1) / 2) * w, y: ((1 - _v.y) / 2) * h };
    }).sort((a, b) => a.y - b.y);
    for (const item of items) {
      item.ch.badgeLift = 0;
      // keep labels inside the canvas edges
      item.ch.badgeShift = item.x < 78 ? Math.min(0.42, (78 - item.x) / 190)
        : item.x > w - 78 ? -Math.min(0.42, (item.x - (w - 78)) / 190) : 0;
    }
    for (let i = 0; i < items.length; i++) {
      for (let j = i + 1; j < items.length; j++) {
        const a = items[i]!; const b = items[j]!;
        if (Math.abs(a.x - b.x) < 86 && Math.abs(a.y - b.y) < 36) {
          b.ch.badgeLift = Math.min(0.85, b.ch.badgeLift + 0.4);
        }
      }
    }
  };

  const animate = () => {
    raf = requestAnimationFrame(animate);
    if (document.hidden) return; // background: pause rendering work
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    frameNo += 1;
    if (dt > 0) fpsEma = fpsEma * 0.95 + (1 / Math.max(dt, 0.001)) * 0.05;
    if (t - lastEnvCheck > 30) { lastEnvCheck = t; applyEnv(); }
    if (frameNo % 180 === 0 && t > 6 && fpsEma < 22 && quality !== "eco") {
      if (renderer.getPixelRatio() > 1.01) {
        renderer.setPixelRatio(1); resize();
      } else if (sun.castShadow) {
        sun.castShadow = false;
      }
    }
    // environment lerp
    const k = 1 - Math.exp(-dt * 1.6);
    (scene.background as THREE.Color).lerp(envTarget.bg, k);
    scene.fog!.color.copy(scene.background as THREE.Color);
    groundMat.color.copy(scene.background as THREE.Color).multiplyScalar(0.9);
    hemi.intensity += (envTarget.hemi - hemi.intensity) * k;
    sun.intensity += (envTarget.sun - sun.intensity) * k;
    sun.color.lerp(envTarget.sunColor, k);
    fill.intensity += (envTarget.fill - fill.intensity) * k;
    renderer.toneMappingExposure += (envTarget.exposure - renderer.toneMappingExposure) * k;
    for (const pl of lampLights) pl.intensity += (envTarget.lamp - pl.intensity) * k;
    for (const bm of bulbMats) bm.emissiveIntensity += (envTarget.bulb - bm.emissiveIntensity) * k;
    const night = phase === "night" || phase === "late" || phase === "dusk";
    const busyChars = [...characters.values()].filter((c) => c.member.busy);
    busyLights.forEach((pl, i) => {
      const target = night && busyChars[i] ? 7 : 0;
      pl.intensity += (target - pl.intensity) * k;
      const bc = busyChars[i];
      if (bc) pl.position.set(bc.group.position.x, 2.1, bc.group.position.z);
    });

    // camera: patrol / follow / inertia / keys, then damped view
    if (patrol && t - patrolTimer > 3.0) {
      patrolTimer = t;
      const id = patrolOrder[patrolIdx % patrolOrder.length]!;
      patrolIdx += 1;
      const keepPatrol = patrol;
      focusMember(id);
      patrol = keepPatrol;
    }
    if (followId) {
      const ch = characters.get(followId);
      if (ch) {
        desired.target.x = damp(desired.target.x, ch.group.position.x, 5, dt);
        desired.target.z = damp(desired.target.z, ch.group.position.z, 5, dt);
        desired.target.y = damp(desired.target.y, 1.15, 5, dt);
      }
    }
    if (!gesturing && (Math.abs(inertia.panX) > 4 || Math.abs(inertia.panY) > 4
      || Math.abs(inertia.theta) > 0.02 || Math.abs(inertia.phi) > 0.02)) {
      panByPixels(inertia.panX * dt, inertia.panY * dt);
      desired.theta += inertia.theta * dt;
      desired.phi += inertia.phi * dt;
      clampDesired();
      const decay = Math.exp(-dt * 3.2);
      inertia.panX *= decay; inertia.panY *= decay;
      inertia.theta *= decay; inertia.phi *= decay;
    }
    if (keysDown.size) {
      const sp = 520 * dt * (desired.radius / 16);
      let kx = 0; let ky = 0;
      if (keysDown.has("a") || keysDown.has("arrowleft")) kx += sp;
      if (keysDown.has("d") || keysDown.has("arrowright")) kx -= sp;
      if (keysDown.has("w") || keysDown.has("arrowup")) ky += sp;
      if (keysDown.has("s") || keysDown.has("arrowdown")) ky -= sp;
      if (kx || ky) { if (followId) setFollow(null); panByPixels(kx, ky); }
      if (keysDown.has("+") || keysDown.has("=")) { desired.radius *= 1 - dt * 0.9; clampDesired(); }
      if (keysDown.has("-") || keysDown.has("_")) { desired.radius *= 1 + dt * 0.9; clampDesired(); }
    }
    const ck = 1 - Math.exp(-dt * (gesturing ? 15 : 3.4));
    view.theta += (desired.theta - view.theta) * ck;
    view.phi += (desired.phi - view.phi) * ck;
    view.radius += (desired.radius - view.radius) * ck;
    view.target.lerp(desired.target, ck);
    camera.position.set(
      view.target.x + view.radius * Math.sin(view.phi) * Math.sin(view.theta),
      Math.max(0.45, view.target.y + view.radius * Math.cos(view.phi)),
      view.target.z + view.radius * Math.sin(view.phi) * Math.cos(view.theta));
    camera.lookAt(view.target);
    updateOcclusion(t, dt);

    // speech bubbles: one at a time, local preset text only
    if (envAnim && t > bubbleUntil) {
      const withBubble = [...characters.values()].filter((c) => c.bubble);
      if (withBubble.length) {
        activeBubble = withBubble[bubbleIdx % withBubble.length]!;
        bubbleIdx += 1;
        bubbleUntil = t + 4.6;
      }
    }
    for (const ch of characters.values()) {
      if (ch.bubble) {
        const mat2 = ch.bubble.material as THREE.SpriteMaterial;
        const goal = envAnim && ch === activeBubble && t <= bubbleUntil ? 1 : 0;
        mat2.opacity += (goal - mat2.opacity) * Math.min(1, dt * 5);
      }
    }

    // characters: state machine every frame, pose LOD by distance/quality
    for (const ch of characters.values()) {
      tickCharacter(ch, t, dt);
      const dist = camera.position.distanceTo(ch.group.position);
      const far = dist > 19 || quality === "eco";
      if (!far || frameNo % 2 === 0 || ch.mode === "walking") {
        applyPose(ch, t, far && ch.mode !== "walking" ? dt * 2 : dt);
      }
    }
    updateLabels(t, dt);

    // cats: diagonal gait, stretch, lick paw, sleep, jump to sofa/tree
    for (const cat of cats) {
      const g = cat.group;
      if (cat.heart) {
        const hm = cat.heart.material as THREE.SpriteMaterial;
        hm.opacity = Math.max(0, hm.opacity - dt * 0.55);
        cat.heart.position.y += dt * 0.35;
      }
      const hop = t < cat.hopUntil ? Math.sin((cat.hopUntil - t) / 0.55 * Math.PI) * 0.22 : 0;
      if (!envAnim) {
        g.position.y = cat.target.y + hop;
        continue;
      }
      if (cat.state === "walk") {
        _v.subVectors(cat.target, g.position); _v.y = 0;
        const d = _v.length();
        if (d < 0.09) {
          g.position.y = cat.target.y;
          const roll = Math.random();
          cat.state = roll < 0.38 ? "sleep" : roll < 0.58 ? "lick"
            : roll < 0.72 ? "stretch" : "sit";
          cat.stateAt = t;
          cat.until = t + (cat.state === "sleep" ? 6 + Math.random() * 8
            : cat.state === "sit" ? 3.5 + Math.random() * 5 : 2.4);
        } else {
          _v.normalize();
          const step = Math.min(d, cat.speed * dt);
          g.position.addScaledVector(_v, step);
          turnToward({ group: g } as Character, Math.atan2(_v.x, _v.z), dt, 6);
          const jumpArc = Math.abs(cat.target.y - cat.jumpFromY) > 0.05
            ? Math.sin(Math.min(1, Math.max(0, 1 - d / Math.max(0.4, cat.jumpDist))) * Math.PI) * 0.34
            : 0;
          const baseY = cat.jumpFromY + (cat.target.y - cat.jumpFromY)
            * Math.min(1, Math.max(0, 1 - d / Math.max(0.4, cat.jumpDist)));
          g.position.y = baseY + jumpArc + hop;
          cat.phase += (step * Math.PI) / 0.34;
          // diagonal pairs: FL+HR, FR+HL (legs order FL, FR, HL, HR)
          const offs = [0, Math.PI, Math.PI, 0];
          cat.legs.forEach((leg, i) => {
            leg.rotation.x = Math.sin(cat.phase + offs[i]!) * 0.6;
          });
          g.rotation.x = damp(g.rotation.x, 0, 6, dt);
        }
      } else {
        const sleeping = cat.state === "sleep";
        const stretching = cat.state === "stretch";
        const licking = cat.state === "lick";
        cat.legs.forEach((leg, i) => {
          const goal = stretching && i < 2 ? -1.05
            : licking && i === 0 ? -1.85 + Math.sin(t * 5) * 0.14 : 0;
          leg.rotation.x = damp(leg.rotation.x, goal, 6, dt);
        });
        g.rotation.x = damp(g.rotation.x, stretching ? 0.3 : 0, 5, dt);
        g.scale.y += ((sleeping ? 0.82 : 1) * g.scale.x - g.scale.y) * Math.min(1, dt * 3);
        cat.head.rotation.x = sleeping ? 0.42
          : licking ? 0.55 + Math.sin(t * 5) * 0.09
          : stretching ? -0.25
          : Math.sin(t * 0.7 + cat.phase) * 0.12;
        cat.head.rotation.y = sleeping || licking ? 0 : Math.sin(t * 0.5 + cat.phase) * 0.4;
        for (const eye of cat.eyes) eye.scale.y = sleeping ? 0.15 : 1.3;
        g.position.y = cat.target.y + hop
          + (sleeping ? Math.sin(t * 1.4 + cat.phase) * 0.012 : 0);
        if (t > cat.until) {
          let spot: [number, number, number];
          if (Math.random() < 0.28) {
            // trail the chairman around his office for a short stretch
            const cp = chairman.group.position;
            spot = [
              THREE.MathUtils.clamp(cp.x + (Math.random() - 0.5) * 1.8, -9.4, -5.75),
              0,
              THREE.MathUtils.clamp(cp.z + 0.9 + Math.random() * 0.7, -6.4, -2.85),
            ];
          } else {
            spot = catSpots[Math.floor(Math.random() * catSpots.length)]!;
          }
          cat.jumpFromY = g.position.y;
          cat.target.set(spot[0], spot[1], spot[2]);
          cat.jumpDist = Math.max(0.4, Math.hypot(spot[0] - g.position.x, spot[2] - g.position.z));
          cat.state = "walk";
          cat.speed = 0.5 + Math.random() * 0.4;
        }
      }
      cat.tail.rotation.z = Math.sin(t * (cat.state === "sleep" ? 0.8 : 2.2) + cat.phase) * 0.3;
      cat.tail.rotation.x = Math.sin(t * 1.4 + cat.phase) * 0.12;
    }

    // guitar strum / coffee brew / arcade
    const strumming = t < strumUntil;
    guitar.rotation.z = 0.06 + (strumming ? Math.sin(t * 26) * 0.02 : 0);
    guitarStrings.forEach((str, i) => {
      str.position.x = -0.05 + i * 0.02 + (strumming ? Math.sin(t * 40 + i * 1.7) * 0.006 : 0);
    });
    const noteMat = noteSprite.material as THREE.SpriteMaterial;
    noteMat.opacity += ((strumming ? 1 : 0) - noteMat.opacity) * Math.min(1, dt * 6);
    noteSprite.position.y = 2.9 + (strumming ? Math.sin(t * 3) * 0.12 : 0);
    const brewing = t < brewUntil;
    brewLightMat.emissiveIntensity = brewing ? 1.6 + Math.sin(t * 10) * 0.8 : 0.4;
    brewLiquid.scale.y += ((brewing ? 2.6 : 0.2) - brewLiquid.scale.y) * Math.min(1, dt * 1.5);
    brewLiquid.position.y = 0.15 + brewLiquid.scale.y * 0.008;
    steam.forEach((sp, i) => {
      const cyclePos = ((t * 0.55 + i / steam.length) % 1);
      sp.position.set(9.07 + Math.sin(t * 2 + i * 2.1) * 0.05,
        1.95 + cyclePos * 0.75, -1.05 + Math.cos(t * 1.7 + i) * 0.04);
      const sm = sp.material as THREE.SpriteMaterial;
      sm.opacity = brewing || envAnim ? (1 - cyclePos) * (brewing ? 0.75 : 0.18) : 0;
      const sc = 0.16 + cyclePos * 0.3;
      sp.scale.set(sc, sc, 1);
    });
    if (envAnim && t - lastArcadeDraw > (t < arcadeUntil ? 0.08 : 0.4)) {
      lastArcadeDraw = t; drawArcade(t);
    }
    if (t - lastScreenDraw > 0.45) {
      lastScreenDraw = t;
      const batch = Math.ceil(screens.length / 3);
      const startIdx = (Math.floor(t / 0.45) * batch) % Math.max(1, screens.length);
      for (let bi = 0; bi < batch; bi++) {
        const info = screens[(startIdx + bi) % screens.length]!;
        if (!info) continue;
        const owner = characters.get(info.memberId);
        const busy = info.memberId === "meeting"
          ? [...characters.values()].some((c) => c.member.inMeeting)
          : owner?.member.busy === true || owner?.member.awaiting === true;
        drawScreen(info, busy, t, night);
      }
    }
    if (frameNo % 2 === 0) renderer.shadowMap.needsUpdate = true;
    renderer.render(scene, camera);
  };
  animate();

  return {
    update, focusMember, focusWorking, resetView,
    setPatrol: (on) => { patrol = on; patrolTimer = -10; patrolIdx = 0; if (!on) resetView(); },
    setLabelsVisible: (on) => { labelsVisible = on; },
    exitFollow: () => setFollow(null),
    debugState: () => ({
      theta: desired.theta, phi: desired.phi, radius: desired.radius,
      target: [desired.target.x, desired.target.y, desired.target.z],
      followId,
      characters: Object.fromEntries([...characters.values()].map((c) => [
        c.member.id,
        { x: c.group.position.x, z: c.group.position.z, mode: c.mode, sit: c.sit },
      ])),
    }),
    setEnvironment: (mode, q, anim, sound) => {
      envMode = mode; envAnim = anim; soundOn = sound;
      if (q !== quality) { quality = q; applyQuality(); }
      applyEnv();
    },
    fps: () => Math.round(Math.min(fpsEma, 120)),
    dispose: () => {
      cancelAnimationFrame(raf); ro.disconnect();
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh || o instanceof THREE.Sprite) {
          (o as THREE.Mesh).geometry?.dispose?.();
          const material = (o as THREE.Mesh).material as THREE.Material | THREE.Material[];
          (Array.isArray(material) ? material : [material]).forEach((mm) => {
            const withMap = mm as THREE.MeshBasicMaterial;
            withMap.map?.dispose();
            mm.dispose();
          });
        }
      });
      renderer.dispose();
      if (el.parentElement === container) container.removeChild(el);
    },
  };
}

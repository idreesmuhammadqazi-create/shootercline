// VOXEL STRIKE — arsenal definitions, per-weapon handling curves, voxel viewmodels & icons.
import * as THREE from 'three';

const D2R = Math.PI / 180;

export const WEAPONS = [
  {
    id: 'ar', slot: 1, name: 'MK-7 CARBINE', short: 'MK-7', cls: 'ASSAULT RIFLE', tag: 'BALANCED',
    desc: 'Select-fire 5.56 carbine. Controllable climb, strong mid-range damage and the best all-round handling in the squad.',
    mode: 'AUTO', rpm: 655, damage: 27, falloffStart: 26, falloffEnd: 62, falloffMin: 0.62, headMult: 2.0,
    mag: 30, reserve: 150, reload: 2.05, reloadEmpty: 2.5, adsTime: 0.21, zoom: 1.38,
    spreadHip: 1.45, spreadAds: 0.20, moveSpread: 1.15, jumpSpread: 2.6, crouchSpread: 0.72,
    bloomPerShot: 0.27, bloomMax: 2.0, bloomRecover: 4.8, pellets: 1,
    recoil: [[0.55, 0.05], [0.62, -0.05], [0.68, 0.11], [0.60, 0.19], [0.52, 0.30], [0.58, 0.32], [0.55, 0.17], [0.60, -0.10], [0.62, -0.27], [0.57, -0.29], [0.54, -0.15], [0.60, 0.12], [0.61, 0.27], [0.56, 0.24], [0.54, 0.09], [0.59, -0.08]],
    recoilRecover: 8.0, switchTime: 0.36, moveMult: 1.0, adsMoveMult: 0.64, kick: 1.0, shake: 0.045,
    tracerColor: 0xffd27a, tracerWidth: 0.035, audio: 'ar', sightY: 0.14,
    hipPos: [0.275, -0.24, -0.54], hipRot: [0.005, 0.055, -0.032], adsPos: [0, -0.142, -0.62],
    stats: { damage: 72, fireRate: 70, range: 78, handling: 68, mag: 66 },
    icon: `<svg viewBox="0 0 260 96" aria-hidden="true"><g fill="currentColor"><path d="M8 42h34l8-8h14v-5h22v5h70v6h16l26 2v10l-26 2h-14v-5h-42l-8 28h-20l5-30h-24l-8 20h-18l4-22H50l-12 10H20v14H8z"/><rect x="72" y="27" width="46" height="4" rx="1"/><rect x="166" y="57" width="40" height="9" rx="1"/></g><g fill="#ff8a2a"><rect x="88" y="29" width="10" height="2"/><rect x="104" y="29" width="10" height="2"/><rect x="184" y="36" width="20" height="3"/></g><g fill="none" stroke="currentColor" stroke-width="4"><rect x="108" y="33" width="28" height="16" rx="2"/></g></svg>`,
  },
  {
    id: 'smg', slot: 2, name: 'VXR-9 WASP', short: 'VXR-9', cls: 'SUBMACHINE GUN', tag: 'CQC',
    desc: 'Hair-trigger machine pistol in a compact frame. Blistering fire rate, rapid handling and heavy falloff past 30 metres.',
    mode: 'AUTO', rpm: 920, damage: 20, falloffStart: 11, falloffEnd: 34, falloffMin: 0.5, headMult: 1.8,
    mag: 36, reserve: 180, reload: 1.75, reloadEmpty: 2.15, adsTime: 0.16, zoom: 1.28,
    spreadHip: 1.15, spreadAds: 0.34, moveSpread: 0.72, jumpSpread: 2.0, crouchSpread: 0.78,
    bloomPerShot: 0.20, bloomMax: 2.2, bloomRecover: 6.5, pellets: 1,
    recoil: [[0.40, 0.07], [0.44, -0.10], [0.46, -0.24], [0.42, -0.20], [0.44, 0.04], [0.47, 0.25], [0.43, 0.27], [0.41, 0.10], [0.44, -0.12], [0.46, -0.25], [0.42, -0.16], [0.45, 0.12]],
    recoilRecover: 9.5, switchTime: 0.28, moveMult: 1.07, adsMoveMult: 0.76, kick: 0.82, shake: 0.032,
    tracerColor: 0x8bf4ff, tracerWidth: 0.028, audio: 'smg', sightY: 0.142,
    hipPos: [0.268, -0.232, -0.50], hipRot: [0.005, 0.055, -0.03], adsPos: [0, -0.158, -0.56],
    stats: { damage: 54, fireRate: 96, range: 46, handling: 94, mag: 76 },
    icon: `<svg viewBox="0 0 260 96" aria-hidden="true"><g fill="currentColor"><path d="M22 40h18v-8h18v8h58v7h28l44 4v12l-44 4h-32l-6 28h-18l3-28h-22l-8 26h-16l5-28H40l-10 8v12H22z"/><rect x="74" y="30" width="42" height="5" rx="1"/><rect x="64" y="61" width="46" height="8" rx="1"/></g><g fill="#5fe7e0"><rect x="96" y="50" width="28" height="3"/><rect x="142" y="51" width="6" height="8"/><rect x="194" y="51" width="6" height="8"/><rect x="84" y="34" width="8" height="2"/></g><g fill="none" stroke="currentColor" stroke-width="4"><rect x="98" y="34" width="26" height="15" rx="2"/></g></svg>`,
  },
  {
    id: 'shotgun', slot: 3, name: 'M12 BREACHER', short: 'M12', cls: 'PUMP SHOTGUN', tag: 'CLOSE RANGE',
    desc: 'Twelve-gauge pump action. Nine-pellet spread deletes anything inside ten metres, but reach falls off sharply.',
    mode: 'PUMP', rpm: 70, damage: 12, falloffStart: 6, falloffEnd: 21, falloffMin: 0.22, headMult: 1.5,
    mag: 6, reserve: 36, reload: 2.9, reloadEmpty: 2.9, adsTime: 0.24, zoom: 1.16,
    spreadHip: 2.9, spreadAds: 1.65, moveSpread: 0.5, jumpSpread: 1.4, crouchSpread: 0.8,
    bloomPerShot: 0.8, bloomMax: 2.0, bloomRecover: 5.0, pellets: 9, pelletSpread: 1.5,
    recoil: [[3.3, 0.75], [3.5, -0.85], [3.2, 0.6]],
    recoilRecover: 6.5, switchTime: 0.46, moveMult: 0.96, adsMoveMult: 0.7, kick: 1.9, shake: 0.18,
    tracerColor: 0xffb36b, tracerWidth: 0.024, audio: 'shotgun', sightY: 0.10,
    hipPos: [0.285, -0.242, -0.57], hipRot: [0.005, 0.05, -0.03], adsPos: [0, -0.118, -0.66],
    stats: { damage: 92, fireRate: 20, range: 28, handling: 56, mag: 26 },
    icon: `<svg viewBox="0 0 260 96" aria-hidden="true"><g fill="currentColor"><path d="M14 42h30l8-6h34v-4h68l6 4h52v12h-52l-6 4h-40l-5 24h-19l4-25H70l-4 22H48l5-24H38l-12 12H14z"/><rect x="114" y="55" width="42" height="11" rx="2"/></g><g fill="#ff8a2a"><rect x="120" y="58" width="4" height="5"/><rect x="132" y="58" width="4" height="5"/><rect x="144" y="58" width="4" height="5"/><rect x="194" y="44" width="22" height="3"/></g><circle cx="216" cy="37" r="3" fill="currentColor"/></svg>`,
  },
  {
    id: 'sniper', slot: 4, name: 'LONGSHOT .50', short: 'LONGSHOT', cls: 'BOLT-ACTION SNIPER', tag: 'LONG RANGE',
    desc: 'Anti-materiel bolt rifle with a 4x optic. One shot to the chest, catastrophic to the head — punished hard at close range.',
    mode: 'BOLT', rpm: 42, damage: 132, falloffStart: 90, falloffEnd: 140, falloffMin: 0.82, headMult: 2.5,
    mag: 5, reserve: 25, reload: 3.1, reloadEmpty: 3.45, adsTime: 0.32, zoom: 4.0,
    spreadHip: 5.4, spreadAds: 0.035, moveSpread: 3.2, jumpSpread: 5.5, crouchSpread: 0.5,
    bloomPerShot: 2.2, bloomMax: 3.2, bloomRecover: 2.6, pellets: 1,
    recoil: [[5.0, 1.25], [5.3, -1.05], [5.1, 0.85]],
    recoilRecover: 4.2, switchTime: 0.56, moveMult: 0.9, adsMoveMult: 0.52, kick: 2.3, shake: 0.3,
    tracerColor: 0xfff2c4, tracerWidth: 0.04, audio: 'sniper', sightY: 0.135, scope: true,
    hipPos: [0.30, -0.242, -0.60], hipRot: [0.005, 0.05, -0.028], adsPos: [0, -0.142, -0.52],
    stats: { damage: 100, fireRate: 10, range: 100, handling: 30, mag: 16 },
    icon: `<svg viewBox="0 0 260 96" aria-hidden="true"><g fill="currentColor"><path d="M14 44h28l6-5h40v-5h26v5h91l6 3h41v9h-41l-6 3h-56l-4 22h-17l3-22h-36l-6 22H68l6-24H42l-8 8H14z"/><rect x="92" y="21" width="60" height="9" rx="3"/><rect x="86" y="19" width="10" height="13" rx="2"/><rect x="148" y="19" width="10" height="13" rx="2"/><rect x="110" y="30" width="5" height="9"/><rect x="130" y="30" width="5" height="9"/><rect x="161" y="54" width="5" height="24"/><rect x="190" y="54" width="5" height="24"/><rect x="186" y="66" width="52" height="4" rx="2"/></g><g fill="#5fe7e0"><circle cx="152" cy="25.5" r="2"/><rect x="88" y="37" width="11" height="2"/></g><g fill="#ff8a2a"><rect x="32" y="44" width="8" height="4"/></g></svg>`,
  },
];

export const WEAPON_BY_ID = Object.fromEntries(WEAPONS.map((w) => [w.id, w]));
export const FIRE_INTERVAL = Object.fromEntries(WEAPONS.map((w) => [w.id, 60 / w.rpm]));
export const RELOAD_TIME = Object.fromEntries(WEAPONS.map((w) => [w.id, w.reload]));
export { D2R };

/* ====================================================================== */
/*  VOXEL VIEWMODELS                                                       */
/* ====================================================================== */
const MATS = new Map();
function mat(hex, opts = {}) {
  const key = `${hex}|${opts.emissive || 0}|${opts.ei || 1}|${opts.opacity ?? 1}`;
  let m = MATS.get(key);
  if (!m) {
    m = new THREE.MeshLambertMaterial({
      color: hex,
      emissive: opts.emissive || 0x000000,
      emissiveIntensity: opts.ei || 1,
      transparent: opts.opacity !== undefined && opts.opacity < 1,
      opacity: opts.opacity ?? 1,
      depthWrite: opts.opacity === undefined,
    });
    MATS.set(key, m);
  }
  return m;
}
const C = {
  metal: 0x24292E, metalMid: 0x343B42, metalLight: 0x59636C, polymer: 0x2A2F34, polymerDark: 0x171A1D,
  tan: 0x93805D, tanDark: 0x6F6046, olive: 0x4B5838, oliveDark: 0x37412A, wood: 0x8E5A33, woodLight: 0xB07B47,
  glove: 0x1B1F22, gloveAccent: 0x3A4248, sleeve: 0x4C5A3C, sleeveCamo: 0x657250, rubber: 0x121416,
  brass: 0xC89B42, cyan: 0x5FE7E0, orange: 0xFF8A2A, red: 0xFF4438, lensCyan: 0x59DDE7, glass: 0x9ADFE6,
};

function box(parent, w, h, d, x, y, z, color, opts = {}) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), typeof color === 'number' ? mat(color, opts) : color);
  mesh.position.set(x, y, z);
  if (opts.rot) mesh.rotation.set(opts.rot[0], opts.rot[1], opts.rot[2]);
  mesh.renderOrder = opts.order || 0;
  parent.add(mesh);
  return mesh;
}
function limb(parent, a, b, th, color, opts = {}) {
  const av = new THREE.Vector3(...a), bv = new THREE.Vector3(...b);
  const dir = bv.clone().sub(av); const len = dir.length();
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(th, th, len), mat(color, opts));
  mesh.position.copy(av).add(bv).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir.normalize());
  parent.add(mesh);
  return mesh;
}
function addArm(parent, side, hand, elbow, camo = true) {
  // side: +1 right, -1 left. elbow is toward the bottom / camera edge.
  const wrist = [hand[0] + (side > 0 ? 0.05 : -0.045), hand[1] - 0.025, hand[2] + 0.075];
  limb(parent, elbow, wrist, 0.092, C.sleeve);
  // camo patches on sleeve
  if (camo) {
    const mid = [(elbow[0] * 2 + wrist[0]) / 3, (elbow[1] * 2 + wrist[1]) / 3, (elbow[2] * 2 + wrist[2]) / 3];
    box(parent, 0.096, 0.035, 0.11, mid[0], mid[1], mid[2], C.sleeveCamo, { rot: [0.25, 0, side * 0.2] });
  }
  // glove
  box(parent, 0.094, 0.085, 0.115, hand[0], hand[1], hand[2], C.glove, { rot: [0.12, side * 0.1, 0] });
  box(parent, 0.098, 0.03, 0.06, hand[0], hand[1] + 0.03, hand[2] - 0.02, C.gloveAccent);
}

function makeFlashSprite(flashTex) {
  const m = new THREE.SpriteMaterial({ map: flashTex, color: 0xffffff, transparent: true, blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false });
  const s = new THREE.Sprite(m);
  s.visible = false; s.renderOrder = 50;
  return s;
}

function buildAR(root) {
  // Stock (hidden while aiming so it never crowds the optic)
  const stock = new THREE.Group(); root.add(stock);
  box(stock, 0.085, 0.13, 0.30, 0, -0.025, 0.365, C.polymer);
  box(stock, 0.102, 0.172, 0.038, 0, -0.038, 0.525, C.rubber);
  box(stock, 0.07, 0.036, 0.17, 0, 0.052, 0.36, C.tan);
  box(stock, 0.062, 0.026, 0.08, 0, -0.105, 0.33, C.metalMid);
  // Receiver
  box(root, 0.104, 0.132, 0.40, 0, 0.0, 0.035, C.metalMid);
  box(root, 0.09, 0.062, 0.23, 0, -0.088, 0.065, C.metal);
  box(root, 0.108, 0.022, 0.20, 0, 0.012, 0.095, C.tan); // painted receiver panel
  box(root, 0.11, 0.03, 0.04, 0, -0.012, 0.235, C.metal);
  box(root, 0.012, 0.04, 0.07, 0.058, 0.02, 0.07, C.metalLight); // bolt catch
  box(root, 0.02, 0.02, 0.055, 0, 0.078, 0.165, C.metalLight); // charging handle
  // Handguard
  box(root, 0.092, 0.098, 0.45, 0, 0.006, -0.40, C.tan);
  box(root, 0.066, 0.026, 0.46, 0, 0.066, -0.40, C.metal);
  box(root, 0.06, 0.018, 0.40, 0, -0.05, -0.40, C.tanDark);
  for (const z of [-0.24, -0.36, -0.48]) {
    box(root, 0.098, 0.022, 0.075, 0, -0.015, z, C.tanDark);
    box(root, 0.1, 0.014, 0.03, 0, 0.018, z - 0.03, C.metalMid);
  }
  box(root, 0.05, 0.1, 0.06, 0, -0.10, -0.37, C.polymer, { rot: [0.25, 0, 0] });
  // Barrel & muzzle
  box(root, 0.034, 0.034, 0.35, 0, 0.016, -0.80, C.metalLight);
  box(root, 0.058, 0.058, 0.11, 0, 0.016, -0.975, C.metal);
  box(root, 0.044, 0.044, 0.022, 0, 0.016, -1.038, C.metalMid);
  box(root, 0.07, 0.068, 0.028, 0, 0.016, -0.74, C.metalMid); // gas block
  // Grip
  box(root, 0.062, 0.155, 0.08, 0, -0.148, 0.135, C.polymer, { rot: [-0.28, 0, 0] });
  box(root, 0.066, 0.05, 0.03, 0, -0.22, 0.11, C.tanDark, { rot: [-0.28, 0, 0] });
  box(root, 0.024, 0.012, 0.10, 0, -0.11, 0.035, C.metal); // trigger guard bottom
  // Magazine (animated group)
  const mag = new THREE.Group(); mag.position.set(0, -0.075, -0.075); root.add(mag);
  box(mag, 0.064, 0.215, 0.108, 0, -0.105, 0, C.metalMid, { rot: [0.16, 0, 0] });
  box(mag, 0.07, 0.038, 0.114, 0, -0.15, 0.014, C.tan, { rot: [0.16, 0, 0] });
  box(mag, 0.058, 0.022, 0.10, 0, -0.225, 0.033, C.metal, { rot: [0.16, 0, 0] });
  // Red-dot optic
  box(root, 0.09, 0.028, 0.15, 0, 0.092, -0.02, C.metal);
  box(root, 0.014, 0.076, 0.042, -0.04, 0.14, 0.034, C.metal);
  box(root, 0.014, 0.076, 0.042, 0.04, 0.14, 0.034, C.metal);
  box(root, 0.094, 0.014, 0.042, 0, 0.18, 0.034, C.metal);
  box(root, 0.072, 0.064, 0.01, 0, 0.142, 0.044, mat(C.glass, { opacity: 0.18 }));
  box(root, 0.009, 0.009, 0.008, 0, 0.142, 0.012, mat(C.red, { emissive: C.red, ei: 3 }));
  box(root, 0.036, 0.024, 0.05, 0.052, 0.112, 0.03, C.metalMid);
  box(root, 0.012, 0.02, 0.055, 0.086, 0.03, 0.14, C.orange); // selector accent
  // Arms
  addArm(root, 1, [0.012, -0.165, 0.15], [0.27, -0.37, 0.58]);
  addArm(root, -1, [-0.018, -0.082, -0.38], [-0.25, -0.40, 0.22]);
  return { muzzle: [0, 0.016, -1.07], mag, stock, sightLocal: [0, 0.142, 0.034] };
}

function buildSMG(root) {
  // Folded skeleton stock
  const stock = new THREE.Group(); root.add(stock);
  box(stock, 0.028, 0.028, 0.21, -0.028, 0.052, 0.29, C.metal);
  box(stock, 0.028, 0.028, 0.21, -0.028, -0.045, 0.29, C.metal);
  box(stock, 0.07, 0.165, 0.036, -0.028, 0.004, 0.40, C.rubber);
  box(stock, 0.035, 0.07, 0.035, 0.0, 0.0, 0.21, C.metalMid);
  // Receiver
  box(root, 0.102, 0.132, 0.38, 0, 0.005, 0.03, C.polymer);
  box(root, 0.086, 0.03, 0.345, 0, 0.083, 0.01, C.metalMid);
  box(root, 0.106, 0.03, 0.2, 0, -0.01, 0.05, C.metalMid);
  box(root, 0.009, 0.028, 0.14, 0.055, 0.032, 0.03, C.cyan);
  box(root, 0.009, 0.028, 0.14, -0.055, 0.032, 0.03, C.cyan);
  box(root, 0.05, 0.03, 0.06, 0, 0.09, 0.19, C.metal);
  box(root, 0.036, 0.05, 0.036, 0.064, 0.03, 0.12, C.metalLight); // charging handle
  // Handguard + suppressor
  box(root, 0.088, 0.09, 0.20, 0, 0.004, -0.26, C.metalMid);
  box(root, 0.094, 0.024, 0.16, 0, -0.01, -0.26, C.polymerDark);
  box(root, 0.052, 0.052, 0.07, 0, 0.008, -0.39, C.metalLight);
  box(root, 0.08, 0.08, 0.34, 0, 0.008, -0.59, C.metal);
  box(root, 0.086, 0.086, 0.035, 0, 0.008, -0.43, C.cyan);
  box(root, 0.086, 0.086, 0.03, 0, 0.008, -0.74, C.metalMid);
  box(root, 0.062, 0.062, 0.025, 0, 0.008, -0.772, C.rubber);
  box(root, 0.05, 0.095, 0.055, 0, -0.085, -0.23, C.polymer, { rot: [-0.3, 0, 0] });
  // Grip
  box(root, 0.062, 0.15, 0.078, 0, -0.148, 0.13, C.polymer, { rot: [-0.27, 0, 0] });
  box(root, 0.068, 0.036, 0.082, 0, -0.21, 0.11, C.cyan, { rot: [-0.27, 0, 0] });
  // Extended magazine
  const mag = new THREE.Group(); mag.position.set(0, -0.068, -0.04); root.add(mag);
  box(mag, 0.058, 0.26, 0.095, 0, -0.125, 0, C.metalMid, { rot: [0.10, 0, 0] });
  box(mag, 0.064, 0.032, 0.1, 0, -0.12, 0.006, C.cyan, { rot: [0.10, 0, 0] });
  box(mag, 0.064, 0.028, 0.1, 0, -0.258, 0.019, C.metal, { rot: [0.10, 0, 0] });
  // Holo sight
  box(root, 0.09, 0.028, 0.13, 0, 0.112, -0.015, C.metal);
  box(root, 0.016, 0.074, 0.045, -0.036, 0.158, 0.028, C.metal);
  box(root, 0.016, 0.074, 0.045, 0.036, 0.158, 0.028, C.metal);
  box(root, 0.088, 0.014, 0.045, 0, 0.196, 0.028, C.metal);
  box(root, 0.062, 0.06, 0.01, 0, 0.158, 0.038, mat(C.lensCyan, { opacity: 0.2 }));
  box(root, 0.02, 0.02, 0.008, 0, 0.156, 0.004, mat(C.cyan, { emissive: C.cyan, ei: 3 }));
  // Arms
  addArm(root, 1, [0.014, -0.16, 0.145], [0.26, -0.36, 0.56]);
  addArm(root, -1, [-0.018, -0.078, -0.24], [-0.23, -0.38, 0.16]);
  return { muzzle: [0, 0.008, -0.80], mag, stock, sightLocal: [0, 0.158, 0.028] };
}

function buildShotgun(root) {
  // Stock
  const stock = new THREE.Group(); root.add(stock);
  box(stock, 0.086, 0.15, 0.35, 0, -0.04, 0.36, C.wood, { rot: [0.07, 0, 0] });
  box(stock, 0.092, 0.04, 0.2, 0, 0.052, 0.33, C.woodLight, { rot: [0.07, 0, 0] });
  box(stock, 0.1, 0.178, 0.038, 0, -0.056, 0.545, C.rubber, { rot: [0.07, 0, 0] });
  box(stock, 0.088, 0.08, 0.065, 0, -0.035, 0.2, C.metalMid);
  // Receiver
  box(root, 0.112, 0.145, 0.42, 0, 0.0, 0.02, C.metalMid);
  box(root, 0.118, 0.032, 0.25, 0, 0.03, 0.03, C.metal);
  box(root, 0.118, 0.028, 0.16, 0, -0.048, 0.02, C.orange);
  box(root, 0.052, 0.018, 0.08, 0, 0.083, 0.12, C.metal);
  // Barrel + magazine tube
  box(root, 0.078, 0.078, 0.80, 0, 0.03, -0.57, C.metalLight);
  box(root, 0.034, 0.018, 0.8, 0, 0.078, -0.57, C.metalMid);
  box(root, 0.062, 0.062, 0.63, 0, -0.048, -0.48, C.metal);
  box(root, 0.088, 0.088, 0.045, 0, -0.048, -0.795, C.metalMid);
  box(root, 0.092, 0.092, 0.04, 0, 0.03, -0.945, C.metalMid);
  // Heat shield vents
  for (const z of [-0.28, -0.40, -0.52, -0.64, -0.76]) {
    box(root, 0.084, 0.018, 0.055, 0, 0.075, z, C.metal);
    box(root, 0.084, 0.016, 0.045, 0, 0.03, z - 0.02, C.metalMid);
  }
  // Pump (animated group)
  const pump = new THREE.Group(); pump.position.set(0, -0.052, -0.45); root.add(pump);
  box(pump, 0.118, 0.105, 0.27, 0, 0, 0, C.woodLight);
  for (const z of [-0.09, -0.03, 0.03, 0.09]) box(pump, 0.124, 0.112, 0.022, 0, 0, z, C.wood);
  box(pump, 0.122, 0.085, 0.06, 0, -0.005, -0.2, C.metal);
  // Side shell carrier (on left, visible from camera)
  for (let i = 0; i < 4; i++) {
    const z = 0.06 - i * 0.052;
    box(root, 0.034, 0.052, 0.042, -0.083, -0.025, z, C.red);
    box(root, 0.036, 0.016, 0.044, -0.083, -0.052, z, C.brass);
  }
  box(root, 0.014, 0.07, 0.24, -0.066, -0.025, 0.0, C.metalMid);
  // Grip
  box(root, 0.068, 0.155, 0.085, 0, -0.145, 0.15, C.wood, { rot: [-0.32, 0, 0] });
  box(root, 0.072, 0.035, 0.088, 0, -0.215, 0.125, C.woodLight, { rot: [-0.32, 0, 0] });
  // Bead sight / ghost ring
  box(root, 0.03, 0.032, 0.036, 0, 0.102, -0.925, C.orange);
  box(root, 0.012, 0.014, 0.012, 0, 0.122, -0.925, mat(C.orange, { emissive: C.orange, ei: 1.3 }));
  box(root, 0.058, 0.014, 0.022, 0, 0.102, 0.1, C.metal);
  box(root, 0.014, 0.04, 0.022, -0.025, 0.118, 0.1, C.metal);
  box(root, 0.014, 0.04, 0.022, 0.025, 0.118, 0.1, C.metal);
  // Arms
  addArm(root, 1, [0.014, -0.16, 0.165], [0.27, -0.36, 0.57]);
  addArm(root, -1, [-0.02, -0.105, -0.43], [-0.25, -0.40, 0.12]);
  return { muzzle: [0, 0.03, -0.99], pump, mag: pump, stock, sightLocal: [0, 0.118, 0.1] };
}

function buildSniper(root) {
  // Stock
  const stock = new THREE.Group(); root.add(stock);
  box(stock, 0.08, 0.14, 0.38, 0, -0.032, 0.37, C.olive);
  box(stock, 0.086, 0.045, 0.22, 0, 0.05, 0.33, C.oliveDark);
  box(stock, 0.064, 0.1, 0.08, 0, -0.105, 0.22, C.oliveDark, { rot: [-0.25, 0, 0] });
  box(stock, 0.096, 0.185, 0.04, 0, -0.042, 0.575, C.rubber);
  box(stock, 0.09, 0.03, 0.15, 0, -0.03, 0.48, C.orange);
  // Receiver
  box(root, 0.104, 0.13, 0.44, 0, 0.0, 0.03, C.metalMid);
  box(root, 0.11, 0.026, 0.3, 0, 0.075, 0.04, C.metal);
  box(root, 0.11, 0.028, 0.17, 0, -0.038, 0.02, C.olive);
  // Barrel, shroud, brake
  box(root, 0.04, 0.04, 0.95, 0, 0.02, -0.86, C.metalLight);
  box(root, 0.065, 0.065, 0.26, 0, 0.018, -0.5, C.metalMid);
  for (const z of [-0.42, -0.5, -0.58]) box(root, 0.07, 0.07, 0.022, 0, 0.018, z, C.metal);
  box(root, 0.086, 0.086, 0.17, 0, 0.02, -1.34, C.metal);
  for (const z of [-1.30, -1.38]) { box(root, 0.092, 0.022, 0.045, 0, 0.02, z, C.polymerDark); }
  box(root, 0.066, 0.066, 0.03, 0, 0.02, -1.44, C.rubber);
  // Bipod (folded)
  limb(root, [-0.03, -0.045, -0.72], [-0.075, -0.095, -0.34], 0.026, C.metal);
  limb(root, [0.03, -0.045, -0.72], [0.075, -0.095, -0.34], 0.026, C.metal);
  box(root, 0.075, 0.045, 0.05, 0, -0.04, -0.72, C.metalMid);
  // Grip
  box(root, 0.062, 0.15, 0.08, 0, -0.15, 0.15, C.polymer, { rot: [-0.3, 0, 0] });
  // Magazine
  const mag = new THREE.Group(); mag.position.set(0, -0.07, -0.06); root.add(mag);
  box(mag, 0.068, 0.17, 0.115, 0, -0.08, 0, C.metalMid);
  box(mag, 0.072, 0.03, 0.12, 0, -0.155, 0, C.orange);
  // Scope
  box(root, 0.074, 0.074, 0.38, 0, 0.142, -0.02, C.metal);
  box(root, 0.118, 0.118, 0.095, 0, 0.142, -0.27, C.metalMid);
  box(root, 0.1, 0.1, 0.085, 0, 0.142, 0.205, C.metalMid);
  box(root, 0.036, 0.056, 0.045, 0, 0.092, -0.12, C.metal);
  box(root, 0.036, 0.056, 0.045, 0, 0.092, 0.08, C.metal);
  box(root, 0.03, 0.03, 0.06, 0, 0.19, -0.02, C.metalLight);
  box(root, 0.03, 0.06, 0.03, 0.048, 0.142, -0.02, C.metalLight);
  box(root, 0.086, 0.086, 0.012, 0, 0.142, -0.321, mat(C.lensCyan, { emissive: C.lensCyan, ei: 0.55, opacity: 0.92 }));
  box(root, 0.07, 0.07, 0.012, 0, 0.142, 0.25, mat(C.glass, { opacity: 0.25 }));
  box(root, 0.09, 0.09, 0.03, 0, 0.142, -0.225, C.orange); // optic ring accent
  // Bolt (animated group)
  const bolt = new THREE.Group(); bolt.position.set(0.066, 0.032, 0.075); root.add(bolt);
  box(bolt, 0.04, 0.03, 0.04, 0.04, 0, 0, C.metalLight);
  box(bolt, 0.07, 0.024, 0.028, 0.1, 0, 0.0, C.metal);
  box(bolt, 0.038, 0.038, 0.05, 0.14, 0, 0.0, C.metalMid);
  // Arms
  addArm(root, 1, [0.014, -0.165, 0.165], [0.27, -0.36, 0.58]);
  addArm(root, -1, [-0.02, -0.085, -0.42], [-0.25, -0.40, 0.16]);
  return { muzzle: [0, 0.02, -1.47], mag, bolt, stock, sightLocal: [0, 0.142, 0.24] };
}

const BUILDERS = { ar: buildAR, smg: buildSMG, shotgun: buildShotgun, sniper: buildSniper };

export function buildViewModel(id, flashTex) {
  const def = WEAPON_BY_ID[id];
  const root = new THREE.Group();
  root.name = `viewmodel-${id}`;
  const rig = new THREE.Group();
  root.add(rig);
  const parts = BUILDERS[id](rig);
  const flash = makeFlashSprite(flashTex);
  flash.position.set(parts.muzzle[0], parts.muzzle[1], parts.muzzle[2]);
  flash.scale.set(0.26, 0.26, 0.26);
  rig.add(flash);
  root.visible = false;
  return {
    id, root, rig, def, flash,
    mag: parts.mag || null, pump: parts.pump || null, bolt: parts.bolt || null, stock: parts.stock || null,
    muzzle: parts.muzzle, sightLocal: parts.sightLocal,
    // rest transforms derived from weapon def
    hipPos: new THREE.Vector3(...def.hipPos), hipRot: new THREE.Euler(...def.hipRot),
    adsPos: new THREE.Vector3(...def.adsPos), adsRot: new THREE.Euler(0, 0, 0),
  };
}

// Weapon scene lights (shared by all viewmodels)
export function setupViewModelScene(scene, aspect) {
  const cam = new THREE.PerspectiveCamera(58, aspect, 0.01, 12);
  const hemi = new THREE.HemisphereLight(0xd3e2ee, 0x3a342d, 1.45);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xffe2bd, 2.7); key.position.set(-0.7, 1.2, 0.9); scene.add(key);
  const fill = new THREE.DirectionalLight(0x62dce6, 0.85); fill.position.set(1.2, 0.3, -0.6); scene.add(fill);
  const rim = new THREE.DirectionalLight(0xff9a55, 0.55); rim.position.set(0.8, -0.4, -1.0); scene.add(rim);
  return cam;
}

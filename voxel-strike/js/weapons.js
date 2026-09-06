/* ===== VOXEL STRIKE — weapon definitions & voxel viewmodels ===== */
"use strict";
// gun-local space: gun points -Z, origin at grip. boxes: {p:[x,y,z], s:[w,h,d], c:[r,g,b]}
const GM_METAL = [0.15, 0.16, 0.18], GM_DARK = [0.09, 0.10, 0.11],
      GM_TAN = [0.52, 0.45, 0.30], GM_WOOD = [0.42, 0.29, 0.15], GM_ACC = [0.75, 0.55, 0.2];

const WP = {
  defs: {
    ar: {
      id: "ar", name: "M4 VANDAL", type: "ASSAULT RIFLE", auto: true, rpm: 720,
      dmg: [34, 22], falloff: [18, 42], headMul: 1.6, pellets: 1,
      mag: 30, reserve: 210, reload: 2.1, adsTime: 0.20, adsFov: 55,
      spread: { hip: 1.4, ads: 0.22, bloom: 0.35, max: 3.2 },
      recoil: { v: 0.50, h: 0.22 }, kick: 0.05,
      tracer: [1.0, 0.85, 0.4], snd: "ar", adsY: -0.095,
      vm: [
        { p: [0, 0, -0.06], s: [0.07, 0.095, 0.36], c: GM_METAL },
        { p: [0, 0.005, -0.30], s: [0.055, 0.06, 0.17], c: GM_DARK },
        { p: [0, 0.01, -0.42], s: [0.026, 0.026, 0.10], c: GM_DARK },
        { p: [0, -0.115, 0.02], s: [0.05, 0.15, 0.075], c: GM_TAN },
        { p: [0, -0.02, 0.19], s: [0.055, 0.075, 0.17], c: GM_TAN },
        { p: [0, 0.075, -0.02], s: [0.03, 0.045, 0.07], c: GM_DARK },
        { p: [0, -0.085, -0.10], s: [0.045, 0.09, 0.05], c: GM_METAL },
      ],
      muzzle: [0, 0.01, -0.48],
    },
    smg: {
      id: "smg", name: "VECTOR K9", type: "SUBMACHINE GUN", auto: true, rpm: 950,
      dmg: [25, 15], falloff: [12, 30], headMul: 1.5, pellets: 1,
      mag: 34, reserve: 238, reload: 1.7, adsTime: 0.14, adsFov: 62,
      spread: { hip: 1.7, ads: 0.5, bloom: 0.40, max: 4.2 },
      recoil: { v: 0.36, h: 0.30 }, kick: 0.035,
      tracer: [1.0, 0.9, 0.5], snd: "smg", adsY: -0.080,
      vm: [
        { p: [0, 0, -0.04], s: [0.075, 0.10, 0.30], c: GM_DARK },
        { p: [0, 0.01, -0.26], s: [0.05, 0.05, 0.16], c: GM_METAL },
        { p: [0, 0.01, -0.36], s: [0.045, 0.045, 0.08], c: GM_DARK },
        { p: [0, -0.13, -0.02], s: [0.05, 0.17, 0.06], c: GM_METAL },
        { p: [0, -0.03, 0.15], s: [0.05, 0.06, 0.12], c: GM_DARK },
        { p: [0, 0.068, 0.02], s: [0.028, 0.04, 0.06], c: GM_METAL },
      ],
      muzzle: [0, 0.01, -0.42],
    },
    shotgun: {
      id: "shotgun", name: "M870 BREACHER", type: "PUMP SHOTGUN", auto: false, rpm: 75,
      dmg: [12, 4], falloff: [8, 24], headMul: 1.4, pellets: 9,
      mag: 7, reserve: 49, reload: 2.8, adsTime: 0.24, adsFov: 60,
      spread: { hip: 5.0, ads: 3.4, bloom: 0.8, max: 6.5 },
      recoil: { v: 2.4, h: 0.6 }, kick: 0.14,
      tracer: [1.0, 0.7, 0.35], snd: "shotgun", adsY: -0.085,
      vm: [
        { p: [0, 0, -0.10], s: [0.075, 0.10, 0.34], c: GM_DARK },
        { p: [0, 0.02, -0.36], s: [0.055, 0.055, 0.24], c: GM_METAL },
        { p: [0, -0.035, -0.30], s: [0.06, 0.05, 0.16], c: GM_WOOD },
        { p: [0, -0.02, 0.16], s: [0.06, 0.09, 0.16], c: GM_WOOD },
        { p: [0, 0.075, -0.44], s: [0.02, 0.03, 0.03], c: GM_METAL },
      ],
      muzzle: [0, 0.02, -0.50],
    },
    sniper: {
      id: "sniper", name: "LW3 DUSK", type: "BOLT SNIPER", auto: false, rpm: 42,
      dmg: [115, 95], falloff: [60, 120], headMul: 2.2, pellets: 1,
      mag: 5, reserve: 35, reload: 3.1, adsTime: 0.34, adsFov: 20,
      spread: { hip: 7.0, ads: 0.05, bloom: 2.0, max: 8.0 },
      recoil: { v: 3.2, h: 0.8 }, kick: 0.22, scope: true,
      tracer: [0.7, 0.9, 1.0], snd: "sniper", adsY: -0.075,
      vm: [
        { p: [0, 0, -0.02], s: [0.06, 0.09, 0.42], c: GM_METAL },
        { p: [0, 0.01, -0.42], s: [0.035, 0.035, 0.42], c: GM_DARK },
        { p: [0, 0.095, -0.06], s: [0.04, 0.05, 0.20], c: GM_DARK },
        { p: [0, 0.095, -0.17], s: [0.055, 0.055, 0.03], c: GM_METAL },
        { p: [0.05, 0.02, 0.06], s: [0.05, 0.03, 0.03], c: GM_METAL },
        { p: [0, -0.10, 0.06], s: [0.05, 0.12, 0.07], c: GM_TAN },
        { p: [0, -0.03, 0.22], s: [0.06, 0.10, 0.18], c: GM_TAN },
      ],
      muzzle: [0, 0.01, -0.64],
    },
  },

  order: ["ar", "smg", "shotgun", "sniper"],

  dmgAt(w, dist) {
    const [d0, d1] = w.falloff, [v0, v1] = w.dmg;
    return U.lerp(v0, v1, U.clamp((dist - d0) / Math.max(1, d1 - d0), 0, 1));
  },
};

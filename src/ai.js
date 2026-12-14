// VOXEL STRIKE — enemy soldiers: voxel models, patrol / search / engage / cover-peek AI.
import * as THREE from 'three';
import { clamp, rand, randi, pick, TAU, DEG, damp, lerp } from './utils.js';
import { moveBody } from './world.js';
import { rayAABB } from './utils.js';

export const ENEMY_CLASSES = {
  assault: {
    id: 'assault', label: 'RIFLEMAN', weapon: 'ar', audio: 'ar', hp: 100, speed: 3.5,
    damage: 11, interval: 0.105, burstMin: 3, burstMax: 5, pauseMin: 0.8, pauseMax: 1.5,
    spread: 1.5, pellets: 1, reaction: 0.5, range: [9, 18], scale: 1.0, aggressive: false, push: false,
    tracer: 0xffb055, score: 100,
    colors: { cloth: 0x6C6A49, cloth2: 0x56573B, armor: 0x363D33, armor2: 0x262B24, accent: 0xC06436, skin: 0xB58C68, helmet: 0x4A533D, gun: 0x24292D, visor: 0xffb04a },
  },
  scout: {
    id: 'scout', label: 'RAIDER', weapon: 'smg', audio: 'smg', hp: 84, speed: 4.75,
    damage: 7, interval: 0.078, burstMin: 4, burstMax: 7, pauseMin: 0.55, pauseMax: 1.0,
    spread: 2.15, pellets: 1, reaction: 0.38, range: [5, 11], scale: 0.97, aggressive: true, push: true,
    tracer: 0xffd27a, score: 100,
    colors: { cloth: 0x4C5A64, cloth2: 0x3A474F, armor: 0x283036, armor2: 0x1D2328, accent: 0xD7A53C, skin: 0xB58C68, helmet: 0x35424A, gun: 0x202428, visor: 0xffcf5e },
  },
  bruiser: {
    id: 'bruiser', label: 'BREACHER', weapon: 'shotgun', audio: 'shotgun', hp: 150, speed: 3.15,
    damage: 8, pellets: 5, interval: 0.9, burstMin: 1, burstMax: 1, pauseMin: 0.95, pauseMax: 1.45,
    spread: 4.0, reaction: 0.55, range: [3.5, 7.5], scale: 1.09, aggressive: true, push: true,
    tracer: 0xffb36b, score: 125,
    colors: { cloth: 0x61433E, cloth2: 0x4B3532, armor: 0x2E2F32, armor2: 0x202124, accent: 0xE0533C, skin: 0xA97E5B, helmet: 0x3B3D40, gun: 0x292C30, visor: 0xff6a4a },
  },
  marksman: {
    id: 'marksman', label: 'MARKSMAN', weapon: 'sniper', audio: 'sniper', hp: 90, speed: 3.0,
    damage: 24, interval: 1.7, burstMin: 1, burstMax: 1, pauseMin: 0.7, pauseMax: 1.2,
    spread: 0.55, pellets: 1, reaction: 0.78, range: [18, 34], scale: 1.0, aggressive: false, push: false,
    tracer: 0xff5548, score: 125,
    colors: { cloth: 0x5D5640, cloth2: 0x484333, armor: 0x2D3531, armor2: 0x202624, accent: 0xC3483A, skin: 0xB58C68, helmet: 0x3C463A, gun: 0x22262A, visor: 0xff4c40 },
  },
};

/* ---------------------------------------------------------------------- */
/*  Voxel soldier model                                                    */
/* ---------------------------------------------------------------------- */
function makeBox(parent, w, h, d, x, y, z, material, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = true; m.receiveShadow = false;
  parent.add(m); return m;
}
function makeLimb(parent, a, b, th, material) {
  const av = new THREE.Vector3(...a), bv = new THREE.Vector3(...b);
  const dir = bv.clone().sub(av); const len = dir.length();
  const m = new THREE.Mesh(new THREE.BoxGeometry(th, th, len), material);
  m.position.copy(av).add(bv).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir.normalize());
  m.castShadow = true; parent.add(m); return m;
}

function createEnemyModel(cls, flashTex) {
  const c = cls.colors;
  const raw = {
    cloth: new THREE.MeshLambertMaterial({ color: c.cloth }),
    cloth2: new THREE.MeshLambertMaterial({ color: c.cloth2 }),
    armor: new THREE.MeshLambertMaterial({ color: c.armor }),
    armor2: new THREE.MeshLambertMaterial({ color: c.armor2 }),
    accent: new THREE.MeshLambertMaterial({ color: c.accent }),
    skin: new THREE.MeshLambertMaterial({ color: c.skin }),
    helmet: new THREE.MeshLambertMaterial({ color: c.helmet }),
    gun: new THREE.MeshLambertMaterial({ color: c.gun }),
    gunMetal: new THREE.MeshLambertMaterial({ color: 0x4A535B }),
    visor: new THREE.MeshLambertMaterial({ color: c.visor, emissive: c.visor, emissiveIntensity: 1.1 }),
  };
  const mats = {};
  for (const k in raw) { raw[k].userData.baseEmissive = raw[k].emissive.getHex(); raw[k].userData.baseEI = raw[k].emissiveIntensity; mats[k] = raw[k]; }
  const group = new THREE.Group(); group.name = `enemy-${cls.id}`;
  const rig = new THREE.Group(); group.add(rig);

  // Legs (pivot groups for walk cycle)
  const legL = new THREE.Group(); legL.position.set(-0.17, 0.86, 0); rig.add(legL);
  const legR = new THREE.Group(); legR.position.set(0.17, 0.86, 0); rig.add(legR);
  for (const [leg, side] of [[legL, -1], [legR, 1]]) {
    makeBox(leg, 0.25, 0.42, 0.28, 0, -0.21, 0, mats.cloth);
    makeBox(leg, 0.23, 0.34, 0.27, 0, -0.58, 0, mats.cloth2);
    makeBox(leg, 0.25, 0.16, 0.36, 0, -0.78, -0.04, mats.armor2);
    makeBox(leg, 0.27, 0.11, 0.13, 0, -0.42, -0.085, mats.armor); // knee pad
    makeBox(leg, 0.26, 0.1, 0.29, 0, -0.02, 0, mats.armor2); // thigh rig
  }
  // Torso
  const torso = new THREE.Group(); rig.add(torso);
  makeBox(torso, 0.6, 0.58, 0.36, 0, 1.25, 0, mats.cloth);
  makeBox(torso, 0.68, 0.44, 0.42, 0, 1.29, 0, mats.armor); // plate carrier
  makeBox(torso, 0.74, 0.14, 0.46, 0, 1.48, 0, mats.cloth2); // shoulders/webbing
  makeBox(torso, 0.47, 0.48, 0.22, 0, 1.3, 0.27, mats.armor2); // backpack
  makeBox(torso, 0.32, 0.14, 0.08, 0, 1.42, 0.4, mats.accent); // pack roll
  for (const px of [-0.2, 0, 0.2]) makeBox(torso, 0.15, 0.17, 0.1, px, 1.1, -0.23, mats.armor2); // mag pouches
  makeBox(torso, 0.16, 0.24, 0.08, -0.23, 1.36, -0.245, mats.accent); // chest patch
  if (cls.id === 'marksman') makeBox(torso, 0.5, 0.26, 0.5, 0, 1.5, 0.15, mats.cloth2); // hood/ghillie bulk
  // Head
  const head = new THREE.Group(); head.position.set(0, 1.56, 0); rig.add(head);
  makeBox(head, 0.3, 0.34, 0.32, 0, 0.17, 0, mats.skin);
  makeBox(head, 0.1, 0.13, 0.08, 0, 0.1, -0.17, mats.skin); // nose/jaw hint
  makeBox(head, 0.42, 0.2, 0.44, 0, 0.34, 0, mats.helmet); // helmet
  makeBox(head, 0.46, 0.07, 0.48, 0, 0.25, 0, mats.armor2); // helmet rim
  makeBox(head, 0.34, 0.12, 0.07, 0, 0.2, -0.17, mats.armor2); // goggles
  makeBox(head, 0.13, 0.055, 0.036, -0.085, 0.2, -0.21, mats.visor);
  makeBox(head, 0.13, 0.055, 0.036, 0.085, 0.2, -0.21, mats.visor);
  makeBox(head, 0.16, 0.15, 0.18, 0, 0.06, 0.08, mats.cloth2); // neck gaiter
  if (cls.id === 'assault' || cls.id === 'scout') makeBox(head, 0.37, 0.09, 0.3, 0, 0.25, -0.06, mats.accent); // scarf band
  if (cls.id === 'bruiser') { makeBox(head, 0.5, 0.26, 0.5, 0, 0.33, 0, mats.armor); makeBox(head, 0.54, 0.06, 0.54, 0, 0.2, 0, mats.armor2); }
  if (cls.id === 'marksman') makeBox(head, 0.12, 0.08, 0.2, 0, 0.47, -0.03, mats.accent); // beret flash
  // Arms holding rifle (static connected limbs)
  const armR = new THREE.Group(); rig.add(armR);
  makeLimb(armR, [0.4, 1.46, 0.0], [0.46, 1.2, -0.12], 0.2, mats.cloth);
  makeLimb(armR, [0.46, 1.2, -0.12], [0.23, 1.2, -0.48], 0.18, mats.cloth2);
  makeBox(armR, 0.17, 0.17, 0.17, 0.22, 1.2, -0.5, mats.armor2);
  makeBox(armR, 0.21, 0.14, 0.21, 0.42, 1.45, 0.0, mats.accent); // shoulder tab
  const armL = new THREE.Group(); rig.add(armL);
  makeLimb(armL, [-0.4, 1.46, 0.0], [-0.47, 1.22, -0.2], 0.2, mats.cloth);
  makeLimb(armL, [-0.47, 1.22, -0.2], [-0.05, 1.24, -0.68], 0.18, mats.cloth2);
  makeBox(armL, 0.17, 0.17, 0.17, -0.04, 1.24, -0.7, mats.armor2);
  makeBox(armL, 0.21, 0.14, 0.21, -0.42, 1.45, 0.0, mats.accent);
  // Rifle (varies by class), local forward -Z
  const gun = new THREE.Group(); gun.position.set(0.18, 1.23, -0.46); rig.add(gun);
  const long = cls.id === 'marksman' ? 1.35 : cls.id === 'shotgun' ? 0.95 : cls.id === 'scout' ? 0.75 : 1.0;
  makeBox(gun, 0.1, 0.15, 0.42, 0, 0, 0, mats.gun);
  makeBox(gun, 0.08, 0.1, 0.26, 0, 0.015, 0.32, mats.gun); // stock
  makeBox(gun, 0.06, 0.06, long, 0, 0.03, -0.2 - long * 0.5, mats.gunMetal); // barrel
  makeBox(gun, 0.075, 0.075, 0.16, 0, 0.03, -0.2 - long, mats.gun); // muzzle device
  if (cls.id === 'scout') makeBox(gun, 0.085, 0.085, 0.22, 0, 0.03, -0.32, mats.armor2); // stubby pad
  makeBox(gun, 0.07, 0.2, 0.1, 0, -0.16, -0.06, mats.gun, 0.15, 0, 0); // magazine
  makeBox(gun, 0.065, 0.15, 0.08, 0, -0.14, 0.17, mats.gun, -0.3, 0, 0); // grip
  if (cls.id === 'marksman') {
    makeBox(gun, 0.09, 0.09, 0.4, 0, 0.13, 0.02, mats.gun);
    makeBox(gun, 0.12, 0.12, 0.1, 0, 0.13, -0.2, mats.gunMetal);
    makeBox(gun, 0.05, 0.02, 0.3, 0, 0.07, 0.02, mats.gunMetal);
  } else {
    makeBox(gun, 0.07, 0.075, 0.12, 0, 0.12, 0.02, mats.gunMetal); // optic
    makeBox(gun, 0.075, 0.05, 0.02, 0, 0.13, 0.085, mats.armor2);
  }
  if (cls.id === 'bruiser') makeBox(gun, 0.11, 0.1, 0.26, 0, -0.055, -0.34, mats.accent); // pump
  if (cls.id === 'scout') makeBox(gun, 0.11, 0.11, 0.18, 0, 0.0, -0.58, mats.armor2); // suppressor wrap
  // Muzzle flash anchor
  const muzzle = new THREE.Object3D(); muzzle.position.set(0, 0.03, -0.24 - long - 0.14); gun.add(muzzle);
  const fm = new THREE.SpriteMaterial({ map: flashTex, transparent: true, blending: THREE.AdditiveBlending, depthTest: true, depthWrite: false, color: 0xffe2b0 });
  const flash = new THREE.Sprite(fm); flash.scale.set(0.7, 0.7, 0.7); flash.visible = false; muzzle.add(flash);
  // Slight per-soldier variation: patch/pack accent shade and height jitter handled by scale
  return { group, rig, legL, legR, torso, head, armL, armR, gun, muzzle, flash, mats };
}

/* ---------------------------------------------------------------------- */
/*  Ray vs enemy hitboxes                                                  */
/* ---------------------------------------------------------------------- */
export function enemyHitTest(e, ox, oy, oz, dx, dy, dz, maxDist) {
  if (!e.alive) return null;
  const s = e.hitScale();
  const x = e.pos.x, y = e.pos.y, z = e.pos.z;
  const rBody = 0.35 * e.size, rHead = 0.25 * e.size, rLegs = 0.3 * e.size;
  let best = null;
  const test = (zone, r, y0, y1) => {
    const t = rayAABB(ox, oy, oz, dx, dy, dz, x - r, y + y0 * s, z - r, x + r, y + y1 * s, z + r);
    if (t < maxDist && t >= 0 && (!best || t < best.dist)) best = { enemy: e, zone, dist: t, x: ox + dx * t, y: oy + dy * t, z: oz + dz * t };
  };
  test('head', rHead, 1.56, 2.0);
  test('body', rBody, 0.84, 1.57);
  test('legs', rLegs, 0.0, 0.86);
  return best;
}

/* ---------------------------------------------------------------------- */
/*  Enemy soldier                                                          */
/* ---------------------------------------------------------------------- */
export class Enemy {
  constructor(game, type, spawn) {
    this.game = game; this.cls = ENEMY_CLASSES[type]; this.type = type;
    this.pos = new THREE.Vector3(spawn.x, spawn.y, spawn.z);
    this.vel = new THREE.Vector3();
    this.yaw = spawn.yaw ?? rand(-Math.PI, Math.PI);
    this.size = this.cls.scale;
    this.alive = true; this.state = 'idle';
    const diff = game.diff;
    this.maxHp = Math.round(this.cls.hp * diff.enemyHp);
    this.hp = this.maxHp;
    this.alerted = false; this.canSee = false; this.canSeePrev = false;
    this.reactTimer = 0; this.burstLeft = 0; this.burstDelay = 0; this.shotTimer = 0;
    this.thinkTimer = rand(0.05, 0.2);
    this.lastSeen = new THREE.Vector3(spawn.x, spawn.y, spawn.z);
    this.lastSeenTime = -99; this.searchTimer = 0; this.searchYawDir = 1;
    this.coverCooldown = 0; this.lastCoverTry = -99; this.forcedCoverAt = 0;
    this.cover = null; this.coverPhase = 'move'; this.phaseTimer = 0; this.abandonAt = 0; this.reposition = 0;
    this.suppress = 0; this.hitFlash = 0; this.flashTimer = 0;
    this.path = []; this.patrolWait = rand(0.4, 2.2); this.repathTimer = 0; this.stuck = 0; this.hitWall = false;
    this.strafeDir = pick([-1, 1]); this.strafeTimer = rand(0.5, 1.4);
    this.crouch = false; this.sy = this.size; this.walkPhase = rand(TAU); this.moving = 0; this.grounded = true;
    this.gunCooldown = 0; this.deadTime = 0;

    const model = createEnemyModel(this.cls, game.textures.flash);
    this.model = model.group; this.rig = model.rig; this.legL = model.legL; this.legR = model.legR;
    this.head = model.head; this.muzzle = model.muzzle; this.flash = model.flash; this.mats = model.mats;
    this.model.position.copy(this.pos); this.model.rotation.y = this.yaw;
    game.scene.add(this.model);
    this._syncModel(0, true);
    this.choosePatrol(true);
  }

  hitScale() { return this.size * (this.crouch ? 0.74 : 1.0); }
  eyePos(crouched = this.crouch) {
    const s = this.size * (crouched ? 0.74 : 1.0);
    return { x: this.pos.x, y: this.pos.y + 1.68 * s, z: this.pos.z };
  }
  chestPos() { const s = this.hitScale(); return { x: this.pos.x, y: this.pos.y + 1.25 * s, z: this.pos.z }; }

  /* ----------------------------- navigation ----------------------------- */
  choosePatrol(initial = false) {
    const g = this.game;
    let pts = g.groundWaypoints;
    if (this.pos.y > 2.5) {
      const same = g.upperWaypoints.filter((w) => Math.abs(w.y - this.pos.y) < 1.2);
      pts = same.length ? same : g.groundWaypoints;
    }
    let target = null, path = null, fallback = 0;
    for (let tries = 0; tries < 7 && !path; tries++) {
      target = pick(pts);
      if (!target) break;
      const dx = target.x - this.pos.x, dz = target.z - this.pos.z;
      if (!initial && Math.hypot(dx, dz) < 4) continue;
      const sc = this._cell();
      path = g.world.findPath(sc.x, sc.y, sc.z, Math.floor(target.x), target.y, Math.floor(target.z), 3800);
    }
    this.state = 'patrol'; this.target = target;
    this.path = path || []; this.crouch = false;
    this.patrolWait = initial ? rand(0.6, 2.4) : rand(1.0, 2.8);
    this.searchTimer = 0;
  }
  _cell() {
    return { x: Math.floor(this.pos.x), y: clamp(Math.round(this.pos.y), 1, 22), z: Math.floor(this.pos.z) };
  }
  startEngage() {
    if (this.state === 'engage') return;
    this.state = 'engage'; this.crouch = false; this.path = []; this.cover = null;
    this.burstLeft = 0; this.burstDelay = rand(0.05, 0.25); this.shotTimer = 0; this.repathTimer = 0;
    this.strafeDir = pick([-1, 1]); this.strafeTimer = rand(0.6, 1.4);
    this.forcedCoverAt = 0; this.reposition = 0; this.stuck = 0; this._approachPlanned = false;
  }
  startSearch(pos, time = 9) {
    const g = this.game;
    this.state = 'search'; this.crouch = false;
    this.lastSeen.copy(pos); this.searchTimer = time;
    this.searchYawDir = pick([-1, 1]);
    const goal = g.world.standCellNear(pos.x, pos.z, clamp(Math.round(pos.y), 1, 22));
    const sc = this._cell();
    this.path = goal ? (g.world.findPath(sc.x, sc.y, sc.z, goal.x, goal.y, goal.z, 3200) || []) : [];
    this.burstLeft = 0;
  }
  hearNoise(pos, radius) {
    if (!this.alive) return;
    const d = Math.hypot(pos.x - this.pos.x, pos.z - this.pos.z);
    if (d > radius) return;
    if (this.state === 'patrol' || this.state === 'idle') {
      this.alerted = true;
      this.startSearch(pos, 10);
    } else if (this.state === 'search') {
      this.lastSeen.copy(pos); this.searchTimer = Math.max(this.searchTimer, 8);
      if (this.game.time - (this.lastNoiseRepath || -99) > 1.1) { this.lastNoiseRepath = this.game.time; this.startSearch(pos, 10); }
    }
  }
  _leaveCover() {
    this.cover = null; this.crouch = false; this.abandonAt = 0;
    this.startEngage();
    this.forcedCoverAt = this.game.time + rand(0.4, 0.9);
  }
  _setCrouch(v) {
    if (v === this.crouch) return true;
    if (v) { this.crouch = true; return true; }
    // need headroom to stand
    const w = this.game.world;
    if (w.collides(this.pos.x, this.pos.y, this.pos.z, 0.3 * this.size, 1.82 * this.size)) return false;
    this.crouch = false; return true;
  }

  /* ----------------------------- perception ----------------------------- */
  think() {
    const g = this.game, pl = g.player, w = g.world;
    const dx = pl.pos.x - this.pos.x, dz = pl.pos.z - this.pos.z;
    const dist = Math.hypot(dx, dz);
    const eye = this.eyePos(false);
    let visible = false;
    if (pl.alive) {
      const fwdX = -Math.sin(this.yaw), fwdZ = -Math.cos(this.yaw);
      const facing = dist > 0.01 ? (dx * fwdX + dz * fwdZ) / dist : 1;
      const inFov = this.alerted || facing > 0.1 || dist < 6.5;
      if (inFov && dist < 64) {
        const targetEye = pl.eyePos();
        const targetChest = { x: pl.pos.x, y: pl.pos.y + pl.currentHeight * 0.7, z: pl.pos.z };
        const tryEye = g.diff.enemyVision > 1 ? dist < 50 : true;
        if (tryEye) visible = w.losClear(eye.x, eye.y, eye.z, targetEye.x, targetEye.y, targetEye.z, 0.08)
          || w.losClear(eye.x, eye.y, eye.z, targetChest.x, targetChest.y, targetChest.z, 0.08);
      }
    }
    const prevSee = this.canSeePrev;
    this.canSee = visible;
    if (visible) {
      const fresh = !prevSee;
      const wasOutOfCombat = this.state === 'patrol' || this.state === 'idle' || this.state === 'search';
      this.lastSeen.copy(pl.pos); this.lastSeenTime = g.time;
      if (fresh && !this.alerted) this.alerted = true;
      if (fresh && wasOutOfCombat) {
        this.reactTimer = this.reactionTime(dist);
        this.startEngage();
      }
      if (this.state === 'search' || this.state === 'patrol' || this.state === 'idle') this.startEngage();
    } else {
      // Flank detection when hiding behind cover
      if (this.state === 'cover' && (this.coverPhase === 'hide' || this.coverPhase === 'peek' || this.coverPhase === 'return')) {
        const ce = this.eyePos(true);
        const pe = pl.eyePos();
        const hidden = !(pl.alive && dist < 21 && w.losClear(pe.x, pe.y, pe.z, ce.x, ce.y, ce.z, 0.08));
        if (!hidden || dist < 6.5) { if (!this.abandonAt) this.abandonAt = g.time + rand(0.15, 0.35); }
        else if (dist > 10) this.abandonAt = 0;
      }
      if (this.state === 'engage' && g.time - this.lastSeenTime > 2.0) this.startSearch(this.lastSeen, 9.5);
    }
    this.canSeePrev = visible;

    if (this.state === 'engage') {
      if (this.forcedCoverAt && g.time >= this.forcedCoverAt) { this.forcedCoverAt = 0; if (!this.tryTakeCover()) this.coverCooldown = g.time + rand(2.0, 3.5); }
      else if (this.suppress > 0.3 && g.time >= this.coverCooldown && g.time - this.lastCoverTry > 1.1) {
        if (!this.tryTakeCover()) this.coverCooldown = g.time + rand(2.2, 4.0);
      } else if (this.hp < this.maxHp * 0.45 && g.time >= this.coverCooldown && Math.random() < 0.45) {
        if (!this.tryTakeCover()) this.coverCooldown = g.time + rand(2.5, 4.5);
      }
    }
  }
  reactionTime(dist) {
    return this.cls.reaction * this.game.diff.enemyReaction * rand(0.85, 1.15) * (dist > 24 ? 1.2 : 1);
  }

  /* ------------------------------- cover -------------------------------- */
  findCover() {
    const g = this.game, w = g.world, pl = g.player;
    const pe = pl.eyePos();
    const my = clamp(Math.round(this.pos.y), 1, 22);
    const start = this._cell();
    const cands = [];
    for (const r of [2.2, 3.2, 4.4, 5.6]) {
      for (let a = 0; a < 14; a++) {
        const ang = (a / 14) * TAU + r * 0.7;
        const px = this.pos.x + Math.cos(ang) * r, pz = this.pos.z + Math.sin(ang) * r;
        if (Math.abs(px) > 33.5 || Math.abs(pz) > 33.5) continue;
        const cell = w.standCellNear(px, pz, my);
        if (!cell) continue;
        const wx = cell.x + 0.5, wz = cell.z + 0.5;
        const dPlayer = Math.hypot(pl.pos.x - wx, pl.pos.z - wz);
        if (dPlayer < 7.5) continue;
        if (Math.abs(cell.y - this.pos.y) > 2.2) continue;
        const eyeS = { x: wx, y: cell.y + 1.68 * this.size, z: wz };
        const eyeC = { x: wx, y: cell.y + 1.24 * this.size, z: wz };
        const losS = w.losClear(pe.x, pe.y, pe.z, eyeS.x, eyeS.y, eyeS.z, 0.08);
        const losC = w.losClear(pe.x, pe.y, pe.z, eyeC.x, eyeC.y, eyeC.z, 0.08);
        if (!losS) {
          // Full cover: look for an adjacent cell that can see the player (lateral peek)
          let peek = null;
          for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
            const c2 = w.standCellNear(wx + dx, wz + dz, cell.y);
            if (!c2 || Math.abs(c2.y - cell.y) > 1 || (c2.x === cell.x && c2.z === cell.z)) continue;
            const e2 = { x: c2.x + 0.5, y: c2.y + 1.66 * this.size, z: c2.z + 0.5 };
            if (w.losClear(pe.x, pe.y, pe.z, e2.x, e2.y, e2.z, 0.08)) { peek = { x: e2.x, y: c2.y, z: e2.z }; break; }
          }
          if (peek) cands.push({ cell, mode: 'lateral', peek, score: 56 - r * 5 - Math.abs(dPlayer - 15) * 0.4 + rand(0, 7) });
        } else if (!losC) {
          cands.push({ cell, mode: 'half', peek: { x: wx, y: cell.y, z: wz }, score: 74 - r * 5 - Math.abs(dPlayer - 13) * 0.5 + rand(0, 8) });
        }
      }
    }
    cands.sort((a, b) => b.score - a.score);
    for (let i = 0; i < Math.min(cands.length, 5); i++) {
      const c = cands[i];
      const path = w.findPath(start.x, start.y, start.z, c.cell.x, c.cell.y, c.cell.z, 2200);
      if (path && path.length <= 24) {
        return { cell: c.cell, mode: c.mode, path, pos: { x: c.cell.x + 0.5, y: c.cell.y, z: c.cell.z + 0.5 }, peek: c.peek };
      }
    }
    return null;
  }
  tryTakeCover() {
    if (this.state === 'cover' || !this.alive) return false;
    this.lastCoverTry = this.game.time;
    const cov = this.findCover();
    if (!cov) return false;
    this.cover = cov;
    this.coverPhase = 'move'; this.phaseTimer = 0; this.abandonAt = 0; this.reposition = 0;
    this.path = cov.path; this.crouch = false; this.burstLeft = 0; this.coverArrived = false;
    this.state = 'cover';
    return true;
  }
  updateCover(dt) {
    const g = this.game, half = this.cover.mode === 'half';
    if (this.coverPhase === 'move') {
      if (this._setCrouch(false)) { /* stand to run */ }
      const done = this.followPath(dt, this.cls.speed * 1.08);
      if (done) {
        this.coverArrived = true; this.coverPhase = 'hide'; this.phaseTimer = rand(0.8, 1.7);
      }
      if (this.coverArrived) { this._setCrouch(true); this._move(dt, 0, 0); this._facePlayer(dt, 12); }
      return;
    }
    if (this.coverPhase === 'hide') {
      this._setCrouch(true);
      this._move(dt, 0, 0);
      this._facePlayer(dt, 11);
      if (this.abandonAt && g.time >= this.abandonAt) { this._leaveCover(); return; }
      this.phaseTimer -= dt;
      if (this.phaseTimer <= 0) {
        if (this._setCrouch(false)) {
          this.coverPhase = 'peek'; this.phaseTimer = rand(1.05, 1.85);
          this.burstLeft = 0; this.burstDelay = rand(0.1, 0.25); this.peekReached = half;
        }
      }
      return;
    }
    if (this.coverPhase === 'peek') {
      if (this.abandonAt && g.time >= this.abandonAt) { this._leaveCover(); return; }
      if (this.reactTimer > 0) this.reactTimer = Math.max(0, this.reactTimer - dt);
      this._facePlayer(dt, 11);
      if (!half) {
        const dx = this.cover.peek.x - this.pos.x, dz = this.cover.peek.z - this.pos.z;
        if (Math.hypot(dx, dz) > 0.16) this._steer(dx, dz, this.cls.speed * 1.15, dt); else { this._move(dt, 0, 0); this.peekReached = true; }
      } else this._move(dt, 0, 0);
      if (this.peekReached && this.canSee) this._updateBurst(dt);
      this.phaseTimer -= dt;
      if (this.phaseTimer <= 0) { this.coverPhase = 'return'; this.burstLeft = 0; }
      return;
    }
    if (this.coverPhase === 'return') {
      this._facePlayer(dt, 11);
      if (!half) {
        const dx = this.cover.pos.x - this.pos.x, dz = this.cover.pos.z - this.pos.z;
        if (Math.hypot(dx, dz) > 0.16) { this._steer(dx, dz, this.cls.speed * 1.2, dt); return; }
      }
      this._setCrouch(true); this.coverPhase = 'hide'; this.phaseTimer = rand(0.95, 1.75); this._move(dt, 0, 0);
    }
  }

  /* ------------------------------ shooting ------------------------------ */
  _planApproach() {
    const g = this.game, pl = g.player, w = g.world;
    const goal = w.standCellNear(pl.pos.x, pl.pos.z, clamp(Math.round(pl.pos.y), 1, 22));
    if (!goal) { this.path = []; return; }
    const sc = this._cell();
    if (goal.x === sc.x && goal.z === sc.z && goal.y === sc.y) { this.path = []; return; }
    const p = w.findPath(sc.x, sc.y, sc.z, goal.x, goal.y, goal.z, 3200);
    this.path = p || [];
  }
  _updateBurst(dt) {
    const pl = this.game.player;
    if (!pl.alive) return;
    if (this.reactTimer > 0) return;
    if (!this.canSee) return;
    if (this.burstLeft > 0) {
      this.shotTimer -= dt;
      if (this.shotTimer <= 0) {
        this._fireShot();
        this.burstLeft--;
        this.shotTimer = this.cls.interval;
        if (this.burstLeft === 0) this.burstDelay = rand(this.cls.pauseMin, this.cls.pauseMax);
      }
    } else {
      this.burstDelay -= dt;
      if (this.burstDelay <= 0) {
        this.burstLeft = randi(this.cls.burstMin, this.cls.burstMax);
        this.shotTimer = 0;
      }
    }
  }
  _fireShot() {
    const g = this.game, pl = g.player, w = g.world, cls = this.cls;
    this.model.updateMatrixWorld(true);
    const origin = this.muzzle.getWorldPosition(new THREE.Vector3());
    const target = { x: pl.pos.x, y: pl.pos.y + pl.currentHeight * 0.66, z: pl.pos.z };
    let dist = Math.hypot(target.x - origin.x, target.y - origin.y, target.z - origin.z);
    if (dist < 0.1) dist = 0.1;
    let bx = (target.x - origin.x) / dist, by = (target.y - origin.y) / dist, bz = (target.z - origin.z) / dist;
    const pSpeed = Math.hypot(pl.vel.x, pl.vel.z);
    let mod = Math.max(0.55, 1 + (pSpeed > 3.2 ? 0.32 : 0) + (this.moving > 2.0 ? 0.22 : 0) - (this.crouch ? 0.16 : 0));
    const spreadRad = cls.spread * g.diff.enemySpread * mod * DEG;
    // orthonormal basis around aim direction
    let rx = -bz, rz = bx; const rl = Math.hypot(rx, rz) || 1; rx /= rl; rz /= rl;
    const ux = -rz * by, uy = rz * bx - rx * bz, uz = rx * by; // right × base
    let hitAny = false;
    const pellets = cls.pellets;
    for (let i = 0; i < pellets; i++) {
      const ang = rand(TAU), rad = Math.sqrt(Math.random()) * Math.tan(spreadRad);
      let dx = bx + rx * Math.cos(ang) * rad + ux * Math.sin(ang) * rad;
      let dy = by + uy * Math.sin(ang) * rad;
      let dz = bz + rz * Math.cos(ang) * rad + uz * Math.sin(ang) * rad;
      const dl = Math.hypot(dx, dy, dz); dx /= dl; dy /= dl; dz /= dl;
      const wh = w.raycast(origin.x, origin.y, origin.z, dx, dy, dz, 110);
      const wDist = wh ? wh.t : 110;
      let end = { x: origin.x + dx * wDist, y: origin.y + dy * wDist, z: origin.z + dz * wDist };
      // player hit test (slightly forgiving hitbox)
      const r = 0.34, h = pl.currentHeight;
      const pt = rayAABB(origin.x, origin.y, origin.z, dx, dy, dz, pl.pos.x - r, pl.pos.y, pl.pos.z - r, pl.pos.x + r, pl.pos.y + h, pl.pos.z + r);
      if (pt < wDist - 0.05 && pt < 110) {
        end = { x: origin.x + dx * pt, y: origin.y + dy * pt, z: origin.z + dz * pt };
        hitAny = true;
        g.damagePlayer(cls.damage * g.diff.enemyDamage, origin, this);
      }
      g.effects.spawnTracer(origin, end, cls.tracer, 0.026, 0.085);
      if (wh && !(pt < wDist - 0.05 && pt < 110)) g.effects.bulletImpact(wh, { x: dx, y: dy, z: dz }, wh.type);
    }
    // flash, light, audio, world feedback
    this.flash.visible = true; this.flash.material.rotation = rand(TAU);
    const fs = rand(0.55, 0.9) * (cls.id === 'bruiser' || cls.id === 'marksman' ? 1.35 : 1.0);
    this.flash.scale.set(fs, fs, fs);
    this.flashTimer = 0.055;
    const pd = Math.hypot(origin.x - pl.pos.x, origin.z - pl.pos.z);
    g.audio.playEnemyShot(cls.audio, pd, g.audioPan(origin));
    g.effects.flashLight(origin, 28, 0xffa24a, 0.05, 9);
    g.onEnemyGunfire(this, origin);
  }

  /* ------------------------------ damage -------------------------------- */
  takeHit(dmg, zone, dir, info = {}) { this.game._damageEnemy(this, dmg, zone, dir, info); }
  applyDamage(dmg, zone, dir, info = {}) {
    if (!this.alive) return false;
    this.hp -= dmg;
    if (zone === 'legs') this.hp += dmg * 0.15; // limbs take slightly reduced damage
    this.hitFlash = 0.12; this.suppress = 1.0;
    const g = this.game;
    this.alerted = true;
    if (this.reactTimer > 0.14) this.reactTimer = 0.14;
    this.lastSeen.copy(g.player.pos); this.lastSeenTime = g.time;
    if (this.state === 'patrol' || this.state === 'idle' || this.state === 'search') {
      this.reactTimer = 0.14; this.startEngage();
      this.forcedCoverAt = g.time >= this.coverCooldown ? g.time + rand(0.18, 0.5) : 0;
    } else if (this.state === 'engage') {
      if (this.canSee === false) { this.canSee = true; }
      if (Math.random() < 0.55 && g.time >= this.coverCooldown) this.forcedCoverAt = g.time + rand(0.15, 0.45);
    } else if (this.state === 'cover') {
      this.reposition = g.time + rand(0.5, 1.2);
      if (this.coverPhase === 'hide' && Math.random() < 0.45) { this.phaseTimer = Math.min(this.phaseTimer, 0.25); }
    }
    if (this.hp <= 0) { this.die(zone, dir, info); return true; }
    return false;
  }
  die(zone, dir, info) {
    if (!this.alive) return;
    this.alive = false; this.state = 'dead'; this.hp = 0; this.deadTime = 0;
    this.flash.visible = false; this.model.visible = false;
    const g = this.game;
    const headshot = zone === 'head';
    const colors = [this.cls.colors.cloth, this.cls.colors.cloth2, this.cls.colors.armor, this.cls.colors.accent, this.cls.colors.helmet, this.cls.colors.gun, 0x2a2d30];
    const p = new THREE.Vector3(this.pos.x, this.pos.y + 1.1 * this.hitScale(), this.pos.z);
    g.effects.spawnDebris(p, headshot ? 30 : 24, colors, { speed: 4.4, up: 3.2, sizeMin: 0.06, sizeMax: 0.18, lifeMin: 0.8, lifeMax: 1.9, dir: dir ? new THREE.Vector3(dir.x, 0.35, dir.z) : null, spread: 0.8 });
    if (headshot) g.effects.spawnDebris(new THREE.Vector3(this.pos.x, this.pos.y + 1.8 * this.hitScale(), this.pos.z), 7, [this.cls.colors.helmet, this.cls.colors.armor2, this.cls.colors.visor], { speed: 5.2, up: 4.0, sizeMin: 0.06, sizeMax: 0.14, lifeMin: 1.0, lifeMax: 1.8 });
    g.effects.spawnSmoke(p, { life: 1.1, size0: 0.7, size1: 2.2, opacity: 0.34, rise: 0.9, color: 0x8f7c66 });
    g.onEnemyKilled(this, { zone, headshot, dir, ...info });
  }

  /* ------------------------------ movement ------------------------------ */
  _move(dt, wishVX, wishVZ) {
    const w = this.game.world;
    const h = (this.crouch ? 1.3 : 1.82) * this.size;
    const r = 0.3 * this.size;
    this.vel.x = damp(this.vel.x, wishVX, 11, dt);
    this.vel.z = damp(this.vel.z, wishVZ, 11, dt);
    this.vel.y -= 20 * dt;
    const bx = this.pos.x, bz = this.pos.z;
    const grounded = moveBody(w, this.pos, this.vel, dt, r, h, !this.crouch);
    if (grounded) { if (this.vel.y < 0) this.vel.y = 0; this.grounded = true; } else this.grounded = false;
    // keep inside the arena, even if a blast opened a hole
    this.pos.x = clamp(this.pos.x, -34.3, 34.3); this.pos.z = clamp(this.pos.z, -34.3, 34.3);
    if (this.pos.y < 1) { this.pos.y = 1; this.vel.y = 0; }
    const want = Math.hypot(wishVX, wishVZ);
    const moved = Math.hypot(this.pos.x - bx, this.pos.z - bz) / Math.max(dt, 1e-4);
    this.hitWall = want > 0.5 && moved < want * 0.32;
    this.moving = Math.hypot(this.vel.x, this.vel.z);
  }
  _steer(dx, dz, speed, dt) {
    const dl = Math.hypot(dx, dz) || 1;
    this._move(dt, (dx / dl) * speed, (dz / dl) * speed);
    if (this.hitWall) { /* nudge sideways to round the corner */ this._move(dt, (-dz / dl) * speed * 0.6, (dx / dl) * speed * 0.6); }
    this._faceMove(dt, dx, dz);
  }
  followPath(dt, speed) {
    if (!this.path || !this.path.length) return true;
    const node = this.path[0];
    const dx = node.x - this.pos.x, dz = node.z - this.pos.z;
    const d = Math.hypot(dx, dz);
    const dy = node.y - this.pos.y;
    if (d < 0.33 && Math.abs(dy) < 0.95) { this.path.shift(); return this.path.length === 0; }
    if (d < 0.05) { this._move(dt, 0, 0); return false; }
    this._steer(dx, dz, speed, dt);
    if (this.hitWall) {
      this.stuck += dt;
      if (this.stuck > 0.55) { this.stuck = 0; this.path = []; return true; }
    } else this.stuck = Math.max(0, this.stuck - dt * 0.5);
    return false;
  }
  _yawToPlayer() {
    const pl = this.game.player;
    return Math.atan2(-(pl.pos.x - this.pos.x), -(pl.pos.z - this.pos.z));
  }
  _facePlayer(dt, rate) {
    const target = this._yawToPlayer();
    let d = target - this.yaw; d = Math.atan2(Math.sin(d), Math.cos(d));
    const step = rate * dt;
    this.yaw += clamp(d, -step, step);
  }
  _faceMove(dt, dx, dz) {
    const target = Math.atan2(-dx, -dz);
    let d = target - this.yaw; d = Math.atan2(Math.sin(d), Math.cos(d));
    this.yaw += clamp(d, -9 * dt, 9 * dt);
  }

  /* ------------------------------- update ------------------------------- */
  update(dt) {
    const g = this.game, pl = g.player;
    if (!this.alive) { this.deadTime += dt; return; }
    this.thinkTimer -= dt;
    if (this.thinkTimer <= 0) { this.think(); this.thinkTimer = rand(0.14, 0.24); }
    this.suppress = Math.max(0, this.suppress - dt * 0.32);
    this.coverCooldown = Math.max(0, this.coverCooldown);
    if (this.flashTimer > 0) { this.flashTimer -= dt; if (this.flashTimer <= 0) this.flash.visible = false; }
    if (this.hitFlash > 0) this.hitFlash = Math.max(0, this.hitFlash - dt);
    if (this.reactTimer > 0 && this.state !== 'cover') this.reactTimer = Math.max(0, this.reactTimer - dt);

    switch (this.state) {
      case 'patrol': {
        if (this.path.length) {
          const done = this.followPath(dt, this.cls.speed * 0.52);
          if (done) { this.patrolWait = rand(1.1, 2.8); }
        } else {
          this._move(dt, 0, 0);
          this.patrolWait -= dt;
          if (this.patrolWait <= 0) this.choosePatrol();
        }
        break;
      }
      case 'search': {
        if (this.path.length) {
          // Hustle to the reported position; the search timer only burns once on station
          const done = this.followPath(dt, this.cls.speed * 0.94);
          if (done) this.searchTimer = 5.0;
        } else {
          this._move(dt, 0, 0);
          this.yaw += dt * 1.25 * this.searchYawDir;
          this.searchTimer -= dt;
        }
        if (this.searchTimer <= 0) this.choosePatrol();
        break;
      }
      case 'engage': {
        this._facePlayer(dt, 8.5);
        const dx = pl.pos.x - this.pos.x, dz = pl.pos.z - this.pos.z;
        const dist = Math.hypot(dx, dz);
        const [minR, maxR] = this.cls.range;
        this.repathTimer -= dt;
        // Advance along a path when outside preferred range
        if (this.path.length) {
          if (dist <= maxR) { this.path.length = 0; }
          else { this.followPath(dt, this.cls.speed * 0.9); this._updateBurst(dt); break; }
        }
        if (this.repathTimer <= 0 || (dist > maxR + 2 && !this._approachPlanned)) {
          if (dist > maxR - (this.cls.push ? 1.5 : 0)) {
            this._planApproach(); this._approachPlanned = true; this.repathTimer = rand(1.1, 1.8);
            if (this.path.length && dist > maxR) { this.followPath(dt, this.cls.speed * 0.9); this._updateBurst(dt); break; }
          } else { this.repathTimer = rand(0.6, 1.1); this._approachPlanned = false; }
        }
        // strafe / knife-range weave
        this.strafeTimer -= dt;
        if (this.strafeTimer <= 0) { this.strafeTimer = rand(0.65, 1.55); this.strafeDir = Math.random() < 0.3 ? -this.strafeDir : pick([-1, 1]); }
        const nx = dx / (dist || 1), nz = dz / (dist || 1);
        let vx = -nz * this.strafeDir, vz = nx * this.strafeDir;
        if (dist < minR) { const back = clamp((minR - dist) / minR + 0.25, 0.2, 1); vx -= nx * back; vz -= nz * back; }
        else if (this.cls.push && dist < maxR && dist > minR) { vx += nx * 0.28; vz += nz * 0.28; }
        const speed = this.cls.speed * (this.canSee ? 0.72 : 0.85);
        this._move(dt, vx * speed, vz * speed);
        if (this.hitWall) { this.strafeDir *= -1; this.strafeTimer = rand(0.8, 1.5); }
        this._updateBurst(dt);
        break;
      }
      case 'cover': {
        this.updateCover(dt);
        break;
      }
      default: { this._move(dt, 0, 0); break; }
    }
    // Separation from other living enemies (gentle, collision-aware)
    const enemies = g.enemies;
    for (let i = 0; i < enemies.length; i++) {
      const o = enemies[i]; if (o === this || !o.alive) continue;
      const sx = this.pos.x - o.pos.x, sz = this.pos.z - o.pos.z;
      const sd = Math.hypot(sx, sz);
      if (sd > 0.001 && sd < 0.78 && Math.abs(this.pos.y - o.pos.y) < 1.2) {
        const push = (0.78 - sd) * 0.5;
        const px = this.pos.x + (sx / sd) * push, pz = this.pos.z + (sz / sd) * push;
        const h = (this.crouch ? 1.3 : 1.82) * this.size;
        if (!g.world.collides(px, this.pos.y, pz, 0.3 * this.size, h)) { this.pos.x = px; this.pos.z = pz; }
      }
    }
  }

  _syncModel(dt, snap = false) {
    this.model.position.copy(this.pos);
    this.model.rotation.y = this.yaw;
    const targetSy = this.size * (this.crouch ? 0.74 : 1.0);
    this.sy = snap ? targetSy : damp(this.sy, targetSy, 16, dt);
    this.model.scale.set(this.size, this.sy, this.size);
    // walk cycle
    const amt = clamp(this.moving / 2.4, 0, 1);
    this.walkPhase += this.moving * dt * 2.6;
    const swing = Math.sin(this.walkPhase) * 0.6 * amt;
    this.legL.rotation.x = swing; this.legR.rotation.x = -swing;
    this.rig.position.y = Math.abs(Math.sin(this.walkPhase)) * 0.035 * amt;
    // hit flash tint
    const flash = this.hitFlash > 0 ? 1 : 0;
    for (const k in this.mats) {
      const m = this.mats[k];
      if (flash) { m.emissive.setHex(0xffb27a); m.emissiveIntensity = 0.62 * (this.hitFlash / 0.12); }
      else if (m.userData.baseEmissive !== 0 || m.emissiveIntensity !== m.userData.baseEI) { m.emissive.setHex(m.userData.baseEmissive); m.emissiveIntensity = m.userData.baseEI || 1; }
    }
  }
  syncVisual(dt) { if (this.alive) this._syncModel(dt); }
}

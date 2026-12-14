// VOXEL STRIKE — combat effects: voxel debris & sparks, tracers, decals, smoke, shockwaves & lights.
import * as THREE from 'three';
import { BLOCKS } from './blocks.js';
import { rand, randi, pick, clamp, TAU, lerp } from './utils.js';

/* ---------------------------------------------------------------------- */
/*  Procedural canvas textures (no image files)                            */
/* ---------------------------------------------------------------------- */
function canvas(size) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  return c;
}
export function makeEffectTextures() {
  // Muzzle flash star
  const flash = canvas(128); {
    const g = flash.getContext('2d');
    g.translate(64, 64);
    const grad = g.createRadialGradient(0, 0, 2, 0, 0, 62);
    grad.addColorStop(0, 'rgba(255,255,255,1)'); grad.addColorStop(0.18, 'rgba(255,240,170,0.98)');
    grad.addColorStop(0.42, 'rgba(255,160,55,0.72)'); grad.addColorStop(1, 'rgba(255,90,10,0)');
    for (let i = 0; i < 7; i++) {
      g.save(); g.rotate((i / 7) * TAU + rand(-0.25, 0.25));
      const len = i % 2 === 0 ? rand(54, 63) : rand(30, 46);
      const gr = g.createLinearGradient(0, 0, len, 0);
      gr.addColorStop(0, 'rgba(255,255,235,0.98)'); gr.addColorStop(0.45, 'rgba(255,190,80,0.8)'); gr.addColorStop(1, 'rgba(255,110,20,0)');
      g.fillStyle = gr;
      g.beginPath(); g.moveTo(4, -rand(5, 9)); g.lineTo(len, 0); g.lineTo(4, rand(5, 9)); g.closePath(); g.fill();
      g.restore();
    }
    g.fillStyle = grad; g.beginPath(); g.arc(0, 0, 60, 0, TAU); g.fill();
    g.fillStyle = 'rgba(255,255,245,1)'; g.beginPath(); g.arc(0, 0, 12, 0, TAU); g.fill();
  }
  // Soft radial glow
  const glow = canvas(128); {
    const g = glow.getContext('2d');
    const gr = g.createRadialGradient(64, 64, 2, 64, 64, 62);
    gr.addColorStop(0, 'rgba(255,250,225,1)'); gr.addColorStop(0.22, 'rgba(255,205,110,0.9)');
    gr.addColorStop(0.55, 'rgba(255,130,45,0.35)'); gr.addColorStop(1, 'rgba(255,90,20,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  }
  // Smoke puff
  const smoke = canvas(128); {
    const g = smoke.getContext('2d');
    for (let i = 0; i < 16; i++) {
      const x = 64 + rand(-26, 26), y = 64 + rand(-26, 26), r = rand(18, 38);
      const gr = g.createRadialGradient(x, y, 1, x, y, r);
      gr.addColorStop(0, 'rgba(255,255,255,0.20)'); gr.addColorStop(0.55, 'rgba(255,255,255,0.12)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
    }
  }
  // Bullet hole decal
  const decal = canvas(64); {
    const g = decal.getContext('2d'); g.translate(32, 32);
    const gr = g.createRadialGradient(0, 0, 0, 0, 0, 28);
    gr.addColorStop(0, 'rgba(8,8,8,1)'); gr.addColorStop(0.28, 'rgba(18,14,10,0.95)');
    gr.addColorStop(0.55, 'rgba(60,45,32,0.55)'); gr.addColorStop(1, 'rgba(60,45,32,0)');
    g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 28, 0, TAU); g.fill();
    g.strokeStyle = 'rgba(15,12,10,0.8)'; g.lineWidth = 1.6;
    for (let i = 0; i < 6; i++) { g.save(); g.rotate(i * TAU / 6 + rand(-0.3, 0.3)); g.beginPath(); g.moveTo(5, 0); g.lineTo(rand(12, 22), rand(-3, 3)); g.stroke(); g.restore(); }
    g.fillStyle = 'rgba(255,220,160,0.16)'; g.beginPath(); g.arc(-5, -5, 14, 0, TAU); g.fill();
  }
  // Scorch mark for explosions
  const scorch = canvas(128); {
    const g = scorch.getContext('2d'); g.translate(64, 64);
    const gr = g.createRadialGradient(0, 0, 4, 0, 0, 62);
    gr.addColorStop(0, 'rgba(8,7,6,0.9)'); gr.addColorStop(0.35, 'rgba(18,14,11,0.72)');
    gr.addColorStop(0.7, 'rgba(30,22,16,0.3)'); gr.addColorStop(1, 'rgba(30,22,16,0)');
    g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 62, 0, TAU); g.fill();
    for (let i = 0; i < 26; i++) {
      g.save(); g.rotate(rand(0, TAU)); g.fillStyle = `rgba(10,8,7,${rand(0.15, 0.5)})`;
      g.beginPath(); g.ellipse(rand(18, 58), 0, rand(4, 16), rand(2, 6), 0, 0, TAU); g.fill(); g.restore();
    }
  }
  const tex = (c) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t; };
  return { flash: tex(flash), glow: tex(glow), smoke: tex(smoke), decal: tex(decal), scorch: tex(scorch) };
}

/* ---------------------------------------------------------------------- */
/*  Effects manager                                                        */
/* ---------------------------------------------------------------------- */
export class Effects {
  constructor(scene, world, textures) {
    this.scene = scene; this.world = world; this.tex = textures;
    this.time = 0;

    // --- Voxel debris (lit instanced cubes) ---
    const boxGeo = new THREE.BoxGeometry(1, 1, 1);
    this.debrisMax = 360;
    this.debrisMesh = new THREE.InstancedMesh(boxGeo, new THREE.MeshLambertMaterial({ color: 0xffffff }), this.debrisMax);
    this.debrisMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.debrisMesh.frustumCulled = false; this.debrisMesh.castShadow = false;
    scene.add(this.debrisMesh);
    this.debris = [];
    const zero = new THREE.Matrix4().makeScale(0, 0, 0);
    for (let i = 0; i < this.debrisMax; i++) {
      this.debris.push({ alive: false, pos: new THREE.Vector3(), vel: new THREE.Vector3(), rot: new THREE.Euler(), rv: new THREE.Vector3(), size: 0.1, life: 0, maxLife: 1, floor: 1, color: new THREE.Color() });
      this.debrisMesh.setMatrixAt(i, zero); this.debrisMesh.setColorAt(i, new THREE.Color(1, 1, 1));
    }
    this.debrisCursor = 0;

    // --- Additive sparks ---
    this.sparkMax = 180;
    this.sparkMesh = new THREE.InstancedMesh(boxGeo, new THREE.MeshBasicMaterial({ color: 0xffffff, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, toneMapped: false }), this.sparkMax);
    this.sparkMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.sparkMesh.frustumCulled = false;
    scene.add(this.sparkMesh);
    this.sparks = [];
    for (let i = 0; i < this.sparkMax; i++) {
      this.sparks.push({ alive: false, pos: new THREE.Vector3(), vel: new THREE.Vector3(), size: 0.05, life: 0, maxLife: 0.4, color: new THREE.Color(), floor: 1, stretch: 1 });
      this.sparkMesh.setMatrixAt(i, zero); this.sparkMesh.setColorAt(i, new THREE.Color(1, 1, 1));
    }
    this.sparkCursor = 0;

    // --- Smoke sprites ---
    this.smokeMax = 34; this.smokes = [];
    for (let i = 0; i < this.smokeMax; i++) {
      const m = new THREE.SpriteMaterial({ map: textures.smoke, transparent: true, depthWrite: false, opacity: 0, color: 0x8a7b6c });
      const s = new THREE.Sprite(m); s.visible = false; scene.add(s);
      this.smokes.push({ sprite: s, alive: false, vel: new THREE.Vector3(), life: 0, maxLife: 1, size0: 1, size1: 2, op0: 0.5, spin: 0, rot: 0 });
    }
    this.smokeCursor = 0;

    // --- Tracers (stretched additive boxes that travel) ---
    this.tracerMax = 36; this.tracers = [];
    for (let i = 0; i < this.tracerMax; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
      const mesh = new THREE.Mesh(boxGeo, mat); mesh.visible = false; mesh.frustumCulled = false; scene.add(mesh);
      this.tracers.push({ mesh, alive: false, from: new THREE.Vector3(), to: new THREE.Vector3(), t: 0, dur: 0.1, width: 0.03, trail: 0.32, color: new THREE.Color() });
    }
    this.tracerCursor = 0;

    // --- Bullet-hole decals ---
    const plane = new THREE.PlaneGeometry(1, 1);
    this.decalMax = 80; this.decals = []; this.decalCursor = 0;
    for (let i = 0; i < this.decalMax; i++) {
      const m = new THREE.Mesh(plane, new THREE.MeshBasicMaterial({ map: textures.decal, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, opacity: 0.95 }));
      m.visible = false; scene.add(m); this.decals.push(m);
    }
    // --- Scorch decals ---
    this.scorchPool = [];
    for (let i = 0; i < 12; i++) {
      const m = new THREE.Mesh(plane, new THREE.MeshBasicMaterial({ map: textures.scorch, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3, opacity: 0 }));
      m.visible = false; scene.add(m); this.scorchPool.push(m);
    }
    this.scorchCursor = 0;

    // --- Explosion flashes / rings ---
    this.flashes = [];
    for (let i = 0; i < 8; i++) {
      const m = new THREE.SpriteMaterial({ map: textures.glow, color: 0xffd8a0, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false });
      const s = new THREE.Sprite(m); s.visible = false; s.renderOrder = 20; scene.add(s);
      this.flashes.push({ sprite: s, alive: false, life: 0, maxLife: 0.25, s0: 1, s1: 7 });
    }
    this.rings = [];
    const ringGeo = new THREE.RingGeometry(0.82, 1.0, 48);
    for (let i = 0; i < 6; i++) {
      const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0xffd9a0, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      m.rotation.x = -Math.PI / 2; m.visible = false; scene.add(m);
      this.rings.push({ mesh: m, alive: false, life: 0, maxLife: 0.4, r0: 0.5, r1: 6 });
    }
    // --- Dynamic point light ---
    this.light = new THREE.PointLight(0xffb055, 0, 26, 1.6);
    scene.add(this.light);
    this.lightLife = 0; this.lightMax = 0; this.lightPeak = 0;
  }

  reset() {
    const zero = new THREE.Matrix4().makeScale(0, 0, 0);
    for (let i = 0; i < this.debrisMax; i++) { this.debris[i].alive = false; this.debrisMesh.setMatrixAt(i, zero); }
    for (let i = 0; i < this.sparkMax; i++) { this.sparks[i].alive = false; this.sparkMesh.setMatrixAt(i, zero); }
    this.debrisMesh.instanceMatrix.needsUpdate = true; this.sparkMesh.instanceMatrix.needsUpdate = true;
    for (const p of this.smokes) { p.alive = false; p.sprite.visible = false; }
    for (const t of this.tracers) { t.alive = false; t.mesh.visible = false; }
    for (const d of this.decals) d.visible = false;
    for (const s of this.scorchPool) { s.visible = false; s.material.opacity = 0; }
    for (const f of this.flashes) { f.alive = false; f.sprite.visible = false; }
    for (const r of this.rings) { r.alive = false; r.mesh.visible = false; }
    this.light.intensity = 0; this.lightLife = 0;
  }

  /* ------------------------------ spawning ------------------------------ */
  spawnDebris(pos, count, colors, opts = {}) {
    const speed = opts.speed ?? 3.6, up = opts.up ?? 2.4, sizeMin = opts.sizeMin ?? 0.055, sizeMax = opts.sizeMax ?? 0.14;
    const lifeMin = opts.lifeMin ?? 0.7, lifeMax = opts.lifeMax ?? 1.5, dir = opts.dir || null, spread = opts.spread ?? 0.9;
    for (let n = 0; n < count; n++) {
      let tries = 0, p = null;
      while (tries++ < 12) { const c = this.debris[this.debrisCursor]; this.debrisCursor = (this.debrisCursor + 1) % this.debrisMax; if (!c.alive) { p = c; break; } }
      if (!p) { p = this.debris[this.debrisCursor]; this.debrisCursor = (this.debrisCursor + 1) % this.debrisMax; }
      p.alive = true;
      p.pos.set(pos.x + rand(-0.12, 0.12), pos.y + rand(-0.08, 0.12), pos.z + rand(-0.12, 0.12));
      let vx = rand(-1, 1) * spread, vy = rand(0.15, 1) * spread, vz = rand(-1, 1) * spread;
      if (dir) { vx += dir.x * 0.9; vy += Math.max(-0.3, dir.y * 0.6); vz += dir.z * 0.9; }
      const s = rand(speed * 0.45, speed);
      p.vel.set(vx * s, vy * s * 0.75 + up * rand(0.35, 1), vz * s);
      p.size = rand(sizeMin, sizeMax);
      p.life = p.maxLife = rand(lifeMin, lifeMax);
      p.rot.set(rand(TAU), rand(TAU), rand(TAU));
      p.rv.set(rand(-9, 9), rand(-9, 9), rand(-9, 9));
      p.floor = (opts.floor ?? this.world.floorAt(p.pos.x, p.pos.z)) + p.size * 0.5;
      p.color.set(pick(colors));
    }
  }
  spawnSparks(pos, count, opts = {}) {
    const color = opts.color ?? 0xffc26b, speed = opts.speed ?? 6, life = opts.life ?? 0.34, size = opts.size ?? 0.055, dir = opts.dir || null, gravity = opts.gravity ?? 10;
    for (let n = 0; n < count; n++) {
      let tries = 0, p = null;
      while (tries++ < 10) { const c = this.sparks[this.sparkCursor]; this.sparkCursor = (this.sparkCursor + 1) % this.sparkMax; if (!c.alive) { p = c; break; } }
      if (!p) { p = this.sparks[this.sparkCursor]; this.sparkCursor = (this.sparkCursor + 1) % this.sparkMax; }
      p.alive = true;
      p.pos.set(pos.x, pos.y, pos.z);
      const v = new THREE.Vector3(rand(-1, 1), rand(-1, 1), rand(-1, 1)).normalize();
      if (dir) v.multiplyScalar(0.75).addScaledVector(dir, rand(0.5, 1.2)).normalize();
      const s = rand(speed * 0.35, speed);
      p.vel.copy(v).multiplyScalar(s);
      p.life = p.maxLife = rand(life * 0.55, life * 1.25);
      p.size = rand(size * 0.6, size * 1.3);
      p.gravity = gravity;
      p.color.set(color);
      p.stretch = rand(1.5, 3.2);
    }
  }
  spawnSmoke(pos, opts = {}) {
    const p = this.smokes[this.smokeCursor]; this.smokeCursor = (this.smokeCursor + 1) % this.smokeMax;
    p.alive = true; p.life = p.maxLife = opts.life ?? rand(1.4, 2.6);
    p.sprite.position.copy(pos); p.sprite.visible = true;
    p.vel.set(rand(-1, 1) * (opts.spread ?? 0.4), opts.rise ?? rand(0.4, 1.1), rand(-1, 1) * (opts.spread ?? 0.4));
    p.size0 = opts.size0 ?? 0.5; p.size1 = opts.size1 ?? rand(1.8, 3.2);
    p.op0 = opts.opacity ?? rand(0.25, 0.45);
    p.rot = rand(TAU); p.spin = rand(-0.5, 0.5);
    p.sprite.material.color.set(opts.color ?? 0x7a6a5b);
    p.sprite.material.rotation = p.rot;
    p.sprite.material.opacity = p.op0;
    p.sprite.scale.setScalar(p.size0);
  }
  spawnTracer(from, to, color = 0xffd27a, width = 0.035, duration = 0.1) {
    const dx = to.x - from.x, dy = to.y - from.y, dz = to.z - from.z;
    const dist = Math.hypot(dx, dy, dz);
    if (dist < 0.6) return;
    const t = this.tracers[this.tracerCursor]; this.tracerCursor = (this.tracerCursor + 1) % this.tracerMax;
    t.alive = true; t.from.copy(from); t.to.copy(to); t.t = 0;
    t.dur = Math.min(duration * Math.max(1, dist / 35), 0.22);
    t.width = width; t.trail = 0.28;
    t.mesh.material.color.set(color); t.mesh.visible = true;
  }
  bulletImpact(hit, dir, type) {
    const def = BLOCKS[type];
    const pos = new THREE.Vector3(hit.px, hit.py, hit.pz);
    const n = new THREE.Vector3(hit.n[0], hit.n[1], hit.n[2]);
    // decal
    const d = this.decals[this.decalCursor]; this.decalCursor = (this.decalCursor + 1) % this.decalMax;
    d.visible = true;
    d.position.copy(pos).addScaledVector(n, 0.015);
    d.lookAt(pos.clone().add(n));
    d.rotateZ(rand(TAU));
    d.scale.setScalar(rand(0.13, 0.23));
    // debris + sparks + dust
    const cols = def?.debris || [0x9a8c7a, 0x6c6357];
    const horizontal = Math.abs(n.y) < 0.6;
    this.spawnDebris(pos, type === 14 || type === 15 || type === 24 ? 4 : 3, cols, { speed: 2.6, up: 1.2, sizeMin: 0.035, sizeMax: 0.085, lifeMin: 0.45, lifeMax: 0.95, dir: n, spread: 0.55 });
    this.spawnSparks(pos, 2, { color: 0xffcf85, speed: 4.5, life: 0.22, size: 0.04, dir: n });
    if (Math.random() < 0.42) this.spawnSmoke(pos, { life: rand(0.5, 0.9), size0: 0.18, size1: rand(0.5, 0.9), opacity: rand(0.16, 0.28), rise: 0.25, color: 0xa89880, spread: 0.15 });
  }
  enemyHit(point, dir, zone) {
    const cols = zone === 'head' ? [0xd7b487, 0x3e4a36, 0xffd27a] : [0x6b744c, 0x3c4632, 0xc4533a];
    this.spawnDebris(point, zone === 'head' ? 5 : 3, cols, { speed: 3.2, up: 1.3, sizeMin: 0.04, sizeMax: 0.09, lifeMin: 0.4, lifeMax: 0.85, dir: dir ? new THREE.Vector3(-dir.x, 0.3, -dir.z) : null, spread: 0.5 });
    this.spawnSparks(point, 2, { color: 0xffb36b, speed: 3.2, life: 0.2, size: 0.04 });
  }
  explosion(pos, radius = 5, opts = {}) {
    const p = new THREE.Vector3(pos.x, pos.y, pos.z);
    // Flash
    const f = this.flashes.find((x) => !x.alive) || this.flashes[0];
    f.alive = true; f.life = f.maxLife = 0.24; f.s0 = radius * 0.42; f.s1 = radius * 1.75;
    f.sprite.position.copy(p); f.sprite.visible = true; f.sprite.scale.setScalar(f.s0); f.sprite.material.opacity = 1;
    // Shockwave ring
    const r = this.rings.find((x) => !x.alive) || this.rings[0];
    r.alive = true; r.life = r.maxLife = 0.38; r.r0 = radius * 0.2; r.r1 = radius * 1.35;
    r.mesh.position.set(p.x, Math.max(this.world.floorAt(p.x, p.z) + 0.06, p.y - 0.6), p.z);
    r.mesh.visible = true; r.mesh.scale.setScalar(r.r0); r.mesh.material.opacity = 0.75;
    // Light
    this.flashLight(p, 95, 0xffa24a, 0.3, 20);
    // Sparks & debris
    this.spawnSparks(p, 34, { color: 0xffb04a, speed: radius * 3.2, life: 0.65, size: 0.075, gravity: 9 });
    this.spawnSparks(p, 14, { color: 0xfff0c0, speed: radius * 2.0, life: 0.38, size: 0.05, gravity: 5 });
    const palette = opts.palette || [0x6e6256, 0x8b7c68, 0x3c3833, 0x9c7a50, 0x5b5148, 0x2d2b29];
    this.spawnDebris(p, 30, palette, { speed: radius * 1.9, up: radius * 1.1, sizeMin: 0.07, sizeMax: 0.2, lifeMin: 0.9, lifeMax: 2.1 });
    // Smoke columns
    for (let i = 0; i < 8; i++) {
      this.spawnSmoke(new THREE.Vector3(p.x + rand(-radius * 0.35, radius * 0.35), p.y + rand(0, 0.8), p.z + rand(-radius * 0.35, radius * 0.35)), {
        life: rand(1.6, 3.0), size0: radius * 0.35, size1: rand(radius * 0.9, radius * 1.5), opacity: rand(0.4, 0.64), rise: rand(0.8, 1.9), spread: 0.7, color: i < 3 ? 0x3a3530 : 0x6a5f53,
      });
    }
    // Ground dust ring
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * TAU;
      this.spawnSmoke(new THREE.Vector3(p.x + Math.cos(a) * radius * 0.4, Math.max(this.world.floorAt(p.x, p.z) + 0.3, p.y - 0.4), p.z + Math.sin(a) * radius * 0.4), {
        life: rand(0.9, 1.5), size0: radius * 0.25, size1: radius * 0.8, opacity: 0.34, rise: 0.15, spread: 0.3, color: 0xac9a7e,
      });
    }
    // Scorch mark on the ground (uses a full-size plane oriented flat)
    if (opts.scorch !== false) {
      const gy = this.world.floorAt(p.x, p.z);
      if (Math.abs(gy - p.y) < radius + 1.5) {
        const s = this.scorchPool[this.scorchCursor]; this.scorchCursor = (this.scorchCursor + 1) % this.scorchPool.length;
        s.visible = true; s.position.set(p.x, gy + 0.025, p.z); s.rotation.set(-Math.PI / 2, 0, rand(TAU)); s.scale.setScalar(radius * rand(1.15, 1.55)); s.material.opacity = 0.82;
      }
    }
  }
  flashLight(pos, intensity, color = 0xffb055, decay = 0.08, distance = 26) {
    this.light.position.copy(pos); this.light.color.set(color); this.light.distance = distance;
    this.lightPeak = intensity; this.light.intensity = intensity; this.lightLife = this.lightMax = decay;
  }

  /* ------------------------------- update ------------------------------- */
  update(dt) {
    this.time += dt;
    // Debris
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3();
    for (let i = 0; i < this.debrisMax; i++) {
      const p = this.debris[i]; if (!p.alive) continue;
      p.life -= dt;
      if (p.life <= 0) { p.alive = false; this.debrisMesh.setMatrixAt(i, new THREE.Matrix4().makeScale(0, 0, 0)); continue; }
      p.vel.y -= 16 * dt;
      p.pos.addScaledVector(p.vel, dt);
      if (p.pos.y < p.floor) {
        p.pos.y = p.floor;
        if (Math.abs(p.vel.y) > 0.8) { p.vel.y = -p.vel.y * 0.36; p.vel.x *= 0.62; p.vel.z *= 0.62; p.rv.multiplyScalar(0.6); }
        else { p.vel.set(0, 0, 0); p.rv.set(0, 0, 0); }
      }
      p.rot.x += p.rv.x * dt; p.rot.y += p.rv.y * dt; p.rot.z += p.rv.z * dt;
      const s = p.size * clamp(p.life / 0.25, 0, 1);
      q.setFromEuler(p.rot); sc.set(s, s, s);
      m4.compose(p.pos, q, sc); this.debrisMesh.setMatrixAt(i, m4);
    }
    this.debrisMesh.instanceMatrix.needsUpdate = true;
    if (this.debrisMesh.instanceColor) this.debrisMesh.instanceColor.needsUpdate = true;

    // Sparks
    for (let i = 0; i < this.sparkMax; i++) {
      const p = this.sparks[i]; if (!p.alive) continue;
      p.life -= dt;
      if (p.life <= 0) { p.alive = false; this.sparkMesh.setMatrixAt(i, new THREE.Matrix4().makeScale(0, 0, 0)); continue; }
      p.vel.y -= p.gravity * dt;
      p.vel.multiplyScalar(1 - 0.9 * dt);
      p.pos.addScaledVector(p.vel, dt);
      const f = p.life / p.maxLife, s = p.size * (0.4 + f * 0.9);
      // Stretch along velocity for a streak-like spark
      const speed = p.vel.length();
      if (speed > 0.01) {
        const dir = sc.copy(p.vel).multiplyScalar(1 / speed);
        q.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
        sc.set(s, s * clamp(speed * 0.035 * p.stretch, 1, 5), s);
      } else { q.identity(); sc.set(s, s, s); }
      m4.compose(p.pos, q, sc); this.sparkMesh.setMatrixAt(i, m4);
    }
    this.sparkMesh.instanceMatrix.needsUpdate = true;
    if (this.sparkMesh.instanceColor) this.sparkMesh.instanceColor.needsUpdate = true;

    // Smoke
    for (const p of this.smokes) {
      if (!p.alive) continue;
      p.life -= dt;
      if (p.life <= 0) { p.alive = false; p.sprite.visible = false; continue; }
      const f = 1 - p.life / p.maxLife;
      p.vel.x *= 1 - 0.5 * dt; p.vel.z *= 1 - 0.5 * dt;
      p.sprite.position.addScaledVector(p.vel, dt);
      p.rot += p.spin * dt;
      const size = lerp(p.size0, p.size1, Math.pow(f, 0.55));
      p.sprite.scale.setScalar(size);
      p.sprite.material.rotation = p.rot;
      p.sprite.material.opacity = p.op0 * Math.pow(1 - f, 1.35) * clamp(f * 9, 0, 1);
    }
    // Tracers
    for (const t of this.tracers) {
      if (!t.alive) continue;
      t.t += dt / t.dur;
      if (t.t >= 1.15) { t.alive = false; t.mesh.visible = false; continue; }
      const head = clamp(t.t, 0, 1), tail = clamp(t.t - t.trail, 0, 1);
      if (tail >= 1) { t.alive = false; t.mesh.visible = false; continue; }
      const a = new THREE.Vector3().lerpVectors(t.from, t.to, tail);
      const b = new THREE.Vector3().lerpVectors(t.from, t.to, head);
      const len = a.distanceTo(b);
      t.mesh.position.copy(a).add(b).multiplyScalar(0.5);
      t.mesh.lookAt(b);
      t.mesh.scale.set(t.width, t.width, Math.max(0.03, len));
      t.mesh.material.opacity = clamp((1.15 - t.t) * 3, 0, 1);
    }
    // Flashes
    for (const f of this.flashes) {
      if (!f.alive) continue;
      f.life -= dt;
      if (f.life <= 0) { f.alive = false; f.sprite.visible = false; continue; }
      const k = 1 - f.life / f.maxLife;
      f.sprite.scale.setScalar(lerp(f.s0, f.s1, Math.pow(k, 0.45)));
      f.sprite.material.opacity = Math.pow(1 - k, 2.1);
    }
    // Rings
    for (const r of this.rings) {
      if (!r.alive) continue;
      r.life -= dt;
      if (r.life <= 0) { r.alive = false; r.mesh.visible = false; continue; }
      const k = 1 - r.life / r.maxLife;
      r.mesh.scale.setScalar(lerp(r.r0, r.r1, Math.pow(k, 0.5)));
      r.mesh.material.opacity = 0.75 * Math.pow(1 - k, 1.5);
    }
    // Scorch fade
    for (const s of this.scorchPool) {
      if (!s.visible) continue;
      s.material.opacity -= dt * 0.012;
      if (s.material.opacity <= 0.02) s.visible = false;
    }
    // Dynamic light decay
    if (this.lightLife > 0) {
      this.lightLife -= dt;
      const k = Math.max(0, this.lightLife / this.lightMax);
      this.light.intensity = this.lightPeak * k * k;
      if (this.lightLife <= 0) this.light.intensity = 0;
    }
  }
}

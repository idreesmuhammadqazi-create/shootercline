/* ===== VOXEL STRIKE — enemy AI: patrol, alert, cover, strafe, peek, fire ===== */
"use strict";
const AI = {
  list: [], diff: null, diffKey: "regular",
  DIFFS: {
    recruit: { hp: 60, react: 0.95, spread: 4.4, dmg: 7, speed: 3.1, burst: 3, burstGap: 1.1,
      name: "RECRUIT", desc: "Slower reactions · lighter fire" },
    regular: { hp: 80, react: 0.55, spread: 2.7, dmg: 11, speed: 3.6, burst: 4, burstGap: 0.8,
      name: "REGULAR", desc: "Balanced opposition" },
    veteran: { hp: 105, react: 0.34, spread: 1.7, dmg: 15, speed: 4.1, burst: 5, burstGap: 0.6,
      name: "VETERAN", desc: "Fast reactions · deadly accuracy" },
  },

  reset(diffKey) {
    AI.list = [];
    AI.diffKey = diffKey;
    AI.diff = AI.DIFFS[diffKey] || AI.DIFFS.regular;
  },

  spawnOne(hpMul) {
    const P = GM.player;
    const opts = VX.enemySpawns.filter(s => U.dist2(s.x, s.z, P.pos[0], P.pos[2]) > 20 * 20);
    const s = opts.length ? U.choice(opts) : U.choice(VX.enemySpawns);
    const e = {
      pos: [s.x, VX.groundHeight(s.x, s.z), s.z], yaw: U.rand(0, Math.PI * 2),
      hp: Math.round(AI.diff.hp * (hpMul || 1)), alive: true,
      state: "patrol", alert: 0, lastKnown: null, lastSeenT: -99,
      wp: U.randi(0, VX.waypoints.length - 1), speed: AI.diff.speed * U.rand(0.9, 1.1),
      fireT: 0, burstLeft: 0, burstPauseT: U.rand(0.2, 0.8), reactT: 0,
      strafeDir: 1, strafeT: 0, crouch: false, crouchT: 0, coverPos: null, peeking: false,
      legPhase: U.rand(0, 6), moving: false, spawnProt: 0.9, hitFlash: 0,
      huntRadioT: U.rand(3, 6), repathT: 0, moveDir: [0, 0], scanT: U.rand(1, 3),
      id: Math.random().toString(36).slice(2, 7),
    };
    AI.list.push(e);
    return e;
  },

  aliveCount() { let n = 0; for (const e of AI.list) if (e.alive) n++; return n; },

  eyeY(e) { return e.pos[1] + (e.crouch ? 0.95 : 1.55); },

  canSee(e) {
    const P = GM.player;
    if (P.dead) return false;
    const dx = P.pos[0] - e.pos[0], dz = P.pos[2] - e.pos[2];
    const d = Math.sqrt(dx * dx + dz * dz);
    if (d > 58) return false;
    // FOV check (skip if very close or already alert)
    if (d > 5 && e.alert < 0.4) {
      const fx = -Math.sin(e.yaw), fz = -Math.cos(e.yaw);
      if ((fx * dx + fz * dz) / Math.max(d, 0.01) < 0.1) return false;
    }
    return VX.losClear(e.pos[0], AI.eyeY(e), e.pos[2], P.pos[0], P.eyeY(), P.pos[2]);
  },

  onDamage(e, fromPos) {
    if (!e.alive) return;
    e.alert = 1; e.state = "combat"; e.hitFlash = 0.09;
    e.lastKnown = [fromPos[0], fromPos[1], fromPos[2]];
    e.lastSeenT = GM.time;
    if (e.reactT <= 0) e.reactT = AI.diff.react * 0.6; // getting shot wakes them fast
  },

  // ray vs enemy hitboxes -> nearest { e, part, t }
  rayHit(ox, oy, oz, dx, dy, dz, maxD) {
    let best = null;
    for (const e of AI.list) {
      if (!e.alive) continue;
      const hy = e.crouch ? 0.78 : 1.0;
      // body AABB
      let t = AI._slab(ox, oy, oz, dx, dy, dz,
        e.pos[0] - 0.32, e.pos[1], e.pos[2] - 0.32,
        e.pos[0] + 0.32, e.pos[1] + (e.crouch ? 1.15 : 1.5), e.pos[2] + 0.32, maxD);
      if (t !== null && (!best || t < best.t)) best = { e, part: "body", t };
      // head AABB
      const hh = e.crouch ? 1.32 : 1.72;
      t = AI._slab(ox, oy, oz, dx, dy, dz,
        e.pos[0] - 0.20, e.pos[1] + hh - 0.20, e.pos[2] - 0.20,
        e.pos[0] + 0.20, e.pos[1] + hh + 0.20, e.pos[2] + 0.20, maxD);
      if (t !== null && (!best || t < best.t)) best = { e, part: "head", t };
    }
    return best;
  },
  _slab(ox, oy, oz, dx, dy, dz, x0, y0, z0, x1, y1, z1, maxD) {
    let tmin = 0, tmax = maxD;
    const axes = [[ox, dx, x0, x1], [oy, dy, y0, y1], [oz, dz, z0, z1]];
    for (const [o, d, lo, hi] of axes) {
      if (Math.abs(d) < 1e-8) { if (o < lo || o > hi) return null; continue; }
      let t1 = (lo - o) / d, t2 = (hi - o) / d;
      if (t1 > t2) { const tmp = t1; t1 = t2; t2 = tmp; }
      tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2);
      if (tmin > tmax) return null;
    }
    return tmin;
  },

  /* ---------- per-frame update ---------- */
  update(dt) {
    const P = GM.player;
    for (let i = AI.list.length - 1; i >= 0; i--) {
      const e = AI.list[i];
      if (!e.alive) { AI.list.splice(i, 1); continue; }
      e.spawnProt = Math.max(0, e.spawnProt - dt);
      e.hitFlash = Math.max(0, e.hitFlash - dt);
      const dx = P.pos[0] - e.pos[0], dz = P.pos[2] - e.pos[2];
      const dist = Math.sqrt(dx * dx + dz * dz);
      const seen = AI.canSee(e);
      if (seen) {
        e.alert = Math.min(1, e.alert + dt / AI.diff.react);
        if (e.alert >= 1) {
          if (e.state !== "combat") e.reactT = AI.diff.react * U.rand(0.8, 1.3);
          e.state = "combat"; e.lastKnown = [P.pos[0], P.pos[1], P.pos[2]]; e.lastSeenT = GM.time;
        }
      } else e.alert = Math.max(0, e.alert - dt * 0.35);

      e.moving = false;
      if (e.state === "patrol") AI._patrol(e, dt);
      else if (e.state === "combat") AI._combat(e, dt, seen, dist);
      else if (e.state === "hunt") AI._hunt(e, dt);

      // vertical: follow terrain
      const gy = VX.groundHeight(e.pos[0], e.pos[2]);
      e.pos[1] = U.damp(e.pos[1], gy, 14, dt);
      if (e.moving) e.legPhase += dt * e.speed * 2.4;
    }
  },

  _patrol(e, dt) {
    const w = VX.waypoints[e.wp];
    const dx = w.x - e.pos[0], dz = w.z - e.pos[2];
    const d = Math.sqrt(dx * dx + dz * dz);
    if (d < 1.6) { e.wp = U.randi(0, VX.waypoints.length - 1); return; }
    AI._steer(e, dx / d, dz / d, e.speed * 0.55, dt);
    // idle scan
    e.scanT -= dt;
    if (e.scanT < 0) { e.scanT = U.rand(1.5, 3.5); e.yaw += U.rand(-0.8, 0.8); }
  },

  _hunt(e, dt) {
    if (!e.lastKnown) { e.state = "patrol"; return; }
    // periodic radio update keeps pressure on the player
    e.huntRadioT -= dt;
    if (e.huntRadioT < 0) { e.huntRadioT = 6; e.lastKnown = [GM.player.pos[0], GM.player.pos[1], GM.player.pos[2]]; }
    const dx = e.lastKnown[0] - e.pos[0], dz = e.lastKnown[2] - e.pos[2];
    const d = Math.sqrt(dx * dx + dz * dz);
    if (d < 2.2) {
      e.scanT -= dt;
      if (e.scanT < 0) { e.state = "patrol"; e.alert = 0.3; }
      return;
    }
    AI._steer(e, dx / d, dz / d, e.speed * 0.85, dt);
  },

  _combat(e, dt, seen, dist) {
    const P = GM.player;
    if (seen) {
      e.reactT -= dt;
      AI._fireControl(e, dt, dist);
      // movement behavior
      e.strafeT -= dt;
      if (e.coverPos) { AI._coverBehavior(e, dt); return; }
      if (e.strafeT < 0) {
        e.strafeT = U.rand(0.9, 2.0);
        e.strafeDir = Math.random() < 0.5 ? -1 : 1;
        // sometimes go for cover
        if (Math.random() < 0.30) AI._findCover(e);
      }
      const dx = P.pos[0] - e.pos[0], dz = P.pos[2] - e.pos[2];
      const d = Math.max(dist, 0.01), fx = dx / d, fz = dz / d;
      let mx = 0, mz = 0;
      if (d > 20) { mx = fx; mz = fz; }                       // advance
      else if (d < 6) { mx = -fx * 0.8 - fz * e.strafeDir * 0.6; mz = -fz * 0.8 + fx * e.strafeDir * 0.6; }
      else { mx = -fz * e.strafeDir; mz = fx * e.strafeDir; }  // strafe
      const ml = Math.max(0.01, U.len3(mx, 0, mz));
      AI._steer(e, mx / ml, mz / ml, e.speed * (d > 20 ? 1 : 0.7), dt);
      // face player
      e.yaw = U.angLerp(e.yaw, Math.atan2(-dx, -dz), Math.min(1, dt * 10));
    } else {
      // lost sight: push to last known
      if (GM.time - e.lastSeenT > 3.5) { e.state = "hunt"; e.coverPos = null; return; }
      const dx = e.lastKnown[0] - e.pos[0], dz = e.lastKnown[2] - e.pos[2];
      const d = Math.sqrt(dx * dx + dz * dz);
      if (d > 2) AI._steer(e, dx / d, dz / d, e.speed * 0.9, dt);
    }
  },

  _findCover(e) {
    const P = GM.player;
    for (let i = 0; i < 10; i++) {
      const a = U.rand(0, Math.PI * 2), r = U.rand(3, 9);
      const cx = e.pos[0] + Math.cos(a) * r, cz = e.pos[2] + Math.sin(a) * r;
      if (cx < 3 || cz < 3 || cx > VX.X - 3 || cz > VX.Z - 3) continue;
      // cover = standing eye blocked from player eye
      if (!VX.losClear(cx, VX.groundHeight(cx, cz) + 1.5, cz, P.pos[0], P.eyeY(), P.pos[2])) {
        e.coverPos = [cx, cz]; e.crouch = false; e.peeking = false; e.crouchT = U.rand(1.0, 2.0);
        return;
      }
    }
  },

  _coverBehavior(e, dt) {
    const P = GM.player;
    const dx = e.coverPos[0] - e.pos[0], dz = e.coverPos[1] - e.pos[2];
    const d = Math.sqrt(dx * dx + dz * dz);
    if (d > 0.7) { AI._steer(e, dx / d, dz / d, e.speed, dt); return; }
    // at cover: crouch, then peek
    e.crouchT -= dt;
    if (e.crouchT < 0) {
      if (e.crouch) { e.crouch = false; e.peeking = true; e.crouchT = U.rand(0.9, 1.6); }
      else { e.crouch = true; e.peeking = false; e.crouchT = U.rand(0.8, 1.8); }
    }
    if (e.peeking) {
      // sidestep until we can see the player, then fire
      const px = P.pos[0] - e.pos[0], pz = P.pos[2] - e.pos[2];
      const pd = Math.max(0.01, Math.sqrt(px * px + pz * pz));
      const sxv = -pz / pd * e.strafeDir, szv = px / pd * e.strafeDir;
      if (!VX.losClear(e.pos[0], AI.eyeY(e), e.pos[2], P.pos[0], P.eyeY(), P.pos[2]))
        AI._steer(e, sxv, szv, e.speed * 0.5, dt);
      e.yaw = U.angLerp(e.yaw, Math.atan2(-px, -pz), Math.min(1, dt * 10));
    }
    // give up cover if player very close
    if (U.dist2(P.pos[0], P.pos[2], e.pos[0], e.pos[2]) < 25) { e.coverPos = null; e.crouch = false; }
  },

  /* ---------- steering with obstacle avoidance ---------- */
  _steer(e, dx, dz, speed, dt) {
    const angs = [0, 0.6, -0.6, 1.2, -1.2, 1.9, -1.9];
    const base = Math.atan2(dx, dz); // note: atan2(x,z) so 0 = +z
    for (const a of angs) {
      const ang = base + a;
      const mx = Math.sin(ang), mz = Math.cos(ang);
      const px = e.pos[0] + mx * 1.1, pz = e.pos[2] + mz * 1.1;
      const gh = VX.groundHeight(px, pz);
      if (gh - e.pos[1] > 1.15) continue; // too tall to step
      if (VX.solid(Math.floor(px), Math.floor(e.pos[1] + 1.3), Math.floor(pz))) continue;
      if (VX.solid(Math.floor(px), Math.floor(e.pos[1] + 0.35), Math.floor(pz)) && gh - e.pos[1] > 1.15) continue;
      e.pos[0] += mx * speed * dt;
      e.pos[2] += mz * speed * dt;
      e.pos[0] = U.clamp(e.pos[0], 1.5, VX.X - 1.5);
      e.pos[2] = U.clamp(e.pos[2], 1.5, VX.Z - 1.5);
      e.moving = true;
      if (e.state !== "combat") e.yaw = U.angLerp(e.yaw, Math.atan2(-mx, -mz), Math.min(1, dt * 8));
      return;
    }
  },

  /* ---------- firing ---------- */
  _fireControl(e, dt, dist) {
    if (e.spawnProt > 0 || e.reactT > 0) return;
    if (e.crouch && e.coverPos && !e.peeking) return; // ducked behind cover
    if (e.burstPauseT > 0) { e.burstPauseT -= dt; return; }
    if (e.burstLeft <= 0) {
      e.burstLeft = AI.diff.burst;
      e.burstPauseT = AI.diff.burstGap * U.rand(0.8, 1.5);
      return;
    }
    e.fireT -= dt;
    if (e.fireT <= 0) { e.fireT = 0.135; e.burstLeft--; AI._shoot(e, dist); }
  },

  _shoot(e, dist) {
    const P = GM.player;
    const eye = [e.pos[0], AI.eyeY(e), e.pos[2]];
    const aimY = P.pos[1] + P.eyeH * 0.72;
    let dx = P.pos[0] - eye[0], dy = aimY - eye[1], dz = P.pos[2] - eye[2];
    const dl = Math.max(0.01, U.len3(dx, dy, dz));
    dx /= dl; dy /= dl; dz /= dl;
    // spread cone (radians), scaled by difficulty, distance, player motion
    let sp = AI.diff.spread * Math.PI / 180;
    sp *= 1 + dist / 45;
    sp *= 1 + Math.min(P.speed2d / 7, 0.8);
    if (e.moving) sp *= 1.35;
    const g1 = (U.rand(-1, 1) + U.rand(-1, 1) + U.rand(-1, 1)) / 1.5;
    const g2 = (U.rand(-1, 1) + U.rand(-1, 1) + U.rand(-1, 1)) / 1.5;
    // orthonormal basis around dir
    let ux = -dz, uy = 0, uz = dx;
    const ul = Math.max(0.01, U.len3(ux, uy, uz)); ux /= ul; uz /= ul;
    const vx = dy * uz - dz * uy, vy = dz * ux - dx * uz, vz = dx * uy - dy * ux;
    dx += (ux * g1 + vx * g2) * sp; dy += (uy * g1 + vy * g2) * sp; dz += (uz * g1 + vz * g2) * sp;
    const n2 = Math.max(0.01, U.len3(dx, dy, dz)); dx /= n2; dy /= n2; dz /= n2;

    const wall = VX.raycast(eye[0], eye[1], eye[2], dx, dy, dz, 70);
    const wallT = wall ? wall.t : 70;
    const tP = AI._slab(eye[0], eye[1], eye[2], dx, dy, dz,
      P.pos[0] - 0.32, P.pos[1], P.pos[2] - 0.32,
      P.pos[0] + 0.32, P.pos[1] + P.eyeH + 0.15, P.pos[2] + 0.32, wallT);
    let hx = eye[0] + dx * wallT, hy = eye[1] + dy * wallT, hz = eye[2] + dz * wallT;
    if (tP !== null && tP < wallT) {
      hx = eye[0] + dx * tP; hy = eye[1] + dy * tP; hz = eye[2] + dz * tP;
      const fall = U.clamp(1 - dist / 90, 0.35, 1);
      GM.damagePlayer(AI.diff.dmg * fall * U.rand(0.85, 1.15), e.pos);
    } else {
      if (wall) RN.debris(wall.px, wall.py, wall.pz, VX.T[wall.type].c, 3, 3, 0.7);
      // near-miss crack: closest approach of the bullet line to the player's head
      const hx2 = P.pos[0] - eye[0], hy2 = (P.pos[1] + P.eyeH) - eye[1], hz2 = P.pos[2] - eye[2];
      const proj = hx2 * dx + hy2 * dy + hz2 * dz;
      if (proj > 0 && proj < wallT) {
        const ca = U.len3(hx2 - dx * proj, hy2 - dy * proj, hz2 - dz * proj);
        if (ca < 2.4) AU.whizz();
      }
    }
    const mx = eye[0] + dx * 0.6 - Math.sin(e.yaw) * 0.3, my = eye[1] - 0.12, mz = eye[2] + dz * 0.6 - Math.cos(e.yaw) * 0.3;
    RN.tracer(mx, my, mz, hx, hy, hz, [1, 0.38, 0.22], 0.035, 0.09);
    RN.flash(mx, my, mz, 0.30, [1, 0.65, 0.25], 0.05);
    AU.shot("enemy", dist);
    // a missed shot still reveals the shooter on the minimap (CoD style)
    e.lastShotT = GM.time;
  },
};

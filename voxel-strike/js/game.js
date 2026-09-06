/* ===== VOXEL STRIKE — game: state machine, player, combat, HUD, flow ===== */
"use strict";
const GM = {
  state: "menu", // menu | how | loadout | countdown | play | pause | death | end
  time: 0, matchTime: 0, dt: 0,
  keys: {}, mouse: { l: false, r: false }, locked: false,
  sens: 1.0, quality: 1,

  player: null, wave: 0, waveState: "idle", toSpawn: 0, spawnT: 0, interT: 0,
  score: 0, kills: 0, headshots: 0, shots: 0, hits: 0, streak: 0, bestStreak: 0,
  lives: 3, diffKey: "regular",
  streaks: [], grenades: [], heli: null, uavT: 0,
  mmDirty: true, mmBase: null, feedItems: [],

  STREAK_DEFS: [
    { id: "uav", need: 3, key: "3", name: "UAV", ico: "RDR" },
    { id: "air", need: 5, key: "4", name: "AIRSTRIKE", ico: "JET" },
    { id: "heli", need: 7, key: "5", name: "ATTACK HELI", ico: "HLI" },
  ],
  RANKS: [[0,"PVT."],[1500,"PFC."],[3500,"CPL."],[6000,"SGT."],[9000,"SSG."],[13000,"LT."],[18000,"CPT."],[25000,"MAJ."],[33000,"COL."],[42000,"GEN."]],

  $(id) { return document.getElementById(id); },

  /* ==================== INIT ==================== */
  init() {
    GM.buildLoadoutCards();
    GM.bindInput();
    GM.bindMenus();
    GM.showBest();
    // mobile / touch notice
    const isTouch = ("ontouchstart" in window) && !window.matchMedia("(pointer:fine)").matches;
    if (isTouch) GM.show("screen-mobile");
    else GM.show("screen-main");
  },

  show(id) {
    ["screen-main","screen-how","screen-loadout","screen-pause","screen-death","screen-end","screen-mobile"]
      .forEach(s => GM.$(s).classList.toggle("hidden", s !== id));
    if (!id) ["screen-main","screen-how","screen-loadout","screen-pause","screen-death","screen-end","screen-mobile"]
      .forEach(s => GM.$(s).classList.add("hidden"));
  },

  showBest() {
    const b = GM.best();
    GM.$("best-line").textContent = b
      ? `SERVICE RECORD — BEST ${b.score} PTS · WAVE ${b.wave} · ${b.kills} KILLS (${b.diff.toUpperCase()})`
      : "NO SERVICE RECORD ON FILE";
  },
  best() {
    try { return JSON.parse(localStorage.getItem("voxstrike_best")); } catch (e) { return null; }
  },
  saveBest() {
    const b = GM.best();
    if (!b || GM.score > b.score) {
      localStorage.setItem("voxstrike_best", JSON.stringify({
        score: GM.score, wave: GM.wave, kills: GM.kills, diff: GM.diffKey,
      }));
      return true;
    }
    return false;
  },

  buildLoadoutCards() {
    const mk = (parentId, group) => {
      const el = GM.$(parentId);
      el.innerHTML = "";
      for (const id of WP.order) {
        const w = WP.defs[id];
        const card = document.createElement("div");
        card.className = "lo-card";
        card.innerHTML = `<div class="lc-name">${w.name}</div><div class="lc-type">${w.type}</div>
          <div class="lc-stats">DMG ${w.dmg[0]}${w.pellets > 1 ? "×" + w.pellets : ""} · RPM ${w.rpm} · MAG ${w.mag}
          <div class="lc-bar"><i style="width:${U.clamp(w.dmg[0] * (w.pellets > 1 ? 6 : 1.6), 8, 100)}%"></i></div></div>`;
        card.onclick = () => {
          AU.init(); AU.uiClick();
          GM.loadout[group] = id;
          GM.refreshCards();
        };
        card.dataset.wid = id; card.dataset.group = group;
        el.appendChild(card);
      }
    };
    mk("lo-primary", "primary"); mk("lo-secondary", "secondary");
    const dd = GM.$("lo-diff");
    dd.innerHTML = "";
    for (const key of ["recruit", "regular", "veteran"]) {
      const d = AI.DIFFS[key];
      const card = document.createElement("div");
      card.className = "lo-card diff";
      card.innerHTML = `<div class="lc-name">${d.name}</div><p>${d.desc}</p>`;
      card.onclick = () => { AU.init(); AU.uiClick(); GM.loadout.diff = key; GM.refreshCards(); };
      card.dataset.did = key;
      dd.appendChild(card);
    }
    GM.loadout = { primary: "ar", secondary: "sniper", diff: "regular" };
    GM.refreshCards();
  },
  refreshCards() {
    document.querySelectorAll(".lo-card[data-wid]").forEach(c => {
      c.classList.toggle("sel", GM.loadout[c.dataset.group] === c.dataset.wid);
    });
    document.querySelectorAll(".lo-card[data-did]").forEach(c => {
      c.classList.toggle("sel", GM.loadout.diff === c.dataset.did);
    });
  },

  /* ==================== INPUT ==================== */
  bindInput() {
    const cv = RN.canvas;
    document.addEventListener("keydown", (e) => {
      if (e.repeat) return;
      GM.keys[e.code] = true;
      if (GM.state === "play") {
        if (e.code === "KeyR") GM.startReload();
        if (e.code === "KeyG") GM.throwNade();
        if (e.code === "KeyF") GM.melee();
        if (e.code === "Digit1") GM.switchWeapon(0);
        if (e.code === "Digit2") GM.switchWeapon(1);
        if (e.code === "KeyQ") GM.switchWeapon(1 - GM.player.cur);
        if (e.code === "Digit3") GM.activateStreak("uav");
        if (e.code === "Digit4") GM.activateStreak("air");
        if (e.code === "Digit5") GM.activateStreak("heli");
      }
      if (e.code === "Escape" && GM.state === "pause") GM.resume();
    });
    document.addEventListener("keyup", (e) => { GM.keys[e.code] = false; });
    document.addEventListener("mousedown", (e) => {
      if (GM.state !== "play" || !GM.locked) return;
      if (e.button === 0) GM.mouse.l = true;
      if (e.button === 2) GM.mouse.r = true;
    });
    document.addEventListener("mouseup", (e) => {
      if (e.button === 0) GM.mouse.l = false;
      if (e.button === 2) GM.mouse.r = false;
    });
    document.addEventListener("contextmenu", (e) => e.preventDefault());
    document.addEventListener("mousemove", (e) => {
      if (GM.state !== "play" || !GM.locked || !GM.player || GM.player.dead) return;
      const P = GM.player;
      const adsSens = P.adsT > 0.5 ? (GM.curW().adsFov / 75) : 1;
      const s = 0.0021 * GM.sens * U.lerp(1, adsSens, P.adsT);
      P.yaw -= e.movementX * s;
      P.pitch -= e.movementY * s;
      P.pitch = U.clamp(P.pitch, -1.45, 1.45);
      P.swayX = U.clamp(P.swayX + e.movementX * 0.0006, -0.05, 0.05);
      P.swayY = U.clamp(P.swayY + e.movementY * 0.0006, -0.05, 0.05);
    });
    document.addEventListener("wheel", (e) => {
      if (GM.state === "play") GM.switchWeapon(1 - GM.player.cur);
    }, { passive: true });
    document.addEventListener("pointerlockchange", () => {
      GM.locked = document.pointerLockElement === cv;
      if (!GM.locked && GM.state === "play") GM.pause();
    });
    window.addEventListener("resize", () => RN.resize());
  },

  lock() {
    const cv = RN.canvas;
    if (document.pointerLockElement !== cv) cv.requestPointerLock();
  },

  /* ==================== MENUS ==================== */
  bindMenus() {
    const click = (id, fn) => { GM.$(id).addEventListener("click", () => { AU.init(); AU.uiClick(); fn(); }); };
    click("btn-deploy", () => { GM.state = "loadout"; GM.show("screen-loadout"); });
    click("btn-how", () => { GM.state = "how"; GM.show("screen-how"); });
    click("btn-how-back", () => { GM.state = "menu"; GM.show("screen-main"); });
    click("btn-load-back", () => { GM.state = "menu"; GM.show("screen-main"); });
    click("btn-start", () => GM.startMatch());
    click("btn-resume", () => GM.resume());
    click("btn-restart", () => { GM.startMatch(); });
    click("btn-quit", () => GM.toMenu());
    click("btn-again", () => { GM.state = "loadout"; GM.show("screen-loadout"); });
    click("btn-menu2", () => GM.toMenu());
    click("btn-mobile-ok", () => { GM.state = "menu"; GM.show("screen-main"); });
    document.querySelectorAll(".mbtn").forEach(b => b.addEventListener("mouseenter", () => AU.uiHover()));
    GM.$("sens").addEventListener("input", (e) => {
      GM.sens = parseFloat(e.target.value);
      GM.$("sens-val").textContent = GM.sens.toFixed(2);
    });
    GM.$("vol").addEventListener("input", (e) => {
      AU.setVolume(parseFloat(e.target.value));
      GM.$("vol-val").textContent = Math.round(e.target.value * 100) + "%";
    });
    GM.$("quality").addEventListener("change", (e) => {
      RN.quality = e.target.checked ? 1 : 0.4;
    });
  },

  toMenu() {
    GM.state = "menu";
    GM.cleanupMatch();
    GM.show("screen-main");
    GM.showBest();
    GM.$("hud").classList.add("hidden");
    if (document.pointerLockElement) document.exitPointerLock();
  },

  /* ==================== MATCH FLOW ==================== */
  mkWeapon(id) {
    const def = WP.defs[id];
    return { def, mag: def.mag, res: def.reserve, reloadT: 0, bloom: 0, nextShot: 0,
      pumpT: 0, switchT: 0, raiseT: 0 };
  },
  curW() { return GM.player.weapons[GM.player.cur].def; },
  curWi() { return GM.player.weapons[GM.player.cur]; },

  startMatch() {
    GM.cleanupMatch();
    VX.genMap();
    RN.syncChunks();
    AI.reset(GM.loadout.diff);
    GM.diffKey = GM.loadout.diff;
    const sp = VX.playerSpawn;
    GM.player = {
      pos: [sp.x, sp.y + 0.1, sp.z], vel: [0, 0, 0], yaw: sp.yaw, pitch: 0,
      eyeH: 1.62, hp: 100, maxHp: 100, dead: false, invuln: 0,
      crouching: false, sprinting: false, onGround: false, speed2d: 0,
      adsT: 0, fov: 75, trauma: 0, lastDmgT: -99, regenT: 0,
      weapons: [GM.mkWeapon(GM.loadout.primary), GM.mkWeapon(GM.loadout.secondary)],
      cur: 0, nades: 2, nadeCd: 0, meleeT: 0, throwT: 0,
      swayX: 0, swayY: 0, bobT: 0, recP: 0, recY: 0, stepT: 0, sprintBlockT: 0,
      eyeY() { return this.pos[1] + this.eyeH; },
    };
    GM.score = 0; GM.kills = 0; GM.headshots = 0; GM.shots = 0; GM.hits = 0;
    GM.streak = 0; GM.bestStreak = 0; GM.lives = 3;
    GM.matchTime = 0; GM.wave = 0; GM.waveState = "idle";
    GM.streaks = GM.STREAK_DEFS.map(d => ({ def: d, ready: false, used: false, active: false, t: 0 }));
    GM.uavT = 0; GM.heli = null; GM.grenades = [];
    GM.feedItems = []; GM.$("killfeed").innerHTML = "";
    GM.mmDirty = true;
    GM.show(null);
    GM.$("hud").classList.remove("hidden");
    GM.state = "countdown";
    GM.cdT = 3.0; GM.cdLast = 4;
    GM.$("countdown").classList.remove("hidden");
    GM.lock();
    AU.windStart();
    GM.updateHUD();
  },

  cleanupMatch() {
    AU.heliStop(); AU.windStop();
    GM.heli = null;
  },

  startWave(n) {
    GM.wave = n; GM.waveState = "active";
    GM.toSpawn = 3 + n * 2;
    GM.spawnT = 0.5;
    GM.announce("WAVE " + n, n >= 8 ? "warn" : "");
    AU.waveStart();
    GM.feed(`WAVE ${n} — HOSTILES INBOUND`, "info");
  },

  updateWaves(dt) {
    if (GM.waveState === "idle") { GM.startWave(1); return; }
    if (GM.waveState === "active") {
      const cap = Math.min(3 + GM.wave, 9);
      if (GM.toSpawn > 0 && AI.aliveCount() < cap) {
        GM.spawnT -= dt;
        if (GM.spawnT <= 0) {
          GM.spawnT = 1.1;
          AI.spawnOne(1 + (GM.wave - 1) * 0.06);
          GM.toSpawn--;
        }
      }
      if (GM.toSpawn === 0 && AI.aliveCount() === 0) {
        if (GM.wave >= 10) { GM.endMatch(true); return; }
        GM.waveState = "inter"; GM.interT = 8;
        GM.addScore(250, "WAVE " + GM.wave + " CLEARED");
        GM.announce("WAVE CLEARED", "good");
        // resupply
        for (const w of GM.player.weapons) { w.res = w.def.reserve; if (w.mag < w.def.mag) { w.mag = w.def.mag; } w.reloadT = 0; }
        GM.player.nades = 2;
        GM.feed("RESUPPLY: AMMO & GRENADES RESTOCKED", "info");
      }
    } else if (GM.waveState === "inter") {
      GM.interT -= dt;
      GM.tip("NEXT WAVE IN " + Math.ceil(GM.interT));
      if (GM.interT <= 0) { GM.tip(""); GM.startWave(GM.wave + 1); }
    }
  },

  damagePlayer(dmg, fromPos) {
    const P = GM.player;
    if (!P || P.dead || P.invuln > 0 || GM.state !== "play") return;
    P.hp -= dmg;
    P.lastDmgT = GM.time; P.regenT = 0;
    P.trauma = Math.min(1, P.trauma + 0.3);
    AU.hurt();
    // directional indicator
    if (fromPos) {
      const dx = fromPos[0] - P.pos[0], dz = fromPos[2] - P.pos[2];
      const ang = Math.atan2(dx, -dz) - P.yaw; // relative to view
      const arc = GM.$("dmgdir").firstElementChild;
      arc.style.transform = `rotate(${ang}rad)`;
      arc.style.opacity = 0.9;
      arc.style.transition = "none";
      setTimeout(() => { arc.style.transition = "opacity .8s"; arc.style.opacity = 0; }, 30);
    }
    if (P.hp <= 0) { P.hp = 0; GM.die(); }
  },

  die() {
    const P = GM.player;
    P.dead = true; GM.lives--;
    GM.streak = 0;
    GM.streaks.forEach(s => { s.ready = false; s.used = false; });
    AU.deathSting(); AU.heliStop();
    GM.heli = null;
    GM.feed("YOU WERE KILLED", "death");
    GM.state = "death";
    GM.deathT = 3.2;
    if (document.pointerLockElement) document.exitPointerLock();
    GM.$("death-lives").textContent = GM.lives > 0 ? `REINFORCEMENTS REMAINING: ${GM.lives}` : "NO REINFORCEMENTS LEFT";
    GM.show("screen-death");
  },

  respawn() {
    const P = GM.player, sp = VX.playerSpawn;
    P.pos = [sp.x, VX.groundHeight(sp.x, sp.z) + 0.1, sp.z];
    P.vel = [0, 0, 0]; P.hp = P.maxHp; P.dead = false; P.invuln = 2.5;
    P.yaw = sp.yaw; P.pitch = 0; P.trauma = 0;
    P.weapons = [GM.mkWeapon(GM.loadout.primary), GM.mkWeapon(GM.loadout.secondary)];
    P.cur = 0; P.nades = 2;
    GM.show(null);
    GM.state = "play";
    GM.lock();
    GM.announce("REDEPLOYED", "good");
  },

  endMatch(victory) {
    GM.state = "end";
    if (document.pointerLockElement) document.exitPointerLock();
    AU.heliStop();
    if (victory) AU.victorySting(); else AU.deathSting();
    const isBest = GM.saveBest();
    GM.$("end-title").textContent = victory ? "MISSION COMPLETE" : "OPERATION FAILED";
    GM.$("end-title").className = victory ? "victory" : "defeat";
    GM.$("end-sub").textContent = victory
      ? `ALL 10 WAVES REPELLED — ${AI.DIFFS[GM.diffKey].name} DIFFICULTY`
      : `FELL ON WAVE ${GM.wave} — ${AI.DIFFS[GM.diffKey].name} DIFFICULTY`;
    const acc = GM.shots ? Math.round(GM.hits / GM.shots * 100) : 0;
    const rows = [
      ["FINAL SCORE", GM.score, true], ["BEST STREAK", GM.bestStreak],
      ["ELIMINATIONS", GM.kills], ["HEADSHOTS", GM.headshots],
      ["ACCURACY", acc + "%"], ["WAVES CLEARED", victory ? 10 : Math.max(0, GM.wave - 1)],
      ["TIME SURVIVED", U.fmtTime(GM.matchTime)], ["NEW RECORD", isBest ? "YES ★" : "—"],
    ];
    GM.$("end-stats").innerHTML = rows.map(([k, v, hl]) =>
      `<div class="es-row${hl ? " hl" : ""}"><span>${k}</span><b>${v}</b></div>`).join("");
    GM.show("screen-end");
    GM.$("hud").classList.add("hidden");
  },

  pause() {
    if (GM.state !== "play") return;
    GM.state = "pause";
    GM.show("screen-pause");
    if (document.pointerLockElement) document.exitPointerLock();
  },
  resume() {
    GM.show(null);
    GM.state = "play";
    GM.lock();
  },

  /* ==================== PLAYER PHYSICS ==================== */
  updatePlayer(dt) {
    const P = GM.player;
    if (P.dead) return;
    P.invuln = Math.max(0, P.invuln - dt);
    const w = GM.curWi(), def = w.def;

    // crouch
    const wantCrouch = !!(GM.keys["KeyC"] || GM.keys["ControlLeft"] || GM.keys["ControlRight"]);
    if (wantCrouch !== P.crouching) {
      if (wantCrouch) P.crouching = true;
      else { // check headroom
        if (!VX.solid(Math.floor(P.pos[0]), Math.floor(P.pos[1] + 1.7), Math.floor(P.pos[2]))) P.crouching = false;
      }
    }
    P.eyeH = U.damp(P.eyeH, P.crouching ? 1.15 : 1.62, 14, dt);

    // ADS
    const wantAds = GM.mouse.r && !P.sprinting && w.reloadT <= 0 && w.switchT <= 0;
    P.adsT = U.clamp(P.adsT + (wantAds ? dt / def.adsTime : -dt / def.adsTime), 0, 1);

    // movement input
    let ix = 0, iz = 0;
    if (GM.keys["KeyW"]) iz -= 1; if (GM.keys["KeyS"]) iz += 1;
    if (GM.keys["KeyA"]) ix -= 1; if (GM.keys["KeyD"]) ix += 1;
    const il = Math.hypot(ix, iz) || 1; ix /= il; iz /= il;
    const fx = -Math.sin(P.yaw), fz = -Math.cos(P.yaw);
    const rx = Math.cos(P.yaw), rz = -Math.sin(P.yaw);
    const wx = fx * -iz + rx * ix, wz = fz * -iz + rz * ix;

    P.sprintBlockT = Math.max(0, (P.sprintBlockT || 0) - dt);
    P.sprinting = !!GM.keys["ShiftLeft"] && iz < 0 && !P.crouching && P.adsT < 0.3 && P.onGround && P.sprintBlockT <= 0;
    let maxSp = P.crouching ? 2.3 : P.sprinting ? 6.6 : 4.4;
    if (P.adsT > 0.5) maxSp *= 0.55;

    const accel = P.onGround ? 46 : 10;
    P.vel[0] += wx * accel * dt * (maxSp / 4.4);
    P.vel[2] += wz * accel * dt * (maxSp / 4.4);
    // friction
    if (P.onGround) {
      const f = Math.max(0, 1 - 9.5 * dt);
      if (!ix && !iz) { P.vel[0] *= f; P.vel[2] *= f; }
    }
    // clamp horizontal speed
    P.speed2d = Math.hypot(P.vel[0], P.vel[2]);
    if (P.speed2d > maxSp) { const k = maxSp / P.speed2d; P.vel[0] *= k; P.vel[2] *= k; }

    // jump
    if (GM.keys["Space"] && P.onGround) {
      P.vel[1] = 7.4; P.onGround = false; AU.jump();
    }
    P.vel[1] -= 21 * dt;

    // integrate + collide (axis separated)
    const half = 0.32, height = P.crouching ? 1.3 : 1.8;
    const wasAir = !P.onGround;
    P.onGround = false;
    // Y
    P.pos[1] += P.vel[1] * dt;
    GM.collideAxis(P, 1, half, height);
    // X / Z
    P.pos[0] += P.vel[0] * dt; GM.collideAxis(P, 0, half, height);
    P.pos[2] += P.vel[2] * dt; GM.collideAxis(P, 2, half, height);
    if (P.pos[1] < 0.5) { P.pos[1] = 0.5; P.vel[1] = 0; P.onGround = true; }
    if (wasAir && P.onGround) { AU.land(); P.trauma = Math.min(1, P.trauma + 0.08); }

    // footsteps
    if (P.onGround && P.speed2d > 1.2) {
      P.stepT -= dt * P.speed2d;
      if (P.stepT <= 0) { P.stepT = 2.4; AU.footstep(P.sprinting); }
      P.bobT += dt * P.speed2d * 1.6;
    }

    // health regen
    if (GM.time - P.lastDmgT > 4.5 && P.hp < P.maxHp) {
      P.hp = Math.min(P.maxHp, P.hp + 38 * dt);
    }

    // FOV: base + sprint kick + ads
    const targetFov = U.lerp(P.sprinting ? 84 : 75, def.adsFov, P.adsT);
    P.fov = U.damp(P.fov, targetFov, 12, dt);

    // recoil recovery + sway decay + trauma decay
    P.recP = U.damp(P.recP, 0, 9, dt); P.recY = U.damp(P.recY, 0, 9, dt);
    P.swayX = U.damp(P.swayX, 0, 8, dt); P.swayY = U.damp(P.swayY, 0, 8, dt);
    P.trauma = Math.max(0, P.trauma - dt * 1.4);

    GM.updateWeapon(dt);
    GM.updateNades(dt);
  },

  collideAxis(P, axis, half, height) {
    const x0 = Math.floor(P.pos[0] - half), x1 = Math.floor(P.pos[0] + half);
    const y0 = Math.floor(P.pos[1]), y1 = Math.floor(P.pos[1] + height);
    const z0 = Math.floor(P.pos[2] - half), z1 = Math.floor(P.pos[2] + half);
    for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) {
      if (!VX.solid(x, y, z)) continue;
      if (axis === 1) {
        if (P.vel[1] <= 0) { P.pos[1] = y + 1; P.vel[1] = 0; P.onGround = true; }
        else { P.pos[1] = y - height - 0.001; P.vel[1] = 0; }
      } else if (axis === 0) {
        if (P.vel[0] > 0) P.pos[0] = x - half - 0.001; else P.pos[0] = x + 1 + half + 0.001;
        P.vel[0] = 0;
      } else {
        if (P.vel[2] > 0) P.pos[2] = z - half - 0.001; else P.pos[2] = z + 1 + half + 0.001;
        P.vel[2] = 0;
      }
      return;
    }
  },

  /* ==================== WEAPONS ==================== */
  updateWeapon(dt) {
    const P = GM.player, w = GM.curWi(), def = w.def;
    w.bloom = Math.max(0, w.bloom - dt * 6);
    w.switchT = Math.max(0, w.switchT - dt);
    w.pumpT = Math.max(0, w.pumpT - dt);
    P.meleeT = Math.max(0, P.meleeT - dt);
    P.nadeCd = Math.max(0, P.nadeCd - dt);
    if (P.throwT > 0) {
      P.throwT -= dt;
      if (P.throwT <= 0) GM.releaseNade();
    }
    // reload progress
    if (w.reloadT > 0) {
      const before = w.reloadT;
      w.reloadT -= dt;
      if (before / def.reload > 0.35 && w.reloadT / def.reload <= 0.35) AU.reload(1);
      if (before / def.reload > 0.8 && w.reloadT / def.reload <= 0.8) AU.reload(2);
      if (w.reloadT <= 0) {
        const need = def.mag - w.mag, take = Math.min(need, w.res);
        w.mag += take; w.res -= take;
      }
    }
    // firing
    if (GM.mouse.l && GM.state === "play") {
      if (w.reloadT > 0 || w.switchT > 0 || w.pumpT > 0 || P.meleeT > 0 || P.throwT > 0) {}
      else if (GM.time >= w.nextShot) {
        if (w.mag <= 0) {
          AU.dryFire(); w.nextShot = GM.time + 0.3;
          GM.startReload();
        } else {
          GM.fire();
          w.nextShot = GM.time + 60 / def.rpm;
          if (!def.auto) { GM.mouse.l = false; w.pumpT = def.id === "sniper" ? 0.9 : 0.55; }
        }
      }
    }
  },

  spreadDeg() {
    const P = GM.player, w = GM.curWi(), def = w.def;
    const base = U.lerp(def.spread.hip, def.spread.ads, P.adsT);
    const move = P.speed2d / 6.6 * (1 - P.adsT * 0.7) * 2.2;
    const air = P.onGround ? 0 : 2.5;
    return base + w.bloom + move + air;
  },

  fire() {
    const P = GM.player, w = GM.curWi(), def = w.def;
    w.mag--; GM.shots++;
    const eye = [P.pos[0], P.pos[1] + P.eyeH, P.pos[2]];
    const spread = GM.spreadDeg() * Math.PI / 180;
    const muzzleW = GM.muzzleWorld();
    for (let p = 0; p < def.pellets; p++) {
      const f = fwdVec(P.yaw + P.recY * 0.02, P.pitch + P.recP * 0.02);
      // cone spread
      const g1 = (U.rand(-1, 1) + U.rand(-1, 1)) * 0.5 * spread;
      const g2 = (U.rand(-1, 1) + U.rand(-1, 1)) * 0.5 * spread;
      let ux = -f[2], uy = 0, uz = f[0];
      const ul = Math.max(0.01, U.len3(ux, uy, uz)); ux /= ul; uz /= ul;
      const vx = f[1] * uz - f[2] * uy, vy = f[2] * ux - f[0] * uz, vz = f[0] * uy - f[1] * ux;
      let d = [f[0] + (ux * g1 + vx * g2), f[1] + (uy * g1 + vy * g2), f[2] + (uz * g1 + vz * g2)];
      const dl = U.len3(d[0], d[1], d[2]); d = [d[0] / dl, d[1] / dl, d[2] / dl];

      const wall = VX.raycast(eye[0], eye[1], eye[2], d[0], d[1], d[2], 130);
      const wallT = wall ? wall.t : 130;
      const hit = AI.rayHit(eye[0], eye[1], eye[2], d[0], d[1], d[2], wallT);
      let endT = wallT;
      if (hit) {
        endT = hit.t;
        const dist = hit.t;
        let dmg = WP.dmgAt(def, dist) * (hit.part === "head" ? def.headMul : 1);
        GM.hits++;
        GM.hitEnemy(hit.e, dmg, hit.part === "head", eye);
      } else if (wall) {
        RN.debris(wall.px, wall.py, wall.pz, VX.T[wall.type].c, 5, 4, 0.8);
        RN.flash(wall.px + wall.n[0] * 0.1, wall.py + wall.n[1] * 0.1, wall.pz + wall.n[2] * 0.1,
          0.22, [1, 0.8, 0.5], 0.05);
      }
      // tracer (shotgun: only some pellets)
      if (def.pellets === 1 || p % 3 === 0) {
        RN.tracer(muzzleW[0], muzzleW[1], muzzleW[2],
          eye[0] + d[0] * endT, eye[1] + d[1] * endT, eye[2] + d[2] * endT,
          def.tracer, 0.045, 0.06);
      }
    }
    // feedback
    w.lastFireT = GM.time;
    P.sprintBlockT = 0.42;
    AU.shot(def.snd, 0);
    RN.flash(muzzleW[0], muzzleW[1], muzzleW[2], 0.42, [1, 0.75, 0.3], 0.05);
    w.bloom = Math.min(def.spread.max, w.bloom + def.spread.bloom);
    P.recP += def.recoil.v * U.rand(0.8, 1.2) * 0.017;
    P.recY += def.recoil.h * U.rand(-1, 1) * 0.017;
    P.pitch += def.recoil.v * 0.017 * 0.55;
    P.yaw += def.recoil.h * U.rand(-1, 1) * 0.017 * 0.5;
    P.trauma = Math.min(1, P.trauma + def.kick * 0.55);
    if (w.mag === 0) GM.startReload();
  },

  muzzleWorld() {
    const P = GM.player, def = GM.curW();
    const f = fwdVec(P.yaw, P.pitch);
    const r = [Math.cos(P.yaw), 0, -Math.sin(P.yaw)];
    const eye = [P.pos[0], P.pos[1] + P.eyeH, P.pos[2]];
    return [
      eye[0] + f[0] * 0.55 + r[0] * 0.14,
      eye[1] + f[1] * 0.55 - 0.12,
      eye[2] + f[2] * 0.55 + r[2] * 0.14,
    ];
  },

  startReload() {
    const w = GM.curWi();
    if (w.reloadT > 0 || w.mag >= w.def.mag || w.res <= 0) return;
    w.reloadT = w.def.reload;
    AU.reload(0);
  },

  switchWeapon(i) {
    const P = GM.player;
    if (!P || i === P.cur || !P.weapons[i]) return;
    const w = GM.curWi();
    w.reloadT = 0;
    P.cur = i;
    P.weapons[i].switchT = 0.38;
    P.adsT = 0;
    AU.reload(2);
  },

  melee() {
    const P = GM.player;
    if (P.meleeT > 0 || P.throwT > 0) return;
    P.meleeT = 0.45;
    AU.melee();
    const eye = [P.pos[0], P.pos[1] + P.eyeH, P.pos[2]];
    const f = fwdVec(P.yaw, P.pitch);
    const hit = AI.rayHit(eye[0], eye[1], eye[2], f[0], f[1], f[2], 2.3);
    if (hit) {
      AU.meleeHit();
      GM.hitEnemy(hit.e, 120, false, eye, true);
      P.trauma = Math.min(1, P.trauma + 0.2);
    }
  },

  /* ==================== GRENADES & EXPLOSIONS ==================== */
  throwNade() {
    const P = GM.player;
    if (P.nades <= 0 || P.throwT > 0 || P.dead) return;
    P.nades--; P.throwT = 0.28;
    AU.pinPull();
  },
  releaseNade() {
    const P = GM.player;
    const f = fwdVec(P.yaw, P.pitch + 0.18);
    GM.grenades.push({
      x: P.pos[0] + f[0] * 0.5, y: P.pos[1] + P.eyeH - 0.1, z: P.pos[2] + f[2] * 0.5,
      vx: f[0] * 15 + P.vel[0] * 0.5, vy: f[1] * 15 + 2.5, vz: f[2] * 15 + P.vel[2] * 0.5,
      fuse: 2.1,
    });
    AU.nadeThrow();
  },
  updateNades(dt) {
    for (let i = GM.grenades.length - 1; i >= 0; i--) {
      const g = GM.grenades[i];
      g.fuse -= dt;
      g.vy -= 19 * dt;
      // move with bounce
      const nx = g.x + g.vx * dt, ny = g.y + g.vy * dt, nz = g.z + g.vz * dt;
      const d = U.len3(nx - g.x, ny - g.y, nz - g.z);
      if (d > 0.0001) {
        const hit = VX.raycast(g.x, g.y, g.z, (nx - g.x) / d, (ny - g.y) / d, (nz - g.z) / d, d + 0.12);
        if (hit) {
          // reflect velocity on hit normal
          const n = hit.n;
          const dot = g.vx * n[0] + g.vy * n[1] + g.vz * n[2];
          g.vx = (g.vx - 2 * dot * n[0]) * 0.42;
          g.vy = (g.vy - 2 * dot * n[1]) * 0.42;
          g.vz = (g.vz - 2 * dot * n[2]) * 0.42;
          if (Math.abs(dot) > 1.5) AU.nadeBounce();
        } else { g.x = nx; g.y = ny; g.z = nz; }
      }
      if (g.fuse <= 0) {
        GM.grenades.splice(i, 1);
        GM.explode(g.x, g.y, g.z, 5.5, 165, false, true);
      }
    }
  },

  explode(x, y, z, r, dmg, big, fromPlayer) {
    const P = GM.player;
    const pd = U.len3(P.pos[0] - x, P.pos[1] + 1 - y, P.pos[2] - z);
    AU.explosion(pd, big);
    RN.flash(x, y + 0.5, z, big ? 4.5 : 3.0, [1, 0.72, 0.3], 0.16);
    RN.flash(x, y + 0.5, z, big ? 2.5 : 1.6, [1, 0.95, 0.7], 0.1);
    RN.glow(x, y + 0.4, z, [1, 0.55, 0.15], big ? 26 : 16, 7, 1.6, 0.7);
    RN.glow(x, y + 0.4, z, [1, 0.9, 0.5], big ? 12 : 8, 4, 1.2, 0.4);
    // destroy voxels + debris colored by destroyed blocks
    const removed = VX.destroySphere(x, y, z, r * 0.55);
    GM.mmDirty = true;
    const byType = {};
    for (const v of removed) {
      const c = VX.T[v[3]].c;
      const key = v[3];
      byType[key] = (byType[key] || 0) + 1;
      if (byType[key] <= 8) RN.debris(v[0], v[1], v[2], c, 2, 6, 1);
    }
    RN.debris(x, y + 0.3, z, [0.25, 0.22, 0.18], big ? 20 : 12, 8, 1.2);
    // damage enemies
    for (const e of AI.list) {
      if (!e.alive) continue;
      const ed = U.len3(e.pos[0] - x, e.pos[1] + 0.9 - y, e.pos[2] - z);
      if (ed < r && VX.losClear(x, y + 0.4, z, e.pos[0], e.pos[1] + 0.9, e.pos[2])) {
        const dd = dmg * (1 - ed / r) + 15;
        GM.hitEnemy(e, dd, false, [x, y, z], false, fromPlayer);
      } else if (ed < r * 1.6) AI.onDamage(e, [x, y, z]);
    }
    // damage player (own grenades hurt)
    if (pd < r && VX.losClear(x, y + 0.4, z, P.pos[0], P.pos[1] + 1, P.pos[2])) {
      GM.damagePlayer((dmg * 0.8) * (1 - pd / r), [x, y, z]);
    }
    P.trauma = Math.min(1, P.trauma + U.clamp(1.6 - pd / 14, 0, 0.7));
  },

  /* ==================== HITS & KILLS ==================== */
  hitEnemy(e, dmg, head, fromPos, isMelee, fromPlayer) {
    if (!e.alive) return;
    if (e.spawnProt > 0.4) return;
    e.hp -= dmg;
    AI.onDamage(e, fromPos || GM.player.pos);
    if (fromPlayer !== false) {
      GM.hitmarker(head);
      AU.hitmarker(head);
    }
    if (e.hp <= 0) GM.killEnemy(e, head);
  },

  killEnemy(e, head) {
    e.alive = false;
    GM.kills++;
    if (head) GM.headshots++;
    // voxel burst
    const cols = [[0.32, 0.35, 0.26], [0.25, 0.27, 0.2], [0.72, 0.55, 0.42], [0.5, 0.1, 0.08]];
    for (const c of cols) RN.debris(e.pos[0], e.pos[1] + 1, e.pos[2], c, 10, 5.5, 1.1);
    RN.glow(e.pos[0], e.pos[1] + 1, e.pos[2], [1, 0.3, 0.15], 6, 3, 1, 0.35);
    AU.kill();
    // score
    GM.addScore(100, null);
    if (head) GM.addScore(50, "HEADSHOT", true);
    GM.popup(head ? "+150 HEADSHOT" : "+100", head ? "head" : "");
    GM.feed(`<span class="kf-you">YOU</span> ${head ? '<span class="kf-hs">»HS»</span>' : "»"} <span class="kf-enemy">HOSTILE ${e.id.toUpperCase()}</span>`);
    // streak
    GM.streak++;
    GM.bestStreak = Math.max(GM.bestStreak, GM.streak);
    for (const s of GM.streaks) {
      if (!s.used && !s.ready && GM.streak >= s.def.need) {
        s.ready = true;
        AU.streakSting(s.def.need === 3 ? 1 : s.def.need === 5 ? 2 : 3);
        GM.announce(s.def.name + " READY — PRESS " + s.def.key, "good");
      }
    }
  },

  addScore(n, label, quiet) {
    GM.score += n;
    if (label) GM.popup(`+${n} ${label}`, "streak");
  },

  /* ==================== KILLSTREAKS ==================== */
  activateStreak(id) {
    const s = GM.streaks.find(s => s.def.id === id);
    if (!s || !s.ready || GM.state !== "play") return;
    s.ready = false; s.used = true; s.active = true;
    const P = GM.player;
    if (id === "uav") {
      s.t = 30; GM.uavT = 30;
      GM.announce("UAV ONLINE", "good");
      GM.feed("FRIENDLY UAV INBOUND", "info");
      AU.streakSting(1);
    } else if (id === "air") {
      // target: where the player is aiming
      const eye = [P.pos[0], P.pos[1] + P.eyeH, P.pos[2]];
      const f = fwdVec(P.yaw, P.pitch);
      const hit = VX.raycast(eye[0], eye[1], eye[2], f[0], f[1], f[2], 120);
      let tx, tz;
      if (hit) { tx = hit.px; tz = hit.pz; }
      else { tx = eye[0] + f[0] * 40; tz = eye[2] + f[2] * 40; }
      tx = U.clamp(tx, 6, VX.X - 6); tz = U.clamp(tz, 6, VX.Z - 6);
      GM.announce("AIRSTRIKE INBOUND", "warn");
      GM.feed("DANGER CLOSE — AIRSTRIKE CONFIRMED", "info");
      AU.jetFlyby();
      setTimeout(() => AU.airstrikeWhistle(), 700);
      s.t = 1.5; s.tx = tx; s.tz = tz; s.n = 6;
    } else if (id === "heli") {
      s.t = 25;
      GM.heli = { ang: 0, x: 48, y: 24, z: 48, fireT: 2, tilt: 0 };
      GM.announce("ATTACK HELI INBOUND", "good");
      GM.feed("FRIENDLY AIR SUPPORT ON STATION", "info");
      AU.heliStart();
    }
  },

  updateStreaks(dt) {
    GM.uavT = Math.max(0, GM.uavT - dt);
    for (const s of GM.streaks) {
      if (!s.active) continue;
      if (s.def.id === "uav") {
        s.t -= dt;
        if (s.t <= 0) { s.active = false; GM.feed("UAV OFFLINE", "info"); }
      } else if (s.def.id === "air") {
        s.t -= dt;
        if (s.t <= 0 && s.n > 0) {
          // drop bombs in a line perpendicular-ish through target
          const a = GM.player.yaw + Math.PI / 2;
          const i = 6 - s.n;
          const bx = s.tx + Math.sin(a) * (i - 2.5) * 3.6;
          const bz = s.tz + Math.cos(a) * (i - 2.5) * 3.6;
          const by = VX.groundHeight(bx, bz);
          GM.explode(bx, by + 0.5, bz, 6, 240, true, true);
          s.n--; s.t = 0.14;
          if (s.n <= 0) s.active = false;
        }
      } else if (s.def.id === "heli") {
        s.t -= dt;
        const h = GM.heli;
        if (h) {
          h.ang += dt * 0.35;
          h.x = 48 + Math.cos(h.ang) * 20;
          h.z = 48 + Math.sin(h.ang) * 20;
          h.y = 23 + Math.sin(GM.time * 0.7) * 1.2;
          h.fireT -= dt;
          if (h.fireT <= 0) {
            // pick a visible enemy
            const vis = AI.list.filter(e => e.alive &&
              VX.losClear(h.x, h.y, h.z, e.pos[0], e.pos[1] + 1.2, e.pos[2]));
            if (vis.length) {
              const e = U.choice(vis);
              h.fireT = 2.1;
              h.target = e; h.killT = 0.35;
              AU.shot("enemy", 20);
            } else h.fireT = 0.8;
          }
          if (h.killT !== undefined && h.killT > 0) {
            h.killT -= dt;
            const e = h.target;
            if (e && e.alive) {
              RN.tracer(h.x, h.y - 1, h.z, e.pos[0], e.pos[1] + 1.2, e.pos[2], [1, 0.8, 0.3], 0.06, 0.1);
              if (h.killT <= 0) {
                GM.hitEnemy(e, 300, false, [h.x, h.y, h.z]);
                GM.feed(`<span class="kf-you">HELI</span> » <span class="kf-enemy">HOSTILE ${e.id.toUpperCase()}</span>`);
              }
            } else h.killT = 0;
          }
        }
        if (s.t <= 0) {
          s.active = false; GM.heli = null; AU.heliStop();
          GM.feed("AIR SUPPORT DEPARTING", "info");
        }
      }
    }
  },

  /* ==================== HUD ==================== */
  hitmarker(head) {
    const el = GM.$("hitmarker");
    el.classList.remove("hm", "hs");
    void el.offsetWidth;
    el.classList.add("hm");
    if (head) el.classList.add("hs");
  },
  popup(text, cls) {
    const el = document.createElement("div");
    el.className = "popup" + (cls ? " " + cls : "");
    el.textContent = text;
    el.style.marginLeft = U.rand(-30, 30) + "px";
    GM.$("popups").appendChild(el);
    setTimeout(() => el.remove(), 850);
  },
  announce(text, cls) {
    const el = GM.$("announce");
    el.textContent = text;
    el.className = "";
    void el.offsetWidth;
    el.className = "show" + (cls ? " " + cls : "");
  },
  tip(text) { GM.$("interact-tip").textContent = text; },
  feed(html, cls) {
    const kf = GM.$("killfeed");
    const el = document.createElement("div");
    el.className = "kf-row" + (cls ? " kf-" + cls : "");
    el.innerHTML = html;
    kf.appendChild(el);
    while (kf.children.length > 6) kf.firstChild.remove();
    setTimeout(() => { if (el.parentNode) el.remove(); }, 4500);
  },

  updateHUD() {
    const P = GM.player, w = GM.curWi(), def = w.def;
    // crosshair gap from spread
    const gap = 6 + GM.spreadDeg() * 7;
    document.documentElement.style.setProperty("--gap", gap.toFixed(1) + "px");
    const ch = GM.$("crosshair");
    ch.classList.toggle("ads", P.adsT > 0.6);
    ch.style.opacity = (P.adsT > 0.75 && def.scope) || P.sprinting ? 0 : 1;
    GM.$("scope").style.opacity = (P.adsT > 0.75 && def.scope) ? 1 : 0;
    // ammo
    GM.$("wpn-name").textContent = def.name;
    GM.$("ammo-mag").textContent = w.reloadT > 0 ? "--" : w.mag;
    GM.$("ammo-mag").classList.toggle("low", w.mag <= Math.ceil(def.mag * 0.25) && w.reloadT <= 0);
    GM.$("ammo-res").textContent = w.res;
    GM.$("firemode").textContent = def.auto ? "AUTO" : def.id === "shotgun" ? "PUMP" : "BOLT";
    GM.$("reload-tip").classList.toggle("hidden", !(w.mag === 0 && w.reloadT <= 0 && w.res > 0));
    GM.$("nades").textContent = P.nades > 0 ? "●".repeat(P.nades) + "  G — FRAG" : "— NO FRAGS";
    // health
    const hpFrac = P.hp / P.maxHp;
    const fill = GM.$("hp-fill");
    fill.style.width = (hpFrac * 100).toFixed(0) + "%";
    fill.className = hpFrac > 0.55 ? "" : hpFrac > 0.28 ? "hurt" : "crit";
    GM.$("lives").textContent = "♥".repeat(Math.max(0, GM.lives)) || "LAST LIFE";
    GM.$("score").textContent = GM.score;
    let rank = GM.RANKS[0][1];
    for (const [s, r] of GM.RANKS) if (GM.score >= s) rank = r;
    GM.$("rank").textContent = rank;
    // vignette
    const sinceDmg = GM.time - P.lastDmgT;
    GM.$("vignette").style.opacity = U.clamp(1 - sinceDmg / 1.2, 0, 1) * 0.9;
    GM.$("lowhp").classList.toggle("on", hpFrac < 0.3 && !P.dead);
    // top bar
    GM.$("timer").textContent = U.fmtTime(GM.matchTime);
    GM.$("objective").textContent = GM.waveState === "inter"
      ? `WAVE ${GM.wave + 1} INBOUND` : `WAVE ${GM.wave}/10`;
    GM.$("obj-count").textContent = `HOSTILES: ${AI.aliveCount() + GM.toSpawn}`;
    // streak meter (throttled DOM updates)
    GM.streakHudT = (GM.streakHudT || 0) - GM.dt;
    if (GM.streakHudT <= 0) { GM.streakHudT = 0.15; GM.renderStreakHud(); }
    GM.$("uav-tag").classList.toggle("hidden", GM.uavT <= 0);
    GM.drawMinimap();
    GM.drawCompass();
  },

  renderStreakHud() {
    const sm = GM.$("streak-meter");
    let html = "";
    for (const s of GM.streaks) {
      const pips = "●".repeat(Math.min(GM.streak, s.def.need)) + "○".repeat(Math.max(0, s.def.need - GM.streak));
      html += `<div class="streak-slot${s.ready ? " ready" : ""}${s.active ? " active" : ""}">
        <span class="sk-ico">${s.def.ico}</span><span>${s.def.name}</span>
        <span class="sk-pips">${s.used && !s.active ? "USED" : pips}</span></div>`;
    }
    sm.innerHTML = html;
    // streak activation prompts
    const sp = GM.$("streak-prompts");
    sp.innerHTML = GM.streaks.filter(s => s.ready)
      .map(s => `<div class="sp-item"><b>${s.def.key}</b>${s.def.name}</div>`).join("");
  },

  /* ==================== MINIMAP & COMPASS ==================== */
  drawMinimap() {
    const cv = GM.$("minimap"), ctx = cv.getContext("2d");
    const S = cv.width, scale = S / VX.X;
    // rebuild base layer when terrain changed
    if (!GM.mmBase) {
      GM.mmBase = document.createElement("canvas");
      GM.mmBase.width = VX.X; GM.mmBase.height = VX.Z;
    }
    if (GM.mmDirty) {
      const bctx = GM.mmBase.getContext("2d");
      const img = bctx.createImageData(VX.X, VX.Z);
      for (let z = 0; z < VX.Z; z++) for (let x = 0; x < VX.X; x++) {
        const [c, h] = VX.topColor[x + z * VX.X];
        const i = (x + z * VX.X) * 4;
        const sh = 0.55 + U.clamp(h / 14, 0, 1) * 0.45;
        img.data[i] = c[0] * 255 * sh; img.data[i + 1] = c[1] * 255 * sh; img.data[i + 2] = c[2] * 255 * sh;
        img.data[i + 3] = 255;
      }
      bctx.putImageData(img, 0, 0);
      GM.mmDirty = false;
    }
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(GM.mmBase, 0, 0, S, S);
    const P = GM.player;
    // enemies: visible under UAV or recently fired
    for (const e of AI.list) {
      if (!e.alive) continue;
      const recent = e.lastShotT && GM.time - e.lastShotT < 1.2;
      if (GM.uavT <= 0 && !recent) continue;
      ctx.fillStyle = "#ff4d3d";
      ctx.fillRect(e.pos[0] * scale - 2, e.pos[2] * scale - 2, 4, 4);
    }
    // heli
    if (GM.heli) {
      ctx.fillStyle = "#7de3ff";
      ctx.fillRect(GM.heli.x * scale - 2, GM.heli.z * scale - 2, 5, 5);
    }
    // grenades
    ctx.fillStyle = "#ffb454";
    for (const g of GM.grenades) ctx.fillRect(g.x * scale - 1.5, g.z * scale - 1.5, 3, 3);
    // player arrow
    ctx.save();
    ctx.translate(P.pos[0] * scale, P.pos[2] * scale);
    ctx.rotate(-P.yaw);
    ctx.fillStyle = "#fff";
    ctx.beginPath(); ctx.moveTo(0, -5); ctx.lineTo(3.4, 4); ctx.lineTo(-3.4, 4); ctx.closePath(); ctx.fill();
    ctx.restore();
    // UAV sweep line
    if (GM.uavT > 0) {
      const a = GM.time * 2.2 % (Math.PI * 2);
      ctx.strokeStyle = "rgba(125,227,255,.5)";
      ctx.beginPath(); ctx.moveTo(P.pos[0] * scale, P.pos[2] * scale);
      ctx.lineTo(P.pos[0] * scale + Math.cos(a) * S, P.pos[2] * scale + Math.sin(a) * S);
      ctx.stroke();
    }
  },

  drawCompass() {
    const cv = GM.$("compass"), ctx = cv.getContext("2d");
    const W = cv.width, H = cv.height;
    ctx.clearRect(0, 0, W, H);
    const P = GM.player;
    let deg = ((-P.yaw * 180 / Math.PI) % 360 + 360) % 360; // yaw 0 = N
    const pxPerDeg = W / 120;
    ctx.textAlign = "center";
    // ticks every 15 deg
    ctx.fillStyle = "rgba(232,228,216,.45)";
    for (let d = -60; d <= 60; d += 15) {
      const x = W / 2 + d * pxPerDeg;
      ctx.fillRect(x, 10, 1.5, 8);
    }
    // cardinal labels
    const marks = [[0, "N", "#ff6b5b"], [45, "NE", "#e8e4d8"], [90, "E", "#e8e4d8"], [135, "SE", "#e8e4d8"],
      [180, "S", "#e8e4d8"], [225, "SW", "#e8e4d8"], [270, "W", "#e8e4d8"], [315, "NW", "#e8e4d8"]];
    ctx.font = "bold 13px sans-serif";
    for (const [md, label, col] of marks) {
      let rel = ((md - deg + 540) % 360) - 180;
      if (Math.abs(rel) < 58) {
        ctx.fillStyle = col;
        ctx.fillText(label, W / 2 + rel * pxPerDeg, 21);
      }
    }
    // enemy pings under UAV
    if (GM.uavT > 0) {
      for (const e of AI.list) {
        if (!e.alive) continue;
        const dx = e.pos[0] - P.pos[0], dz = e.pos[2] - P.pos[2];
        const ed = Math.atan2(dx, -dz) * 180 / Math.PI;
        const rel = ((ed - deg + 540) % 360) - 180;
        if (Math.abs(rel) < 58) {
          ctx.fillStyle = "#ff4d3d";
          ctx.fillRect(W / 2 + rel * pxPerDeg - 2, H - 7, 4, 4);
        }
      }
    }
    ctx.fillStyle = "#ffb454";
    ctx.fillRect(W / 2 - 1, 2, 2, 8);
  },

  /* ==================== MAIN UPDATE ==================== */
  frame(dt) {
    GM.time += dt;
    if (GM.state === "countdown") {
      GM.cdT -= dt;
      const n = Math.ceil(GM.cdT);
      const el = GM.$("countdown");
      el.textContent = n > 0 ? n : "GO";
      if (n !== GM.cdLast) { GM.cdLast = n; AU.countBlip(n <= 0); }
      if (GM.cdT <= -0.5) {
        el.classList.add("hidden");
        GM.state = "play";
      }
    } else if (GM.state === "play") {
      GM.matchTime += dt;
      GM.updatePlayer(dt);
      AI.update(dt);
      GM.updateWaves(dt);
      GM.updateStreaks(dt);
      GM.updateHUD();
    } else if (GM.state === "death") {
      GM.deathT -= dt;
      GM.$("respawn-timer").textContent = GM.lives > 0
        ? "REDEPLOY IN " + Math.max(1, Math.ceil(GM.deathT)) : "...";
      AI.update(dt);
      if (GM.deathT <= 0) {
        if (GM.lives > 0) GM.respawn();
        else GM.endMatch(false);
      }
    }
    RN.updateParticles(dt);
    RN.updateEffects(dt);
    GM.render();
  },

  /* ==================== RENDER ==================== */
  render() {
    const P = GM.player;
    if (!P || GM.state === "menu" || GM.state === "loadout" || GM.state === "how") {
      // menu orbit camera
      const t = GM.time * 0.07;
      const cx = 48 + Math.cos(t) * 36, cz = 48 + Math.sin(t) * 36;
      RN.cam.pos = [cx, 21, cz];
      RN.cam.yaw = Math.atan2(-(48 - cx), -(48 - cz));
      RN.cam.pitch = -0.38; RN.cam.fov = 68; RN.cam.roll = 0;
    } else {
      const sh = P.trauma * P.trauma;
      const st = GM.time;
      const bobY = Math.sin(P.bobT * 2) * 0.028 * Math.min(P.speed2d / 5, 1);
      let eyeY = P.pos[1] + P.eyeH + bobY;
      let roll = sh * 0.05 * Math.sin(st * 67);
      if (P.dead) { eyeY = P.pos[1] + 0.45; roll = 0.7; }
      RN.cam.pos = [P.pos[0], eyeY, P.pos[2]];
      RN.cam.yaw = P.yaw + P.recY + sh * 0.05 * Math.sin(st * 91);
      RN.cam.pitch = U.clamp(P.pitch + P.recP + sh * 0.05 * Math.cos(st * 77), -1.5, 1.5);
      RN.cam.roll = roll;
      RN.cam.fov = P.fov;
    }
    RN.syncChunks();
    RN.beginFrame();
    RN.drawWorld();
    // entities
    RN.beginBoxes();
    for (const e of AI.list) if (e.alive) GM.drawEnemy(e);
    if (GM.heli) GM.drawHeli(GM.heli);
    for (const g of GM.grenades) {
      RN.pushBox(m4mul(m4trans(g.x, g.y, g.z), m4scale(0.16, 0.16, 0.16)), [0.2, 0.28, 0.16]);
    }
    RN.endBoxes(true);
    RN.drawParticlesAndEffects();
    // viewmodel
    if (P && !P.dead && (GM.state === "play" || GM.state === "pause" || GM.state === "countdown")) {
      RN.clearDepth();
      RN.beginBoxes();
      GM.drawViewmodel();
      RN.endBoxes(false);
    }
  },

  drawEnemy(e) {
    const base = m4mul(m4trans(e.pos[0], e.pos[1], e.pos[2]), m4rotY(e.yaw));
    const cr = e.crouch ? 0.72 : 1;
    const fl = e.hitFlash > 0;
    const uni = fl ? [0.95, 0.95, 0.95] : [0.33, 0.36, 0.27];
    const helm = fl ? [1, 1, 1] : [0.24, 0.26, 0.19];
    const skin = fl ? [1, 1, 1] : [0.72, 0.55, 0.42];
    const gun = [0.12, 0.12, 0.13];
    const swing = e.moving ? Math.sin(e.legPhase) * 0.55 : 0;
    const part = (tx, ty, tz, rx, ox, oy, oz, sx, sy, sz, color) => {
      let m = m4mul(base, m4trans(tx, ty * cr, tz));
      if (rx) m = m4mul(m, m4rotX(rx));
      m = m4mul(m, m4trans(ox, oy * cr, oz));
      m = m4mul(m, m4scale(sx, sy * (rx ? 1 : 1), sz));
      RN.pushBox(m, color);
    };
    // legs (swing around hip)
    part(-0.11, 0.75, 0, swing, 0, -0.36, 0, 0.16, 0.74, 0.2, uni);
    part(0.11, 0.75, 0, -swing, 0, -0.36, 0, 0.16, 0.74, 0.2, uni);
    // torso
    part(0, 1.06, 0, 0, 0, 0, 0, 0.46, 0.62, 0.26, uni);
    // arms + weapon when alert
    const aim = e.alert > 0.5 || e.state === "combat";
    const armRx = aim ? -1.35 : (e.moving ? swing * 0.5 : 0);
    part(-0.29, 1.32, 0, armRx, 0, -0.22, 0, 0.12, 0.46, 0.15, uni);
    part(0.29, 1.32, 0, aim ? -1.35 : -swing * 0.5, 0, -0.22, 0, 0.12, 0.46, 0.15, uni);
    if (aim) part(0, 1.30, -0.30, 0, 0, 0, 0, 0.07, 0.10, 0.62, gun);
    // head + helmet
    part(0, 1.60, 0, 0, 0, 0, 0, 0.30, 0.30, 0.30, skin);
    part(0, 1.74, 0, 0, 0, 0, 0, 0.35, 0.13, 0.35, helm);
  },

  drawHeli(h) {
    const base = m4mul(m4trans(h.x, h.y, h.z), m4rotY(-h.ang + Math.PI / 2));
    const body = [0.22, 0.28, 0.18], dark = [0.12, 0.14, 0.10];
    const put = (tx, ty, tz, sx, sy, sz, c, extraRot) => {
      let m = m4mul(base, m4trans(tx, ty, tz));
      if (extraRot) m = m4mul(m, extraRot);
      m = m4mul(m, m4scale(sx, sy, sz));
      RN.pushBox(m, c);
    };
    put(0, 0, 0, 1.8, 1.1, 3.6, body);          // fuselage
    put(0, 0.15, 2.8, 0.45, 0.45, 2.6, body);    // tail boom
    put(0, 0.5, 3.9, 0.15, 1.0, 0.5, dark);      // tail fin
    put(0, -0.75, 0.6, 2.0, 0.12, 0.18, dark);   // skids
    put(0, -0.75, -0.8, 2.0, 0.12, 0.18, dark);
    put(0, 0.75, 0, 0.2, 0.4, 0.2, dark);        // mast
    // spinning rotor
    const ra = GM.time * 18;
    put(0, 1.0, 0, 5.4, 0.06, 0.34, dark, m4rotY(ra));
    put(0, 1.0, 0, 5.4, 0.06, 0.34, dark, m4rotY(ra + Math.PI / 2));
  },

  drawViewmodel() {
    const P = GM.player, w = GM.curWi(), def = w.def;
    const eye = [P.pos[0], P.pos[1] + P.eyeH, P.pos[2]];
    const cam = m4mul(m4trans(eye[0], eye[1], eye[2]), m4mul(m4rotY(P.yaw), m4rotX(P.pitch)));
    // smoothed sprint / reload / switch / melee factors
    P.sprintSm = U.damp(P.sprintSm || 0, P.sprinting ? 1 : 0, 10, GM.dt);
    const reloadFrac = w.reloadT > 0 ? Math.sin(Math.min(1, 1 - w.reloadT / def.reload) * Math.PI) : 0;
    const switchFrac = w.switchT > 0 ? w.switchT / 0.38 : 0;
    const meleeFrac = P.meleeT > 0 ? Math.sin((1 - P.meleeT / 0.45) * Math.PI) : 0;
    const throwFrac = P.throwT > 0 ? P.throwT / 0.28 : 0;
    const adsE = P.adsT * P.adsT * (3 - 2 * P.adsT);
    // position: hip -> ads
    const bobA = Math.min(P.speed2d / 5, 1) * (1 - adsE * 0.85);
    const bobX = Math.sin(P.bobT) * 0.014 * bobA, bobY = -Math.abs(Math.cos(P.bobT)) * 0.012 * bobA;
    let px = U.lerp(0.17, 0, adsE) + bobX + P.swayX * 0.4;
    let py = U.lerp(-0.155, def.adsY, adsE) + bobY + P.swayY * 0.4;
    let pz = U.lerp(-0.34, -0.28, adsE) + P.recP * 0.6;
    if (def.scope) { // shouldering a scope: sink the rifle out of the sight picture
      py -= adsE * 0.10; pz += adsE * 0.10; px += adsE * 0.02;
    }
    py -= P.sprintSm * 0.07 + switchFrac * 0.3 + throwFrac * 0.2;
    pz += P.sprintSm * 0.04;
    let gm = m4mul(cam, m4trans(px, py, pz));
    gm = m4mul(gm, m4rotY(P.swayX * 2.2 + P.sprintSm * 0.35));
    gm = m4mul(gm, m4rotX(P.swayY * 2.2 - P.sprintSm * 0.5 - P.recP * 2.4 - meleeFrac * 0.9));
    gm = m4mul(gm, m4rotZ(reloadFrac * 0.55 + meleeFrac * 0.7));
    for (const b of def.vm) {
      const m = m4mul(gm, m4mul(m4trans(b.p[0], b.p[1], b.p[2]), m4scale(b.s[0], b.s[1], b.s[2])));
      RN.pushBox(m, b.c, true);
    }
    // viewmodel muzzle flash box
    if (GM.time - (w.lastFireT || -9) < 0.045) {
      const mz = def.muzzle;
      const s = 0.16 * (1 + Math.random());
      const m = m4mul(gm, m4mul(m4trans(mz[0], mz[1], mz[2] - 0.05), m4scale(s, s, s * 1.6)));
      RN.pushBox(m, [1, 0.85, 0.45], false);
    }
  },
};

// VOXEL STRIKE — game orchestration: flow, player, weapons, waves, killstreaks, HUD, menus.
import * as THREE from 'three';
import { VoxelWorld, moveBody } from './world.js';
import { buildArena, MAP_INFO } from './map.js';
import { T, BLOCKS } from './blocks.js';
import { WEAPONS, WEAPON_BY_ID, FIRE_INTERVAL, buildViewModel, setupViewModelScene } from './weapons.js';
import { AudioSys } from './audio.js';
import { Effects, makeEffectTextures } from './effects.js';
import { Enemy, ENEMY_CLASSES, enemyHitTest } from './ai.js';
import { clamp, lerp, damp, smoothstep, rand, randi, pick, TAU, DEG, formatTime, hexToRgba } from './utils.js';

/* ---------------------------------------------------------------------- */
/*  Tuning                                                                 */
/* ---------------------------------------------------------------------- */
const EYE_STAND = 1.64, EYE_CROUCH = 1.06, H_STAND = 1.80, H_CROUCH = 1.18, R_PLAYER = 0.3;
const BASE_FOV = 76, SPRINT_FOV = 1.085;
const REGEN_DELAY = 4.2, REGEN_RATE = 24;
const WAVE_COUNT = 8;
const STREAK_DEFS = { uav: { at: 3, name: 'TACTICAL UAV', key: 'Z' }, airstrike: { at: 5, name: 'STRAFING RUN', key: 'X' }, gunship: { at: 7, name: 'VANGUARD GUNSHIP', key: 'V' } };

const WAVES = [
  { assault: 5 },
  { assault: 4, scout: 2 },
  { assault: 5, scout: 2, marksman: 1 },
  { assault: 5, scout: 2, marksman: 1, bruiser: 1 },
  { assault: 6, scout: 2, marksman: 1, bruiser: 2 },
  { assault: 7, scout: 3, marksman: 1, bruiser: 1 },
  { assault: 7, scout: 4, marksman: 2, bruiser: 1 },
  { assault: 8, scout: 4, marksman: 2, bruiser: 2 },
];
const WAVE_TAGS = ['FIRST CONTACT', 'PROBING ATTACK', 'PRESSURE RISING', 'BREACH TEAMS', 'CROSSFIRE', 'SIEGE TACTICS', 'ONSLAUGHT', 'LAST STAND'];

export const DIFFICULTIES = {
  recruit: { id: 'recruit', label: 'RECRUIT', tag: 'FORGIVING', desc: 'Slower reactions, wider enemy spread, fewer hostiles. 3 respawns.', enemyHp: 0.8, enemyDamage: 0.62, enemySpread: 1.65, enemyReaction: 1.45, countMod: -1, lives: 4, scoreMult: 0.85 },
  regular: { id: 'regular', label: 'REGULAR', tag: 'STANDARD', desc: 'The intended fight. Trained hostiles, 2 respawns, full score.', enemyHp: 1.0, enemyDamage: 1.0, enemySpread: 1.12, enemyReaction: 1.0, countMod: 0, lives: 3, scoreMult: 1.0 },
  veteran: { id: 'veteran', label: 'VETERAN', tag: 'BRUTAL', desc: 'Deadly accurate, fast-reacting enemies with extra bodies. 1 respawn. +35% score.', enemyHp: 1.25, enemyDamage: 1.4, enemySpread: 0.72, enemyReaction: 0.66, countMod: 1, lives: 2, scoreMult: 1.35 },
};

const RANKS = [[0, 'E1'], [700, 'E2'], [1500, 'E3'], [2600, 'E4'], [4000, 'E5'], [5800, 'E6'], [8000, 'E7'], [11000, 'E8'], [15000, 'O1'], [21000, 'O2'], [28000, 'O3']];
const BEST_KEY = 'voxelstrike.best.v2', SETTINGS_KEY = 'voxelstrike.settings.v1';
const FEED_ICONS = { ar: '▸', smg: '»', shotgun: '▸', sniper: '⌖', frag: '✸', barrel: '✸', airstrike: '✈', gunship: '✈', explosion: '✸' };

/* ====================================================================== */
/*  GAME                                                                   */
/* ====================================================================== */
export class Game {
  constructor() {
    this.app = document.getElementById('app');
    this.canvas = document.getElementById('game-canvas');
    this.state = 'loading';
    this.textures = null;
    this.rigs = {};
    this.enemies = [];
    this.grenades = [];
    this.timedExplosions = [];
    this.arsenal = [];
    this.diffs = DIFFICULTIES;
    this.selectedWeapon = 0;
    this.selectedDiff = 'regular';
    this.best = null;
    this.settings = { sensitivity: 1, volume: 0.72, invertY: false };
    this.mouseSensCache = 1;
    this.boundLoop = this.loop.bind(this);
    this._v1 = new THREE.Vector3(); this._v2 = new THREE.Vector3(); this._v3 = new THREE.Vector3();
    this._cached = {};
    this.init().catch((err) => { console.error(err); this.showFatal(err); });
  }

  el(id) { return document.getElementById(id); }
  wait(ms) { return new Promise((r) => setTimeout(r, ms)); }
  async loadStep(label, pct) {
    const s = this.el('load-status'), f = this.el('load-fill');
    if (s) s.textContent = label; if (f) f.style.width = pct + '%';
    await this.wait(40);
  }

  /* ================================================================== */
  /*  BOOTSTRAP                                                          */
  /* ================================================================== */
  async init() {
    this.cacheEls();
    this.loadSettings();
    this.loadBest();
    this.setupRenderer();
    await this.loadStep('GENERATING VOXEL TERRAIN…', 14);
    this.world = new VoxelWorld();
    buildArena(this.world);
    await this.loadStep('MESHING DUSTLINE OUTPOST…', 34);
    this.scene.add(this.world.group);
    this.world.initMeshes();
    await this.loadStep('LIGHTING THE OUTPOST…', 52);
    this.setupAtmosphere();
    this.textures = makeEffectTextures();
    this.setupWorldLights();
    await this.loadStep('SYNTHESISING AUDIO ENGINE…', 66);
    this.audio = new AudioSys(); this.audio.volume = this.settings.volume;
    this.effects = new Effects(this.scene, this.world, this.textures);
    await this.loadStep('CALIBRATING ARSENAL…', 80);
    this.setupViewModels();
    this.groundWaypoints = MAP_INFO.waypoints.filter((w) => w.y <= 1.2);
    this.upperWaypoints = MAP_INFO.waypoints.filter((w) => w.y > 1.2);
    this.buildRadarBase();
    await this.loadStep('BRIEFING OPERATOR…', 92);
    this.buildMenuUI();
    this.bindEvents();
    this.populateMenuRecord();
    this.showOnlyScreen('screen-menu');
    this.state = 'menu'; this.app.dataset.state = 'menu';
    this.menuT = 0; this.realTime = 0; this.time = 0;
    this.updateMenuCamera(0);
    await this.loadStep('READY FOR DEPLOYMENT', 100);
    await this.wait(280);
    this.lastFrame = performance.now();
    requestAnimationFrame(this.boundLoop);
  }

  cacheEls() {
    const ids = ['hud', 'radar-mode', 'radar-canvas', 'radar-coords', 'compass-canvas', 'heading-deg', 'obj-text', 'hud-wave', 'hud-hostiles', 'hud-timer',
      'rank-code', 'score-val', 'best-val', 'streak-val', 'streak-next', 'streak-slots', 'killfeed', 'crosshair', 'hitmarker', 'score-popups', 'hit-dirs', 'enemy-markers',
      'health-state', 'health-fill', 'health-num', 'lives-pips', 'stance-readout', 'regen-readout', 'weapon-slots', 'weapon-class', 'weapon-name', 'weapon-mode',
      'ammo-mag', 'ammo-reserve', 'ammo-label', 'reload-wrap', 'reload-fill', 'reload-text', 'grenade-count', 'ads-readout', 'announce', 'announce-kicker', 'announce-title', 'announce-sub',
      'streak-toast', 'toast-kicker', 'toast-text', 'toast-key', 'kill-banner', 'kill-banner-top', 'kill-banner-main', 'kill-banner-sub', 'lock-hint', 'hud-hints',
      'fx-damage', 'fx-hitflash', 'fx-scope', 'fx-respawn', 'screen-death', 'death-by', 'respawn-fill', 'respawn-count', 'lives-left',
      'menu-best-score', 'menu-best-wave', 'menu-best-diff', 'weapon-cards', 'weapon-detail', 'difficulty-cards', 'deploy-summary', 'pause-wave', 'pause-score', 'pause-time', 'pause-hostiles',
      'sens-slider', 'sens-val', 'vol-slider', 'vol-val', 'invert-toggle', 'screen-result', 'result-title', 'result-sub', 'result-eyebrow', 'record-badge', 'res-score', 'res-kills', 'res-headshots', 'res-accuracy',
      'res-time', 'res-streak', 'res-waves', 'res-diff', 'res-deaths', 'screen-touch', 'webgl-error', 'screen-manual', 'screen-pause', 'screen-loadout', 'screen-menu', 'screen-loading'];
    this.$ = {}; for (const id of ids) this.$[id] = this.el(id);
    this.ammoNums = this.$['ammo-mag'].parentElement;
    this.vitalsBar = this.$['health-fill'].parentElement;
    this.screens = ['screen-loading', 'screen-menu', 'screen-loadout', 'screen-pause', 'screen-result'];
    this.radarCtx = this.$['radar-canvas'].getContext('2d');
    this.compassCtx = this.$['compass-canvas'].getContext('2d');
    this.streakButtons = [...document.querySelectorAll('.streak-slot')];
    this.pipEls = [...document.querySelectorAll('.streak-pips i')];
  }

  showFatal(err) {
    const e = this.el('webgl-error'); if (e) { e.classList.remove('hidden'); e.querySelector('p').textContent = 'VOXEL STRIKE could not start: ' + (err?.message || err); }
  }

  loadSettings() {
    try { const s = JSON.parse(localStorage.getItem(SETTINGS_KEY) || 'null'); if (s) Object.assign(this.settings, s); } catch (e) { /* ignore */ }
  }
  saveSettings() { try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(this.settings)); } catch (e) { /* ignore */ } }
  loadBest() { try { this.best = JSON.parse(localStorage.getItem(BEST_KEY) || 'null'); } catch (e) { this.best = null; } }
  saveBest(b) { try { localStorage.setItem(BEST_KEY, JSON.stringify(b)); } catch (e) { /* ignore */ } }

  /* ================================================================== */
  /*  RENDERER / WORLD / SKY                                             */
  /* ================================================================== */
  setupRenderer() {
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, powerPreference: 'high-performance', stencil: false });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.autoClear = false;
    this.renderer.setClearColor(0x0a0d0f, 1);
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog(0xdcb88f, 42, 138);
    this.camera = new THREE.PerspectiveCamera(BASE_FOV, window.innerWidth / window.innerHeight, 0.05, 420);
    this.camera.rotation.order = 'YXZ';
    this.weaponScene = new THREE.Scene();
    this.weaponCamera = setupViewModelScene(this.weaponScene, window.innerWidth / window.innerHeight);
    this.weaponRoot = new THREE.Group(); this.weaponRoot.name = 'weapon-root';
    this.weaponScene.add(this.weaponRoot);
  }

  setupAtmosphere() {
    // Glorious low-sun desert sky
    const sunDir = new THREE.Vector3(-0.58, 0.46, 0.48).normalize();
    this.sunDir = sunDir;
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: {
        cTop: { value: new THREE.Color(0x3c72a8) }, cHorizon: { value: new THREE.Color(0xf2c690) },
        cHaze: { value: new THREE.Color(0xe7b783) }, sunDir: { value: sunDir },
      },
      vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform vec3 cTop; uniform vec3 cHorizon; uniform vec3 cHaze; uniform vec3 sunDir; varying vec3 vDir;
        void main(){
          vec3 d = normalize(vDir);
          float h = max(d.y, 0.0);
          vec3 col = mix(cHorizon, cTop, pow(h, 0.52));
          float s = max(dot(d, sunDir), 0.0);
          col += vec3(1.0, 0.55, 0.26) * pow(s, 6.0) * 0.34;
          col += vec3(1.0, 0.82, 0.58) * pow(s, 90.0) * 0.7;
          col += vec3(1.0, 0.95, 0.82) * smoothstep(0.9994, 0.99975, s) * 2.2;
          col = mix(col, cHaze, (1.0 - smoothstep(0.0, 0.16, h)) * 0.45);
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    const sky = new THREE.Mesh(new THREE.SphereGeometry(300, 32, 18), skyMat);
    sky.frustumCulled = false; sky.renderOrder = -10; this.scene.add(sky);

    // Sun & fill
    const sun = new THREE.DirectionalLight(0xffd2a0, 3.0);
    sun.position.copy(sunDir).multiplyScalar(86); sun.target.position.set(0, 2, 0);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    const sc = sun.shadow.camera; sc.left = -54; sc.right = 54; sc.top = 54; sc.bottom = -54; sc.near = 8; sc.far = 170;
    sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.035;
    this.scene.add(sun); this.scene.add(sun.target); this.sun = sun;
    const hemi = new THREE.HemisphereLight(0xa8c9e8, 0x9b7352, 1.25); this.scene.add(hemi);
    const bounce = new THREE.DirectionalLight(0xffb680, 0.32); bounce.position.set(40, 14, -30); this.scene.add(bounce);

    // Distant blocky mesas for skyline depth
    const mesaMat = [0x8d6e59, 0x7e604e, 0x9a7a63, 0x715646].map((c) => new THREE.MeshLambertMaterial({ color: c }));
    const mesas = [
      [-68, -24, 30, 26, 22, 0], [-56, 36, 26, 18, 24, 1], [68, -32, 34, 30, 24, 2], [62, 30, 24, 20, 26, 3],
      [-8, -76, 54, 24, 20, 1], [12, 78, 48, 19, 18, 0], [-82, 8, 24, 32, 18, 2], [86, 4, 26, 24, 20, 3],
    ];
    for (const [mx, mz, w, h, d, mi] of mesas) {
      const g = new THREE.Group();
      const b1 = new THREE.Mesh(new THREE.BoxGeometry(w, h * 0.55, d), mesaMat[mi]); b1.position.y = h * 0.275;
      const b2 = new THREE.Mesh(new THREE.BoxGeometry(w * 0.72, h * 0.32, d * 0.74), mesaMat[(mi + 1) % 4]); b2.position.set(w * 0.06, h * 0.55 + h * 0.16, d * 0.03);
      const b3 = new THREE.Mesh(new THREE.BoxGeometry(w * 0.36, h * 0.24, d * 0.45), mesaMat[(mi + 2) % 4]); b3.position.set(-w * 0.1, h * 0.87 + h * 0.12, -d * 0.06);
      g.add(b1, b2, b3); g.position.set(mx, 0, mz); this.scene.add(g);
    }
    // A ribbon of god-rays? (subtle sun-side sprite glow is handled by the sky shader)

    // Drifting dust motes
    const N = 240, pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) { pos[i * 3] = rand(-36, 36); pos[i * 3 + 1] = rand(1.2, 15); pos[i * 3 + 2] = rand(-36, 36); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.dust = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xffe8c4, size: 0.085, transparent: true, opacity: 0.5, depthWrite: false, sizeAttenuation: true }));
    this.dust.frustumCulled = false; this.scene.add(this.dust);
  }

  setupWorldLights() {
    this.worldLightObjs = [];
    for (const L of this.world.pointLights || []) {
      const pl = new THREE.PointLight(L.color, L.intensity * 1.25, L.distance, 1.8);
      pl.position.set(L.x, L.y, L.z); this.scene.add(pl); this.worldLightObjs.push(pl);
      const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.textures.glow, color: L.color, transparent: true, opacity: 0.34, blending: THREE.AdditiveBlending, depthWrite: false }));
      spr.position.set(L.x, L.y, L.z); spr.scale.set(2.1, 2.1, 2.1); this.scene.add(spr); this.worldLightObjs.push(spr);
    }
  }

  buildRadarBase() {
    const tm = this.world.getTopMap(-36, 36, -36, 36);
    const S = 4, c = document.createElement('canvas'); c.width = tm.cols * S; c.height = tm.rows * S;
    const ctx = c.getContext('2d');
    for (let r = 0; r < tm.rows; r++) for (let q = 0; q < tm.cols; q++) {
      const t = tm.topType[r * tm.cols + q], h = tm.topY[r * tm.cols + q];
      const def = BLOCKS[t];
      if (!def) continue;
      const br = clamp(0.36 + h * 0.042, 0.3, 0.92);
      const rr = Math.round(((def.top >> 16) & 255) * 0.62 + 46), gg = Math.round(((def.top >> 8) & 255) * 0.7 + 54), bb = Math.round((def.top & 255) * 0.74 + 60);
      ctx.fillStyle = `rgb(${Math.min(255, rr * br + 9)},${Math.min(255, gg * br + 13)},${Math.min(255, bb * br + 16)})`;
      ctx.fillRect(q * S, r * S, S, S);
      if (h >= 4) { ctx.fillStyle = 'rgba(255,255,255,0.055)'; ctx.fillRect(q * S, r * S, S, 1); }
    }
    // fine grid
    ctx.strokeStyle = 'rgba(120, 220, 220, 0.07)'; ctx.lineWidth = 1;
    for (let i = 0; i <= 73; i += 6) { ctx.beginPath(); ctx.moveTo(i * S, 0); ctx.lineTo(i * S, c.height); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, i * S); ctx.lineTo(c.width, i * S); ctx.stroke(); }
    this.radarBase = c;
  }

  setupViewModels() {
    for (const w of WEAPONS) {
      const rig = buildViewModel(w.id, this.textures.flash);
      rig.root.visible = false;
      this.weaponRoot.add(rig.root);
      // remember base local transforms for animated sub-parts
      rig.base = {};
      for (const key of ['mag', 'pump', 'bolt']) {
        const obj = rig[key]; if (obj) rig.base[key] = { x: obj.position.x, y: obj.position.y, z: obj.position.z, rx: obj.rotation.x, ry: obj.rotation.y, rz: obj.rotation.z };
      }
      this.rigs[w.id] = rig;
    }
    this.muzzleFlashTime = 0;
    // Shell casings (weapon scene)
    this.shells = [];
    const shellMat = new THREE.MeshLambertMaterial({ color: 0xd8a846, emissive: 0x4a2f08, emissiveIntensity: 0.5 });
    for (let i = 0; i < 7; i++) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.014, 0.045), shellMat); m.visible = false; this.weaponScene.add(m);
      this.shells.push({ mesh: m, alive: false, vel: new THREE.Vector3(), spin: new THREE.Vector3(), life: 0 });
    }
    this.shellCursor = 0;
  }

  /* ================================================================== */
  /*  MENU / LOADOUT UI                                                  */
  /* ================================================================== */
  buildMenuUI() {
    const cards = this.$['weapon-cards'];
    cards.innerHTML = '';
    WEAPONS.forEach((w, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'wcard'; b.dataset.index = i;
      b.innerHTML = `<div class="wc-top"><span class="wc-slot">SLOT 0${w.slot}</span><span class="wc-tag">${w.tag}</span></div>
        <div class="wc-top" style="margin-top:2px"><b></b></div>
        <div class="wc-art">${w.icon}</div>
        <div class="wc-name"><b>${w.name}</b><small>${w.cls}</small></div>`;
      // reorder small overlay so the tag doesn't collide with slot
      b.querySelector('.wc-top').innerHTML = `<span class="wc-slot">SLOT 0${w.slot}</span>`;
      b.querySelectorAll('.wc-top')[1].remove();
      const tag = document.createElement('span'); tag.className = 'wc-tag'; tag.textContent = w.tag; b.appendChild(tag);
      b.addEventListener('click', () => { this.audio.uiClick(); this.selectWeaponCard(i); });
      b.addEventListener('mouseenter', () => this.audio.uiHover());
      cards.appendChild(b);
    });
    this.renderDifficultyCards();
    this.selectWeaponCard(this.selectedWeapon, true);
    this.selectDifficultyCard(this.selectedDiff, true);
    // manual sliders
    const s = this.settings;
    this.$['sens-slider'].value = s.sensitivity; this.$['vol-slider'].value = s.volume; this.$['invert-toggle'].checked = s.invertY;
    this.$['sens-val'].textContent = Number(s.sensitivity).toFixed(2); this.$['vol-val'].textContent = Math.round(s.volume * 100) + '%';
  }

  selectWeaponCard(i, silent = false) {
    this.selectedWeapon = i;
    document.querySelectorAll('.wcard').forEach((c) => c.classList.toggle('selected', +c.dataset.index === i));
    const w = WEAPONS[i];
    const bar = (label, v) => `<div class="stat-row"><span>${label}</span><i><b style="width:${v}%"></b></i><em>${v}</em></div>`;
    const dmg = w.pellets > 1 ? `${w.pellets}×${w.damage}` : w.damage;
    const fallPct = clamp(w.falloffEnd / 100, 0.3, 1) * 100;
    const softPct = clamp(w.falloffStart / w.falloffEnd, 0.05, 0.95) * 100;
    const tipMap = {
      ar: 'Anchor medium lanes. Fire in 4–6 round bursts so the recoil pattern resets, and use the red-dot sight for 25m+ fights.',
      smg: 'Own the interiors and alley ring. Your first 10 metres are lethal — stay moving, pre-aim corners and reload behind hard cover.',
      shotgun: 'Aim down sights to tighten the nine-pellet cone. One-shot range ends near six metres; use alleys, doorways and the warehouse.',
      sniper: 'Right mouse raises a 4× optic with a breathing sway. Stand still or crouch before the trigger pull; swap to the SMG if they close in.',
    };
    const fallMinPct = Math.round(w.falloffMin * 100);
    this.$['weapon-detail'].innerHTML = `
      <div class="wd-head"><div><small>${w.cls} // SLOT 0${w.slot}</small><h3>${w.name}</h3></div><span class="wd-role">${w.tag}</span></div>
      <div class="wd-art">${w.icon}</div>
      <p class="wd-desc">${w.desc}</p>
      <div class="wd-stats">${bar('DAMAGE', w.stats.damage)}${bar('FIRE RATE', w.stats.fireRate)}${bar('RANGE', w.stats.range)}${bar('HANDLING', w.stats.handling)}${bar('MAGAZINE', w.stats.mag)}</div>
      <div class="wd-profile">
        <div class="wdp-head"><small>DAMAGE FALLOFF PROFILE</small><b>${w.falloffStart}M → ${w.falloffEnd}M</b></div>
        <div class="wdp-bar"><i class="full"></i><i class="soft" style="width:${softPct.toFixed(1)}%"></i><i class="drop" style="left:${softPct.toFixed(1)}%"></i><i class="min" style="left:${(softPct + (100 - softPct) * (1 - fallMinPct / 100)).toFixed(1)}%"></i></div>
        <div class="wdp-labels"><span>0M</span><span>100%</span><span>${w.falloffStart}M</span><span>${w.falloffEnd}M</span><span>${fallMinPct}% MIN</span></div>
      </div>
      <div class="wd-numbers">
        <div><small>FIRE MODE</small><b>${w.mode}</b></div>
        <div><small>DMG / SHOT</small><b>${dmg}</b></div>
        <div><small>HEADSHOT</small><b>${w.headMult.toFixed(1)}×</b></div>
        <div><small>ADS ZOOM</small><b>${w.zoom.toFixed(2)}×</b></div>
        <div><small>RELOAD</small><b>${w.reload.toFixed(2)}S</b></div>
        <div><small>SWAP</small><b>${w.switchTime.toFixed(2)}S</b></div>
      </div>
      <div class="wd-tip"><small>TACTICAL NOTE</small><p>${tipMap[w.id] || ''}</p></div>`;
    this.refreshDeploySummary(); this.weaponDetailKey = i;
  }

  renderDifficultyCards() {
    const wrap = this.$['difficulty-cards']; wrap.innerHTML = '';
    for (const key of ['recruit', 'regular', 'veteran']) {
      const d = DIFFICULTIES[key];
      const b = document.createElement('button'); b.type = 'button'; b.className = 'dcard' + (key === 'veteran' ? ' warn' : ''); b.dataset.diff = key;
      const lives = `RESPAWNS ${d.lives - 1} · ${d.countMod > 0 ? '+1 HOSTILE' : d.countMod < 0 ? '−1 HOSTILE' : 'STANDARD COUNT'} · SCORE ×${d.scoreMult.toFixed(2)}`;
      b.innerHTML = `<b>${d.label}</b><small>${lives}</small>`;
      b.title = d.desc;
      b.addEventListener('click', () => { this.audio.uiClick(); this.selectDifficultyCard(key); });
      b.addEventListener('mouseenter', () => this.audio.uiHover());
      wrap.appendChild(b);
    }
  }
  selectDifficultyCard(key, silent = false) {
    this.selectedDiff = key;
    document.querySelectorAll('.dcard').forEach((c) => c.classList.toggle('selected', c.dataset.diff === key));
    this.refreshDeploySummary();
  }
  refreshDeploySummary() {
    const w = WEAPONS[this.selectedWeapon], d = DIFFICULTIES[this.selectedDiff];
    if (!w || !d) return;
    this.$['deploy-summary'].innerHTML = `<span>START <b>${w.short}</b></span><span>THREAT <b>${d.label}</b></span><span>WAVES <b>8</b></span><span>LIVES <b>${d.lives}</b></span>`;
  }

  populateMenuRecord() {
    const b = this.best;
    const set = (id, txt) => { this.$[id].textContent = txt; };
    set('menu-best-score', b ? String(b.score).padStart(6, '0') : '000000');
    set('menu-best-wave', b ? `WAVE ${String(b.wave).padStart(2, '0')}` : '—');
    set('menu-best-diff', b && b.difficulty ? (DIFFICULTIES[b.difficulty]?.label || String(b.difficulty).toUpperCase()) + (b.victory ? ' · CLEAR' : '') : '—');
    this.$['best-val'].textContent = b ? String(b.score) : '0';
  }

  showOnlyScreen(id) {
    for (const s of this.screens) this.$[s].classList.toggle('active', s === id);
    this.$['screen-manual'].classList.remove('active');
  }

  openLoadout() {
    this.state = 'loadout'; this.app.dataset.state = 'loadout';
    this.showOnlyScreen('screen-loadout');
  }
  goMenu() {
    this.audio.uiBack(); this.audio.stopGunship();
    this.audio.resume();
    this.rebuildArena();
    this.state = 'menu'; this.app.dataset.state = 'menu';
    this.$['hud'].classList.add('hidden');
    this.$['screen-death'].classList.remove('show');
    this.$['fx-scope'].classList.remove('active');
    this.$['fx-damage'].style.opacity = 0; this.$['fx-hitflash'].style.opacity = 0;
    this.hideWeapon();
    if (document.pointerLockElement) document.exitPointerLock();
    this.showOnlyScreen('screen-menu');
    this.populateMenuRecord();
    this.menuT = 0.6;
  }
  openManual() {
    const from = this.state === 'paused' ? 'paused' : (this.state === 'menu' ? 'menu' : (this.state === 'loadout' ? 'loadout' : null));
    if (!from) return;
    this.manualFrom = from;
    this.audio.resume();
    this.audio.uiClick();
    this.$['screen-manual'].classList.add('active');
  }
  closeManual() {
    this.$['screen-manual'].classList.remove('active');
    this.audio.uiBack(); this.manualFrom = null;
  }
  hideWeapon() { this.weaponRoot.visible = false; for (const w of WEAPONS) if (this.rigs[w.id]) this.rigs[w.id].root.visible = false; }

  /* ================================================================== */
  /*  EVENTS                                                             */
  /* ================================================================== */
  bindEvents() {
    const on = (id, ev, fn) => { const e = this.$[id] || this.el(id); if (e) e.addEventListener(ev, fn); };
    // Primary menu
    on('btn-deploy', 'click', () => { this.audio.resume(); this.audio.uiDeploy(); this.openLoadout(); });
    on('btn-loadout', 'click', () => { this.audio.resume(); this.audio.uiClick(); this.openLoadout(); });
    on('btn-manual', 'click', () => this.openManual());
    on('btn-loadout-back', 'click', () => { this.audio.uiBack(); this.goMenu(); });
    on('loadout-back', 'click', () => { this.audio.uiBack(); this.goMenu(); });
    on('btn-launch', 'click', () => this.startMatch());
    on('manual-close', 'click', () => this.closeManual());
    on('manual-done', 'click', () => this.closeManual());
    on('btn-resume', 'click', () => this.resumeGame());
    on('btn-pause-manual', 'click', () => this.openManual());
    on('btn-restart', 'click', () => { this.audio.uiClick(); this.startMatch(); });
    on('btn-abort', 'click', () => { this.$['screen-pause'].classList.remove('active'); this.goMenu(); });
    on('btn-retry', 'click', () => { this.audio.uiClick(); this.startMatch(); });
    on('btn-result-menu', 'click', () => this.goMenu());
    // Hover ticks for buttons
    document.querySelectorAll('.menu-btn, .deploy-btn, .ghost-btn').forEach((b) => b.addEventListener('mouseenter', () => this.audio.uiHover()));
    // Sliders
    on('sens-slider', 'input', (e) => { this.settings.sensitivity = parseFloat(e.target.value); this.$['sens-val'].textContent = this.settings.sensitivity.toFixed(2); this.saveSettings(); });
    on('vol-slider', 'input', (e) => { this.settings.volume = parseFloat(e.target.value); this.$['vol-val'].textContent = Math.round(this.settings.volume * 100) + '%'; this.audio.setVolume(this.settings.volume); this.saveSettings(); });
    on('invert-toggle', 'change', (e) => { this.settings.invertY = e.target.checked; this.saveSettings(); });
    // Killstreak HUD slots (click works when pointer is available)
    for (const b of this.streakButtons) b.addEventListener('click', () => { if (this.state === 'playing') this.activateStreak(b.dataset.streak); });

    // Keyboard
    window.addEventListener('keydown', (e) => this.onKeyDown(e));
    window.addEventListener('keyup', (e) => this.onKeyUp(e));
    window.addEventListener('blur', () => this.clearInput());
    document.addEventListener('visibilitychange', () => { if (document.hidden && this.state === 'playing') this.pauseGame(); });

    // Pointer lock
    document.addEventListener('pointerlockchange', () => {
      const locked = document.pointerLockElement === this.canvas;
      if (!locked && this.state === 'playing') {
        if (this._resuming) { /* request may still complete */ } else this.pauseGame();
      }
      if (locked) { this.$['lock-hint'].classList.remove('show'); this.audio.resume(); }
    });
    document.addEventListener('pointerlockerror', () => { if (this.state === 'playing') this.$['lock-hint'].classList.add('show'); });

    // Mouse
    this.canvas.addEventListener('mousedown', (e) => this.onMouseDown(e));
    window.addEventListener('mouseup', (e) => this.onMouseUp(e));
    window.addEventListener('mousemove', (e) => this.onMouseMove(e));
    this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    this.canvas.addEventListener('wheel', (e) => this.onWheel(e), { passive: false });
    window.addEventListener('resize', () => this.onResize());
    // Touch / small viewport notice
    this.updateViewportMode();
  }

  updateViewportMode() {
    const coarse = window.matchMedia && window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    const small = window.innerWidth <= 860 || window.innerHeight <= 480;
    const touch = coarse || small;
    this.$['screen-touch'].classList.toggle('active', touch);
    if (touch && this.state === 'playing') this.pauseGame();
  }

  clearInput() {
    if (this.keys) this.keys.clear();
    if (this.inp) { this.inp.fireHeld = false; this.inp.ads = false; this.inp.fireBuffer = 0; this.inp.jumpBuffer = 0; }
  }

  onResize() {
    const w = window.innerWidth, h = window.innerHeight;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    this.renderer.setSize(w, h, false);
    if (this.camera) { this.camera.aspect = w / h; this.camera.updateProjectionMatrix(); }
    if (this.weaponCamera) { this.weaponCamera.aspect = w / h; this.weaponCamera.updateProjectionMatrix(); }
    this.updateViewportMode();
  }

  onKeyDown(e) {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) {
      if (e.code === 'Escape') e.target.blur();
      return;
    }
    const code = e.code;
    // Manual overlay handling
    if (this.$['screen-manual'].classList.contains('active')) {
      if (code === 'Escape') { e.preventDefault(); this.closeManual(); }
      return;
    }
    if (code === 'Escape') {
      e.preventDefault();
      if (this.state === 'playing') this.pauseGame();
      else if (this.state === 'paused') this.resumeGame();
      else if (this.state === 'loadout') this.goMenu();
      return;
    }
    if (this.state === 'loadout' && code === 'Enter') { e.preventDefault(); this.startMatch(); return; }
    if (this.state === 'result' && code === 'KeyR') { this.startMatch(); return; }
    if (this.state !== 'playing' && this.state !== 'dead') return;

    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(code)) e.preventDefault();
    if (e.repeat) { return; }
    this.keys.add(code);
    if (this.state !== 'playing' || !this.player?.alive) return;
    if (code === 'Space') this.inp.jumpBuffer = 0.12;
    if (code === 'KeyR') this.startReload();
    if (code === 'KeyG') this.throwGrenade();
    if (code === 'KeyC') this.crouchToggle = !this.crouchToggle;
    if (code === 'KeyQ') this.switchWeapon((this.weaponIndex + 3) % WEAPONS.length);
    if (code === 'KeyE') this.switchWeapon((this.weaponIndex + 1) % WEAPONS.length);
    if (code === 'Digit1') this.switchWeapon(0);
    if (code === 'Digit2') this.switchWeapon(1);
    if (code === 'Digit3') this.switchWeapon(2);
    if (code === 'Digit4') this.switchWeapon(3);
    if (code === 'KeyZ') this.activateStreak('uav');
    if (code === 'KeyX') this.activateStreak('airstrike');
    if (code === 'KeyV') this.activateStreak('gunship');
  }
  onKeyUp(e) { if (this.keys) this.keys.delete(e.code); }

  requestLock() {
    if (!this.canvas.requestPointerLock) return;
    if (window.matchMedia && window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;
    try {
      const p = this.canvas.requestPointerLock();
      if (p && p.catch) p.catch(() => { if (this.state === 'playing') this.$['lock-hint'].classList.add('show'); });
    } catch (err) { if (this.state === 'playing') this.$['lock-hint'].classList.add('show'); }
  }

  onMouseDown(e) {
    if (this.state !== 'playing' || !this.inp) return;
    if (e.target !== this.canvas) return;
    if (document.pointerLockElement !== this.canvas) {
      // First click captures the mouse; it should not also fire.
      this.requestLock();
      return;
    }
    if (!this.player?.alive) return;
    if (e.button === 0) { this.inp.fireHeld = true; this.inp.fireBuffer = 0.22; }
    if (e.button === 2) { this.inp.ads = true; }
    if (e.button === 1) { e.preventDefault(); this.throwGrenade(); }
  }
  onMouseUp(e) {
    if (!this.inp) return;
    if (e.button === 0) this.inp.fireHeld = false;
    if (e.button === 2) this.inp.ads = false;
  }
  onMouseMove(e) {
    if (this.state !== 'playing' || document.pointerLockElement !== this.canvas || !this.player?.alive) return;
    const dx = e.movementX || 0, dy = e.movementY || 0;
    // Guard against occasional huge jumps from some browsers
    if (Math.abs(dx) > 500 || Math.abs(dy) > 500) return;
    const g = this.gun, w = this.currentDef();
    const zoom = w ? w.zoom : 1;
    const adsMul = lerp(1, 0.42 + 0.58 / zoom, smoothstep(g.adsT));
    const sens = 0.00215 * this.settings.sensitivity * adsMul;
    this.player.yaw -= dx * sens;
    this.player.pitch -= dy * sens * (this.settings.invertY ? -1 : 1);
    this.player.pitch = clamp(this.player.pitch, -1.46, 1.46);
    g.mouseSwayX += dx; g.mouseSwayY += dy;
  }
  onWheel(e) {
    if (this.state !== 'playing') return;
    e.preventDefault();
    if (document.pointerLockElement !== this.canvas) return;
    const dir = e.deltaY > 0 ? 1 : -1;
    this.switchWeapon((this.weaponIndex + dir + WEAPONS.length) % WEAPONS.length);
  }

  /* ================================================================== */
  /*  MATCH LIFECYCLE                                                    */
  /* ================================================================== */
  rebuildArena() {
    for (const e of this.enemies) this.disposeEnemyModel(e);
    this.enemies.length = 0;
    buildArena(this.world);
    this.world.initMeshes();
    this.buildRadarBase();
    this.effects.reset();
    this.mapDirty = false;
  }
  disposeEnemyModel(e) {
    if (!e || !e.model) return;
    this.scene.remove(e.model);
    e.model.traverse((o) => {
      if (o.isMesh) { o.geometry?.dispose?.(); if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose?.()); else o.material?.dispose?.(); }
      if (o.isSprite) o.material?.dispose?.();
    });
  }

  startMatch() {
    this.audio.resume(); this.audio.uiDeploy();
    this.$['screen-manual'].classList.remove('active');
    // fresh arena every operation
    this.rebuildArena();
    this.mapDirty = false;
    this.diff = DIFFICULTIES[this.selectedDiff];
    this.resetMatchState();
    this.showOnlyScreen(null);
    this.$['hud'].classList.remove('hidden');
    this.$['screen-death'].classList.remove('show');
    this.$['fx-respawn'].style.opacity = '0';
    this.$['lock-hint'].classList.remove('show');
    this.app.dataset.state = 'playing';
    this.state = 'playing';
    this.audio.resume();
    this.lastFrame = performance.now();
    // capture pointer as part of the deploy click (requested last, still in the gesture)
    this._lockPending = true;
    this.requestLock();
  }

  resetMatchState() {
    const spawn = MAP_INFO.playerSpawn;
    this.time = 0; this.accum = 0; this.lastFrame = performance.now();
    this.score = 0; this.streak = 0; this.killChain = 0; this.lastKillTime = -99;
    this.rewards = { uav: false, airstrike: false, gunship: false };
    this.streakAwarded = { uav: false, airstrike: false, gunship: false };
    this.uavUntil = 0; this.uavNextPing = 0; this.gunshipUntil = 0; this.gunshipNextShot = 0; this.airstrikeActiveUntil = 0;
    this.wave = 0; this.nextWave = 1; this.waveState = 'intermission'; this.intermissionT = 3.8; this.waveQueue = []; this.aliveCap = 4; this.spawnTimer = 0; this.wavesCleared = 0;
    this.endAt = 0; this.endVictory = false; this.pendingDefeat = false;
    this.timedExplosions.length = 0;
    for (const gr of this.grenades) this.scene.remove(gr.mesh);
    this.grenades.length = 0; this.pendingThrows = [];
    if (this.jetModel) this.jetModel.visible = false;
    if (this.gunshipModel) this.gunshipModel.visible = false;
    this.mapDirty = false; this.hitFlash = 0; this.shake = 0; this.scopeOn = false;
    this.announceUntil = 0; this.toastUntil = 0; this.hitUntil = 0; this.killBannerUntil = 0;
    this.endAnnounced = false; this.airstrikeJet = null; this.jetLockUntil = 0; this.gunshipLockUntil = 0;
    this.gunshipPlaneActive = false; this.orbitA = 0.5;
    this.stats = { shots: 0, hits: 0, kills: 0, headshots: 0, deaths: 0, grenadeKills: 0, streakKills: 0, time: 0, score: 0, bestStreak: 0 };
    this._pipTotal = this.diff.lives;
    this.crouchToggle = false;
    this.player = {
      pos: new THREE.Vector3(spawn.x, spawn.y, spawn.z), vel: new THREE.Vector3(), yaw: spawn.yaw || 0, pitch: 0,
      onGround: true, crouching: false, currentHeight: H_STAND, eye: EYE_STAND, camY: spawn.y + EYE_STAND,
      sprinting: false, sprintT: 0, health: 100, maxHealth: 100, lastDamageTime: -99, alive: true, lives: this.diff.lives,
      spawnProtection: 2.2, stepDist: 0, bobPhase: 0, bobAmt: 0, landDip: 0, deadT: 0, strafeInput: 0,
      eyePos() { return { x: this.pos.x, y: this.pos.y + (this.crouching ? 1.06 : 1.64), z: this.pos.z }; },
    };
    this.inp = { fireHeld: false, ads: false, fireBuffer: 0, jumpBuffer: 0 };
    this.keys = new Set();
    this.weaponIndex = clamp(this.selectedWeapon, 0, WEAPONS.length - 1);
    this.arsenal = WEAPONS.map((d) => ({ def: d, mag: d.mag, reserve: d.reserve }));
    this.gun = {
      fireCooldown: 0, fireBuffer: 0, bloom: 0, lastShotTime: -99, recoilIndex: 0, recoilPitch: 0, recoilYaw: 0, recoilRecoverDelay: 0,
      reloading: false, reloadT: 0, reloadDur: 0, reloadEmpty: false,
      adsT: 0, kick: 0, flashT: 0, cycleT: 0, lowerT: 0, switchT: 0, switchPhase: 'idle', switching: false, pendingIndex: -1,
      throwT: 0, throwSpawned: true, mouseSwayX: 0, mouseSwayY: 0, lookIdleX: 0, extraSpread: 0, bobTime: 0,
    };
    this.clearEnemies();
    this.weaponRoot.visible = true;
    this.setWeaponRig(this.weaponIndex);
    // HUD static bits
    this.$['grenade-count'].textContent = '3'; this.player.grenades = 3;
    this.$['hud-hints'].classList.remove('fade'); this.hintsHideAt = 14;
    this.$['fx-scope'].classList.remove('active');
    for (const p of this.$['enemy-markers'].children) p.classList.add('hidden');
    this.$['killfeed'].innerHTML = ''; this.$['score-popups'].innerHTML = ''; this.$['hit-dirs'].innerHTML = '';
    this.cache = {};
    this.updateLivesPips(); this.buildWeaponSlots();
    this.syncCamera(0.016, true);
    this.announce('SECTOR 07 // DUSTLINE OUTPOST', 'HOLD THE SECTOR', 'WAVE 01 INBOUND IN 4 SECONDS', '', 3.2);
  }

  clearEnemies() {
    for (const e of this.enemies) this.disposeEnemyModel(e);
    this.enemies.length = 0;
  }

  pauseGame() {
    if (this.state !== 'playing') return;
    this.state = 'paused'; this.app.dataset.state = 'paused';
    this.clearInput();
    if (document.pointerLockElement) document.exitPointerLock();
    this.$['lock-hint'].classList.remove('show');
    this.$['pause-wave'].textContent = `${String(Math.max(1, this.wave)).padStart(2, '0')} / 0${WAVE_COUNT}`;
    this.$['pause-score'].textContent = this.score.toLocaleString('en-US');
    this.$['pause-time'].textContent = formatTime(this.time);
    this.$['pause-hostiles'].textContent = String(this.aliveHostileCount()).padStart(2, '0');
    this.showOnlyScreen('screen-pause');
  }
  resumeGame() {
    if (this.state !== 'paused') return;
    this.audio.uiClick(); this.audio.resume();
    this.showOnlyScreen(null);
    this.state = 'playing'; this.app.dataset.state = 'playing';
    this.lastFrame = performance.now(); this.clearInput();
    this.requestLock();
  }

  /* ================================================================== */
  /*  MAIN LOOP                                                          */
  /* ================================================================== */
  loop(now) {
    requestAnimationFrame(this.boundLoop);
    let dt = (now - this.lastFrame) / 1000; this.lastFrame = now;
    if (!(dt > 0)) dt = 0.016; dt = Math.min(dt, 0.05);
    this.realTime += dt;
    if (this.state === 'menu' || this.state === 'loadout') {
      this.menuT += dt; this.updateMenuCamera(dt);
      if (this.effects) this.effects.update(dt * 0.25);
    } else if (this.state === 'playing' || this.state === 'dead') {
      this.update(dt);
    } else if (this.state === 'paused' || this.state === 'result') {
      // gently animate particles but freeze gameplay
      if (this.effects && this.state === 'result') this.effects.update(dt * 0.4);
    }
    this.render();
  }

  updateMenuCamera(dt) {
    const t = this.menuT;
    const ang = 0.64 + Math.sin(t * 0.055) * 0.42;
    const r = 43;
    this.camera.fov = 52; this.camera.updateProjectionMatrix();
    this.camera.position.set(Math.cos(ang) * r, 17.5 + Math.sin(t * 0.13) * 1.3, Math.sin(ang) * r + 2);
    this.camera.rotation.set(0, 0, 0);
    this.camera.lookAt(0, 4.2, 1.5);
    this.dust && (this.dust.rotation.y = t * 0.008);
  }

  render() {
    if (!this.renderer) return;
    this.renderer.clear();
    this.renderer.render(this.scene, this.camera);
    if (this.state === 'playing' && this.weaponRoot.visible) {
      this.renderer.clearDepth();
      this.renderer.render(this.weaponScene, this.weaponCamera);
    }
  }

  update(dt) {
    this.time += dt;
    if (this.state === 'playing') this.stats.time = this.time;
    // timers tied to real game time
    this.inp.fireBuffer = Math.max(0, this.inp.fireBuffer - dt);
    this.inp.jumpBuffer = Math.max(0, this.inp.jumpBuffer - dt);
    this.hitFlash = Math.max(0, this.hitFlash - dt * 2.2);
    this.shake = Math.max(0, this.shake - dt * (1.6 + this.shake * 2.2));

    if (this.state === 'playing' && this.player.alive) this.updatePlayer(dt);
    if (this.player && this.state === 'dead') this.updateDead(dt);
    this.syncCamera(dt, false);
    if (this.state === 'playing' && this.player.alive) {
      this.updateWeapon(dt);
      this.updateGrenades(dt);
    }
    this.updateTimedExplosions();
    this.updateEnemies(dt);
    this.updateWaves(dt);
    this.updateStreaks(dt);
    this.updateAirstrikeVisuals(dt);
    this.updateGunshipVisuals(dt);
    this.world.flushDirty();
    this.effects.update(dt);
    this.dust && (this.dust.rotation.y += dt * 0.008);
    // Announcer / kill banners / toasts
    if (this.announceUntil && this.time > this.announceUntil) { this.announceUntil = 0; this.$['announce'].classList.remove('show'); }
    if (this.toastUntil && this.time > this.toastUntil) { this.toastUntil = 0; this.$['streak-toast'].classList.remove('show'); }
    if (this.killBannerUntil && this.time > this.killBannerUntil) { this.killBannerUntil = 0; this.$['kill-banner'].classList.remove('show'); }
    if (this.hintsHideAt && this.time > this.hintsHideAt) { this.hintsHideAt = 0; this.$['hud-hints'].classList.add('fade'); }
    this.updateHUD(dt);
  }

  /* ================================================================== */
  /*  PLAYER                                                             */
  /* ================================================================== */
  updatePlayer(dt) {
    const p = this.player, g = this.gun, w = this.currentDef(), world = this.world, keys = this.keys;
    // --- Stance ---
    const wantCrouch = keys.has('ControlLeft') || keys.has('ControlRight') || keys.has('KeyC') || this.crouchToggle;
    if (wantCrouch && !p.crouching) { p.crouching = true; p.currentHeight = H_CROUCH; }
    else if (!wantCrouch && p.crouching) {
      if (!world.collides(p.pos.x, p.pos.y, p.pos.z, R_PLAYER, H_STAND + 0.02)) { p.crouching = false; p.currentHeight = H_STAND; }
    }
    // --- Movement input (WASD + Arrow keys agree) ---
    const fwd = ((keys.has('KeyW') || keys.has('ArrowUp')) ? 1 : 0) - ((keys.has('KeyS') || keys.has('ArrowDown')) ? 1 : 0);
    const str = ((keys.has('KeyD') || keys.has('ArrowRight')) ? 1 : 0) - ((keys.has('KeyA') || keys.has('ArrowLeft')) ? 1 : 0);
    let wx = 0, wz = 0;
    if (fwd || str) {
      const fx = -Math.sin(p.yaw), fz = -Math.cos(p.yaw), rx = Math.cos(p.yaw), rz = -Math.sin(p.yaw);
      wx = fx * fwd + rx * str; wz = fz * fwd + rz * str;
      const wl = Math.hypot(wx, wz); wx /= wl; wz /= wl;
    }
    const firingIntent = this.inp.fireHeld || this.inp.fireBuffer > 0 || g.fireCooldown > 0;
    const wantSprint = keys.has('ShiftLeft') || keys.has('ShiftRight');
    const canSprint = wantSprint && fwd > 0 && !str && !p.crouching && !this.inp.ads && !g.reloading && !g.switching && g.throwT <= 0 && !firingIntent && p.onGround;
    p.sprinting = canSprint;
    p.sprintT = damp(p.sprintT, canSprint ? 1 : 0, canSprint ? 9 : 13, dt);
    let maxSpeed = p.crouching ? 2.55 : 4.55;
    if (p.sprinting) maxSpeed = 6.55;
    maxSpeed *= w.moveMult;
    const adsE = smoothstep(g.adsT);
    maxSpeed *= lerp(1, w.adsMoveMult, adsE);
    if (g.reloading) maxSpeed *= 0.94;
    if (g.throwT > 0) maxSpeed *= 0.85;
    // Ground movement: acceleration & friction (counter-strafe has weight)
    const air = !p.onGround;
    if (wx !== 0 || wz !== 0) {
      const tvx = wx * maxSpeed, tvz = wz * maxSpeed;
      p.vel.x = damp(p.vel.x, tvx, air ? 4.0 : 12.5, dt);
      p.vel.z = damp(p.vel.z, tvz, air ? 4.0 : 12.5, dt);
    } else {
      p.vel.x = damp(p.vel.x, 0, air ? 1.1 : 10.5, dt);
      p.vel.z = damp(p.vel.z, 0, air ? 1.1 : 10.5, dt);
    }
    // --- Jump ---
    if (this.inp.jumpBuffer > 0 && p.onGround) {
      if (p.crouching) {
        if (!world.collides(p.pos.x, p.pos.y, p.pos.z, R_PLAYER, H_STAND + 0.02)) { p.crouching = false; this.crouchToggle = false; p.currentHeight = H_STAND; }
      }
      if (!p.crouching) {
        p.vel.y = 6.35; p.onGround = false; this.inp.jumpBuffer = 0;
        this.audio.playJump();
      }
    }
    if (!p.onGround) p.vel.y -= 19.5 * dt;
    const wasGround = p.onGround; const fallSpeed = Math.max(0, -p.vel.y);
    const grounded = moveBody(world, p.pos, p.vel, dt, R_PLAYER, p.crouching ? H_CROUCH : H_STAND, !p.crouching);
    if (grounded) {
      if (!wasGround) {
        const k = clamp(fallSpeed / 9, 0, 1);
        p.landDip = Math.min(0.16, -0.03 - k * 0.12);
        if (fallSpeed > 2.0) { this.audio.playLand(0.45 + k * 0.65); this.shake = Math.max(this.shake, 0.06 + k * 0.1); }
      }
      if (p.vel.y < 0) p.vel.y = 0;
      p.onGround = true;
    } else p.onGround = false;
    p.pos.x = clamp(p.pos.x, -34.35, 34.35); p.pos.z = clamp(p.pos.z, -34.35, 34.35);
    // Solid-feeling soldiers: push out of living enemies instead of ghosting through them
    for (const en of this.enemies) {
      if (!en.alive || Math.abs(en.pos.y - p.pos.y) > 1.4) continue;
      const ex = p.pos.x - en.pos.x, ez = p.pos.z - en.pos.z, ed = Math.hypot(ex, ez);
      const minD = 0.64 * Math.max(1, en.size);
      if (ed > 0.001 && ed < minD) {
        const nx = p.pos.x + (ex / ed) * (minD - ed), nz = p.pos.z + (ez / ed) * (minD - ed);
        if (!world.collides(nx, p.pos.y, p.pos.z, R_PLAYER, p.currentHeight)) { p.pos.x = nx; p.pos.z = nz; }
      }
    }
    if (p.pos.y < 0.5) this.respawnPlayer(); // safety net if geometry ever fails
    // Footsteps
    const speed = Math.hypot(p.vel.x, p.vel.z);
    if (p.onGround && speed > 1.1) {
      p.stepDist += speed * dt;
      const stride = p.sprinting ? 2.25 : (p.crouching ? 1.75 : 1.85);
      if (p.stepDist > stride) { p.stepDist = 0; this.audio.playFootstep(p.sprinting, p.crouching); }
    } else p.stepDist = 0;
    p.strafeInput = str;
    p.landDip = damp(p.landDip, 0, 10, dt);
    // Regen
    if (p.health < p.maxHealth && this.time - p.lastDamageTime > REGEN_DELAY) {
      p.health = Math.min(p.maxHealth, p.health + REGEN_RATE * dt);
      if (p.health >= p.maxHealth) p.health = p.maxHealth;
    }
    p.spawnProtection = Math.max(0, p.spawnProtection - dt);
  }

  updateDead(dt) {
    const p = this.player;
    p.deadT += dt;
    this.deathTimer -= dt;
    const total = this.deathTotal || 3.2;
    const remain = Math.max(0, this.deathTimer);
    this.$['respawn-fill'].style.width = `${clamp(remain / total, 0, 1) * 100}%`;
    this.$['respawn-count'].textContent = remain.toFixed(1);
    if (this.deathTimer <= 0) {
      if (p.lives > 0) this.respawnPlayer();
      else this.endMatch(false);
    }
  }

  respawnPlayer() {
    const p = this.player, g = this.gun, world = this.world;
    // pick a player spawn that isn't crawling with hostiles
    let best = MAP_INFO.playerSpawns[0], bestScore = -1;
    for (const sp of MAP_INFO.playerSpawns) {
      let near = 0; for (const e of this.enemies) if (e.alive) near += Math.max(0, 1 - Math.hypot(e.pos.x - sp.x, e.pos.z - sp.z) / 16);
      const score = -near + (sp === MAP_INFO.playerSpawns[0] ? 0.1 : 0);
      if (score > bestScore) { bestScore = score; best = sp; }
    }
    p.pos.set(best.x, best.y, best.z); p.vel.set(0, 0, 0); p.yaw = best.yaw || 0; p.pitch = 0;
    p.alive = true; p.onGround = true; p.crouching = false; this.crouchToggle = false; p.currentHeight = H_STAND; p.eye = EYE_STAND;
    p.camY = p.pos.y + EYE_STAND; p.health = p.maxHealth; p.lastDamageTime = -99; p.spawnProtection = 2.8;
    p.sprinting = false; p.sprintT = 0; p.deadT = 0; p.landDip = 0; p.bobAmt = 0;
    // resupply
    for (const a of this.arsenal) { a.mag = a.def.mag; a.reserve = a.def.reserve; }
    p.grenades = 3; this.$['grenade-count'].textContent = '3';
    Object.assign(g, { fireCooldown: 0, fireBuffer: 0, bloom: 0, recoilPitch: 0, recoilYaw: 0, recoilIndex: 0, reloading: false, adsT: 0, kick: 0, flashT: 0, cycleT: 0, switching: false, switchPhase: 'idle', switchT: 0, lowerT: 0, throwT: 0, pendingIndex: -1, extraSpread: 0 });
    this.inp.fireHeld = false; this.inp.ads = false; this.inp.fireBuffer = 0;
    this.weaponRoot.visible = true; this.setWeaponRig(this.weaponIndex);
    this.$['screen-death'].classList.remove('show');
    this.$['fx-respawn'].style.opacity = '1';
    requestAnimationFrame(() => { this.$['fx-respawn'].style.opacity = '0'; });
    this.app.dataset.state = 'playing'; this.state = 'playing';
    this.hitFlash = 0; this.shake = 0;
    this.streak = 0; this.killChain = 0; this.streakAwarded = { uav: false, airstrike: false, gunship: false };
    this.updateLivesPips();
    this.announce('REINFORCEMENTS', 'OPERATOR REDEPLOYED', 'STREAK RESET — RESUPPLIED AT SOUTH GATE', 'teal', 2.4);
    this.audio.playSting('redeploy');
    this.cache = {};
  }

  /* ---------------------------- camera ---------------------------- */
  syncCamera(dt, snap = false) {
    const p = this.player; if (!p) return;
    const g = this.gun; if (!g) return;
    const w = this.currentDef();
    const eyeTarget = p.crouching ? EYE_CROUCH : EYE_STAND;
    const speed = Math.hypot(p.vel.x, p.vel.z);
    p.bobAmt = damp(p.bobAmt, p.onGround && p.alive ? clamp(speed / 4.6, 0, 1.35) : 0, 9, dt);
    if (p.onGround && speed > 0.5 && p.alive) p.bobPhase += dt * (p.sprinting ? 11.5 : 8.8) * clamp(speed / 4.6, 0.6, 1.45);
    const bobScale = lerp(1, 0.22, smoothstep(g.adsT));
    const bobY = Math.sin(p.bobPhase * 2) * 0.026 * p.bobAmt * bobScale;
    const bobX = Math.sin(p.bobPhase) * 0.02 * p.bobAmt * bobScale;
    // vertical camera smoothing handles stairs/steps
    const dying = !p.alive;
    const deathK = smoothstep(clamp((p.deadT || 0) / 1.15, 0, 1));
    const targetCamY = p.pos.y + eyeTarget;
    if (snap) p.camY = targetCamY;
    else p.camY = damp(p.camY, dying ? p.pos.y + lerp(eyeTarget, 0.28, deathK) : targetCamY, dying ? 4.0 : 16, dt);
    if (p.eye === undefined) p.eye = eyeTarget;
    p.eye = snap ? eyeTarget : damp(p.eye, eyeTarget, 14, dt);
    // shake
    const sh = this.shake;
    const t = this.time;
    const shakePitch = (Math.sin(t * 93.1) + Math.sin(t * 61.3 + 1.7)) * 0.5 * sh * 0.035;
    const shakeYaw = (Math.sin(t * 77.3 + 0.6) + Math.sin(t * 49.9)) * 0.5 * sh * 0.03;
    const shakeRoll = Math.sin(t * 68.7 + 2.1) * sh * 0.03;
    // rotations
    let pitch = p.pitch + g.recoilPitch * DEG + shakePitch;
    let yaw = p.yaw - g.recoilYaw * DEG + Math.cos(p.bobPhase) * 0.0016 * p.bobAmt * bobScale + shakeYaw;
    let roll = -p.strafeInput * 0.012 * (1 - smoothstep(g.adsT) * 0.6) + shakeRoll;
    if (dying) { roll += deathK * 0.7; pitch = lerp(p.pitch, -0.22, deathK) + g.recoilPitch * DEG; }
    this.camera.position.set(p.pos.x + bobX + (dying ? 0 : 0), p.camY + bobY + p.landDip + (dying ? 0 : 0), p.pos.z);
    this.camera.position.x += Math.sin(t * 87.7) * sh * 0.03;
    this.camera.position.y += Math.cos(t * 91.1) * sh * 0.028;
    this.camera.rotation.set(pitch, yaw, roll);
    // FOV: ADS zoom + sprint kick
    if (w && !dying) {
      const ads = smoothstep(g.adsT);
      const target = BASE_FOV / lerp(1, w.zoom, ads) * (1 + (SPRINT_FOV - 1) * smoothstep(p.sprintT) * (1 - ads));
      const fov = snap ? target : damp(this.camera.fov, target, 18, dt);
      if (Math.abs(fov - this.camera.fov) > 0.005 || snap) { this.camera.fov = fov; this.camera.updateProjectionMatrix(); }
    } else if (dying) {
      this.camera.fov = damp(this.camera.fov, BASE_FOV, 6, dt); this.camera.updateProjectionMatrix();
    }
    this.camera.updateMatrixWorld();
    // weapon camera roll to match subtle action (not full shake so sight stays aligned)
    this.weaponCamera.rotation.z = dying ? 0 : lerp(0, roll, 0.45) + Math.sin(t * 68.7) * sh * 0.01;
    this.weaponCamera.updateMatrixWorld();
  }

  /* ================================================================== */
  /*  WEAPONS                                                            */
  /* ================================================================== */
  currentEntry() { return this.arsenal[this.weaponIndex]; }
  currentDef() { return WEAPONS[this.weaponIndex]; }
  currentRig() { return this.rigs[this.currentDef().id]; }
  setWeaponRig(index) {
    const id = WEAPONS[index].id;
    for (const w of WEAPONS) this.rigs[w.id].root.visible = w.id === id;
    const rig = this.rigs[id];
    rig.flash.visible = false;
    this.resetRigParts(rig);
    this.gun.flashT = 0;
  }
  resetRigParts(rig) {
    for (const k of ['mag', 'pump', 'bolt']) {
      const o = rig[k], b = rig.base[k]; if (!o || !b) continue;
      o.position.set(b.x, b.y, b.z); o.rotation.set(b.rx, b.ry, b.rz);
    }
  }

  startReload() {
    const g = this.gun, e = this.currentEntry(), w = e.def, p = this.player;
    if (g.reloading || g.switching || g.throwT > 0 || !p.alive) return;
    if (e.mag >= w.mag || e.reserve <= 0) return;
    g.reloading = true; g.reloadEmpty = e.mag === 0;
    g.reloadDur = g.reloadEmpty ? w.reloadEmpty : w.reload; g.reloadT = g.reloadDur;
    this.audio.playReload(w.audio, g.reloadDur, g.reloadEmpty);
  }
  cancelReload() { const g = this.gun; if (g.reloading) { g.reloading = false; g.reloadT = 0; } }
  finishReload() {
    const g = this.gun, e = this.currentEntry(), w = e.def;
    const need = w.mag - e.mag, take = Math.min(need, e.reserve);
    e.mag += take; e.reserve -= take; g.reloading = false; g.reloadT = 0;
  }
  switchWeapon(index) {
    const g = this.gun, p = this.player;
    if (!p.alive || index === this.weaponIndex && !g.switching) return;
    if (index === this.weaponIndex && g.switching) return;
    if (g.switching && g.pendingIndex === index) return;
    if (g.switching) { g.pendingIndex = index; return; } // queue, applied on raise start? keep simple: queue then swap after
    g.switching = true; g.switchPhase = 'lower'; g.pendingIndex = index;
    g.switchT = WEAPONS[this.weaponIndex].switchTime * 0.42;
    g.adsT = 0; this.inp.ads = false;
    if (g.reloading) { g.reloading = false; g.reloadT = 0; }
    if (g.throwT > 0) g.throwT = 0;
    this.audio.playWeaponSwitch();
  }
  updateSwitch(dt) {
    const g = this.gun;
    if (!g.switching) { g.lowerT = damp(g.lowerT, 0, 18, dt); return; }
    g.lowerT = damp(g.lowerT, g.switchPhase === 'lower' ? 1 : 0, g.switchPhase === 'lower' ? 22 : 15, dt);
    g.switchT -= dt;
    if (g.switchT <= 0) {
      if (g.switchPhase === 'lower') {
        if (g.pendingIndex >= 0 && g.pendingIndex !== this.weaponIndex) {
          this.weaponIndex = g.pendingIndex; g.pendingIndex = -1;
          this.setWeaponRig(this.weaponIndex);
          g.recoilIndex = 0; g.bloom = 0; g.fireBuffer = 0;
        }
        g.switchPhase = 'raise';
        g.switchT = WEAPONS[this.weaponIndex].switchTime * 0.58;
        this.audio.playEquip();
      } else {
        g.switching = false; g.switchPhase = 'idle'; g.switchT = 0; g.lowerT = 0;
        if (g.pendingIndex >= 0) { const next = g.pendingIndex; g.pendingIndex = -1; this.switchWeapon(next); }
      }
    }
  }
  effectiveSpread(w = this.currentDef()) {
    const g = this.gun, p = this.player;
    const ads = smoothstep(g.adsT);
    const hs = Math.hypot(p.vel.x, p.vel.z);
    let spread = lerp(w.spreadHip, w.spreadAds, ads);
    spread += w.moveSpread * clamp(hs / 4.55, 0, 1.45) * lerp(1, 0.5, ads);
    spread += Math.abs(p.vel.y) * 0.25 * lerp(1, 0.35, ads);
    if (!p.onGround) spread += w.jumpSpread * lerp(1, 0.25, ads) * 0.35;
    if (p.sprinting) spread += 1.4 * (1 - ads);
    if (p.crouching) spread *= w.crouchSpread;
    spread += g.bloom * lerp(1, 0.5, ads);
    return Math.max(spread, w.spreadAds);
  }

  updateWeapon(dt) {
    const g = this.gun, p = this.player, w = this.currentDef(), e = this.currentEntry(), inp = this.inp;
    g.fireCooldown = Math.max(0, g.fireCooldown - dt);
    g.fireBuffer = Math.max(0, g.fireBuffer - dt);
    this.updateSwitch(dt);
    // ADS transition
    const wantAds = inp.ads && !g.switching && !g.reloading && g.throwT <= 0 && p.sprintT < 0.5 && p.alive;
    if (g.switching || g.reloading || g.throwT > 0) inp.ads = inp.ads && !g.reloading; // keep held RMB after reload? keep, but block
    g.adsT = clamp(g.adsT + (wantAds ? 1 : -1) * dt / w.adsTime, 0, 1);
    // Throw animation timer
    if (g.throwT > 0) {
      g.throwT -= dt;
      if (!g.throwSpawned && g.throwT <= 0.34) { g.throwSpawned = true; this.spawnGrenade(); }
      if (g.throwT < 0) g.throwT = 0;
    }
    // Reload
    if (g.reloading) {
      g.reloadT -= dt;
      if (g.reloadT <= 0) this.finishReload();
    }
    // Trigger
    if (!g.switching && g.throwT <= 0 && g.fireCooldown <= 0) {
      const auto = w.mode === 'AUTO';
      const trigger = auto ? (inp.fireHeld || inp.fireBuffer > 0) : (inp.fireBuffer > 0);
      if (trigger) {
        if (g.reloading) {
          // reload can't be interrupted by trigger
        } else if (e.mag > 0) {
          this.fireWeapon(w);
        } else if (e.reserve > 0) {
          inp.fireBuffer = 0; this.audio.playDryFire(); g.fireCooldown = 0.18; this.startReload();
        } else {
          inp.fireBuffer = 0; this.audio.playDryFire(); g.fireCooldown = 0.28;
          // auto-switch to next weapon with ammo
          const next = this.arsenal.findIndex((a, i) => i !== this.weaponIndex && (a.mag > 0 || a.reserve > 0));
          if (next >= 0) this.switchWeapon(next);
        }
      }
    }
    // Auto reload when empty and idle
    if (e.mag === 0 && !g.reloading && !g.switching && g.throwT <= 0 && e.reserve > 0) this.startReload();
    // Recoil recovery
    if (this.time - g.lastShotTime > 0.11) {
      g.recoilPitch = damp(g.recoilPitch, 0, 7.2, dt);
      g.recoilYaw = damp(g.recoilYaw, 0, 7.2, dt);
      g.bloom = Math.max(0, g.bloom - w.bloomRecover * dt);
    }
    g.kick = damp(g.kick, 0, 19, dt);
    g.extraSpread = damp(g.extraSpread, 0, 8, dt);
    if (g.flashT > 0) { g.flashT -= dt; if (g.flashT <= 0) this.currentRig().flash.visible = false; }
    if (g.cycleT > 0) g.cycleT = Math.max(0, g.cycleT - dt / (w.id === 'shotgun' ? 0.46 : 0.52));
    // mouse sway decay
    g.mouseSwayX = damp(g.mouseSwayX, 0, 10, dt); g.mouseSwayY = damp(g.mouseSwayY, 0, 10, dt);
    // sniper scope visual state
    const scoped = !!w.scope && g.adsT > 0.78 && !g.switching && !g.reloading;
    if (scoped !== this.scopeOn) {
      this.scopeOn = scoped;
      this.$['fx-scope'].classList.toggle('active', scoped);
      this.$['crosshair'].classList.toggle('scoped', scoped);
      if (scoped) this.audio.noise?.({ dur: 0.12, vol: 0.03, type: 'bandpass', f0: 500, f1: 1600, q: 2 });
    }
    this.updateViewModel(dt);
    this.updateShells(dt);
  }

  fireWeapon(w) {
    const g = this.gun, p = this.player, e = this.currentEntry(), world = this.world, fx = this.effects;
    e.mag--;
    g.fireCooldown = FIRE_INTERVAL[w.id];
    g.fireBuffer = 0; this.inp.fireBuffer = 0;
    g.lastShotTime = this.time;
    // Recoil from the weapon's authored pattern
    const pat = w.recoil[g.recoilIndex % w.recoil.length]; g.recoilIndex++;
    g.recoilPitch = clamp(g.recoilPitch + pat[0] * (0.9 + Math.random() * 0.2), -6, 17);
    g.recoilYaw = clamp(g.recoilYaw + pat[1] * (0.85 + Math.random() * 0.3), -9, 9);
    // Direction uses the camera at the moment of the trigger pull
    const origin = this._v1.set(p.pos.x, p.camY, p.pos.z).clone();
    const dir = this.camera.getWorldDirection(new THREE.Vector3());
    const right = new THREE.Vector3().crossVectors(dir, new THREE.Vector3(0, 1, 0));
    if (right.lengthSq() < 1e-5) right.set(1, 0, 0);
    right.normalize();
    const up = new THREE.Vector3().crossVectors(right, dir).normalize();
    const spreadDeg = this.effectiveSpread(w);
    const maxRange = 135;
    let anyHit = false, anyHead = false, anyKill = false, hitCount = 0;
    const pellets = w.pellets || 1;
    for (let pi = 0; pi < pellets; pi++) {
      const cone = (pellets > 1 ? spreadDeg + (w.pelletSpread || 0) : spreadDeg) * DEG;
      const ang = rand(TAU), rad = Math.tan(cone) * Math.sqrt(Math.random());
      const d = dir.clone().addScaledVector(right, Math.cos(ang) * rad).addScaledVector(up, Math.sin(ang) * rad).normalize();
      const wh = world.raycast(origin.x, origin.y, origin.z, d.x, d.y, d.z, maxRange);
      const wDist = wh ? wh.t : maxRange;
      // nearest enemy along the ray
      let best = null;
      for (const en of this.enemies) {
        if (!en.alive) continue;
        const hit = enemyHitTest(en, origin.x, origin.y, origin.z, d.x, d.y, d.z, best ? best.dist : wDist);
        if (hit) best = hit;
      }
      let end;
      if (best) {
        anyHit = true; hitCount++;
        end = new THREE.Vector3(best.x, best.y, best.z);
        const fallK = clamp((best.dist - w.falloffStart) / (w.falloffEnd - w.falloffStart), 0, 1);
        const falloff = lerp(1, w.falloffMin, fallK);
        const zoneMult = best.zone === 'head' ? w.headMult : best.zone === 'legs' ? 0.8 : 1.0;
        const dmg = w.damage * falloff * zoneMult;
        const killed = best.enemy.applyDamage(dmg, best.zone, d, { weaponId: w.id, weaponName: w.short, headshot: best.zone === 'head', source: 'player', pellet: pellets > 1 });
        if (best.zone === 'head') anyHead = true;
        if (killed) anyKill = true;
        fx.enemyHit(end, d, best.zone);
      } else {
        if (wh) {
          fx.bulletImpact(wh, d, wh.type);
          this.damageBlockAt(wh, w);
          end = new THREE.Vector3(wh.px, wh.py, wh.pz);
        } else {
          end = origin.clone().addScaledVector(d, maxRange);
        }
      }
      fx.spawnTracer(origin.clone().addScaledVector(d, 0.9).addScaledVector(right, 0.12).addScaledVector(up, -0.12), end, w.tracerColor, w.tracerWidth, 0.09);
    }
    this.stats.shots++;
    if (anyHit) this.stats.hits++;
    if (anyHit) {
      this.showHitmarker(anyHead, anyKill);
      this.audio.playHit(anyHead, anyKill);
    }
    // Recoil accumulation & bloom
    g.bloom = Math.min(w.bloomMax, g.bloom + w.bloomPerShot);
    g.kick = Math.min(2.2, g.kick + 0.8);
    this.shake = Math.min(1.2, this.shake + w.shake);
    g.extraSpread = Math.min(0.6, g.extraSpread + 0.08);
    // Rig feedback
    const rig = this.currentRig();
    rig.flash.visible = true; rig.flash.material.rotation = rand(TAU);
    const fs = rand(0.22, 0.34) * (w.id === 'shotgun' || w.id === 'sniper' ? 1.45 : 1.0);
    rig.flash.scale.set(fs, fs, fs);
    this.muzzleFlashTime = 0.045; g.flashT = 0.045;
    if (w.id === 'shotgun' || w.id === 'sniper') g.cycleT = 1;
    // World light flash at the muzzle
    const mpos = this._v3.set(p.pos.x, p.camY, p.pos.z).addScaledVector(dir, 1.2);
    fx.flashLight(mpos, 26, 0xffb45e, 0.055, 12);
    this.audio.playGun(w.audio);
    this.ejectShell();
    // Gunfire alerts nearby patrols
    for (const en of this.enemies) if (en.alive) en.hearNoise({ x: p.pos.x, y: p.pos.y, z: p.pos.z }, 42);
  }

  damageBlockAt(hit, w) {
    const dmg = w.id === 'sniper' ? 44 : w.id === 'shotgun' ? 10 : w.id === 'smg' ? 9 : 15;
    const res = this.world.damageBlock(hit.x, hit.y, hit.z, dmg);
    if (res.destroyed) {
      this.mapDirty = true;
      if (res.explosive) this.igniteBarrel(hit.x, hit.y, hit.z);
    }
  }

  /* --------------------------- viewmodel pose --------------------------- */
  updateViewModel(dt) {
    const g = this.gun, p = this.player, rig = this.currentRig(), w = rig.def;
    const ads = smoothstep(g.adsT);
    const pos = this._v1.copy(rig.hipPos).lerp(rig.adsPos, ads);
    const rot = new THREE.Euler(lerp(rig.hipRot.x, rig.adsRot.x, ads), lerp(rig.hipRot.y, rig.adsRot.y, ads), lerp(rig.hipRot.z, rig.adsRot.z, ads));
    // sway & idle breathing
    const swayX = clamp(g.mouseSwayX * 0.0009, -0.05, 0.05), swayY = clamp(g.mouseSwayY * 0.0008, -0.04, 0.04);
    const s = (1 - ads * 0.72), t = this.time;
    pos.x += -swayX * s + Math.sin(t * 1.25) * 0.0024 * (1 - ads * 0.6);
    pos.y += swayY * s + Math.sin(t * 1.85 + 0.7) * 0.0028 * (1 - ads * 0.5);
    rot.y += -swayX * 0.75 * s + Math.sin(t * 0.9) * 0.003 * s;
    rot.x += -swayY * 0.8 * s + Math.sin(t * 1.4) * 0.002 * s;
    rot.z += swayX * 0.7 * s;
    // bob
    const bobScale = (1 - ads * 0.86);
    pos.x += Math.sin(p.bobPhase) * 0.011 * p.bobAmt * bobScale;
    pos.y += Math.abs(Math.cos(p.bobPhase)) * 0.011 * p.bobAmt * bobScale - 0.008 * p.bobAmt * bobScale;
    rot.z += Math.sin(p.bobPhase) * 0.012 * p.bobAmt * bobScale;
    // jump / fall lag
    pos.y += clamp(-p.vel.y * 0.0045, -0.03, 0.035) * (1 - ads * 0.6);
    rot.x += clamp(-p.vel.y * 0.008, -0.06, 0.06) * (1 - ads * 0.5);
    // sprint lowered & canted
    const sp = smoothstep(p.sprintT) * (1 - ads);
    pos.y -= 0.085 * sp; pos.x += 0.035 * sp; pos.z += 0.035 * sp;
    rot.x -= 0.33 * sp; rot.y += 0.44 * sp; rot.z += 0.22 * sp;
    // landing dip
    pos.y += p.landDip * 0.5;
    // fire kick (snappy, decays fast)
    const k = g.kick;
    pos.z += 0.052 * k * (1 - ads * 0.28); pos.y += 0.007 * k;
    rot.x += 0.042 * k * (1 - ads * 0.3); rot.z += rand(-1, 1) * 0.006 * k;
    // switch lowering
    const lo = g.lowerT;
    pos.y -= 0.36 * lo; pos.x += 0.03 * lo; pos.z += 0.05 * lo;
    rot.x -= 0.72 * lo; rot.y -= 0.18 * lo; rot.z += 0.2 * lo;
    // grenade throw flourish
    if (g.throwT > 0) {
      const q = clamp(1 - g.throwT / 0.55, 0, 1), curve = Math.sin(q * Math.PI);
      pos.y -= 0.11 * curve; pos.x -= 0.025 * curve; rot.z += 0.28 * curve; rot.x -= 0.12 * curve;
    }
    // reload pose & moving parts
    this.resetRigParts(rig);
    if (g.reloading) {
      const q = clamp(1 - g.reloadT / g.reloadDur, 0, 1);
      const curve = Math.sin(Math.min(1, q * 1.08) * Math.PI);
      pos.y -= 0.085 * curve; pos.x -= 0.025 * curve; pos.z += 0.015 * curve;
      rot.z += 0.3 * curve; rot.x += 0.16 * curve + 0.16 * Math.sin(q * Math.PI * 2) * 0.35;
      const magOut = smoothstep(clamp((q - 0.12) / 0.2, 0, 1)) * (1 - smoothstep(clamp((q - 0.56) / 0.2, 0, 1)));
      if (w.id === 'shotgun') {
        if (rig.pump && rig.base.pump) {
          const pm = 0.5 - 0.5 * Math.cos(clamp((q - 0.08) / 0.78, 0, 1) * Math.PI * 2.0);
          rig.pump.position.z = rig.base.pump.z + 0.12 * Math.pow(Math.abs(Math.sin(clamp((q - 0.08) / 0.78, 0, 1) * Math.PI * 2)), 1.5);
        }
      } else {
        if (rig.mag && rig.base.mag) {
          rig.mag.position.y = rig.base.mag.y - 0.3 * magOut;
          rig.mag.position.z = rig.base.mag.z + 0.05 * magOut;
          rig.mag.rotation.x = rig.base.mag.rx + 0.45 * magOut;
          rig.mag.rotation.z = 0.2 * magOut;
        }
        if (rig.bolt && rig.base.bolt && w.id === 'sniper') {
          const bq = smoothstep(clamp((q - 0.8) / 0.16, 0, 1));
          rig.bolt.position.z = rig.base.bolt.z + 0.1 * Math.sin(bq * Math.PI);
          rig.bolt.rotation.x = 0.9 * Math.sin(bq * Math.PI);
        }
      }
    } else if (g.cycleT > 0) {
      // pump / bolt cycling after a shot
      const q = 1 - g.cycleT, wave = Math.sin(clamp((q - 0.12) / 0.82, 0, 1) * Math.PI);
      if (w.id === 'shotgun' && rig.pump && rig.base.pump) {
        rig.pump.position.z = rig.base.pump.z + 0.13 * wave;
        rig.pump.rotation.x = rig.base.pump.rx - 0.12 * wave;
        pos.y -= 0.018 * wave; rot.x += 0.06 * wave; rot.z -= 0.05 * wave;
      } else if (w.id === 'sniper' && rig.bolt && rig.base.bolt) {
        rig.bolt.position.z = rig.base.bolt.z + 0.11 * wave;
        rig.bolt.rotation.x = 1.05 * wave;
        pos.z += 0.02 * wave; rot.z += 0.06 * wave; rot.x -= 0.045 * wave;
      }
    }
    if (rig.stock) rig.stock.visible = ads < 0.9;
    rig.root.position.copy(pos);
    rig.root.rotation.set(rot.x, rot.y, rot.z);
    // scope glint: nudge weapon slightly when ADS
    if (rig.flash.visible && g.flashT <= 0) rig.flash.visible = false;
  }

  ejectShell() {
    const g = this.gun;
    const sh = this.shells[this.shellCursor]; this.shellCursor = (this.shellCursor + 1) % this.shells.length;
    const ads = smoothstep(g.adsT);
    sh.mesh.visible = true; sh.alive = true; sh.life = 0.5;
    sh.mesh.position.set(lerp(0.24, 0.05, ads), lerp(-0.17, -0.115, ads), lerp(-0.38, -0.32, ads));
    sh.vel.set(rand(1.1, 1.8), rand(1.0, 1.6), rand(0.2, 0.6));
    sh.spin.set(rand(-14, 14), rand(-14, 14), rand(-14, 14));
  }
  updateShells(dt) {
    for (const s of this.shells) {
      if (!s.alive) continue;
      s.life -= dt; if (s.life <= 0) { s.alive = false; s.mesh.visible = false; continue; }
      s.vel.y -= 7.5 * dt; s.mesh.position.addScaledVector(s.vel, dt);
      s.mesh.rotation.x += s.spin.x * dt; s.mesh.rotation.y += s.spin.y * dt; s.mesh.rotation.z += s.spin.z * dt;
    }
  }

  /* ================================================================== */
  /*  GRENADES & EXPLOSIONS                                              */
  /* ================================================================== */
  throwGrenade() {
    const g = this.gun, p = this.player;
    if (g.throwT > 0 || g.switching || !p.alive) return;
    if (p.grenades <= 0) { this.audio.playDryFire(); return; }
    p.grenades--; this.$['grenade-count'].textContent = String(p.grenades);
    g.throwT = 0.55; g.throwSpawned = false;
    if (g.reloading) { g.reloading = false; g.reloadT = 0; }
    this.audio.playGrenadeThrow();
  }
  spawnGrenade() {
    const p = this.player, g = this.gun;
    const dir = this.camera.getWorldDirection(new THREE.Vector3());
    const right = new THREE.Vector3(Math.cos(p.yaw), 0, -Math.sin(p.yaw));
    const pos = new THREE.Vector3(p.pos.x, p.camY, p.pos.z).addScaledVector(dir, 0.55).addScaledVector(right, 0.24); pos.y -= 0.14;
    const vel = dir.clone().multiplyScalar(15.2); vel.y += 4.6; vel.x += p.vel.x * 0.35; vel.z += p.vel.z * 0.35;
    this.grenades.push({ pos, vel, fuse: 2.35, spin: new THREE.Vector3(rand(-9, 9), rand(-9, 9), rand(-9, 9)), mesh: this.makeGrenadeMesh(), radius: 6.3, damage: 190, bounceSound: 0 });
    this.scene.add(this.grenades[this.grenades.length - 1].mesh);
  }
  makeGrenadeMesh() {
    const g = new THREE.Group();
    const mat = (c, e) => new THREE.MeshLambertMaterial({ color: c, emissive: e || 0x000000, emissiveIntensity: e ? 1.8 : 1 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.24, 0.2), mat(0x4d5a35)); g.add(body);
    const band = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.055, 0.22), mat(0xe5742c)); g.add(band);
    const top = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.08, 0.11), mat(0x333a3e)); top.position.y = 0.15; g.add(top);
    const lever = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.16, 0.06), mat(0xb9bfc2)); lever.position.set(0.075, 0.1, 0); g.add(lever);
    const led = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.035, 0.05), mat(0xff3b2f, 0xff3b2f)); led.position.set(-0.06, 0.15, 0.03); g.add(led);
    return g;
  }
  updateGrenades(dt) {
    const world = this.world, r = 0.16;
    for (let i = this.grenades.length - 1; i >= 0; i--) {
      const gr = this.grenades[i];
      gr.fuse -= dt;
      if (gr.fuse <= 0) {
        this.scene.remove(gr.mesh);
        this.grenades.splice(i, 1);
        this.explode(new THREE.Vector3(gr.pos.x, gr.pos.y, gr.pos.z), { radius: gr.radius, damage: gr.damage, carve: 2.35, source: 'frag', label: 'FRAG GRENADE', selfMult: 0.72, shake: 0.72, audioScale: 1.0 });
        continue;
      }
      gr.vel.y -= 20 * dt;
      const steps = 2, sdt = dt / steps;
      for (let s = 0; s < steps; s++) {
        // X
        const nx = gr.pos.x + gr.vel.x * sdt;
        if (world.collides(nx, gr.pos.y - r, gr.pos.z, r, r * 2)) { if (Math.abs(gr.vel.x) > 1.2 && gr.bounceSound <= 0) { this.audio.playGrenadeBounce(clamp(Math.abs(gr.vel.x) * 0.02, 0.04, 0.16)); gr.bounceSound = 0.08; } gr.vel.x *= -0.46; gr.vel.z *= 0.82; }
        else gr.pos.x = nx;
        // Z
        const nz = gr.pos.z + gr.vel.z * sdt;
        if (world.collides(gr.pos.x, gr.pos.y - r, nz, r, r * 2)) { if (Math.abs(gr.vel.z) > 1.2 && gr.bounceSound <= 0) { this.audio.playGrenadeBounce(clamp(Math.abs(gr.vel.z) * 0.02, 0.04, 0.16)); gr.bounceSound = 0.08; } gr.vel.z *= -0.46; gr.vel.x *= 0.82; }
        else gr.pos.z = nz;
        // Y
        const ny = gr.pos.y + gr.vel.y * sdt;
        if (world.collides(gr.pos.x, ny - r, gr.pos.z, r, r * 2)) {
          if (gr.vel.y < -2.2) { this.audio.playGrenadeBounce(clamp(Math.abs(gr.vel.y) * 0.012, 0.04, 0.16)); gr.vel.y *= -0.38; gr.vel.x *= 0.72; gr.vel.z *= 0.72; }
          else { gr.vel.y = 0; gr.vel.x *= Math.exp(-7 * sdt); gr.vel.z *= Math.exp(-7 * sdt); if (Math.hypot(gr.vel.x, gr.vel.z) < 0.35) { gr.vel.x = 0; gr.vel.z = 0; } }
        } else gr.pos.y = ny;
        if (gr.bounceSound > 0) gr.bounceSound -= sdt;
      }
      gr.pos.x = clamp(gr.pos.x, -34.4, 34.4); gr.pos.z = clamp(gr.pos.z, -34.4, 34.4);
      gr.mesh.position.copy(gr.pos);
      gr.mesh.rotation.x += gr.spin.x * dt; gr.mesh.rotation.y += gr.spin.y * dt; gr.mesh.rotation.z += gr.spin.z * dt;
    }
  }
  igniteBarrel(x, y, z) {
    // A fuel barrel is a 2-block column: clear the whole column and detonate once.
    let cy = y; while (this.world.get(x, cy - 1, z) === T.BARREL) cy--;
    let guard = 0; while (this.world.get(x, cy, z) === T.BARREL && guard++ < 4) { this.world.set(x, cy, z, 0); cy++; }
    this.world.flushDirty();
    this.timedExplosions.push({ time: this.time + 0.14, x: x + 0.5, y: Math.max(1.6, cy - 0.4), z: z + 0.5, opts: { radius: 4.9, damage: 135, carve: 2.05, source: 'barrel', label: 'FUEL BARREL', selfMult: 0.8, shake: 0.62, audioScale: 0.8 } });
  }
  updateTimedExplosions() {
    for (let i = this.timedExplosions.length - 1; i >= 0; i--) {
      const t = this.timedExplosions[i];
      if (t.traceFrom && !t.traced && this.time >= t.time - 0.24) {
        t.traced = true;
        this.effects.spawnTracer(t.traceFrom, new THREE.Vector3(t.x, t.y, t.z), t.traceColor || 0xffd27a, t.traceWidth || 0.09, 0.17);
      }
      if (this.time >= t.time) {
        this.timedExplosions.splice(i, 1);
        this.explode(new THREE.Vector3(t.x, t.y, t.z), t.opts);
      }
    }
  }

  // The one true explosion: visuals, audio, shake, voxel carving, chain barrels, damage.
  explode(pos, opts = {}) {
    const radius = opts.radius ?? 6, damage = opts.damage ?? 180, carve = opts.carve ?? 2.2;
    const source = opts.source || 'explosion', label = opts.label || 'EXPLOSION';
    const selfMult = opts.selfMult ?? 0.6;
    const fx = this.effects, world = this.world, p = this.player;
    // carve destructible voxels
    const removed = carve > 0 ? world.carveSphere(pos.x, pos.y, pos.z, carve, 0.22) : [];
    if (removed.length) this.mapDirty = true;
    const palette = [];
    const seenBarrelCols = new Set();
    for (const r of removed) {
      if (r.def?.debris) palette.push(...r.def.debris);
      if (r.explosive) {
        const key = `${r.x},${r.z}`;
        if (!seenBarrelCols.has(key)) {
          seenBarrelCols.add(key);
          this.timedExplosions.push({ time: this.time + rand(0.06, 0.2), x: r.x + 0.5, y: r.y + 0.5, z: r.z + 0.5, opts: { radius: 4.7, damage: 125, carve: 1.9, source: 'barrel', label: 'FUEL BARREL', selfMult: 0.8, shake: 0.55, audioScale: 0.75 } });
        }
      }
    }
    fx.explosion(pos, radius, { palette: palette.length ? palette.slice(0, 12) : undefined });
    world.flushDirty();
    // audio & camera shake by distance
    const camDist = this.camera.position.distanceTo(pos);
    this.audio.playExplosion(camDist, this.audioPan(pos), (opts.audioScale ?? 1) * (radius / 6));
    this.shake = Math.min(1.7, this.shake + (opts.shake ?? 0.62) * clamp(1.15 - camDist / 42, 0.05, 1));
    // damage enemies
    const list = [...this.enemies];
    for (const e of list) {
      if (!e.alive) continue;
      const s = e.hitScale();
      const ex = e.pos.x, ey = e.pos.y + 1.05 * s, ez = e.pos.z;
      const d = Math.hypot(ex - pos.x, ey - pos.y, ez - pos.z);
      if (d > radius + 0.9) continue;
      const blocked = !world.losClear(pos.x, pos.y + 0.35, pos.z, ex, ey, ez, 0.15);
      const k = clamp(1 - d / (radius + 0.6), 0, 1);
      let dmg = damage * Math.pow(k, 0.72);
      if (blocked) dmg *= 0.35;
      if (dmg < 4) continue;
      const dir = new THREE.Vector3(ex - pos.x, 0.3, ez - pos.z).normalize();
      e.applyDamage(dmg, 'body', dir, { weaponId: source, weaponName: label, headshot: false, source, explosive: true });
    }
    // damage player
    if (p && p.alive && selfMult > 0) {
      const pc = this._v1.set(p.pos.x, p.pos.y + p.currentHeight * 0.5, p.pos.z);
      const d = Math.hypot(pc.x - pos.x, pc.y - pos.y, pc.z - pos.z);
      if (d < radius + 0.5) {
        const blocked = !world.losClear(pos.x, pos.y + 0.35, pos.z, pc.x, pc.y + 0.35, pc.z, 0.15);
        const k = clamp(1 - d / (radius + 0.5), 0, 1);
        let dmg = damage * selfMult * Math.pow(k, 0.85);
        if (blocked) dmg *= 0.3;
        if (source === 'frag' && opts.owner === 'player') dmg = Math.min(dmg, 65 * selfMult); // don't one-shot yourself with a good frag
        if (dmg > 2) this.damagePlayer(dmg, null, { label: source === 'frag' ? 'OWN FRAG GRENADE' : source === 'barrel' ? 'FUEL BARREL BLAST' : label });
      }
    }
  }

  /* ================================================================== */
  /*  ENEMY MANAGEMENT                                                   */
  /* ================================================================== */
  damagePlayer(amount, sourcePos, source = {}) {
    const p = this.player;
    if (!p.alive || this.state !== 'playing') return;
    if (p.spawnProtection > 0) {
      if (!this._shieldSoundAt || this.time - this._shieldSoundAt > 0.35) { this._shieldSoundAt = this.time; this.audio.playShieldHit(); }
      return;
    }
    amount = Math.max(1, amount);
    p.health -= amount; p.lastDamageTime = this.time;
    const hurtK = clamp(amount / 35, 0.12, 0.65);
    this.hitFlash = Math.min(1.25, this.hitFlash + 0.28 + hurtK * 0.55);
    this.shake = Math.min(1.3, this.shake + clamp(amount * 0.012, 0.04, 0.22));
    // camera flinch
    p.pitch += rand(-0.012, 0.012) + 0.018 * clamp(amount / 25, 0.2, 1.3);
    p.yaw += rand(-0.01, 0.01);
    this.audio.playPlayerHurt();
    if (sourcePos) this.addHitDirection(sourcePos);
    if (p.health <= 0) { p.health = 0; this.diePlayer(source.label || 'HOSTILE FIRE'); }
  }

  diePlayer(label) {
    const p = this.player;
    if (!p.alive) return;
    p.alive = false; p.health = 0; p.lives = Math.max(0, p.lives - 1); p.deadT = 0;
    this.stats.deaths++;
    this.deathTimer = 3.2; this.deathTotal = 3.2;
    this.gun.reloading = false; this.gun.switching = false; this.gun.adsT = 0; this.gun.throwT = 0; this.gun.flashT = 0; this.gun.lowerT = 0;
    this.inp.fireHeld = false; this.inp.ads = false; this.inp.fireBuffer = 0;
    this.streak = 0; this.killChain = 0; this.streakAwarded = { uav: false, airstrike: false, gunship: false };
    this.weaponRoot.visible = false;
    this.scopeOn = false; this.$['fx-scope'].classList.remove('active'); this.$['crosshair'].classList.remove('scoped');
    this.app.dataset.state = 'dead'; this.state = 'dead';
    this.clearInput();
    this.announceUntil = 0; this.$['announce'].classList.remove('show');
    this.toastUntil = 0; this.$['streak-toast'].classList.remove('show');
    this.killBannerUntil = 0; this.$['kill-banner'].classList.remove('show');
    this.updateLivesPips();
    this.$['death-by'].textContent = `TAKEN OUT BY ${String(label || 'HOSTILE FIRE').toUpperCase()}`;
    this.$['respawn-count'].textContent = '3.2'; this.$['respawn-fill'].style.width = '100%';
    this.$['lives-left'].innerHTML = p.lives > 0 ? `REINFORCEMENTS REMAINING ${this.lifePipsHtml(p.lives)}` : 'NO REINFORCEMENTS REMAINING — SIGNAL LOST';
    this.$['screen-death'].classList.add('show');
    this.audio.playDeath();
    this.cache = {};
  }
  lifePipsHtml(n) { let s = ''; for (let i = 0; i < Math.max(0, n); i++) s += '◆'; return s || '—'; }
  updateLivesPips() {
    const p = this.player; if (!p) return;
    const total = Math.max(this.diff.lives, p.lives, this._pipTotal || 0); this._pipTotal = Math.max(this.diff.lives, p.lives);
    let html = '';
    for (let i = 0; i < this._pipTotal; i++) html += `<i class="${i < p.lives ? '' : 'lost'}"></i>`;
    this.$['lives-pips'].innerHTML = html;
  }

  spawnEnemy(type, sp) {
    const enemy = new Enemy(this, type, sp);
    enemy.lastFireTime = -99;
    this.enemies.push(enemy);
    // spawn flare: dust & red signal smoke so it reads on screen
    this.effects.spawnSmoke(new THREE.Vector3(sp.x, sp.y + 0.8, sp.z), { life: 1.4, size0: 0.5, size1: 1.8, opacity: 0.32, rise: 0.8, color: 0xb66048 });
    this.effects.spawnSparks(new THREE.Vector3(sp.x, sp.y + 0.3, sp.z), 6, { color: 0xff7048, speed: 3.2, life: 0.4, size: 0.045 });
    return enemy;
  }
  chooseSpawnPoint() {
    const p = this.player;
    let best = null, bestScore = -Infinity;
    for (const sp of MAP_INFO.enemySpawns) {
      const dp = Math.hypot(sp.x - p.pos.x, sp.z - p.pos.z);
      if (dp < 15) continue;
      let crowd = 0, visibleByPlayer = false;
      for (const e of this.enemies) if (e.alive && Math.hypot(e.pos.x - sp.x, e.pos.z - sp.z) < 2.8) crowd++;
      if (crowd > 0) continue;
      // prefer spawn points not currently in the player's direct view at close range
      visibleByPlayer = dp < 26 && this.world.losClear(p.pos.x, p.camY, p.pos.z, sp.x, sp.y + 1.4, sp.z, 0.1);
      const score = -Math.abs(dp - 25) * 0.11 + (visibleByPlayer ? 0 : 2.4) + rand(0, 3.2);
      if (score > bestScore) { bestScore = score; best = sp; }
    }
    if (!best) {
      // fallback: farthest spawn regardless of crowd
      let far = -1; for (const sp of MAP_INFO.enemySpawns) { const d = Math.hypot(sp.x - p.pos.x, sp.z - p.pos.z); if (d > far) { far = d; best = sp; } }
    }
    return { x: best.x, y: best.y, z: best.z };
  }
  aliveHostileCount() { let n = 0; for (const e of this.enemies) if (e.alive) n++; return n; }

  updateEnemies(dt) {
    const list = this.enemies;
    for (let i = 0; i < list.length; i++) {
      const e = list[i];
      if (!e.alive) continue;
      e.update(dt);
      if (e.alive) e.syncVisual(dt);
    }
    // remove & dispose the dead
    if (list.some((e) => !e.alive)) {
      this.enemies = list.filter((e) => {
        if (e.alive) return true;
        this.disposeEnemyModel(e); return false;
      });
    }
  }
  onEnemyGunfire(enemy, pos) {
    enemy.lastFireTime = this.time;
    // small chance for a marksman's shot to be announced via the HUD? (handled by hit direction)
  }
  _damageEnemy(enemy, dmg, zone, dir, info) {
    enemy.applyDamage(dmg, zone, dir, info);
  }
  onEnemyKilled(enemy, info) {
    const zone = info.zone || 'body', headshot = zone === 'head' || !!info.headshot;
    const source = info.source || 'player';
    this.stats.kills++; if (headshot) this.stats.headshots++;
    if (source === 'frag') this.stats.grenadeKills++;
    if (source === 'airstrike' || source === 'gunship') this.stats.streakKills++;
    const mult = this.diff.scoreMult;
    // Multi-kill chain window (2.0s)
    let chain = 1;
    if (this.time - this.lastKillTime < 2.0) chain = this.killChain + 1; else chain = 1;
    this.killChain = chain; this.lastKillTime = this.time;
    // Base kill score
    const basePoints = 100;
    const pts = this.addScore(basePoints, true);
    this.spawnScorePopup(`+${pts}`, 'ELIMINATION', '', rand(-48, 48) - 10, rand(-8, 10), 0);
    if (headshot) {
      const bonus = this.addScore(50, true);
      this.spawnScorePopup(`+${bonus}`, 'HEADSHOT BONUS', 'head', rand(-36, 36) + 18, rand(2, 16), 0.07);
    }
    // Multi-kill bonuses
    const names = ['', '', 'DOUBLE KILL', 'TRIPLE KILL', 'MULTI KILL', 'RAMPAGE', 'UNSTOPPABLE'];
    if (chain >= 2) {
      const bonus = this.addScore(50 * (Math.min(chain, 6) - 1), true);
      this.spawnScorePopup(`+${bonus}`, names[Math.min(chain, 6)] + ' BONUS', 'bonus', rand(-30, 30), 30, 0.14);
      this.showKillBanner(names[Math.min(chain, 6)], `+${bonus} MULTI-KILL BONUS`, '');
    }
    // Killfeed
    const wName = info.weaponName || 'MK-7';
    const icon = FEED_ICONS[source] || FEED_ICONS[info.weaponId] || '▸';
    const you = source === 'airstrike' || source === 'gunship' ? 'AIR SUPPORT' : source === 'barrel' ? 'DEMOLITION' : 'YOU';
    this.addFeed(`<span class="kf-you">${you}</span><span class="kf-icon">${icon}</span><span class="kf-gun">${wName}</span><span class="kf-victim">${enemy.cls.label}</span>${headshot ? '<span class="kf-hs">◎ HEADSHOT</span>' : ''}`, '');
    // Streak progression (all eliminations feed the streak)
    this.bumpStreak(source);
    this.cache.score = null; this.cache.streak = null;
  }

  bumpStreak(source) {
    this.streak++;
    if (this.streak > this.stats.bestStreak) this.stats.bestStreak = this.streak;
    for (const key of ['uav', 'airstrike', 'gunship']) {
      const def = STREAK_DEFS[key];
      if (this.streak >= def.at && !this.streakAwarded[key]) {
        this.streakAwarded[key] = true;
        this.rewards[key] = true;
        this.onStreakUnlocked(key);
      }
    }
    this.cache.streak = null;
  }
  onStreakUnlocked(key) {
    const def = STREAK_DEFS[key];
    this.showStreakToast('KILLSTREAK READY', def.name, `PRESS [${def.key}] TO DEPLOY`, key === 'uav' ? 'teal' : '');
    this.addFeed(`<span class="kf-icon">★</span><span class="kf-gun">STREAK ${this.streak}</span><span class="kf-victim">${def.name} READY</span>`, 'streak');
    this.audio.playSting('unlock');
    this.spawnScorePopup(`${def.name}`, 'STREAK REWARD UNLOCKED', 'streak', 0, -44, 0);
  }
  activateStreak(key) {
    if (this.state !== 'playing' || !this.player.alive) return;
    if (key === 'uav') this.callUAV();
    else if (key === 'airstrike') this.callAirstrike();
    else if (key === 'gunship') this.callGunship();
  }
  callUAV() {
    if (!this.rewards.uav || this.time < this.uavUntil) return;
    this.rewards.uav = false; this.uavUntil = this.time + 16; this.uavNextPing = this.time;
    this.audio.playSting('uav');
    this.announce('TACTICAL UAV', 'OVERWATCH ONLINE', 'HOSTILE POSITIONS REVEALED FOR 16 SECONDS', 'teal', 2.6);
    this.addFeed(`<span class="kf-icon">◉</span><span class="kf-victim">TACTICAL UAV ONLINE</span>`, 'info');
    this.cache.streak = null;
  }
  callAirstrike() {
    if (!this.rewards.airstrike || this.time < this.airstrikeActiveUntil) return;
    const p = this.player, dir = this.camera.getWorldDirection(new THREE.Vector3());
    let tx, tz;
    if (dir.y < -0.05) { const t = (1.0 - this.camera.position.y) / dir.y; tx = this.camera.position.x + dir.x * t; tz = this.camera.position.z + dir.z * t; }
    else { tx = p.pos.x + dir.x * 19; tz = p.pos.z + dir.z * 19; }
    tx = clamp(tx, -29, 29); tz = clamp(tz, -29, 29);
    let dx = tx - p.pos.x, dz = tz - p.pos.z; const dd = Math.hypot(dx, dz);
    if (dd < 11.5) { const ux = dd > 0.1 ? dx / dd : -Math.sin(p.yaw), uz = dd > 0.1 ? dz / dd : -Math.cos(p.yaw); tx = clamp(p.pos.x + ux * 16, -29, 29); tz = clamp(p.pos.z + uz * 16, -29, 29); }
    const rx = Math.cos(p.yaw), rz = -Math.sin(p.yaw);
    this.rewards.airstrike = false;
    const start = this.time + 2.1;
    for (let i = 0; i < 6; i++) {
      const off = (i - 2.5) * 4.7;
      const bx = clamp(tx + rx * off, -31.5, 31.5), bz = clamp(tz + rz * off, -31.5, 31.5);
      const when = start + i * 0.21;
      this.timedExplosions.push({
        time: when, x: bx, y: 1.35, z: bz, traced: false, traceFrom: new THREE.Vector3(bx - rx * 3.0 + 1.5, 34, bz - rz * 3.0 - 1.5), traceColor: 0xffd27a, traceWidth: 0.14,
        opts: { radius: 6.4, damage: 190, carve: 2.8, source: 'airstrike', label: 'STRAFING RUN', selfMult: 0.42, shake: 0.95, audioScale: 1.15 },
      });
    }
    this.airstrikeActiveUntil = start + 6 * 0.21 + 0.6;
    this.audio.playSting('airstrike');
    this.audio.playJetFlyby(2.4);
    this.announce('STRAFING RUN', 'INBOUND', 'CLEAR THE TARGET AREA — SIX BOMBS ON THE WAY', '', 2.6);
    this.addFeed(`<span class="kf-you">AIR SUPPORT</span><span class="kf-icon">✈</span><span class="kf-gun">STRAFING RUN</span><span class="kf-victim">INBOUND</span>`, 'info');
    // spawn jet flyby
    this.launchJet(new THREE.Vector3(tx, 0, tz), new THREE.Vector3(rx, 0, rz), start - 0.15);
    this.cache.streak = null;
  }
  callGunship() {
    if (!this.rewards.gunship || this.time < this.gunshipUntil) return;
    this.rewards.gunship = false;
    this.gunshipUntil = this.time + 22; this.gunshipNextShot = this.time + 1.1; this.gunshipLockUntil = this.gunshipUntil + 2;
    this.gunshipPlaneActive = true; this.orbitA = 1.1;
    this.audio.stopGunship(); this.audio.startGunship(); this.audio.playSting('gunship');
    this.announce('VANGUARD GUNSHIP', 'ON STATION', 'CLOSE AIR SUPPORT FOR 22 SECONDS', 'teal', 3.0);
    this.addFeed(`<span class="kf-you">AIR SUPPORT</span><span class="kf-icon">✈</span><span class="kf-gun">VANGUARD GUNSHIP</span><span class="kf-victim">ON STATION</span>`, 'info');
    this.cache.streak = null;
  }
  updateStreaks(dt) {
    if (this.uavUntil > 0 && this.time >= this.uavUntil) this.uavUntil = 0;
    if (this.uavUntil > 0 && this.time >= this.uavNextPing) { this.uavNextPing = this.time + 4.0; this.audio.playUavPing(); }
    if (this.gunshipUntil > 0 && this.time >= this.gunshipUntil) {
      this.gunshipUntil = 0; this.gunshipLockUntil = this.time + 3;
      this.audio.stopGunship();
      this.announce('AIR SUPPORT', 'GUNSHIP LEAVING STATION', 'RETURNING TO BASE', '', 2.2);
      this.cache.streak = null;
    }
  }

  /* ================================================================== */
  /*  KILLSTREAK VISUALS: jet, gunship, bombs                            */
  /* ================================================================== */
  ensureJet() {
    if (this.jetModel) return;
    const g = new THREE.Group();
    const dark = new THREE.MeshLambertMaterial({ color: 0x4a555c }), mid = new THREE.MeshLambertMaterial({ color: 0x64717a }), glow = new THREE.MeshBasicMaterial({ color: 0xffb04a, toneMapped: false });
    const add = (w, h, d, x, y, z, m) => { const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); mesh.position.set(x, y, z); g.add(mesh); return mesh; };
    add(1.2, 0.7, 4.6, 0, 0, 0, mid); add(0.8, 0.5, 1.4, 0, -0.05, -2.8, dark); add(1.0, 0.35, 1.2, 0, 0.35, -0.5, dark);
    add(6.4, 0.16, 1.3, 0, 0.05, 0.2, mid); add(2.2, 0.12, 0.8, 0, 0.1, 1.9, dark);
    add(0.5, 0.12, 0.9, -2.5, -0.03, 0.5, dark); add(0.5, 0.12, 0.9, 2.5, -0.03, 0.5, dark);
    add(0.6, 0.55, 0.9, 0, 0.25, 2.05, dark); add(0.75, 0.5, 0.3, 0, 0.25, 0.9, dark);
    add(0.6, 0.4, 0.4, -0.9, -0.25, 1.2, glow); add(0.6, 0.4, 0.4, 0.9, -0.25, 1.2, glow);
    add(0.35, 0.2, 0.9, 0, -0.38, 0.2, dark);
    g.visible = false; g.scale.setScalar(1.25); this.scene.add(g); this.jetModel = g;
  }
  launchJet(target, right, when) {
    this.ensureJet();
    const from = new THREE.Vector3(target.x - right.x * 48, 23, target.z - right.z * 48);
    const to = new THREE.Vector3(target.x + right.x * 48, 20, target.z + right.z * 48);
    this.airstrikeJet = { group: this.jetModel, from, to, start: when, dur: 2.1, active: true };
    this.jetModel.visible = true;
  }
  updateAirstrikeVisuals(dt) {
    const j = this.airstrikeJet;
    if (!j) return;
    const k = (this.time - j.start) / j.dur;
    if (k < 0) { j.group.visible = false; return; }
    if (k >= 1) { j.group.visible = false; this.airstrikeJet = null; return; }
    j.group.visible = true;
    const x = lerp(j.from.x, j.to.x, k), z = lerp(j.from.z, j.to.z, k);
    const y = lerp(j.from.y, j.to.y, k) + Math.sin(k * Math.PI) * 2.5;
    j.group.position.set(x, y, z);
    const dx = j.to.x - j.from.x, dz = j.to.z - j.from.z;
    j.group.rotation.set(0.08, Math.atan2(-dx, -dz), Math.sin(k * Math.PI) * 0.35 - 0.15);
  }
  ensureGunshipPlane() {
    if (this.gunshipModel) return;
    const g = new THREE.Group();
    const hull = new THREE.MeshLambertMaterial({ color: 0x3c454b }), dark = new THREE.MeshLambertMaterial({ color: 0x262d32 }), light = new THREE.MeshLambertMaterial({ color: 0x5b676e }), glow = new THREE.MeshBasicMaterial({ color: 0xffb450, toneMapped: false }), cy = new THREE.MeshBasicMaterial({ color: 0x58e6df, toneMapped: false });
    const add = (w, h, d, x, y, z, m) => { const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); mesh.position.set(x, y, z); g.add(mesh); return mesh; };
    add(1.5, 1.2, 6.2, 0, 0, 0, hull);
    add(1.3, 0.9, 1.6, 0, -0.1, -3.5, light); add(0.8, 0.6, 0.9, 0, 0.55, -1.6, dark);
    add(9.4, 0.26, 1.7, 0, 0.35, -0.4, hull);
    add(1.1, 0.7, 2.8, -4.6, 0.25, -0.5, dark); add(1.1, 0.7, 2.8, 4.6, 0.25, -0.5, dark);
    add(3.6, 0.2, 1.1, 0, 0.45, 2.4, hull); add(1.1, 1.3, 1.2, 0, 1.0, 2.55, dark);
    add(0.7, 0.45, 0.3, 0, -0.62, -1.6, cy);
    for (const x of [-4.7, 4.7]) for (const z of [-1.2, 0.2]) add(0.55, 0.38, 0.55, x, 0.05, z, glow);
    add(1.2, 0.4, 1.5, -2.2, -0.35, 0.2, dark); add(1.2, 0.4, 1.5, 2.2, -0.35, 0.2, dark);
    // wing tip lights
    add(0.2, 0.2, 0.2, -5.2, 0.45, -0.5, new THREE.MeshBasicMaterial({ color: 0xff4b3e, toneMapped: false }));
    add(0.2, 0.2, 0.2, 5.2, 0.45, -0.5, new THREE.MeshBasicMaterial({ color: 0x62ff8c, toneMapped: false }));
    g.visible = false; g.scale.setScalar(1.05); this.scene.add(g); this.gunshipModel = g;
  }
  getGunshipPos() {
    const a = this.orbitA, R = 30;
    return new THREE.Vector3(Math.cos(a) * R, 23 + Math.sin(a * 2) * 1.2, Math.sin(a) * R);
  }
  updateGunshipVisuals(dt) {
    const active = this.gunshipUntil > 0 && this.time < this.gunshipUntil;
    this.ensureGunshipPlane();
    const g = this.gunshipModel;
    if (!active) {
      if (this.gunshipPlaneActive) { this.gunshipPlaneActive = false; g.visible = false; }
      return;
    }
    this.orbitA += dt * 0.34;
    this.gunshipPlaneActive = true; g.visible = true;
    const pos = this.getGunshipPos(); g.position.copy(pos);
    const vx = -Math.sin(this.orbitA), vz = Math.cos(this.orbitA);
    g.rotation.set(-0.13, Math.atan2(-vx, -vz), -0.22);
    if (this.time >= this.gunshipNextShot) {
      this.gunshipNextShot = this.time + 0.5;
      this.fireGunshipRound(pos);
    }
  }
  fireGunshipRound(planePos) {
    const p = this.player;
    const candidates = [];
    for (const e of this.enemies) {
      if (!e.alive) continue;
      const ex = e.pos.x, ey = e.pos.y + 1.1 * e.hitScale(), ez = e.pos.z;
      if (!this.world.losClear(planePos.x, planePos.y - 1, planePos.z, ex, ey + 1.2, ez, 0.2)) continue;
      const d = Math.hypot(e.pos.x - p.pos.x, e.pos.z - p.pos.z);
      candidates.push({ e, w: (e.state === 'engage' || e.state === 'cover' ? 3.0 : 1.0) + Math.max(0, 20 - d) * 0.12 + (e.canSee ? 1.2 : 0) + rand(0, 1.6) });
    }
    if (!candidates.length) return;
    candidates.sort((a, b) => b.w - a.w);
    const e = candidates[0].e;
    const lead = 0.24;
    const tx = clamp(e.pos.x + e.vel.x * lead, -34, 34), tz = clamp(e.pos.z + e.vel.z * lead, -34, 34);
    const ty = Math.max(1.3, e.pos.y + 0.2);
    const from = planePos.clone(); from.y -= 0.4;
    const to = new THREE.Vector3(tx, ty + 0.3, tz);
    this.effects.spawnTracer(from, to, 0xffd27a, 0.11, 0.14);
    this.effects.flashLight(from, 300, 0xffc070, 0.08, 30);
    this.audio.playGunshipShot(planePos.distanceTo(to));
    this.timedExplosions.push({ time: this.time + 0.26, x: tx, y: ty, z: tz, opts: { radius: 3.4, damage: 140, carve: 1.35, source: 'gunship', label: 'VANGUARD GUNSHIP', selfMult: 0.12, shake: 0.38, audioScale: 0.8 } });
  }

  /* ================================================================== */
  /*  WAVES                                                              */
  /* ================================================================== */
  buildWaveQueue(n) {
    const spec = WAVES[n - 1]; const list = [];
    for (const k of ['assault', 'scout', 'marksman', 'bruiser']) for (let i = 0; i < (spec[k] || 0); i++) list.push(k);
    // Difficulty count modifier: remove/add basic riflemen so every wave feels different
    if (this.diff.countMod < 0) { const i = list.lastIndexOf('assault'); if (i >= 0) list.splice(i, 1); }
    else if (this.diff.countMod > 0) { list.push('assault'); }
    // shuffle but keep first few mostly riflemen/scouts (no bruiser rush in the first spawn batch)
    for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
    // sort non-bruiser ahead of bruiser slightly to ease openings
    const late = list.filter((x) => x === 'bruiser' || x === 'marksman');
    const early = list.filter((x) => x !== 'bruiser' && x !== 'marksman');
    if (early.length > 2) { const first = early.splice(0, 2); const rest = [...early, ...late]; for (let i = rest.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [rest[i], rest[j]] = [rest[j], rest[i]]; } return [...first, ...rest]; }
    return list;
  }
  beginWave(n) {
    this.wave = n; this.waveState = 'active';
    this.waveQueue = this.buildWaveQueue(n);
    this.aliveCap = [4, 4, 5, 5, 6, 6, 7, 7][n - 1];
    this.spawnTimer = 0.35;
    this.announce(`SECTOR 07 // WAVE 0${n}`, WAVE_TAGS[n - 1], 'ELIMINATE ALL HOSTILES', n === WAVE_COUNT ? 'danger' : '', 2.6);
    this.audio.playSting('wave');
    this.cache.wave = null;
  }
  onWaveCleared() {
    const n = this.wave;
    this.wavesCleared = n;
    const bonus = this.addScore(250 + (n - 1) * 25, true);
    this.spawnScorePopup(`+${bonus}`, `WAVE 0${n} CLEARED`, 'big', 0, -30, 0);
    this.showKillBanner('SECTOR CLEAR', `+${bonus} WAVE BONUS`, 'teal');
    this.audio.playSting('waveClear');
    this.player.grenades = Math.min(3, this.player.grenades + 1); this.$['grenade-count'].textContent = String(this.player.grenades);
    // Resupply a little ammo into reserves
    for (const a of this.arsenal) a.reserve = Math.min(a.def.reserve, a.reserve + a.def.mag);
    if (n >= WAVE_COUNT) {
      this.waveState = 'ending'; this.endAt = this.time + 2.4; this.endVictory = true;
      this.announce('ALL WAVES REPELLED', 'AREA SECURE', 'EXTRACTION INBOUND', 'teal', 2.8);
      this.addFeed('<span class="kf-icon">★</span><span class="kf-gun">SECTOR 07</span><span class="kf-victim">ALL WAVES CLEARED</span>', 'streak');
    } else {
      this.waveState = 'intermission'; this.nextWave = n + 1; this.intermissionT = 4.8; this.waveQueue = [];
      this.announce(`WAVE 0${n} CLEARED`, 'REGROUP', `WAVE 0${n + 1} INBOUND`, 'teal', 2.4);
    }
    this.cache.wave = null;
  }
  updateWaves(dt) {
    const p = this.player;
    if (this.waveState === 'intermission') {
      this.intermissionT -= dt;
      if (this.intermissionT <= 0) this.beginWave(this.nextWave);
      return;
    }
    if (this.waveState === 'ending') {
      if (this.time >= this.endAt) this.endMatch(this.endVictory);
      return;
    }
    if (this.waveState !== 'active') return;
    const alive = this.aliveHostileCount();
    if (this.waveQueue.length > 0) {
      this.spawnTimer -= dt;
      if (alive < this.aliveCap && this.spawnTimer <= 0) {
        const type = this.waveQueue.shift();
        const sp = this.chooseSpawnPoint();
        const en = this.spawnEnemy(type, sp);
        // Reinforcements arrive alerted by radio and push toward the operator's sector; they patrol again if they lose the trail
        en.alerted = true; en.hearNoise({ x: p.pos.x, y: p.pos.y, z: p.pos.z }, 999);
        this.spawnTimer = rand(0.75, 1.55) * (this.wave >= 6 ? 0.82 : 1.0);
        this.cache.wave = null;
      }
    } else if (alive === 0 && p.alive) {
      this.onWaveCleared();
    }
  }

  /* ================================================================== */
  /*  KILLSTREAK HELPERS (player-facing)                                 */
  /* ================================================================== */
  addScore(base, popup = false) {
    const pts = Math.max(1, Math.round(base * (this.diff?.scoreMult || 1)));
    this.score += pts; this.cache.score = null;
    return pts;
  }
  computeRank(score) {
    let code = 'E1'; for (const [th, c] of RANKS) if (score >= th) code = c;
    return code;
  }

  /* ================================================================== */
  /*  END MATCH / RESULT                                                 */
  /* ================================================================== */
  endMatch(victory) {
    if (this.state === 'result') return;
    this.state = 'result';
    this.audio.stopGunship();
    if (this.jetModel) this.jetModel.visible = false;
    if (this.gunshipModel) this.gunshipModel.visible = false;
    this.gunshipPlaneActive = false;
    this.audio.playSting(victory ? 'victory' : 'defeat');
    if (document.pointerLockElement) document.exitPointerLock();
    this.weaponRoot.visible = false;
    this.clearInput();
    this.scopeOn = false; this.$['fx-scope'].classList.remove('active'); this.$['crosshair'].classList.remove('scoped');
    this.$['screen-death'].classList.remove('show');
    this.$['fx-damage'].style.opacity = 0; this.$['fx-hitflash'].style.opacity = 0;
    this.app.dataset.state = 'result';
    this.stats.score = this.score; this.stats.time = this.time; this.stats.waves = victory ? WAVE_COUNT : Math.max(0, this.wavesCleared);
    const accuracy = this.stats.shots > 0 ? Math.round((this.stats.hits / this.stats.shots) * 100) : 0;
    const previous = this.best;
    const record = !previous || this.score > previous.score;
    if (record) {
      this.best = { score: this.score, wave: victory ? WAVE_COUNT : Math.max(1, this.wave || 1), difficulty: this.diff.id, kills: this.stats.kills, victory, time: this.time, date: Date.now() };
      this.saveBest(this.best);
    }
    const $r = this.$['screen-result'];
    $r.classList.toggle('defeat', !victory);
    this.$['result-eyebrow'].textContent = `AFTER-ACTION REPORT // SECTOR 07 // ${this.diff.label}`;
    this.$['result-title'].textContent = victory ? 'MISSION ACCOMPLISHED' : 'OPERATOR LOST';
    this.$['result-sub'].textContent = victory ? 'Dustline Outpost is secure. All eight waves repelled — extraction is inbound.' : `Overrun on wave ${String(Math.max(1, this.wave)).padStart(2, '0')}. The outpost has fallen — regroup and redeploy.`;
    this.$['record-badge'].classList.toggle('off', !record);
    this.$['record-badge'].textContent = `◆ NEW FIELD RECORD — ${String(this.score).padStart(6, '0')} PTS ◆`;
    this.$['res-score'].textContent = this.score.toLocaleString('en-US');
    this.$['res-kills'].textContent = this.stats.kills;
    this.$['res-headshots'].textContent = this.stats.headshots;
    this.$['res-accuracy'].textContent = accuracy + '%';
    this.$['res-time'].textContent = formatTime(this.time);
    this.$['res-streak'].textContent = this.stats.bestStreak;
    this.$['res-waves'].textContent = `${victory ? WAVE_COUNT : Math.max(0, this.wavesCleared)} / 0${WAVE_COUNT}`;
    this.$['res-diff'].textContent = this.diff.label;
    this.$['res-deaths'].textContent = this.stats.deaths;
    this.showOnlyScreen('screen-result');
  }

  /* ================================================================== */
  /*  HUD                                                                */
  /* ================================================================== */
  announce(kicker, title, sub, tone = '', dur = 2.4) {
    this.$['announce-kicker'].textContent = kicker;
    this.$['announce-title'].textContent = title;
    this.$['announce-sub'].textContent = sub;
    this.$['announce'].className = 'show' + (tone ? ' ' + tone : '');
    this.announceUntil = this.time + dur;
    // restart CSS animation
    const el = this.$['announce']; el.style.animation = 'none'; void el.offsetWidth; el.style.animation = '';
  }
  showStreakToast(kicker, text, key, tone = '') {
    this.$['toast-kicker'].textContent = kicker; this.$['toast-text'].textContent = text; this.$['toast-key'].textContent = key;
    this.$['streak-toast'].className = 'show' + (tone ? ' ' + tone : '');
    this.toastUntil = this.time + 3.4;
  }
  showKillBanner(top, main, sub) {
    this.$['kill-banner-top'].textContent = top; this.$['kill-banner-main'].textContent = main; this.$['kill-banner-sub'].textContent = sub || '';
    const el = this.$['kill-banner']; el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
    this.killBannerUntil = this.time + 0.9;
  }
  showHitmarker(head, kill) {
    const c = this.$['crosshair'];
    this.hitUntil = this.time + 0.16;
    c.classList.add('hit'); c.classList.toggle('head', !!head); c.classList.toggle('kill', !!kill);
  }
  spawnScorePopup(text, sub, variant = '', dx = 0, dy = 0, delay = 0) {
    const el = document.createElement('div');
    el.className = 'score-pop' + (variant ? ' ' + variant : '');
    el.innerHTML = `${text}${sub ? `<small>${sub}</small>` : ''}`;
    el.style.setProperty('--dx', `${dx}px`); el.style.top = `${dy}px`;
    if (delay) el.style.animationDelay = `${delay}s`;
    this.$['score-popups'].appendChild(el);
    setTimeout(() => el.remove(), 1400 + delay * 1000);
  }
  addFeed(html, cls = '') {
    const wrap = this.$['killfeed'];
    const d = document.createElement('div'); d.className = 'kf-entry ' + cls; d.innerHTML = html;
    wrap.appendChild(d);
    while (wrap.children.length > 5) wrap.removeChild(wrap.firstElementChild);
    setTimeout(() => { d.classList.add('out'); setTimeout(() => d.remove(), 340); }, 5600);
  }
  addHitDirection(src) {
    const p = this.player; const dx = src.x - p.pos.x, dz = src.z - p.pos.z;
    const fx = -Math.sin(p.yaw), fz = -Math.cos(p.yaw), rx = Math.cos(p.yaw), rz = -Math.sin(p.yaw);
    const ang = Math.atan2(dx * rx + dz * rz, dx * fx + dz * fz);
    const d = document.createElement('div'); d.className = 'hit-dir'; d.style.transform = `rotate(${ang}rad)`;
    this.$['hit-dirs'].appendChild(d);
    setTimeout(() => d.remove(), 1180);
  }
  buildWeaponSlots() {
    const wrap = this.$['weapon-slots']; wrap.innerHTML = '';
    WEAPONS.forEach((w, i) => {
      const d = document.createElement('div'); d.className = 'wslot'; d.dataset.index = i;
      d.innerHTML = `<span><b>${w.slot}</b>${w.short}</span>`; wrap.appendChild(d);
    });
  }
  audioPan(pos) {
    const p = this.player; if (!p) return 0;
    const dx = pos.x - p.pos.x, dz = pos.z - p.pos.z, dist = Math.hypot(dx, dz) || 1;
    return clamp((dx * Math.cos(p.yaw) - dz * Math.sin(p.yaw)) / Math.max(dist, 3), -1, 1) * 0.8;
  }

  updateHUD(dt) {
    const p = this.player; if (!p || !this.$) return;
    const g = this.gun, w = this.currentDef(), e = this.currentEntry(), c = this.cache;
    const set = (key, val, el, prop = 'textContent') => { if (c[key] !== val) { c[key] = val; el[prop] = val; } };
    // --- health ---
    const hp = Math.max(0, Math.round(p.health));
    set('hp', hp, this.$['health-num']);
    const hpPct = clamp(p.health / p.maxHealth, 0, 1);
    if (this.$['health-fill'].style.width !== `${(hpPct * 100).toFixed(1)}%`) this.$['health-fill'].style.width = `${(hpPct * 100).toFixed(1)}%`;
    const state = hp > 64 ? 'NOMINAL' : hp > 34 ? 'WOUNDED' : 'CRITICAL';
    const cls = hp > 64 ? '' : hp > 34 ? 'hurt' : 'critical';
    set('hstate', state, this.$['health-state']); if (c.hcls !== cls) { c.hcls = cls; this.$['health-state'].className = cls; this.vitalsBar.className = 'vitals-bar ' + cls; }
    // lives pips handled on change (respawn/death)
    // damage vignette
    const low = hpPct < 0.65 ? Math.pow((0.65 - hpPct) / 0.65, 1.15) : 0;
    const pulse = low > 0 ? (0.78 + 0.22 * Math.sin(this.time * 7.5)) : 1;
    let dmgOpacity = clamp(low * 0.92 * pulse + this.hitFlash * 0.5, 0, 1);
    this.$['fx-damage'].style.opacity = dmgOpacity.toFixed(3);
    this.$['fx-hitflash'].style.opacity = clamp(this.hitFlash * 0.75, 0, 1).toFixed(3);
    if (p.spawnProtection > 0 && p.alive) this.$['fx-hitflash'].style.opacity = Math.max(0, 0.12 + 0.08 * Math.sin(this.time * 12)).toFixed(3);
    // --- score / rank / best ---
    const scoreStr = this.score.toLocaleString('en-US');
    set('score', scoreStr, this.$['score-val']);
    const rank = this.computeRank(this.score);
    set('rank', rank, this.$['rank-code']);
    // streak
    set('streak', String(this.streak), this.$['streak-val']);
    // next milestone text
    let nextTxt = 'STREAK MAX';
    for (const key of ['uav', 'airstrike', 'gunship']) { const d = STREAK_DEFS[key]; if (!this.streakAwarded[key]) { nextTxt = `${d.name.split(' ').pop()} IN ${Math.max(0, d.at - this.streak)}`; break; } }
    set('snext', nextTxt, this.$['streak-next']);
    const pipSig = this.pipEls.map((el, i) => { const d = STREAK_DEFS[['uav', 'airstrike', 'gunship'][i]]; const reached = this.streak >= d.at; const ready = this.rewards[['uav', 'airstrike', 'gunship'][i]]; return reached ? (ready ? 'h' : 'o') : 'x'; }).join('');
    if (c.pips !== pipSig) { c.pips = pipSig; this.pipEls.forEach((el, i) => { el.className = { h: 'hot', o: 'on', x: '' }[pipSig[i]]; }); }
    // streak slot states
    const active = { uav: this.time < this.uavUntil, airstrike: this.time < this.airstrikeActiveUntil, gunship: this.time < this.gunshipUntil };
    for (const btn of this.streakButtons) {
      const key = btn.dataset.streak, state = active[key] ? 'active' : (this.rewards[key] && p.alive ? 'ready' : 'locked');
      if (c['slot_' + key] !== state) {
        c['slot_' + key] = state;
        btn.classList.toggle('ready', state === 'ready'); btn.classList.toggle('active', state === 'active'); btn.classList.toggle('locked', state === 'locked');
        btn.querySelector('.ss-state').textContent = state === 'active' ? (key === 'airstrike' ? 'INBOUND' : 'ACTIVE') : state === 'ready' ? 'READY' : 'LOCKED';
      }
    }
    // radar mode
    const radarMode = this.time < this.uavUntil ? 'UAV' : 'PASSIVE';
    if (c.radarMode !== radarMode) { c.radarMode = radarMode; this.$['radar-mode'].textContent = 'UAV ONLINE'; this.$['radar-mode'].classList.toggle('uav', radarMode === 'UAV'); if (radarMode !== 'UAV') this.$['radar-mode'].textContent = 'PASSIVE'; }

    // --- objective / wave / timer ---
    const hostiles = this.waveState === 'active' ? (this.aliveHostileCount() + this.waveQueue.length) : 0;
    let objText = 'ELIMINATE INSURGENTS';
    if (this.waveState === 'intermission') objText = `REGROUP — WAVE 0${this.nextWave} IN ${Math.max(0, Math.ceil(this.intermissionT))}S`;
    else if (this.waveState === 'ending') objText = 'EXTRACTION INBOUND';
    else if (this.endAt && !p.alive) objText = 'SIGNAL LOST';
    set('obj', objText, this.$['obj-text']);
    const waveShow = clamp(this.waveState === 'intermission' ? this.nextWave : Math.max(1, this.wave), 1, WAVE_COUNT);
    set('wave', String(waveShow).padStart(2, '0'), this.$['hud-wave']);
    set('hostiles', String(hostiles).padStart(2, '0'), this.$['hud-hostiles']);
    if (c.hostilesWarn !== (hostiles <= 2 && this.waveState === 'active')) { c.hostilesWarn = hostiles <= 2 && this.waveState === 'active'; this.$['hud-hostiles'].classList.toggle('warn', c.hostilesWarn); }
    set('timer', formatTime(this.time), this.$['hud-timer']);

    // --- weapon ---
    const id = w.id;
    if (c.wid !== id) {
      c.wid = id; this.$['weapon-name'].textContent = w.name; this.$['weapon-class'].textContent = w.cls; this.$['weapon-mode'].textContent = w.mode;
      this.$['weapon-slots'].querySelectorAll('.wslot').forEach((el, i) => el.classList.toggle('active', i === this.weaponIndex));
    }
    // weapon slots ammo-empty state
    const ammoSig = this.arsenal.map((a) => (a.mag + a.reserve > 0 ? '1' : '0')).join('') + this.weaponIndex;
    if (c.ammoSig !== ammoSig) { c.ammoSig = ammoSig; this.$['weapon-slots'].querySelectorAll('.wslot').forEach((el, i) => { el.classList.toggle('empty', this.arsenal[i].mag + this.arsenal[i].reserve === 0); el.classList.toggle('active', i === this.weaponIndex); }); }
    set('mag', String(e.mag), this.$['ammo-mag']); set('reserve', String(e.reserve), this.$['ammo-reserve']);
    const lowAmmo = e.mag <= Math.max(1, Math.ceil(w.mag * 0.25)), emptyAmmo = e.mag === 0;
    const ammoCls = emptyAmmo ? 'ammo-nums empty' : lowAmmo ? 'ammo-nums low' : 'ammo-nums';
    if (c.ammoCls !== ammoCls) { c.ammoCls = ammoCls; this.ammoNums.className = ammoCls; }
    // reload bar
    const reloadOn = g.reloading;
    if (c.reloadOn !== reloadOn) { c.reloadOn = reloadOn; this.$['reload-wrap'].classList.toggle('on', reloadOn); }
    if (reloadOn) {
      const pct = clamp(1 - g.reloadT / g.reloadDur, 0, 1);
      this.$['reload-fill'].style.width = `${(pct * 100).toFixed(1)}%`;
      const txt = `${g.reloadEmpty ? 'EMPTY RELOAD' : 'RELOADING'} // ${Math.max(0, g.reloadT).toFixed(1)}S`;
      set('rtext', txt, this.$['reload-text']);
    }
    // fire control / stance
    let adsTxt = 'HIP FIRE', adsCls = '';
    if (g.reloading) { adsTxt = 'RELOADING'; adsCls = 'reload'; }
    else if (g.switching) { adsTxt = 'SWITCHING'; }
    else if (smoothstep(g.adsT) > 0.5) { adsTxt = `${w.zoom.toFixed(2)}× ADS`; adsCls = 'ads'; }
    else if (p.sprinting) { adsTxt = 'SPRINT'; }
    set('adstxt', adsTxt, this.$['ads-readout']);
    if (c.adsCls !== adsCls) { c.adsCls = adsCls; this.$['ads-readout'].className = adsCls; }
    const stance = `${p.crouching ? 'CROUCHED' : 'STANDING'} · ${p.sprinting ? 'SPRINT' : smoothstep(g.adsT) > 0.5 ? 'ADS' : 'HIP'}`;
    set('stance', stance, this.$['stance-readout']);
    let regenTxt = 'REGEN READY', regenCls = '';
    if (p.health < p.maxHealth) {
      const since = this.time - p.lastDamageTime;
      if (since < REGEN_DELAY) { regenTxt = `REGEN IN ${(REGEN_DELAY - since).toFixed(1)}S`; regenCls = 'waiting'; }
      else { regenTxt = 'REGENERATING'; regenCls = 'healing'; }
    }
    set('regen', regenTxt, this.$['regen-readout']);
    if (c.regenCls !== regenCls) { c.regenCls = regenCls; this.$['regen-readout'].className = regenCls; }
    // --- crosshair ---
    const ads = smoothstep(g.adsT);
    const spread = this.effectiveSpread(w);
    const gap = clamp(3.5 + spread * 4.2 * (1 - ads * 0.45) + p.sprintT * 7 + g.lowerT * 12, 3.5, 68);
    if (c.gap === undefined || Math.abs(c.gap - gap) > 0.35) { c.gap = gap; this.$['crosshair'].style.setProperty('--gap', gap.toFixed(1) + 'px'); }
    if (c.chAds !== (ads > 0.45)) { c.chAds = ads > 0.45; this.$['crosshair'].classList.toggle('ads', c.chAds); }
    if (this.hitUntil && this.time > this.hitUntil) { this.hitUntil = 0; const ch = this.$['crosshair']; ch.classList.remove('hit', 'head', 'kill'); }
    // Enemy highlight under the reticle (cheap, throttled)
    if (!c.enemyCheckAt || this.time >= c.enemyCheckAt) {
      c.enemyCheckAt = this.time + 0.09;
      const o = this.camera.position, d = this.camera.getWorldDirection(this._v2);
      let onEnemy = false;
      for (const en of this.enemies) { if (en.alive && enemyHitTest(en, o.x, o.y, o.z, d.x, d.y, d.z, 70)) { const wh = this.world.raycast(o.x, o.y, o.z, d.x, d.y, d.z, 70); const h = enemyHitTest(en, o.x, o.y, o.z, d.x, d.y, d.z, 70); if (!wh || h.dist < wh.t) { onEnemy = true; break; } } }
      if (c.onEnemy !== onEnemy) { c.onEnemy = onEnemy; this.$['crosshair'].classList.toggle('enemy', onEnemy); }
    }
    // --- radar + compass + markers ---
    this.drawRadar();
    this.drawCompass();
    this.updateEnemyMarkers();
  }

  drawRadar() {
    if (this.lastRadarAt && this.time - this.lastRadarAt < 0.035) return;
    this.lastRadarAt = this.time;
    const ctx = this.radarCtx, W = 360, C = W / 2, R = 180, RANGE = 26, scale = 166 / RANGE;
    const p = this.player;
    ctx.clearRect(0, 0, W, W);
    ctx.save();
    ctx.beginPath(); ctx.arc(C, C, R, 0, TAU); ctx.clip();
    ctx.fillStyle = '#071013'; ctx.fillRect(0, 0, W, W);
    // map rotated so player's forward is up
    ctx.save(); ctx.translate(C, C); ctx.rotate(p.yaw);
    const mapSize = 73 * scale;
    if (this.radarBase) {
      ctx.globalAlpha = 0.88;
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(this.radarBase, (-36.5 - p.pos.x) * scale, (-36.5 - p.pos.z) * scale, mapSize, mapSize);
      ctx.globalAlpha = 1;
    }
    // range rings
    ctx.strokeStyle = 'rgba(88, 230, 223, 0.16)'; ctx.lineWidth = 1.5;
    for (const rr of [8, 16, 24]) { ctx.beginPath(); ctx.arc(0, 0, rr * scale, 0, TAU); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(-W, 0); ctx.lineTo(W, 0); ctx.moveTo(0, -W); ctx.lineTo(0, W); ctx.strokeStyle = 'rgba(88, 230, 223, 0.07)'; ctx.stroke();
    // contacts
    const uav = this.time < this.uavUntil;
    for (const e of this.enemies) {
      if (!e.alive) continue;
      const dx = (e.pos.x - p.pos.x) * scale, dz = (e.pos.z - p.pos.z) * scale;
      const dist = Math.hypot(dx, dz);
      const inRange = dist < (R / scale) - 3;
      const fired = this.time - (e.lastFireTime ?? -99) < 2.4;
      const closeVisible = dist < 15 * scale && (e.canSee || e.state === 'engage') && this.world.losClear(p.pos.x, p.camY, p.pos.z, e.pos.x, e.pos.y + 1.6 * e.size, e.pos.z, 0.1);
      if (!uav && !fired && !closeVisible) continue;
      if (!inRange && !uav) continue;
      let mx = dx, mz = dz;
      if (!inRange) { const k = (R / scale - 5) * scale / (dist || 1); mx *= k; mz *= k; }
      const alpha = inRange ? 1 : 0.65;
      const col = e.type === 'marksman' ? '#ff6a4a' : '#ff4a3e';
      ctx.globalAlpha = alpha;
      ctx.fillStyle = col; ctx.strokeStyle = 'rgba(0,0,0,0.6)'; ctx.lineWidth = 2;
      // diamond contact
      const s = e.type === 'bruiser' ? 9 : 7;
      ctx.save(); ctx.translate(mx, mz);
      if (fired && !uav) { // firing blip: pulse
        const pulse = 1 + 0.25 * Math.sin(this.time * 18 + e.pos.x);
        ctx.scale(pulse, pulse);
      }
      ctx.beginPath(); ctx.moveTo(0, -s); ctx.lineTo(s, 0); ctx.lineTo(0, s); ctx.lineTo(-s, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      if (e.type === 'marksman') { ctx.fillStyle = '#fff'; ctx.fillRect(-1.5, -1.5, 3, 3); }
      ctx.restore();
    }
    // live grenades as tiny orange dots
    ctx.fillStyle = '#ffb04a';
    for (const gr of this.grenades) { ctx.beginPath(); ctx.arc((gr.pos.x - p.pos.x) * scale, (gr.pos.z - p.pos.z) * scale, 3.5, 0, TAU); ctx.fill(); }
    ctx.restore();
    // player vision cone + arrow (screen up)
    const cone = ctx.createRadialGradient(C, C, 10, C, C, 92);
    cone.addColorStop(0, 'rgba(88, 230, 223, 0.26)'); cone.addColorStop(1, 'rgba(88, 230, 223, 0)');
    ctx.fillStyle = cone; ctx.beginPath(); ctx.moveTo(C, C); ctx.arc(C, C, 92, -Math.PI / 2 - 0.52, -Math.PI / 2 + 0.52); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.translate(C, C);
    ctx.fillStyle = '#58e6df'; ctx.strokeStyle = 'rgba(5,10,12,0.85)'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(0, -12); ctx.lineTo(8, 9); ctx.lineTo(0, 4.5); ctx.lineTo(-8, 9); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    // uav sweeping arc
    if (uav) {
      const sw = (this.time * 2.4) % TAU;
      ctx.strokeStyle = 'rgba(88, 230, 223, 0.5)'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(C, C, 130, sw - 0.4, sw + 0.15); ctx.stroke();
    }
    // subtle scanlines
    ctx.fillStyle = 'rgba(4, 10, 12, 0.22)';
    for (let y = 0; y < W; y += 4) ctx.fillRect(0, y, W, 1);
    ctx.restore();
    this.$['radar-coords'].textContent = `GRID ${Math.round(p.pos.x + 40).toString().padStart(2, '0')}·${Math.round(p.pos.z + 40).toString().padStart(2, '0')}`;
  }

  drawCompass() {
    const ctx = this.compassCtx, W = 640, H = 56, cx = W / 2;
    const p = this.player;
    ctx.clearRect(0, 0, W, H);
    let heading = ((-p.yaw * 180 / Math.PI) % 360 + 360) % 360;
    const ppd = 5.2; // pixels per degree
    const card = { 0: 'N', 45: 'NE', 90: 'E', 135: 'SE', 180: 'S', 225: 'SW', 270: 'W', 315: 'NW' };
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (let deg = 0; deg < 360; deg += 5) {
      let diff = deg - heading; if (diff > 180) diff -= 360; if (diff < -180) diff += 360;
      const x = cx + diff * ppd; if (x < 6 || x > W - 6) continue;
      const fade = clamp(1 - Math.abs(x - cx) / (W / 2), 0.15, 1);
      const major = deg % 45 === 0, mid = deg % 15 === 0;
      ctx.globalAlpha = fade;
      if (major) {
        ctx.fillStyle = deg === 0 ? '#ff9a3a' : '#f2ecdf';
        ctx.font = '700 23px "Barlow Condensed", "Arial Narrow", sans-serif';
        ctx.fillText(card[deg], x, 21);
        ctx.fillStyle = deg === 0 ? 'rgba(255,154,58,0.8)' : 'rgba(242,236,223,0.5)';
        ctx.fillRect(x - 1, 38, 2, 9);
      } else if (mid) {
        ctx.fillStyle = 'rgba(242,236,223,0.82)';
        ctx.font = '600 15px "IBM Plex Mono", monospace';
        ctx.fillText(String(deg), x, 21);
        ctx.fillStyle = 'rgba(242,236,223,0.35)'; ctx.fillRect(x - 0.75, 40, 1.5, 6);
      } else {
        ctx.fillStyle = 'rgba(242,236,223,0.35)'; ctx.fillRect(x - 0.5, 43, 1, 5);
      }
    }
    ctx.globalAlpha = 1;
    // center highlight notch
    ctx.fillStyle = '#ff8a2a'; ctx.fillRect(cx - 1.5, 2, 3, 12);
    this.$['heading-deg'].textContent = String(Math.round(heading) % 360).padStart(3, '0');
  }

  updateEnemyMarkers() {
    const wrap = this.$['enemy-markers'];
    const uav = this.time < this.uavUntil && this.player.alive;
    // lazily create elements
    if (!this.markerEls) { this.markerEls = []; for (let i = 0; i < 16; i++) { const d = document.createElement('div'); d.className = 'enemy-marker hidden'; d.innerHTML = '<i class="em-diamond"></i><span class="em-dist"></span><span>HOSTILE</span>'; wrap.appendChild(d); this.markerEls.push(d); } }
    if (!uav) { if (this.markersShown) { this.markersShown = false; for (const m of this.markerEls) m.classList.add('hidden'); } return; }
    this.markersShown = true;
    const W = window.innerWidth, H = window.innerHeight, cam = this.camera, p = this.player;
    let mi = 0;
    for (const e of this.enemies) {
      if (!e.alive || mi >= this.markerEls.length) continue;
      const v = this._v3.set(e.pos.x, e.pos.y + 2.2 * e.size, e.pos.z).project(cam);
      if (v.z < -1 || v.z > 1) continue;
      const sx = (v.x * 0.5 + 0.6) * W, sy = (-v.y * 0.5 + 0.55) * H;
      if (sx < 135 || sx > W - 135 || sy < 124 || sy > H - 200) continue;
      const m = this.markerEls[mi++];
      m.classList.remove('hidden');
      m.style.left = `${sx.toFixed(0)}px`; m.style.top = `${sy.toFixed(0)}px`;
      const dist = Math.round(Math.hypot(e.pos.x - p.pos.x, e.pos.y - p.pos.y, e.pos.z - p.pos.z));
      const dEl = m.querySelector('.em-dist'); const txt = `${e.cls.label} · ${dist}M`; if (dEl.textContent !== txt) dEl.textContent = txt;
    }
    for (let i = mi; i < this.markerEls.length; i++) this.markerEls[i].classList.add('hidden');
  }
}

export { WEAPONS, WEAPON_BY_ID, FIRE_INTERVAL, ENEMY_CLASSES };

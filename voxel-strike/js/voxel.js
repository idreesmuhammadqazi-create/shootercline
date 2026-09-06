/* ===== VOXEL STRIKE — voxel world: storage, meshing (baked AO), raycast, mapgen ===== */
"use strict";
const VX = {
  X: 96, Y: 32, Z: 96, CS: 16,
  data: null, topColor: null, dirtyChunks: new Set(),
  playerSpawn: { x: 48, y: 6, z: 86, yaw: 0 },
  enemySpawns: [], waypoints: [],

  // type table: base color (linear-ish 0..1), indestructible flag
  T: {
    1: { c: [0.70, 0.60, 0.40], n: "sand" },
    2: { c: [0.60, 0.60, 0.58], n: "concrete" },
    3: { c: [0.56, 0.39, 0.20], n: "crate" },
    4: { c: [0.63, 0.57, 0.38], n: "sandbag" },
    5: { c: [0.36, 0.44, 0.47], n: "metal" },
    6: { c: [0.64, 0.41, 0.30], n: "brick" },
    7: { c: [0.33, 0.33, 0.34], n: "asphalt" },
    8: { c: [0.42, 0.53, 0.28], n: "scrub" },
    9: { c: [0.24, 0.25, 0.27], n: "bedrock", hard: true },
  },
  SHADE: { px: 0.80, nx: 0.80, py: 1.0, ny: 0.48, pz: 0.68, nz: 0.68 },
  AO_LV: [0.40, 0.60, 0.80, 1.0],

  idx(x, y, z) { return (y * VX.Z + z) * VX.X + x; },
  inb(x, y, z) { return x >= 0 && y >= 0 && z >= 0 && x < VX.X && y < VX.Y && z < VX.Z; },
  get(x, y, z) {
    if (y < 0) return 9;                 // bedrock floor
    if (y >= VX.Y) return 0;             // open sky
    if (x < 0 || z < 0 || x >= VX.X || z >= VX.Z) return 9; // solid world border
    return VX.data[VX.idx(x, y, z)];
  },
  solid(x, y, z) { return VX.get(x, y, z) !== 0; },
  set(x, y, z, v) {
    if (!VX.inb(x, y, z)) return;
    VX.data[VX.idx(x, y, z)] = v;
    VX.dirtyChunks.add(((y >> 4) * 6 + (z >> 4)) * 6 + (x >> 4));
    // neighbor chunks if on border
    if ((x & 15) === 0) VX.dirtyChunks.add(((y >> 4) * 6 + (z >> 4)) * 6 + ((x - 1) >> 4));
    if ((x & 15) === 15) VX.dirtyChunks.add(((y >> 4) * 6 + (z >> 4)) * 6 + ((x + 1) >> 4));
    if ((z & 15) === 0) VX.dirtyChunks.add(((y >> 4) * 6 + ((z - 1) >> 4)) * 6 + (x >> 4));
    if ((z & 15) === 15) VX.dirtyChunks.add(((y >> 4) * 6 + ((z + 1) >> 4)) * 6 + (x >> 4));
    if ((y & 15) === 0) VX.dirtyChunks.add((((y - 1) >> 4) * 6 + (z >> 4)) * 6 + (x >> 4));
    if ((y & 15) === 15) VX.dirtyChunks.add((((y + 1) >> 4) * 6 + (z >> 4)) * 6 + (x >> 4));
    VX.updateTop(x, z);
  },
  updateTop(x, z) {
    for (let y = VX.Y - 1; y >= 0; y--) {
      const v = VX.data[VX.idx(x, y, z)];
      if (v) { VX.topColor[x + z * VX.X] = [VX.T[v].c, y]; return; }
    }
    VX.topColor[x + z * VX.X] = [[0.1, 0.1, 0.1], 0];
  },

  /* ---------- meshing ---------- */
  // face table: normal + 4 corners (CCW not required; culling disabled)
  FACES: [
    { n: [1, 0, 0],  c: [[1,0,0],[1,1,0],[1,1,1],[1,0,1]], s: "px" },
    { n: [-1, 0, 0], c: [[0,0,1],[0,1,1],[0,1,0],[0,0,0]], s: "nx" },
    { n: [0, 1, 0],  c: [[0,1,1],[1,1,1],[1,1,0],[0,1,0]], s: "py" },
    { n: [0, -1, 0], c: [[0,0,0],[1,0,0],[1,0,1],[0,0,1]], s: "ny" },
    { n: [0, 0, 1],  c: [[1,0,1],[1,1,1],[0,1,1],[0,0,1]], s: "pz" },
    { n: [0, 0, -1], c: [[0,0,0],[0,1,0],[1,1,0],[1,0,0]], s: "nz" },
  ],

  buildChunkMesh(cx, cy, cz) {
    const pos = [], col = [], idx = [];
    const x0 = cx * 16, y0 = cy * 16, z0 = cz * 16;
    for (let y = y0; y < y0 + 16; y++) for (let z = z0; z < z0 + 16; z++) for (let x = x0; x < x0 + 16; x++) {
      const t = VX.data[VX.idx(x, y, z)];
      if (!t) continue;
      const tc = VX.T[t].c;
      const jitter = (U.hash3(x, y, z) - 0.5) * 0.10;
      for (let f = 0; f < 6; f++) {
        const F = VX.FACES[f], n = F.n;
        if (VX.solid(x + n[0], y + n[1], z + n[2])) continue;
        const shade = VX.SHADE[F.s];
        const base = idx.length === 0 ? 0 : pos.length / 3;
        const ao = [0, 0, 0, 0];
        // tangent axes for AO
        const t1 = n[0] !== 0 ? 1 : 0, t2 = n[2] !== 0 ? 1 : 2;
        for (let i = 0; i < 4; i++) {
          const c = F.c[i];
          const o1 = c[t1] ? 1 : -1, o2 = c[t2] ? 1 : -1;
          const p1 = [x + n[0], y + n[1], z + n[2]], p2 = p1.slice(), p3 = p1.slice();
          p1[t1] += o1; p2[t2] += o2; p3[t1] += o1; p3[t2] += o2;
          const s1 = VX.solid(p1[0], p1[1], p1[2]) ? 1 : 0;
          const s2 = VX.solid(p2[0], p2[1], p2[2]) ? 1 : 0;
          const cc = VX.solid(p3[0], p3[1], p3[2]) ? 1 : 0;
          ao[i] = (s1 && s2) ? 0 : 3 - (s1 + s2 + cc);
          const br = shade * VX.AO_LV[ao[i]];
          pos.push(x + c[0], y + c[1], z + c[2]);
          col.push(U.clamp(tc[0] * br + jitter * br, 0, 1),
                   U.clamp(tc[1] * br + jitter * br, 0, 1),
                   U.clamp(tc[2] * br + jitter * br, 0, 1));
        }
        // flip quad diagonal for symmetric AO interpolation
        if (ao[0] + ao[2] > ao[1] + ao[3]) idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
        else idx.push(base + 1, base + 2, base + 3, base + 1, base + 3, base);
      }
    }
    return { pos: new Float32Array(pos), col: new Float32Array(col), idx: new Uint16Array(idx) };
  },

  /* ---------- raycast (DDA) ---------- */
  raycast(ox, oy, oz, dx, dy, dz, maxD) {
    let x = Math.floor(ox), y = Math.floor(oy), z = Math.floor(oz);
    const stX = dx > 0 ? 1 : -1, stY = dy > 0 ? 1 : -1, stZ = dz > 0 ? 1 : -1;
    const tdX = dx !== 0 ? Math.abs(1 / dx) : 1e9;
    const tdY = dy !== 0 ? Math.abs(1 / dy) : 1e9;
    const tdZ = dz !== 0 ? Math.abs(1 / dz) : 1e9;
    let tmX = dx !== 0 ? (stX > 0 ? (x + 1 - ox) : (ox - x)) * tdX : 1e9;
    let tmY = dy !== 0 ? (stY > 0 ? (y + 1 - oy) : (oy - y)) * tdY : 1e9;
    let tmZ = dz !== 0 ? (stZ > 0 ? (z + 1 - oz) : (oz - z)) * tdZ : 1e9;
    let t = 0, n = [0, 0, 0];
    for (let i = 0; i < 256; i++) {
      if (tmX < tmY && tmX < tmZ) { x += stX; t = tmX; tmX += tdX; n = [-stX, 0, 0]; }
      else if (tmY < tmZ) { y += stY; t = tmY; tmY += tdY; n = [0, -stY, 0]; }
      else { z += stZ; t = tmZ; tmZ += tdZ; n = [0, 0, -stZ]; }
      if (t > maxD) return null;
      const v = VX.get(x, y, z);
      if (v) return { x, y, z, n, t, type: v,
        px: ox + dx * t, py: oy + dy * t, pz: oz + dz * t };
    }
    return null;
  },
  losClear(ax, ay, az, bx, by, bz) {
    const dx = bx - ax, dy = by - ay, dz = bz - az;
    const d = U.len3(dx, dy, dz);
    if (d < 0.001) return true;
    return !VX.raycast(ax, ay, az, dx / d, dy / d, dz / d, d - 0.15);
  },
  groundHeight(x, z) {
    const xi = Math.floor(x), zi = Math.floor(z);
    for (let y = VX.Y - 1; y >= 0; y--) if (VX.solid(xi, y, zi)) return y + 1;
    return 0;
  },

  /* ---------- destruction ---------- */
  destroySphere(cx, cy, cz, r) {
    const removed = [];
    const x0 = Math.max(0, Math.floor(cx - r)), x1 = Math.min(VX.X - 1, Math.ceil(cx + r));
    const y0 = Math.max(0, Math.floor(cy - r)), y1 = Math.min(VX.Y - 1, Math.ceil(cy + r));
    const z0 = Math.max(0, Math.floor(cz - r)), z1 = Math.min(VX.Z - 1, Math.ceil(cz + r));
    for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) {
      const v = VX.data[VX.idx(x, y, z)];
      if (!v || VX.T[v].hard) continue;
      const d = U.len3(x + 0.5 - cx, y + 0.5 - cy, z + 0.5 - cz);
      if (d < r * (0.85 + U.hash3(x, y, z) * 0.3)) {
        VX.set(x, y, z, 0);
        removed.push([x + 0.5, y + 0.5, z + 0.5, v]);
      }
    }
    return removed;
  },

  /* ---------- map generation ---------- */
  genMap() {
    const X = VX.X, Y = VX.Y, Z = VX.Z;
    VX.data = new Uint8Array(X * Y * Z);
    VX.topColor = new Array(X * Z);
    VX.dirtyChunks.clear();
    const fill = (x0, y0, z0, x1, y1, z1, t) => {
      for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++)
        if (VX.inb(x, y, z)) VX.data[VX.idx(x, y, z)] = t;
    };
    const clear = (x0, y0, z0, x1, y1, z1) => fill(x0, y0, z0, x1, y1, z1, 0);

    // --- terrain: mostly flat dusty ground with gentle bumps ---
    for (let z = 0; z < Z; z++) for (let x = 0; x < X; x++) {
      const n = U.fbm2(x * 0.045 + 9, z * 0.045 + 3, 3);
      let top = 2 + (n > 0.64 ? 1 : 0);
      if (x < 3 || z < 3 || x > X - 4 || z > Z - 4) top = 2; // flat near walls
      for (let y = 0; y <= top; y++) {
        let t = 1;
        if (y === 0) t = 7;
        else if (y === top) {
          const p = U.noise2(x * 0.13 + 50, z * 0.13 + 50);
          if (Math.abs(x - 48) < 3 || Math.abs(z - 48) < 3) t = 7;        // asphalt roads
          else if (p > 0.66) t = 8;                                        // scrub patches
          else t = 1;
        }
        VX.data[VX.idx(x, y, z)] = t;
      }
    }
    const G = 3; // walk level

    // --- perimeter wall (indestructible) ---
    for (let i = 0; i < X; i++) {
      fill(i, G, 0, i, G + 6, 0, 9); fill(i, G, Z - 1, i, G + 6, Z - 1, 9);
      fill(0, G, i, 0, G + 6, i, 9); fill(X - 1, G, i, X - 1, G + 6, i, 9);
    }

    // --- central 2-story strongpoint (concrete) ---
    {
      const x0 = 40, x1 = 56, z0 = 40, z1 = 56;
      // ground floor walls y=3..6
      fill(x0, G, z0, x1, G + 3, z0, 2); fill(x0, G, z1, x1, G + 3, z1, 2);
      fill(x0, G, z0, x0, G + 3, z1, 2); fill(x1, G, z0, x1, G + 3, z1, 2);
      // doors: south + east (2 wide, 3 tall)
      clear(46, G, z1, 48, G + 2, z1); clear(x1, G, 46, x1, G + 2, 48);
      // windows ground floor
      clear(43, G + 1, z0, 44, G + 2, z0); clear(52, G + 1, z0, 53, G + 2, z0);
      clear(x0, G + 1, 43, x0, G + 2, 44); clear(x0, G + 1, 52, x0, G + 2, 53);
      // floor slab y=7 with stair hole
      fill(x0, G + 4, z0, x1, G + 4, z1, 2);
      clear(42, G + 4, 42, 45, G + 4, 44); // stair opening (NW interior)
      // stairs up: steps along north wall interior
      for (let i = 0; i < 5; i++) fill(42 + i, G + i, 41, 42 + i, G + i, 41, 2);
      // second floor walls y=8..11 with windows
      fill(x0, G + 5, z0, x1, G + 8, z0, 2); fill(x0, G + 5, z1, x1, G + 8, z1, 2);
      fill(x0, G + 5, z0, x0, G + 8, z1, 2); fill(x1, G + 5, z0, x1, G + 8, z1, 2);
      clear(44, G + 6, z0, 46, G + 7, z0); clear(51, G + 6, z0, 53, G + 7, z0);
      clear(44, G + 6, z1, 46, G + 7, z1); clear(51, G + 6, z1, 53, G + 7, z1);
      clear(x0, G + 6, 44, x0, G + 7, 46); clear(x1, G + 6, 51, x1, G + 7, 53);
      // roof rim only (open roof so air support matters)
      fill(x0, G + 9, z0, x1, G + 9, z0, 2); fill(x0, G + 9, z1, x1, G + 9, z1, 2);
      fill(x0, G + 9, z0, x0, G + 9, z1, 2); fill(x1, G + 9, z0, x1, G + 9, z1, 2);
    }

    // --- brick house NW ---
    VX._house(fill, clear, 16, 16, 28, 26, G, 6, "S");
    // --- brick house SE ---
    VX._house(fill, clear, 68, 68, 80, 78, G, 6, "N");
    // --- brick house NE (ruined: no roof, broken wall) ---
    VX._house(fill, clear, 66, 14, 78, 24, G, 6, "W");
    clear(70, G + 4, 14, 78, G + 4, 24); // no roof
    clear(72, G, 24, 76, G + 3, 24);     // collapsed south wall

    // --- metal containers ---
    const cont = (x, z, w, d, rot) => {
      fill(x, G, z, x + w - 1, G + 1, z + d - 1, 5);
      if (rot) fill(x, G + 2, z, x + w - 1, G + 2, z + d - 1, 5);
    };
    cont(20, 52, 6, 2, false); cont(22, 54, 2, 6, false);
    cont(70, 42, 6, 2, true);  cont(60, 70, 2, 6, false);
    cont(30, 74, 6, 2, false); cont(12, 34, 2, 6, true);
    cont(84, 56, 2, 6, false);

    // --- sandbag lines (crouch cover) ---
    const bags = (x0, z0, x1, z1) => fill(x0, G, z0, x1, G, z1, 4);
    bags(34, 30, 40, 30); bags(56, 30, 62, 30);
    bags(34, 66, 40, 66); bags(56, 66, 62, 66);
    bags(30, 34, 30, 40); bags(30, 56, 30, 62);
    bags(66, 34, 66, 40); bags(66, 56, 66, 62);
    bags(14, 60, 20, 60); bags(76, 36, 82, 36);
    bags(44, 78, 52, 78); bags(44, 18, 52, 18);

    // --- watch tower SW ---
    {
      const x0 = 14, z0 = 74, s = 5;
      fill(x0, G, z0, x0, G + 5, z0, 3); fill(x0 + s, G, z0, x0 + s, G + 5, z0, 3);
      fill(x0, G, z0 + s, x0, G + 5, z0 + s, 3); fill(x0 + s, G, z0 + s, x0 + s, G + 5, z0 + s, 3);
      fill(x0 - 1, G + 5, z0 - 1, x0 + s + 1, G + 5, z0 + s + 1, 3); // platform
      fill(x0 - 1, G + 6, z0 - 1, x0 + s + 1, G + 6, z0 - 1, 3);     // rim N
      fill(x0 - 1, G + 6, z0 + s + 1, x0 + s + 1, G + 6, z0 + s + 1, 3);
      fill(x0 - 1, G + 6, z0 - 1, x0 - 1, G + 6, z0 + s + 1, 3);
      fill(x0 + s + 1, G + 6, z0 - 1, x0 + s + 1, G + 6, z0 + s + 1, 3);
      // crate steps up the side
      fill(x0 + s + 2, G, z0 + 1, x0 + s + 2, G, z0 + 2, 3);
      fill(x0 + s + 2, G, z0 + 3, x0 + s + 2, G + 1, z0 + 4, 3);
      fill(x0 + s + 1, G + 2, z0 + s + 1, x0 + s + 1, G + 2, z0 + s + 1, 3);
      fill(x0 + s, G + 3, z0 + s + 1, x0 + s, G + 3, z0 + s + 1, 3);
      fill(x0 + s - 1, G + 4, z0 + s, x0 + s - 1, G + 4, z0 + s, 3);
    }

    // --- crate clusters ---
    const crate = (x, z, h) => fill(x, G, z, x, G + h - 1, z, 3);
    const clusters = [[36,44],[60,52],[48,30],[24,40],[72,60],[44,62],[58,24],[26,66],[64,80],[80,30],[38,84],[10,44],[86,74]];
    for (const [cx, cz] of clusters) {
      crate(cx, cz, 2); crate(cx + 1, cz, 1); crate(cx, cz + 1, 1);
      if (U.hash3(cx, 0, cz) > 0.5) crate(cx + 1, cz + 1, 2);
      if (U.hash3(cx, 1, cz) > 0.6) crate(cx + 2, cz, 1);
    }

    // --- rubble scatter ---
    for (let i = 0; i < 60; i++) {
      const x = U.randi(6, X - 7), z = U.randi(6, Z - 7);
      if (Math.abs(x - 48) < 10 && Math.abs(z - 48) < 10) continue;
      if (VX.solid(x, G, z)) continue;
      VX.data[VX.idx(x, VX.groundHeight(x, z), z)] = U.hash3(x, 7, z) > 0.5 ? 2 : 6;
    }

    // --- spawns & waypoints ---
    VX.playerSpawn = { x: 48.5, y: 0, z: 88.5, yaw: 0 };
    VX.playerSpawn.y = VX.groundHeight(48, 88);
    VX.enemySpawns = [
      [8, 8], [48, 6], [88, 8], [6, 48], [90, 48], [8, 88], [88, 88], [48, 12], [12, 20], [84, 20],
    ].map(([x, z]) => ({ x: x + 0.5, y: VX.groundHeight(x, z), z: z + 0.5 }));
    VX.waypoints = [
      [16, 16], [48, 12], [80, 16], [84, 48], [80, 80], [48, 84], [16, 80], [12, 48],
      [48, 48], [30, 30], [66, 30], [66, 66], [30, 66], [48, 24], [24, 48], [72, 48],
    ].map(([x, z]) => ({ x: x + 0.5, y: VX.groundHeight(x, z), z: z + 0.5 }));

    // --- minimap top colors ---
    for (let z = 0; z < Z; z++) for (let x = 0; x < X; x++) VX.updateTop(x, z);
    // mark all chunks dirty
    for (let cy = 0; cy < Y / 16; cy++) for (let cz = 0; cz < Z / 16; cz++) for (let cx = 0; cx < X / 16; cx++)
      VX.dirtyChunks.add((cy * 6 + cz) * 6 + cx);
  },

  _house(fill, clear, x0, z0, x1, z1, G, t, doorSide) {
    fill(x0, G, z0, x1, G + 3, z0, t); fill(x0, G, z1, x1, G + 3, z1, t);
    fill(x0, G, z0, x0, G + 3, z1, t); fill(x1, G, z0, x1, G + 3, z1, t);
    const mx = (x0 + x1) >> 1, mz = (z0 + z1) >> 1;
    if (doorSide === "S") clear(mx - 1, G, z1, mx, G + 2, z1);
    if (doorSide === "N") clear(mx - 1, G, z0, mx, G + 2, z0);
    if (doorSide === "W") clear(x0, G, mz - 1, x0, G + 2, mz);
    clear(x0 + 2, G + 1, z0, x0 + 3, G + 2, z0); clear(x1 - 3, G + 1, z1, x1 - 2, G + 2, z1);
    clear(x1, G + 1, mz - 1, x1, G + 2, mz);
    fill(x0 - 1, G + 4, z0 - 1, x1 + 1, G + 4, z1 + 1, t); // roof slab with lip
  },
};

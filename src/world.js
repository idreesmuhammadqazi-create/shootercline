// VOXEL STRIKE — voxel world: storage, AO meshing, DDA raycasts, destruction, collision, A* navigation.
import * as THREE from 'three';
import { T, BLOCKS, linearColor } from './blocks.js';
import { hash2, hash3, clamp } from './utils.js';

export const SX = 80, SY = 24, SZ = 80, OFF = 40;
export const CS = 16, CW = SX / CS;

export const idx = (x, y, z) => (y * SZ + (z + OFF)) * SX + (x + OFF);
export const inGrid = (x, y, z) => x >= -OFF && x < SX - OFF && z >= -OFF && z < SZ - OFF && y >= 0 && y < SY;

const FACES = [
  { n: [1, 0, 0], c: [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]], shade: 0.90, color: 'side' },   // +X
  { n: [-1, 0, 0], c: [[0, 0, 1], [0, 1, 1], [0, 1, 0], [0, 0, 0]], shade: 0.86, color: 'side' }, // -X
  { n: [0, 1, 0], c: [[0, 1, 1], [1, 1, 1], [1, 1, 0], [0, 1, 0]], shade: 1.0, color: 'top' },   // +Y
  { n: [0, -1, 0], c: [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]], shade: 0.58, color: 'bottom' }, // -Y
  { n: [0, 0, 1], c: [[1, 0, 1], [1, 1, 1], [0, 1, 1], [0, 0, 1]], shade: 0.92, color: 'side' },  // +Z
  { n: [0, 0, -1], c: [[0, 0, 0], [0, 1, 0], [1, 1, 0], [1, 0, 0]], shade: 0.84, color: 'side' }, // -Z
];
const AO_LEVELS = [0.46, 0.65, 0.84, 1.0];

// Pre-linearised palette for the mesher
const LIN = BLOCKS.map((b) => {
  if (!b) return null;
  const top = linearColor(b.top), side = linearColor(b.side), bottom = linearColor(b.bottom);
  return { top, side, bottom, vary: b.vary || 0.04, glow: !!b.glow, hp: b.hp || 0, explosive: !!b.explosive };
});

export class VoxelWorld {
  constructor() {
    const N = SX * SY * SZ;
    this.data = new Uint8Array(N);
    this.hp = new Int16Array(N);
    this.group = new THREE.Group();
    this.group.name = 'voxel-world';
    this.solidMat = new THREE.MeshLambertMaterial({ vertexColors: true });
    this.glowMat = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
    this.chunks = new Array(CW * CW).fill(null);
    this.glowChunks = new Array(CW * CW).fill(null);
    this.dirty = new Set();
    this.bulk = false;
    this._buildNavBuffers();
  }

  _buildNavBuffers() {
    const N = SX * SY * SZ;
    this._g = new Float32Array(N);
    this._f = new Float32Array(N);
    this._parent = new Int32Array(N);
    this._seen = new Uint32Array(N);
    this._closed = new Uint32Array(N);
    this._stamp = 0;
    this._heap = [];
  }

  /* ------------------------------------------------------------------ */
  /*  Storage                                                            */
  /* ------------------------------------------------------------------ */
  get(x, y, z) {
    if (y < 0) return T.ROCK;
    if (y >= SY) return 0;
    if (x < -OFF || z < -OFF || x >= SX - OFF || z >= SZ - OFF) return T.ROCK;
    return this.data[(y * SZ + (z + OFF)) * SX + (x + OFF)];
  }
  isSolid(x, y, z) { return this.get(x, y, z) !== 0; }
  raw(x, y, z, type) {
    if (!inGrid(x, y, z)) return;
    const i = idx(x, y, z);
    this.data[i] = type;
    this.hp[i] = type ? (LIN[type]?.hp || 0) : 0;
  }
  markDirty(x, z) {
    if (this.bulk) return;
    const cx = Math.floor((x + OFF) / CS), cz = Math.floor((z + OFF) / CS);
    const lx = ((x + OFF) % CS + CS) % CS, lz = ((z + OFF) % CS + CS) % CS;
    const add = (a, b) => { if (a >= 0 && a < CW && b >= 0 && b < CW) this.dirty.add(b * CW + a); };
    add(cx, cz);
    if (lx === 0) add(cx - 1, cz); else if (lx === CS - 1) add(cx + 1, cz);
    if (lz === 0) add(cx, cz - 1); else if (lz === CS - 1) add(cx, cz + 1);
  }
  set(x, y, z, type) {
    if (!inGrid(x, y, z)) return;
    this.raw(x, y, z, type);
    this.markDirty(x, z);
  }
  fill(x0, y0, z0, x1, y1, z1, type) {
    if (x0 > x1) [x0, x1] = [x1, x0];
    if (y0 > y1) [y0, y1] = [y1, y0];
    if (z0 > z1) [z0, z1] = [z1, z0];
    for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) this.raw(x, y, z, type);
  }
  clear(x0, y0, z0, x1, y1, z1) { this.fill(x0, y0, z0, x1, y1, z1, 0); }

  /* ------------------------------------------------------------------ */
  /*  Chunk meshing with baked ambient occlusion                         */
  /* ------------------------------------------------------------------ */
  initMeshes() {
    this.disposeMeshes();
    for (let cz = 0; cz < CW; cz++) for (let cx = 0; cx < CW; cx++) this._rebuildChunk(cz * CW + cx);
  }
  disposeMeshes() {
    for (let i = 0; i < CW * CW; i++) {
      for (const arr of [this.chunks, this.glowChunks]) {
        const m = arr[i];
        if (m) { this.group.remove(m); m.geometry.dispose(); arr[i] = null; }
      }
    }
  }
  flushDirty() {
    if (!this.dirty.size) return;
    const list = [...this.dirty];
    this.dirty.clear();
    for (const ci of list) this._rebuildChunk(ci);
  }
  _rebuildChunk(ci) {
    const cx = ci % CW, cz = (ci / CW) | 0;
    for (const [arr, glow] of [[this.chunks, false], [this.glowChunks, true]]) {
      const old = arr[ci];
      if (old) { this.group.remove(old); old.geometry.dispose(); arr[ci] = null; }
      const data = this._meshChunk(cx, cz, glow);
      if (!data) continue;
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(data.pos, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(data.col, 3));
      geo.setIndex(new THREE.BufferAttribute(data.idx, 1));
      geo.computeVertexNormals();
      geo.computeBoundingSphere();
      const mesh = new THREE.Mesh(geo, glow ? this.glowMat : this.solidMat);
      mesh.castShadow = !glow;
      mesh.receiveShadow = !glow;
      mesh.matrixAutoUpdate = false;
      mesh.frustumCulled = true;
      mesh.name = `chunk-${cx}-${cz}-${glow ? 'glow' : 'solid'}`;
      this.group.add(mesh);
      arr[ci] = mesh;
    }
  }
  _meshChunk(cx, cz, glowPass) {
    const pos = [], col = [], indices = [];
    const x0 = cx * CS - OFF, z0 = cz * CS - OFF;
    const x1 = x0 + CS, z1 = z0 + CS;
    const solid = (x, y, z) => (this.get(x, y, z) !== 0 ? 1 : 0);
    for (let y = 0; y < SY; y++) {
      for (let z = z0; z < z1; z++) {
        for (let x = x0; x < x1; x++) {
          const t = this.data[(y * SZ + (z + OFF)) * SX + (x + OFF)];
          if (!t) continue;
          const def = LIN[t];
          if (!!def.glow !== glowPass) continue;
          const h = hash3(x, y, z);
          const vary = 1 + (h - 0.5) * 2 * def.vary;
          for (let f = 0; f < 6; f++) {
            const F = FACES[f], n = F.n;
            if (solid(x + n[0], y + n[1], z + n[2])) continue;
            const base = pos.length / 3;
            const cbase = def[F.color];
            const t1 = n[0] !== 0 ? 1 : 0, t2 = n[2] !== 0 ? 1 : 2;
            const ao = [0, 0, 0, 0];
            for (let i = 0; i < 4; i++) {
              const c = F.c[i];
              let br = F.shade * vary;
              if (!glowPass) {
                const o1 = c[t1] ? 1 : -1, o2 = c[t2] ? 1 : -1;
                const bx = x + n[0], by = y + n[1], bz = z + n[2];
                const p1 = [bx, by, bz]; p1[t1] += o1;
                const p2 = [bx, by, bz]; p2[t2] += o2;
                const p3 = [bx, by, bz]; p3[t1] += o1; p3[t2] += o2;
                const s1 = solid(p1[0], p1[1], p1[2]);
                const s2 = solid(p2[0], p2[1], p2[2]);
                const cc = solid(p3[0], p3[1], p3[2]);
                ao[i] = (s1 && s2) ? 0 : 3 - (s1 + s2 + cc);
                br *= AO_LEVELS[ao[i]];
              }
              pos.push(x + c[0], y + c[1], z + c[2]);
              if (glowPass) {
                // Pure emission with a hint of face-direction tint for readable edges
                const g = 0.88 + 0.12 * (F.color === 'top' ? 1 : F.color === 'bottom' ? -0.6 : 0);
                col.push(cbase[0] * g, cbase[1] * g, cbase[2] * g);
              } else {
                col.push(cbase[0] * br, cbase[1] * br, cbase[2] * br);
              }
            }
            if (glowPass || ao[0] + ao[2] > ao[1] + ao[3]) {
              indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
            } else {
              indices.push(base + 1, base + 2, base + 3, base + 1, base + 3, base);
            }
          }
        }
      }
    }
    if (!indices.length) return null;
    return {
      pos: new Float32Array(pos),
      col: new Float32Array(col),
      idx: new Uint32Array(indices),
    };
  }

  /* ------------------------------------------------------------------ */
  /*  Raycasting (DDA) & line of sight                                   */
  /* ------------------------------------------------------------------ */
  raycast(ox, oy, oz, dx, dy, dz, maxD = 120) {
    let x = Math.floor(ox), y = Math.floor(oy), z = Math.floor(oz);
    const stX = dx > 0 ? 1 : -1, stY = dy > 0 ? 1 : -1, stZ = dz > 0 ? 1 : -1;
    const tdX = dx !== 0 ? Math.abs(1 / dx) : 1e9;
    const tdY = dy !== 0 ? Math.abs(1 / dy) : 1e9;
    const tdZ = dz !== 0 ? Math.abs(1 / dz) : 1e9;
    let tmX = dx !== 0 ? (stX > 0 ? (x + 1 - ox) : (ox - x)) * tdX : 1e9;
    let tmY = dy !== 0 ? (stY > 0 ? (y + 1 - oy) : (oy - y)) * tdY : 1e9;
    let tmZ = dz !== 0 ? (stZ > 0 ? (z + 1 - oz) : (oz - z)) * tdZ : 1e9;
    let t = 0, n = [0, 1, 0];
    // If the origin is already inside a block, resolve immediately
    const first = this.get(x, y, z);
    if (first) return { x, y, z, n, t: 0, type: first, px: ox, py: oy, pz: oz };
    for (let i = 0; i < 420; i++) {
      if (tmX < tmY && tmX < tmZ) { x += stX; t = tmX; tmX += tdX; n = [-stX, 0, 0]; }
      else if (tmY < tmZ) { y += stY; t = tmY; tmY += tdY; n = [0, -stY, 0]; }
      else { z += stZ; t = tmZ; tmZ += tdZ; n = [0, 0, -stZ]; }
      if (t > maxD) return null;
      const v = this.get(x, y, z);
      if (v) return { x, y, z, n, t, type: v, px: ox + dx * t, py: oy + dy * t, pz: oz + dz * t };
    }
    return null;
  }
  losClear(ax, ay, az, bx, by, bz, margin = 0.05) {
    const dx = bx - ax, dy = by - ay, dz = bz - az;
    const d = Math.hypot(dx, dy, dz);
    if (d < 1e-4) return true;
    const hit = this.raycast(ax, ay, az, dx / d, dy / d, dz / d, Math.max(0, d - margin));
    return !hit;
  }

  /* ------------------------------------------------------------------ */
  /*  Entity collision                                                   */
  /* ------------------------------------------------------------------ */
  // AABB (x±r, y..y+h, z±r) vs. voxel grid. Treats the boundary as the "skin": touching a face is free.
  collides(x, y, z, r, h) {
    const eps = 0.001;
    const xa = Math.floor(x - r + eps), xb = Math.floor(x + r - eps);
    const ya = Math.floor(y + eps), yb = Math.floor(y + h - eps);
    const za = Math.floor(z - r + eps), zb = Math.floor(z + r - eps);
    for (let yy = ya; yy <= yb; yy++) for (let zz = za; zz <= zb; zz++) for (let xx = xa; xx <= xb; xx++) {
      if (this.get(xx, yy, zz) !== 0) return true;
    }
    return false;
  }
  // Ground height directly under a point (for particles etc.)
  floorAt(x, z) {
    const xi = Math.floor(x), zi = Math.floor(z);
    for (let y = SY - 1; y >= 0; y--) if (this.get(xi, y, zi) !== 0) return y + 1;
    return 1;
  }
  // Find a valid standing feet-Y for an entity at column (x,z) near yHint
  findStandY(x, z, yHint) {
    const xi = Math.floor(x), zi = Math.floor(z);
    const clear2 = (y) => this.get(xi, y, zi) === 0 && this.get(xi, y + 1, zi) === 0;
    const floor = (y) => this.get(xi, y - 1, zi) !== 0;
    const order = [0, 1, -1, 2, -2, -3, -4];
    for (const d of order) {
      const y = yHint + d;
      if (y < 1 || y >= SY - 1) continue;
      if (clear2(y) && floor(y)) return y;
    }
    return null;
  }
  cellStandable(x, y, z) {
    if (y < 1 || y >= SY - 1) return false;
    return this.get(x, y, z) === 0 && this.get(x, y + 1, z) === 0 && this.get(x, y - 1, z) !== 0;
  }
}

/* ---------------------------------------------------------------------- */
/*  Body movement with voxel collision, 1-block stair stepping & gravity   */
/* ---------------------------------------------------------------------- */
// Mutates pos and vel. Returns true when standing on ground after the move.
export function moveBody(world, pos, vel, dt, r, h, canStep = true) {
  let grounded = false;
  const stepUp = 1.0;
  // --- X axis ---
  const dx = vel.x * dt;
  if (dx !== 0) {
    const nx = pos.x + dx;
    if (!world.collides(nx, pos.y, pos.z, r, h)) pos.x = nx;
    else if (canStep && vel.y <= 0.15 && !world.collides(nx, pos.y + stepUp, pos.z, r, h)) {
      pos.x = nx; pos.y += stepUp; if (vel.y < 0) vel.y = 0; grounded = true;
    } else vel.x = 0;
  }
  // --- Z axis ---
  const dz = vel.z * dt;
  if (dz !== 0) {
    const nz = pos.z + dz;
    if (!world.collides(pos.x, pos.y, nz, r, h)) pos.z = nz;
    else if (canStep && vel.y <= 0.15 && !world.collides(pos.x, pos.y + stepUp, nz, r, h)) {
      pos.z = nz; pos.y += stepUp; if (vel.y < 0) vel.y = 0; grounded = true;
    } else vel.z = 0;
  }
  // --- Y axis ---
  const dy = vel.y * dt;
  if (dy !== 0) {
    const oldY = pos.y;
    const ny = pos.y + dy;
    if (dy < 0) {
      if (!world.collides(pos.x, ny, pos.z, r, h)) {
        pos.y = ny;
      } else {
        // binary search the contact height
        let lo = ny, hi = oldY;
        for (let i = 0; i < 12; i++) {
          const mid = (lo + hi) * 0.5;
          if (world.collides(pos.x, mid, pos.z, r, h)) lo = mid; else hi = mid;
        }
        pos.y = hi; // small epsilon above colliding position (hi is free)
        vel.y = 0; grounded = true;
      }
    } else {
      if (!world.collides(pos.x, ny, pos.z, r, h)) {
        pos.y = ny;
      } else {
        let lo = oldY, hi = ny;
        for (let i = 0; i < 12; i++) {
          const mid = (lo + hi) * 0.5;
          if (world.collides(pos.x, mid, pos.z, r, h)) hi = mid; else lo = mid;
        }
        pos.y = lo; vel.y = 0;
      }
    }
  }
  // If we're resting exactly on a floor but didn't move vertically, detect support
  if (!grounded && vel.y <= 0) {
    if (world.collides(pos.x, pos.y - 0.03, pos.z, r, h)) {
      grounded = true; pos.y = Math.round(pos.y * 1000) / 1000;
      if (vel.y < 0) vel.y = 0;
    }
  }
  return grounded;
}

/* ---------------------------------------------------------------------- */
/*  A* navigation on the voxel grid (handles stairs & multi-level spaces)  */
/* ---------------------------------------------------------------------- */
const DIRS8 = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.4142], [1, -1, 1.4142], [-1, 1, 1.4142], [-1, -1, 1.4142]];

VoxelWorld.prototype.standableCell = function (x, y, z) {
  return y >= 1 && y < SY - 2 && this.get(x, y - 1, z) !== 0 && this.get(x, y, z) === 0 && this.get(x, y + 1, z) === 0;
};

// Step from (x,z) at current feet height cy into column (nx,nz). Returns resulting feet Y or -1.
VoxelWorld.prototype._stepY = function (nx, nz, cy) {
  // Simple walk / fall at the same or lower level
  if (this.get(nx, cy, nz) === 0 && this.get(nx, cy + 1, nz) === 0) {
    if (this.get(nx, cy - 1, nz) !== 0) return cy;
    for (let ny = cy - 1; ny >= cy - 5 && ny >= 1; ny--) {
      if (this.get(nx, ny, nz) === 0 && this.get(nx, ny + 1, nz) === 0 && this.get(nx, ny - 1, nz) !== 0) return ny;
    }
    return -1;
  }
  // Step up exactly one block (stairs, kerbs, crates used as steps)
  if (cy + 2 < SY && this.get(nx, cy, nz) !== 0 && this.get(nx, cy + 1, nz) === 0 && this.get(nx, cy + 2, nz) === 0) {
    return cy + 1;
  }
  return -1;
};

// Find nearest standable cell around world position (x,z) with a y hint.
VoxelWorld.prototype.standCellNear = function (fx, fz, yHint) {
  const x = Math.floor(fx), z = Math.floor(fz);
  for (const d of [0, 1, -1, 2, -2, -3]) {
    const y = yHint + d;
    if (this.standableCell(x, y, z)) return { x, y, z };
  }
  return null;
};

// start/goal: {x, y, z} integer cell coords (feet level).
// Returns array of waypoints {x,y,z (world floats), cx,cy,cz} excluding the start cell, or null.
VoxelWorld.prototype.findPath = function (sx, sy, sz, gx, gy, gz, maxNodes = 4500) {
  if (this._stamp > 4e9) { this._seen.fill(0); this._closed.fill(0); this._stamp = 0; }
  const stamp = ++this._stamp;
  if (!inGrid(sx, sy, sz) || !inGrid(gx, gy, gz)) return null;
  const enc = (x, y, z) => (y * SZ + (z + OFF)) * SX + (x + OFF);
  const start = enc(sx, sy, sz), goal = enc(gx, gy, gz);
  if (start === goal) return [];
  const seen = this._seen, closed = this._closed, gScore = this._g, fScore = this._f, parent = this._parent;
  const heap = this._heap; heap.length = 0;
  const goalX = gx, goalZ = gz;
  const heur = (x, y, z) => {
    const ax = Math.abs(x - goalX), az = Math.abs(z - goalZ);
    return Math.max(ax, az) + 0.4142 * Math.min(ax, az) + Math.abs(y - gy) * 0.6;
  };
  const push = (id, f) => {
    heap.push(id);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (fScore[heap[p]] <= f) break;
      const tmp = heap[p]; heap[p] = heap[i]; heap[i] = tmp; i = p;
    }
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      let i = 0;
      for (;;) {
        let l = i * 2 + 1, r = l + 1, m = i;
        if (l < heap.length && fScore[heap[l]] < fScore[heap[m]]) m = l;
        if (r < heap.length && fScore[heap[r]] < fScore[heap[m]]) m = r;
        if (m === i) break;
        const tmp = heap[m]; heap[m] = heap[i]; heap[i] = tmp; i = m;
      }
    }
    return top;
  };

  seen[start] = stamp; gScore[start] = 0; fScore[start] = heur(sx, sy, sz); parent[start] = -1;
  push(start, fScore[start]);
  let expanded = 0, found = false;
  while (heap.length && expanded < maxNodes) {
    const cur = pop();
    if (closed[cur] === stamp) continue;
    closed[cur] = stamp;
    if (cur === goal) { found = true; break; }
    expanded++;
    const cxi = cur % SX, czi = ((cur / SX) | 0) % SZ, cyi = (cur / (SX * SZ)) | 0;
    const x = cxi - OFF, z = czi - OFF, y = cyi;
    const cg = gScore[cur];
    for (let d = 0; d < 8; d++) {
      const dx = DIRS8[d][0], dz = DIRS8[d][1];
      const nx = x + dx, nz = z + dz;
      if (nx < -34 || nx > 34 || nz < -34 || nz > 34) continue;
      // Diagonal moves require both orthogonal neighbours to be passable at this level
      if (dx !== 0 && dz !== 0) {
        const cyA = this._stepY(x + dx, z, y), cyB = this._stepY(x, z + dz, y);
        if (cyA < 0 || cyB < 0) continue;
        if (Math.abs(cyA - y) > 1 || Math.abs(cyB - y) > 1) continue;
      }
      const ny = this._stepY(nx, nz, y);
      if (ny < 1) continue;
      if (dyUp(ny, y) > 1) continue;
      const nid = enc(nx, ny, nz);
      if (closed[nid] === stamp) continue;
      const stepCost = DIRS8[d][2] + Math.abs(ny - y) * 0.18;
      const ng = cg + stepCost;
      if (seen[nid] !== stamp || ng < gScore[nid]) {
        seen[nid] = stamp; gScore[nid] = ng; parent[nid] = cur;
        fScore[nid] = ng + heur(nx, ny, nz);
        push(nid, fScore[nid]);
      }
    }
  }
  if (!found) return null;
  const path = [];
  let cur = goal, guard = 0;
  while (cur !== start && cur !== -1 && guard++ < 2000) {
    const cxi = cur % SX, czi = ((cur / SX) | 0) % SZ, cyi = (cur / (SX * SZ)) | 0;
    path.push({ x: cxi - OFF + 0.5, y: cyi, z: czi - OFF + 0.5, cx: cxi - OFF, cy: cyi, cz: czi - OFF });
    cur = parent[cur];
  }
  path.reverse();
  return path;
};
function dyUp(ny, y) { return ny - y > 1 ? ny - y : 0; }

/* ---------------------------------------------------------------------- */
/*  Destruction                                                            */
/* ---------------------------------------------------------------------- */
// Apply damage to a single voxel. Returns { hit, destroyed, type, explosive, def }
VoxelWorld.prototype.damageBlock = function (x, y, z, amount) {
  const t = this.get(x, y, z);
  if (!t) return { hit: false, destroyed: false };
  const def = LIN[t];
  const base = BLOCKS[t];
  if (!def.hp) return { hit: true, destroyed: false, type: t, def: base, indestructible: true };
  if (y <= 0 || Math.abs(x) >= 35 || Math.abs(z) >= 35) return { hit: true, destroyed: false, type: t, def: base, indestructible: true };
  const i = idx(x, y, z);
  this.hp[i] -= amount;
  if (this.hp[i] <= 0) {
    this.set(x, y, z, 0);
    return { hit: true, destroyed: true, type: t, explosive: def.explosive, def: base };
  }
  return { hit: true, destroyed: false, type: t, def: base };
};

// Remove destructible voxels inside a sphere (boundary & bedrock are protected).
// Returns removed entries: {x,y,z,type,explosive,def}
VoxelWorld.prototype.carveSphere = function (cx, cy, cz, radius, erosion = 0.22) {
  const removed = [];
  const x0 = Math.max(-34, Math.floor(cx - radius)), x1 = Math.min(34, Math.ceil(cx + radius));
  const y0 = Math.max(1, Math.floor(cy - radius)), y1 = Math.min(SY - 1, Math.ceil(cy + radius));
  const z0 = Math.max(-34, Math.floor(cz - radius)), z1 = Math.min(34, Math.ceil(cz + radius));
  for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) {
    const t = this.get(x, y, z);
    if (!t) continue;
    const def = LIN[t];
    if (!def.hp) continue;
    const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy, z + 0.5 - cz);
    if (d > radius * (1 - erosion * hash3(x, y, z))) continue;
    this.set(x, y, z, 0);
    removed.push({ x, y, z, type: t, explosive: def.explosive, def: BLOCKS[t] });
  }
  return removed;
};

// Rebuild the ground palette/top map for radar rendering (list of top blocks)
VoxelWorld.prototype.getTopMap = function (minX = -36, maxX = 36, minZ = -36, maxZ = 36) {
  const cols = maxX - minX + 1, rows = maxZ - minZ + 1;
  const topType = new Uint8Array(cols * rows), topY = new Uint8Array(cols * rows);
  for (let z = minZ; z <= maxZ; z++) for (let x = minX; x <= maxX; x++) {
    let ty = 0, tt = 0;
    for (let y = SY - 1; y >= 0; y--) {
      const t = this.get(x, y, z);
      if (t) { ty = y + 1; tt = t; break; }
    }
    const k = (z - minZ) * cols + (x - minX);
    topType[k] = tt; topY[k] = ty;
  }
  return { cols, rows, minX, minZ, topType, topY };
};

export { hash2 };

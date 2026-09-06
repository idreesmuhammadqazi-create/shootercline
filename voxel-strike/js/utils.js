/* ===== VOXEL STRIKE — utils: math, mat4, noise ===== */
"use strict";
const U = {
  clamp(v, a, b) { return v < a ? a : v > b ? b : v; },
  lerp(a, b, t) { return a + (b - a) * t; },
  // frame-rate independent damping factor
  damp(a, b, k, dt) { return U.lerp(a, b, 1 - Math.exp(-k * dt)); },
  rand(a, b) { return a + Math.random() * (b - a); },
  randi(a, b) { return Math.floor(U.rand(a, b + 1)); },
  choice(arr) { return arr[Math.floor(Math.random() * arr.length)]; },
  sign(v) { return v < 0 ? -1 : 1; },
  dist2(ax, az, bx, bz) { const dx = ax - bx, dz = az - bz; return dx * dx + dz * dz; },
  len3(x, y, z) { return Math.sqrt(x * x + y * y + z * z); },
  angLerp(a, b, t) {
    let d = (b - a) % (Math.PI * 2);
    if (d > Math.PI) d -= Math.PI * 2;
    if (d < -Math.PI) d += Math.PI * 2;
    return a + d * t;
  },
  // deterministic hash -> [0,1)
  hash3(x, y, z) {
    let h = (x * 374761393 + y * 668265263 + z * 2147483647) | 0;
    h = (h ^ (h >> 13)) * 1274126177;
    return (((h ^ (h >> 16)) >>> 0) % 10000) / 10000;
  },
  // smooth value noise 2D
  noise2(x, z) {
    const xi = Math.floor(x), zi = Math.floor(z);
    const xf = x - xi, zf = z - zi;
    const s = (t) => t * t * (3 - 2 * t);
    const a = U.hash3(xi, 0, zi), b = U.hash3(xi + 1, 0, zi);
    const c = U.hash3(xi, 0, zi + 1), d = U.hash3(xi + 1, 0, zi + 1);
    return U.lerp(U.lerp(a, b, s(xf)), U.lerp(c, d, s(xf)), s(zf));
  },
  fbm2(x, z, oct) {
    let v = 0, amp = 0.5, f = 1;
    for (let i = 0; i < oct; i++) { v += U.noise2(x * f, z * f) * amp; amp *= 0.5; f *= 2.1; }
    return v;
  },
  fmtTime(s) {
    s = Math.max(0, Math.floor(s));
    return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
  },
};

/* ---- minimal column-major mat4 ---- */
function m4ident() { const m = new Float32Array(16); m[0] = m[5] = m[10] = m[15] = 1; return m; }
function m4mul(a, b) {
  const o = new Float32Array(16);
  for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) {
    o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
  }
  return o;
}
function m4trans(x, y, z) { const m = m4ident(); m[12] = x; m[13] = y; m[14] = z; return m; }
function m4scale(x, y, z) { const m = m4ident(); m[0] = x; m[5] = y; m[10] = z; return m; }
function m4rotX(a) { const m = m4ident(), c = Math.cos(a), s = Math.sin(a); m[5] = c; m[6] = s; m[9] = -s; m[10] = c; return m; }
function m4rotY(a) { const m = m4ident(), c = Math.cos(a), s = Math.sin(a); m[0] = c; m[2] = -s; m[8] = s; m[10] = c; return m; }
function m4rotZ(a) { const m = m4ident(), c = Math.cos(a), s = Math.sin(a); m[0] = c; m[1] = s; m[4] = -s; m[5] = c; return m; }
function m4persp(fovDeg, aspect, near, far) {
  const f = 1 / Math.tan((fovDeg * Math.PI / 360)), m = new Float32Array(16);
  m[0] = f / aspect; m[5] = f;
  m[10] = (far + near) / (near - far); m[11] = -1;
  m[14] = (2 * far * near) / (near - far);
  return m;
}
/* camera view matrix: RZ(roll) * RX(-pitch) * RY(-yaw) * T(-eye) */
function m4view(eye, yaw, pitch, roll) {
  const t = m4trans(-eye[0], -eye[1], -eye[2]);
  return m4mul(m4rotZ(roll || 0), m4mul(m4rotX(-pitch), m4mul(m4rotY(-yaw), t)));
}
function fwdVec(yaw, pitch) {
  const cp = Math.cos(pitch);
  return [-Math.sin(yaw) * cp, Math.sin(pitch), -Math.cos(yaw) * cp];
}

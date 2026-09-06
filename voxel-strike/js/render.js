/* ===== VOXEL STRIKE — renderer: WebGL voxel chunks, boxes, particles, tracers ===== */
"use strict";
const RN = {
  gl: null, canvas: null, progWorld: null, progPts: null, progAdd: null,
  chunks: [], quality: 1,
  SKY: [0.62, 0.71, 0.80], FOG: [0.74, 0.72, 0.65], FOG_R: [34, 110],
  cam: { pos: [0, 5, 0], yaw: 0, pitch: 0, fov: 75 },

  init(canvas) {
    RN.canvas = canvas;
    const gl = canvas.getContext("webgl", { antialias: true, alpha: false }) ||
               canvas.getContext("experimental-webgl", { antialias: true, alpha: false });
    if (!gl) return false;
    RN.gl = gl;
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
    gl.disable(gl.CULL_FACE);
    gl.clearColor(RN.SKY[0], RN.SKY[1], RN.SKY[2], 1);

    const mk = (vs, fs) => {
      const compile = (type, src) => {
        const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.error(gl.getShaderInfoLog(s)); return null; }
        return s;
      };
      const p = gl.createProgram();
      gl.attachShader(p, compile(gl.VERTEX_SHADER, vs));
      gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fs));
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(p)); return null; }
      return p;
    };

    // world / boxes
    RN.progWorld = mk(
      "attribute vec3 aPos; attribute vec3 aCol; uniform mat4 uProj; uniform mat4 uView;" +
      "varying vec3 vCol; varying float vDist;" +
      "void main(){ vec4 vp = uView * vec4(aPos,1.0); gl_Position = uProj * vp; vCol = aCol; vDist = -vp.z; }",
      "precision mediump float; varying vec3 vCol; varying float vDist;" +
      "uniform vec3 uFog; uniform vec2 uFogR; uniform float uFogOn;" +
      "void main(){ float f = smoothstep(uFogR.x, uFogR.y, vDist) * uFogOn;" +
      "gl_FragColor = vec4(mix(vCol, uFog, f), 1.0); }");
    // points (particles)
    RN.progPts = mk(
      "attribute vec3 aPos; attribute vec4 aCol; attribute float aSize;" +
      "uniform mat4 uProj; uniform mat4 uView; varying vec4 vCol;" +
      "void main(){ vec4 vp = uView * vec4(aPos,1.0); gl_Position = uProj * vp;" +
      "float d = max(-vp.z, 0.1); gl_PointSize = clamp(aSize * 240.0 / d, 1.0, 64.0); vCol = aCol; }",
      "precision mediump float; varying vec4 vCol;" +
      "void main(){ vec2 d = gl_PointCoord - 0.5; if (abs(d.x) > 0.5 || abs(d.y) > 0.5) discard;" +
      "gl_FragColor = vec4(vCol.rgb, vCol.a); }");
    // additive quads (tracers / flashes)
    RN.progAdd = mk(
      "attribute vec3 aPos; attribute vec4 aCol; uniform mat4 uProj; uniform mat4 uView; varying vec4 vCol;" +
      "void main(){ gl_Position = uProj * uView * vec4(aPos,1.0); vCol = aCol; }",
      "precision mediump float; varying vec4 vCol; void main(){ gl_FragColor = vec4(vCol.rgb * vCol.a, vCol.a); }");

    // chunk GL objects: 6 x 2 x 6
    RN.chunks = [];
    for (let i = 0; i < 72; i++) {
      RN.chunks.push({
        vbo: gl.createBuffer(), cbo: gl.createBuffer(), ibo: gl.createBuffer(), n: 0,
      });
    }
    // dynamic buffers
    RN.boxVbo = gl.createBuffer(); RN.boxCbo = gl.createBuffer(); RN.boxIbo = gl.createBuffer();
    RN.ptsVbo = gl.createBuffer();
    RN.addVbo = gl.createBuffer();
    RN.resize();
    return true;
  },

  resize() {
    const c = RN.canvas, dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.width = Math.floor(c.clientWidth * dpr); c.height = Math.floor(c.clientHeight * dpr);
    if (RN.gl) RN.gl.viewport(0, 0, c.width, c.height);
  },

  syncChunks() {
    if (!VX.dirtyChunks.size) return;
    const gl = RN.gl;
    VX.dirtyChunks.forEach((key) => {
      const cz = Math.floor(key / 6) % 6, cy = Math.floor(key / 36), cx = key % 6;
      const mesh = VX.buildChunkMesh(cx, cy, cz);
      const ch = RN.chunks[key];
      gl.bindBuffer(gl.ARRAY_BUFFER, ch.vbo);
      gl.bufferData(gl.ARRAY_BUFFER, mesh.pos, gl.STATIC_DRAW);
      gl.bindBuffer(gl.ARRAY_BUFFER, ch.cbo);
      gl.bufferData(gl.ARRAY_BUFFER, mesh.col, gl.STATIC_DRAW);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ch.ibo);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.idx, gl.STATIC_DRAW);
      ch.n = mesh.idx.length;
    });
    VX.dirtyChunks.clear();
  },

  /* ---------- frame ---------- */
  beginFrame() {
    const gl = RN.gl, c = RN.cam;
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    RN.proj = m4persp(c.fov, RN.canvas.width / RN.canvas.height, 0.08, 220);
    RN.view = m4view(c.pos, c.yaw, c.pitch, c.roll || 0);
    // camera basis for billboards
    const cp = Math.cos(c.pitch), sp = Math.sin(c.pitch);
    RN.camFwd = [-Math.sin(c.yaw) * cp, sp, -Math.cos(c.yaw) * cp];
    RN.camRight = [Math.cos(c.yaw), 0, -Math.sin(c.yaw)];
    RN.camUp = [
      RN.camRight[1] * RN.camFwd[2] - RN.camRight[2] * RN.camFwd[1],
      RN.camRight[2] * RN.camFwd[0] - RN.camRight[0] * RN.camFwd[2],
      RN.camRight[0] * RN.camFwd[1] - RN.camRight[1] * RN.camFwd[0],
    ];
  },

  _useWorld(fogOn) {
    const gl = RN.gl, p = RN.progWorld;
    gl.useProgram(p);
    gl.uniformMatrix4fv(gl.getUniformLocation(p, "uProj"), false, RN.proj);
    gl.uniformMatrix4fv(gl.getUniformLocation(p, "uView"), false, RN.view);
    gl.uniform3fv(gl.getUniformLocation(p, "uFog"), RN.FOG);
    gl.uniform2fv(gl.getUniformLocation(p, "uFogR"), RN.FOG_R);
    gl.uniform1f(gl.getUniformLocation(p, "uFogOn"), fogOn ? 1 : 0);
    RN.aPosW = gl.getAttribLocation(p, "aPos"); RN.aColW = gl.getAttribLocation(p, "aCol");
  },

  drawWorld() {
    const gl = RN.gl;
    RN._useWorld(true);
    gl.disable(gl.BLEND);
    for (let i = 0; i < RN.chunks.length; i++) {
      const ch = RN.chunks[i];
      if (!ch.n) continue;
      gl.bindBuffer(gl.ARRAY_BUFFER, ch.vbo);
      gl.enableVertexAttribArray(RN.aPosW);
      gl.vertexAttribPointer(RN.aPosW, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, ch.cbo);
      gl.enableVertexAttribArray(RN.aColW);
      gl.vertexAttribPointer(RN.aColW, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ch.ibo);
      gl.drawElements(gl.TRIANGLES, ch.n, gl.UNSIGNED_SHORT, 0);
    }
  },

  /* ---------- dynamic boxes (entities, viewmodel) ---------- */
  boxPos: null, boxCol: null, boxIdx: null, boxN: 0, boxBase: 0,
  CUBE_FACES: [
    { n: [1,0,0],  c: [[.5,-.5,-.5],[.5,.5,-.5],[.5,.5,.5],[.5,-.5,.5]] },
    { n: [-1,0,0], c: [[-.5,-.5,.5],[-.5,.5,.5],[-.5,.5,-.5],[-.5,-.5,-.5]] },
    { n: [0,1,0],  c: [[-.5,.5,.5],[.5,.5,.5],[.5,.5,-.5],[-.5,.5,-.5]] },
    { n: [0,-1,0], c: [[-.5,-.5,-.5],[.5,-.5,-.5],[.5,-.5,.5],[-.5,-.5,.5]] },
    { n: [0,0,1],  c: [[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5],[-.5,-.5,.5]] },
    { n: [0,0,-1], c: [[-.5,-.5,-.5],[-.5,.5,-.5],[.5,.5,-.5],[.5,-.5,-.5]] },
  ],
  beginBoxes() {
    if (!RN.boxPos) {
      RN.boxPos = new Float32Array(24 * 3 * 512);
      RN.boxCol = new Float32Array(24 * 3 * 512);
      RN.boxIdx = new Uint16Array(36 * 512);
    }
    RN.boxN = 0; RN.boxBase = 0;
  },
  // m: mat4 transforming unit cube; color [r,g,b]; shade: apply directional shading
  pushBox(m, color, shade) {
    if (RN.boxBase >= 512 * 24 - 24) return;
    const P = RN.boxPos, C = RN.boxCol, I = RN.boxIdx;
    let vp = RN.boxBase;
    for (let f = 0; f < 6; f++) {
      const F = RN.CUBE_FACES[f];
      // rotate normal by matrix 3x3
      const nx = m[0]*F.n[0] + m[4]*F.n[1] + m[8]*F.n[2];
      const ny = m[1]*F.n[0] + m[5]*F.n[1] + m[9]*F.n[2];
      const nz = m[2]*F.n[0] + m[6]*F.n[1] + m[10]*F.n[2];
      let sh = 1;
      if (shade !== false) {
        const ax = Math.abs(nx), ay = Math.abs(ny), az = Math.abs(nz);
        if (ay >= ax && ay >= az) sh = ny > 0 ? 1.0 : 0.48;
        else if (ax >= az) sh = 0.80;
        else sh = 0.68;
      }
      for (let i = 0; i < 4; i++) {
        const c = F.c[i];
        const x = m[0]*c[0] + m[4]*c[1] + m[8]*c[2] + m[12];
        const y = m[1]*c[0] + m[5]*c[1] + m[9]*c[2] + m[13];
        const z = m[2]*c[0] + m[6]*c[1] + m[10]*c[2] + m[14];
        P[vp*3] = x; P[vp*3+1] = y; P[vp*3+2] = z;
        C[vp*3] = color[0]*sh; C[vp*3+1] = color[1]*sh; C[vp*3+2] = color[2]*sh;
        vp++;
      }
      const b = RN.boxBase + f * 4;
      I[RN.boxN++] = b; I[RN.boxN++] = b+1; I[RN.boxN++] = b+2;
      I[RN.boxN++] = b; I[RN.boxN++] = b+2; I[RN.boxN++] = b+3;
    }
    RN.boxBase = vp;
  },
  endBoxes(fogOn) {
    if (!RN.boxN) return;
    const gl = RN.gl;
    RN._useWorld(fogOn);
    gl.disable(gl.BLEND);
    gl.bindBuffer(gl.ARRAY_BUFFER, RN.boxVbo);
    gl.bufferData(gl.ARRAY_BUFFER, RN.boxPos.subarray(0, RN.boxBase * 3), gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(RN.aPosW);
    gl.vertexAttribPointer(RN.aPosW, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, RN.boxCbo);
    gl.bufferData(gl.ARRAY_BUFFER, RN.boxCol.subarray(0, RN.boxBase * 3), gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(RN.aColW);
    gl.vertexAttribPointer(RN.aColW, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, RN.boxIbo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, RN.boxIdx.subarray(0, RN.boxN), gl.DYNAMIC_DRAW);
    gl.drawElements(gl.TRIANGLES, RN.boxN, gl.UNSIGNED_SHORT, 0);
  },

  /* ---------- particles (gl.POINTS, square = voxel-y) ---------- */
  parts: [],
  spawnPart(o) {
    const cap = RN.quality > 0.5 ? 1600 : 500;
    if (RN.parts.length >= cap) RN.parts.splice(0, RN.parts.length - cap + 1);
    RN.parts.push({
      x: o.x, y: o.y, z: o.z, vx: o.vx || 0, vy: o.vy || 0, vz: o.vz || 0,
      life: o.life || 1, maxLife: o.life || 1, size: o.size || 1,
      r: o.c[0], g: o.c[1], b: o.c[2], grav: o.grav !== undefined ? o.grav : 14,
      drag: o.drag !== undefined ? o.drag : 0.6, add: !!o.add, glow: !!o.glow,
    });
  },
  debris(x, y, z, color, n, speed, size) {
    n = Math.round(n * RN.quality);
    for (let i = 0; i < n; i++) {
      const a = U.rand(0, Math.PI * 2), e = U.rand(-0.5, 1);
      const s = U.rand(speed * 0.3, speed);
      RN.spawnPart({ x, y, z, vx: Math.cos(a) * s, vy: e * s + speed * 0.35, vz: Math.sin(a) * s,
        life: U.rand(0.4, 1.1), size: U.rand(0.5, 1.1) * (size || 1),
        c: [color[0] * U.rand(0.7, 1.15), color[1] * U.rand(0.7, 1.15), color[2] * U.rand(0.7, 1.15)] });
    }
  },
  glow(x, y, z, color, n, speed, size, life) {
    n = Math.round(n * RN.quality);
    for (let i = 0; i < n; i++) {
      const a = U.rand(0, Math.PI * 2), e = U.rand(-1, 1);
      const s = U.rand(speed * 0.2, speed);
      RN.spawnPart({ x, y, z, vx: Math.cos(a) * s, vy: e * s, vz: Math.sin(a) * s,
        life: U.rand(life * 0.5, life), size: U.rand(1.2, 2.6) * (size || 1),
        c: color, grav: -1.5, drag: 2.2, add: true, glow: true });
    }
  },
  updateParticles(dt) {
    const P = RN.parts;
    for (let i = P.length - 1; i >= 0; i--) {
      const p = P[i];
      p.life -= dt;
      if (p.life <= 0) { P.splice(i, 1); continue; }
      p.vy -= p.grav * dt;
      const dr = Math.max(0, 1 - p.drag * dt);
      p.vx *= dr; p.vy *= dr; p.vz *= dr;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      // bounce off ground
      if (!p.glow && p.vy < 0 && VX.solid(Math.floor(p.x), Math.floor(p.y), Math.floor(p.z))) {
        p.y = Math.floor(p.y) + 1.01; p.vy *= -0.35; p.vx *= 0.6; p.vz *= 0.6;
      }
    }
  },

  /* ---------- tracers & flashes (additive quads) ---------- */
  tracers: [], flashes: [],
  tracer(ax, ay, az, bx, by, bz, color, width, life) {
    RN.tracers.push({ a: [ax, ay, az], b: [bx, by, bz], c: color, w: width || 0.05,
      life: life || 0.07, maxLife: life || 0.07 });
  },
  flash(x, y, z, size, color, life) {
    RN.flashes.push({ p: [x, y, z], s: size, c: color, life: life || 0.09, maxLife: life || 0.09 });
  },
  updateEffects(dt) {
    for (let i = RN.tracers.length - 1; i >= 0; i--) {
      RN.tracers[i].life -= dt;
      if (RN.tracers[i].life <= 0) RN.tracers.splice(i, 1);
    }
    for (let i = RN.flashes.length - 1; i >= 0; i--) {
      RN.flashes[i].life -= dt;
      if (RN.flashes[i].life <= 0) RN.flashes.splice(i, 1);
    }
  },

  drawParticlesAndEffects() {
    const gl = RN.gl;
    // --- points: two passes (debris = alpha, glow = additive) ---
    if (RN.parts.length) {
      const p = RN.progPts;
      gl.useProgram(p);
      gl.uniformMatrix4fv(gl.getUniformLocation(p, "uProj"), false, RN.proj);
      gl.uniformMatrix4fv(gl.getUniformLocation(p, "uView"), false, RN.view);
      const aPos = gl.getAttribLocation(p, "aPos"), aCol = gl.getAttribLocation(p, "aCol"), aSize = gl.getAttribLocation(p, "aSize");
      const drawSet = (wantAdd) => {
        let n = 0;
        for (const pt of RN.parts) {
          if (!!pt.add !== wantAdd) continue;
          n++;
        }
        if (!n) return;
        const data = new Float32Array(n * 8);
        let i = 0;
        for (const pt of RN.parts) {
          if (!!pt.add !== wantAdd) continue;
          const t = pt.life / pt.maxLife;
          data[i*8] = pt.x; data[i*8+1] = pt.y; data[i*8+2] = pt.z;
          data[i*8+3] = pt.r; data[i*8+4] = pt.g; data[i*8+5] = pt.b;
          data[i*8+6] = wantAdd ? t : Math.min(1, t * 2);
          data[i*8+7] = pt.size;
          i++;
        }
        gl.bindBuffer(gl.ARRAY_BUFFER, RN.ptsVbo);
        gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
        gl.enableVertexAttribArray(aPos); gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 32, 0);
        gl.enableVertexAttribArray(aCol); gl.vertexAttribPointer(aCol, 4, gl.FLOAT, false, 32, 12);
        gl.enableVertexAttribArray(aSize); gl.vertexAttribPointer(aSize, 1, gl.FLOAT, false, 32, 28);
        gl.enable(gl.BLEND);
        if (wantAdd) gl.blendFunc(gl.ONE, gl.ONE);
        else gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.drawArrays(gl.POINTS, 0, n);
      };
      drawSet(false);
      drawSet(true);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    }
    // --- additive quads: tracers + flashes ---
    const quads = [];
    for (const t of RN.tracers) {
      const al = t.life / t.maxLife;
      const dx = t.b[0]-t.a[0], dy = t.b[1]-t.a[1], dz = t.b[2]-t.a[2];
      const dl = Math.max(0.001, U.len3(dx, dy, dz));
      // side = normalize(cross(dir, camFwd)) * w
      let sx = dy * RN.camFwd[2] - dz * RN.camFwd[1];
      let sy = dz * RN.camFwd[0] - dx * RN.camFwd[2];
      let sz = dx * RN.camFwd[1] - dy * RN.camFwd[0];
      const sl = Math.max(0.001, U.len3(sx, sy, sz));
      const w = t.w;
      sx = sx / sl * w; sy = sy / sl * w; sz = sz / sl * w;
      quads.push({ v: [
        t.a[0]-sx, t.a[1]-sy, t.a[2]-sz, t.a[0]+sx, t.a[1]+sy, t.a[2]+sz,
        t.b[0]+sx, t.b[1]+sy, t.b[2]+sz, t.b[0]-sx, t.b[1]-sy, t.b[2]-sz,
      ], c: t.c, a: al });
    }
    for (const f of RN.flashes) {
      const al = f.life / f.maxLife, s = f.s * (1.6 - al * 0.6);
      const r = RN.camRight, u = RN.camUp;
      quads.push({ v: [
        f.p[0]-r[0]*s-u[0]*s, f.p[1]-r[1]*s-u[1]*s, f.p[2]-r[2]*s-u[2]*s,
        f.p[0]+r[0]*s-u[0]*s, f.p[1]+r[1]*s-u[1]*s, f.p[2]+r[2]*s-u[2]*s,
        f.p[0]+r[0]*s+u[0]*s, f.p[1]+r[1]*s+u[1]*s, f.p[2]+r[2]*s+u[2]*s,
        f.p[0]-r[0]*s+u[0]*s, f.p[1]-r[1]*s+u[1]*s, f.p[2]-r[2]*s+u[2]*s,
      ], c: f.c, a: al });
    }
    if (quads.length) {
      const p = RN.progAdd;
      gl.useProgram(p);
      gl.uniformMatrix4fv(gl.getUniformLocation(p, "uProj"), false, RN.proj);
      gl.uniformMatrix4fv(gl.getUniformLocation(p, "uView"), false, RN.view);
      const data = new Float32Array(quads.length * 6 * 7);
      let o = 0;
      for (const q of quads) {
        const order = [0, 1, 2, 0, 2, 3];
        for (const vi of order) {
          data[o++] = q.v[vi*3]; data[o++] = q.v[vi*3+1]; data[o++] = q.v[vi*3+2];
          data[o++] = q.c[0]; data[o++] = q.c[1]; data[o++] = q.c[2]; data[o++] = q.a;
        }
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, RN.addVbo);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
      const aPos = gl.getAttribLocation(p, "aPos"), aCol = gl.getAttribLocation(p, "aCol");
      gl.enableVertexAttribArray(aPos); gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 28, 0);
      gl.enableVertexAttribArray(aCol); gl.vertexAttribPointer(aCol, 4, gl.FLOAT, false, 28, 12);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
      gl.drawArrays(gl.TRIANGLES, 0, quads.length * 6);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    }
    gl.disable(gl.BLEND);
  },

  clearDepth() { RN.gl.clear(RN.gl.DEPTH_BUFFER_BIT); },
};

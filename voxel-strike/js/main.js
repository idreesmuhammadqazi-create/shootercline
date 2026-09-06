/* ===== VOXEL STRIKE — bootstrap & main loop ===== */
"use strict";
(function () {
  const canvas = document.getElementById("gl");
  if (!RN.init(canvas)) {
    document.body.innerHTML = '<div style="color:#fff;font-family:sans-serif;padding:40px">' +
      "<h1>WebGL unavailable</h1><p>VOXEL STRIKE needs WebGL. Try a desktop Chrome/Firefox/Edge.</p></div>";
    return;
  }
  VX.genMap();          // menu backdrop world
  RN.syncChunks();
  GM.init();
  let last = performance.now();
  function loop(now) {
    let dt = (now - last) / 1000;
    last = now;
    dt = Math.min(dt, 0.05); // clamp huge frames
    GM.dt = dt;
    GM.frame(dt);
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();

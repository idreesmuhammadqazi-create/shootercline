// VOXEL STRIKE — entry point
import { Game } from './game.js';

function boot() {
  const game = new Game();
  window.__VOXEL_STRIKE__ = game; // handy for debugging / automated verification
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();

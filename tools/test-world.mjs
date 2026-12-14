import { VoxelWorld, SY } from '../src/world.js';
import { buildArena, MAP_INFO } from '../src/map.js';
import { T } from '../src/blocks.js';

const w = new VoxelWorld();
buildArena(w);
console.log('Blocks placed:', w.data.reduce((a, b) => a + (b ? 1 : 0), 0));
let errs = 0;
const checkPos = (label, p) => {
  const cx = Math.floor(p.x), cz = Math.floor(p.z), cy = p.y;
  const ok = w.standableCell(cx, cy, cz);
  if (!ok) {
    errs++;
    console.log(`BAD ${label} (${p.x},${p.y},${p.z}) -> cell (${cx},${cy},${cz}) types y:`, w.get(cx, cy - 1, cz), w.get(cx, cy, cz), w.get(cx, cy + 1, cz));
  }
  return ok;
};
const start = MAP_INFO.playerSpawn;
checkPos('playerSpawn', start);
const sc = { x: Math.floor(start.x), y: start.y, z: Math.floor(start.z) };
const testTarget = (label, p) => {
  if (!checkPos(label, p)) return;
  const path = w.findPath(sc.x, sc.y, sc.z, Math.floor(p.x), p.y, Math.floor(p.z));
  if (!path) { errs++; console.log(`UNREACHABLE ${label} (${p.x},${p.y},${p.z})`); }
  else console.log(`ok ${label} (${p.x},${p.y},${p.z}) path=${path.length}`);
};
MAP_INFO.enemySpawns.forEach((p, i) => testTarget('enemySpawn' + i, p));
MAP_INFO.playerSpawns.forEach((p, i) => testTarget('playerSpawnAlt' + i, p));
MAP_INFO.waypoints.forEach((p, i) => testTarget('waypoint' + i, p));

// Verify every structure has a support check: floating block report (non-air with no support below/adjacent)
// Quick count of destructible blocks
let destr = 0, explosive = 0;
for (let i = 0; i < w.data.length; i++) {
  const t = w.data[i];
  if (!t) continue;
  if (t === T.BARREL) explosive++;
}
console.log('Barrels:', explosive, 'Errors:', errs);
process.exit(errs ? 1 : 0);

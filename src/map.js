// VOXEL STRIKE — "Dustline Outpost" arena authoring.
// Coordinates: X = east(+)/west(-), Z = south(+)/north(-), Y = up. Ground top is Y=1.
// Playable interior: x,z in [-34, 34]. Outer wall occupies |x| or |z| in {35,36}.
import { T } from './blocks.js';
import { hash2, valueNoise2 } from './utils.js';

export const MAP_INFO = {
  name: 'DUSTLINE OUTPOST',
  sector: 'SECTOR 07 // SAHEL PERIMETER',
  playerSpawn: { x: 0.5, y: 1, z: 30.5, yaw: 0 },
  playerSpawns: [
    { x: 0.5, y: 1, z: 30.5, yaw: 0 },
    { x: -3.5, y: 1, z: 31.5, yaw: 0 },
    { x: 4.5, y: 1, z: 31.5, yaw: 0 },
  ],
  enemySpawns: [
    { x: -32.5, y: 1, z: -24.5, label: 'WEST DEPOT' },
    { x: -19.5, y: 1, z: -31.5, label: 'GENERATOR' },
    { x: 0.5, y: 1, z: -31.5, label: 'NORTH GATE' },
    { x: 16.5, y: 1, z: -30.5, label: 'RADIO YARD' },
    { x: 32.5, y: 1, z: -20.5, label: 'EAST FLANK' },
    { x: 32.5, y: 1, z: 18.5, label: 'EAST ALLEY' },
    { x: 20.5, y: 1, z: 32.5, label: 'SOUTH-EAST' },
    { x: -20.5, y: 1, z: 32.5, label: 'SOUTH-WEST' },
    { x: 18.5, y: 1, z: 13.5, label: 'MARKET' },
    { x: -24.5, y: 1, z: 13.5, label: 'WEST YARD' },
  ],
  waypoints: [
    { x: 0.5, y: 1, z: 22.5 }, { x: 0.5, y: 1, z: 8.5 }, { x: 0.5, y: 1, z: -10.5 }, { x: 0.5, y: 1, z: -19.5 },
    { x: -11.5, y: 1, z: 5.5 }, { x: -20.5, y: 1, z: 13.5 }, { x: -24.5, y: 1, z: 7.5 }, { x: -19.5, y: 1, z: -1.5 },
    { x: -23.5, y: 1, z: -9.5 }, { x: -10.5, y: 1, z: -10.5 }, { x: 13.5, y: 1, z: -6.5 },
    { x: 11.5, y: 1, z: -19.5 }, { x: 19.5, y: 1, z: 15.5 }, { x: 22.5, y: 1, z: 5.5 }, { x: 35 - 1.5, y: 1, z: -8.5 },
    { x: -8.5, y: 1, z: 21.5 }, { x: 8.5, y: 1, z: 19.5 }, { x: -17.5, y: 1, z: 22.5 }, { x: 17.5, y: 1, z: 26.5 },
    // vertical waypoints (platforms / roofs / upper terrace)
    { x: 0.5, y: 4, z: -25.5 }, { x: 27.5, y: 4, z: -29.5 }, { x: -23.5, y: 7, z: -8.5 }, { x: 21.5, y: 6, z: -11.5 },
    { x: -27.5, y: 5, z: 21.5 },
  ],
};

export function buildArena(w) {
  w.bulk = true;
  w.data.fill(0);
  w.hp.fill(0);
  w.pointLights = [];
  w.glows = [];

  const raw = (x, y, z, t) => w.raw(x, y, z, t);
  const fill = w.fill.bind(w), clear = w.clear.bind(w);
  const set = (x, y, z, t) => raw(x, y, z, t);
  const box = (x0, y0, z0, x1, y1, z1, t) => fill(x0, y0, z0, x1, y1, z1, t);
  const ring = (x0, z0, x1, z1, y, t) => {
    fill(x0, y, z0, x1, y, z0, t); fill(x0, y, z1, x1, y, z1, t);
    fill(x0, y, z0, x0, y, z1, t); fill(x1, y, z0, x1, y, z1, t);
  };
  const glass = (x0, y0, z0, x1, y1, z1) => fill(x0, y0, z0, x1, y1, z1, T.WINDOW);
  const crate = (x, z, levels = 1, base = 1, type = T.CRATE_WOOD) => {
    for (let i = 0; i < levels; i++) raw(x, base + i, z, type);
  };
  const barrel = (x, z, base = 1) => { raw(x, base, z, T.BARREL); raw(x, base + 1, z, T.BARREL); };
  const lamp = (x, y, z, type = T.GLOW_WARM) => raw(x, y, z, type);
  const sandbags = (x0, z0, x1, z1, h = 2) => fill(x0, 1, z0, x1, h, z1, T.SANDBAG);
  const concreteWall = (x0, z0, x1, z1, h = 2) => fill(x0, 1, z0, x1, h, z1, T.CONCRETE);

  /* ================================================================== */
  /*  1. GROUND                                                          */
  /* ================================================================== */
  for (let z = -38; z <= 38; z++) {
    for (let x = -38; x <= 38; x++) {
      if (Math.abs(x) >= 37 || Math.abs(z) >= 37) { raw(x, 0, z, T.ROCK); continue; }
      const n = valueNoise2(x * 0.09 + 11, z * 0.09 - 4);
      const n2 = valueNoise2(x * 0.21 - 7, z * 0.21 + 19);
      let t = T.SAND;
      if (n > 0.66) t = T.GRASS; else if (n < 0.35) t = T.SAND_DARK;
      if (n2 > 0.82) t = T.SAND_DARK;
      raw(x, 0, z, t);
    }
  }
  const paintRect = (x0, z0, x1, z1, t) => fill(x0, 0, z0, x1, 0, z1, t);
  // Paved outer patrol ring
  paintRect(-34, -34, -32, 34, T.PAVE); paintRect(31, -34, 34, 34, T.PAVE);
  paintRect(-34, -34, 34, -30, T.PAVE); paintRect(-34, 31, 34, 34, T.PAVE);
  // Central plaza + cross streets
  paintRect(-12, -8, 12, 21, T.PAVE);
  paintRect(13, 9, 31, 12, T.PAVE); paintRect(-32, 9, -13, 12, T.PAVE);
  // Main north-south asphalt road through the plaza
  paintRect(-3, -22, 3, 34, T.ASPHALT);
  paintRect(-11, 21, 11, 33, T.PAVE); paintRect(-3, 21, 3, 34, T.ASPHALT);
  // Paving inside buildings / pads
  paintRect(-30, -17, -16, -3, T.PAVE);      // warehouse
  paintRect(15, -15, 29, -2, T.PAVE);        // villa
  paintRect(-30, 18, -25, 27, T.PAVE);       // office
  paintRect(25, 24, 29, 28, T.PAVE);         // generator shed
  paintRect(-28, -31, -23, -29, T.PAVE);     // NW shed
  // Hazard paving outside warehouse doors
  paintRect(-26, -1, -19, 0, T.ACCENT);
  paintRect(-15, -12, -14, -9, T.ACCENT);
  // Helipad paint (south-east of spawn)
  paintRect(3, 27, 8, 32, T.CONCRETE_DARK);
  for (let z = 28; z <= 31; z++) { raw(4, 0, z, T.WHITE_PAINT); raw(7, 0, z, T.WHITE_PAINT); }
  raw(5, 0, 29, T.WHITE_PAINT); raw(5, 0, 30, T.WHITE_PAINT); raw(6, 0, 29, T.WHITE_PAINT); raw(6, 0, 30, T.WHITE_PAINT);
  raw(5, 0, 28, T.ACCENT); raw(6, 0, 28, T.CONCRETE_DARK); raw(5, 0, 31, T.CONCRETE_DARK); raw(6, 0, 31, T.ACCENT);

  /* ================================================================== */
  /*  2. OUTER FORT WALLS                                                */
  /* ================================================================== */
  for (let y = 1; y <= 7; y++) {
    const t = y === 1 ? T.CONCRETE_DARK : (y === 7 ? T.SANDSTONE_DARK : T.SANDSTONE);
    // north & south
    fill(-36, y, -36, 36, y, -35, t); fill(-36, y, 35, 36, y, 36, t);
    // west & east
    fill(-36, y, -36, -35, y, 36, t); fill(35, y, -36, 36, y, 36, t);
  }
  for (let i = -36; i <= 36; i++) {
    const t = T.SANDSTONE_DARK;
    if ((i & 1) === 0) {
      raw(i, 8, -36, t); raw(i, 8, -35, T.SANDSTONE); raw(i, 8, 35, T.SANDSTONE); raw(i, 8, 36, t);
      raw(-36, 8, i, t); raw(-35, 8, i, T.SANDSTONE); raw(35, 8, i, T.SANDSTONE); raw(36, 8, i, t);
    }
  }
  // Corner bastions
  for (const [cx, cz] of [[-36, -36], [35, -36], [-36, 35], [35, 35]]) {
    fill(cx, 1, cz, cx + 1, 10, cz + 1, T.SANDSTONE_DARK);
    fill(cx, 7, cz, cx + 1, 7, cz + 1, T.CONCRETE_DARK);
    fill(cx, 11, cz, cx + 1, 11, cz + 1, T.SANDSTONE);
    raw(cx + (cx < 0 ? 0 : 1), 12, cz + (cz < 0 ? 0 : 1), T.GLOW_RED);
    // decorative buttress
    const bx = cx < 0 ? -34 : 34, bz = cz < 0 ? -34 : 34;
    fill(cx < 0 ? -36 : 35, 1, cz < 0 ? -36 : 35, cx < 0 ? -35 : 36, 8, cz < 0 ? -36 : 36, T.SANDSTONE_DARK);
    raw(bx, 1, bz, T.CONCRETE); raw(bx, 2, bz, T.CONCRETE_DARK);
  }
  // Banners hanging high on the inner faces of the walls
  const banner = (x, z, c1 = T.CORAL, c2 = T.MUSTARD) => {
    for (let y = 4; y <= 6; y++) raw(x, y, z, y === 5 ? c2 : c1);
  };
  for (const x of [-22, -8, 8, 22]) { banner(x, 34); banner(x, -34); }
  for (const z of [-20, 0, 20]) { banner(-34, z, T.TEAL, T.MUSTARD); banner(34, z, T.CORAL, T.WHITE_PAINT); }

  /* ================================================================== */
  /*  3. NORTH ZONE — checkpoint, generator shed, radio overlook         */
  /* ================================================================== */
  // --- North Gate checkpoint platform (top Y=4) ---
  fill(-6, 1, -29, 6, 3, -23, T.CONCRETE);
  fill(-6, 1, -29, 6, 1, -23, T.CONCRETE_DARK);
  // stairs x -2..2 on south side
  fill(-2, 1, -22, 2, 2, -22, T.CONCRETE); fill(-2, 1, -21, 2, 1, -21, T.CONCRETE);
  // cover on top
  fill(-6, 4, -29, -6, 4, -25, T.CONCRETE_DARK); fill(6, 4, -29, 6, 4, -25, T.CONCRETE_DARK);
  fill(-5, 4, -24, -3, 4, -24, T.SANDBAG); fill(3, 4, -24, 5, 4, -24, T.SANDBAG);
  fill(-1, 4, -25, 1, 4, -25, T.SANDBAG); // center notch cover
  // comms mast
  raw(-5, 4, -28, T.CRATE_OLIVE); raw(5, 4, -28, T.CRATE_WOOD); raw(5, 5, -28, T.CRATE_WOOD);
  fill(6, 4, -29, 6, 5, -29, T.METAL_DARK); raw(6, 6, -29, T.GLOW_RED);
  // hazard stripe on platform lip
  for (let x = -5; x <= 5; x += 2) raw(x, 3, -23, T.ACCENT);

  // --- NW generator shed (top Y=5) ---
  fill(-29, 1, -32, -22, 3, -28, T.SANDSTONE);
  fill(-29, 1, -32, -22, 1, -28, T.SANDSTONE_DARK);
  clear(-28, 1, -31, -23, 3, -29);
  // south door
  clear(-26, 1, -28, -24, 3, -28);
  // glass windows
  glass(-22, 2, -30, -22, 3, -29); glass(-29, 2, -31, -29, 2, -30);
  fill(-30, 4, -33, -21, 4, -27, T.ROOF);
  // roof trim + AC
  fill(-30, 4, -33, -21, 4, -33, T.CONCRETE_DARK);
  fill(-28, 5, -31, -27, 5, -30, T.METAL_DARK);
  // machinery inside
  fill(-27, 1, -31, -25, 2, -31, T.METAL_DARK);
  raw(-26, 2, -31, T.GLOW_SCREEN); raw(-25, 1, -31, T.ACCENT);
  lamp(-25, 3, -30, T.GLOW_WARM);
  w.pointLights.push({ x: -25.5, y: 2.6, z: -30.2, color: 0xffb65e, intensity: 10, distance: 7 });
  // outside crates / barrel (east of the shed)
  crate(-20, -31, 1, 1, T.CRATE_WOOD); crate(-19, -31, 1, 1, T.CRATE_OLIVE);
  barrel(-21, -29);

  // --- NE Radio overlook (top Y=4) ---
  fill(23, 1, -32, 31, 3, -27, T.CONCRETE);
  fill(23, 1, -32, 31, 1, -27, T.CONCRETE_DARK);
  fill(26, 1, -26, 28, 2, -26, T.CONCRETE); // top Y=3
  fill(26, 1, -25, 28, 1, -25, T.CONCRETE); // top Y=2
  // top cover
  fill(23, 4, -31, 23, 4, -28, T.SANDSTONE); fill(31, 4, -32, 31, 4, -28, T.SANDSTONE_DARK);
  fill(25, 4, -32, 29, 4, -32, T.SANDSTONE);
  fill(24, 4, -30, 25, 4, -30, T.SANDBAG);
  // radio mast on platform corner
  fill(30, 4, -30, 30, 6, -30, T.METAL_DARK); raw(30, 7, -30, T.GLOW_RED);
  raw(26, 4, -31, T.CRATE_OLIVE); raw(27, 4, -31, T.CRATE_OLIVE);
  for (let x = 24; x <= 30; x += 2) raw(x, 3, -27, T.ACCENT);

  // --- North yard cover / storytelling ---
  fill(14, 1, -29, 14, 2, -26, T.CONCRETE);
  raw(14, 2, -29, T.ACCENT); raw(14, 2, -26, T.ACCENT);
  sandbags(9, -24, 12, -24, 2);
  crate(18, -31, 2, 1, T.CRATE_WOOD); crate(19, -31, 1, 1, T.CRATE_WOOD); crate(18, -30, 1, 1, T.CRATE_OLIVE);
  barrel(21, -30); barrel(21, -29);
  crate(10, -28, 1, 1, T.CRATE_OLIVE);
  // hazard signage posts near north gate
  fill(8, 1, -33, 8, 2, -33, T.CONCRETE_DARK); raw(8, 3, -33, T.ACCENT);
  fill(-8, 1, -33, -8, 2, -33, T.CONCRETE_DARK); raw(-8, 3, -33, T.ACCENT);

  /* ================================================================== */
  /*  4. WEST — "Ironworks" warehouse                                   */
  /* ================================================================== */
  const wx0 = -31, wx1 = -15, wz0 = -18, wz1 = -2;
  // walls y1..6
  fill(wx0, 1, wz0, wx1, 6, wz0, T.SANDSTONE); fill(wx0, 1, wz1, wx1, 6, wz1, T.SANDSTONE);
  fill(wx0, 1, wz0, wx0, 6, wz1, T.SANDSTONE); fill(wx1, 1, wz0, wx1, 6, wz1, T.SANDSTONE);
  // base course
  ring(wx0, wz0, wx1, wz1, 1, T.CONCRETE_DARK);
  // corner quoin stones
  for (const [cx, cz] of [[wx0, wz0], [wx1, wz0], [wx0, wz1], [wx1, wz1]]) {
    fill(cx - (cx === wx0 ? 0 : 0), 1, cz, cx, 6, cz, T.SANDSTONE_DARK);
  }
  // roof + skylight
  fill(wx0, 6, wz0, wx1, 6, wz1, T.ROOF);
  ring(wx0, wz0, wx1, wz1, 6, T.CONCRETE_DARK);
  fill(-27, 6, -13, -23, 6, -10, 0);
  // skylight glass panes? open hole for light
  // doors
  clear(-15, 1, -12, -15, 4, -9);         // east main entrance
  clear(-26, 1, -2, -19, 4, -2);          // south garage
  clear(-31, 1, -15, -31, 3, -14);        // west flank door
  // door hazard header
  for (let z = -12; z <= -9; z++) raw(-15, 5, z, T.ACCENT);
  for (let x = -26; x <= -19; x++) raw(x, 5, -2, T.ACCENT);
  raw(-31, 4, -15, T.ACCENT); raw(-31, 4, -14, T.ACCENT);
  // windows (glass)
  glass(-28, 3, -18, -26, 4, -18); glass(-21, 3, -18, -19, 4, -18);
  glass(-15, 3, -16, -15, 4, -14); glass(-15, 3, -6, -15, 4, -4);
  glass(-29, 3, -2, -28, 4, -2); glass(-17, 3, -2, -16, 4, -2);
  glass(-31, 3, -10, -31, 4, -8);
  // structural columns
  for (const [cx, cz] of [[-26, -12], [-20, -12], [-26, -6], [-20, -6]]) fill(cx, 1, cz, cx, 5, cz, T.CONCRETE_DARK);
  // hanging lamps
  lamp(-28, 5, -15, T.GLOW_WARM); lamp(-18, 5, -10, T.GLOW_WARM); lamp(-24, 5, -4, T.GLOW_WARM); lamp(-24, 5, -15, T.GLOW_WARM);
  w.pointLights.push({ x: -28.5, y: 4.4, z: -14.5, color: 0xffb45e, intensity: 20, distance: 13 });
  w.pointLights.push({ x: -18.5, y: 4.4, z: -9.5, color: 0xffb45e, intensity: 20, distance: 13 });
  // interior cargo
  crate(-29, -16, 2, 1, T.CRATE_WOOD); crate(-28, -16, 1); crate(-29, -15, 1);
  crate(-29, -7, 2, 1, T.CRATE_OLIVE); crate(-28, -7, 2, 1, T.CRATE_OLIVE);
  crate(-23, -15, 1, 1, T.CRATE_WOOD); crate(-22, -15, 1, 1, T.CRATE_WOOD);
  crate(-18, -13, 2, 1, T.CRATE_WOOD);
  crate(-29, -4, 1, 1, T.CRATE_WOOD); crate(-28, -4, 1, 1, T.CRATE_WOOD);
  barrel(-30, -11); barrel(-30, -10); crate(-22, -4, 1, 1, T.CRATE_OLIVE);
  // roof obstacles
  fill(-31, 7, -18, -27, 7, -18, T.SANDSTONE_DARK); fill(-19, 7, -18, -15, 7, -18, T.SANDSTONE_DARK);
  fill(-20, 7, -17, -18, 8, -15, T.CONCRETE_DARK); raw(-18, 8, -15, T.GLOW_CYAN);
  crate(-28, -16, 2, 7, T.CRATE_WOOD); crate(-27, -16, 1, 7, T.CRATE_OLIVE);
  fill(-24, 7, -3, -21, 7, -3, T.SANDBAG);
  barrel(-16, 7, -16); barrel(-30, 7, -5);
  // Exterior stairs to roof (east side), x -14..-12, z 3..-2
  for (let i = 0; i < 6; i++) {
    const z = 3 - i, top = 2 + i;
    fill(-14, 1, z, -12, top - 1, z, i % 2 === 0 ? T.CONCRETE : T.SANDSTONE);
  }
  raw(-14, 7, -2, T.ACCENT); raw(-12, 7, -2, T.ACCENT);
  // crates near stairs base
  crate(-11, 5, 1, 1, T.CRATE_WOOD);

  /* ================================================================== */
  /*  5. EAST — ruined villa / upper terrace                            */
  /* ================================================================== */
  const vx0 = 14, vx1 = 30, vz0 = -16, vz1 = -1;
  // ground floor walls y1..4
  fill(vx0, 1, vz0, vx1, 4, vz0, T.SANDSTONE); fill(vx0, 1, vz1, vx1, 4, vz1, T.SANDSTONE);
  fill(vx0, 1, vz0, vx0, 4, vz1, T.SANDSTONE); fill(vx1, 1, vz0, vx1, 4, vz1, T.SANDSTONE);
  ring(vx0, vz0, vx1, vz1, 1, T.SANDSTONE_DARK);
  ring(vx0, vz0, vx1, vz1, 4, T.BRICK);
  // doors
  clear(14, 1, -10, 14, 3, -8);       // west door
  clear(18, 1, -1, 21, 3, -1);        // south door
  clear(23, 1, -16, 25, 3, -16);      // north door
  // ground windows
  glass(14, 2, -14, 14, 3, -12); glass(14, 2, -6, 14, 3, -4);
  glass(30, 2, -12, 30, 3, -10); glass(30, 2, -6, 30, 3, -4);
  glass(15, 2, -1, 16, 3, -1); glass(26, 2, -1, 28, 3, -1);
  glass(17, 2, -16, 19, 3, -16); glass(28, 2, -16, 29, 3, -16);
  // upper slab y=5 over z -16..-8
  fill(vx0, 5, vz0, vx1, 5, -8, T.ROOF);
  ring(vx0, vz0, vx1, -8, 5, T.CONCRETE_DARK);
  // stairwell interior: x 26..29, z -3..-7
  for (let i = 0; i < 5; i++) {
    const z = -3 - i, top = 2 + i;
    fill(26, 1, z, 29, top - 1, z, T.SANDSTONE_DARK);
  }
  // upper floor perimeter walls y6..8 (open terrace: no roof)
  fill(vx0, 6, vz0, vx0, 8, -8, T.SANDSTONE); fill(vx1, 6, vz0, vx1, 8, -8, T.SANDSTONE);
  fill(vx0, 6, vz0, vx1, 8, vz0, T.SANDSTONE);
  ring(vx0, vz0, vx1, -8, 6, T.BRICK);
  // upper openings
  clear(14, 7, -13, 14, 8, -11);       // open west arch
  clear(20, 7, -16, 23, 8, -16);       // open north arch
  glass(30, 7, -13, 30, 8, -11);       // east window glass
  // front parapet (south edge of terrace) x 14..25 at y6, stair gap 26..29
  fill(vx0, 6, -8, 25, 6, -8, T.SANDSTONE_DARK);
  raw(vx0, 6, -8, T.SANDSTONE); raw(25, 6, -8, T.SANDSTONE);
  // terrace cover + crates
  fill(19, 6, -9, 23, 6, -9, T.SANDBAG);
  crate(17, -13, 2, 6, T.CRATE_WOOD); crate(18, -13, 1, 6, T.CRATE_OLIVE);
  barrel(29, 6, -15);
  crate(24, -5, 1, 1, T.CRATE_OLIVE); // ground floor
  // ground interior low wall / ruin
  fill(21, 1, -14, 21, 2, -11, T.BRICK);
  crate(16, -6, 2, 1, T.CRATE_WOOD); crate(17, -6, 1, 1, T.CRATE_WOOD); crate(16, -5, 1, 1, T.CRATE_OLIVE);
  crate(25, -13, 1, 1, T.CRATE_OLIVE);
  lamp(22, 4, -12, T.GLOW_WARM);
  w.pointLights.push({ x: 22.5, y: 3.4, z: -11.5, color: 0xffb45e, intensity: 14, distance: 11 });
  // exterior market-cloth awning over west door? small sandbag cover outside
  sandbags(11, -11, 11, -8, 2);
  crate(12, -14, 2, 1, T.CRATE_OLIVE);
  barrel(12, -3); crate(13, -3, 1, 1, T.CRATE_WOOD);
  // east flank crates
  crate(32, -13, 2, 1, T.CRATE_WOOD);

  /* ================================================================== */
  /*  6. SOUTH-WEST OFFICE & SOUTH-EAST GENERATOR STATION               */
  /* ================================================================== */
  // --- Depot office x -31..-24, z 17..28, top Y=5 ---
  fill(-31, 1, 17, -24, 4, 17, T.BRICK); fill(-31, 1, 28, -24, 4, 28, T.BRICK);
  fill(-31, 1, 17, -31, 4, 28, T.BRICK); fill(-24, 1, 17, -24, 4, 28, T.BRICK);
  ring(-31, 17, -24, 28, 1, T.SANDSTONE_DARK); ring(-31, 17, -24, 28, 4, T.SANDSTONE);
  clear(-24, 1, 20, -24, 3, 22);      // east door
  clear(-29, 1, 17, -27, 3, 17);      // north door
  glass(-29, 2, 28, -27, 3, 28); glass(-31, 2, 20, -31, 3, 22);
  glass(-26, 2, 17, -25, 3, 17); glass(-24, 2, 25, -24, 3, 26);
  // roof y4 (top Y=5)
  fill(-31, 4, 17, -24, 4, 28, T.ROOF);
  ring(-31, 17, -24, 28, 4, T.CONCRETE_DARK);
  clear(-29, 4, 24, -28, 4, 25); // small roof light-well
  // interior
  fill(-30, 1, 26, -28, 1, 26, T.WOOD); // desk
  lamp(-28, 3, 22, T.GLOW_WARM);
  w.pointLights.push({ x: -27.5, y: 2.8, z: 21.5, color: 0xffb45e, intensity: 13, distance: 10 });
  crate(-30, 18, 2, 1, T.CRATE_OLIVE); crate(-29, 27, 1, 1, T.CRATE_WOOD); crate(-25, 27, 1, 1, T.CRATE_WOOD);
  // roof furniture + parapet
  fill(-31, 5, 28, -24, 5, 28, T.SANDSTONE_DARK);
  fill(-30, 5, 25, -29, 5, 26, T.CONCRETE_DARK); raw(-29, 5, 25, T.GLOW_CYAN); // AC
  fill(-28, 5, 19, -26, 5, 19, T.SANDBAG);
  crate(-25, 27, 1, 5, T.CRATE_OLIVE);
  // exterior stairs to office roof: x -23..-21, z 26..23, tops 2..5
  for (let i = 0; i < 4; i++) {
    const z = 26 - i, top = 2 + i;
    fill(-23, 1, z, -21, top - 1, z, i % 2 === 0 ? T.CONCRETE : T.BRICK);
  }
  raw(-21, 5, 23, T.ACCENT);

  // --- SE generator station x 24..30, z 23..29, top Y=5 ---
  fill(24, 1, 23, 30, 4, 23, T.CONCRETE); fill(24, 1, 29, 30, 4, 29, T.CONCRETE);
  fill(24, 1, 23, 24, 4, 29, T.CONCRETE); fill(30, 1, 23, 30, 4, 29, T.CONCRETE);
  ring(24, 23, 30, 29, 1, T.CONCRETE_DARK); ring(24, 23, 30, 29, 4, T.SANDSTONE_DARK);
  clear(24, 1, 25, 24, 3, 27);        // west door
  clear(26, 1, 23, 28, 3, 23);        // north door
  glass(30, 2, 25, 30, 3, 27); glass(25, 2, 29, 27, 3, 29);
  fill(24, 4, 23, 30, 4, 29, T.ROOF); ring(24, 23, 30, 29, 4, T.CONCRETE_DARK);
  // interior machinery
  fill(28, 1, 24, 29, 2, 26, T.METAL_DARK); raw(28, 2, 24, T.GLOW_SCREEN); raw(29, 1, 26, T.ACCENT);
  lamp(26, 3, 26, T.GLOW_CYAN);
  w.pointLights.push({ x: 26.5, y: 2.8, z: 26.5, color: 0x54e6e0, intensity: 13, distance: 10 });
  crate(29, 28, 1, 1, T.CRATE_OLIVE); crate(28, 28, 1, 1, T.CRATE_WOOD);
  // roof units
  fill(28, 5, 25, 29, 6, 26, T.CONCRETE_DARK); raw(28, 6, 25, T.GLOW_RED);
  fill(25, 5, 28, 29, 5, 29, T.SANDSTONE_DARK);
  crate(26, 24, 1, 5, T.CRATE_WOOD);

  /* ================================================================== */
  /*  7. CENTRE — relay pylon, shipping containers, market stalls        */
  /* ================================================================== */
  // --- Relay pylon ---
  fill(-3, 1, -5, 3, 1, 1, T.CONCRETE_DARK);
  fill(-2, 2, -4, 2, 3, 0, T.CONCRETE);
  fill(-2, 2, -4, 2, 2, 0, T.CONCRETE_DARK);
  fill(-1, 4, -3, 1, 9, -1, T.CONCRETE_DARK);
  // glowing data conduits embedded in the pylon faces
  raw(0, 7, -1, T.GLOW_CYAN); raw(0, 8, -1, T.GLOW_CYAN);
  raw(0, 7, -3, T.GLOW_CYAN); raw(0, 8, -3, T.GLOW_CYAN);
  raw(-1, 7, -2, T.GLOW_CYAN); raw(1, 7, -2, T.GLOW_CYAN);
  raw(-1, 5, -2, T.GLOW_SCREEN); raw(1, 5, -2, T.GLOW_SCREEN);
  fill(-2, 10, -4, 2, 10, 0, T.CONCRETE);
  fill(-2, 11, -4, 2, 11, 0, T.CONCRETE_DARK);
  raw(0, 12, -2, T.METAL_DARK); raw(0, 13, -2, T.METAL_DARK); raw(0, 14, -2, T.GLOW_RED);

  // --- Shipping containers ---
  const container = (x0, z0, x1, z1, base, type, doorEnd = 'x0') => {
    fill(x0, base, z0, x1, base + 2, z1, type);
    const y2 = base + 2;
    // door seam / corner castings in dark steel
    if (doorEnd === 'x0' || doorEnd === 'x1') {
      const ex = doorEnd === 'x0' ? x0 : x1;
      for (let y = base; y <= y2; y++) {
        raw(ex, y, z0, T.METAL_DARK); raw(ex, y, z1, T.METAL_DARK);
        if ((z0 + z1) % 2 === 0) raw(ex, y, (z0 + z1) >> 1, T.METAL_DARK);
        raw(ex, y, z0 + 1, y === base + 1 ? T.ACCENT : type === T.CORAL ? T.METAL_DARK : T.METAL_DARK);
      }
    } else {
      const ez = doorEnd === 'z0' ? z0 : z1;
      for (let y = base; y <= y2; y++) {
        raw(x0, y, ez, T.METAL_DARK); raw(x1, y, ez, T.METAL_DARK);
        if ((x0 + x1) % 2 === 0) raw((x0 + x1) >> 1, y, ez, T.METAL_DARK);
        raw(x0 + 1, y, ez, y === base + 1 ? T.ACCENT : type);
      }
    }
    // top corner castings
    for (const [cxx, czz] of [[x0, z0], [x0, z1], [x1, z0], [x1, z1]]) raw(cxx, y2, czz, T.METAL_DARK);
  };
  // Teal container A: x -13..-6, z 14..16, top Y=4
  fill(-13, 1, 14, -6, 3, 16, T.TEAL);
  for (let y = 1; y <= 3; y++) { raw(-13, y, 14, T.METAL_DARK); raw(-13, y, 16, T.METAL_DARK); raw(-13, y, 15, T.METAL_DARK); raw(-13, y, 15, T.METAL_DARK); }
  // B on top: Coral x -13..-11, z 10..16, base Y=4, top Y=7
  fill(-13, 4, 10, -11, 6, 16, T.CORAL);
  for (let y = 4; y <= 6; y++) {
    raw(-13, y, 10, T.METAL_DARK); raw(-11, y, 10, T.METAL_DARK); raw(-12, y, 10, y === 5 ? T.ACCENT : T.METAL_DARK);
    raw(-13, y, 16, T.METAL_DARK); raw(-11, y, 16, T.METAL_DARK); raw(-12, y, 16, y === 5 ? T.ACCENT : T.METAL_DARK);
  }
  // roof trims for A (top y=3)
  for (const [cxx, czz] of [[-13, 14], [-13, 16], [-6, 14], [-6, 16]]) raw(cxx, 3, czz, T.METAL_DARK);
  // Mustard container C: x 7..9, z 7..13, top Y=4
  fill(7, 1, 7, 9, 3, 13, T.MUSTARD);
  for (let y = 1; y <= 3; y++) {
    raw(7, y, 13, T.METAL_DARK); raw(9, y, 13, T.METAL_DARK); raw(8, y, 13, y === 2 ? T.ACCENT : T.METAL_DARK);
    raw(7, y, 7, T.METAL_DARK); raw(9, y, 7, T.METAL_DARK);
  }
  // small crate steps beside containers
  crate(-5, 14, 1, 1, T.CRATE_WOOD); crate(-5, 15, 2, 1, T.CRATE_WOOD); raw(-5, 3, 15, T.CRATE_OLIVE);
  crate(10, 8, 1, 1, T.CRATE_OLIVE); crate(10, 9, 2, 1, T.CRATE_OLIVE);
  crate(10, 13, 1, 1, T.CRATE_WOOD);

  // --- Market stalls ---
  // West stall: posts x -22/-18, z 8/11; striped roof Y=4
  for (const [px, pz] of [[-22, 8], [-22, 11], [-18, 8], [-18, 11]]) fill(px, 1, pz, px, 3, pz, T.WOOD);
  for (let x = -23; x <= -17; x++) for (let z = 7; z <= 12; z++) raw(x, 4, z, ((x + z) & 1) ? T.CORAL : T.TEAL);
  fill(-23, 4, 7, -23, 4, 12, T.METAL_DARK);
  crate(-21, 10, 2, 1, T.CRATE_WOOD); crate(-20, 10, 1, 1, T.CRATE_OLIVE); crate(-19, 9, 2, 1, T.CRATE_WOOD);
  barrel(-21, 9);
  // East stall: posts x 17/21, z 7/10; roof x 16..22, z 6..11
  for (const [px, pz] of [[17, 7], [17, 10], [21, 7], [21, 10]]) fill(px, 1, pz, px, 3, pz, T.WOOD);
  for (let x = 16; x <= 22; x++) for (let z = 6; z <= 11; z++) raw(x, 4, z, ((x + z) & 1) ? T.MUSTARD : T.CORAL);
  fill(16, 4, 6, 22, 4, 6, T.METAL_DARK);
  crate(19, 9, 2, 1, T.CRATE_OLIVE); crate(20, 9, 1, 1, T.CRATE_WOOD); crate(18, 8, 1, 1, T.CRATE_WOOD);
  barrel(20, 8);
  // stalls glow sign
  lamp(-23, 3, 8, T.GLOW_WARM); lamp(16, 3, 8, T.GLOW_WARM);

  /* ================================================================== */
  /*  8. LOW COVER, BARRIERS, VEHICLES, CRATES                           */
  /* ================================================================== */
  // Concrete barriers around the plaza
  concreteWall(-9, 4, -7, 4, 2); raw(-9, 2, 4, T.ACCENT); raw(-7, 2, 4, T.ACCENT);
  concreteWall(6, 5, 8, 5, 2); raw(6, 2, 5, T.ACCENT); raw(8, 2, 5, T.ACCENT);
  sandbags(-6, 8, -4, 8, 2);
  sandbags(4, 9, 6, 9, 2);
  concreteWall(11, 2, 11, 4, 2); raw(11, 2, 2, T.SANDSTONE); raw(11, 2, 4, T.SANDSTONE);
  concreteWall(-12, -6, -10, -6, 2);
  concreteWall(12, -8, 12, -6, 2);

  // Central-south cover
  concreteWall(-2, 11, 2, 11, 1); // low walk-over kerb barrier
  sandbags(8, 17, 11, 17, 2);
  sandbags(-10, 17, -7, 17, 2);
  crate(12, 15, 2, 1, T.CRATE_OLIVE); crate(13, 15, 1, 1, T.CRATE_WOOD);
  crate(-4, 18, 1, 1, T.CRATE_WOOD);

  // Parked trucks
  const truck = (x0, z0, facing = 1) => {
    // chassis x0..x0+4, z0..z0+1, top Y=3
    fill(x0, 1, z0, x0 + 4, 2, z0 + 1, T.OLIVE_METAL);
    // wheels
    for (const wx of [x0 + 1, x0 + 3]) for (const wz of [z0, z0 + 1]) raw(wx, 1, wz, T.TIRE);
    // cab (higher, top Y=4) with glass
    const cabX0 = facing > 0 ? x0 + 2 : x0, cabX1 = facing > 0 ? x0 + 4 : x0 + 2;
    fill(cabX0, 3, z0, cabX1, 3, z0 + 1, T.OLIVE_METAL);
    const frontX = facing > 0 ? x0 + 4 : x0;
    raw(frontX, 3, z0, T.WINDOW); raw(frontX, 3, z0 + 1, T.WINDOW);
    raw(cabX0 + 1 - (facing > 0 ? 0 : 1), 3, z0, T.WINDOW); // side glass
    // hood/bumper stripe
    const rearX = facing > 0 ? x0 : x0 + 4;
    raw(rearX, 2, z0, T.METAL_DARK); raw(rearX, 2, z0 + 1, T.METAL_DARK);
    raw(rearX + (facing > 0 ? 1 : -1), 2, z0, T.ACCENT);
    // cargo in bed
    const bedX = facing > 0 ? x0 : x0 + 3;
    raw(bedX, 3, z0, T.CRATE_WOOD); raw(bedX + (facing > 0 ? 1 : -1), 3, z0 + 1, T.CRATE_OLIVE);
    // headlights
    raw(frontX, 1, z0, T.GLOW_WARM); raw(frontX, 1, z0 + 1, T.GLOW_WARM);
  };
  truck(-13, 27, 1);
  truck(11, 29, -1);

  // South spawn cover
  sandbags(-9, 25, -5, 25, 2); sandbags(5, 25, 9, 25, 2);
  crate(-11, 23, 2, 1, T.CRATE_WOOD); crate(-11, 22, 1, 1, T.CRATE_OLIVE);
  crate(10, 23, 1, 1, T.CRATE_WOOD); barrel(10, 22);
  concreteWall(-2, 19, 2, 19, 2); raw(-2, 2, 19, T.ACCENT); raw(2, 2, 19, T.ACCENT); raw(0, 2, 19, T.ACCENT);
  crate(-16, 29, 2, 1, T.CRATE_OLIVE); crate(-17, 29, 1, 1, T.CRATE_OLIVE);
  sandbags(-17, 21, -14, 21, 2);
  barrel(-14, 20); barrel(-13, 20);

  // West flank/lane cover
  crate(-32, 3, 2, 1, T.CRATE_WOOD); crate(-33, 3, 1, 1, T.CRATE_WOOD);
  barrel(-33, -7); barrel(-33, -6);
  sandbags(-34, 15, -34, 17, 2);
  crate(-33, 22, 2, 1, T.CRATE_OLIVE);
  crate(-13, -14, 2, 1, T.CRATE_WOOD); crate(-12, -14, 1, 1, T.CRATE_OLIVE);
  crate(-13, -5, 1, 1, T.CRATE_OLIVE); barrel(-13, -4);

  // East flank/lane cover
  crate(32, 3, 2, 1, T.CRATE_OLIVE); crate(33, 3, 1, 1, T.CRATE_WOOD);
  crate(32, 19, 1, 1, T.CRATE_WOOD); barrel(33, 21);
  crate(20, 19, 2, 1, T.CRATE_WOOD); crate(21, 19, 1, 1, T.CRATE_OLIVE);
  concreteWall(24, 17, 24, 20, 2); raw(24, 2, 17, T.ACCENT);
  sandbags(27, 14, 29, 14, 2);
  barrel(18, 24); crate(19, 24, 1, 1, T.CRATE_OLIVE);
  crate(16, 16, 2, 1, T.CRATE_WOOD);

  // North-east link cover
  concreteWall(16, -21, 19, -21, 2);
  sandbags(29, -21, 31, -21, 2);
  crate(12, -22, 2, 1, T.CRATE_OLIVE);
  barrel(21, -22); barrel(22, -22);

  // Roofs & niche props extra
  crate(-11, 20, 1, 1, T.CRATE_OLIVE);
  lamp(11, 3, 9, T.GLOW_WARM); // near east street

  // Small scattered barrels (explosive) at tactical spots
  barrel(4, -10); barrel(-4, 6); barrel(13, 10); barrel(-10, 13);
  barrel(22, -7); barrel(-17, -20);

  w.bulk = false;
  w.dirty.clear();
}

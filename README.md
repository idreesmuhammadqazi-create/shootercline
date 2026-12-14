# VOXEL STRIKE — Operation Blacksight

A complete, browser-playable **3D voxel first-person shooter** built around Call of Duty-style
moment-to-moment gunplay. Hold **Dustline Outpost**, a hand-authored voxel combat arena, through
eight escalating assault waves using four distinct weapons, frag grenades, cover, and three
earnable killstreaks.

Everything runs locally in the browser: real-time WebGL rendering (Three.js bundled into
`game.js`, no CDN), a custom voxel engine, and **all sound synthesised with the Web Audio API**.
There are no image, model, or audio downloads at runtime.

![VOXEL STRIKE main menu](docs/menu.png)

## Play it

**Option A — open the file**

Open `index.html` in a recent desktop browser (Chrome, Edge, Firefox, or Safari with WebGL 2).
The prebuilt `game.js` is committed, so no build step or network connection is needed.

**Option B — local server**

```bash
npm install        # only needed for rebuilding / map tests
npm run dev        # http://localhost:4173
```

Other scripts:

```bash
npm run build      # bundles src/main.js -> game.js (Three.js included)
npm test           # validates arena connectivity / spawns / paths / stairs in Node
```

A **desktop / laptop with mouse + keyboard** is required for play. Phone and narrow/touch viewports
receive a deliberate "Desktop Command Recommended" notice instead of a broken HUD.

## Controls

| Input | Action |
|---|---|
| `W` `A` `S` `D` or `↑` `←` `↓` `→` | Move forward / left / back / right (screen-relative) |
| `Shift` | Sprint — FOV kick, weapon lowered, cancels firing/ADS |
| `Space` | Jump |
| `C` (toggle) / `Ctrl` (hold) | Crouch — lower camera, tighter spread, slower movement |
| Mouse | Look (pointer lock) |
| Left mouse | Fire |
| Right mouse | Aim down sights — smooth zoom, tighter spread, weapon-specific ADS |
| `R` | Reload (tactical or empty reload) |
| `G` / middle mouse | Throw frag grenade (2.35s fuse, bounces, radius damage, carves voxels) |
| `1` `2` `3` `4` | Switch to AR / SMG / Shotgun / Sniper |
| `Q` / `E` / mouse wheel | Cycle weapons |
| `Z` | Activate Tactical UAV (3-kill streak) |
| `X` | Activate Strafing Run (5-kill streak) |
| `V` | Activate Vanguard Gunship (7-kill streak) |
| `Esc` | Pause / resume. While paused: sensitivity, volume, invert-Y, manual, restart, abort |

## The arsenal

All four weapons are always carried. Each has its own fire rate, damage and falloff curve, recoil
pattern, bloom, magazine, reload timings, swap time, ADS zoom, accuracy, movement modifier, and
hand-built voxel viewmodel with animated magazine / pump / bolt and muzzle flash.

| Weapon | Class | Mode / RPM | Damage & falloff | Mag / reserve | Reload | ADS zoom | Character |
|---|---|---|---|---|---|---|---|
| **MK-7 CARBINE** | Assault rifle | Auto / 655 | 27, 26→62m, 62% min, 2.0× head | 30 / 150 | 2.05s (2.50 empty) | 1.38× | Right-then-left climbing recoil, red-dot optic, all-rounder |
| **VXR-9 WASP** | SMG | Auto / 920 | 20, 11→34m, 50% min, 1.8× head | 36 / 180 | 1.75s (2.15 empty) | 1.28× | Snappy CQC alternation, fastest handling and swap, suppressor/holo |
| **M12 BREACHER** | Pump shotgun | Pump / 70 | 9×12 pellets, 6→21m, 22% min, 1.5× head | 6 / 36 | 2.90s | 1.16× | Tightening pellet cone, shell-by-shell reload feel, heavy kick |
| **LONGSHOT .50** | Bolt sniper | Bolt / 42 | 132, 90→140m falloff, 2.5× head | 5 / 25 | 3.10s (3.45 empty) | 4.00× | Full scope overlay, breathing sway, one-shot chest/head, bolt cycle |

**Feedback:** per-weapon muzzle flash + world light, travelling tracers, impact decals, voxel
debris and sparks, ejected shell casings, hitmarkers (white hit, amber headshot, red kill) with
distinct hit sounds, floating score popups, kill banner for multi-kills, directional damage arcs,
screen shake, damage vignette that intensifies toward death, death camera fall, respawn timer.

**Movement:** ground acceleration plus strong friction gives starts, stops and counter-strafes
weight. Moving, jumping and firing bloom the reticle; crouching and ADS tighten it. Stairs, crates
and low walls are traversed by real voxel collision with automatic 1-block stepping.

![Loadout and difficulty](docs/loadout.png)

## Killstreaks, scoring & progression

- **+100** per elimination, **+50** headshot bonus, multi-kill bonuses, **+250+** wave-clear bonus,
  all multiplied by difficulty. Rank badge (E1 → O3) grows with score.
- **3 kills — TACTICAL UAV:** red radar contacts and through-wall diamond markers for 16 seconds.
- **5 kills — STRAFING RUN:** a voxel jet makes a low pass and walks six bombs along a line through
  your aim point after a short warning delay.
- **7 kills — VANGUARD GUNSHIP:** a twin-engine gunship orbits for 22 seconds and engages visible
  hostiles with cannon rounds and explosions. It emits a low engine drone while on station.
- Unlocked but unused rewards stay banked on death; streak **progress** resets when you go down.
- Scrolling killfeed (player, explosive barrel, airstrike, gunship, streak unlocks), score popups,
  streak toast and music stings on unlock and activation.
- **Best score, best wave, and difficulty cleared persist in `localStorage`.**

## Enemies

Four voxel soldier classes with distinct silhouettes, palettes, weapons and roles:

- **Rifleman** — burst-fire assault trooper; takes cover, pops up and peeks.
- **Raider** — fast SMG rusher that closes distance.
- **Marksman** — slow, long-range sniper with high single-shot damage.
- **Breacher** — armored shotgunner who pushes hard at close range.

The AI uses a 3D voxel A* navmesh (multi-level, stairs, roofs):

- Patrols waypoints when unaware; hears gunfire and investigates the noise.
- Line-of-sight and vision checks, per-class reaction time, before returning fire.
- On being hit or suppressed, searches nearby cells for real half-cover (crouch hides, stand to
  peek) or full cover with a lateral peek cell, paths to it, hides, peeks, fires bursts, and
  retreats. Re-evaluates if the player flanks the position.
- Strafes, advances or backs off to class-preferred range; separates from squadmates; avoids
  getting stuck; tries alternate cover when wounded.
- Difficulty scales health, damage, accuracy (spread), reaction time, reinforcement count,
  hostile count per wave, starting lives and score multiplier.
- Deaths burst into physics-driven voxel chunks with dust; headshots send helmet shards flying.

## Arena — Dustline Outpost

A 72×72 block hand-authored desert compound (roughly 13,400 voxels) rather than random terrain:

- **Central plaza & relay pylon** with an embedded glowing data core and stacked cover.
- **North Gate checkpoint** raised platform, **generator shed**, and **radio overlook tower**
  (all reachable by voxel stairs).
- **Ironworks warehouse** on the west: open garage, flank door, glass windows, interior columns,
  hanging lamps, skylight, cargo, and exterior stairs to a rooftop fighting position.
- **Ruined villa** on the east: multi-room ground floor, interior staircase, upper terrace walls
  with shooting arches and a parapet.
- **Depot office** and **generator station** in the south, both with roofs and interior props.
- Stacked shipping containers (teal, coral, mustard), striped market stalls, sandbag lines,
  concrete barriers, crate stacks, wrecked trucks, helipad paint, banners, and **red fuel barrels
  that chain-detonate** when shot or caught in a blast.
- Outer alley ring, rooftop routes, interior lanes and a sight-line-breaking centre give fights
  geometry and flank options.

Voxel chunks are meshed with face culling, baked per-vertex ambient occlusion, sRGB palette
lighting, emissive lamp blocks and dynamic point lights. A warm directional sun casts real-time
soft shadows; an exponential-style linear fog and blocky mesa skyline add depth. Explosions carve
destructible voxels (crates, barrels, glass, masonry, containers), rebuild affected chunks, spawn
voxel debris, sparks, smoke, shockwave rings, scorch decals and a dynamic light, and reshuffle the
available cover.

![Combat](docs/combat.png)

## Game flow

Main menu → Loadout & Difficulty → insertion → 8 waves interleaved with regrouping → victory or
defeat after-action report. Three lives on Regular (four on Recruit, two on Veteran) with a 3.2s
death overlay, a fade-in respawn at a safe south-gate point, 2.8s spawn protection, and full
resupply. Victory, defeat, best runs and every stat (score, eliminations, headshots, accuracy,
time, best streak, waves, difficulty, reinforcements lost) are shown on the final report.

| Screen | Notes |
|---|---|
| Main menu | Live 3D flyover, mission brief, field record, Deploy / Loadout / Field Manual |
| Loadout | 4 weapon cards + dossier (stats, falloff profile, handling numbers, tactical note), difficulty cards, field kit / streak / intel notes |
| Loading | Progress bar while terrain, meshes, lighting, audio engine and arsenal initialise |
| Field manual | Controls, streak thresholds, three combat tips; reachable from menu and pause |
| Pause (`Esc`) | Readout, sensitivity & volume sliders, invert-Y, resume, manual, restart, abort |
| Death overlay | "K.I.A.", killer, reinforcement countdown, remaining lives |
| Victory / defeat report | Stats grid, new-record badge, redeploy / main menu |
| Non-desktop notice | Clear desktop requirement, setup steps and control summary for touch/narrow viewports |

## HUD

- Rotating **tactical radar** with top-down voxel map, firing blips, UAV contacts, live grenades,
  player vision cone and grid coordinates.
- **Compass strip** (counter-rotating degrees + cardinal points) and objective bar
  (objective text, wave `01/08`, hostiles remaining, mission timer).
- **Score, rank and best**, streak meter with pips and three interactive streak slots showing
  locked / ready / active states.
- **Dynamic crosshair** (movement, sprint, bloom, switch and ADS aware; turns hostile when over an
  enemy), hitmarkers and scoped sniper reticle with 4.0× readout.
- **Vitals**: segmented health bar with numeric value, status, reinforcement pips, stance / fire
  mode readout, regeneration countdown.
- **Weapon panel**: four slots, weapon name/class/mode, large magazine / reserve counter, reload
  progress bar with timer, grenade count, ADS zoom state.
- Killfeed, score popups, multi-kill banners, announcements, streak toasts, hit-direction arcs,
  UAV world markers, contextual mouse-release hint, fade-out control hints.

## Audio (100% local synthesis)

`src/audio.js` builds a small Web Audio engine: noise buffer, filters, waveshaping, stereo panners,
oscillator stacks, compressor and timed envelopes. Every sound is generated at runtime:

- Distinct gunshots for AR / SMG / shotgun / sniper (layered noise, body, crack, mechanical pump
  or bolt cycles), plus attenuated/panned enemy gunfire per class.
- Reload sequences per weapon, dry fire, weapon switching and equip clicks.
- Footsteps (walk/sprint/crouch), jump, landing thumps, grenade throw/bounce.
- Hitmarkers (normal, headshot, kill confirm), hurt, shield hit, exploding barrels, frags,
  airstrikes, gunship engine loop and cannon fire, jet flyby, UAV pings.
- UI hover/click/back/deploy, wave horn, wave-clear jingle, redeploy, death, victory/defeat
  stingers, and the killstreak unlock / activation music stings.
- Low wind + detuned drone ambience bed.

## Project structure

```
index.html              all screens, HUD and overlays
css/style.css           interface design system, HUD, screens, responsive/touch notice
assets/fonts/           locally vendored OFL fonts (Barlow Condensed, Rajdhani, IBM Plex Mono)
src/blocks.js           voxel palette and block definitions
src/map.js              Dustline Outpost authoring (buildings, cover, props, waypoints)
src/world.js            voxel storage, AO chunk mesher, DDA raycast, destruction, collision, A*
src/weapons.js          weapon tuning tables + procedural voxel viewmodels + SVG icons
src/effects.js          debris/spark instancing, tracers, decals, smoke, explosion visuals
src/ai.js               enemy models, hitboxes, perception, cover/peek state machine, combat
src/audio.js            Web Audio synthesis engine
src/game.js             game flow, player controller, weapons, waves, killstreaks, HUD, menus
src/main.js             boot
game.js                 bundled runtime (committed; ready to serve/play)
tools/build.mjs         esbuild bundle script
tools/serve.mjs         tiny static dev server
tools/test-world.mjs    arena/spawn/waypoint/path validation
```

## Verification

- `npm test` builds the arena in Node and checks that every spawn, waypoint, rooftop, stair route
  and waypoint-to-waypoint path is standable and reachable from the player spawn. Current result:
  **13,394 blocks, 48 barrel cells, 0 errors**.
- The bundled game was exercised end-to-end in headless Chromium with Playwright during
  development: menu/loadout/manual/pause/result screens, real pointer-lock mouse + keyboard input
  (`WASD`, arrows, sprint, jump, crouch, ADS, fire, reload, switch, grenade, wheel), per-weapon
  damage/spread/recoil/reload checks, AI cover/peek sequences, grenade/barrel destruction,
  all three killstreaks, a full automated 8-wave run to victory, defeat, respawn, localStorage
  persistence, all audio routines, and mobile viewport notice layout.

## Known scope notes

- Touch/controller play is intentionally not implemented; the game shows a dedicated
  desktop-recommended notice on touch or small viewports.
- No external assets, accounts, servers or telemetry are used at runtime.

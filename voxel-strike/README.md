# VOXEL STRIKE — Block Warfare

A complete browser-playable **3D voxel first-person shooter** in the spirit of Call of Duty's
arcade gunplay. Everything is generated locally: the world is real-time meshed voxels with
baked ambient occlusion, and **all audio is synthesized in Web Audio** — zero external assets.

## Run it

Open `index.html` directly in a desktop browser, or serve the folder:

```
python3 -m http.server 8000
# → http://localhost:8000
```

Desktop with mouse + keyboard required (pointer lock). Touch devices get a notice.

## Controls

| Input | Action |
|---|---|
| W A S D | Move (acceleration/friction) |
| SHIFT | Sprint (FOV kick, lowered weapon) |
| SPACE | Jump |
| C / CTRL | Crouch |
| Mouse 1 / Mouse 2 | Fire / Aim down sights |
| R · 1/2/Q/wheel | Reload · swap weapon |
| G / F | Frag grenade / melee |
| 3 / 4 / 5 | Killstreaks: UAV · Airstrike · Attack Heli |
| ESC | Pause |

## Features

- **4 weapons** (AR, SMG, pump shotgun, bolt sniper) with distinct fire rates, damage falloff,
  recoil, spread bloom, magazines, reload timing and ADS zoom (sniper gets a scope overlay)
- **Enemy AI**: patrols, reaction times, cover-taking, strafing, peeking, hunting — accuracy
  and aggression scale across 3 difficulties
- **Killstreaks**: UAV radar reveal (3), precision airstrike (5), attack helicopter (7)
- **10 escalating waves**, 3 lives, respawns, health regen, hitmarkers, headshot bonuses,
  killfeed, score popups, ranks, minimap + compass, destructible voxel terrain (grenades and
  airstrikes carve real craters), voxel-burst deaths
- Full flow: main menu → loadout/difficulty → countdown → waves → pause → death/respawn →
  victory/defeat stats. Best score persists in `localStorage`.

## Tech

Vanilla JS + WebGL 1 (no libraries). Chunked voxel meshing with per-vertex AO, DDA raycasts,
AABB physics, point-sprite debris, additive tracers, synthesized SFX (gunshots, explosions,
footsteps, UI, streak stings, helicopter).

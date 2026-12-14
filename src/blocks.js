// Voxel palette & block definitions for VOXEL STRIKE's "Dustline Outpost" arena.
// Colours are sRGB hex; the mesher converts them to linear via THREE.Color.

export const T = {
  AIR: 0,
  SAND: 1,
  PAVE: 2,
  ASPHALT: 3,
  GRASS: 4,
  SANDSTONE: 5,
  SANDSTONE_DARK: 6,
  CONCRETE: 7,
  CONCRETE_DARK: 8,
  BRICK: 9,
  ROOF: 10,
  TEAL: 11,
  CORAL: 12,
  MUSTARD: 13,
  CRATE_WOOD: 14,
  CRATE_OLIVE: 15,
  WOOD: 16,
  METAL_DARK: 17,
  BARREL: 18,
  ROCK: 19,
  GLOW_WARM: 20,
  GLOW_CYAN: 21,
  GLOW_RED: 22,
  GLOW_SCREEN: 23,
  SANDBAG: 24,
  OLIVE_METAL: 25,
  WHITE_PAINT: 26,
  TIRE: 27,
  WINDOW: 28,
  ACCENT: 29,
  SAND_DARK: 30,
  TRIM: 31,
};

// Each block: top/side/bottom colours, optional baked `glow` flag, `hp` (0 = indestructible
// by gunfire / blasts), `explosive`, `vary` (colour jitter) and `debris` colours for particles.
export const BLOCKS = [
  null,
  { name: 'Packed Sand', top: 0xC9A76F, side: 0xB28C58, bottom: 0x8F6F44, hp: 45, vary: 0.06, debris: [0xC9A76F, 0xB28C58, 0x9B7A4F] },
  { name: 'Paving', top: 0xAAA49A, side: 0x8F8E87, bottom: 0x77766F, hp: 65, vary: 0.045, debris: [0xAAA49A, 0x8F8E87] },
  { name: 'Asphalt', top: 0x585D63, side: 0x4A4F55, bottom: 0x3C4045, hp: 55, vary: 0.04, debris: [0x585D63, 0x444A50] },
  { name: 'Dry Scrub', top: 0x99955D, side: 0x887C50, bottom: 0x7C6C46, hp: 30, vary: 0.07, debris: [0x99955D, 0x7F7A4A] },
  { name: 'Sandstone', top: 0xCB9E67, side: 0xB58552, bottom: 0x9E7244, hp: 48, vary: 0.055, debris: [0xCB9E67, 0xB58552, 0x936A43] },
  { name: 'Weathered Stone', top: 0xAA7D50, side: 0x986D44, bottom: 0x855D39, hp: 52, vary: 0.065, debris: [0xAA7D50, 0x8C6440] },
  { name: 'Concrete', top: 0xA9ABA4, side: 0x8F9494, bottom: 0x757B7C, hp: 82, vary: 0.04, debris: [0xA9ABA4, 0x8F9494, 0x7B8182] },
  { name: 'Gunmetal Concrete', top: 0x6E767B, side: 0x5B6469, bottom: 0x4A5257, hp: 92, vary: 0.035, debris: [0x6E767B, 0x586166] },
  { name: 'Terracotta Brick', top: 0xAD5D41, side: 0x984C35, bottom: 0x7F3D2C, hp: 46, vary: 0.07, debris: [0xAD5D41, 0x954A34, 0xD08A62] },
  { name: 'Corrugated Roof', top: 0x6C7D83, side: 0x56686E, bottom: 0x46565C, hp: 78, vary: 0.045, debris: [0x6C7D83, 0x52646A] },
  { name: 'Teal Container', top: 0x2F868B, side: 0x277278, bottom: 0x1F5A5F, hp: 130, vary: 0.035, debris: [0x2F868B, 0x246C72, 0x1B555B] },
  { name: 'Coral Container', top: 0xCA6040, side: 0xB45035, bottom: 0x8E3D29, hp: 130, vary: 0.035, debris: [0xCA6040, 0xA84A31, 0x8A3A27] },
  { name: 'Mustard Container', top: 0xD5A340, side: 0xBA8C34, bottom: 0x967027, hp: 130, vary: 0.035, debris: [0xD5A340, 0xB38630, 0x8D6926] },
  { name: 'Wood Crate', top: 0xB27C43, side: 0x905F31, bottom: 0x7A4E28, hp: 30, vary: 0.07, debris: [0xB27C43, 0x8E5E31, 0xD0A066] },
  { name: 'Olive Crate', top: 0x7C8752, side: 0x667242, bottom: 0x546036, hp: 40, vary: 0.055, debris: [0x7C8752, 0x647042, 0x4F5A35] },
  { name: 'Timber', top: 0x9C6D40, side: 0x845A34, bottom: 0x6B4829, hp: 26, vary: 0.07, debris: [0x9C6D40, 0x7D5531] },
  { name: 'Dark Steel', top: 0x3F474E, side: 0x32393F, bottom: 0x272D32, hp: 75, vary: 0.035, debris: [0x3F474E, 0x2E353B] },
  { name: 'Fuel Barrel', top: 0xC94731, side: 0xA73727, bottom: 0x81291D, hp: 10, vary: 0.03, explosive: true, debris: [0xC94731, 0xE0B245, 0x7A261B] },
  { name: 'Mesa Rock', top: 0x8E725C, side: 0x795F4B, bottom: 0x624B3A, hp: 0, vary: 0.07, debris: [0x8E725C, 0x795F4B] },
  { name: 'Work Lamp', top: 0xFFDD95, side: 0xFFBE68, bottom: 0xD78D3E, glow: true, hp: 0 },
  { name: 'Cyan Strip', top: 0x62F4E8, side: 0x3EDBD2, bottom: 0x2CB6B2, glow: true, hp: 0 },
  { name: 'Red Beacon', top: 0xFF5848, side: 0xF04436, bottom: 0xCF3028, glow: true, hp: 0 },
  { name: 'Terminal Screen', top: 0x68BEFF, side: 0x3E9CEB, bottom: 0x2A75B9, glow: true, hp: 0 },
  { name: 'Sandbag', top: 0xC4AB79, side: 0xA99062, bottom: 0x8B764F, hp: 32, vary: 0.065, debris: [0xC4AB79, 0xA58C5F] },
  { name: 'Olive Steel', top: 0x5C643D, side: 0x4B5433, bottom: 0x3D462B, hp: 85, vary: 0.04, debris: [0x5C643D, 0x475032] },
  { name: 'Paint Marking', top: 0xEAE3CD, side: 0xD1CAB6, bottom: 0xB0A994, hp: 40, vary: 0.03, debris: [0xEAE3CD, 0xC8C1AC] },
  { name: 'Rubber', top: 0x25282B, side: 0x1D2022, bottom: 0x16181A, hp: 25, vary: 0.04, debris: [0x25282B, 0x484D52] },
  { name: 'Tinted Glass', top: 0x3C93A5, side: 0x317E8E, bottom: 0x276879, hp: 20, vary: 0.05, debris: [0x59B6C6, 0x2F7B8B, 0xD6F4F7] },
  { name: 'Hazard Orange', top: 0xFF9C3F, side: 0xE27D28, bottom: 0xB9621C, hp: 75, vary: 0.04, debris: [0xFF9C3F, 0xDF7C29] },
  { name: 'Dark Sand', top: 0xB28D5A, side: 0x9A784B, bottom: 0x81633D, hp: 45, vary: 0.06, debris: [0xB28D5A, 0x937247] },
  { name: 'Trim Slate', top: 0x515D61, side: 0x404A4E, bottom: 0x333C40, hp: 88, vary: 0.035, debris: [0x515D61, 0x3D474B] },
];

// Linearised colour lookup per type and face
export const BLOCK_COLORS = BLOCKS.map((b) => {
  if (!b) return null;
  return {
    top: [((b.top >> 16) & 255) / 255, ((b.top >> 8) & 255) / 255, (b.top & 255) / 255],
    side: [((b.side >> 16) & 255) / 255, ((b.side >> 8) & 255) / 255, (b.side & 255) / 255],
    bottom: [((b.bottom >> 16) & 255) / 255, ((b.bottom >> 8) & 255) / 255, (b.bottom & 255) / 255],
  };
});

// Convert an sRGB hex into a normalised [r,g,b] triple for THREE.Color (linear).
export function linearColor(hex) {
  const c = [((hex >> 16) & 255) / 255, ((hex >> 8) & 255) / 255, (hex & 255) / 255];
  const f = (v) => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
  return [f(c[0]), f(c[1]), f(c[2])];
}

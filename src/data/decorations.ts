import type { Decoration } from "@/types/decoration";

const GOLD = "#d9b66d";
const RED = "#b73d4e";
const SILVER = "#d4d9df";
const LIGHT = "#fff1ad";

// 不規則な斜め方向のリボンを生成
function createRibbon(id: number, x1: number, x2: number, y: number): string {
  const seed = ((id * 9301 + 49297) % 233280) / 233280;
  const tilt = seed < 0.5 ? -9 : 9;
  const centerX = (x1 + x2) / 2;

  return `
    M ${x1} ${y + tilt}
    Q ${centerX} ${y + 18}
      ${x2} ${y - tilt}
  `;
}

export const decorations: Decoration[] = [
  { id: 1, type: "ornament", x: 160, y: 76, color: GOLD },
  { id: 2, type: "light", x: 145, y: 100, color: LIGHT },
  { id: 3, type: "ornament", x: 180, y: 118, color: RED },

  {
    id: 4,
    type: "ribbon",
    path: createRibbon(4, 130, 190, 121),
    color: GOLD,
  },

  { id: 5, type: "bell", x: 129, y: 140, color: GOLD },
  { id: 6, type: "light", x: 193, y: 150, color: LIGHT },
  { id: 7, type: "ornament", x: 150, y: 168, color: SILVER },
  { id: 8, type: "gift", x: 104, y: 263, color: RED },
  { id: 9, type: "light", x: 115, y: 181, color: LIGHT },

  {
    id: 10,
    type: "ribbon",
    path: createRibbon(10, 115, 205, 175),
    color: GOLD,
  },

  { id: 11, type: "ornament", x: 191, y: 187, color: GOLD },
  { id: 12, type: "light", x: 161, y: 140, color: LIGHT },
  { id: 13, type: "bell", x: 102, y: 220, color: GOLD },
  { id: 14, type: "ornament", x: 144, y: 214, color: RED },
  { id: 15, type: "light", x: 205, y: 221, color: LIGHT },
  { id: 16, type: "gift", x: 191, y: 270, color: GOLD },
  { id: 17, type: "ornament", x: 222, y: 239, color: SILVER },

  {
    id: 18,
    type: "ribbon",
    path: createRibbon(18, 94, 222, 225),
    color: GOLD,
  },

  { id: 19, type: "light", x: 118, y: 244, color: LIGHT },
  { id: 20, type: "bell", x: 175, y: 235, color: GOLD },
  { id: 21, type: "ornament", x: 160, y: 196, color: GOLD },
  { id: 22, type: "light", x: 235, y: 242, color: LIGHT },
  { id: 23, type: "gift", x: 137, y: 278, color: "#326b59" },
  { id: 24, type: "ornament", x: 197, y: 244, color: RED },
];

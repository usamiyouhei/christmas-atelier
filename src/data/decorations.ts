// import type { Decoration } from "@/types/decoration";

// export const decorations: Decoration[] = [
//   {
//     id: 1,
//     type: "ornament",
//     x: 160,
//     y: 77,
//     color: "#d9b66d",
//   },
//   {
//     id: 2,
//     type: "ornament",
//     x: 137,
//     y: 121,
//     color: "#b73d4e",
//   },
//   {
//     id: 3,
//     type: "light",
//     x: 185,
//     y: 137,
//     color: "#fff1ad",
//   },
//   {
//     id: 4,
//     type: "ornament",
//     x: 117,
//     y: 169,
//     color: "#d4d9df",
//   },
//   {
//     id: 5,
//     type: "ribbon",
//     path: "M125 132 Q160 155 198 151",
//     color: "#c6a36b",
//   },
//   {
//     id: 6,
//     type: "light",
//     x: 209,
//     y: 185,
//     color: "#fff1ad",
//   },
//   {
//     id: 7,
//     type: "ornament",
//     x: 94,
//     y: 227,
//     color: "#b73d4e",
//   },
//   {
//     id: 8,
//     type: "light",
//     x: 143,
//     y: 237,
//     color: "#fff1ad",
//   },
//   {
//     id: 9,
//     type: "ornament",
//     x: 190,
//     y: 222,
//     color: "#d9b66d",
//   },
//   {
//     id: 10,
//     type: "ornament",
//     x: 229,
//     y: 238,
//     color: "#d4d9df",
//   },
// ];
import type { Decoration } from "@/types/decoration";

const colors = ["#d9b66d", "#b73d4e", "#d4d9df"];

const rows = [
  { y: 75, count: 3, width: 28 },
  { y: 99, count: 5, width: 48 },
  { y: 122, count: 7, width: 70 },
  { y: 145, count: 9, width: 88 },
  { y: 168, count: 10, width: 110 },
  { y: 191, count: 11, width: 138 },
  { y: 214, count: 13, width: 148 },
  { y: 237, count: 14, width: 174 },
];

const positions = rows.flatMap((row) =>
  Array.from({ length: row.count }, (_, index) => ({
    x: 160 - row.width / 2 + (row.width * index) / (row.count - 1),
    y: row.y,
  })),
);

const ribbons: Record<number, string> = {
  17: "M137 99 Q160 111 183 99",
  35: "M117 156 Q160 179 203 156",
  53: "M91 219 Q160 245 229 219",
};

export const decorations: Decoration[] = Array.from(
  { length: positions.length },
  (_, index): Decoration => {
    const id = index + 1;

    const position = positions[(index * 29) % positions.length];

    if (ribbons[index]) {
      return {
        id,
        type: "ribbon",
        path: ribbons[index],
        color: "#c6a36b",
      };
    }

    if (index % 3 === 0) {
      return {
        id,
        type: "ornament",
        ...position,
        color: colors[Math.floor(index / 3) % colors.length],
      };
    }

    return {
      id,
      type: "light",
      ...position,
      color: "#fff1ad",
    };
  },
);

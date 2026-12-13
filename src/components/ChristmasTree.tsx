import React from "react";
import { decorations } from "@/data/decorations";

type Props = {
  count: number;
};

const ornaments = [
  { x: 160, y: 77, color: "#d9b66d" },
  { x: 137, y: 121, color: "#b73d4e" },
  { x: 185, y: 137, color: "#d4d9df" },
  { x: 117, y: 169, color: "#d9b66d" },
  { x: 173, y: 179, color: "#b73d4e" },
  { x: 209, y: 185, color: "#d9b66d" },
  { x: 94, y: 227, color: "#d4d9df" },
  { x: 143, y: 237, color: "#b73d4e" },
  { x: 190, y: 222, color: "#d9b66d" },
  { x: 229, y: 238, color: "#b73d4e" },
];

export default function ChristmasTree({ count }: Props) {
  return (
    <svg viewBox="0 0 320 300" className="christmas-tree">
      {/* 幹 */}
      <rect x="148" y="220" width="24" height="48" rx="2" fill="#76523b" />

      {/* 下段 */}
      <path d="M160 100 L258 243 Q160 260 62 243Z" fill="#174331" />

      {/* 中段 */}
      <path d="M160 69 L239 193 Q160 210 81 193Z" fill="#22583e" />

      {/* 上段 */}
      <path d="M160 29 L214 141 Q160 160 106 141Z" fill="#30734d" />

      {/* オーナメント */}
      {decorations.slice(0, count).map((decoration) => {
        switch (decoration.type) {
          case "ornament":
            return (
              <g key={decoration.id} className="ornament">
                <rect
                  x={decoration.x - 2}
                  y={decoration.y - 9}
                  width="4"
                  height="4"
                  rx="1"
                  fill="#c6a36b"
                />

                <circle
                  cx={decoration.x}
                  cy={decoration.y}
                  r="7"
                  fill={decoration.color}
                />

                <circle
                  cx={decoration.x - 2.5}
                  cy={decoration.y - 2.5}
                  r="2"
                  fill="#ffffff"
                  opacity="0.5"
                />
              </g>
            );

          case "light":
            return (
              <g key={decoration.id} className="light">
                <circle
                  cx={decoration.x}
                  cy={decoration.y}
                  r="14"
                  fill={decoration.color}
                  opacity="0.15"
                />

                <circle
                  cx={decoration.x}
                  cy={decoration.y}
                  r="6"
                  fill={decoration.color}
                  opacity="0.5"
                />

                <circle
                  cx={decoration.x}
                  cy={decoration.y}
                  r="3"
                  fill={decoration.color}
                />
              </g>
            );

          case "ribbon":
            return (
              <path
                key={decoration.id}
                className="ribbon"
                d={decoration.path}
                stroke={decoration.color}
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
            );
        }
      })}
    </svg>
  );
}

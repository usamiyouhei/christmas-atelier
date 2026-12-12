import React from "react";

export default function ChristmasTree() {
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
    </svg>
  );
}

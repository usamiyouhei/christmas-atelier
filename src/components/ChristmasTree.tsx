import { decorations } from "@/data/decorations";

type Props = {
  count: number;
  showStar: boolean;
};

export default function ChristmasTree({ count, showStar }: Props) {
  return (
    <svg viewBox="35 0 250 320" className="christmas-tree">
      <defs>
        <linearGradient id="treeGradient">
          <stop offset="0%" stopColor="#2d6b50" />
          <stop offset="100%" stopColor="#133c2d" />
        </linearGradient>

        <radialGradient id="lightGlow">
          <stop offset="0%" stopColor="#fff1ad" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#fff1ad" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* 地面の雪 */}
      <ellipse
        cx="160"
        cy="296"
        rx="105"
        ry="11"
        fill="#d7e4e9"
        opacity="0.12"
      />

      {/* 幹 */}
      <rect x="148" y="220" width="24" height="53" rx="2" fill="#76523b" />

      {/* ツリー */}
      <path d="M160 100 L258 243 Q160 280 62 243Z" fill="url(#treeGradient)" />

      <path d="M160 69 L239 193 Q160 218 81 193Z" fill="#22583e" />

      <path d="M160 29 L214 141 Q160 163 106 141Z" fill="#30734d" />

      {/* 装飾 */}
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
                  r="13"
                  fill="url(#lightGlow)"
                />

                <circle
                  cx={decoration.x}
                  cy={decoration.y}
                  r="2.5"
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
                strokeWidth="4.5"
                strokeLinecap="round"
                fill="none"
              />
            );

          case "bell":
            return (
              <g
                key={decoration.id}
                transform={`
                  translate(${decoration.x} ${decoration.y})
                  rotate(-14)
                `}
              >
                <g className="bell">
                  <path
                    d="M-7 5 Q-4 1 -4 -4 Q0 -13 4 -4
                       Q4 1 7 5 Q0 8 -7 5Z"
                    fill={decoration.color}
                  />

                  <circle cx="0" cy="7" r="2.3" fill="#bd934f" />

                  <circle
                    cx="0"
                    cy="-9"
                    r="2"
                    stroke={decoration.color}
                    fill="none"
                  />
                </g>
              </g>
            );

          case "gift":
            return (
              <g
                key={decoration.id}
                transform={`
                  translate(${decoration.x} ${decoration.y})
                `}
              >
                <g className="gift">
                  <rect width="31" height="24" rx="2" fill={decoration.color} />

                  <rect
                    x="-2"
                    y="-2"
                    width="35"
                    height="6"
                    rx="1"
                    fill={decoration.color}
                  />

                  {/* プレゼントのリボン */}
                  <path
                    d="M15.5 -2V24 M0 9H31"
                    stroke="#e9d4a0"
                    strokeWidth="3.5"
                  />

                  <path
                    d="M15 -2 Q0 -16 6 -15 Q17 -15 15 -2
                       Q30 -16 26 -15 Q15 -16 15 -2"
                    stroke="#e9d4a0"
                    strokeWidth="2"
                    fill="none"
                  />
                </g>
              </g>
            );
        }
      })}

      {/* 12月25日に解放される星 */}
      {showStar && (
        <g className="christmas-star">
          <circle cx="160" cy="25" r="30" fill="url(#lightGlow)" />

          <path
            d="M160 6 L165 18 L178 19 L168 28
               L171 41 L160 34 L149 41 L152 28
               L142 19 L155 18Z"
            fill="#f8d78a"
          />
        </g>
      )}
    </svg>
  );
}

import { decorations } from "@/data/decorations";

type Props = {
  count: number;
  showStar: boolean;
};

// 装飾の描画順序
const layerOrder = {
  ribbon: 0,
  light: 1,
  ornament: 2,
  bell: 2,
  gift: 3,
};

// オーナメントの色に応じたグラデーション
function getOrnamentFill(color: string): string {
  switch (color) {
    case "#d5b477":
    case "#d9b66d":
      return "url(#ornamentGold)";

    case "#9b3947":
    case "#b73d4e":
      return "url(#ornamentRed)";

    case "#c4cdd3":
    case "#d4d9df":
      return "url(#ornamentSilver)";

    default:
      return color;
  }
}

export default function ChristmasTree({ count, showStar }: Props) {
  // 解放された装飾を描画順に並べ替える
  const visibleDecorations = decorations
    .slice(0, count)
    .sort((a, b) => layerOrder[a.type] - layerOrder[b.type]);

  return (
    <svg viewBox="35 0 250 320" className="christmas-tree">
      <defs>
        {/* ツリーのグラデーション */}
        <linearGradient id="treeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#408363" />
          <stop offset="45%" stopColor="#24553d" />
          <stop offset="100%" stopColor="#102e25" />
        </linearGradient>

        {/* ゴールド */}
        <radialGradient id="ornamentGold" cx="30%" cy="25%" r="80%">
          <stop offset="0%" stopColor="#fff0bd" />
          <stop offset="40%" stopColor="#d5b477" />
          <stop offset="100%" stopColor="#8d6937" />
        </radialGradient>

        {/* レッド */}
        <radialGradient id="ornamentRed" cx="30%" cy="25%" r="80%">
          <stop offset="0%" stopColor="#e6a1a3" />
          <stop offset="40%" stopColor="#9b3947" />
          <stop offset="100%" stopColor="#551b2a" />
        </radialGradient>

        {/* シルバー */}
        <radialGradient id="ornamentSilver" cx="30%" cy="25%" r="80%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="40%" stopColor="#c4cdd3" />
          <stop offset="100%" stopColor="#788991" />
        </radialGradient>

        {/* リボンの光沢 */}
        <linearGradient id="ribbonGradient">
          <stop offset="0%" stopColor="#9c7844" />
          <stop offset="45%" stopColor="#e8cc94" />
          <stop offset="100%" stopColor="#b28b51" />
        </linearGradient>

        {/* 電飾の光 */}
        <radialGradient id="lightGlow">
          <stop offset="0%" stopColor="#fff2bc" stopOpacity="0.85" />
          <stop offset="40%" stopColor="#f5d993" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#eac279" stopOpacity="0" />
        </radialGradient>

        {/* 幹のグラデーション */}
        <linearGradient id="trunkGradient">
          <stop offset="0%" stopColor="#947052" />
          <stop offset="100%" stopColor="#493426" />
        </linearGradient>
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
      <rect
        x="148"
        y="220"
        width="24"
        height="53"
        rx="2"
        fill="url(#trunkGradient)"
      />

      {/* ツリー下段 */}
      <path d="M160 100 L258 243 Q160 280 62 243Z" fill="url(#treeGradient)" />

      {/* ツリー中段 */}
      <path d="M160 69 L239 193 Q160 218 81 193Z" fill="url(#treeGradient)" />

      {/* ツリー上段 */}
      <path d="M160 29 L214 141 Q160 163 106 141Z" fill="url(#treeGradient)" />

      {/* 装飾 */}
      {visibleDecorations.map((decoration) => {
        switch (decoration.type) {
          // オーナメント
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
                  fill={getOrnamentFill(decoration.color)}
                />

                <circle
                  cx={decoration.x - 2.5}
                  cy={decoration.y - 2.5}
                  r="1.5"
                  fill="#ffffff"
                  opacity="0.3"
                />
              </g>
            );

          // 電飾
          case "light":
            return (
              <g
                key={decoration.id}
                className="light"
                style={{
                  animationDuration: `${3 + (decoration.id % 4)}s`,
                  animationDelay: `${-(decoration.id * 0.7)}s`,
                }}
              >
                <circle
                  cx={decoration.x}
                  cy={decoration.y}
                  r="15"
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

          // リボン
          case "ribbon":
            return (
              <path
                key={decoration.id}
                className="ribbon"
                d={decoration.path}
                stroke="url(#ribbonGradient)"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
            );

          // ベル
          case "bell":
            return (
              <g
                key={decoration.id}
                transform={`
                  translate(${decoration.x} ${decoration.y})
                  rotate(${decoration.id % 2 === 0 ? 14 : -14})
                `}
              >
                <g className="bell">
                  <path
                    d="M-7 5
                       Q-4 1 -4 -4
                       Q0 -13 4 -4
                       Q4 1 7 5
                       Q0 8 -7 5Z"
                    fill="url(#ornamentGold)"
                  />

                  <circle cx="0" cy="7" r="2.3" fill="#bd934f" />

                  <circle cx="0" cy="-9" r="2" stroke="#d5b477" fill="none" />
                </g>
              </g>
            );

          // プレゼント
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

                  {/* 箱の側面の陰影 */}
                  <rect
                    x="24"
                    y="0"
                    width="7"
                    height="24"
                    fill="#000000"
                    opacity="0.15"
                  />

                  {/* 箱の蓋 */}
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

                  {/* リボンの結び目 */}
                  <path
                    d="M15 -2
                       Q0 -16 6 -15
                       Q17 -15 15 -2
                       Q30 -16 26 -15
                       Q15 -16 15 -2"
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
            d="M160 6
               L165 18
               L178 19
               L168 28
               L171 41
               L160 34
               L149 41
               L152 28
               L142 19
               L155 18Z"
            fill="url(#ornamentGold)"
          />
        </g>
      )}
    </svg>
  );
}

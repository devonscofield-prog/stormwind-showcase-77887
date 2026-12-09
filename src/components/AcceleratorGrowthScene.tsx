const BARS = [
  { x: 68, h: 54 },
  { x: 138, h: 84 },
  { x: 208, h: 116 },
  { x: 278, h: 148 },
  { x: 348, h: 180 },
  { x: 418, h: 212 },
];

const BAR_W = 42;
const BASE_Y = 294;
const DX = 14;
const DY = -10;

const FLOOR_H_LINES = [254, 265, 278, 293, 311, 332];
const FLOOR_V_LINES = [-180, -135, -90, -45, 0, 45, 90, 135, 180, 225, -225];

export const AcceleratorGrowthScene = () => {
  return (
    <div className="ai-acc-scene relative mx-auto w-full max-w-[540px] select-none" aria-hidden="true">
      <svg
        viewBox="0 -16 560 372"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full overflow-visible"
      >
        <defs>
          <radialGradient id="accFloorFade" cx="50%" cy="52%" r="52%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="68%" stopColor="white" stopOpacity="0.65" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="accGridMask">
            <rect x="0" y="238" width="560" height="120" fill="url(#accFloorFade)" />
          </mask>

          <radialGradient id="accGlow" cx="54%" cy="76%" r="44%">
            <stop offset="0%" stopColor="hsl(166 100% 38%)" stopOpacity="0.22" />
            <stop offset="55%" stopColor="hsl(177 70% 41%)" stopOpacity="0.08" />
            <stop offset="100%" stopColor="hsl(166 100% 30%)" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="accBarFront" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="hsl(172 78% 44%)" />
            <stop offset="55%" stopColor="hsl(166 100% 32%)" />
            <stop offset="100%" stopColor="hsl(166 100% 24%)" />
          </linearGradient>

          <linearGradient id="accBarFrontPeak" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="hsl(168 85% 50%)" />
            <stop offset="55%" stopColor="hsl(166 100% 35%)" />
            <stop offset="100%" stopColor="hsl(166 100% 25%)" />
          </linearGradient>

          <linearGradient id="accBarTop" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="hsl(164 78% 62%)" />
            <stop offset="100%" stopColor="hsl(177 76% 56%)" />
          </linearGradient>

          <linearGradient id="accBarSide" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="hsl(168 86% 24%)" />
            <stop offset="100%" stopColor="hsl(170 84% 15%)" />
          </linearGradient>

          <linearGradient id="accArrowTop" x1="50" y1="228" x2="494" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D97706" />
            <stop offset="52%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#FCD34D" />
          </linearGradient>

          <linearGradient id="accArrowDepth" x1="50" y1="228" x2="494" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#92400E" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>

          <filter id="accBarShadow" x="-30%" y="-30%" width="160%" height="180%">
            <feGaussianBlur stdDeviation="5" />
          </filter>

          <filter id="accArrowShadow" x="-15%" y="-25%" width="130%" height="160%">
            <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#D97706" floodOpacity="0.28" />
          </filter>
        </defs>

        {/* Ambient brand glow on floor */}
        <ellipse cx="286" cy="288" rx="236" ry="52" fill="url(#accGlow)" />

        {/* Perspective floor grid */}
        <g mask="url(#accGridMask)" className="text-foreground/[0.11] dark:text-foreground/[0.14]">
          {FLOOR_H_LINES.map((y) => (
            <line key={y} x1="12" y1={y} x2="548" y2={y} stroke="currentColor" strokeWidth="1" />
          ))}
          {FLOOR_V_LINES.map((offset) => {
            const x1 = 280 + offset * 0.72;
            const x2 = 280 + offset * 1.48;
            return (
              <line key={offset} x1={x1} y1={246} x2={x2} y2={346} stroke="currentColor" strokeWidth="1" />
            );
          })}
        </g>

        {/* 3D ascending bars */}
        {BARS.map(({ x, h }, i) => {
          const topY = BASE_Y - h;
          const frontFill = i >= 4 ? "url(#accBarFrontPeak)" : "url(#accBarFront)";
          const frontPoints = `${x},${topY} ${x + BAR_W},${topY} ${x + BAR_W},${BASE_Y} ${x},${BASE_Y}`;
          const topPoints = `${x},${topY} ${x + DX},${topY + DY} ${x + BAR_W + DX},${topY + DY} ${x + BAR_W},${topY}`;
          const sidePoints = `${x + BAR_W},${topY} ${x + BAR_W + DX},${topY + DY} ${x + BAR_W + DX},${BASE_Y + DY} ${x + BAR_W},${BASE_Y}`;
          const shadowPoints = `${x - 10},${BASE_Y + 5} ${x + BAR_W + 4},${BASE_Y + 5} ${x + BAR_W + DX + 4},${BASE_Y + DY + 6} ${x + DX - 10},${BASE_Y + DY + 6}`;

          return (
            <g key={x}>
              <polygon
                points={shadowPoints}
                fill="hsl(170 60% 10% / 0.22)"
                filter="url(#accBarShadow)"
                className="dark:fill-black/45"
              />
              <g
                className="ai-acc-bar"
                style={{
                  transformOrigin: `${x + BAR_W / 2}px ${BASE_Y}px`,
                  animationDelay: `${i * 75}ms`,
                }}
              >
                <polygon points={sidePoints} fill="url(#accBarSide)" />
                <polygon points={frontPoints} fill={frontFill} />
                <polygon points={topPoints} fill="url(#accBarTop)" />
                {/* Subtle crisp edge highlights */}
                <line
                  x1={x}
                  y1={topY + 0.5}
                  x2={x + BAR_W}
                  y2={topY + 0.5}
                  stroke="hsl(164 90% 82% / 0.65)"
                  strokeWidth="1.2"
                />
                <line
                  x1={x + BAR_W - 0.5}
                  y1={topY}
                  x2={x + BAR_W - 0.5}
                  y2={BASE_Y}
                  stroke="hsl(168 80% 62% / 0.25)"
                  strokeWidth="1"
                />
              </g>
            </g>
          );
        })}

        {/* Soaring 3D upward acceleration arrow */}
        <g className="ai-acc-arrow" filter="url(#accArrowShadow)">
          {/* 3D underside depth */}
          <path
            d="M 54 205 L 444 32 L 434 17 L 496 16 L 463 66 L 453 50 L 63 222 Z"
            fill="url(#accArrowDepth)"
            transform="translate(2, 6)"
          />
          {/* Main luminous arrow face */}
          <path
            d="M 54 205 L 444 32 L 434 17 L 496 16 L 463 66 L 453 50 L 63 222 Z"
            fill="url(#accArrowTop)"
          />
          {/* Top specular bevel */}
          <path
            d="M 56 205 L 445 32.5 L 436.5 19 L 492 17.5"
            stroke="rgba(255,255,255,0.65)"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
};
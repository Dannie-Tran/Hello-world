const LIGHT_BULBS = [
  { x: 40, y: 17, color: "#ef4444", delay: "0s" },
  { x: 115, y: 24, color: "#facc15", delay: "0.4s" },
  { x: 195, y: 21, color: "#22c55e", delay: "0.8s" },
  { x: 275, y: 15, color: "#38bdf8", delay: "1.2s" },
  { x: 355, y: 23, color: "#ef4444", delay: "0.2s" },
  { x: 435, y: 25, color: "#facc15", delay: "0.7s" },
  { x: 515, y: 18, color: "#22c55e", delay: "1.1s" },
  { x: 595, y: 16, color: "#f472b6", delay: "0.5s" },
  { x: 675, y: 24, color: "#38bdf8", delay: "0.9s" },
  { x: 755, y: 22, color: "#facc15", delay: "0.3s" },
  { x: 835, y: 16, color: "#ef4444", delay: "1.3s" },
  { x: 915, y: 23, color: "#22c55e", delay: "0.6s" },
  { x: 995, y: 25, color: "#facc15", delay: "1.0s" },
  { x: 1075, y: 18, color: "#38bdf8", delay: "0.1s" },
  { x: 1155, y: 20, color: "#ef4444", delay: "0.85s" },
];

export function ChristmasLights() {
  return (
    <div className="xmas-lights-bar" aria-hidden="true">
      <svg
        className="xmas-lights-svg"
        viewBox="0 0 1200 44"
        preserveAspectRatio="none"
      >
        <path
          d="M0 10 Q150 32 300 12 T600 14 T900 12 T1200 14"
          fill="none"
          stroke="rgba(255, 255, 255, 0.38)"
          strokeWidth="2.2"
        />
        {LIGHT_BULBS.map((bulb, idx) => (
          <g key={idx} className="xmas-bulb" style={{ "--bulb-delay": bulb.delay }}>
            <rect
              x={bulb.x - 3}
              y={bulb.y - 4}
              width="6"
              height="6"
              rx="1.5"
              fill="#334155"
            />
            <circle
              cx={bulb.x}
              cy={bulb.y + 8}
              r="11"
              fill={bulb.color}
              opacity="0.28"
            />
            <ellipse
              cx={bulb.x}
              cy={bulb.y + 8}
              rx="5.2"
              ry="7"
              fill={bulb.color}
            />
            <circle cx={bulb.x - 1.5} cy={bulb.y + 6} r="1.5" fill="#ffffff" opacity="0.75" />
          </g>
        ))}
      </svg>
    </div>
  );
}

export function BrandLogo({ className = "brand-logo" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 88 88"
      fill="none"
      role="img"
      aria-label="Logo Letters Social Mini"
    >
      <defs>
        <linearGradient id="lsmBgGrad" x1="10" y1="6" x2="78" y2="82" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#dc2626" />
          <stop offset="58%" stopColor="#991b1b" />
          <stop offset="100%" stopColor="#14532d" />
        </linearGradient>
        <linearGradient id="lsmGoldGrad" x1="8" y1="8" x2="80" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="50%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#ca8a04" />
        </linearGradient>
        <linearGradient id="lsmEnvGrad" x1="44" y1="28" x2="44" y2="66" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e2e8f0" />
        </linearGradient>
        <linearGradient id="lsmFlapGrad" x1="44" y1="28" x2="44" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fffbeb" />
          <stop offset="100%" stopColor="#f1f5f9" />
        </linearGradient>
      </defs>

      <rect x="4" y="4" width="80" height="80" rx="22" fill="url(#lsmBgGrad)" stroke="url(#lsmGoldGrad)" strokeWidth="3" />
      <rect x="9" y="9" width="70" height="70" rx="17" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="1.2" />

      <path
        d="M21 13 L22.6 17.4 L27 19 L22.6 20.6 L21 25 L19.4 20.6 L15 19 L19.4 17.4 Z"
        fill="#fef08a"
      />
      <circle cx="31" cy="17" r="1.5" fill="#fde68a" opacity="0.85" />
      <circle cx="17" cy="28" r="1.3" fill="#ffffff" opacity="0.7" />

      <path
        d="M24 29 H64 A5 5 0 0 1 69 34 V56 A5 5 0 0 1 64 61 H35 L23.5 69.5 C22.5 70.2 21.3 69.4 21.6 68.2 L23.6 61 H24 A5 5 0 0 1 19 56 V34 A5 5 0 0 1 24 29 Z"
        fill="url(#lsmEnvGrad)"
        stroke="#cbd5e1"
        strokeWidth="1"
      />
      <path d="M21 59 L38 45" stroke="#cbd5e1" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M67 59 L50 45" stroke="#cbd5e1" strokeWidth="1.5" strokeLinecap="round" />
      <path
        d="M20.5 31.5 L44 48.5 L67.5 31.5"
        fill="url(#lsmFlapGrad)"
        stroke="#cbd5e1"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />

      <circle cx="44" cy="48" r="8.5" fill="#dc2626" stroke="url(#lsmGoldGrad)" strokeWidth="2" />
      <path
        d="M44 52.3 C44 52.3 39.2 49.3 39.2 46.5 C39.2 45 40.3 44 41.7 44 C42.7 44 43.5 44.5 44 45.3 C44.5 44.5 45.3 44 46.3 44 C47.7 44 48.8 45 48.8 46.5 C48.8 49.3 44 52.3 44 52.3 Z"
        fill="#ffffff"
      />

      <path
        d="M65 21 C60 15 62 9 68 8 C70 13 69 18 65 21 Z"
        fill="#22c55e"
        stroke="#14532d"
        strokeWidth="1"
      />
      <path
        d="M67 22 C73 18 79 20 80 26 C75 28 70 26 67 22 Z"
        fill="#16a34a"
        stroke="#14532d"
        strokeWidth="1"
      />
      <circle cx="66.5" cy="21.5" r="3" fill="#ef4444" stroke="#fef08a" strokeWidth="0.8" />
      <circle cx="71" cy="18.5" r="2.4" fill="#dc2626" stroke="#fef08a" strokeWidth="0.7" />
      <circle cx="62.5" cy="18.8" r="2.2" fill="#f87171" stroke="#fef08a" strokeWidth="0.7" />
    </svg>
  );
}

export function ChristmasTreeIcon({ className = "xmas-tree-icon" }) {
  return (
    <svg className={className} viewBox="0 0 36 40" fill="none" aria-hidden="true">
      <polygon points="18,2 20,7 25,7.5 21,11 22.2,16 18,13.2 13.8,16 15,11 11,7.5 16,7" fill="#facc15" />
      <polygon points="18,10 27,21 9,21" fill="#16a34a" />
      <polygon points="18,16 29.5,28 6.5,28" fill="#15803d" />
      <polygon points="18,22 32,34 4,34" fill="#166534" />
      <rect x="15.2" y="34" width="5.6" height="5" rx="1" fill="#92400e" />
      <circle cx="15" cy="20" r="1.7" fill="#ef4444" />
      <circle cx="22" cy="24" r="1.7" fill="#facc15" />
      <circle cx="13" cy="29" r="1.7" fill="#38bdf8" />
      <circle cx="23" cy="31" r="1.7" fill="#ef4444" />
    </svg>
  );
}

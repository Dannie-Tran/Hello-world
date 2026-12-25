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

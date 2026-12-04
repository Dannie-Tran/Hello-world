const SUN_RAYS = Array.from({ length: 12 }, (_, i) => i * 30)
const OUTER_MOTIFS = Array.from({ length: 16 }, (_, i) => i * 22.5)
const RIM_TICKS = Array.from({ length: 48 }, (_, i) => i * 7.5)

export function DongSonDrumBackdrop({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 320 320"
      fill="none"
      aria-hidden="true"
    >
      {/* Các vòng đồng tâm mặt Trống Đồng Đông Sơn */}
      <circle cx="160" cy="160" r="154" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="160" cy="160" r="146" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 4" />
      <circle cx="160" cy="160" r="134" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="160" cy="160" r="114" stroke="currentColor" strokeWidth="1" />
      <circle cx="160" cy="160" r="106" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 3" />
      <circle cx="160" cy="160" r="88" stroke="currentColor" strokeWidth="1.2" />

      {/* Vành răng lược đặc trưng trống đồng */}
      {RIM_TICKS.map((deg) => (
        <line
          key={deg}
          x1="160"
          y1="14"
          x2="160"
          y2="24"
          stroke="currentColor"
          strokeWidth="1"
          transform={`rotate(${deg} 160 160)`}
        />
      ))}

      {/* Vòng tròn đồng tâm có chấm giữa trên vành ngoài */}
      {OUTER_MOTIFS.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 160 160)`}>
          <circle cx="160" cy="36" r="5" stroke="currentColor" strokeWidth="1" />
          <circle cx="160" cy="36" r="1.6" fill="currentColor" />
        </g>
      ))}

      {/* Ngôi sao mặt trời 12 cánh Đông Sơn */}
      {SUN_RAYS.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 160 160)`}>
          <polygon
            points="160,54 166,86 154,86"
            fill="currentColor"
            opacity="0.72"
          />
          <polygon
            points="160,64 163,84 157,84"
            fill="currentColor"
            transform="rotate(15 160 160)"
            opacity="0.38"
          />
        </g>
      ))}
    </svg>
  )
}

export function HoiAnLantern({ uid }) {
  const bodyGrad = `lantern-body-${uid}`
  const goldGrad = `lantern-gold-${uid}`

  return (
    <svg viewBox="0 0 100 185" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id={bodyGrad} cx="50%" cy="46%" r="54%">
          <stop offset="0%" stopColor="#ffcf56" />
          <stop offset="45%" stopColor="#d92b2b" />
          <stop offset="100%" stopColor="#7a0e14" />
        </radialGradient>
        <linearGradient id={goldGrad} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#b97d16" />
          <stop offset="50%" stopColor="#ffe58f" />
          <stop offset="100%" stopColor="#b97d16" />
        </linearGradient>
      </defs>

      {/* Dây treo */}
      <line x1="50" y1="0" x2="50" y2="28" stroke={`url(#${goldGrad})`} strokeWidth="2.4" />
      <circle cx="50" cy="24" r="4" fill={`url(#${goldGrad})`} />

      {/* Nắp trên */}
      <rect x="33" y="28" width="34" height="9" rx="3" fill={`url(#${goldGrad})`} />
      <rect x="38" y="37" width="24" height="4" rx="1.5" fill="#7a0e14" />

      {/* Thân đèn lồng lụa Hội An */}
      <ellipse
        cx="50"
        cy="82"
        rx="34"
        ry="43"
        fill={`url(#${bodyGrad})`}
        stroke={`url(#${goldGrad})`}
        strokeWidth="1.8"
      />

      {/* Nan tre uốn cong */}
      <ellipse cx="50" cy="82" rx="22" ry="42.5" stroke="#f7cf68" strokeWidth="1" opacity="0.65" />
      <ellipse cx="50" cy="82" rx="10" ry="43" stroke="#f7cf68" strokeWidth="1" opacity="0.55" />

      {/* Hoa văn hoa sen nhỏ giữa thân đèn */}
      <path
        d="M50 68 C54 74 55 82 50 88 C45 82 46 74 50 68 Z"
        fill="#ffe8a3"
        opacity="0.88"
      />
      <path
        d="M50 88 C42 84 38 78 40 72 C45 75 48 80 50 88 Z"
        fill="#ffd56b"
        opacity="0.72"
      />
      <path
        d="M50 88 C58 84 62 78 60 72 C55 75 52 80 50 88 Z"
        fill="#ffd56b"
        opacity="0.72"
      />

      {/* Nắp dưới */}
      <rect x="38" y="123" width="24" height="4" rx="1.5" fill="#7a0e14" />
      <rect x="34" y="127" width="32" height="8" rx="3" fill={`url(#${goldGrad})`} />

      {/* Nút thắt & Tua rua lụa đỏ vàng */}
      <circle cx="50" cy="141" r="4.5" fill={`url(#${goldGrad})`} />
      <path
        d="M46 146 L42 178 M48.5 146 L47 181 M51.5 146 L53 181 M54 146 L58 178"
        stroke="#e03131"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <line x1="50" y1="146" x2="50" y2="182" stroke="#f5c84c" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

export function LotusDivider() {
  return (
    <div className="lotus-divider" role="separator" aria-hidden="true">
      <svg width="66" height="32" viewBox="0 0 66 32" fill="none">
        {/* Cánh sen giữa */}
        <path
          d="M33 4 C38 11 39 19 33 25 C27 19 28 11 33 4 Z"
          fill="currentColor"
          opacity="0.95"
        />
        {/* Cánh sen hai bên */}
        <path
          d="M33 25 C24 23 19 16 21 9 C27 12 31 17 33 25 Z"
          fill="currentColor"
          opacity="0.72"
        />
        <path
          d="M33 25 C42 23 47 16 45 9 C39 12 35 17 33 25 Z"
          fill="currentColor"
          opacity="0.72"
        />
        {/* Cánh sen ngoài */}
        <path
          d="M33 26 C21 27 13 23 11 16 C19 17 26 20 33 26 Z"
          fill="currentColor"
          opacity="0.48"
        />
        <path
          d="M33 26 C45 27 53 23 55 16 C47 17 40 20 33 26 Z"
          fill="currentColor"
          opacity="0.48"
        />
        {/* Đài sen & đường uốn */}
        <path
          d="M6 27 Q20 29 33 27 Q46 29 60 27"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          opacity="0.7"
        />
        <circle cx="33" cy="27.5" r="2" fill="currentColor" />
      </svg>
    </div>
  )
}

export function CornerOrnament({ position }) {
  return (
    <svg
      className={`corner-ornament ${position}`}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
    >
      {/* Hoa văn hồi văn góc khung truyền thống */}
      <path
        d="M3 45 V3 H45 M3 14 H14 V3 M14 14 H24 V24 H14 V19 H19"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
      />
      <circle cx="34" cy="10" r="2" fill="currentColor" />
      <circle cx="10" cy="34" r="2" fill="currentColor" />
    </svg>
  )
}

export function HeritageIcon({ type }) {
  switch (type) {
    case 'drum':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="12" cy="12" r="5.5" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 2" />
          <polygon
            points="12,5 13.4,10 18.5,12 13.4,14 12,19 10.6,14 5.5,12 10.6,10"
            fill="currentColor"
          />
        </svg>
      )
    case 'lotus':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 4 C14.8 8 15.2 13 12 17 C8.8 13 9.2 8 12 4 Z"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="currentColor"
            fillOpacity="0.22"
          />
          <path
            d="M12 17 C7.2 16 4.5 12 5.5 7.8 C8.8 9.2 10.8 12.2 12 17 Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M12 17 C16.8 16 19.5 12 18.5 7.8 C15.2 9.2 13.2 12.2 12 17 Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path d="M4 19.5 Q12 21.5 20 19.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )
    case 'lantern':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <line x1="12" y1="2" x2="12" y2="5" stroke="currentColor" strokeWidth="1.6" />
          <rect x="8.5" y="5" width="7" height="2" rx="1" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="6.5" ry="5.8" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.18" />
          <ellipse cx="12" cy="12" rx="3" ry="5.6" stroke="currentColor" strokeWidth="1.1" />
          <rect x="9" y="17.5" width="6" height="1.8" rx="0.9" fill="currentColor" />
          <line x1="12" y1="19.3" x2="12" y2="22.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      )
    default:
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          {/* Nón Lá Việt Nam */}
          <path
            d="M12 4.5 L21 17.5 Q12 20 3 17.5 Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
            fill="currentColor"
            fillOpacity="0.18"
          />
          <path d="M7.5 11.2 Q12 13 16.5 11.2" stroke="currentColor" strokeWidth="1.1" />
          <path d="M5.5 14.3 Q12 16.4 18.5 14.3" stroke="currentColor" strokeWidth="1.1" />
          <path d="M9 18.5 Q12 22 15 18.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      )
  }
}

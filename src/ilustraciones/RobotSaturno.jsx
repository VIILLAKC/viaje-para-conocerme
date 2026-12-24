// Robot proyector de la parada 3
export default function RobotSaturno() {
  return (
    <svg
      aria-hidden="true"
      width="300"
      height="210"
      viewBox="0 0 300 210"
      style={{ display: 'block', overflow: 'visible' }}
    >
      <defs>
        <radialGradient id="sBl" cx=".36" cy=".28" r=".8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".5" stopColor="#f6ecf4" />
          <stop offset=".8" stopColor="#cdb9e2" />
          <stop offset="1" stopColor="#9c86c8" />
        </radialGradient>
        <radialGradient id="sOr" cx=".36" cy=".28" r=".8">
          <stop offset="0" stopColor="#fff1a8" />
          <stop offset=".45" stopColor="#ffcf55" />
          <stop offset=".8" stopColor="#e8913c" />
          <stop offset="1" stopColor="#a9503f" />
        </radialGradient>
        <radialGradient id="sAz" cx=".36" cy=".28" r=".8">
          <stop offset="0" stopColor="#6a59b8" />
          <stop offset="1" stopColor="#241a63" />
        </radialGradient>
        <linearGradient id="sPl" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".55" stopColor="#e9dcf2" />
          <stop offset="1" stopColor="#a48fce" />
        </linearGradient>
      </defs>
      <ellipse cx="150" cy="192" rx="150" ry="12" fill="#6b4596" opacity=".6" />
      <path
        d="M128 146Q124 172 116 180M172 146Q176 172 184 180"
        fill="none"
        stroke="#33237a"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <ellipse cx="114" cy="182" rx="18" ry="6" fill="#a48fce" />
      <ellipse cx="186" cy="182" rx="18" ry="6" fill="#a48fce" />
      <path d="M98 122Q52 126 34 182" fill="none" stroke="#33237a" strokeWidth="14" strokeLinecap="round" />
      <path d="M96 119Q54 123 37 172" fill="none" stroke="#8f7fdc" strokeWidth="5" strokeLinecap="round" />
      <circle cx="56" cy="136" r="10" fill="url(#sOr)" />
      <path d="M60 192Q58 178 33 178Q8 178 6 192Q33 199 60 192Z" fill="url(#sPl)" />
      <path d="M202 122Q248 126 266 182" fill="none" stroke="#33237a" strokeWidth="14" strokeLinecap="round" />
      <path d="M204 119Q246 123 263 172" fill="none" stroke="#8f7fdc" strokeWidth="5" strokeLinecap="round" />
      <circle cx="244" cy="136" r="10" fill="url(#sOr)" />
      <path d="M240 192Q242 178 267 178Q292 178 294 192Q267 199 240 192Z" fill="url(#sPl)" />
      <path d="M132 154H168L176 170Q150 178 124 170Z" fill="#33237a" />
      <path d="M82 116Q82 74 150 74Q218 74 218 116Q218 160 150 160Q82 160 82 116Z" fill="url(#sOr)" />
      <path
        d="M92 142Q120 134 128 156M208 142Q182 134 172 156M94 92Q112 96 122 80"
        fill="none"
        stroke="#b9652f"
        strokeWidth="3"
        strokeLinecap="round"
        opacity=".55"
      />
      <path d="M98 100Q106 86 122 82" fill="none" stroke="#fffbe0" strokeWidth="6" strokeLinecap="round" />
      <circle cx="150" cy="118" r="33" fill="url(#sBl)" />
      <circle cx="150" cy="118" r="26" fill="url(#sAz)" />
      <path d="M133 109Q138 99 149 97" fill="none" stroke="#a99cf0" strokeWidth="4" strokeLinecap="round" />
      <g style={{ transformOrigin: '150px 120px', animation: 'parpadeo 4.2s linear infinite' }}>
        <ellipse cx="140" cy="120" rx="5.5" ry="7.4" fill="#ffb3ee" />
        <circle cx="138.3" cy="117.2" r="1.9" fill="#ffffff" />
        <ellipse cx="160" cy="120" rx="5.5" ry="7.4" fill="#ffb3ee" />
        <circle cx="158.3" cy="117.2" r="1.9" fill="#ffffff" />
      </g>
      <path d="M142 56H158V78H142Z" fill="#33237a" />
      <path d="M92 30Q98 68 150 68Q202 68 208 30Q180 46 150 46Q120 46 92 30Z" fill="url(#sPl)" />
      <ellipse cx="150" cy="31" rx="59" ry="13" fill="#b9a5dc" />
      <ellipse cx="150" cy="33" rx="50" ry="9" fill="#7c67b8" />
      <path d="M100 46Q108 58 128 62" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
      <circle
        cx="150"
        cy="34"
        r="28"
        fill="#e9a7e0"
        opacity=".35"
        style={{ transformOrigin: '150px 34px', animation: 'latir 1.6s ease-in-out infinite' }}
      />
      <ellipse cx="150" cy="43" rx="21" ry="8" fill="#2b2068" />
      <ellipse cx="150" cy="41" rx="15" ry="5" fill="#e9a7e0" />
      <circle cx="150" cy="34" r="12" fill="#ffffff" />
    </svg>
  );
}

// Robot proyector de la parada 4
export default function RobotNeptuno() {
  return (
    <svg
      aria-hidden="true"
      width="300"
      height="210"
      viewBox="0 0 300 210"
      style={{ display: 'block', overflow: 'visible' }}
    >
      <defs>
        <radialGradient id="nBl" cx=".36" cy=".28" r=".8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".45" stopColor="#d8f3ff" />
          <stop offset=".8" stopColor="#7cc0f5" />
          <stop offset="1" stopColor="#3f74d6" />
        </radialGradient>
        <linearGradient id="nHi" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2fdff" />
          <stop offset=".5" stopColor="#8fdcff" />
          <stop offset="1" stopColor="#3d86ea" />
        </linearGradient>
        <radialGradient id="nAz" cx=".36" cy=".28" r=".8">
          <stop offset="0" stopColor="#4a63c8" />
          <stop offset="1" stopColor="#121a5c" />
        </radialGradient>
        <linearGradient id="nOs" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5aa9f5" />
          <stop offset="1" stopColor="#1f4fc0" />
        </linearGradient>
      </defs>
      <ellipse cx="150" cy="192" rx="132" ry="12" fill="#1c46b0" opacity=".55" />
      <g transform="translate(66 188) rotate(-22)">
        <path d="M-14 0L-15 -60Q-7 -80 0 -84Q10 -77 15 -57L14 0Q0 7 -14 0Z" fill="url(#nHi)" />
        <path d="M3 3L4 -52L0 -84Q10 -77 15 -57L14 0Z" fill="url(#nOs)" opacity=".8" />
        <path d="M-8 -10V-52" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity=".9" />
      </g>
      <g transform="translate(234 188) rotate(20)">
        <path d="M-14 0L-15 -66Q-7 -87 0 -92Q10 -85 15 -63L14 0Q0 7 -14 0Z" fill="url(#nHi)" />
        <path d="M3 3L4 -57L0 -92Q10 -85 15 -63L14 0Z" fill="url(#nOs)" opacity=".8" />
        <path d="M-8 -11V-57" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity=".9" />
      </g>
      <g transform="translate(92 190) rotate(-10)">
        <path d="M-17 0L-19 -81Q-8 -106 0 -112Q12 -103 19 -76L17 0Q0 7 -17 0Z" fill="url(#nHi)" />
        <path d="M3 3L5 -69L0 -112Q12 -103 19 -76L17 0Z" fill="url(#nOs)" opacity=".8" />
        <path d="M-9 -13V-69" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity=".9" />
      </g>
      <g transform="translate(210 190) rotate(9)">
        <path d="M-16 0L-18 -75Q-8 -99 0 -104Q11 -96 18 -71L16 0Q0 7 -16 0Z" fill="url(#nHi)" />
        <path d="M3 3L5 -64L0 -104Q11 -96 18 -71L16 0Z" fill="url(#nOs)" opacity=".8" />
        <path d="M-9 -12V-64" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity=".9" />
      </g>
      <path d="M88 122Q88 62 150 62Q212 62 212 122Q212 182 150 182Q88 182 88 122Z" fill="url(#nBl)" />
      <path d="M92 146Q150 172 208 146Q194 182 150 182Q106 182 92 146Z" fill="#2f62cc" opacity=".55" />
      <path d="M101 116Q101 88 150 88Q199 88 199 116Q199 146 150 146Q101 146 101 116Z" fill="url(#nAz)" />
      <path d="M111 108Q120 95 143 94" fill="none" stroke="#9db8ff" strokeWidth="5" strokeLinecap="round" />
      <g style={{ transformOrigin: '150px 119px', animation: 'parpadeo 4.2s linear infinite' }}>
        <ellipse cx="130" cy="119" rx="8" ry="10.8" fill="#9ff6ff" />
        <circle cx="127.6" cy="115.0" r="2.8" fill="#ffffff" />
        <ellipse cx="170" cy="119" rx="8" ry="10.8" fill="#9ff6ff" />
        <circle cx="167.6" cy="115.0" r="2.8" fill="#ffffff" />
      </g>
      <path
        d="M100 88Q108 58 150 58Q192 58 200 88Q194 94 188 84Q182 76 176 86Q170 100 163 84Q156 74 149 82Q142 96 134 84Q127 76 121 88Q112 100 100 88Z"
        fill="#f2fdff"
      />
      <path d="M138 44H162L168 63Q150 69 132 63Z" fill="#2b2f8a" />
      <circle cx="150" cy="163" r="8" fill="#9ff6ff" />
      <circle
        cx="150"
        cy="163"
        r="14"
        fill="#9ff6ff"
        opacity=".3"
        style={{ transformOrigin: '150px 163px', animation: 'latir 2.2s ease-in-out infinite' }}
      />
      <g transform="translate(112 196) rotate(-16)">
        <path d="M-10 0L-11 -32Q-5 -42 0 -44Q7 -40 11 -30L10 0Q0 7 -10 0Z" fill="url(#nHi)" />
        <path d="M2 3L3 -27L0 -44Q7 -40 11 -30L10 0Z" fill="url(#nOs)" opacity=".8" />
        <path d="M-6 -5V-27" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity=".9" />
      </g>
      <g transform="translate(192 196) rotate(14)">
        <path d="M-11 0L-12 -36Q-6 -48 0 -50Q8 -46 12 -34L11 0Q0 7 -11 0Z" fill="url(#nHi)" />
        <path d="M2 3L3 -31L0 -50Q8 -46 12 -34L11 0Z" fill="url(#nOs)" opacity=".8" />
        <path d="M-6 -6V-31" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity=".9" />
      </g>
      <g transform="translate(176 198) rotate(-4)">
        <path d="M-7 0L-8 -19Q-4 -25 0 -26Q5 -24 8 -18L7 0Q0 7 -7 0Z" fill="url(#nHi)" />
        <path d="M1 3L2 -16L0 -26Q5 -24 8 -18L7 0Z" fill="url(#nOs)" opacity=".8" />
        <path d="M-4 -3V-16" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity=".9" />
      </g>
      <circle
        cx="150"
        cy="34"
        r="28"
        fill="#6fbcff"
        opacity=".35"
        style={{ transformOrigin: '150px 34px', animation: 'latir 1.6s ease-in-out infinite' }}
      />
      <ellipse cx="150" cy="43" rx="21" ry="8" fill="#2b2068" />
      <ellipse cx="150" cy="41" rx="15" ry="5" fill="#6fbcff" />
      <circle cx="150" cy="34" r="12" fill="#ffffff" />
    </svg>
  );
}

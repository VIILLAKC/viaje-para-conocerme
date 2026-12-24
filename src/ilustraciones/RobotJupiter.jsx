// Robot proyector de la parada 2
export default function RobotJupiter() {
  return (
    <svg
      aria-hidden="true"
      width="300"
      height="210"
      viewBox="0 0 300 210"
      style={{ display: 'block', overflow: 'visible' }}
    >
      <defs>
        <radialGradient id="jBl" cx=".36" cy=".28" r=".8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".5" stopColor="#f6ecf4" />
          <stop offset=".8" stopColor="#cdb9e2" />
          <stop offset="1" stopColor="#9c86c8" />
        </radialGradient>
        <radialGradient id="jNa" cx=".36" cy=".28" r=".8">
          <stop offset="0" stopColor="#ffc08a" />
          <stop offset=".5" stopColor="#ff8450" />
          <stop offset="1" stopColor="#b9405a" />
        </radialGradient>
        <linearGradient id="jFu" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".3" stopColor="#ffe27a" />
          <stop offset="1" stopColor="#ff8450" />
        </linearGradient>
        <radialGradient id="jAz" cx=".36" cy=".28" r=".8">
          <stop offset="0" stopColor="#6a59b8" />
          <stop offset="1" stopColor="#241a63" />
        </radialGradient>
      </defs>
      <ellipse cx="150" cy="205" rx="78" ry="8" fill="#5f2a55" opacity=".5" />
      <g style={{ animation: 'flota 2.8s ease-in-out infinite' }}>
        <path
          d="M27 146Q40 214 53 146Z"
          fill="url(#jFu)"
          style={{ transformOrigin: '40px 146px', animation: 'llama .35s ease-in-out infinite alternate' }}
        />
        <path d="M54 116Q82 102 104 108" fill="none" stroke="#4a3c98" strokeWidth="13" strokeLinecap="round" />
        <path d="M17 118Q17 88 40 88Q63 88 63 118Q62 142 53 150H27Q18 142 17 118Z" fill="url(#jNa)" />
        <path d="M17 120Q40 130 63 120V128Q40 138 17 128Z" fill="#fff3e6" />
        <path d="M26 146H54L50 154H30Z" fill="#2b2068" />
        <path d="M26 108Q28 97 37 95" fill="none" stroke="#ffe3cc" strokeWidth="5" strokeLinecap="round" />
        <path
          d="M247 146Q260 214 273 146Z"
          fill="url(#jFu)"
          style={{ transformOrigin: '260px 146px', animation: 'llama .35s ease-in-out infinite alternate' }}
        />
        <path d="M246 116Q218 102 196 108" fill="none" stroke="#4a3c98" strokeWidth="13" strokeLinecap="round" />
        <path d="M237 118Q237 88 260 88Q283 88 283 118Q282 142 273 150H247Q238 142 237 118Z" fill="url(#jNa)" />
        <path d="M237 120Q260 130 283 120V128Q260 138 237 128Z" fill="#fff3e6" />
        <path d="M246 146H274L270 154H250Z" fill="#2b2068" />
        <path d="M246 108Q248 97 257 95" fill="none" stroke="#ffe3cc" strokeWidth="5" strokeLinecap="round" />
        <path
          d="M122 160Q150 214 178 160Z"
          fill="url(#jFu)"
          style={{ transformOrigin: '150px 160px', animation: 'llama .3s ease-in-out infinite alternate' }}
        />
        <circle cx="150" cy="108" r="63" fill="url(#jBl)" />
        <path d="M93 135Q150 158 207 135Q190 171 150 171Q110 171 93 135Z" fill="url(#jNa)" />
        <path d="M116 163Q150 174 184 163L178 172Q150 180 122 172Z" fill="#2b2068" />
        <path d="M98 104Q98 78 150 78Q202 78 202 104Q202 131 150 131Q98 131 98 104Z" fill="url(#jAz)" />
        <path d="M108 97Q118 85 142 84" fill="none" stroke="#a99cf0" strokeWidth="5" strokeLinecap="round" />
        <g style={{ transformOrigin: '150px 107px', animation: 'parpadeo 4.2s linear infinite' }}>
          <ellipse cx="129" cy="107" rx="8" ry="10.8" fill="#8fe8ff" />
          <circle cx="126.6" cy="103.0" r="2.8" fill="#ffffff" />
          <ellipse cx="171" cy="107" rx="8" ry="10.8" fill="#8fe8ff" />
          <circle cx="168.6" cy="103.0" r="2.8" fill="#ffffff" />
        </g>
        <path d="M106 74Q118 56 134 52" fill="none" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
        <circle
          cx="150"
          cy="34"
          r="28"
          fill="#ffdca6"
          opacity=".35"
          style={{ transformOrigin: '150px 34px', animation: 'latir 1.6s ease-in-out infinite' }}
        />
        <ellipse cx="150" cy="43" rx="21" ry="8" fill="#2b2068" />
        <ellipse cx="150" cy="41" rx="15" ry="5" fill="#ffdca6" />
        <circle cx="150" cy="34" r="12" fill="#ffffff" />
      </g>
    </svg>
  );
}

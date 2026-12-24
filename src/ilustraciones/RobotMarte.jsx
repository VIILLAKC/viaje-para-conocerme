// Robot proyector de la parada 1
export default function RobotMarte() {
  return (
    <svg
      aria-hidden="true"
      width="300"
      height="210"
      viewBox="0 0 300 210"
      style={{ display: 'block', overflow: 'visible' }}
    >
      <defs>
        <radialGradient id="rBl" cx=".36" cy=".28" r=".8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".5" stopColor="#f6ecf4" />
          <stop offset=".8" stopColor="#cdb9e2" />
          <stop offset="1" stopColor="#9c86c8" />
        </radialGradient>
        <radialGradient id="rLl" cx=".36" cy=".28" r=".8">
          <stop offset="0" stopColor="#6a59b8" />
          <stop offset=".6" stopColor="#392b84" />
          <stop offset="1" stopColor="#1d1450" />
        </radialGradient>
        <radialGradient id="rRo" cx=".36" cy=".28" r=".8">
          <stop offset="0" stopColor="#ffa184" />
          <stop offset=".5" stopColor="#ff6a55" />
          <stop offset="1" stopColor="#b93257" />
        </radialGradient>
        <linearGradient id="rPa" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7fd0ff" />
          <stop offset="1" stopColor="#3a5fd0" />
        </linearGradient>
      </defs>
      <ellipse cx="152" cy="190" rx="148" ry="13" fill="#7a2740" opacity=".7" />
      <path d="M222 112Q250 104 262 82" fill="none" stroke="#5a4bb0" strokeWidth="7" strokeLinecap="round" />
      <path d="M226 88Q258 58 304 62Q308 76 296 94Q258 92 234 104Q222 100 226 88Z" fill="#2b2068" />
      <path d="M233 88Q262 65 298 68Q300 76 292 87Q258 85 236 97Z" fill="url(#rPa)" />
      <path d="M255 74L262 88M277 68L281 86" stroke="#2b2068" strokeWidth="3" />
      <path d="M240 86Q258 73 280 71" fill="none" stroke="#d9f3ff" strokeWidth="3" strokeLinecap="round" opacity=".8" />
      <path d="M62 114Q48 84 52 58" fill="none" stroke="#5a4bb0" strokeWidth="5" strokeLinecap="round" />
      <circle cx="52" cy="54" r="8" fill="url(#rRo)" />
      <path d="M52 136Q46 104 92 102H208Q254 104 248 136Q242 164 204 164H96Q58 164 52 136Z" fill="url(#rBl)" />
      <path d="M54 142Q58 164 96 164H204Q242 164 248 136Q240 148 204 148H96Q64 148 54 142Z" fill="#8d79c2" />
      <path d="M50 130Q150 146 250 130Q250 138 246 144Q150 158 54 144Q50 138 50 130Z" fill="url(#rRo)" />
      <path d="M72 114Q84 107 112 107" fill="none" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
      <path
        d="M76 166Q112 142 150 166Q188 142 226 166"
        fill="none"
        stroke="#5a4bb0"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <ellipse cx="83" cy="170" rx="22" ry="25" fill="#170f42" />
      <circle cx="76" cy="170" r="25" fill="url(#rLl)" />
      <circle
        cx="76"
        cy="170"
        r="22"
        fill="none"
        stroke="#7d6cc9"
        strokeWidth="5"
        strokeDasharray="5 6.5"
        opacity=".75"
      />
      <circle cx="76" cy="170" r="14" fill="url(#rBl)" />
      <circle cx="76" cy="170" r="6" fill="#ff6a55" />
      <path d="M58 159Q66 149 78 148" fill="none" stroke="#b9acf0" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="157" cy="172" rx="22" ry="25" fill="#170f42" />
      <circle cx="150" cy="172" r="25" fill="url(#rLl)" />
      <circle
        cx="150"
        cy="172"
        r="22"
        fill="none"
        stroke="#7d6cc9"
        strokeWidth="5"
        strokeDasharray="5 6.5"
        opacity=".75"
      />
      <circle cx="150" cy="172" r="14" fill="url(#rBl)" />
      <circle cx="150" cy="172" r="6" fill="#ff6a55" />
      <path d="M132 161Q140 151 152 150" fill="none" stroke="#b9acf0" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="231" cy="170" rx="22" ry="25" fill="#170f42" />
      <circle cx="224" cy="170" r="25" fill="url(#rLl)" />
      <circle
        cx="224"
        cy="170"
        r="22"
        fill="none"
        stroke="#7d6cc9"
        strokeWidth="5"
        strokeDasharray="5 6.5"
        opacity=".75"
      />
      <circle cx="224" cy="170" r="14" fill="url(#rBl)" />
      <circle cx="224" cy="170" r="6" fill="#ff6a55" />
      <path d="M206 159Q214 149 226 148" fill="none" stroke="#b9acf0" strokeWidth="3" strokeLinecap="round" />
      <g style={{ animation: 'flota 3.6s ease-in-out infinite' }}>
        <path d="M138 92H162V110H138Z" fill="#4a3c98" />
        <path d="M92 74Q92 46 150 46Q208 46 208 74Q208 104 150 104Q92 104 92 74Z" fill="url(#rBl)" />
        <path d="M103 77Q103 59 150 59Q197 59 197 77Q197 95 150 95Q103 95 103 77Z" fill="#1d1450" />
        <path d="M112 70Q120 63 142 63" fill="none" stroke="#6f5fd0" strokeWidth="4" strokeLinecap="round" />
        <g style={{ transformOrigin: '150px 78px', animation: 'parpadeo 4.2s linear infinite' }}>
          <ellipse cx="130" cy="78" rx="7" ry="9.5" fill="#ffd45e" />
          <circle cx="127.9" cy="74.5" r="2.4" fill="#ffffff" />
          <ellipse cx="170" cy="78" rx="7" ry="9.5" fill="#ffd45e" />
          <circle cx="167.9" cy="74.5" r="2.4" fill="#ffffff" />
        </g>
        <circle
          cx="150"
          cy="34"
          r="28"
          fill="#ff8450"
          opacity=".35"
          style={{ transformOrigin: '150px 34px', animation: 'latir 1.6s ease-in-out infinite' }}
        />
        <ellipse cx="150" cy="43" rx="21" ry="8" fill="#2b2068" />
        <ellipse cx="150" cy="41" rx="15" ry="5" fill="#ff8450" />
        <circle cx="150" cy="34" r="12" fill="#ffffff" />
      </g>
    </svg>
  );
}

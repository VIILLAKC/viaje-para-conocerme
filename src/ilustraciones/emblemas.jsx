// Emblemas animados de cada holograma, por planeta y parada
export const EMBLEMAS = {
  1: [
    <>
      <path d="M32 38H88Q98 38 98 48V72Q98 82 88 82H62L46 96V82H32Q22 82 22 72V48Q22 38 32 38Z" fill="#ffffff" />
      <circle cx="42" cy="60" r="6" fill="#ff8450" style={{ animation: 'brinca 1.2s ease-in-out 0.00s infinite' }} />
      <circle cx="60" cy="60" r="6" fill="#ff8450" style={{ animation: 'brinca 1.2s ease-in-out 0.18s infinite' }} />
      <circle cx="78" cy="60" r="6" fill="#ff8450" style={{ animation: 'brinca 1.2s ease-in-out 0.36s infinite' }} />
    </>,
    <>
      <g style={{ transformOrigin: '60px 62px', animation: 'latido 1.5s ease-in-out infinite' }}>
        <path d="M60 94C18 66 24 34 44 34Q55 34 60 46Q65 34 76 34C96 34 102 66 60 94Z" fill="#ff6a55" />
        <path d="M37 54Q37 44 46 43" fill="none" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
      </g>
    </>,
    <>
      <g style={{ transformOrigin: '60px 98px', animation: 'llama 0.45s ease-in-out infinite alternate' }}>
        <path d="M60 20Q92 50 88 74Q84 98 60 98Q36 98 32 74Q32 60 44 48Q46 58 52 58Q52 38 60 20Z" fill="#ff6a55" />
      </g>
      <g style={{ transformOrigin: '60px 98px', animation: 'llama 0.32s ease-in-out infinite alternate' }}>
        <path d="M61 54Q78 70 74 84Q70 97 60 97Q48 97 46 84Q46 72 61 54Z" fill="#ffd45e" />
      </g>
    </>,
  ],
  2: [
    <>
      <rect
        x="28"
        y="62"
        width="15"
        height="28"
        rx="5"
        fill="#ffffff"
        style={{ transformOrigin: '28px 90px', animation: 'barra 1.1s ease-in-out infinite alternate' }}
      />
      <rect
        x="53"
        y="46"
        width="15"
        height="44"
        rx="5"
        fill="#ffd45e"
        style={{ transformOrigin: '53px 90px', animation: 'barra 1.5s ease-in-out infinite alternate' }}
      />
      <rect
        x="78"
        y="30"
        width="15"
        height="60"
        rx="5"
        fill="#ff6a55"
        style={{ transformOrigin: '78px 90px', animation: 'barra 1.3s ease-in-out infinite alternate' }}
      />
      <path d="M24 95H98" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
    </>,
    <>
      <path d="M28 40H60V80H92" fill="none" stroke="#ffffff" strokeWidth="7" strokeLinejoin="round" opacity=".55" />
      <path
        d="M28 40H60V80H92"
        fill="none"
        stroke="#ffd45e"
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray="1 25"
        style={{ animation: 'fluye 0.8s linear infinite' }}
      />
      <circle cx="28" cy="40" r="12" fill="#ffffff" />
      <circle cx="92" cy="80" r="12" fill="#ffffff" />
      <circle cx="28" cy="40" r="5" fill="#ff6a55" />
      <circle cx="92" cy="80" r="5" fill="#ff6a55" />
    </>,
    <>
      <g style={{ transformOrigin: '60px 50px', animation: 'mece 2.6s ease-in-out infinite' }}>
        <path d="M36 58V78Q60 94 84 78V58L60 70Z" fill="#ff6a55" />
        <path d="M60 30L104 51L60 72L16 51Z" fill="#ffffff" />
      </g>
      <g style={{ transformOrigin: '96px 54px', animation: 'mece 1.3s ease-in-out infinite' }}>
        <path d="M96 54V80" stroke="#ffd45e" strokeWidth="5" strokeLinecap="round" />
        <circle cx="96" cy="84" r="7" fill="#ffd45e" />
      </g>
    </>,
  ],
  3: [
    <>
      <g style={{ transformOrigin: '60px 60px', animation: 'latido 2s ease-in-out infinite' }}>
        <path
          d="M60.0 30.0L68.5 48.4L88.5 50.7L73.7 64.4L77.6 84.3L60.0 74.4L42.4 84.3L46.3 64.4L31.5 50.7L51.5 48.4Z"
          fill="#ffd45e"
          stroke="#ffd45e"
          strokeWidth="5"
          strokeLinejoin="round"
        />
      </g>
      <circle cx="26" cy="34" r="5" fill="#ffffff" style={{ animation: 'titila 1.4s ease-in-out 0.0s infinite' }} />
      <circle cx="96" cy="42" r="4" fill="#ffffff" style={{ animation: 'titila 1.4s ease-in-out 0.4s infinite' }} />
      <circle cx="30" cy="92" r="4" fill="#ffffff" style={{ animation: 'titila 1.4s ease-in-out 0.8s infinite' }} />
      <circle
        cx="92"
        cy="90"
        r="5"
        fill="#ffffff"
        style={{ animation: 'titila 1.4s ease-in-out 1.2000000000000002s infinite' }}
      />
    </>,
    <>
      <path d="M60 60L28 32" stroke="#ffffff" strokeWidth="5" opacity=".5" />
      <path
        d="M60 60L28 32"
        stroke="#ffd45e"
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray="1 25"
        style={{ animation: 'fluye 0.9s linear infinite' }}
      />
      <circle cx="28" cy="32" r="10" fill="#ffffff" />
      <path d="M60 60L94 36" stroke="#ffffff" strokeWidth="5" opacity=".5" />
      <path
        d="M60 60L94 36"
        stroke="#ffd45e"
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray="1 25"
        style={{ animation: 'fluye 0.9s linear infinite' }}
      />
      <circle cx="94" cy="36" r="10" fill="#ffffff" />
      <path d="M60 60L30 90" stroke="#ffffff" strokeWidth="5" opacity=".5" />
      <path
        d="M60 60L30 90"
        stroke="#ffd45e"
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray="1 25"
        style={{ animation: 'fluye 0.9s linear infinite' }}
      />
      <circle cx="30" cy="90" r="10" fill="#ffffff" />
      <path d="M60 60L90 90" stroke="#ffffff" strokeWidth="5" opacity=".5" />
      <path
        d="M60 60L90 90"
        stroke="#ffd45e"
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray="1 25"
        style={{ animation: 'fluye 0.9s linear infinite' }}
      />
      <circle cx="90" cy="90" r="10" fill="#ffffff" />
      <circle
        cx="60"
        cy="60"
        r="16"
        fill="#ff6a55"
        style={{ transformOrigin: '60px 60px', animation: 'latido 1.4s ease-in-out infinite' }}
      />
    </>,
    <>
      <g style={{ animation: 'brinca 1.6s ease-in-out infinite' }}>
        <g transform="translate(40 72) scale(1.15)">
          <circle cx="0" cy="-15" r="10" fill="#ffffff" />
          <path d="M-17 16Q-17 -3 0 -3Q17 -3 17 16Z" fill="#ffffff" />
        </g>
      </g>
      <g style={{ animation: 'brinca 1.6s ease-in-out .4s infinite' }}>
        <g transform="translate(82 72) scale(1.15)">
          <circle cx="0" cy="-15" r="10" fill="#ffd45e" />
          <path d="M-17 16Q-17 -3 0 -3Q17 -3 17 16Z" fill="#ffd45e" />
        </g>
      </g>
      <path
        d="M61 42Q48 32 52 24Q58 19 61 27Q64 19 70 24Q74 32 61 42Z"
        fill="#ff6a55"
        style={{ transformOrigin: '61px 31px', animation: 'latido 1.2s ease-in-out infinite' }}
      />
    </>,
  ],
  4: [
    <>
      <g style={{ transformOrigin: '60px 50px', animation: 'mece 2.6s ease-in-out infinite' }}>
        <path d="M36 58V78Q60 94 84 78V58L60 70Z" fill="#6fbcff" />
        <path d="M60 30L104 51L60 72L16 51Z" fill="#ffffff" />
      </g>
      <g style={{ transformOrigin: '96px 54px', animation: 'mece 1.3s ease-in-out infinite' }}>
        <path d="M96 54V80" stroke="#ffd45e" strokeWidth="5" strokeLinecap="round" />
        <circle cx="96" cy="84" r="7" fill="#ffd45e" />
      </g>
    </>,
    <>
      <g style={{ animation: 'sube 2.2s ease-in-out infinite' }}>
        <path
          d="M46 80Q60 128 74 80Z"
          fill="#ffd45e"
          style={{ transformOrigin: '60px 80px', animation: 'llama 0.3s ease-in-out infinite alternate' }}
        />
        <path d="M42 58L26 78L44 78ZM78 58L94 78L76 78Z" fill="#ff6a55" />
        <path d="M60 14Q84 36 78 82H42Q36 36 60 14Z" fill="#ffffff" />
        <circle cx="60" cy="50" r="10" fill="#6fbcff" />
      </g>
    </>,
    <>
      <path d="M42 66L34 102L60 90L86 102L78 66Z" fill="#ff6a55" />
      <circle cx="60" cy="50" r="31" fill="#ffffff" />
      <circle cx="60" cy="50" r="23" fill="#6fbcff" />
      <path
        d="M48 51L57 60L74 41"
        fill="none"
        stroke="#ffffff"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="50"
        style={{ animation: 'traza 3.2s ease-in-out infinite' }}
      />
    </>,
  ],
};

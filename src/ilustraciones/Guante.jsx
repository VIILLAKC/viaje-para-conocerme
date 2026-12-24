// Guante del astronauta sobre la palanca de mando
export default function Guante({ x, espejo = false }) {
  return (
    <g transform={`translate(${x} 626) scale(${espejo ? -1 : 1} 1)`}>
      <path d="M-20 0H20L30 200H-30Z" fill="#120c38" />
      <path d="M-20 0H-6L-10 200H-30Z" fill="#4a3c98" />
      <g transform="rotate(14)">
        <path
          d="M34 92Q50 84 60 62L74 26Q82 8 98 14Q112 20 106 40L92 80Q80 112 46 124Z"
          fill="#e6dcef"
          stroke="#3a2d78"
          strokeWidth="5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <rect x="-122" y="-21" width="238" height="42" rx="21" fill="#120c38" />
        <rect x="-112" y="-14" width="218" height="11" rx="5" fill="#5a4bb0" />
        <rect x="-122" y="-21" width="24" height="42" rx="12" fill="#ff5a4d" />
        <rect x="92" y="-21" width="24" height="42" rx="12" fill="#ff5a4d" />
        <rect
          x="-68"
          y="-26"
          width="31"
          height="100"
          rx="15.5"
          fill="#fffaf0"
          stroke="#3a2d78"
          strokeWidth="5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <path d="M-46 -12V44" stroke="#d5c8e6" strokeWidth="8" strokeLinecap="round" />
        <path d="M-61 8Q-52.5 14 -44 8" fill="none" stroke="#a99bd0" strokeWidth="4" strokeLinecap="round" />
        <rect
          x="-36"
          y="-38"
          width="34"
          height="112"
          rx="17.0"
          fill="#fffaf0"
          stroke="#3a2d78"
          strokeWidth="5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <path d="M-11 -24V44" stroke="#d5c8e6" strokeWidth="8" strokeLinecap="round" />
        <path d="M-29 -4Q-19.0 2 -9 -4" fill="none" stroke="#a99bd0" strokeWidth="4" strokeLinecap="round" />
        <rect
          x="-1"
          y="-42"
          width="35"
          height="116"
          rx="17.5"
          fill="#fffaf0"
          stroke="#3a2d78"
          strokeWidth="5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <path d="M25 -28V44" stroke="#d5c8e6" strokeWidth="8" strokeLinecap="round" />
        <path d="M6 -8Q16.5 -2 27 -8" fill="none" stroke="#a99bd0" strokeWidth="4" strokeLinecap="round" />
        <rect
          x="35"
          y="-34"
          width="34"
          height="108"
          rx="17.0"
          fill="#fffaf0"
          stroke="#3a2d78"
          strokeWidth="5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <path d="M60 -20V44" stroke="#d5c8e6" strokeWidth="8" strokeLinecap="round" />
        <path d="M42 0Q52.0 6 62 0" fill="none" stroke="#a99bd0" strokeWidth="4" strokeLinecap="round" />
        <path
          d="M-70 50Q-70 34 -52 34H52Q71 34 71 52Q70 92 50 128H-48Q-70 92 -70 50Z"
          fill="#fffaf0"
          stroke="#3a2d78"
          strokeWidth="5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <path d="M50 37Q68 38 68 54Q67 90 48 125H26Q52 84 50 37Z" fill="#d5c8e6" />
        <path d="M-56 46H54" stroke="#8f7fc8" strokeWidth="20" strokeLinecap="round" />
        <path d="M-56 42H54" stroke="#b3a5e0" strokeWidth="8" strokeLinecap="round" />
        <circle cx="-6" cy="88" r="19" fill="#2b2068" />
        <circle cx="-6" cy="88" r="9" fill="#ffd45e" />
        <ellipse
          cx="-6"
          cy="88"
          rx="17"
          ry="5"
          transform="rotate(-22 -6 88)"
          fill="none"
          stroke="#ff8450"
          strokeWidth="3.5"
        />
        <path
          d="M-62 150H64L82 330H-84Z"
          fill="#f1e6ea"
          stroke="#3a2d78"
          strokeWidth="5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <path d="M34 150H62L79 330H46Z" fill="#c4b5dc" />
        <path d="M-58 184Q0 200 66 184" fill="none" stroke="#a99bd0" strokeWidth="5" />
        <rect
          x="-66"
          y="118"
          width="134"
          height="40"
          rx="18"
          fill="#ff5a4d"
          stroke="#3a2d78"
          strokeWidth="5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <path d="M34 121H50Q65 121 65 138T50 155H34Z" fill="#b8324f" />
        <path d="M-48 131H10" stroke="#ff9a8a" strokeWidth="7" strokeLinecap="round" />
      </g>
    </g>
  );
}

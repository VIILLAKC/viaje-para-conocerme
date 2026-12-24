// Borde del casco cuando se camina por el planeta
export default function Visor() {
  return (
    <svg aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 1440 810" className="lleno">
      <path
        fillRule="evenodd"
        d="M0 0H1440V810H0Z M306 66Q720.0 32 1134 66Q1394 72 1394 274V486Q1394 694 1134 694Q720.0 728 306 694Q46 694 46 486V274Q46 72 306 66Z"
        fill="#1a1248"
      />
      <path
        d="M306 66Q720.0 32 1134 66Q1394 72 1394 274V486Q1394 694 1134 694Q720.0 728 306 694Q46 694 46 486V274Q46 72 306 66Z"
        fill="none"
        stroke="#f1e6ea"
        strokeWidth="12"
      />
      <path
        d="M306 66Q720.0 32 1134 66Q1394 72 1394 274V486Q1394 694 1134 694Q720.0 728 306 694Q46 694 46 486V274Q46 72 306 66Z"
        fill="none"
        stroke="#ff5a4d"
        strokeWidth="4"
      />
      <path
        d="M92 420Q80 190 290 122"
        fill="none"
        stroke="#ffffff"
        strokeWidth="16"
        strokeLinecap="round"
        opacity=".28"
      />
      <path d="M96 480V462" stroke="#ffffff" strokeWidth="16" strokeLinecap="round" opacity=".28" />
    </svg>
  );
}

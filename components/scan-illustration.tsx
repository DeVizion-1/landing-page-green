/*
  Hero visual. Inline SVG so it costs zero network requests and cannot
  become the LCP element — the H1 stays the largest paint.

  Shows the product itself: a browser window with the three checks the
  scan runs. Security passes, speed and mobile flag warnings.
*/
export function ScanIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 260"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {/* browser frame */}
      <rect
        x="1"
        y="1"
        width="398"
        height="258"
        rx="14"
        fill="#ffffff"
        stroke="#e2e8f0"
        strokeWidth="2"
      />

      {/* title bar */}
      <path
        d="M1 15A14 14 0 0 1 15 1h370a14 14 0 0 1 14 14v29H1Z"
        fill="#f8fafc"
      />
      <line x1="1" y1="44" x2="399" y2="44" stroke="#e2e8f0" strokeWidth="2" />
      <circle cx="26" cy="23" r="4.5" fill="#cbd5e1" />
      <circle cx="44" cy="23" r="4.5" fill="#cbd5e1" />
      <circle cx="62" cy="23" r="4.5" fill="#cbd5e1" />
      <rect x="84" y="15" width="196" height="16" rx="8" fill="#e2e8f0" />

      {/* row 1 — speed, warning */}
      <g>
        <rect x="26" y="72" width="348" height="48" rx="10" fill="#f8fafc" />
        <circle cx="54" cy="96" r="13" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
        <line x1="54" y1="89" x2="54" y2="98" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="54" cy="103" r="1.6" fill="#475569" />
        <rect x="80" y="86" width="96" height="9" rx="4.5" fill="#0f172a" />
        <rect x="80" y="101" width="150" height="8" rx="4" fill="#cbd5e1" />
        <rect x="306" y="87" width="52" height="18" rx="9" fill="#e2e8f0" />
      </g>

      {/* row 2 — mobile, warning */}
      <g>
        <rect x="26" y="130" width="348" height="48" rx="10" fill="#f8fafc" />
        <circle cx="54" cy="154" r="13" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
        <line x1="54" y1="147" x2="54" y2="156" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="54" cy="161" r="1.6" fill="#475569" />
        <rect x="80" y="144" width="78" height="9" rx="4.5" fill="#0f172a" />
        <rect x="80" y="159" width="132" height="8" rx="4" fill="#cbd5e1" />
        <rect x="306" y="145" width="52" height="18" rx="9" fill="#e2e8f0" />
      </g>

      {/* row 3 — security, pass */}
      <g>
        <rect x="26" y="188" width="348" height="48" rx="10" fill="#f0fdf4" />
        <circle cx="54" cy="212" r="13" fill="#4ef371" />
        <path
          d="m48.5 212 3.8 3.9 7.4-7.6"
          fill="none"
          stroke="#0f172a"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="80" y="202" width="88" height="9" rx="4.5" fill="#0f172a" />
        <rect x="80" y="217" width="116" height="8" rx="4" fill="#bbf7d0" />
        <rect x="306" y="203" width="52" height="18" rx="9" fill="#bbf7d0" />
      </g>
    </svg>
  )
}

/* Crisp, lightweight brand logo icons in their original brand colors. */

export function FigmaIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path d="M8.75 1.75a3.25 3.25 0 0 0 0 6.5H12v-6.5H8.75Z" fill="#F24E1E" />
      <path d="M12 1.75h3.25a3.25 3.25 0 0 1 0 6.5H12v-6.5Z" fill="#FF7262" />
      <path d="M8.75 8.25a3.25 3.25 0 0 0 0 6.5H12v-6.5H8.75Z" fill="#A259FF" />
      <circle cx="15.25" cy="11.5" r="3.25" fill="#1ABCFE" />
      <path d="M8.75 14.75a3.25 3.25 0 1 0 3.25 3.25v-3.25H8.75Z" fill="#0ACF83" />
    </svg>
  );
}

function AdobeBadge({ bg, border, label, color, className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <rect x="1.5" y="1.5" width="21" height="21" rx="4.5" fill={bg} stroke={border} strokeWidth="1.2" />
      <text
        x="12"
        y="15.5"
        textAnchor="middle"
        fontFamily="Inter, system-ui, sans-serif"
        fontSize="10.5"
        fontWeight="800"
        letterSpacing="-0.04em"
        fill={color}
      >
        {label}
      </text>
    </svg>
  );
}

export function PhotoshopIcon({ className }) {
  return <AdobeBadge bg="#001E36" border="#31A8FF" label="Ps" color="#31A8FF" className={className} />;
}

export function IllustratorIcon({ className }) {
  return <AdobeBadge bg="#330000" border="#FF9A00" label="Ai" color="#FF9A00" className={className} />;
}

export function PremiereIcon({ className }) {
  return <AdobeBadge bg="#00005B" border="#9999FF" label="Pr" color="#9999FF" className={className} />;
}

export function AfterEffectsIcon({ className }) {
  return <AdobeBadge bg="#00005B" border="#9999FF" label="Ae" color="#9999FF" className={className} />;
}

export function CanvaIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="canvaGrad" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00C4CC" />
          <stop offset="100%" stopColor="#7D2AE8" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="10.5" fill="url(#canvaGrad)" />
      <text
        x="12"
        y="15"
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontStyle="italic"
        fontSize="7.5"
        fontWeight="700"
        fill="#FFFFFF"
      >
        Ca
      </text>
    </svg>
  );
}

export function CapCutIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <rect x="1.5" y="1.5" width="21" height="21" rx="5" fill="#141418" stroke="#FFFFFF" strokeOpacity="0.28" />
      <path d="M5.5 8.5 18.5 15.5M5.5 15.5 18.5 8.5" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M5.5 8.5h4.2M14.3 15.5h4.2M5.5 15.5h4.2M14.3 8.5h4.2" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function MetaIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path
        d="M3 15.2c0-2.9 1.6-6.2 3.8-6.2 1.8 0 3.1 1.6 4.7 4.2l1.1 1.8c1.3 2.1 2.4 3.2 3.8 3.2 1.9 0 3.1-1.6 3.1-3.8 0-2.9-1.6-5.6-3.7-5.6-1.6 0-2.7 1.1-4.1 3.4l-.8 1.3C9.6 15.8 8.3 18 6.4 18 4.4 18 3 16.9 3 15.2Z"
        stroke="#0866FF"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GoogleAdsIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path d="M3.8 18.2 9.9 5.1c.6-1.3 2.2-1.8 3.4-1.2 1.3.6 1.8 2.2 1.2 3.4L8.4 20.4c-.6 1.3-2.2 1.8-3.4 1.2-1.3-.6-1.8-2.2-1.2-3.4Z" fill="#FBBC04" />
      <path d="m14.5 7.3 5.7 10.9c.6 1.2.2 2.8-1 3.4-1.2.7-2.8.2-3.4-1l-5.7-10.9c-.6-1.2-.2-2.8 1-3.4 1.2-.7 2.8-.2 3.4 1Z" fill="#4285F4" />
      <circle cx="6.2" cy="19.1" r="2.7" fill="#34A853" />
    </svg>
  );
}

export function Html5Icon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path d="M3.5 2.5h17l-1.5 16.7L12 21.5l-7-2.3L3.5 2.5Z" fill="#E34F26" />
      <path d="M12 4v15.9l5.5-1.8L18.7 4H12Z" fill="#EF652A" />
      <path d="M12 8.2H7.6l.3 2.9H12v2.4H8.1l.2 2.1L12 16.8v2.3l-5.4-1.6-.4-4.2h2.3l.1 1.4L12 15.6v-2.1H7.9L7.1 5.9H12v2.3Z" fill="#FFFFFF" fillOpacity="0.92" />
      <path d="M12 8.2h4.6l.2-2.3H12v2.3Zm0 5.3h2.1l-.2 2.1L12 16.8v2.3l4.1-1.3.7-7.7H12v3.4Z" fill="#EBEBEB" />
    </svg>
  );
}

export function Css3Icon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path d="M3.5 2.5h17l-1.5 16.7L12 21.5l-7-2.3L3.5 2.5Z" fill="#1572B6" />
      <path d="M12 4v15.9l5.5-1.8L18.7 4H12Z" fill="#33A9DC" />
      <path d="M7.2 6h9.6l-.3 2.4h-6.8l.2 2.2h6.4l-.6 6.1L12 18l-3.7-1.3-.3-2.9h2.2l.1 1.2 1.7.6 1.7-.6.2-2.2H7.7L7.2 6Z" fill="#FFFFFF" />
    </svg>
  );
}

export function JavaScriptIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E" />
      <text
        x="17.8"
        y="19"
        textAnchor="end"
        fontFamily="Inter, system-ui, sans-serif"
        fontSize="11.5"
        fontWeight="800"
        letterSpacing="-0.05em"
        fill="#141414"
      >
        JS
      </text>
    </svg>
  );
}

export function ReactIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.7" stroke="#61DAFB" strokeWidth="1.4" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.7" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.7" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(120 12 12)" />
    </svg>
  );
}

export function TailwindIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path
        d="M12 6c-2.6 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.6 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C15.6 7.2 14.5 6 12 6ZM7 12c-2.6 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.6 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C10.6 13.2 9.5 12 7 12Z"
        fill="#38BDF8"
      />
    </svg>
  );
}

export function NodeIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path d="M12 2 20.6 7v10L12 22 3.4 17V7L12 2Z" fill="#5FA04E" />
      <text
        x="12"
        y="15.2"
        textAnchor="middle"
        fontFamily="Inter, system-ui, sans-serif"
        fontSize="8.8"
        fontWeight="800"
        fill="#FFFFFF"
      >
        JS
      </text>
    </svg>
  );
}

export function ExpressIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <rect x="1.5" y="1.5" width="21" height="21" rx="5" fill="#1C1C22" stroke="#E5E5E5" strokeOpacity="0.45" />
      <text
        x="12"
        y="15.5"
        textAnchor="middle"
        fontFamily="Inter, system-ui, sans-serif"
        fontSize="10.5"
        fontWeight="500"
        letterSpacing="-0.06em"
        fill="#F4F1EA"
      >
        ex
      </text>
    </svg>
  );
}

export function PythonIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path
        d="M11.8 2.5c-4.7 0-4.4 2-4.4 2v2.1h4.5v.8H5.6S2.5 7 2.5 11.8c0 4.8 2.7 4.6 2.7 4.6h1.6v-2.2s-.1-2.7 2.6-2.7h4.6s2.5 0 2.5-2.4V5s.4-2.5-4.7-2.5Zm-2.5 1.5a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z"
        fill="#3776AB"
      />
      <path
        d="M12.2 21.5c4.7 0 4.4-2 4.4-2v-2.1h-4.5v-.8h6.3s3.1.4 3.1-4.4c0-4.8-2.7-4.6-2.7-4.6h-1.6v2.2s.1 2.7-2.6 2.7H10s-2.5 0-2.5 2.4V19s-.4 2.5 4.7 2.5Zm2.5-1.5a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z"
        fill="#FFD43B"
      />
    </svg>
  );
}

export function MongoDBIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path
        d="M12 2.2c.4 1 5.4 4.8 5.4 10.7 0 4.4-2.8 7-4.8 8.1l-.6 1.5-.6-1.5c-2-1.1-4.8-3.7-4.8-8.1C6.6 7 11.6 3.2 12 2.2Z"
        fill="#47A248"
      />
      <path d="M12 4.5v16" stroke="#C5F0C5" strokeWidth="1" strokeLinecap="round" strokeOpacity="0.85" />
    </svg>
  );
}

export function MySQLIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <rect x="1.5" y="1.5" width="21" height="21" rx="5" fill="#0B2D3E" stroke="#4479A1" strokeWidth="1.2" />
      <path
        d="M6.2 15.8c2.2-1.2 4.4-1.2 6.8-.4 1.6.5 3.1.4 4.8-.6"
        stroke="#F29111"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <text
        x="12"
        y="12.5"
        textAnchor="middle"
        fontFamily="Inter, system-ui, sans-serif"
        fontSize="7.4"
        fontWeight="800"
        fill="#5CA4D6"
      >
        SQL
      </text>
    </svg>
  );
}

export function GitIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <rect
        x="4.2"
        y="4.2"
        width="15.6"
        height="15.6"
        rx="2.6"
        transform="rotate(45 12 12)"
        fill="#F05032"
      />
      <circle cx="9.6" cy="9.6" r="1.4" fill="#FFFFFF" />
      <circle cx="9.6" cy="14.9" r="1.4" fill="#FFFFFF" />
      <circle cx="14.6" cy="12.3" r="1.4" fill="#FFFFFF" />
      <path d="M9.6 9.6v5.3M10.7 10.2l3 1.7" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

import React from 'react'

const svgProps = {
  viewBox: '0 0 64 64',
  fill: 'none',
  xmlns: 'http://www.w3.org/2000/svg',
}

const strokeProps = {
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

/* =========================================================
   1. PERSONAL ASTROLOGY
   Person + birth chart + conversation
   ========================================================= */

export function PersonalAstrologyIcon({ className = '' }) {
  return (
    <svg {...svgProps} className={className}>
      <g {...strokeProps}>
        {/* desk */}
        <path d="M12 47h40" />
        <path d="M17 47v5M47 47v5" />

        {/* person */}
        <circle cx="27" cy="27" r="5" />
        <path d="M18 43c1.2-7 4.5-10 9-10s7.8 3 9 10" />

        {/* laptop */}
        <path d="M15 36h19v10H15z" />
        <path d="M12 46h25" />

        {/* speech bubble */}
        <path d="M39 19h12a3 3 0 013 3v7a3 3 0 01-3 3h-5l-4 3v-3h-3a3 3 0 01-3-3v-7a3 3 0 013-3z" />
        <path d="M43 24h1M47 24h1M43 28h5" />

        {/* astrology spark */}
        <path d="M27 12v5M24.5 14.5h5" />
        <circle cx="27" cy="14.5" r="1" />
      </g>
    </svg>
  )
}

/* =========================================================
   2. CAREER GUIDANCE
   Briefcase + rising chart
   ========================================================= */

export function CareerGuidanceIcon({ className = '' }) {
  return (
    <svg {...svgProps} className={className}>
      <g {...strokeProps}>
        {/* briefcase */}
        <rect x="11" y="22" width="34" height="24" rx="3" />
        <path d="M22 22v-4a3 3 0 013-3h6a3 3 0 013 3v4" />
        <path d="M11 30h34" />
        <path d="M27 28v5" />
        <path d="M24 31h6" />

        {/* growth chart */}
        <path d="M42 43l5-7 4 3 5-11" />
        <path d="M53 28h3v3" />

        {/* stars */}
        <path d="M49 16v5M46.5 18.5h5" />
        <path d="M14 14v4M12 16h4" />
      </g>
    </svg>
  )
}

/* =========================================================
   3. MARRIAGE CONSULTATION
   Two hearts + horoscope connection
   ========================================================= */

export function MarriageIcon({ className = '' }) {
  return (
    <svg {...svgProps} className={className}>
      <g {...strokeProps}>
        {/* left heart */}
        <path d="M29 42c-2.5-2.5-12-8.7-12-15.2A6.3 6.3 0 0129 23a6.3 6.3 0 0112 3.8C41 33.3 31.5 39.5 29 42z" />

        {/* connection heart */}
        <path d="M37 29c1.8-2 4.7-5 7.8-5 4 0 6.7 3 6.7 6.4 0 5-6.5 9.1-10.2 11.7" />

        {/* ring */}
        <circle cx="47" cy="45" r="5" />
        <path d="M44 45h6" />

        {/* stars */}
        <path d="M14 18v6M11 21h6" />
        <path d="M50 16v4M48 18h4" />

        {/* orbit */}
        <path d="M9 48c8 6 24 8 39 3" />
      </g>
    </svg>
  )
}

/* =========================================================
   4. HEALTH CONSULTATION
   Stethoscope + planetary detail
   ========================================================= */

export function HealthIcon({ className = '' }) {
  return (
    <svg {...svgProps} className={className}>
      <g {...strokeProps}>
        {/* stethoscope */}
        <path d="M16 14v12a9 9 0 0018 0V14" />
        <path d="M12 14h8M30 14h8" />

        <path d="M34 27v7a8 8 0 008 8h2" />

        {/* chest piece */}
        <circle cx="48" cy="42" r="5" />
        <circle cx="48" cy="42" r="1.5" />

        {/* medical cross */}
        <path d="M23 34v8M19 38h8" />

        {/* small stars */}
        <path d="M47 18v6M44 21h6" />
        <circle cx="13" cy="46" r="2" />
      </g>
    </svg>
  )
}

/* =========================================================
   5. PREMIUM KUNDLI
   Palm-leaf / birth-chart document
   ========================================================= */

export function KundliReportIcon({ className = '' }) {
  return (
    <svg {...svgProps} className={className}>
      <g {...strokeProps}>
        {/* document */}
        <path d="M19 10h22l7 7v36H19z" />
        <path d="M41 10v8h7" />

        {/* kundli grid */}
        <path d="M25 23h18v18H25z" />
        <path d="M34 23v18M25 32h18" />
        <path d="M25 23l18 18M43 23L25 41" />

        {/* planet */}
        <circle cx="34" cy="32" r="3" />

        {/* stars */}
        <path d="M13 18v5M10.5 20.5h5" />
        <path d="M50 14v4M48 16h4" />
        <path d="M14 47v4M12 49h4" />
      </g>
    </svg>
  )
}

/* =========================================================
   6. CAREER & FINANCE REPORT
   Chart + coins + astrology
   ========================================================= */

export function FinanceReportIcon({ className = '' }) {
  return (
    <svg {...svgProps} className={className}>
      <g {...strokeProps}>
        {/* chart */}
        <rect x="13" y="17" width="38" height="35" rx="2" />

        {/* bars */}
        <path d="M20 45V37M27 45V32M34 45V27M41 45V22" />

        {/* growth line */}
        <path d="M18 35l8-5 7 3 10-12" />
        <path d="M40 21h4v4" />

        {/* sun */}
        <circle cx="48" cy="14" r="4" />
        <path d="M48 7v3M48 18v3M41 14h3M52 14h3" />

        {/* coin */}
        <circle cx="15" cy="12" r="3" />
      </g>
    </svg>
  )
}

/* =========================================================
   7. MARRIAGE COMPATIBILITY
   Two charts + heart
   ========================================================= */

export function CompatibilityIcon({ className = '' }) {
  return (
    <svg {...svgProps} className={className}>
      <g {...strokeProps}>
        {/* left chart */}
        <rect x="8" y="19" width="20" height="28" rx="2" />
        <path d="M18 19v28M8 33h20" />
        <path d="M8 19l20 28M28 19L8 47" />

        {/* right chart */}
        <rect x="36" y="19" width="20" height="28" rx="2" />
        <path d="M46 19v28M36 33h20" />
        <path d="M36 19l20 28M56 19L36 47" />

        {/* heart */}
        <path d="M32 32c-2-3-7-2-7 2 0 4 7 8 7 8s7-4 7-8c0-4-5-5-7-2z" />

        {/* stars */}
        <path d="M14 11v4M12 13h4" />
        <path d="M50 11v4M48 13h4" />
      </g>
    </svg>
  )
}

/* =========================================================
   8. HEALTH & WELLNESS REPORT
   Person + aura + chart
   ========================================================= */

export function WellnessIcon({ className = '' }) {
  return (
    <svg {...svgProps} className={className}>
      <g {...strokeProps}>
        {/* aura */}
        <ellipse cx="32" cy="32" rx="18" ry="23" />
        <ellipse cx="32" cy="32" rx="13" ry="18" />

        {/* person */}
        <circle cx="32" cy="25" r="4" />
        <path d="M24 42c1-6 3.5-9 8-9s7 3 8 9" />

        {/* heart */}
        <path d="M32 29c-1.5-2.2-5-1.8-5 1 0 3 5 5.8 5 5.8s5-2.8 5-5.8c0-2.8-3.5-3.2-5-1z" />

        {/* rays */}
        <path d="M32 5v5M32 54v5M5 32h5M54 32h5" />
        <path d="M12 12l4 4M48 48l4 4M52 12l-4 4M16 48l-4 4" />
      </g>
    </svg>
  )
}

/* =========================================================
   9. ASTROLOGY FOUNDATION COURSE
   Open book + planets
   ========================================================= */

export function AstrologyCourseIcon({ className = '' }) {
  return (
    <svg {...svgProps} className={className}>
      <g {...strokeProps}>
        {/* book */}
        <path d="M10 20c7-3 15-1 22 3v28c-7-4-15-6-22-3z" />
        <path d="M54 20c-7-3-15-1-22 3v28c7-4 15-6 22-3z" />

        {/* book details */}
        <path d="M15 25c4-1 9 0 13 2" />
        <path d="M49 25c-4-1-9 0-13 2" />

        {/* astrology circle */}
        <circle cx="32" cy="17" r="7" />
        <path d="M32 11v12M26 17h12" />

        {/* sparkles */}
        <path d="M10 12v5M7.5 14.5h5" />
        <path d="M54 10v5M51.5 12.5h5" />
      </g>
    </svg>
  )
}

/* =========================================================
   10. NUMEROLOGY
   Numbers + cosmic circle
   ========================================================= */

export function NumerologyIcon({ className = '' }) {
  return (
    <svg {...svgProps} className={className}>
      <g {...strokeProps}>
        {/* cosmic circle */}
        <circle cx="32" cy="32" r="21" />
        <circle cx="32" cy="32" r="15" />

        {/* numbers */}
        <path d="M25 25h5l-5 6h5" />
        <path d="M34 24c3 0 4 2 4 4s-1 4-4 4-4-2-4-4 1-4 4-4z" />
        <path d="M31 39l3-5 4 5" />

        {/* center star */}
        <path d="M32 12v5M29.5 14.5h5" />

        {/* orbit dots */}
        <circle cx="16" cy="32" r="1.5" />
        <circle cx="48" cy="32" r="1.5" />
        <circle cx="32" cy="48" r="1.5" />
      </g>
    </svg>
  )
}

/* =========================================================
   11. MEDITATION & HEALING
   Meditating figure + moon
   ========================================================= */

export function MeditationIcon({ className = '' }) {
  return (
    <svg {...svgProps} className={className}>
      <g {...strokeProps}>
        {/* head */}
        <circle cx="32" cy="25" r="5" />

        {/* body */}
        <path d="M32 30v11" />
        <path d="M25 35c2 4 4 6 7 6s5-2 7-6" />

        {/* legs */}
        <path d="M32 41c-5 0-11 3-14 7" />
        <path d="M32 41c5 0 11 3 14 7" />
        <path d="M18 48h28" />

        {/* hands */}
        <path d="M25 35l-5 6" />
        <path d="M39 35l5 6" />

        {/* moon */}
        <path d="M45 10a8 8 0 11-5 13 7 7 0 005-13z" />

        {/* energy lines */}
        <path d="M14 20c-3 3-3 7 0 10" />
        <path d="M50 27c3 3 3 7 0 10" />

        {/* stars */}
        <path d="M20 11v5M17.5 13.5h5" />
      </g>
    </svg>
  )
}

/* =========================================================
   12. MANIFESTATION
   Magic energy + stars + crystal
   ========================================================= */

export function ManifestationIcon({ className = '' }) {
  return (
    <svg {...svgProps} className={className}>
      <g {...strokeProps}>
        {/* crystal */}
        <path d="M24 28l8-7 8 7-4 17H28z" />
        <path d="M24 28h16M32 21v24M24 28l8 6 8-6" />

        {/* magical rays */}
        <path d="M32 10v6" />
        <path d="M32 48v6" />
        <path d="M12 35h6" />
        <path d="M46 35h6" />

        {/* stars */}
        <path d="M16 17v7M12.5 20.5h7" />
        <path d="M49 13v6M46 16h6" />

        {/* energy orbit */}
        <ellipse
          cx="32"
          cy="35"
          rx="24"
          ry="10"
          transform="rotate(-18 32 35)"
        />

        {/* sparkle */}
        <path d="M51 45v5M48.5 47.5h5" />
      </g>
    </svg>
  )
}

/* =========================================================
   ICON MAP
   ========================================================= */

export const SERVICE_ILLUSTRATIONS = {
  personalAstrology: PersonalAstrologyIcon,
  careerGuidance: CareerGuidanceIcon,
  marriage: MarriageIcon,
  health: HealthIcon,
  kundliReport: KundliReportIcon,
  financeReport: FinanceReportIcon,
  compatibility: CompatibilityIcon,
  wellness: WellnessIcon,
  astrologyCourse: AstrologyCourseIcon,
  numerology: NumerologyIcon,
  meditation: MeditationIcon,
  manifestation: ManifestationIcon,
}
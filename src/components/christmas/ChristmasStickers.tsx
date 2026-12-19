import { useId, useState } from "react";
import { motion } from "framer-motion";

/**
 * Glossy, dimensional Christmas illustrations for Seanaya.
 * Vibrant festive evergreen, ruby-cranberry, metallic gold, peppermint red,
 * and warm biscuit tones with crisp 3D gradients, white specular catchlights,
 * and subtle twinkling glints.
 */

function SparkleGlint({
  cx,
  cy,
  r = 4,
  color = "#FFE49E",
  delay = "0s",
}: {
  cx: number;
  cy: number;
  r?: number;
  color?: string;
  delay?: string;
}) {
  const inner = r * 0.25;
  return (
    <path
      d={`M${cx} ${cy - r} Q${cx + inner} ${cy - inner} ${cx + r} ${cy} Q${cx + inner} ${cy + inner} ${cx} ${cy + r} Q${cx - inner} ${cy + inner} ${cx - r} ${cy} Q${cx - inner} ${cy - inner} ${cx} ${cy - r} Z`}
      fill={color}
      className="sn-glint-twinkle"
      style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: delay }}
    />
  );
}

/** 1. Glossy Peppermint Candy Cane with glass-like specular shine & festive ribbon bow. */
export function CandyCaneIcon({ className = "" }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 48 56"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-visible drop-shadow-[0_3px_6px_rgba(160,40,60,0.22)] ${className}`}
    >
      <defs>
        <clipPath id={`cc-clip-${uid}`}>
          <path d="M29 48 C 29 51.5, 21 51.5, 21 48 L 21 19 C 21 12.5, 13.5 12.5, 13.5 19 C 13.5 22.5, 6 22.5, 6 19 C 6 6.5, 29 5.5, 29 19 Z" />
        </clipPath>
        <linearGradient id={`cc-base-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="60%" stopColor="#FFF7F8" />
          <stop offset="100%" stopColor="#E4D6DE" />
        </linearGradient>
        <linearGradient id={`cc-red-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F45364" />
          <stop offset="55%" stopColor="#D82C3F" />
          <stop offset="100%" stopColor="#9B1626" />
        </linearGradient>
        <linearGradient id={`cc-bow-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#46A872" />
          <stop offset="100%" stopColor="#1E5F3B" />
        </linearGradient>
      </defs>

      {/* Candy cane body */}
      <g clipPath={`url(#cc-clip-${uid})`}>
        <rect x="4" y="4" width="32" height="50" fill={`url(#cc-base-${uid})`} />
        {/* Crisp diagonal peppermint stripes */}
        <g fill={`url(#cc-red-${uid})`}>
          <path d="M2 14 L20 2 L24 6 L4 19 Z" />
          <path d="M4 24 L30 7 L34 12 L8 29 Z" />
          <path d="M16 27 L34 15 L36 20 L18 32 Z" />
          <path d="M16 37 L34 25 L36 30 L18 42 Z" />
          <path d="M16 47 L34 35 L36 40 L18 52 Z" />
        </g>
        {/* Curved glossy glass highlight along left edge */}
        <path
          d="M9.5 19 C 9.5 10.5, 24.5 10, 24.5 19 L 24.5 47"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          opacity="0.72"
        />
      </g>

      {/* Subtle clean contour */}
      <path
        d="M29 48 C 29 51.5, 21 51.5, 21 48 L 21 19 C 21 12.5, 13.5 12.5, 13.5 19 C 13.5 22.5, 6 22.5, 6 19 C 6 6.5, 29 5.5, 29 19 Z"
        stroke="#B53345"
        strokeWidth="1.05"
        strokeLinejoin="round"
      />

      {/* Festive evergreen & gold ribbon bow */}
      <g transform="translate(24 27) rotate(10)">
        <path
          d="M0 0 C -6 -5, -13 -3, -10 2 C -8 5, -3 3, 0 1 Z"
          fill={`url(#cc-bow-${uid})`}
          stroke="#16472B"
          strokeWidth="0.9"
        />
        <path
          d="M0 0 C 6 -5, 13 -3, 10 2 C 8 5, 3 3, 0 1 Z"
          fill={`url(#cc-bow-${uid})`}
          stroke="#16472B"
          strokeWidth="0.9"
        />
        <path d="M-1 2 L-5 10 M1 2 L5 10" stroke="#2D7E52" strokeWidth="2.1" strokeLinecap="round" />
        <circle cx="0" cy="0.6" r="2.6" fill="#F6C860" stroke="#A6741D" strokeWidth="0.85" />
        <circle cx="-0.7" cy="-0.2" r="0.8" fill="#FFFFFF" opacity="0.9" />
      </g>

      <SparkleGlint cx={36} cy={12} r={3.8} color="#FFE49E" delay="0.2s" />
    </svg>
  );
}

/** 2. Cozy Knitted Christmas Stocking with plush white fur cuff & soft 3D shading. */
export function ChristmasStockingIcon({ className = "" }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 54 62"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-visible drop-shadow-[0_3px_6px_rgba(150,35,55,0.22)] ${className}`}
    >
      <defs>
        <linearGradient id={`stk-red-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F04E5F" />
          <stop offset="55%" stopColor="#D12A3D" />
          <stop offset="100%" stopColor="#941626" />
        </linearGradient>
        <linearGradient id={`stk-fur-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="72%" stopColor="#F3F6FF" />
          <stop offset="100%" stopColor="#D7E1FA" />
        </linearGradient>
      </defs>

      {/* Hanging gold loop */}
      <path d="M36 9 C 40 3, 45 5, 42 11" stroke="#D9A33A" strokeWidth="2" strokeLinecap="round" />

      {/* Main stocking body */}
      <path
        d="M21 15 L 40 15 L 40 38 C 40 48, 32 55, 20 55 C 11 55, 6 49.5, 7 43 C 8 37, 14 34.5, 21 34.5 Z"
        fill={`url(#stk-red-${uid})`}
        stroke="#821422"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      {/* Stitched cream toe & heel patches */}
      <path
        d="M15.5 54.3 C 9.5 53, 6.2 48, 7.2 42.8 C 8.2 38, 12.2 35.5, 16 35.2 C 15.2 42.5, 15.8 49, 15.5 54.3 Z"
        fill="#FFF5F6"
        opacity="0.9"
      />
      <path
        d="M39.5 34.5 C 34.5 35.5, 32.5 40.5, 35.5 45.8 C 38.2 43.2, 39.8 39.2, 39.5 34.5 Z"
        fill="#FFF5F6"
        opacity="0.82"
      />

      {/* Festive gold zig-zag knit stripe */}
      <path
        d="M22.5 25 L 26 28.5 L 29.5 25 L 33 28.5 L 36.5 25 L 39 27.5"
        stroke="#FCE094"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.92"
      />

      {/* Subtle specular shine on leg */}
      <path d="M24.5 19 L 24.5 33" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.35" />

      {/* Plush scalloped white fur cuff */}
      <path
        d="M18 11 C 18 8.5, 21.5 7.5, 25 8.5 C 28 7, 33 7, 36 8.5 C 39.5 7.5, 43 8.5, 43 11.5 L 43 17.5 C 43 20, 39.5 21, 36.5 19.5 C 33.5 21.2, 27.5 21.2, 24.5 19.5 C 21.5 21, 18 20, 18 17.5 Z"
        fill={`url(#stk-fur-${uid})`}
        stroke="#9BAEE0"
        strokeWidth="1.05"
        strokeLinejoin="round"
      />
      <ellipse cx="26" cy="11.5" rx="4.5" ry="1.3" fill="#FFFFFF" opacity="0.9" />

      <SparkleGlint cx={12} cy={22} r={3.8} color="#FFE49E" delay="0.45s" />
    </svg>
  );
}

/** 3. Glossy 3D Snowman with icy-blue rim shadow, festive red scarf, tilted Santa hat & snow-puff tap. */
export function MinimalistSnowman({
  className = "",
  interactive = false,
}: {
  className?: string;
  interactive?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const [wiggle, setWiggle] = useState(0);

  const svg = (
    <svg viewBox="0 0 68 76" fill="none" aria-hidden="true" className="h-full w-full overflow-visible">
      <defs>
        <radialGradient id={`snm-body-${uid}`} cx="36%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="68%" stopColor="#F2F6FF" />
          <stop offset="100%" stopColor="#CFDDF8" />
        </radialGradient>
        <linearGradient id={`snm-red-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E64B5B" />
          <stop offset="100%" stopColor="#A62131" />
        </linearGradient>
      </defs>
      <ellipse cx="34" cy="70" rx="19" ry="3.8" fill="rgba(95, 115, 175, 0.24)" />
      <path d="M18 47 L6 39 M10 42 L8 35" stroke="#7c5b46" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M50 47 L62 39 M58 42 L60 35" stroke="#7c5b46" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="34" cy="53" r="16.5" fill={`url(#snm-body-${uid})`} stroke="#8ea2dc" strokeWidth="1.2" />
      <ellipse cx="27" cy="46" rx="4.5" ry="2.6" transform="rotate(-24 27 46)" fill="#FFFFFF" opacity="0.88" />
      <circle cx="34" cy="30" r="11.5" fill={`url(#snm-body-${uid})`} stroke="#8ea2dc" strokeWidth="1.2" />
      <path
        d="M23 22 C 25 10, 36 5, 48 11 C 45 14, 44 17, 43 22 Z"
        fill={`url(#snm-red-${uid})`}
        stroke="#8f1b29"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <rect x="21" y="19.5" width="24" height="5.5" rx="2.75" fill="#FFFFFF" stroke="#9db0e2" strokeWidth="1" />
      <circle cx="49" cy="11.5" r="3.4" fill="#FFFFFF" stroke="#9db0e2" strokeWidth="1" />
      <path
        d="M23.5 38.5 C 29 41.5, 39 41.5, 44.5 38.5 C 45.8 40.8, 44.2 43.2, 41.8 43.6 C 36.2 44.6, 30.8 44.6, 25.5 43.2 C 23 42.5, 22.5 40.2, 23.5 38.5 Z"
        fill={`url(#snm-red-${uid})`}
        stroke="#8f1b29"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M38.5 42.5 L42 54.5 L36.5 53.5 L34.5 43.2 Z"
        fill={`url(#snm-red-${uid})`}
        stroke="#8f1b29"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path d="M36 49.5 L40.5 50.2" stroke="#F8D57E" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M37 54 L36.5 56.5 M39.5 54.2 L39.5 56.8 M41.5 54.5 L42 56.8" stroke="#c83848" strokeWidth="1.1" strokeLinecap="round" />
      <circle cx="29.8" cy="28.5" r="1.8" fill="#1f2a5c" />
      <circle cx="29.2" cy="27.9" r="0.65" fill="#FFFFFF" />
      <circle cx="38.2" cy="28.5" r="1.8" fill="#1f2a5c" />
      <circle cx="37.6" cy="27.9" r="0.65" fill="#FFFFFF" />
      <ellipse cx="26.5" cy="31.5" rx="2.3" ry="1.6" fill="#f6a8c0" opacity="0.82" />
      <ellipse cx="41.5" cy="31.5" rx="2.3" ry="1.6" fill="#f6a8c0" opacity="0.82" />
      <path d="M33.8 29.8 L41 31.3 L33.8 32.8 Z" fill="#F08A3C" stroke="#B85C1C" strokeWidth="0.9" strokeLinejoin="round" />
      <circle cx="34" cy="49.5" r="1.65" fill="#2E7D52" />
      <circle cx="33.4" cy="49" r="0.55" fill="#FFFFFF" />
      <circle cx="34" cy="56.5" r="1.65" fill="#D93848" />
      <circle cx="33.4" cy="56" r="0.55" fill="#FFFFFF" />
      <SparkleGlint cx={14} cy={18} r={4.2} color="#FFF3C4" />
    </svg>
  );

  if (!interactive) {
    return <span className={`inline-block select-none ${className}`}>{svg}</span>;
  }

  return (
    <motion.button
      type="button"
      onClick={() => setWiggle((w) => w + 1)}
      animate={wiggle > 0 ? { rotate: [0, -10, 9, -4, 0], y: [0, -5, 0] } : undefined}
      transition={{ duration: 0.55, ease: "easeOut" }}
      aria-label="Snowman motif"
      className={`inline-block cursor-pointer select-none focus:outline-none ${className}`}
    >
      {svg}
    </motion.button>
  );
}

/** 4. Glossy Golden-Brown Gingerbread Cookie with dimensional royal icing & candy buttons. */
export function GingerbreadCookie({
  className = "",
  interactive = false,
}: {
  className?: string;
  interactive?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const [wiggle, setWiggle] = useState(0);

  const svg = (
    <svg viewBox="0 0 64 72" fill="none" aria-hidden="true" className="h-full w-full overflow-visible">
      <defs>
        <radialGradient id={`ginger-${uid}`} cx="38%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#E2A463" />
          <stop offset="65%" stopColor="#C88242" />
          <stop offset="100%" stopColor="#9B5B25" />
        </radialGradient>
      </defs>
      <ellipse cx="32" cy="67" rx="16" ry="3" fill="rgba(110, 82, 58, 0.22)" />
      <path
        d="M32 9 C 25 9, 20 14, 20 20.5 C 20 24.5, 22 27.8, 24.5 29.6 C 18 30.5, 10.5 32.5, 10 37 C 9.4 41, 15 42.8, 21.5 42 L 22 48 C 18.5 53.5, 15.8 60.5, 19.8 64 C 23.2 66.8, 28.2 61.5, 31 55.2 L 33 55.2 C 35.8 61.5, 40.8 66.8, 44.2 64 C 48.2 60.5, 45.5 53.5, 42 48 L 42.5 42 C 49 42.8, 54.6 41, 54 37 C 53.5 32.5, 46 30.5, 39.5 29.6 C 42 27.8, 44 24.5, 44 20.5 C 44 14, 39 9, 32 9 Z"
        fill={`url(#ginger-${uid})`}
        stroke="#864A1C"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M14.5 35.5 C 16 37.5, 15.2 39.5, 16.5 41" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M49.5 35.5 C 48 37.5, 48.8 39.5, 47.5 41" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M19 58.5 C 21.5 59.8, 24 58.5, 26.2 59.8" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M37.8 59.8 C 40 58.5, 42.5 59.8, 45 58.5" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
      <circle cx="28" cy="19.5" r="1.7" fill="#FFFFFF" />
      <circle cx="28" cy="19.5" r="0.85" fill="#2b1e16" />
      <circle cx="36" cy="19.5" r="1.7" fill="#FFFFFF" />
      <circle cx="36" cy="19.5" r="0.85" fill="#2b1e16" />
      <ellipse cx="24.5" cy="23" rx="2.2" ry="1.4" fill="#f58fa8" opacity="0.7" />
      <ellipse cx="39.5" cy="23" rx="2.2" ry="1.4" fill="#f58fa8" opacity="0.7" />
      <path d="M28.5 24.2 C 30.5 26.2, 33.5 26.2, 35.5 24.2" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="32" cy="37" r="3" fill="#D93848" stroke="#FFFFFF" strokeWidth="1" />
      <circle cx="31" cy="36" r="0.9" fill="#FFFFFF" opacity="0.9" />
      <circle cx="32" cy="45.5" r="3" fill="#2E7D52" stroke="#FFFFFF" strokeWidth="1" />
      <circle cx="31" cy="44.5" r="0.9" fill="#FFFFFF" opacity="0.9" />
      <SparkleGlint cx={52} cy={16} r={3.8} color="#FFE49E" delay="0.6s" />
    </svg>
  );

  if (!interactive) {
    return <span className={`inline-block select-none ${className}`}>{svg}</span>;
  }

  return (
    <motion.button
      type="button"
      onClick={() => setWiggle((w) => w + 1)}
      animate={wiggle > 0 ? { rotate: [0, 12, -10, 5, 0], scale: [1, 1.1, 1] } : undefined}
      transition={{ duration: 0.5, ease: "easeOut" }}
      aria-label="Gingerbread cookie motif"
      className={`inline-block cursor-pointer select-none focus:outline-none ${className}`}
    >
      {svg}
    </motion.button>
  );
}

/** 5. Glossy 3D Christmas Bauble Ornament (ruby red, metallic gold, or evergreen pine). */
export function ChristmasBauble({
  color = "red",
  className = "",
}: {
  color?: "red" | "gold" | "pine";
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const palettes = {
    red: { hi: "#F76E7C", mid: "#D93848", lo: "#8F1827", rim: "#7A1220" },
    gold: { hi: "#FFF0B8", mid: "#F2C35B", lo: "#B87E1E", rim: "#966314" },
    pine: { hi: "#5CB882", mid: "#2E7D52", lo: "#184A2F", rim: "#123A24" },
  }[color];

  return (
    <svg
      viewBox="0 0 36 46"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-visible drop-shadow-[0_4px_7px_rgba(60,70,120,0.24)] ${className}`}
    >
      <defs>
        <radialGradient id={`bauble-${uid}`} cx="34%" cy="28%" r="68%">
          <stop offset="0%" stopColor={palettes.hi} />
          <stop offset="52%" stopColor={palettes.mid} />
          <stop offset="100%" stopColor={palettes.lo} />
        </radialGradient>
        <linearGradient id={`cap-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FBE39C" />
          <stop offset="50%" stopColor="#D4A03E" />
          <stop offset="100%" stopColor="#F6D37B" />
        </linearGradient>
      </defs>
      <path d="M18 1 C 15.5 1, 15.5 5.5, 18 6.5 C 20.5 5.5, 20.5 1, 18 1 Z" stroke="#C99635" strokeWidth="1.25" />
      <rect x="13.5" y="6" width="9" height="4.5" rx="1.6" fill={`url(#cap-${uid})`} stroke="#9E6E1E" strokeWidth="0.85" />
      <circle cx="18" cy="26" r="15" fill={`url(#bauble-${uid})`} stroke={palettes.rim} strokeWidth="0.9" />
      <path d="M18 20.5 L19.2 23.8 L22.5 25 L19.2 26.2 L18 29.5 L16.8 26.2 L13.5 25 L16.8 23.8 Z" fill="#FFF3C8" opacity="0.85" />
      <path
        d="M9.5 21 C 10.5 15.5, 14 13.5, 17 13.5"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.78"
      />
      <circle cx="9.2" cy="25.5" r="1.2" fill="#FFFFFF" opacity="0.72" />
    </svg>
  );
}

/** 6. Shiny Metallic-Gold Twin Jingle Bells with Festive Red Ribbon Bow. */
export function GoldenJingleBells({ className = "" }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 68 58"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-visible drop-shadow-[0_4px_8px_rgba(160,115,35,0.28)] ${className}`}
    >
      <defs>
        <linearGradient id={`bell-gold-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF0B8" />
          <stop offset="45%" stopColor="#F3C45B" />
          <stop offset="100%" stopColor="#B87E1E" />
        </linearGradient>
        <linearGradient id={`bell-bow-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#EC4E5E" />
          <stop offset="100%" stopColor="#A62030" />
        </linearGradient>
      </defs>

      <g transform="rotate(-18 24 32)">
        <path
          d="M24 14 C 15 14, 12 24, 10 35 C 9 38, 12 40, 24 40 C 36 40, 39 38, 38 35 C 36 24, 33 14, 24 14 Z"
          fill={`url(#bell-gold-${uid})`}
          stroke="#966314"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <ellipse cx="24" cy="40" rx="13" ry="2.6" fill="#C48924" stroke="#966314" strokeWidth="1" />
        <circle cx="24" cy="42.5" r="3.2" fill="#FBE193" stroke="#966314" strokeWidth="1" />
        <path d="M18 19 C 16 24, 15.5 29, 15.2 33" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" opacity="0.82" />
      </g>

      <g transform="rotate(18 44 32)">
        <path
          d="M44 14 C 35 14, 32 24, 30 35 C 29 38, 32 40, 44 40 C 56 40, 59 38, 58 35 C 56 24, 53 14, 44 14 Z"
          fill={`url(#bell-gold-${uid})`}
          stroke="#966314"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <ellipse cx="44" cy="40" rx="13" ry="2.6" fill="#C48924" stroke="#966314" strokeWidth="1" />
        <circle cx="44" cy="42.5" r="3.2" fill="#FBE193" stroke="#966314" strokeWidth="1" />
        <path d="M38 19 C 36 24, 35.5 29, 35.2 33" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" opacity="0.82" />
      </g>

      <path
        d="M34 15 C 27 7, 17 8, 19 15 C 20.5 20, 29 19, 34 16 Z"
        fill={`url(#bell-bow-${uid})`}
        stroke="#821422"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M34 15 C 41 7, 51 8, 49 15 C 47.5 20, 39 19, 34 16 Z"
        fill={`url(#bell-bow-${uid})`}
        stroke="#821422"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <circle cx="34" cy="15.5" r="3.2" fill="#E64656" stroke="#821422" strokeWidth="1" />
      <circle cx="33" cy="14.5" r="0.9" fill="#FFFFFF" opacity="0.85" />

      <SparkleGlint cx={10} cy={14} r={4.2} color="#FFF3C4" />
      <SparkleGlint cx={59} cy={12} r={3.6} color="#FFE49E" delay="0.9s" />
    </svg>
  );
}

/** 7. Crisp 6-point crystalline snowflake icon for header toggle & calendar accents. */
export function EditorialSnowflake({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <g stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2.5 V25.5" />
        <path d="M4.2 8.2 L23.8 19.8" />
        <path d="M23.8 8.2 L4.2 19.8" />
        <path d="M11.4 6 L14 8.6 L16.6 6" />
        <path d="M11.4 22 L14 19.4 L16.6 22" />
        <path d="M6.2 12.2 L9.4 11.4 L8.6 8.2" />
        <path d="M21.8 15.8 L18.6 16.6 L19.4 19.8" />
        <path d="M19.4 8.2 L18.6 11.4 L21.8 12.2" />
        <path d="M8.6 19.8 L9.4 16.6 L6.2 15.8" />
      </g>
      <circle cx="14" cy="14" r="1.9" fill="currentColor" opacity="0.55" />
    </svg>
  );
}

/** 8. Upgraded Velvet Santa Hat with fluffy textured fur trim, soft shading & sparkling pom-pom. */
export function EditorialSantaHat({ className = "" }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 56 46"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-visible drop-shadow-[0_4px_7px_rgba(140,35,55,0.26)] ${className}`}
    >
      <defs>
        <linearGradient id={`shat-velvet-${uid}`} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#F55B6B" />
          <stop offset="48%" stopColor="#D62B3E" />
          <stop offset="100%" stopColor="#8E1424" />
        </linearGradient>
        <linearGradient id={`shat-fur-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="68%" stopColor="#F2F6FF" />
          <stop offset="100%" stopColor="#D5E0F9" />
        </linearGradient>
        <radialGradient id={`shat-pom-${uid}`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#F2F6FF" />
          <stop offset="100%" stopColor="#CBD9F6" />
        </radialGradient>
      </defs>

      {/* Velvet crown with graceful droop */}
      <path
        d="M9 31 C 12 13, 25 4, 42 10.5 C 46 12, 47.5 16, 44.5 18.5 C 40 16.5, 37.5 21, 37.5 30.5 Z"
        fill={`url(#shat-velvet-${uid})`}
        stroke="#7A1220"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Velvet specular fold highlight */}
      <path
        d="M17.5 19 C 22 12.5, 29 9.5, 36.5 11"
        stroke="#FFABB4"
        strokeWidth="2.1"
        strokeLinecap="round"
        opacity="0.58"
      />
      <path
        d="M15 24.5 C 18 20.5, 23 18.5, 29 19"
        stroke="#9A1728"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.35"
      />

      {/* Fluffy scalloped fur trim cuff */}
      <path
        d="M5 32.5 C 4.5 28.5, 8 26.5, 11.5 27.8 C 14.5 25.5, 19.5 25.5, 22.5 27.6 C 25.5 25.5, 30.5 25.5, 33.5 27.6 C 37 26.2, 41 28, 40.8 32.5 C 41 36.2, 37.5 38.2, 33.8 37 C 30.5 38.8, 25.5 38.8, 22.5 37 C 19.2 38.8, 14.2 38.8, 11 37 C 7.5 38.2, 4.8 36.2, 5 32.5 Z"
        fill={`url(#shat-fur-${uid})`}
        stroke="#98ACE0"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      {/* Soft fur crest highlight */}
      <ellipse cx="18" cy="29.2" rx="6" ry="1.5" fill="#FFFFFF" opacity="0.92" />
      <ellipse cx="31.5" cy="29.4" rx="5" ry="1.4" fill="#FFFFFF" opacity="0.88" />

      {/* Plump fluffy pom-pom */}
      <circle cx="46.5" cy="14.5" r="5.4" fill={`url(#shat-pom-${uid})`} stroke="#98ACE0" strokeWidth="1.1" />
      <circle cx="44.8" cy="12.6" r="1.7" fill="#FFFFFF" opacity="0.95" />

      {/* Subtle sparkle glint on pom-pom */}
      <SparkleGlint cx={50.5} cy={6.5} r={3.8} color="#FFE49E" delay="0.35s" />
    </svg>
  );
}

/** 9. Festive pine, gold & cranberry holiday washi tape for Chapter 6 Polaroid frames. */
export function HolidayWashiTape({ className = "" }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 60 18"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <pattern
          id={`hol-tape-${uid}`}
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(28)"
        >
          <rect width="10" height="10" fill="#2E7D52" opacity="0.72" />
          <rect width="3" height="10" fill="#FFFFFF" opacity="0.75" />
          <rect x="6" width="1.6" height="10" fill="#D93848" opacity="0.75" />
          <rect x="8.2" width="1" height="10" fill="#F8D57E" opacity="0.85" />
        </pattern>
      </defs>
      <path
        d="M2 1 L58 0 L59 5 L57 9 L59 14 L57 18 L1 17 L0 12 L2 8 L0 4 Z"
        fill={`url(#hol-tape-${uid})`}
        opacity="0.92"
      />
    </svg>
  );
}

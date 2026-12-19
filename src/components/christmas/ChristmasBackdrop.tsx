import { useId } from "react";

export type BackdropVariant = "tree" | "snowman" | "gingerbread" | "stocking" | "bells";

/**
 * Large, softly faded atmospheric Christmas illustrations anchored in the
 * background (z-0, pointer-events-none, low opacity with soft edge fade)
 * so every page has its own cozy holiday identity while foreground cards
 * and typography stay 100% crisp and readable.
 */
export function ChristmasBackdrop({
  variant,
  active,
}: {
  variant: BackdropVariant;
  active: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 select-none overflow-hidden"
    >
      {variant === "tree" && (
        <svg
          viewBox="0 0 380 500"
          fill="none"
          className="absolute -right-14 bottom-12 h-[420px] w-[320px] opacity-[0.13] [mask-image:radial-gradient(ellipse_78%_80%_at_55%_55%,#000_55%,transparent_100%)] sm:-right-8 sm:bottom-10 sm:h-[520px] sm:w-[395px] lg:right-[2%] lg:h-[580px] lg:w-[440px]"
        >
          <defs>
            <linearGradient id={`bg-tree-a-${uid}`} x1="0.2" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stopColor="#3B8C60" />
              <stop offset="100%" stopColor="#1B4D32" />
            </linearGradient>
            <linearGradient id={`bg-tree-b-${uid}`} x1="0.2" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stopColor="#2F7A52" />
              <stop offset="100%" stopColor="#153E28" />
            </linearGradient>
            <radialGradient id={`bg-star-${uid}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFF5C4" />
              <stop offset="65%" stopColor="#F2C04E" />
              <stop offset="100%" stopColor="#C48B22" />
            </radialGradient>
          </defs>

          {/* Soft snow hill base */}
          <ellipse cx="190" cy="466" rx="145" ry="26" fill="#FFFFFF" opacity="0.65" />

          {/* Tree trunk */}
          <rect x="168" y="405" width="44" height="62" rx="8" fill="#6E4B32" />
          <path d="M178 412 V460 M198 412 V460" stroke="#4D3320" strokeWidth="2.5" opacity="0.5" />

          {/* Tier 5 (bottom-most wide evergreen boughs) */}
          <path
            d="M190 278 C 140 315, 72 355, 34 398 C 56 414, 88 402, 108 416 C 132 430, 162 414, 190 422 C 218 414, 248 430, 272 416 C 292 402, 324 414, 346 398 C 308 355, 240 315, 190 278 Z"
            fill={`url(#bg-tree-b-${uid})`}
          />

          {/* Tier 4 */}
          <path
            d="M190 212 C 144 248, 86 285, 56 326 C 78 340, 108 329, 128 342 C 150 354, 170 340, 190 348 C 210 340, 230 354, 252 342 C 272 329, 302 340, 324 326 C 294 285, 236 248, 190 212 Z"
            fill={`url(#bg-tree-a-${uid})`}
          />

          {/* Tier 3 */}
          <path
            d="M190 150 C 150 184, 102 218, 78 256 C 98 268, 124 259, 142 270 C 160 280, 174 268, 190 274 C 206 268, 220 280, 238 270 C 256 259, 282 268, 302 256 C 278 218, 230 184, 190 150 Z"
            fill={`url(#bg-tree-b-${uid})`}
          />

          {/* Tier 2 */}
          <path
            d="M190 96 C 158 128, 122 158, 104 190 C 122 200, 142 192, 158 202 C 172 210, 180 200, 190 206 C 200 200, 208 210, 222 202 C 238 192, 258 200, 276 190 C 258 158, 222 128, 190 96 Z"
            fill={`url(#bg-tree-a-${uid})`}
          />

          {/* Tier 1 (top crown) */}
          <path
            d="M190 50 C 168 78, 144 106, 132 132 C 148 140, 168 134, 190 142 C 212 134, 232 140, 248 132 C 236 106, 212 78, 190 50 Z"
            fill={`url(#bg-tree-b-${uid})`}
          />

          {/* Delicate draped gold garland swoops */}
          <path
            d="M144 128 Q 190 154 236 128 M116 188 Q 190 222 264 188 M92 254 Q 190 294 288 254 M68 326 Q 190 370 312 326"
            stroke="#FCE29C"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeDasharray="2 7"
            opacity="0.72"
          />

          {/* Faint warm-gold fairy light specks & soft baubles */}
          {[
            [168, 118, "#FFE6A3", 5],
            [212, 126, "#E65262", 6],
            [146, 178, "#E65262", 6.5],
            [196, 192, "#FFE6A3", 5.5],
            [238, 180, "#F5C65D", 6],
            [122, 242, "#FFE6A3", 5.5],
            [176, 258, "#E65262", 7],
            [228, 248, "#FFE6A3", 5.5],
            [268, 244, "#F5C65D", 6.5],
            [98, 316, "#E65262", 7],
            [154, 332, "#FFE6A3", 6],
            [216, 326, "#F5C65D", 7],
            [274, 318, "#E65262", 6.5],
            [82, 388, "#FFE6A3", 6],
            [142, 398, "#F5C65D", 7.5],
            [204, 392, "#E65262", 7.5],
            [268, 396, "#FFE6A3", 6],
            [312, 386, "#E65262", 6.5],
          ].map(([cx, cy, fill, r], i) => (
            <circle key={i} cx={cx as number} cy={cy as number} r={r as number} fill={fill as string} opacity="0.85" />
          ))}

          {/* Glowing 5-point star topper */}
          <circle cx="190" cy="40" r="26" fill="#FFF3C2" opacity="0.55" />
          <path
            d="M190 14 L196.5 31 L215 32 L200.5 43 L205.5 60 L190 50 L174.5 60 L179.5 43 L165 32 L183.5 31 Z"
            fill={`url(#bg-star-${uid})`}
          />
        </svg>
      )}

      {variant === "snowman" && (
        <svg
          viewBox="0 0 340 420"
          fill="none"
          className="absolute -left-14 bottom-16 h-[360px] w-[290px] opacity-[0.13] [mask-image:radial-gradient(ellipse_78%_80%_at_50%_52%,#000_55%,transparent_100%)] sm:-left-6 sm:h-[440px] sm:w-[355px] lg:left-[2%]"
        >
          <defs>
            <radialGradient id={`bg-snm-${uid}`} cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="68%" stopColor="#EBF2FF" />
              <stop offset="100%" stopColor="#B8CBF2" />
            </radialGradient>
            <linearGradient id={`bg-snm-red-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E64B5B" />
              <stop offset="100%" stopColor="#9B1C2C" />
            </linearGradient>
          </defs>

          <ellipse cx="170" cy="390" rx="125" ry="22" fill="#8EA2DC" opacity="0.35" />
          {/* Twig arms */}
          <path d="M98 258 L36 212 M58 228 L46 190" stroke="#6E4E39" strokeWidth="8" strokeLinecap="round" />
          <path d="M242 258 L304 212 M282 228 L294 190" stroke="#6E4E39" strokeWidth="8" strokeLinecap="round" />
          {/* Lower snowball */}
          <circle cx="170" cy="305" r="88" fill={`url(#bg-snm-${uid})`} stroke="#7E94D4" strokeWidth="3.5" />
          {/* Middle snowball */}
          <circle cx="170" cy="205" r="64" fill={`url(#bg-snm-${uid})`} stroke="#7E94D4" strokeWidth="3.5" />
          {/* Head snowball */}
          <circle cx="170" cy="118" r="46" fill={`url(#bg-snm-${uid})`} stroke="#7E94D4" strokeWidth="3.5" />
          {/* Tilted Santa hat */}
          <path d="M126 86 C 136 38, 184 18, 232 42 C 218 54, 214 68, 210 86 Z" fill={`url(#bg-snm-red-${uid})`} />
          <rect x="118" y="76" width="98" height="22" rx="11" fill="#FFFFFF" stroke="#8FA4DC" strokeWidth="2.5" />
          <circle cx="238" cy="44" r="14" fill="#FFFFFF" stroke="#8FA4DC" strokeWidth="2.5" />
          {/* Festive red scarf */}
          <path d="M126 152 C 152 166, 188 166, 214 152 C 220 162, 214 174, 202 176 C 180 180, 160 180, 138 174 C 124 170, 122 160, 126 152 Z" fill={`url(#bg-snm-red-${uid})`} />
          <path d="M190 168 L206 232 L180 226 L172 172 Z" fill={`url(#bg-snm-red-${uid})`} />
          {/* Eyes, carrot nose, buttons */}
          <circle cx="152" cy="112" r="6.5" fill="#1F2A5C" />
          <circle cx="188" cy="112" r="6.5" fill="#1F2A5C" />
          <path d="M170 118 L208 126 L170 134 Z" fill="#F08A3C" />
          <circle cx="170" cy="202" r="7" fill="#2E7D52" />
          <circle cx="170" cy="232" r="7" fill="#D93848" />
          <circle cx="170" cy="285" r="7" fill="#2E7D52" />
        </svg>
      )}

      {variant === "gingerbread" && (
        <svg
          viewBox="0 0 340 400"
          fill="none"
          className="absolute -right-12 bottom-16 h-[360px] w-[300px] opacity-[0.12] [mask-image:radial-gradient(ellipse_78%_80%_at_50%_52%,#000_55%,transparent_100%)] sm:-right-4 sm:h-[440px] sm:w-[370px] lg:right-[3%]"
        >
          <defs>
            <radialGradient id={`bg-gb-${uid}`} cx="38%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#E4A765" />
              <stop offset="65%" stopColor="#C47D3E" />
              <stop offset="100%" stopColor="#8F511F" />
            </radialGradient>
          </defs>
          <path
            d="M170 36 C 132 36, 104 64, 104 102 C 104 124, 114 142, 128 152 C 92 158, 52 168, 48 194 C 45 216, 76 226, 112 222 L 114 258 C 94 290, 78 330, 102 350 C 122 366, 148 334, 164 298 L 176 298 C 192 334, 218 366, 238 350 C 262 330, 246 290, 226 258 L 228 222 C 264 226, 295 216, 292 194 C 288 168, 248 158, 212 152 C 226 142, 236 124, 236 102 C 236 64, 208 36, 170 36 Z"
            fill={`url(#bg-gb-${uid})`}
            stroke="#7A4216"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          {/* Royal icing scallops */}
          <path d="M72 184 C 82 196, 76 208, 84 218" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" />
          <path d="M268 184 C 258 196, 264 208, 256 218" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" />
          <path d="M98 318 C 114 326, 126 318, 140 326" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" />
          <path d="M200 326 C 214 318, 226 326, 242 318" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" />
          {/* Face & candy buttons */}
          <circle cx="148" cy="96" r="8" fill="#FFFFFF" />
          <circle cx="192" cy="96" r="8" fill="#FFFFFF" />
          <path d="M148 122 C 160 136, 180 136, 192 122" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
          {/* Bow tie */}
          <path d="M170 162 L144 150 L144 174 Z M170 162 L196 150 L196 174 Z" fill="#D93848" />
          <circle cx="170" cy="162" r="7" fill="#F6C860" />
          <circle cx="170" cy="206" r="13" fill="#2E7D52" stroke="#FFFFFF" strokeWidth="4" />
          <circle cx="170" cy="248" r="13" fill="#D93848" stroke="#FFFFFF" strokeWidth="4" />
        </svg>
      )}

      {variant === "stocking" && (
        <svg
          viewBox="0 0 340 400"
          fill="none"
          className="absolute -right-10 bottom-16 h-[350px] w-[300px] opacity-[0.12] [mask-image:radial-gradient(ellipse_78%_80%_at_50%_52%,#000_55%,transparent_100%)] sm:-right-2 sm:h-[430px] sm:w-[365px] lg:right-[3%]"
        >
          <defs>
            <linearGradient id={`bg-stk-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#EA4C5D" />
              <stop offset="100%" stopColor="#941828" />
            </linearGradient>
          </defs>
          <g transform="rotate(-8 170 200)">
            <path
              d="M126 90 L 236 90 L 236 226 C 236 286, 190 326, 120 326 C 68 326, 38 292, 44 254 C 50 218, 86 204, 126 204 Z"
              fill={`url(#bg-stk-${uid})`}
              stroke="#7A1422"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <path d="M134 152 L 154 172 L 174 152 L 194 172 L 214 152 L 230 168" stroke="#FCE094" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            <path
              d="M108 66 C 108 50, 128 44, 148 50 C 166 40, 196 40, 214 50 C 234 44, 254 50, 254 68 L 254 106 C 254 122, 234 128, 216 118 C 198 130, 164 130, 146 118 C 128 128, 108 122, 108 106 Z"
              fill="#FFFFFF"
              stroke="#8FA4DC"
              strokeWidth="4"
            />
          </g>
        </svg>
      )}

      {variant === "bells" && (
        <svg
          viewBox="0 0 380 340"
          fill="none"
          className="absolute -right-12 bottom-16 h-[320px] w-[350px] opacity-[0.12] [mask-image:radial-gradient(ellipse_78%_80%_at_50%_52%,#000_55%,transparent_100%)] sm:-right-4 sm:h-[390px] sm:w-[420px] lg:right-[3%]"
        >
          <defs>
            <linearGradient id={`bg-bell-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF0B8" />
              <stop offset="48%" stopColor="#EBB84E" />
              <stop offset="100%" stopColor="#A66E18" />
            </linearGradient>
          </defs>
          <g transform="rotate(-18 132 195)">
            <path d="M132 82 C 80 82, 64 140, 52 204 C 46 222, 64 234, 132 234 C 200 234, 218 222, 212 204 C 200 140, 184 82, 132 82 Z" fill={`url(#bg-bell-${uid})`} stroke="#8C5A12" strokeWidth="4" />
            <circle cx="132" cy="248" r="18" fill="#FBE193" stroke="#8C5A12" strokeWidth="3.5" />
          </g>
          <g transform="rotate(18 248 195)">
            <path d="M248 82 C 196 82, 180 140, 168 204 C 162 222, 180 234, 248 234 C 316 234, 334 222, 328 204 C 316 140, 300 82, 248 82 Z" fill={`url(#bg-bell-${uid})`} stroke="#8C5A12" strokeWidth="4" />
            <circle cx="248" cy="248" r="18" fill="#FBE193" stroke="#8C5A12" strokeWidth="3.5" />
          </g>
          <path d="M190 92 C 150 44, 92 50, 104 92 C 114 120, 162 114, 190 98 Z" fill="#D93848" />
          <path d="M190 92 C 230 44, 288 50, 276 92 C 266 120, 218 114, 190 98 Z" fill="#D93848" />
          <circle cx="190" cy="95" r="18" fill="#EC4E5E" />
        </svg>
      )}
    </div>
  );
}

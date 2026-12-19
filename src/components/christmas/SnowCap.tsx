import { useId } from "react";

export type SnowCapVariant =
  | "wide"
  | "compact"
  | "button"
  | "pill"
  | "corner-left"
  | "corner-right"
  | "bit";

/**
 * Plush, dimensional 3D snow-drift caps and partial snow bits that settle and
 * drip gently over cards, buttons, pills, nav items, and keypad keys.
 * Uses icy periwinkle-white shading, cool underside contour shadow,
 * soft drop-shadow, and crisp specular glint dots on the plumpest crests.
 */
export function SnowCap({
  variant = "wide",
  className = "",
}: {
  variant?: SnowCapVariant;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");

  if (variant === "bit") {
    return (
      <svg
        viewBox="0 0 64 18"
        preserveAspectRatio="none"
        aria-hidden="true"
        className={`pointer-events-none absolute -top-[4px] left-[16%] h-[10px] w-[54%] select-none drop-shadow-[0_2px_3px_rgba(110,130,185,0.22)] ${className}`}
        fill="none"
      >
        <defs>
          <linearGradient id={`snow-bit-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="66%" stopColor="#F2F6FF" />
            <stop offset="100%" stopColor="#D7E3FA" />
          </linearGradient>
        </defs>
        <path
          d="M 4 9 C 10 1.5, 26 0.5, 38 4 C 48 6.5, 56 3.5, 60 8.5 C 62 11, 58 13.5, 52 12 C 46 10.5, 42 15.5, 36 12.5 C 28 9, 18 14, 10 12 C 5 11, 2 11.5, 4 9 Z"
          fill="rgba(150, 170, 218, 0.46)"
          transform="translate(0 1.4)"
        />
        <path
          d="M 4 9 C 10 1.5, 26 0.5, 38 4 C 48 6.5, 56 3.5, 60 8.5 C 62 11, 58 13.5, 52 12 C 46 10.5, 42 15.5, 36 12.5 C 28 9, 18 14, 10 12 C 5 11, 2 11.5, 4 9 Z"
          fill={`url(#snow-bit-${uid})`}
          stroke="#FFFFFF"
          strokeWidth="0.9"
        />
        <ellipse cx="24" cy="4.6" rx="7" ry="1.5" fill="#FFFFFF" opacity="0.92" />
      </svg>
    );
  }

  if (variant === "corner-left") {
    return (
      <svg
        viewBox="0 0 180 34"
        preserveAspectRatio="none"
        aria-hidden="true"
        className={`pointer-events-none absolute -left-[2px] -top-[7px] h-[20px] w-[46%] max-w-[190px] select-none drop-shadow-[0_3px_4px_rgba(110,130,185,0.22)] ${className}`}
        fill="none"
      >
        <defs>
          <linearGradient id={`snow-cl-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="64%" stopColor="#F2F6FF" />
            <stop offset="100%" stopColor="#D7E2FA" />
          </linearGradient>
        </defs>
        <path
          d="M 6 20 C 12 6, 44 1.5, 84 4.5 C 122 7.5, 152 6, 172 13 C 177 15, 174 19, 164 18.5 C 146 17.5, 134 23, 122 19 C 106 14, 88 26.5, 76 21 C 62 14.5, 40 20.5, 24 19.5 C 15 19, 11 28, 5 25.5 C 1.5 24, 2.5 22, 6 20 Z"
          fill="rgba(150, 170, 218, 0.45)"
          transform="translate(0 1.8)"
        />
        <path
          d="M 6 20 C 12 6, 44 1.5, 84 4.5 C 122 7.5, 152 6, 172 13 C 177 15, 174 19, 164 18.5 C 146 17.5, 134 23, 122 19 C 106 14, 88 26.5, 76 21 C 62 14.5, 40 20.5, 24 19.5 C 15 19, 11 28, 5 25.5 C 1.5 24, 2.5 22, 6 20 Z"
          fill={`url(#snow-cl-${uid})`}
          stroke="#FFFFFF"
          strokeWidth="1"
        />
        <ellipse cx="52" cy="7.5" rx="16" ry="2.2" fill="#FFFFFF" opacity="0.92" />
        <circle cx="78" cy="18.5" r="1.9" fill="#FFFFFF" opacity="0.88" />
      </svg>
    );
  }

  if (variant === "corner-right") {
    return (
      <svg
        viewBox="0 0 180 34"
        preserveAspectRatio="none"
        aria-hidden="true"
        className={`pointer-events-none absolute -right-[2px] -top-[7px] h-[20px] w-[46%] max-w-[190px] select-none drop-shadow-[0_3px_4px_rgba(110,130,185,0.22)] ${className}`}
        fill="none"
      >
        <defs>
          <linearGradient id={`snow-cr-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="64%" stopColor="#F2F6FF" />
            <stop offset="100%" stopColor="#D7E2FA" />
          </linearGradient>
        </defs>
        <path
          d="M 174 20 C 168 6, 136 1.5, 96 4.5 C 58 7.5, 28 6, 8 13 C 3 15, 6 19, 16 18.5 C 34 17.5, 46 23, 58 19 C 74 14, 92 26.5, 104 21 C 118 14.5, 140 20.5, 156 19.5 C 165 19, 169 28, 175 25.5 C 178.5 24, 177.5 22, 174 20 Z"
          fill="rgba(150, 170, 218, 0.45)"
          transform="translate(0 1.8)"
        />
        <path
          d="M 174 20 C 168 6, 136 1.5, 96 4.5 C 58 7.5, 28 6, 8 13 C 3 15, 6 19, 16 18.5 C 34 17.5, 46 23, 58 19 C 74 14, 92 26.5, 104 21 C 118 14.5, 140 20.5, 156 19.5 C 165 19, 169 28, 175 25.5 C 178.5 24, 177.5 22, 174 20 Z"
          fill={`url(#snow-cr-${uid})`}
          stroke="#FFFFFF"
          strokeWidth="1"
        />
        <ellipse cx="128" cy="7.5" rx="16" ry="2.2" fill="#FFFFFF" opacity="0.92" />
        <circle cx="102" cy="18.5" r="1.9" fill="#FFFFFF" opacity="0.88" />
      </svg>
    );
  }

  if (variant === "button" || variant === "pill") {
    const heightClass = variant === "pill" ? "h-[9px] -top-[4px]" : "h-[11px] -top-[5px]";
    return (
      <svg
        viewBox="0 0 140 16"
        preserveAspectRatio="none"
        aria-hidden="true"
        className={`pointer-events-none absolute left-1.5 right-1.5 w-[calc(100%-12px)] select-none drop-shadow-[0_2px_3px_rgba(110,130,185,0.22)] ${heightClass} ${className}`}
        fill="none"
      >
        <defs>
          <linearGradient id={`snow-btn-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="68%" stopColor="#F4F7FF" />
            <stop offset="100%" stopColor="#DCE6FA" />
          </linearGradient>
        </defs>
        <path
          d="M 4 8 C 14 1, 34 0.5, 52 5 C 66 8, 80 1, 102 2 C 118 2.5, 130 4, 136 8 C 138 10.5, 134 13, 127 11.5 C 120 10, 116 14.5, 110 12 C 102 9, 90 12.5, 78 10.5 C 66 8.5, 58 14, 51 11 C 40 7.5, 24 12, 13 10.5 C 7 9.8, 2 11, 4 8 Z"
          fill="rgba(150, 170, 218, 0.45)"
          transform="translate(0 1.4)"
        />
        <path
          d="M 4 8 C 14 1, 34 0.5, 52 5 C 66 8, 80 1, 102 2 C 118 2.5, 130 4, 136 8 C 138 10.5, 134 13, 127 11.5 C 120 10, 116 14.5, 110 12 C 102 9, 90 12.5, 78 10.5 C 66 8.5, 58 14, 51 11 C 40 7.5, 24 12, 13 10.5 C 7 9.8, 2 11, 4 8 Z"
          fill={`url(#snow-btn-${uid})`}
          stroke="#FFFFFF"
          strokeWidth="0.9"
        />
        <ellipse cx="30" cy="4.2" rx="7" ry="1.4" fill="#FFFFFF" opacity="0.9" />
        <ellipse cx="98" cy="4.5" rx="6" ry="1.3" fill="#FFFFFF" opacity="0.85" />
      </svg>
    );
  }

  if (variant === "compact") {
    return (
      <svg
        viewBox="0 0 220 30"
        preserveAspectRatio="none"
        aria-hidden="true"
        className={`pointer-events-none absolute -top-[7px] -left-[2px] -right-[2px] h-[20px] w-[calc(100%+4px)] select-none drop-shadow-[0_3px_5px_rgba(110,130,185,0.22)] ${className}`}
        fill="none"
      >
        <defs>
          <linearGradient id={`snow-c-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="64%" stopColor="#F2F6FF" />
            <stop offset="100%" stopColor="#D8E3FA" />
          </linearGradient>
        </defs>
        <path
          d="M 6 16 C 14 4, 42 1, 76 7 C 98 11, 118 2, 150 3 C 178 4, 204 5, 214 15 C 218 20, 216 26, 209 24 C 203 22, 198 16, 188 17 C 176 18.5, 168 25, 158 21 C 146 16.5, 130 20, 114 17.5 C 98 15, 88 26.5, 78 21.5 C 66 15.5, 44 20.5, 28 18 C 18 16.5, 12 24, 6 22 C 2 20.5, 2.5 18, 6 16 Z"
          fill="rgba(150, 170, 218, 0.46)"
          transform="translate(0 1.8)"
        />
        <path
          d="M 6 16 C 14 4, 42 1, 76 7 C 98 11, 118 2, 150 3 C 178 4, 204 5, 214 15 C 218 20, 216 26, 209 24 C 203 22, 198 16, 188 17 C 176 18.5, 168 25, 158 21 C 146 16.5, 130 20, 114 17.5 C 98 15, 88 26.5, 78 21.5 C 66 15.5, 44 20.5, 28 18 C 18 16.5, 12 24, 6 22 C 2 20.5, 2.5 18, 6 16 Z"
          fill={`url(#snow-c-${uid})`}
          stroke="#FFFFFF"
          strokeWidth="1"
        />
        <ellipse cx="48" cy="7.5" rx="14" ry="2.2" fill="#FFFFFF" opacity="0.92" />
        <ellipse cx="148" cy="7" rx="16" ry="2.2" fill="#FFFFFF" opacity="0.9" />
        <circle cx="80" cy="18.5" r="1.8" fill="#FFFFFF" opacity="0.85" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 600 34"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none absolute -top-[8px] -left-[2px] -right-[2px] h-[22px] w-[calc(100%+4px)] select-none drop-shadow-[0_3px_5px_rgba(110,130,185,0.22)] sm:h-[24px] ${className}`}
      fill="none"
    >
      <defs>
        <linearGradient id={`snow-w-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="62%" stopColor="#F2F6FF" />
          <stop offset="100%" stopColor="#D7E2FA" />
        </linearGradient>
      </defs>
      <path
        d="M 8 18 C 18 5, 52 1.5, 102 6.5 C 146 11, 188 2, 248 3 C 304 4, 344 10, 398 4.5 C 454 -0.5, 524 2, 568 7.5 C 584 9.5, 594 14, 596 20 C 598 25.5, 591 28, 584 24.5 C 576 20.5, 564 17, 548 18.5 C 530 20, 518 29, 505 24 C 492 19, 466 21, 438 19 C 406 16.5, 390 30.5, 376 23.5 C 360 16, 318 21.5, 280 19.5 C 242 17.5, 214 22, 182 18.5 C 154 15.5, 142 29, 128 22.5 C 110 15, 76 21, 44 19 C 28 18, 18 27, 9 24.5 C 3 22.5, 3.5 20, 8 18 Z"
        fill="rgba(150, 170, 218, 0.46)"
        transform="translate(0 2)"
      />
      <path
        d="M 8 18 C 18 5, 52 1.5, 102 6.5 C 146 11, 188 2, 248 3 C 304 4, 344 10, 398 4.5 C 454 -0.5, 524 2, 568 7.5 C 584 9.5, 594 14, 596 20 C 598 25.5, 591 28, 584 24.5 C 576 20.5, 564 17, 548 18.5 C 530 20, 518 29, 505 24 C 492 19, 466 21, 438 19 C 406 16.5, 390 30.5, 376 23.5 C 360 16, 318 21.5, 280 19.5 C 242 17.5, 214 22, 182 18.5 C 154 15.5, 142 29, 128 22.5 C 110 15, 76 21, 44 19 C 28 18, 18 27, 9 24.5 C 3 22.5, 3.5 20, 8 18 Z"
        fill={`url(#snow-w-${uid})`}
        stroke="#FFFFFF"
        strokeWidth="1.1"
      />
      <ellipse cx="72" cy="8" rx="22" ry="2.4" fill="#FFFFFF" opacity="0.92" />
      <ellipse cx="246" cy="7.5" rx="28" ry="2.4" fill="#FFFFFF" opacity="0.92" />
      <ellipse cx="468" cy="7" rx="24" ry="2.4" fill="#FFFFFF" opacity="0.9" />
      <circle cx="131" cy="21" r="2" fill="#FFFFFF" opacity="0.9" />
      <circle cx="379" cy="22" r="2.2" fill="#FFFFFF" opacity="0.9" />
    </svg>
  );
}

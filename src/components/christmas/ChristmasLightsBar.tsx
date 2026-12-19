import { useId, useState } from "react";
import { ChristmasBauble } from "./ChristmasStickers";

type Bulb = {
  cx: number;
  cy: number;
  tilt: number;
  delay: string;
  duration: string;
  tint: string;
  profile: "a" | "b" | "c";
};

// Staggered, asynchronous glow cycles (2.8s–6.4s) with varied profiles so
// bulbs twinkle organically like real living fairy lights.
const BULBS: Bulb[] = [
  { cx: 78, cy: 20, tilt: 7, delay: "-1.1s", duration: "3.4s", tint: "#FFE4A3", profile: "a" },
  { cx: 196, cy: 33, tilt: 2, delay: "-3.8s", duration: "5.7s", tint: "#F6D38B", profile: "b" },
  { cx: 318, cy: 21, tilt: -6, delay: "-0.4s", duration: "2.9s", tint: "#FFE8B6", profile: "c" },
  { cx: 438, cy: 19, tilt: 6, delay: "-4.5s", duration: "6.3s", tint: "#F6D38B", profile: "a" },
  { cx: 560, cy: 35, tilt: 1, delay: "-2.2s", duration: "4.1s", tint: "#FFE4A3", profile: "c" },
  { cx: 682, cy: 25, tilt: -5, delay: "-5.1s", duration: "5.9s", tint: "#F6D38B", profile: "b" },
  { cx: 804, cy: 18, tilt: 5, delay: "-1.6s", duration: "3.1s", tint: "#FFE8B6", profile: "a" },
  { cx: 924, cy: 33, tilt: 1, delay: "-3.3s", duration: "6.1s", tint: "#FFE4A3", profile: "b" },
  { cx: 1044, cy: 24, tilt: -5, delay: "-0.8s", duration: "3.7s", tint: "#F6D38B", profile: "c" },
  { cx: 1138, cy: 14, tilt: -8, delay: "-2.7s", duration: "4.8s", tint: "#FFE8B6", profile: "a" },
];

export function ChristmasLightsBar({
  className = "",
  showBaubles = true,
}: {
  className?: string;
  showBaubles?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const [sparkedIdx, setSparkedIdx] = useState<number | null>(null);

  const triggerBulb = (idx: number) => {
    setSparkedIdx(idx);
    window.setTimeout(() => {
      setSparkedIdx((curr) => (curr === idx ? null : curr));
    }, 1000);
  };

  return (
    <div
      className={`relative w-full overflow-visible select-none ${className}`}
      aria-hidden="true"
    >
      <style>{`
        @keyframes sn-bulb-twinkle-a {
          0%, 100% { opacity: 0.36; transform: scale(0.92); }
          22% { opacity: 0.62; transform: scale(1.0); }
          36% { opacity: 1; transform: scale(1.18); }
          52% { opacity: 0.44; transform: scale(0.95); }
          78% { opacity: 0.72; transform: scale(1.04); }
        }
        @keyframes sn-bulb-twinkle-b {
          0%, 100% { opacity: 0.42; transform: scale(0.94); }
          34% { opacity: 0.34; transform: scale(0.9); }
          58% { opacity: 0.98; transform: scale(1.16); }
          72% { opacity: 0.56; transform: scale(1.0); }
          88% { opacity: 0.86; transform: scale(1.1); }
        }
        @keyframes sn-bulb-twinkle-c {
          0%, 100% { opacity: 0.48; transform: scale(0.96); }
          18% { opacity: 0.96; transform: scale(1.15); }
          35% { opacity: 0.38; transform: scale(0.92); }
          64% { opacity: 0.54; transform: scale(0.98); }
          80% { opacity: 1; transform: scale(1.2); }
        }
        @keyframes sn-bulb-core-pulse {
          0%, 100% { filter: brightness(0.94); }
          45% { filter: brightness(1.18); }
          68% { filter: brightness(0.98); }
        }
        @keyframes sn-bulb-burst {
          0% { opacity: 0.95; transform: scale(0.5); }
          100% { opacity: 0; transform: scale(1.85); }
        }
        @keyframes sn-bauble-sway {
          0%, 100% { transform: rotate(-3.5deg); }
          50% { transform: rotate(3.5deg); }
        }
        @keyframes sn-glint-twinkle {
          0%, 100% { opacity: 0.35; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.18); }
        }
        .sn-bulb-glow-a {
          transform-box: fill-box;
          transform-origin: center;
          animation: sn-bulb-twinkle-a var(--dur, 4.2s) ease-in-out var(--delay, 0s) infinite;
        }
        .sn-bulb-glow-b {
          transform-box: fill-box;
          transform-origin: center;
          animation: sn-bulb-twinkle-b var(--dur, 5.2s) ease-in-out var(--delay, 0s) infinite;
        }
        .sn-bulb-glow-c {
          transform-box: fill-box;
          transform-origin: center;
          animation: sn-bulb-twinkle-c var(--dur, 3.6s) ease-in-out var(--delay, 0s) infinite;
        }
        .sn-bulb-body {
          animation: sn-bulb-core-pulse var(--dur, 4.2s) ease-in-out var(--delay, 0s) infinite;
        }
        .sn-bulb-spark {
          transform-box: fill-box;
          transform-origin: center;
          animation: sn-bulb-burst 0.95s ease-out forwards;
        }
        .sn-bauble-hang {
          transform-origin: top center;
          animation: sn-bauble-sway 5.2s ease-in-out infinite;
        }
        .sn-glint-twinkle {
          animation: sn-glint-twinkle 2.8s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .sn-bulb-glow-a, .sn-bulb-glow-b, .sn-bulb-glow-c, .sn-bulb-body, .sn-bulb-spark, .sn-bauble-hang, .sn-glint-twinkle {
            animation: none !important;
          }
        }
      `}</style>

      <svg
        viewBox="0 0 1200 56"
        preserveAspectRatio="none"
        className="h-[36px] w-full overflow-visible sm:h-[44px]"
        fill="none"
      >
        <defs>
          <radialGradient id={`bulb-halo-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF4C8" stopOpacity="0.95" />
            <stop offset="46%" stopColor="#F6D38B" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F6D38B" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Hand-drawn feel wire with 3 gentle catenary dips */}
        <path
          d="M 0 6 Q 200 48, 395 10 Q 595 50, 795 10 Q 995 48, 1200 7"
          stroke="#565066"
          strokeWidth="1.3"
          strokeLinecap="round"
          opacity="0.5"
        />

        {BULBS.map((b, idx) => {
          const lit = sparkedIdx === idx;
          return (
            <g
              key={idx}
              transform={`translate(${b.cx} ${b.cy}) rotate(${b.tilt})`}
              className="cursor-pointer pointer-events-auto"
              onMouseEnter={() => triggerBulb(idx)}
              onClick={(e) => {
                e.stopPropagation();
                triggerBulb(idx);
              }}
            >
              <circle cx="0" cy="6" r="14" fill="transparent" />
              <circle
                cx="0"
                cy="7"
                r={lit ? 24 : 17}
                fill={`url(#bulb-halo-${uid})`}
                className={`sn-bulb-glow-${b.profile} transition-all duration-300`}
                style={
                  {
                    "--dur": b.duration,
                    "--delay": b.delay,
                    opacity: lit ? 1 : undefined,
                  } as React.CSSProperties
                }
              />
              <rect x="-2.2" y="-1" width="4.4" height="3.4" rx="1" fill="#6b647a" opacity="0.75" />
              <path
                d="M -2.2 2.2 C -4.2 5.4, -3.7 10, 0 11.6 C 3.7 10, 4.2 5.4, 2.2 2.2 Z"
                fill={lit ? "#FFF8DC" : b.tint}
                stroke="#d49e46"
                strokeWidth="0.75"
                className="sn-bulb-body"
                style={
                  {
                    "--dur": b.duration,
                    "--delay": b.delay,
                  } as React.CSSProperties
                }
              />
              <ellipse cx="-0.8" cy="5.8" rx="0.8" ry="1.8" fill="#ffffff" opacity="0.85" />
              {lit && (
                <g className="sn-bulb-spark">
                  <circle cx="-12" cy="2" r="1.5" fill="#FFF4D1" />
                  <circle cx="12" cy="5" r="1.3" fill="#FFE4A3" />
                  <circle cx="0" cy="19" r="1.5" fill="#FFF4D1" />
                </g>
              )}
            </g>
          );
        })}
      </svg>

      {/* 3 gently swaying glossy Christmas bauble ornaments hanging from the wire peaks */}
      {showBaubles && (
        <>
          <div
            className="sn-bauble-hang pointer-events-none absolute left-[16%] top-[21px] sm:top-[26px]"
            style={{ animationDelay: "0s" }}
          >
            <ChristmasBauble color="red" className="h-[32px] w-[25px] sm:h-[38px] sm:w-[30px]" />
          </div>
          <div
            className="sn-bauble-hang pointer-events-none absolute left-[49.5%] top-[22px] sm:top-[28px]"
            style={{ animationDelay: "1.6s" }}
          >
            <ChristmasBauble color="gold" className="h-[30px] w-[24px] sm:h-[36px] sm:w-[28px]" />
          </div>
          <div
            className="sn-bauble-hang pointer-events-none absolute right-[15%] top-[21px] sm:top-[26px]"
            style={{ animationDelay: "0.9s" }}
          >
            <ChristmasBauble color="pine" className="h-[32px] w-[25px] sm:h-[38px] sm:w-[30px]" />
          </div>
        </>
      )}
    </div>
  );
}

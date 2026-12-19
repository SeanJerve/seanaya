import { useEffect, useState, type ReactNode } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { EditorialSnowflake } from "./ChristmasStickers";

/**
 * Wraps a cat illustration so that selectively (every ~5s, or immediately on tap),
 * a single shiny crystalline snowflake gently drifts toward the cat's head/paw.
 * When it arrives, the cat gives a cute micro-tilt/paw-bounce and the snowflake
 * bursts into a 4-particle icy sparkle shimmer.
 */
export function SnowflakeCatPlay({
  active = true,
  children,
  className = "",
  intervalMs = 5200,
}: {
  active?: boolean;
  children: ReactNode;
  className?: string;
  intervalMs?: number;
}) {
  const reduce = useReducedMotion();
  const [playId, setPlayId] = useState(0);
  const [phase, setPhase] = useState<"idle" | "falling" | "burst">("idle");

  const triggerPlay = () => {
    if (!active || reduce) return;
    setPlayId((n) => n + 1);
    setPhase("falling");
  };

  // Selective periodic snowflake drift (once every ~5 seconds)
  useEffect(() => {
    if (!active || reduce) return;
    const initial = window.setTimeout(triggerPlay, 1400);
    const loop = window.setInterval(triggerPlay, intervalMs);
    return () => {
      window.clearTimeout(initial);
      window.clearInterval(loop);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, reduce, intervalMs]);

  // Transition from falling snowflake -> cat reaction + 4-particle sparkle shimmer -> idle
  useEffect(() => {
    if (phase === "falling") {
      const t = window.setTimeout(() => setPhase("burst"), 1350);
      return () => window.clearTimeout(t);
    }
    if (phase === "burst") {
      const t = window.setTimeout(() => setPhase("idle"), 750);
      return () => window.clearTimeout(t);
    }
  }, [phase, playId]);

  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        triggerPlay();
      }}
      className={`relative inline-flex cursor-pointer items-center justify-center ${className}`}
    >
      {/* Cat subtle look-up / playful bounce when catching the snowflake */}
      <motion.div
        animate={
          phase === "burst" && !reduce
            ? { y: [0, -6, 0], rotate: [0, -5, 4, 0], scale: [1, 1.04, 1] }
            : { y: 0, rotate: 0, scale: 1 }
        }
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="w-full"
      >
        {children}
      </motion.div>

      {/* Single crystalline snowflake drifting toward the cat */}
      <AnimatePresence>
        {active && !reduce && phase === "falling" && (
          <motion.div
            key={`flake-${playId}`}
            initial={{ opacity: 0, y: -38, x: -12, rotate: -25, scale: 0.7 }}
            animate={{ opacity: [0, 1, 1], y: -6, x: 4, rotate: 65, scale: 1 }}
            exit={{ opacity: 0, scale: 0.4 }}
            transition={{ duration: 1.35, ease: "easeInOut" }}
            className="pointer-events-none absolute -top-2 left-1/2 z-20 -translate-x-1/2 text-white drop-shadow-[0_0_6px_rgba(120,145,215,0.65)]"
          >
            <EditorialSnowflake className="h-5 w-5" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4-particle icy sparkle burst right above the cat */}
      <AnimatePresence>
        {active && !reduce && phase === "burst" && (
          <div
            key={`burst-${playId}`}
            aria-hidden="true"
            className="pointer-events-none absolute -top-3 left-1/2 z-20 -translate-x-1/2"
          >
            {[
              { x: -16, y: -12, color: "#FFFFFF" },
              { x: 16, y: -14, color: "#FFF2C2" },
              { x: -10, y: 6, color: "#DCE8FF" },
              { x: 12, y: 5, color: "#FFFFFF" },
            ].map((p, idx) => (
              <motion.svg
                key={idx}
                initial={{ opacity: 1, x: 0, y: 0, scale: 0.5 }}
                animate={{ opacity: 0, x: p.x, y: p.y, scale: 1.15 }}
                transition={{ duration: 0.65, ease: "easeOut" }}
                viewBox="0 0 16 16"
                className="absolute h-3 w-3"
              >
                <path
                  d="M8 0 Q9.5 6.5 16 8 Q9.5 9.5 8 16 Q6.5 9.5 0 8 Q6.5 6.5 8 0 Z"
                  fill={p.color}
                />
              </motion.svg>
            ))}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

import { useEffect, useRef } from "react";

type DepthLayer = "back" | "mid" | "hero" | "sparkle";

type Flake = {
  x: number;
  y: number;
  size: number;
  baseAlpha: number;
  vy: number;
  phase: number;
  driftAmp: number;
  rot: number;
  rotSpeed: number;
  wobbleSpeed: number;
  spriteIdx: number;
  layer: DepthLayer;
};

/**
 * Pre-render crisp high-DPI offscreen sprites of 3 intricate 6-pointed
 * crystalline snowflakes + 2 luminous 4-point diamond sparkles (icy white & champagne gold).
 */
function buildSnowSprites(): HTMLCanvasElement[] {
  const sprites: HTMLCanvasElement[] = [];

  // 3 distinct 6-pointed crystalline snowflake patterns
  for (let variant = 0; variant < 3; variant++) {
    const c = document.createElement("canvas");
    const dim = 64;
    c.width = dim;
    c.height = dim;
    const ctx = c.getContext("2d")!;
    const cx = dim / 2;
    const cy = dim / 2;
    const armLen = 22;

    // Soft icy-blue luminous halo behind the crystal
    const glow = ctx.createRadialGradient(cx, cy, 2, cx, cy, 26);
    glow.addColorStop(0, "rgba(255, 255, 255, 0.92)");
    glow.addColorStop(0.42, "rgba(232, 241, 255, 0.45)");
    glow.addColorStop(1, "rgba(215, 228, 255, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, cy, 26, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.shadowColor = "rgba(115, 138, 200, 0.55)";
    ctx.shadowBlur = 3;

    for (let i = 0; i < 6; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI) / 3);

      // Primary crystal spine
      ctx.lineWidth = variant === 0 ? 2.2 : 1.9;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -armLen);
      ctx.stroke();

      // Inner V-branches
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-4.5, -11);
      ctx.lineTo(0, -7.5);
      ctx.lineTo(4.5, -11);
      ctx.stroke();

      // Outer dendritic chevrons
      ctx.beginPath();
      ctx.moveTo(-6, -17.5);
      ctx.lineTo(0, -13.5);
      ctx.lineTo(6, -17.5);
      ctx.stroke();

      if (variant === 1) {
        // Diamond tip accent
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.arc(0, -armLen, 1.8, 0, Math.PI * 2);
        ctx.fill();
      } else if (variant === 2) {
        // Secondary delicate tip fork
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(-3, -21.5);
        ctx.lineTo(0, -18.5);
        ctx.lineTo(3, -21.5);
        ctx.stroke();
      }

      ctx.restore();
    }

    // Center crystal hexagon core
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(0, 0, 2.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    sprites.push(c);
  }

  // 2 luminous 4-point diamond sparkles (icy white + warm champagne gold)
  const sparkleColors = [
    { core: "#FFFFFF", halo: "rgba(220, 234, 255, 0.55)" },
    { core: "#FFF4CC", halo: "rgba(248, 213, 126, 0.55)" },
  ];
  for (const col of sparkleColors) {
    const c = document.createElement("canvas");
    const dim = 48;
    c.width = dim;
    c.height = dim;
    const ctx = c.getContext("2d")!;
    const cx = dim / 2;
    const cy = dim / 2;
    const r = 16;

    const glow = ctx.createRadialGradient(cx, cy, 1, cx, cy, 20);
    glow.addColorStop(0, col.core);
    glow.addColorStop(0.35, col.halo);
    glow.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, cy, 20, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = col.core;
    ctx.shadowColor = "rgba(120, 138, 196, 0.4)";
    ctx.shadowBlur = 2.5;
    ctx.beginPath();
    const inner = r * 0.22;
    ctx.moveTo(0, -r);
    ctx.quadraticCurveTo(inner, -inner, r, 0);
    ctx.quadraticCurveTo(inner, inner, 0, r);
    ctx.quadraticCurveTo(-inner, inner, -r, 0);
    ctx.quadraticCurveTo(-inner, -inner, 0, -r);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    sprites.push(c);
  }

  return sprites;
}

function createFlakes(
  width: number,
  height: number,
  isMobile: boolean,
  variant: "global" | "wrapped" | "pingate",
): Flake[] {
  const count =
    variant === "pingate"
      ? isMobile
        ? 22
        : 36
      : variant === "wrapped"
        ? isMobile
          ? 24
          : 40
        : isMobile
          ? 30
          : 54;

  const speedFactor = variant === "wrapped" ? 0.65 : variant === "pingate" ? 0.72 : 1;
  const flakes: Flake[] = [];

  for (let i = 0; i < count; i++) {
    const roll = i / count;
    let layer: DepthLayer = "mid";
    if (roll < 0.36) layer = "back";
    else if (roll < 0.72) layer = "mid";
    else if (roll < 0.86) layer = "hero";
    else layer = "sparkle";

    if (layer === "back") {
      flakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 7 + Math.random() * 4,
        baseAlpha: 0.34 + Math.random() * 0.18,
        vy: (0.32 + Math.random() * 0.22) * speedFactor,
        phase: Math.random() * Math.PI * 2,
        driftAmp: 0.24 + Math.random() * 0.18,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.014,
        wobbleSpeed: 0.8 + Math.random() * 0.5,
        spriteIdx: i % 3,
        layer,
      });
    } else if (layer === "mid") {
      flakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 11 + Math.random() * 5,
        baseAlpha: 0.56 + Math.random() * 0.22,
        vy: (0.58 + Math.random() * 0.3) * speedFactor,
        phase: Math.random() * Math.PI * 2,
        driftAmp: 0.32 + Math.random() * 0.22,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.018,
        wobbleSpeed: 1.0 + Math.random() * 0.6,
        spriteIdx: i % 3,
        layer,
      });
    } else if (layer === "hero") {
      flakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 16 + Math.random() * 6,
        baseAlpha: 0.72 + Math.random() * 0.2,
        vy: (0.75 + Math.random() * 0.35) * speedFactor,
        phase: Math.random() * Math.PI * 2,
        driftAmp: 0.4 + Math.random() * 0.25,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.015,
        wobbleSpeed: 1.1 + Math.random() * 0.6,
        spriteIdx: i % 3,
        layer,
      });
    } else {
      flakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 10 + Math.random() * 5,
        baseAlpha: 0.75,
        vy: (0.26 + Math.random() * 0.2) * speedFactor,
        phase: Math.random() * Math.PI * 2,
        driftAmp: 0.28 + Math.random() * 0.16,
        rot: 0,
        rotSpeed: 0,
        wobbleSpeed: 2.2 + Math.random() * 1.1,
        spriteIdx: i % 2 === 0 ? 3 : 4, // alternating icy white & warm champagne gold sparkles
        layer,
      });
    }
  }
  return flakes;
}

export function ChristmasSnowCanvas({
  active = true,
  variant = "global",
  className = "",
}: {
  active?: boolean;
  variant?: "global" | "wrapped" | "pingate";
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active || typeof window === "undefined") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const sprites = buildSnowSprites();
    const reducedMotion = !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    let flakes = createFlakes(width, height, width < 768, variant);

    // Static crystalline flakes & sparkles for reduced-motion preference
    if (reducedMotion) {
      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        const sprite = sprites[f.spriteIdx];
        ctx.save();
        ctx.globalAlpha = f.baseAlpha * 0.85;
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rot);
        ctx.drawImage(sprite, -f.size / 2, -f.size / 2, f.size, f.size);
        ctx.restore();
      }
      return;
    }

    let rafId: number | null = null;
    let tick = 0;

    const renderFrame = () => {
      if (document.hidden) {
        rafId = null;
        return;
      }

      tick += 0.016;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.vy;
        f.x += Math.sin(tick + f.phase) * f.driftAmp;
        f.rot += f.rotSpeed;

        if (f.y > height + 20) {
          f.y = -20;
          f.x = Math.random() * width;
        }
        if (f.x > width + 20) f.x = -20;
        if (f.x < -20) f.x = width + 20;

        const sprite = sprites[f.spriteIdx];
        ctx.save();
        ctx.translate(f.x, f.y);

        if (f.layer === "sparkle") {
          const twinkle = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(tick * f.wobbleSpeed + f.phase));
          const pulse = 0.82 + 0.26 * (0.5 + 0.5 * Math.sin(tick * f.wobbleSpeed + f.phase));
          ctx.globalAlpha = twinkle;
          const sz = f.size * pulse;
          ctx.drawImage(sprite, -sz / 2, -sz / 2, sz, sz);
        } else {
          // Subtle 3D-like tumble: Z rotation + gentle horizontal cosine foreshortening
          const scaleX = 0.72 + 0.28 * Math.cos(tick * f.wobbleSpeed + f.phase);
          // Slight shimmer as the facet turns toward the viewer
          const shimmer = 0.85 + 0.15 * Math.abs(Math.cos(tick * f.wobbleSpeed + f.phase));
          ctx.globalAlpha = Math.min(1, f.baseAlpha * shimmer);
          ctx.rotate(f.rot);
          ctx.scale(scaleX, 1);
          ctx.drawImage(sprite, -f.size / 2, -f.size / 2, f.size, f.size);
        }

        ctx.restore();
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    const start = () => {
      if (rafId === null && !document.hidden) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const onVisibility = () => {
      if (document.hidden) {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else {
        start();
      }
    };

    const onResize = () => {
      const prevMobile = width < 768;
      resize();
      if (prevMobile !== width < 768) {
        flakes = createFlakes(width, height, width < 768, variant);
      }
    };

    start();
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("resize", onResize);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", onResize);
    };
  }, [active, variant]);

  if (!active) return null;

  const positionClass =
    variant === "global"
      ? "fixed inset-0 z-40 pointer-events-none"
      : variant === "wrapped"
        ? "absolute inset-0 z-[15] pointer-events-none"
        : "fixed inset-0 z-[5] pointer-events-none";

  return <canvas ref={canvasRef} aria-hidden className={`${positionClass} ${className}`} />;
}

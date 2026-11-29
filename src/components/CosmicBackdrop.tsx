"use client";

import React, { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  z: number;
  size: number;
  opacity: number;
  twinkleSpeed: number;
  twinkleOffset: number;
  hue: string;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
}

const STAR_COLORS = [
  "255, 255, 255",
  "224, 242, 254", // pale cyan
  "254, 243, 199", // warm star gold
  "221, 214, 254", // soft nebula violet
  "255, 214, 196", // faint solar coral
];

export const CosmicBackdrop: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    // Build layered starfield
    const starCount = Math.min(220, Math.max(110, Math.floor((width * height) / 9500)));
    const stars: Star[] = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: 0.2 + Math.random() * 0.8,
      size: 0.55 + Math.random() * 1.65,
      opacity: 0.25 + Math.random() * 0.75,
      twinkleSpeed: 0.008 + Math.random() * 0.025,
      twinkleOffset: Math.random() * Math.PI * 2,
      hue: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
    }));

    const shootingStars: ShootingStar[] = [];
    let nextShootAt = performance.now() + 2600;

    // Gentle mouse parallax & scroll warp boost
    let targetOffsetX = 0;
    let targetOffsetY = 0;
    let currentOffsetX = 0;
    let currentOffsetY = 0;
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    // Initial "Cosmic Journey" hyperspace warp-in boost that settles smoothly
    const mountTime = performance.now();
    const warpDuration = prefersReducedMotion ? 0 : 1700;

    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / width - 0.5) * 2;
      const ny = (e.clientY / height - 0.5) * 2;
      targetOffsetX = nx * 18;
      targetOffsetY = ny * 18;
    };

    const handleScroll = () => {
      const nowScrollY = window.scrollY;
      const delta = nowScrollY - lastScrollY;
      lastScrollY = nowScrollY;
      scrollVelocity = Math.max(-28, Math.min(28, scrollVelocity + delta * 0.25));
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    let animationId = 0;
    let frame = 0;

    const render = (now: number) => {
      frame += 1;
      ctx.clearRect(0, 0, width, height);

      // Ease parallax & decay scroll velocity
      currentOffsetX += (targetOffsetX - currentOffsetX) * 0.05;
      currentOffsetY += (targetOffsetY - currentOffsetY) * 0.05;
      scrollVelocity *= 0.92;

      // Initial warp factor (1 -> 0 over warpDuration)
      const elapsed = now - mountTime;
      const warpProgress =
        warpDuration > 0 ? Math.max(0, 1 - elapsed / warpDuration) : 0;
      const warpStrength = warpProgress * warpProgress; // smooth ease-out

      const cx = width * 0.5;
      const cy = height * 0.42;

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];

        if (!prefersReducedMotion) {
          // Subtle orbital drift + scroll warp
          s.y -= (0.06 * s.z + scrollVelocity * 0.14 * s.z);
          if (s.y < -8) s.y = height + 8;
          if (s.y > height + 8) s.y = -8;
        }

        const px = s.x - currentOffsetX * s.z;
        const py = s.y - currentOffsetY * s.z;

        const twinkle = prefersReducedMotion
          ? 1
          : 0.58 + 0.42 * Math.sin(frame * s.twinkleSpeed + s.twinkleOffset);
        const alpha = Math.min(1, s.opacity * twinkle);

        // Hyperspace streak on initial load
        if (warpStrength > 0.02) {
          const dx = px - cx;
          const dy = py - cy;
          const streakFactor = 1 + warpStrength * 0.22 * s.z;
          const tailX = cx + dx / streakFactor;
          const tailY = cy + dy / streakFactor;

          ctx.beginPath();
          ctx.moveTo(tailX, tailY);
          ctx.lineTo(px, py);
          ctx.strokeStyle = `rgba(${s.hue}, ${alpha * 0.85})`;
          ctx.lineWidth = s.size * (0.8 + warpStrength * 0.7);
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(px, py, s.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.hue}, ${alpha})`;
        ctx.fill();

        // Subtle cross-flare on brightest foreground stars
        if (s.size > 1.85 && alpha > 0.75) {
          ctx.strokeStyle = `rgba(${s.hue}, ${alpha * 0.45})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(px - s.size * 2.4, py);
          ctx.lineTo(px + s.size * 2.4, py);
          ctx.moveTo(px, py - s.size * 2.4);
          ctx.lineTo(px, py + s.size * 2.4);
          ctx.stroke();
        }
      }

      // Occasional distant shooting stars
      if (!prefersReducedMotion) {
        if (now > nextShootAt && shootingStars.length < 2) {
          const startX = Math.random() * width * 0.8 + width * 0.1;
          const startY = Math.random() * height * 0.35;
          const angle = Math.PI * 0.18 + Math.random() * 0.25;
          const speed = 9 + Math.random() * 6;
          shootingStars.push({
            x: startX,
            y: startY,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            length: 70 + Math.random() * 65,
            life: 0,
            maxLife: 36 + Math.random() * 18,
          });
          nextShootAt = now + 4200 + Math.random() * 5500;
        }

        for (let i = shootingStars.length - 1; i >= 0; i--) {
          const st = shootingStars[i];
          st.x += st.vx;
          st.y += st.vy;
          st.life += 1;

          const progress = st.life / st.maxLife;
          const alpha = Math.sin(progress * Math.PI) * 0.85;
          const mag = Math.hypot(st.vx, st.vy) || 1;
          const tailX = st.x - (st.vx / mag) * st.length;
          const tailY = st.y - (st.vy / mag) * st.length;

          const grad = ctx.createLinearGradient(tailX, tailY, st.x, st.y);
          grad.addColorStop(0, "rgba(255, 255, 255, 0)");
          grad.addColorStop(0.65, `rgba(56, 189, 248, ${alpha * 0.65})`);
          grad.addColorStop(1, `rgba(255, 255, 255, ${alpha})`);

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.8;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(tailX, tailY);
          ctx.lineTo(st.x, st.y);
          ctx.stroke();

          if (st.life >= st.maxLife) {
            shootingStars.splice(i, 1);
          }
        }
      }

      if (!prefersReducedMotion) {
        animationId = requestAnimationFrame(render);
      }
    };

    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050712]"
    >
      {/* Ambient Deep-Space Nebula Glows */}
      <div
        className="absolute -left-[12%] -top-[18%] h-[620px] w-[620px] rounded-full opacity-35 blur-[130px] animate-nebula-pulse"
        style={{
          background:
            "radial-gradient(circle, rgba(99,102,241,0.45) 0%, rgba(168,85,247,0.18) 45%, transparent 72%)",
        }}
      />
      <div
        className="absolute -right-[10%] top-[18%] h-[560px] w-[560px] rounded-full opacity-30 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(34,211,238,0.34) 0%, rgba(59,130,246,0.14) 50%, transparent 72%)",
        }}
      />
      <div
        className="absolute bottom-[-15%] left-[25%] h-[540px] w-[680px] rounded-full opacity-25 blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(255,107,74,0.34) 0%, rgba(237,75,53,0.12) 50%, transparent 75%)",
        }}
      />

      {/* Interactive Starfield Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Subtle Vignette for Editorial Contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 45%, rgba(3,4,12,0.65) 100%)",
        }}
      />
    </div>
  );
};

"use client";

import React, { useEffect, useRef } from "react";

interface TrailPoint {
  x: number;
  y: number;
  age: number;
}

interface SparkleParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  color: string;
  isCross: boolean;
}

const SPARKLE_PALETTE = [
  "255, 255, 255", // starlight white
  "253, 224, 71",  // warm starlight gold
  "56, 189, 248",  // cosmic cyan
  "255, 118, 87",  // solar coral
  "196, 181, 253", // nebula lavender
];

export const StarCursor: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || reducedMotion) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    document.documentElement.classList.add("star-cursor-active");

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

    let mouseX = -100;
    let mouseY = -100;
    let starX = -100;
    let starY = -100;
    let isVisible = false;
    let isInteractive = false;
    let isPressed = false;
    let hoverRingScale = 0;
    let angle = 0;

    const trail: TrailPoint[] = [];
    const particles: SparkleParticle[] = [];

    const spawnParticles = (
      x: number,
      y: number,
      count: number,
      speedMultiplier = 1
    ) => {
      for (let i = 0; i < count; i++) {
        const theta = Math.random() * Math.PI * 2;
        const speed = (0.35 + Math.random() * 1.45) * speedMultiplier;
        particles.push({
          x: x + (Math.random() - 0.5) * 4,
          y: y + (Math.random() - 0.5) * 4,
          vx: Math.cos(theta) * speed,
          vy: Math.sin(theta) * speed + 0.12,
          size: 1.2 + Math.random() * 2.4,
          life: 0,
          maxLife: 20 + Math.random() * 22,
          color:
            SPARKLE_PALETTE[Math.floor(Math.random() * SPARKLE_PALETTE.length)],
          isCross: Math.random() > 0.45,
        });
      }
      if (particles.length > 140) {
        particles.splice(0, particles.length - 140);
      }
    };

    const checkInteractive = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        isInteractive = false;
        return;
      }
      const interactiveEl = target.closest(
        'a, button, [role="button"], input, textarea, select, label'
      );
      isInteractive = Boolean(interactiveEl);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const dx = e.clientX - mouseX;
      const dy = e.clientY - mouseY;
      const dist = Math.hypot(dx, dy);

      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) {
        starX = mouseX;
        starY = mouseY;
        isVisible = true;
      }

      checkInteractive(e.target);

      if (dist > 2) {
        const emitCount = Math.min(3, Math.max(1, Math.floor(dist / 10)));
        spawnParticles(mouseX, mouseY, emitCount, Math.min(1.8, dist * 0.04 + 0.5));
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      isPressed = true;
      spawnParticles(e.clientX, e.clientY, 14, 2.4);
    };

    const handleMouseUp = () => {
      isPressed = false;
    };

    const handleMouseLeave = () => {
      isVisible = false;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    const drawFourPointStar = (
      x: number,
      y: number,
      outerR: number,
      innerR: number,
      rotation: number
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const r = i % 2 === 0 ? outerR : innerR;
        const a = (i * Math.PI) / 4;
        const px = Math.cos(a) * r;
        const py = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.restore();
    };

    let rafId = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (isVisible) {
        // Snappy smooth follow for core star
        starX += (mouseX - starX) * 0.42;
        starY += (mouseY - starY) * 0.42;
        angle += isInteractive ? 0.05 : 0.018;
        hoverRingScale += ((isInteractive ? 1 : 0) - hoverRingScale) * 0.16;

        // Add point to comet ribbon trail
        trail.push({ x: starX, y: starY, age: 0 });
        if (trail.length > 26) {
          trail.shift();
        }
      }

      // Update & draw tapered comet tail ribbon
      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].age += 1;
        if (trail[i].age > 22) {
          trail.splice(i, 1);
        }
      }

      if (trail.length > 2) {
        for (let i = 1; i < trail.length; i++) {
          const p0 = trail[i - 1];
          const p1 = trail[i];
          const t = i / trail.length;
          const ageAlpha = Math.max(0, 1 - p1.age / 22);
          const alpha = t * ageAlpha * 0.72;

          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.lineCap = "round";
          ctx.lineWidth = Math.max(0.6, t * 5.2);
          ctx.strokeStyle =
            t > 0.65
              ? `rgba(255, 255, 255, ${alpha})`
              : t > 0.32
              ? `rgba(56, 189, 248, ${alpha * 0.85})`
              : `rgba(255, 118, 87, ${alpha * 0.7})`;
          ctx.stroke();
        }
      }

      // Update & draw stardust particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96;
        p.vy *= 0.96;
        p.life += 1;

        const progress = p.life / p.maxLife;
        const alpha = Math.max(0, 1 - progress);

        if (p.isCross) {
          drawFourPointStar(
            p.x,
            p.y,
            p.size * (1.4 - progress * 0.5),
            p.size * 0.35,
            progress * 1.6
          );
          ctx.fillStyle = `rgba(${p.color}, ${alpha * 0.92})`;
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, Math.max(0.4, p.size * (1 - progress * 0.5)), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.color}, ${alpha * 0.85})`;
          ctx.fill();
        }

        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
        }
      }

      // Draw guiding star core at exact pointer
      if (isVisible) {
        // Outer soft starlight halo
        const haloRadius = isInteractive ? 24 : 16;
        const halo = ctx.createRadialGradient(
          starX,
          starY,
          0,
          starX,
          starY,
          haloRadius
        );
        halo.addColorStop(
          0,
          isInteractive ? "rgba(56, 189, 248, 0.45)" : "rgba(253, 224, 71, 0.38)"
        );
        halo.addColorStop(0.5, "rgba(255, 118, 87, 0.14)");
        halo.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(starX, starY, haloRadius, 0, Math.PI * 2);
        ctx.fill();

        // Orbital lock ring when hovering interactive targets
        if (hoverRingScale > 0.04) {
          ctx.save();
          ctx.translate(starX, starY);
          ctx.rotate(-angle * 1.4);
          ctx.beginPath();
          ctx.setLineDash([4, 4]);
          ctx.arc(0, 0, 14 * hoverRingScale, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(56, 189, 248, ${0.85 * hoverRingScale})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
          ctx.restore();
        }

        // Crisp 4-point guiding star
        const outerR = isPressed ? 7 : isInteractive ? 10.5 : 8.5;
        const innerR = outerR * 0.28;
        drawFourPointStar(starX, starY, outerR, innerR, angle);
        ctx.fillStyle = "#ffffff";
        ctx.shadowColor = isInteractive ? "#38bdf8" : "#fde047";
        ctx.shadowBlur = 12;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Bright pinpoint center
        ctx.beginPath();
        ctx.arc(starX, starY, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = "#fffbeb";
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      document.documentElement.classList.remove("star-cursor-active");
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999]"
    />
  );
};

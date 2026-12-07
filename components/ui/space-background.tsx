"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

export function SpaceBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === "light";

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number | null = null;
    let stars: Star[] = [];
    let shootingStars: ShootingStar[] = [];
    let lastWidth = 0;
    let lastHeight = 0;
    let lastFrameTime = 0;

    const nebulaCanvas = document.createElement("canvas");
    const nebulaCtx = nebulaCanvas.getContext("2d");

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    interface Star {
      x: number;
      y: number;
      radius: number;
      opacity: number;
      twinkleSpeed: number;
      twinklePhase: number;
    }

    interface ShootingStar {
      x: number;
      y: number;
      length: number;
      speed: number;
      opacity: number;
      angle: number;
      active: boolean;
    }

    const renderNebulaLayer = () => {
      if (!nebulaCtx) return;

      nebulaCanvas.width = canvas.width;
      nebulaCanvas.height = canvas.height;

      nebulaCtx.fillStyle = isLight ? "#f8fafc" : "#0a0f1c";
      nebulaCtx.fillRect(0, 0, nebulaCanvas.width, nebulaCanvas.height);

      const gradient1 = nebulaCtx.createRadialGradient(
        nebulaCanvas.width * 0.2,
        nebulaCanvas.height * 0.3,
        0,
        nebulaCanvas.width * 0.2,
        nebulaCanvas.height * 0.3,
        nebulaCanvas.width * 0.5
      );
      gradient1.addColorStop(
        0,
        isLight ? "rgba(59, 130, 246, 0.1)" : "rgba(59, 130, 246, 0.08)"
      );
      gradient1.addColorStop(
        0.5,
        isLight ? "rgba(139, 92, 246, 0.05)" : "rgba(139, 92, 246, 0.04)"
      );
      gradient1.addColorStop(1, "transparent");
      nebulaCtx.fillStyle = gradient1;
      nebulaCtx.fillRect(0, 0, nebulaCanvas.width, nebulaCanvas.height);

      const gradient2 = nebulaCtx.createRadialGradient(
        nebulaCanvas.width * 0.8,
        nebulaCanvas.height * 0.7,
        0,
        nebulaCanvas.width * 0.8,
        nebulaCanvas.height * 0.7,
        nebulaCanvas.width * 0.4
      );
      gradient2.addColorStop(
        0,
        isLight ? "rgba(6, 182, 212, 0.08)" : "rgba(6, 182, 212, 0.06)"
      );
      gradient2.addColorStop(
        0.5,
        isLight ? "rgba(139, 92, 246, 0.04)" : "rgba(139, 92, 246, 0.03)"
      );
      gradient2.addColorStop(1, "transparent");
      nebulaCtx.fillStyle = gradient2;
      nebulaCtx.fillRect(0, 0, nebulaCanvas.width, nebulaCanvas.height);

      const gradient3 = nebulaCtx.createRadialGradient(
        nebulaCanvas.width * 0.5,
        nebulaCanvas.height * 0.1,
        0,
        nebulaCanvas.width * 0.5,
        nebulaCanvas.height * 0.1,
        nebulaCanvas.width * 0.6
      );
      gradient3.addColorStop(
        0,
        isLight ? "rgba(168, 85, 247, 0.06)" : "rgba(168, 85, 247, 0.05)"
      );
      gradient3.addColorStop(
        0.5,
        isLight ? "rgba(59, 130, 246, 0.03)" : "rgba(59, 130, 246, 0.02)"
      );
      gradient3.addColorStop(1, "transparent");
      nebulaCtx.fillStyle = gradient3;
      nebulaCtx.fillRect(0, 0, nebulaCanvas.width, nebulaCanvas.height);
    };

    const initStars = () => {
      stars = [];
      const isMobile = canvas.width < 768;
      const density = isMobile ? 5500 : 3000;
      const maxStars = isMobile ? 90 : 320;
      const numStars = Math.min(
        maxStars,
        Math.floor((canvas.width * canvas.height) / density)
      );

      for (let i = 0; i < numStars; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 1.5 + 0.5,
          opacity: Math.random() * 0.8 + 0.2,
          twinkleSpeed: Math.random() * 0.02 + 0.01,
          twinklePhase: Math.random() * Math.PI * 2,
        });
      }
    };

    const resize = () => {
      const nextWidth = window.innerWidth;
      const nextHeight = window.innerHeight;

      // Ignore minor vertical resizes caused by mobile browser address bars
      if (
        lastWidth === nextWidth &&
        Math.abs(lastHeight - nextHeight) < 120 &&
        stars.length > 0
      ) {
        return;
      }

      lastWidth = nextWidth;
      lastHeight = nextHeight;
      canvas.width = nextWidth;
      canvas.height = nextHeight;
      renderNebulaLayer();
      initStars();
    };

    const createShootingStar = () => {
      if (shootingStars.length < 2 && Math.random() < 0.002) {
        shootingStars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * (canvas.height / 3),
          length: Math.random() * 80 + 50,
          speed: Math.random() * 8 + 6,
          opacity: 1,
          angle: Math.PI / 4 + (Math.random() - 0.5) * 0.3,
          active: true,
        });
      }
    };

    const drawStars = (time: number) => {
      stars.forEach((star) => {
        const twinkle = prefersReducedMotion
          ? 0
          : Math.sin(time * star.twinkleSpeed + star.twinklePhase);
        const opacity = star.opacity * (0.7 + twinkle * 0.3);

        if (star.radius > 1) {
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.radius * 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${opacity * 0.14})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
        ctx.fill();
      });
    };

    const drawShootingStars = () => {
      shootingStars = shootingStars.filter((star) => star.active);

      shootingStars.forEach((star) => {
        const endX = star.x + Math.cos(star.angle) * star.length;
        const endY = star.y + Math.sin(star.angle) * star.length;

        const gradient = ctx.createLinearGradient(star.x, star.y, endX, endY);
        gradient.addColorStop(0, `rgba(255, 255, 255, ${star.opacity})`);
        gradient.addColorStop(0.3, `rgba(255, 255, 255, ${star.opacity * 0.6})`);
        gradient.addColorStop(1, "transparent");

        ctx.beginPath();
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2;
        ctx.moveTo(star.x, star.y);
        ctx.lineTo(endX, endY);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(star.x, star.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
        ctx.fill();

        star.x += Math.cos(star.angle) * star.speed;
        star.y += Math.sin(star.angle) * star.speed;
        star.opacity -= 0.01;

        if (star.opacity <= 0 || star.x > canvas.width || star.y > canvas.height) {
          star.active = false;
        }
      });
    };

    const renderFrame = (time: number) => {
      if (nebulaCtx) {
        ctx.drawImage(nebulaCanvas, 0, 0);
      } else {
        ctx.fillStyle = isLight ? "#f8fafc" : "#0a0f1c";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      if (!isLight) {
        drawStars(time);
        if (!prefersReducedMotion) {
          createShootingStar();
          drawShootingStars();
        }
      }
    };

    const animate = (time: number) => {
      // Cap mobile frame rate to ~30fps to save battery and reduce thermal load
      const minInterval = canvas.width < 768 ? 33 : 0;
      if (time - lastFrameTime >= minInterval) {
        lastFrameTime = time;
        renderFrame(time);
      }

      animationId = requestAnimationFrame(animate);
    };

    const handleVisibilityChange = () => {
      if (document.hidden && animationId !== null) {
        cancelAnimationFrame(animationId);
        animationId = null;
      } else if (!document.hidden && !prefersReducedMotion && animationId === null) {
        lastFrameTime = 0;
        animationId = requestAnimationFrame(animate);
      }
    };

    resize();
    renderFrame(0);

    if (!prefersReducedMotion && !isLight) {
      animationId = requestAnimationFrame(animate);
      document.addEventListener("visibilitychange", handleVisibilityChange);
    }

    window.addEventListener("resize", resize, { passive: true });

    return () => {
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      if (animationId !== null) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [isLight]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none bg-background"
    />
  );
}

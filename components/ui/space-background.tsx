"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

interface FloatingMote {
  x: number;
  y: number;
  z: number; // depth factor: 0.25 (far) to 1.0 (near)
  radius: number;
  opacity: number;
  vx: number;
  vy: number;
  phase: number;
  color: string;
}

interface DepthOrb {
  baseX: number;
  baseY: number;
  radius: number;
  depth: number;
  tilt: number;
  speed: number;
  phase: number;
  stroke: string;
}

export function SpaceBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme !== "dark";

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let animationId: number | null = null;
    let idleHandle: number | null = null;
    let timerHandle: ReturnType<typeof setTimeout> | null = null;
    let motes: FloatingMote[] = [];
    let orbs: DepthOrb[] = [];
    let lastWidth = 0;
    let lastHeight = 0;
    let lastFrameTime = 0;

    // Smoothed pointer parallax offset (-1 to 1)
    let targetPx = 0;
    let targetPy = 0;
    let px = 0;
    let py = 0;

    const washCanvas = document.createElement("canvas");
    const washCtx = washCanvas.getContext("2d");

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isFinePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    const renderWashLayer = () => {
      if (!washCtx) return;

      // Render smooth radial washes at half resolution (4x fewer pixels filled)
      washCanvas.width = Math.max(1, Math.round(canvas.width * 0.5));
      washCanvas.height = Math.max(1, Math.round(canvas.height * 0.5));

      washCtx.fillStyle = isLight ? "#f4f7fb" : "#0b0e13";
      washCtx.fillRect(0, 0, washCanvas.width, washCanvas.height);

      // Royal cobalt ambient wash (top-left)
      const g1 = washCtx.createRadialGradient(
        washCanvas.width * 0.16,
        washCanvas.height * 0.22,
        0,
        washCanvas.width * 0.16,
        washCanvas.height * 0.22,
        washCanvas.width * 0.56
      );
      g1.addColorStop(
        0,
        isLight ? "rgba(29, 78, 216, 0.10)" : "rgba(56, 189, 248, 0.16)"
      );
      g1.addColorStop(
        0.55,
        isLight ? "rgba(2, 132, 199, 0.04)" : "rgba(2, 132, 199, 0.05)"
      );
      g1.addColorStop(1, "transparent");
      washCtx.fillStyle = g1;
      washCtx.fillRect(0, 0, washCanvas.width, washCanvas.height);

      // Ice teal studio fill (bottom-right)
      const g2 = washCtx.createRadialGradient(
        washCanvas.width * 0.84,
        washCanvas.height * 0.78,
        0,
        washCanvas.width * 0.84,
        washCanvas.height * 0.78,
        washCanvas.width * 0.5
      );
      g2.addColorStop(
        0,
        isLight ? "rgba(13, 148, 136, 0.095)" : "rgba(14, 165, 233, 0.12)"
      );
      g2.addColorStop(
        0.55,
        isLight ? "rgba(2, 132, 199, 0.03)" : "rgba(34, 211, 238, 0.03)"
      );
      g2.addColorStop(1, "transparent");
      washCtx.fillStyle = g2;
      washCtx.fillRect(0, 0, washCanvas.width, washCanvas.height);

      // Soft arctic sky zenith sheen (top-center)
      const g3 = washCtx.createRadialGradient(
        washCanvas.width * 0.58,
        washCanvas.height * 0.08,
        0,
        washCanvas.width * 0.58,
        washCanvas.height * 0.08,
        washCanvas.width * 0.48
      );
      g3.addColorStop(
        0,
        isLight ? "rgba(255, 255, 255, 0.78)" : "rgba(148, 163, 184, 0.07)"
      );
      g3.addColorStop(1, "transparent");
      washCtx.fillStyle = g3;
      washCtx.fillRect(0, 0, washCanvas.width, washCanvas.height);
    };

    const initScene = () => {
      const isMobile = canvas.width < 768;
      const palette = isLight
        ? ["29, 78, 216", "2, 132, 199", "13, 148, 136"]
        : ["56, 189, 248", "34, 211, 238", "148, 163, 184", "241, 245, 249"];

      const moteCount = isMobile ? 18 : 36;
      motes = Array.from({ length: moteCount }, () => {
        const z = Math.random() * 0.75 + 0.25;
        return {
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          z,
          radius: (Math.random() * 2.2 + 0.9) * z,
          opacity: (Math.random() * 0.28 + 0.08) * (isLight ? 0.85 : 1),
          vx: (Math.random() - 0.5) * 0.18 * z,
          vy: (Math.random() - 0.5) * 0.14 * z - 0.05 * z,
          phase: Math.random() * Math.PI * 2,
          color: palette[Math.floor(Math.random() * palette.length)],
        };
      });

      const baseScale = Math.min(canvas.width, canvas.height);
      orbs = [
        {
          baseX: canvas.width * 0.82,
          baseY: canvas.height * 0.22,
          radius: baseScale * (isMobile ? 0.24 : 0.26),
          depth: 0.5,
          tilt: 0.36,
          speed: 0.00022,
          phase: 0,
          stroke: isLight
            ? "rgba(29, 78, 216, 0.14)"
            : "rgba(56, 189, 248, 0.15)",
        },
        {
          baseX: canvas.width * 0.14,
          baseY: canvas.height * 0.76,
          radius: baseScale * (isMobile ? 0.22 : 0.28),
          depth: 0.75,
          tilt: 0.42,
          speed: -0.00018,
          phase: 1.8,
          stroke: isLight
            ? "rgba(13, 148, 136, 0.13)"
            : "rgba(148, 163, 184, 0.13)",
        },
      ];
    };

    const resize = () => {
      const nextWidth = window.innerWidth;
      const nextHeight = window.innerHeight;

      if (
        lastWidth === nextWidth &&
        Math.abs(lastHeight - nextHeight) < 120 &&
        motes.length > 0
      ) {
        return;
      }

      lastWidth = nextWidth;
      lastHeight = nextHeight;
      canvas.width = nextWidth;
      canvas.height = nextHeight;
      renderWashLayer();
      initScene();
    };

    const drawDepthOrbs = (time: number) => {
      orbs.forEach((orb) => {
        const angle = prefersReducedMotion
          ? orb.phase
          : orb.phase + time * orb.speed;
        const ox = orb.baseX + px * 28 * orb.depth;
        const oy = orb.baseY + py * 22 * orb.depth;

        ctx.save();
        ctx.translate(ox, oy);
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.ellipse(0, 0, orb.radius, orb.radius * orb.tilt, 0, 0, Math.PI * 2);
        ctx.strokeStyle = orb.stroke;
        ctx.lineWidth = 1.25;
        ctx.stroke();

        // Inner offset ellipse for sculptural 3D depth
        ctx.beginPath();
        ctx.ellipse(
          0,
          0,
          orb.radius * 0.76,
          orb.radius * orb.tilt * 0.85,
          0.35,
          0,
          Math.PI * 2
        );
        ctx.strokeStyle = isLight
          ? "rgba(15, 23, 42, 0.055)"
          : "rgba(226, 232, 240, 0.06)";
        ctx.lineWidth = 1;
        ctx.stroke();

        // Subtle sphere node riding on the ellipse
        const nodeX = Math.cos(angle * 2) * orb.radius;
        const nodeY = Math.sin(angle * 2) * orb.radius * orb.tilt;
        ctx.beginPath();
        ctx.arc(nodeX, nodeY, 3, 0, Math.PI * 2);
        ctx.fillStyle = isLight
          ? "rgba(29, 78, 216, 0.34)"
          : "rgba(56, 189, 248, 0.46)";
        ctx.fill();
        ctx.restore();
      });
    };

    const drawMotes = (time: number) => {
      motes.forEach((m) => {
        if (!prefersReducedMotion) {
          m.x += m.vx;
          m.y += m.vy;

          if (m.x < -12) m.x = canvas.width + 12;
          if (m.x > canvas.width + 12) m.x = -12;
          if (m.y < -12) m.y = canvas.height + 12;
          if (m.y > canvas.height + 12) m.y = -12;
        }

        const driftX = m.x + px * 32 * m.z;
        const driftY = m.y + py * 24 * m.z;
        const pulse = prefersReducedMotion
          ? 0
          : Math.sin(time * 0.0012 + m.phase) * 0.25;
        const alpha = Math.max(0.04, m.opacity * (1 + pulse));

        // Soft outer halo for near/larger dust motes
        if (m.radius > 1.7) {
          ctx.beginPath();
          ctx.arc(driftX, driftY, m.radius * 3.1, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${m.color}, ${alpha * 0.2})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(driftX, driftY, m.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${m.color}, ${alpha})`;
        ctx.fill();
      });
    };

    const renderFrame = (time: number) => {
      px += (targetPx - px) * 0.04;
      py += (targetPy - py) * 0.04;

      if (washCtx) {
        ctx.drawImage(washCanvas, 0, 0, canvas.width, canvas.height);
      } else {
        ctx.fillStyle = isLight ? "#f4f7fb" : "#0b0e13";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      drawDepthOrbs(time);
      drawMotes(time);
    };

    const animate = (time: number) => {
      const minInterval = canvas.width < 768 ? 40 : 22;
      if (time - lastFrameTime >= minInterval) {
        lastFrameTime = time;
        renderFrame(time);
      }
      animationId = requestAnimationFrame(animate);
    };

    const handlePointerMove = (event: PointerEvent) => {
      targetPx = (event.clientX / window.innerWidth - 0.5) * 2;
      targetPy = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleVisibilityChange = () => {
      if (document.hidden && animationId !== null) {
        cancelAnimationFrame(animationId);
        animationId = null;
      } else if (
        !document.hidden &&
        !prefersReducedMotion &&
        animationId === null
      ) {
        lastFrameTime = 0;
        animationId = requestAnimationFrame(animate);
      }
    };

    // Defer canvas allocation & animation until browser is idle so FCP/LCP stay instant
    const initAndStart = () => {
      resize();
      renderFrame(0);
      if (!prefersReducedMotion && !document.hidden && animationId === null) {
        lastFrameTime = 0;
        animationId = requestAnimationFrame(animate);
      }
    };

    const idleWindow = window as Window & {
      requestIdleCallback?: (
        callback: () => void,
        options?: { timeout: number }
      ) => number;
      cancelIdleCallback?: (handle: number) => void;
    };

    if (typeof idleWindow.requestIdleCallback === "function") {
      idleHandle = idleWindow.requestIdleCallback(initAndStart, { timeout: 500 });
    } else {
      timerHandle = setTimeout(initAndStart, 80);
    }

    if (!prefersReducedMotion) {
      document.addEventListener("visibilitychange", handleVisibilityChange);
      if (isFinePointer) {
        window.addEventListener("pointermove", handlePointerMove, {
          passive: true,
        });
      }
    }

    window.addEventListener("resize", resize, { passive: true });

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      const idleWindow = window as Window & {
        cancelIdleCallback?: (handle: number) => void;
      };
      if (idleHandle !== null && typeof idleWindow.cancelIdleCallback === "function") {
        idleWindow.cancelIdleCallback(idleHandle);
      }
      if (timerHandle !== null) {
        clearTimeout(timerHandle);
      }
      if (animationId !== null) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [isLight]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none bg-background"
    />
  );
}

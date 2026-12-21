"use client";

import {
  m,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";

interface TiltCard3DProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

export function TiltCard3D({
  children,
  className = "",
  maxTilt = 5,
}: TiltCard3DProps) {
  const [canTilt, setCanTilt] = useState(false);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useMotionValue(0);

  const smoothRotateX = useSpring(rotateX, { stiffness: 180, damping: 22 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 180, damping: 22 });
  const smoothGlareX = useSpring(glareX, { stiffness: 200, damping: 26 });
  const smoothGlareY = useSpring(glareY, { stiffness: 200, damping: 26 });
  const smoothGlareOpacity = useSpring(glareOpacity, {
    stiffness: 180,
    damping: 24,
  });

  const glareBackground = useMotionTemplate`radial-gradient(380px circle at ${smoothGlareX}% ${smoothGlareY}%, rgba(2, 132, 199, 0.12), transparent 62%)`;

  useEffect(() => {
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    setCanTilt(finePointer && !reducedMotion);
  }, []);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!canTilt) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rotateX.set((0.5 - py) * 2 * maxTilt);
    rotateY.set((px - 0.5) * 2 * maxTilt);
    glareX.set(px * 100);
    glareY.set(py * 100);
    glareOpacity.set(1);
  };

  const handlePointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    glareOpacity.set(0);
  };

  return (
    <div style={{ perspective: "1000px" }} className="h-full">
      <m.div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          canTilt
            ? {
                rotateX: smoothRotateX,
                rotateY: smoothRotateY,
                transformStyle: "preserve-3d",
              }
            : undefined
        }
        className={`relative h-full ${canTilt ? "will-change-transform" : ""} ${className}`}
      >
        {children}
        {canTilt && (
          <m.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit]"
            style={{
              background: glareBackground,
              opacity: smoothGlareOpacity,
            }}
          />
        )}
      </m.div>
    </div>
  );
}

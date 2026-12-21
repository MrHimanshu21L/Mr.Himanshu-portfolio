"use client";

import { m, useMotionValue, useSpring } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

interface Hero3DStageProps {
  imageSrc: string;
  imageAlt: string;
}

export function Hero3DStage({ imageSrc, imageAlt }: Hero3DStageProps) {
  const [canTilt, setCanTilt] = useState(false);

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothTiltX = useSpring(tiltX, { stiffness: 120, damping: 18 });
  const smoothTiltY = useSpring(tiltY, { stiffness: 120, damping: 18 });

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
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    tiltX.set(-py * 16);
    tiltY.set(px * 18);
  };

  const handlePointerLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: "1100px" }}
      className="relative flex items-center justify-center w-[390px] h-[390px] xl:w-[460px] xl:h-[460px]"
    >
      {/* Cool arctic studio backdrop halo (pure radial gradient — no GPU blur filter) */}
      <div
        aria-hidden="true"
        className="absolute w-[440px] h-[440px] xl:w-[540px] xl:h-[540px] rounded-full opacity-75 animate-pulse-glow pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 42% 40%, rgba(29, 78, 216, 0.22) 0%, rgba(2, 132, 199, 0.14) 38%, rgba(13, 148, 136, 0.08) 58%, transparent 74%)",
        }}
      />

      {/* Interactive 3D Stage */}
      <m.div
        style={
          canTilt
            ? {
                rotateX: smoothTiltX,
                rotateY: smoothTiltY,
                transformStyle: "preserve-3d",
              }
            : { transformStyle: "preserve-3d" }
        }
        className={`relative w-80 h-80 xl:w-[390px] xl:h-[390px] flex items-center justify-center preserve-3d ${
          canTilt ? "will-change-transform" : ""
        }`}
      >
        {/* 3D Orbital Ring A (Royal Cobalt) */}
        <div
          aria-hidden="true"
          className="orbit-ring-a pointer-events-none absolute inset-[-30px] xl:inset-[-36px] rounded-full border border-primary/40 shadow-[0_0_24px_rgba(29,78,216,0.16)]"
        >
          <span
            className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full shadow-lg"
            style={{
              background:
                "radial-gradient(circle at 32% 32%, #bfdbfe, #2563eb 58%, #1e3a8a 100%)",
            }}
          />
        </div>

        {/* 3D Orbital Ring B (Sky Azure & Ice Teal) */}
        <div
          aria-hidden="true"
          className="orbit-ring-b pointer-events-none absolute inset-[-48px] xl:inset-[-56px] rounded-full border border-secondary/35"
        >
          <span
            className="absolute top-1/2 -right-2 -translate-y-1/2 w-3.5 h-3.5 rounded-full shadow-md"
            style={{
              background:
                "radial-gradient(circle at 30% 30%, #bae6fd, #0284c7 62%, #0c4a6e 100%)",
            }}
          />
          <span
            className="absolute -bottom-1.5 left-1/3 w-2.5 h-2.5 rounded-full"
            style={{
              background:
                "radial-gradient(circle at 30% 30%, #99f6e4, #0d9488 64%, #115e59 100%)",
            }}
          />
        </div>

        {/* Sculptural Floating 3D Frosted Glass Cube */}
        <div
          aria-hidden="true"
          style={{ transform: "translateZ(-18px)" }}
          className="pointer-events-none absolute -top-10 -right-12 w-[60px] h-[60px] preserve-3d"
        >
          <div className="relative w-full h-full prism-cube-3d">
            <div className="cube-face" style={{ transform: "translateZ(30px)" }} />
            <div
              className="cube-face"
              style={{ transform: "rotateY(180deg) translateZ(30px)" }}
            />
            <div
              className="cube-face"
              style={{ transform: "rotateY(90deg) translateZ(30px)" }}
            />
            <div
              className="cube-face"
              style={{ transform: "rotateY(-90deg) translateZ(30px)" }}
            />
            <div
              className="cube-face"
              style={{ transform: "rotateX(90deg) translateZ(30px)" }}
            />
            <div
              className="cube-face"
              style={{ transform: "rotateX(-90deg) translateZ(30px)" }}
            />
          </div>
        </div>

        {/* Portrait Disk lifted forward in 3D space */}
        <div
          style={{ transform: "translateZ(34px)" }}
          className="relative z-20 w-72 h-72 xl:w-[356px] xl:h-[356px] rounded-full shadow-[0_28px_58px_-22px_rgba(15,23,42,0.34)]"
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary via-accent to-secondary animate-gradient p-[3px]">
            <div className="w-full h-full rounded-full bg-background" />
          </div>

          <div className="absolute inset-[7px] rounded-full overflow-hidden ring-1 ring-border">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              quality={85}
              sizes="(max-width: 1279px) 288px, 356px"
              className="object-cover object-center"
              priority
              fetchPriority="high"
            />
            {/* Subtle specular glass reflection */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.18) 0%, transparent 42%, rgba(15,23,42,0.14) 100%)",
              }}
            />
          </div>
        </div>

        {/* Floating Skill Badges at distinct 3D Z-depths */}
        <div
          style={{ transform: "translateZ(62px)" }}
          className="absolute -top-3 -left-6 z-30 glass-card px-4 py-2 text-sm font-medium whitespace-nowrap animate-float shadow-lg"
        >
          🤖 AI Engineer
        </div>

        <div
          style={{ transform: "translateZ(52px)", animationDelay: "1.1s" }}
          className="absolute top-16 -right-12 z-30 glass-card px-4 py-2 text-sm font-medium whitespace-nowrap animate-float shadow-lg"
        >
          🧠 Machine Learning
        </div>

        <div
          style={{ transform: "translateZ(68px)", animationDelay: "2.2s" }}
          className="absolute bottom-4 -left-10 z-30 glass-card px-4 py-2 text-sm font-medium whitespace-nowrap animate-float shadow-lg"
        >
          ⚡ Deep Learning
        </div>
      </m.div>
    </div>
  );
}

"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useTheme } from "@/contexts/ThemeContext";

const HOLD_DURATION_MS = 4000;

interface FlipAvatarProps {
  size?: number;
  priority?: boolean;
  showStatusBadge?: boolean;
  className?: string;
}

export default function FlipAvatar({
  size = 156,
  priority = false,
  showStatusBadge = false,
  className = "",
}: FlipAvatarProps) {
  const { theme, showRealPhoto, toggleRealPhoto } = useTheme();
  const isPro = theme === "pro";

  const [isHolding, setIsHolding] = useState(false);
  const [progress, setProgress] = useState(0); // 0..100
  const [justFlipped, setJustFlipped] = useState(false);

  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const completedHoldRef = useRef<boolean>(false);

  const stopHold = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setIsHolding(false);
    setProgress(0);
    completedHoldRef.current = false;
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const startHold = useCallback(() => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    completedHoldRef.current = false;
    setIsHolding(true);
    setProgress(0);
    startTimeRef.current = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTimeRef.current;
      const pct = Math.min(100, (elapsed / HOLD_DURATION_MS) * 100);
      setProgress(pct);

      if (elapsed >= HOLD_DURATION_MS && !completedHoldRef.current) {
        completedHoldRef.current = true;
        toggleRealPhoto();
        setIsHolding(false);
        setProgress(0);
        setJustFlipped(true);
        setTimeout(() => setJustFlipped(false), 1200);
        rafRef.current = null;
        return;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [toggleRealPhoto]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    startHold();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if ((e.key === "Enter" || e.key === " ") && !e.repeat) {
      e.preventDefault();
      startHold();
    }
  };

  const handleKeyUp = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      stopHold();
    }
  };

  const remainingSeconds = Math.max(
    0,
    ((HOLD_DURATION_MS * (1 - progress / 100)) / 1000)
  ).toFixed(1);

  const ringSize = size + 16;
  const radius = isPro ? ringSize / 2 - 4 : 0;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference * (1 - progress / 100);

  return (
    <div
      className={`relative select-none ${className}`}
      style={{ width: `${size}px`, height: `${size}px` }}
    >
      {/* Ambient glow behind avatar */}
      <div
        className="absolute -inset-2 pointer-events-none"
        style={{
          background: showRealPhoto
            ? "linear-gradient(135deg, rgba(0,245,255,0.35), rgba(57,255,20,0.22))"
            : "linear-gradient(135deg, rgba(139,92,246,0.35), rgba(0,245,255,0.22))",
          borderRadius: isPro ? "50%" : "14px",
          filter: "blur(10px)",
          transition: "all 0.4s ease",
        }}
      />

      {/* 4-second hold progress indicator */}
      {isHolding && (
        isPro ? (
          <svg
            width={ringSize}
            height={ringSize}
            viewBox={`0 0 ${ringSize} ${ringSize}`}
            className="absolute -top-2 -left-2 pointer-events-none z-20 -rotate-90"
          >
            <circle
              cx={ringSize / 2}
              cy={ringSize / 2}
              r={radius}
              fill="none"
              stroke="rgba(29, 78, 216, 0.2)"
              strokeWidth="4"
            />
            <circle
              cx={ringSize / 2}
              cy={ringSize / 2}
              r={radius}
              fill="none"
              stroke="#1d4ed8"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeOffset}
            />
          </svg>
        ) : (
          <div
            className="absolute -inset-2 pointer-events-none z-20"
            style={{
              borderRadius: "12px",
              padding: "3px",
              background: `conic-gradient(var(--gba-cyan) ${progress * 3.6}deg, rgba(139,92,246,0.2) 0deg)`,
              WebkitMask:
                "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              WebkitMaskComposite: "xor",
              maskComposite: "exclude",
            }}
          />
        )
      )}

      {/* Interactive 3D flip card container */}
      <div
        role="button"
        tabIndex={0}
        aria-label="Profile avatar. Press and hold for 4 seconds to flip between GBA avatar and real photo."
        onPointerDown={handlePointerDown}
        onPointerUp={stopHold}
        onPointerCancel={stopHold}
        onPointerLeave={stopHold}
        onKeyDown={handleKeyDown}
        onKeyUp={handleKeyUp}
        onContextMenu={(e) => e.preventDefault()}
        className="relative w-full h-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gba-cyan"
        style={{
          perspective: "1000px",
          touchAction: "none",
          WebkitTouchCallout: "none",
        }}
      >
        <motion.div
          animate={{
            rotateY: showRealPhoto ? 180 : 0,
            scale: isHolding ? 0.95 : justFlipped ? [1, 1.06, 1] : 1,
          }}
          transition={{
            rotateY: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
            scale: { duration: 0.25 },
          }}
          className="relative w-full h-full"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Front Face: GBA Avatar */}
          <div
            className="absolute inset-0 overflow-hidden border-4 border-gba-purple"
            style={{
              borderRadius: isPro ? "50%" : "10px",
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transition: "border-radius 0.4s ease",
              background: "var(--gba-dark)",
            }}
          >
            <Image
              src="/avatar.png"
              alt="Ishan Motghare GBA Avatar"
              fill
              sizes={`${size}px`}
              style={{ objectFit: "cover" }}
              draggable={false}
              priority={priority}
            />
          </div>

          {/* Back Face: Real Photo (icon.jpeg) */}
          <div
            className="absolute inset-0 overflow-hidden border-4 border-gba-cyan"
            style={{
              borderRadius: isPro ? "50%" : "10px",
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
              transition: "border-radius 0.4s ease",
              background: "var(--gba-dark)",
            }}
          >
            <Image
              src="/icon.jpeg"
              alt="Ishan Motghare Photo"
              fill
              sizes={`${size}px`}
              style={{ objectFit: "cover", objectPosition: "50% 20%" }}
              draggable={false}
              priority={priority}
            />
          </div>
        </motion.div>

        {/* Live Hold Countdown Overlay */}
        {isHolding && (
          <div
            className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10"
            style={{
              borderRadius: isPro ? "50%" : "10px",
              background: "rgba(6, 6, 12, 0.62)",
              backdropFilter: "blur(2px)",
            }}
          >
            <span className="font-pixel text-[11px] text-white tracking-wide">
              {remainingSeconds}s
            </span>
            <span className="font-body text-[11px] font-semibold text-gba-cyan mt-1">
              HOLDING...
            </span>
          </div>
        )}
      </div>

      {/* Bottom-right status / level badge */}
      {showStatusBadge && !isPro && (
        <div className="absolute -bottom-2.5 -right-2.5 hud-element font-pixel text-[9px] text-gba-gold z-20 pointer-events-none">
          {showRealPhoto ? "REAL" : "LVL 3"}
        </div>
      )}
    </div>
  );
}

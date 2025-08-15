"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import * as React from "react";

type HeroBackgroundProps = {
  intensity?: "low" | "medium" | "high";
};

export function HeroBackground({ intensity = "high" }: HeroBackgroundProps) {
  const { scrollY } = useScroll();
  const parallaxY1 = useTransform(scrollY, [0, 600], [0, -40]);
  const parallaxY2 = useTransform(scrollY, [0, 600], [0, -20]);

  // Avoid SSR/client mismatches by only generating randomized particles after mount
  const [hasMounted, setHasMounted] = React.useState(false);
  React.useEffect(() => setHasMounted(true), []);

  const particleCount = hasMounted
    ? intensity === "high"
      ? 26
      : intensity === "medium"
      ? 16
      : 10
    : 0;
  const particles = React.useMemo(
    () =>
      Array.from({ length: particleCount }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() * 2 + 1,
        duration: Math.random() * 6 + 6,
        delay: Math.random() * 4,
        driftX: (Math.random() - 0.5) * 20,
        driftY: (Math.random() - 0.5) * 20,
      })),
    [particleCount]
  );

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Big floating gradient blobs */}
      <motion.div
        className="absolute -top-24 -left-24 h-[28rem] w-[28rem] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, hsl(var(--primary)/0.35), transparent 70%)",
          y: parallaxY1,
        }}
        animate={{
          scale: [1, 1.15, 0.95, 1],
          rotate: [0, 10, -8, 0],
          x: [0, 20, -10, 0],
          y: [0, 10, -8, 0],
        }}
        transition={{ duration: 24, ease: "easeInOut", repeat: Infinity }}
      />

      <motion.div
        className="absolute -bottom-28 -right-24 h-[30rem] w-[30rem] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, hsl(var(--accent)/0.35), transparent 70%)",
          y: parallaxY2,
        }}
        animate={{
          scale: [1, 0.95, 1.1, 1],
          rotate: [0, -12, 6, 0],
          x: [0, -18, 12, 0],
          y: [0, -10, 6, 0],
        }}
        transition={{ duration: 28, ease: "easeInOut", repeat: Infinity }}
      />

      {/* Soft conic glow ring */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[36rem] w-[36rem] rounded-full opacity-40"
        style={{
          background:
            "conic-gradient(from 180deg, hsl(var(--primary)/0.15), hsl(var(--accent)/0.15), hsl(var(--primary)/0.15))",
          filter: "blur(40px)",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 60, ease: "linear", repeat: Infinity }}
      />

      {/* Floating particles */}
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-white/30 will-change-transform"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            boxShadow: "0 0 12px 2px rgba(255,255,255,0.15)",
            filter: "saturate(80%)",
          }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: [0, 1, 0.6, 0], y: [0, -60 - p.driftY, -120 - p.driftY], x: [0, p.driftX, -p.driftX] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}


"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export function ParallaxBackdrop() {
  const { scrollY } = useScroll();
  const ySlow = useTransform(scrollY, [0, 1000], [0, -40]);
  const ySlower = useTransform(scrollY, [0, 1000], [0, -20]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        className="absolute -left-20 top-10 h-[28rem] w-[28rem] rounded-full blur-3xl"
        style={{
          y: ySlow,
          background:
            "radial-gradient(closest-side, hsl(var(--primary)/0.18), transparent 70%)",
        }}
        animate={{ scale: [1, 1.05, 0.98, 1], rotate: [0, 8, -6, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-24 bottom-10 h-[30rem] w-[30rem] rounded-full blur-3xl"
        style={{
          y: ySlower,
          background:
            "radial-gradient(closest-side, hsl(var(--accent)/0.16), transparent 70%)",
        }}
        animate={{ scale: [1, 0.97, 1.07, 1], rotate: [0, -10, 6, 0] }}
        transition={{ duration: 34, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}


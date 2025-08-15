"use client";

import { motion, useAnimation, useInView } from "framer-motion";
import * as React from "react";

type RevealProps = {
  children: React.ReactNode;
  delay?: number;
  yOffset?: number;
  once?: boolean;
  className?: string;
};

export function Reveal({
  children,
  delay = 0,
  yOffset = 20,
  once = true,
  className,
}: RevealProps) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const controls = useAnimation();
  const inView = useInView(ref, { once, margin: "-10% 0px -10% 0px" });

  React.useEffect(() => {
    if (inView) {
      controls.start({ opacity: 1, y: 0, transition: { duration: 0.5, delay } });
    }
  }, [controls, inView, delay]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: yOffset }}
      animate={controls}
      className={className}
    >
      {children}
    </motion.div>
  );
}


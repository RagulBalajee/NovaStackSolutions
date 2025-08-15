"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import * as React from "react";

interface AnimatedImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
  dataAiHint?: string;
}

export function AnimatedImage({ 
  src, 
  alt, 
  width, 
  height, 
  className, 
  priority,
  dataAiHint 
}: AnimatedImageProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.05, 1]);

  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden rounded-2xl ${className}`}
      style={{ y, scale }}
      whileHover={{
        scale: 1.05,
        transition: { duration: 0.3, ease: "easeOut" },
      }}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className="w-full h-auto transition-transform duration-700 hover:scale-110"
        priority={priority}
        data-ai-hint={dataAiHint}
      />
      <motion.div
        className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 hover:opacity-100"
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
}

"use client";

import { motion, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Zap, Target } from "lucide-react";
import Link from "next/link";
import * as React from "react";

interface CreativeCTAProps {
  title: string;
  subtitle: string;
  primaryButton: {
    text: string;
    href: string;
  };
  secondaryButton?: {
    text: string;
    href: string;
  };
  className?: string;
}

export function CreativeCTA({ 
  title, 
  subtitle, 
  primaryButton, 
  secondaryButton, 
  className 
}: CreativeCTAProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-20% 0px" });

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      {/* Background with animated elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50" />
      
      {/* Animated background shapes */}
      <motion.div
        className="absolute top-0 left-0 w-full h-full"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 1 }}
      >
        {/* Floating geometric shapes */}
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 border-2 border-blue-300/30 rounded-full"
          animate={{
            rotate: 360,
            scale: [1, 1.2, 1],
            x: [0, 20, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        
        <motion.div
          className="absolute bottom-20 right-10 w-24 h-24 bg-gradient-to-r from-purple-300/20 to-pink-300/20 rounded-lg"
          animate={{
            rotate: -360,
            y: [0, -30, 0],
            scale: [1, 0.8, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        <motion.div
          className="absolute top-1/2 left-1/4 w-20 h-20 border-2 border-green-300/30 transform rotate-45"
          animate={{
            rotate: [0, 180, 360],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 container mx-auto px-4 py-20 text-center">
        <motion.div
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Icon */}
          <motion.div
            className="w-20 h-20 mx-auto mb-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-2xl"
            initial={{ scale: 0, rotate: -180 }}
            animate={isInView ? { scale: 1, rotate: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
            whileHover={{ 
              scale: 1.1, 
              rotate: 5,
              boxShadow: "0 25px 50px rgba(59, 130, 246, 0.3)"
            }}
          >
            <Target className="w-10 h-10 text-white" />
          </motion.div>

          {/* Title */}
          <motion.h2
            className="text-4xl md:text-6xl font-bold font-headline mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              {title}
            </span>
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {subtitle}
          </motion.p>

          {/* Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button size="lg" asChild className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transform transition-all duration-300 px-8 py-4 text-lg">
                <Link href={primaryButton.href}>
                  {primaryButton.text} 
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </motion.div>

            {secondaryButton && (
              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button size="lg" variant="outline" asChild className="border-2 border-gray-300 text-gray-700 hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 transition-all duration-300 px-8 py-4 text-lg">
                  <Link href={secondaryButton.href}>
                    {secondaryButton.text}
                  </Link>
                </Button>
              </motion.div>
            )}
          </motion.div>

          {/* Decorative elements */}
          <motion.div
            className="flex justify-center mt-16 space-x-8"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <motion.div
              className="flex items-center gap-2 text-gray-500"
              whileHover={{ scale: 1.1, color: "#3B82F6" }}
              transition={{ duration: 0.3 }}
            >
              <Sparkles className="w-5 h-5" />
              <span className="text-sm font-medium">Innovation</span>
            </motion.div>
            
            <motion.div
              className="flex items-center gap-2 text-gray-500"
              whileHover={{ scale: 1.1, color: "#8B5CF6" }}
              transition={{ duration: 0.3 }}
            >
              <Zap className="w-5 h-5" />
              <span className="text-sm font-medium">Speed</span>
            </motion.div>
            
            <motion.div
              className="flex items-center gap-2 text-gray-500"
              whileHover={{ scale: 1.1, color: "#EC4899" }}
              transition={{ duration: 0.3 }}
            >
              <Target className="w-5 h-5" />
              <span className="text-sm font-medium">Precision</span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

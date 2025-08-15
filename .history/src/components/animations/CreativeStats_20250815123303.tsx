"use client";

import { motion, useInView } from "framer-motion";
import * as React from "react";

interface StatItem {
  number: number;
  label: string;
  icon: React.ComponentType<{ className?: string; size?: number }>;
  color: string;
}

interface CreativeStatsProps {
  stats: StatItem[];
  className?: string;
}

export function CreativeStats({ stats, className }: CreativeStatsProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-20% 0px" });

  return (
    <div ref={ref} className={`grid grid-cols-2 md:grid-cols-4 gap-8 ${className}`}>
      {stats.map((stat, index) => (
        <motion.div
          key={index}
          className="text-center group"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: index * 0.1, duration: 0.5 }}
        >
          <motion.div
            className={`w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300`}
            whileHover={{ 
              scale: 1.1, 
              rotate: 5,
              boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
            }}
          >
            <stat.icon className="text-white" size={32} />
          </motion.div>
          
          <motion.div
            className="text-4xl md:text-5xl font-bold text-gray-800 mb-2"
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ delay: index * 0.1 + 0.3, duration: 0.5, type: "spring" }}
          >
            <CountUpNumber end={stat.number} />
          </motion.div>
          
          <motion.p
            className="text-gray-600 font-medium"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: index * 0.1 + 0.5, duration: 0.5 }}
          >
            {stat.label}
          </motion.p>
        </motion.div>
      ))}
    </div>
  );
}

function CountUpNumber({ end }: { end: number }) {
  const [count, setCount] = React.useState(0);
  const [isAnimating, setIsAnimating] = React.useState(false);

  React.useEffect(() => {
    if (!isAnimating) {
      setIsAnimating(true);
      let start = 0;
      const increment = end / 60; // 60 steps for smooth animation
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          setIsAnimating(false);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 33); // ~30fps

      return () => clearInterval(timer);
    }
  }, [end, isAnimating]);

  return <span>{count}</span>;
}

// Creative timeline component
export function CreativeTimeline({ items }: { items: Array<{ year: string; title: string; description: string }> }) {
  return (
    <div className="relative">
      {/* Timeline line */}
      <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500" />
      
      {items.map((item, index) => (
        <motion.div
          key={index}
          className={`flex items-center mb-12 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
          initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: index * 0.2 }}
          viewport={{ once: true }}
        >
          {/* Timeline dot */}
          <div className="relative z-10">
            <motion.div
              className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full shadow-lg"
              whileHover={{ scale: 1.3 }}
              transition={{ duration: 0.3 }}
            />
          </div>
          
          {/* Content */}
          <div className={`w-5/12 ${index % 2 === 0 ? 'mr-8 text-right' : 'ml-8 text-left'}`}>
            <motion.div
              className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200 hover:border-blue-300 transition-all duration-300"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
              }}
            >
              <div className="text-2xl font-bold text-blue-600 mb-2">{item.year}</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.description}</p>
            </motion.div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

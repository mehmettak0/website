"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface LanguageBarProps {
  language: string;
  level: string;
  percentage: number;
  delay?: number;
}

export default function LanguageBar({
  language,
  level,
  percentage,
  delay = 0,
}: LanguageBarProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div ref={ref} className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="text-[#e6edf3] text-sm font-medium">{language}</span>
        <span className="text-[#8b949e] text-xs">{level}</span>
      </div>
      <div className="h-1.5 bg-[#21262d] rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${percentage}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay, ease: [0.25, 0.4, 0.25, 1] }}
          className="h-full rounded-full bg-gradient-to-r from-[#58a6ff] to-[#bc8cff]"
        />
      </div>
    </div>
  );
}

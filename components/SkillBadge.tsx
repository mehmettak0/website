"use client";

import { motion } from "framer-motion";

interface SkillBadgeProps {
  name: string;
  delay?: number;
}

export default function SkillBadge({ name, delay = 0 }: SkillBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay }}
      whileHover={{ scale: 1.05, y: -2 }}
      className="flex items-center px-4 py-2.5 rounded-xl border border-[#30363d] bg-[#21262d] text-[#e6edf3] hover:border-[#58a6ff]/60 hover:text-[#58a6ff] hover:bg-[#58a6ff]/5 cursor-default transition-all duration-200"
    >
      <span className="text-sm font-medium">{name}</span>
    </motion.div>
  );
}

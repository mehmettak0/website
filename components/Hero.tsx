"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import dynamic from "next/dynamic";

const ParticlesBackground = dynamic(() => import("./Particles"), {
  ssr: false,
});

const titles = [
  "Computer Engineer",
  "Backend Developer",
  "Distributed Systems",
  "Microservices",
  "AI Enthusiast",
];

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentTitle = titles[titleIndex];
    const speed = isDeleting ? 50 : 90;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentTitle.length) {
          setDisplayText(currentTitle.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(currentTitle.slice(0, displayText.length - 1));
        } else {
          setIsDeleting(false);
          setTitleIndex((i) => (i + 1) % titles.length);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, titleIndex]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Particles */}
      <ParticlesBackground />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d1117]/20 via-transparent to-[#0d1117]" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Profile Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-8"
        >
          <div className="relative">
            <div className="w-28 h-28 rounded-full ring-2 ring-[#58a6ff]/40 ring-offset-4 ring-offset-[#0d1117] overflow-hidden bg-[#21262d]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/profile.jpg"
                alt="Mehmet Ak"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-[#3fb950] border-2 border-[#0d1117]" />
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl sm:text-7xl font-bold text-[#e6edf3] mb-4 tracking-tight"
        >
          Mehmet{" "}
          <span className="gradient-text">
            Ak
          </span>
        </motion.h1>

        {/* Typing title */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-xl sm:text-2xl text-[#58a6ff] font-mono mb-6 h-8 flex items-center justify-center"
        >
          <span>{displayText}</span>
          <span className="ml-0.5 inline-block w-0.5 h-6 bg-[#58a6ff] animate-pulse" />
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-[#8b949e] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-10"
        >
          .NET ve C# ile mikroservis mimarileri üzerinde backend geliştirme
          yapan Software Developer. Clean Architecture, CQRS ve AI tooling
          konularında çalışıyorum.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("about")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-8 py-3 rounded-full bg-[#58a6ff] text-[#0d1117] font-semibold text-sm hover:bg-[#79b8ff] transition-all duration-200 shadow-lg shadow-[#58a6ff]/20 hover:shadow-[#58a6ff]/30 hover:scale-105"
          >
            Hakkımda
          </a>
          <a
            href="https://www.linkedin.com/in/mehmetak1/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 rounded-full border border-[#30363d] text-[#e6edf3] font-semibold text-sm hover:border-[#58a6ff] hover:text-[#58a6ff] hover:bg-[#58a6ff]/5 transition-all duration-200"
          >
            LinkedIn
          </a>
          <Link
            href="/blog"
            className="px-8 py-3 rounded-full border border-[#30363d] text-[#8b949e] font-semibold text-sm hover:border-[#bc8cff] hover:text-[#bc8cff] hover:bg-[#bc8cff]/5 transition-all duration-200"
          >
            Blog
          </Link>
        </motion.div>

        {/* Tech Stack Quick View */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-3"
        >
          {[".NET", "C#", "Clean Architecture", "CQRS", "RabbitMQ", "Azure"].map(
            (tech) => (
              <span
                key={tech}
                className="px-3 py-1 text-xs rounded-md bg-[#161b22] border border-[#30363d] text-[#8b949e] hover:border-[#58a6ff]/50 hover:text-[#58a6ff] transition-all duration-200 cursor-default"
              >
                {tech}
              </span>
            )
          )}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#8b949e] text-xs"
      >
        <span>Aşağı kaydır</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-4 h-4"
        >
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M2 5l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}

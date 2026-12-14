"use client";

import React from "react";
import { motion } from "framer-motion";
import HeroProfile from "./HeroProfile";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-black px-6 text-center text-white">
      {/* Big pixel name — sits above portrait */}
      <motion.h1
        className="pointer-events-none z-0 font-display text-5xl font-bold uppercase leading-none tracking-tight md:text-7xl lg:text-8xl xl:text-9xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        Muhammad Dzikri
        <br />
        <span className="text-white/70">Azkia Ridwani</span>
      </motion.h1>

      {/* ASCII Portrait — overlaps slightly with name */}
      <motion.div
        className="relative z-10 -mt-6 md:-mt-10"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.15, ease: "easeOut" }}
      >
        <HeroProfile />
      </motion.div>

      {/* Tagline below portrait */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
        className="relative z-10 mt-8 max-w-2xl mx-auto px-4"
      >
        <h2 className="text-xl md:text-2xl font-medium text-white mb-3">
          Web Developer / Frontend Engineer
        </h2>
        <p className="text-lg md:text-xl text-neutral-400 mb-4">
          I build clean, responsive websites and practical web applications.
        </p>
        <p className="text-base text-neutral-500 mb-6">
          Student at Universitas Negeri Surabaya
        </p>
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-green-500/30 bg-green-500/10 text-xs font-mono text-green-400 tracking-wide">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
          Open for Web Developer Internship
        </div>
      </motion.div>
    </section>
  );
}

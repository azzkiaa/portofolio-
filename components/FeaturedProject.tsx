"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { featuredProject } from "../data/projects";

export default function FeaturedProject() {
  return (
    <section className="max-w-3xl mx-auto px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative p-1 rounded-2xl bg-gradient-to-b from-white/10 to-transparent"
      >
        <div className="bg-neutral-950 rounded-xl p-6 md:p-10 border border-white/5 relative overflow-hidden">
          {/* Subtle glow effect */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/[0.02] rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

          <div className="relative z-10">
            <h2 className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-6 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
              Featured Project
            </h2>

            <h3 className="text-3xl md:text-4xl font-bold text-white mb-8 tracking-tight">
              {featuredProject.title}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div>
                <h4 className="text-sm font-semibold text-white mb-2">Problem</h4>
                <p className="text-neutral-400 text-sm leading-relaxed">{featuredProject.problem}</p>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white mb-2">Solution</h4>
                <p className="text-neutral-400 text-sm leading-relaxed">{featuredProject.solution}</p>
              </div>
            </div>

            <div className="mb-8">
              <h4 className="text-sm font-semibold text-white mb-2">What I learned</h4>
              <p className="text-neutral-400 text-sm leading-relaxed">{featuredProject.learned}</p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 mt-8 pt-8 border-t border-white/10">
              <div className="flex flex-wrap gap-3">
                {featuredProject.tech.map((tech, i) => (
                  <span key={i} className="px-3 py-1 bg-white/5 rounded-full text-xs text-neutral-300 font-mono">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={featuredProject.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/15 text-xs text-neutral-300 hover:text-white hover:border-white transition-colors"
                >
                  <FolderGit2 className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
                {featuredProject.demoLink && featuredProject.demoLink !== "#" && (
                  <a
                    href={featuredProject.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-white/15 text-xs text-neutral-300 hover:text-white hover:border-white transition-colors"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

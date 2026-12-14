"use client";

import { motion } from "framer-motion";
import { projects } from "../data/projects";
import { ArrowUpRight, FolderGit2 } from "lucide-react";

export default function Projects() {
  return (
    <section className="max-w-3xl mx-auto px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-2xl font-bold tracking-tight mb-2">Projects</h2>
        <p className="text-sm text-neutral-500 mb-8">
          Selected web applications, dashboards, and full-stack projects from my GitHub.
        </p>
        
        <div className="space-y-4">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 border border-white/10 bg-neutral-950 hover:bg-neutral-900 transition-colors rounded-xl overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="flex-1 relative z-10">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                  <span className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                    project.status === "Completed" ? "border-green-500/30 text-green-400 bg-green-500/10" :
                    project.status === "In Progress" ? "border-amber-500/30 text-amber-400 bg-amber-500/10" :
                    "border-neutral-500/30 text-neutral-400 bg-neutral-500/10"
                  }`}>
                    {project.status}
                  </span>
                </div>
                <p className="text-neutral-400 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="text-xs text-neutral-500">
                      {tech}{i < project.tech.length - 1 ? " • " : ""}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="relative z-10 flex flex-wrap md:flex-col items-start md:items-end gap-2.5 shrink-0">
                <a 
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`View ${project.title} on GitHub`}
                  aria-label={`View ${project.title} on GitHub`}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-white/10 text-xs text-neutral-300 hover:text-white hover:border-white transition-colors group/btn"
                >
                  <FolderGit2 className="w-3.5 h-3.5 group-hover/btn:scale-110 transition-transform" />
                  <span>GitHub</span>
                </a>
                {project.demoLink && project.demoLink !== "#" && (
                  <a 
                    href={project.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Open ${project.title} live demo`}
                    aria-label={`Open ${project.title} live demo`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/10 text-xs text-neutral-300 hover:text-white hover:border-white transition-colors group/btn"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:scale-110 transition-transform" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

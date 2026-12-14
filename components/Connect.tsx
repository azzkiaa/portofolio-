"use client";

import { motion } from "framer-motion";
import { links } from "../data/links";

export default function Connect() {
  return (
    <section className="max-w-3xl mx-auto px-4 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Let&apos;s Connect</h2>
        <p className="text-neutral-400 max-w-lg mx-auto mb-12 text-lg">
          Looking for a Web Developer Intern or have a web project in mind? Let&apos;s build something clean and impactful.
        </p>

        <div className="flex flex-wrap justify-center gap-6 text-sm uppercase tracking-widest font-medium">
          <a href={links.github} target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-white transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-px after:bg-white after:origin-bottom-right after:scale-x-0 hover:after:origin-bottom-left hover:after:scale-x-100 after:transition-transform after:duration-300">
            GitHub
          </a>
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-white transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-px after:bg-white after:origin-bottom-right after:scale-x-0 hover:after:origin-bottom-left hover:after:scale-x-100 after:transition-transform after:duration-300">
            LinkedIn
          </a>
          <a href={links.instagram} target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-white transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-px after:bg-white after:origin-bottom-right after:scale-x-0 hover:after:origin-bottom-left hover:after:scale-x-100 after:transition-transform after:duration-300">
            Instagram
          </a>
          <a href={links.email} className="text-neutral-500 hover:text-white transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-px after:bg-white after:origin-bottom-right after:scale-x-0 hover:after:origin-bottom-left hover:after:scale-x-100 after:transition-transform after:duration-300">
            Email
          </a>
          <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-white transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-px after:bg-white after:origin-bottom-right after:scale-x-0 hover:after:origin-bottom-left hover:after:scale-x-100 after:transition-transform after:duration-300">
            WhatsApp
          </a>
        </div>
        
        <div className="mt-16">
          <a 
            href={links.cv} 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-neutral-200 transition-colors"
          >
            Download CV
          </a>
        </div>
      </motion.div>
    </section>
  );
}

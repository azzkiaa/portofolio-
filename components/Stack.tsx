"use client";

import { motion } from "framer-motion";
import { stack } from "../data/stack";

export default function Stack() {
  return (
    <section className="max-w-3xl mx-auto px-4 py-16 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-sm uppercase tracking-widest text-neutral-500 font-medium mb-8">
          Tools I use
        </h2>
        
        <div className="flex flex-wrap justify-center gap-3">
          {stack.map((item, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="px-4 py-2 border border-white/[0.08] rounded-full text-sm text-neutral-300 hover:text-white hover:border-white/30 transition-colors bg-white/[0.02]"
            >
              {item}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

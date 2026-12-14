"use client";

import { motion } from "framer-motion";

const statusItems = [
  "Student at Universitas Negeri Surabaya",
  "Building with React, Next.js, and TypeScript",
  "Developing real-world web applications & dashboards",
  "Integrating REST APIs, Firebase, and Supabase",
  "Improving responsive UI/UX and web accessibility",
  "Practicing component architecture & Git workflows",
  "Actively seeking Web Developer / Frontend Internship",
  "Ready to contribute in an agile engineering team",
];

export default function Currently() {
  return (
    <section className="max-w-3xl mx-auto px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-4 mb-8">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <h2 className="text-2xl font-bold tracking-tight">Currently</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {statusItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-white/[0.02] border border-white/[0.05] p-4 rounded-lg hover:bg-white/[0.05] transition-colors"
            >
              <p className="text-neutral-300 text-sm md:text-base">{item}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

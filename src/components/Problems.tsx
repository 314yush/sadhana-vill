"use client";

import { motion } from "framer-motion";
import { PROBLEMS } from "@/lib/constants";

export default function Problems() {
  return (
    <section
      className="relative overflow-hidden bg-section-cream py-16 lg:py-20"
      aria-labelledby="problems-heading"
    >
      <div className="grain-overlay" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 lg:px-8">
        <h2
          id="problems-heading"
          className="font-heading text-2xl font-semibold text-charcoal sm:text-3xl"
        >
          Sadhana focuses on Major problems faced by Indian Rurals like:
        </h2>

        <ul className="mt-10 space-y-6">
          {PROBLEMS.map((problem, i) => (
            <motion.li
              key={problem}
              initial={{ opacity: 1, x: 0 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex gap-4"
            >
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-terracotta" />
              <span className="text-lg leading-relaxed text-charcoal-muted">
                {problem}
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

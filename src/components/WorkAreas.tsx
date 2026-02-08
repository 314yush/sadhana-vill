"use client";

import { motion } from "framer-motion";
import { WORK_AREAS } from "@/lib/constants";

const container = {
  hidden: { opacity: 1 },
  visible: () => ({
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  }),
};

const item = {
  hidden: { opacity: 1, y: 0 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function WorkAreas() {
  return (
    <section
      id="work"
      className="relative overflow-hidden bg-section-mint py-16 lg:py-24 bg-blobs"
      aria-labelledby="work-heading"
    >
      <div className="grain-overlay" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 lg:px-8">
        <motion.h2
          id="work-heading"
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-3xl font-semibold text-charcoal sm:text-4xl"
        >
          Major Areas Of Work
        </motion.h2>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {WORK_AREAS.map((area) => (
            <motion.article
              key={area.id}
              variants={item}
              className="group rounded-2xl bg-cream p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <h3 className="font-heading text-xl font-semibold text-forest">
                {area.title}
              </h3>
              <p className="mt-4 leading-relaxed text-charcoal-muted">
                {area.description}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

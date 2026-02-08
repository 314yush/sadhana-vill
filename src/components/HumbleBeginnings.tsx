"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { HISTORY } from "@/lib/constants";

export default function HumbleBeginnings() {
  return (
    <section
      className="relative overflow-hidden bg-section-peach py-16 lg:py-24 bg-blobs"
      aria-labelledby="history-heading"
    >
      <div className="grain-overlay" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 lg:items-center">
          <motion.div
            initial={{ opacity: 1, x: 0 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-2xl shadow-xl"
          >
            <Image
              src={HISTORY.image}
              alt="Sadhana Village history - working since 1994"
              width={800}
              height={500}
              className="h-auto w-full object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              unoptimized
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 1, x: 0 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2
              id="history-heading"
              className="font-heading text-3xl font-semibold text-charcoal sm:text-4xl"
            >
              {HISTORY.title}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-charcoal-muted">
              {HISTORY.description}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

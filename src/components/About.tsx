"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ABOUT } from "@/lib/constants";

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-section-cream py-16 lg:py-24 bg-blobs"
      aria-labelledby="about-heading"
    >
      <div className="grain-overlay" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 lg:items-center">
          <motion.div
            initial={{ opacity: 1, x: 0 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="order-2 lg:order-1"
          >
            <h2
              id="about-heading"
              className="font-heading text-3xl font-semibold text-charcoal sm:text-4xl"
            >
              {ABOUT.title}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-charcoal-muted">
              {ABOUT.description}
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 1, x: 0 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative order-1 lg:order-2"
          >
            <div className="relative overflow-hidden rounded-2xl shadow-xl">
              <Image
                src={ABOUT.donationImage}
                alt="Sadhana Village - Supporting our cause"
                width={800}
                height={500}
                className="h-auto w-full object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                unoptimized
              />
              <div className="absolute inset-0 rounded-2xl ring-2 ring-inset ring-forest/5" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

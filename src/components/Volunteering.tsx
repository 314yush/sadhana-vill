"use client";

import { motion } from "framer-motion";
import { VOLUNTEERING } from "@/lib/constants";

export default function Volunteering() {
  return (
    <section
      id="volunteer"
      className="relative overflow-hidden bg-section-mint py-16 lg:py-24 bg-blobs"
      aria-labelledby="volunteer-heading"
    >
      <div className="grain-overlay" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 lg:px-8">
        <h2
          id="volunteer-heading"
          className="font-heading text-3xl font-semibold text-charcoal sm:text-4xl"
        >
          {VOLUNTEERING.title}
        </h2>

        <p className="mt-8 max-w-3xl text-lg leading-relaxed text-charcoal-muted">
          {VOLUNTEERING.description}
        </p>

        <h3 className="mt-12 font-heading text-xl font-semibold text-charcoal">
          The below is what we are looking for
        </h3>

        <div className="mt-8 space-y-6">
          {VOLUNTEERING.roles.map((role, i) => (
            <motion.article
              key={role.title}
              initial={{ opacity: 1, x: 0 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-xl bg-cream p-6 shadow-sm"
            >
              <h4 className="font-heading text-lg font-semibold text-forest">
                {role.title}
              </h4>
              <p className="mt-2 leading-relaxed text-charcoal-muted">
                {role.description}
              </p>
            </motion.article>
          ))}
        </div>

        <div className="mt-12">
          <a
            href={VOLUNTEERING.applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full bg-terracotta px-8 py-4 font-semibold text-white transition-colors hover:bg-terracotta/90"
          >
            Apply Now!
          </a>
        </div>
      </div>
    </section>
  );
}

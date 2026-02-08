"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  GALLERY_IMAGES,
  GALLERY_CATEGORIES,
} from "@/lib/constants";

type Category = (typeof GALLERY_CATEGORIES)[number];

export default function Gallery() {
  const [category, setCategory] = useState<Category>("All");
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const filteredImages =
    category === "All"
      ? GALLERY_IMAGES
      : GALLERY_IMAGES.filter((img) => img.category === category);

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-section-peach py-16 lg:py-24 bg-blobs"
      aria-labelledby="gallery-heading"
    >
      <div className="grain-overlay" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 lg:px-8">
        <h2
          id="gallery-heading"
          className="font-heading text-3xl font-semibold text-charcoal sm:text-4xl"
        >
          Glimpses of the campus
        </h2>

        <div className="mt-8 flex flex-wrap gap-2" role="tablist">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={category === cat}
              onClick={() => setCategory(cat)}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all ${
                category === cat
                  ? "bg-forest text-white"
                  : "bg-cream-dark text-charcoal-muted hover:bg-cream-dark hover:text-charcoal"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((img, i) => (
              <motion.button
                key={img.src}
                layout
                initial={{ opacity: 1, scale: 1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: i * 0.03 }}
                onClick={() => setLightboxImage(img.src)}
                className="group relative aspect-[4/3] overflow-hidden rounded-xl focus:outline-none focus:ring-2 focus:ring-forest focus:ring-offset-2"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  unoptimized
                />
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/90 p-4"
            onClick={() => setLightboxImage(null)}
          >
            <button
              type="button"
              className="absolute right-4 top-4 text-white/80 hover:text-white"
              onClick={() => setLightboxImage(null)}
              aria-label="Close"
            >
              <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <motion.img
              src={lightboxImage}
              alt="Gallery"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="max-h-[90vh] max-w-full rounded-lg object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

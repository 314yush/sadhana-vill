"use client";

const INSTAGRAM_URL = "https://www.instagram.com/17841406067693286/";

export default function StayUpdated() {
  return (
    <section
      className="relative overflow-hidden bg-section-warm py-12 bg-blobs"
      aria-labelledby="stay-updated-heading"
    >
      <div className="grain-overlay" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 text-center lg:px-8">
        <h2
          id="stay-updated-heading"
          className="font-heading text-2xl font-semibold text-charcoal"
        >
          Stay Up to date with Sadhana
        </h2>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block rounded-full bg-forest px-8 py-3 font-medium text-white transition-colors hover:bg-forest-light"
        >
          Follow on Instagram
        </a>
      </div>
    </section>
  );
}

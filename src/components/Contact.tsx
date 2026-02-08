"use client";
import { VISIT, LOCATIONS } from "@/lib/constants";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-section-warm py-16 lg:py-24 bg-blobs"
      aria-labelledby="contact-heading"
    >
      <div className="grain-overlay" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 lg:px-8">
        <h2
          id="contact-heading"
          className="font-heading text-3xl font-semibold text-charcoal sm:text-4xl"
        >
          {VISIT.title}
        </h2>
        <p className="mt-4 text-lg text-charcoal-muted">
          {VISIT.description}
        </p>

        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          {LOCATIONS.map((location) => (
            <article
              key={location.name}
              className="rounded-2xl bg-cream p-6 shadow-sm lg:p-8"
            >
              <h3 className="font-heading text-xl font-semibold text-forest">
                {location.name}
              </h3>
              <ul className="mt-4 space-y-2 text-charcoal-muted">
                <li>
                  <a
                    href={`tel:${location.phone.replace(/\s/g, "")}`}
                    className="hover:text-forest"
                  >
                    {location.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${location.email}`}
                    className="hover:text-forest"
                  >
                    {location.email}
                  </a>
                </li>
                <li className="max-w-md">{location.address}</li>
              </ul>
              <div className="mt-6 aspect-video overflow-hidden rounded-xl">
                <iframe
                  src={location.mapUrl}
                  title={`Map to ${location.name}`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

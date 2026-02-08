"use client";

import Link from "next/link";
import { SITE } from "@/lib/constants";

export default function Hero() {
  return (
    <section
      className="relative min-h-[85vh] overflow-hidden"
      style={{ backgroundColor: "#1a1816" }}
      aria-labelledby="hero-heading"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${SITE.heroImage})`,
        }}
      />
      {/* Dark overlay - ensures readable text even when image fails or is bright */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: "rgba(26, 24, 22, 0.85)" }}
      />

      {/* Content */}
      <div className="relative z-10 flex min-h-[85vh] flex-col items-center justify-center px-4 text-center">
        <h1
          id="hero-heading"
          className="font-heading text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
          style={{ color: "#ffffff", textShadow: "0 1px 2px rgba(0,0,0,0.5)" }}
        >
          {SITE.heroHeadline}{" "}
          <span style={{ color: "#fcd34d" }}>{SITE.heroHeadlineAccent}</span>
        </h1>
        <p
          className="mt-6 max-w-2xl text-lg font-medium sm:text-xl"
          style={{ color: "#ffffff", textShadow: "0 1px 3px rgba(0,0,0,0.6)" }}
        >
          {SITE.heroSubtext}
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href={SITE.ourStoryLink}
            className="rounded-full bg-terracotta px-8 py-3 font-semibold text-white shadow-lg transition-colors hover:bg-terracotta/90"
          >
            Our Story
          </Link>
          <Link
            href={SITE.supportUsLink}
            className="rounded-full border-2 border-white px-8 py-3 font-semibold transition-colors hover:bg-white/20"
            style={{ color: "#ffffff", backgroundColor: "rgba(255,255,255,0.15)" }}
          >
            Support Us
          </Link>
        </div>
      </div>
    </section>
  );
}

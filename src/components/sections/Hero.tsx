"use client";

import { motion } from "framer-motion";
import { hero } from "@/data/content";
import { Headshot } from "@/components/ui/Headshot";

function SkylineSilhouette() {
  return (
    <svg
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
      className="absolute inset-x-0 bottom-0 h-[280px] w-full text-foreground/[0.06]"
      fill="currentColor"
    >
      <rect x="40" y="140" width="60" height="180" />
      <rect x="110" y="90" width="40" height="230" />
      <rect x="160" y="170" width="50" height="150" />
      <polygon points="230,320 230,60 245,20 260,60 260,320" />
      <rect x="220" y="60" width="80" height="260" />
      <circle cx="260" cy="95" r="10" />
      <rect x="320" y="200" width="45" height="120" />
      <rect x="375" y="120" width="55" height="200" />
      <rect x="440" y="160" width="35" height="160" />
      <rect x="490" y="60" width="70" height="260" />
      <rect x="570" y="180" width="50" height="140" />
      <rect x="630" y="100" width="45" height="220" />
      <rect x="690" y="150" width="60" height="170" />
      <rect x="760" y="80" width="50" height="240" />
      <rect x="820" y="190" width="55" height="130" />
      <rect x="885" y="130" width="40" height="190" />
      <rect x="935" y="170" width="60" height="150" />
      <rect x="1005" y="90" width="45" height="230" />
      <rect x="1060" y="200" width="55" height="120" />
      <rect x="1125" y="140" width="40" height="180" />
      <rect x="1175" y="170" width="60" height="150" />
      <rect x="1245" y="110" width="45" height="210" />
      <rect x="1300" y="190" width="50" height="130" />
      <rect x="1360" y="150" width="45" height="170" />
    </svg>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] flex-col justify-center overflow-hidden pt-24"
    >
      <SkylineSilhouette />
      <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-6 md:grid-cols-[1.3fr_0.7fr] md:items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-5 text-sm font-medium tracking-wide text-accent">
            {hero.eyebrow}
          </p>
          <h1 className="max-w-2xl text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl">
            {hero.headline}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            {hero.subheadline}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-transform hover:scale-[1.02]"
            >
              View My Work
            </a>
            <a
              href="/jake/resume.pdf"
              className="text-sm font-medium text-muted underline-offset-4 hover:text-foreground hover:underline"
            >
              Download Resume
            </a>
          </div>
          <div className="mt-12 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium uppercase tracking-wide text-muted">
            {hero.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto aspect-square w-48 overflow-hidden rounded-3xl border border-border bg-surface shadow-sm md:w-full md:max-w-xs"
        >
          <Headshot />
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { experience } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";

export function Experience() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="experience" className="border-t border-border bg-surface/60">
      <div className="mx-auto max-w-3xl px-6 py-16 md:py-28">
        <Reveal>
          <h2 className="text-sm font-medium uppercase tracking-wide text-accent">
            Experience
          </h2>
        </Reveal>
        <div className="mt-8 space-y-4">
          {experience.map((job, i) => {
            const open = openIndex === i;
            return (
              <Reveal key={job.company} delay={i * 0.05}>
                <div className="overflow-hidden rounded-2xl border border-border bg-background">
                  <button
                    onClick={() => setOpenIndex(open ? null : i)}
                    className="flex w-full items-center justify-between gap-4 p-6 text-left"
                  >
                    <div>
                      <p className="font-semibold">{job.company}</p>
                      <p className="text-sm text-muted">
                        {job.role} · {job.location}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="hidden text-xs text-muted sm:inline">
                        {job.dates}
                      </span>
                      <motion.span
                        animate={{ rotate: open ? 45 : 0 }}
                        className="text-xl font-light text-accent"
                      >
                        +
                      </motion.span>
                    </div>
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <ul className="space-y-2 px-6 pb-6 text-sm leading-relaxed text-muted">
                          {job.bullets.map((b) => (
                            <li key={b} className="flex gap-3">
                              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                              {b}
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

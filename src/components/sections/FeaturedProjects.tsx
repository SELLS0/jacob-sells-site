"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { projects, type ProjectId } from "@/data/projects";
import { Reveal } from "@/components/ui/Reveal";
import { StratumDemo } from "@/components/demos/stratum/StratumDemo";
import { KiteDemo } from "@/components/demos/kite/KiteDemo";
import { CoastyDemo } from "@/components/demos/coasty/CoastyDemo";

const order: ProjectId[] = ["stratum", "kite", "coasty"];

const logos: Record<ProjectId, string | null> = {
  stratum: "/stratum/logo.png",
  kite: null,
  coasty: "/coasty/wordmark.png",
};

function ProjectDemo({ id }: { id: ProjectId }) {
  if (id === "stratum") return <StratumDemo />;
  if (id === "kite") return <KiteDemo />;
  return <CoastyDemo />;
}

export function FeaturedProjects() {
  const [active, setActive] = useState<ProjectId>("stratum");
  const project = projects[active];

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-16 md:py-28">
      <Reveal>
        <h2 className="text-sm font-medium uppercase tracking-wide text-accent">
          Featured Projects
        </h2>
        <p className="mt-4 max-w-2xl text-2xl font-medium leading-snug tracking-tight sm:text-3xl">
          Three products, one habit: finding the manual process and replacing
          it with a better system. Try each one below. These are real,
          working demos.
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mt-10 flex flex-wrap gap-2 border-b border-border">
          {order.map((id) => (
            <button
              key={id}
              onClick={() => setActive(id)}
              className={`relative px-4 py-3 text-sm font-medium transition-colors ${
                active === id ? "text-foreground" : "text-muted hover:text-foreground"
              }`}
            >
              {projects[id].name}
              {active === id && (
                <motion.span
                  layoutId="project-tab-underline"
                  className="absolute inset-x-0 -bottom-px h-0.5 rounded-full"
                  style={{ backgroundColor: project.accent }}
                />
              )}
            </button>
          ))}
        </div>
      </Reveal>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 grid gap-10 lg:grid-cols-[0.85fr_1.15fr]"
        >
          <div>
            {logos[active] ? (
              <div className="relative h-10 w-36">
                <Image
                  src={logos[active] as string}
                  alt={`${project.name} logo`}
                  fill
                  sizes="144px"
                  className="object-contain object-left"
                />
              </div>
            ) : (
              <p
                className="text-2xl font-bold tracking-tight"
                style={{ color: project.accent }}
              >
                {project.name}
              </p>
            )}
            <p className="mt-2 text-sm text-muted">{project.tagline}</p>

            <dl className="mt-8 space-y-6">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                  Problem
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed">{project.problem}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                  Solution
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed">{project.solution}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                  Result
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed">{project.result}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                  What&apos;s Next
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-muted">
                  {project.future}
                </dd>
              </div>
            </dl>
          </div>

          <div>
            <div
              className="mb-3 flex items-center gap-2 text-xs font-medium"
              style={{ color: project.accent }}
            >
              <span className="flex h-1.5 w-1.5 rounded-full" style={{ backgroundColor: project.accent }} />
              {project.demoLabel}
            </div>
            <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
              <ProjectDemo id={active} />
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

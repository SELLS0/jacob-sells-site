import { whatIDo } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";

export function WhatIDo() {
  return (
    <section className="border-t border-border bg-surface/60">
      <div className="mx-auto max-w-6xl px-6 py-10 md:py-16">
        <Reveal>
          <h2 className="text-sm font-medium uppercase tracking-wide text-accent">
            What I Do
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {whatIDo.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-border bg-background p-8">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

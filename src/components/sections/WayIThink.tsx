import { howIThink, process } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";

export function WayIThink() {
  return (
    <section id="how-i-think" className="mx-auto max-w-3xl px-6 py-16 md:py-28">
      <Reveal>
        <h2 className="text-sm font-medium uppercase tracking-wide text-accent">
          {howIThink.heading}
        </h2>
      </Reveal>
      <Reveal delay={0.05}>
        <p className="mt-6 text-2xl font-medium leading-snug tracking-tight sm:text-3xl">
          {howIThink.intro}
        </p>
      </Reveal>
      <ul className="mt-8 space-y-4">
        {howIThink.questions.map((q, i) => (
          <Reveal key={q} delay={0.08 + i * 0.05}>
            <li className="flex items-baseline gap-4 border-b border-border pb-4 text-lg text-muted">
              <span className="font-mono text-sm text-accent">0{i + 1}</span>
              {q}
            </li>
          </Reveal>
        ))}
      </ul>
      <Reveal delay={0.45}>
        <p className="mt-8 text-lg leading-relaxed text-muted">{howIThink.outro}</p>
      </Reveal>

      <Reveal delay={0.5}>
        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-5">
          {process.map((p) => (
            <div key={p.step} className="bg-background p-5">
              <p className="text-sm font-semibold text-accent">{p.step}</p>
              <p className="mt-2 text-xs leading-relaxed text-muted">{p.description}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

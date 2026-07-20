import { skills, education } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";

function Pill({ label }: { label: string }) {
  return (
    <span className="rounded-full border border-border px-3.5 py-1.5 text-sm text-muted">
      {label}
    </span>
  );
}

export function Skills() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-16 md:py-28">
      <Reveal>
        <h2 className="text-sm font-medium uppercase tracking-wide text-accent">
          Skills
        </h2>
      </Reveal>

      <div className="mt-10 grid gap-10 sm:grid-cols-2">
        <Reveal delay={0.05}>
          <h3 className="mb-4 text-sm font-semibold">Business & Leadership</h3>
          <div className="flex flex-wrap gap-2">
            {skills.business.map((s) => (
              <Pill key={s} label={s} />
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h3 className="mb-4 text-sm font-semibold">Technical & AI</h3>
          <div className="flex flex-wrap gap-2">
            {skills.technical.map((s) => (
              <Pill key={s} label={s} />
            ))}
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.15}>
        <div className="mt-14 border-t border-border pt-8">
          <h3 className="mb-4 text-sm font-semibold">Education & Certifications</h3>
          <ul className="space-y-1.5 text-sm text-muted">
            {education.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}

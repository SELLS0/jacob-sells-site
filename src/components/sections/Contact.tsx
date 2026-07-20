import { contact } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";

export function Contact() {
  return (
    <section id="contact" className="border-t border-border bg-surface/60">
      <div className="mx-auto max-w-3xl px-6 py-16 md:py-28 text-center">
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {contact.heading}
          </h2>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-muted">
            {contact.body}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${contact.email}`}
              className="rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-transform hover:scale-[1.02]"
            >
              Email Me
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-foreground/40"
            >
              LinkedIn
            </a>
            <a
              href="/jake/resume.pdf"
              className="rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-foreground/40"
            >
              Resume
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

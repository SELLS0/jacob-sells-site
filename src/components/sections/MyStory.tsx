import { story } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";

export function MyStory() {
  return (
    <section id="story" className="mx-auto max-w-3xl px-6 py-16 md:py-28">
      <Reveal>
        <h2 className="text-sm font-medium uppercase tracking-wide text-accent">
          {story.heading}
        </h2>
      </Reveal>
      <div className="mt-6 space-y-6">
        {story.paragraphs.map((p, i) => (
          <Reveal key={p} delay={i * 0.05}>
            <p
              className={
                i === 0
                  ? "text-2xl font-medium leading-snug tracking-tight sm:text-3xl"
                  : "text-lg leading-relaxed text-muted"
              }
            >
              {p}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

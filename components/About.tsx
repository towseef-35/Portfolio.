import { about } from "@/lib/data";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { Link2, ScanSearch, Sparkles } from "lucide-react";

const principleIcons = [Sparkles, Link2, ScanSearch];

export function About() {
  return (
    <section id="about" data-surface="light" className="section band band-light scroll-mt-24" aria-labelledby="about-title">
      <div className="shell">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)] lg:gap-16">
          <Reveal variant="fade">
            <SectionHeading
              index="01"
              label="About"
              title="Beyond the Code"
              titleId="about-title"
              lede="A working practice built across interfaces, services, and the occasional embedded system."
            />
          </Reveal>
          <div className="mt-8 space-y-5 text-base leading-7 text-muted sm:text-[1.05rem]">
            {about.paragraphs.map((paragraph, index) => (
              <Reveal key={paragraph} variant="up" delay={index * 0.12}>
                <p>{paragraph}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.12} variant="scale">
            <aside className="card p-6 sm:p-7" aria-label="Profile summary">
              <p className="eyebrow">Profile</p>
              <dl className="mt-6 space-y-5">
                {about.plate.map((row) => (
                  <div key={row.label} className="border-b border-line pb-4 last:border-0 last:pb-0">
                    <dt className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">{row.label}</dt>
                    <dd className="mt-1 font-display text-xl tracking-[-0.03em] text-ink">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </Reveal>
        </div>

        <Reveal delay={0.05}>
          <figure className="card mt-8 p-6 sm:p-8">
            <figcaption className="eyebrow">Development philosophy</figcaption>
            <blockquote className="mt-4 max-w-3xl font-display text-2xl leading-snug tracking-[-0.03em] text-ink sm:text-[1.7rem]">
              {about.philosophy}
            </blockquote>
          </figure>
        </Reveal>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {about.principles.map((item, index) => {
            const Icon = principleIcons[index] ?? Sparkles;
            return (
            <Reveal key={item.title} delay={index * 0.12} variant="up">
              <article className="card card-hover h-full p-5 sm:p-6">
                <span className="mb-4 grid h-10 w-10 place-items-center rounded-xl border border-line bg-white/5 text-glow">
                  <Icon size={18} aria-hidden />
                </span>
                <h3 className="font-display text-xl tracking-[-0.03em] text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
              </article>
            </Reveal>
            );
          })}
        </div>

        <div className="mt-12">
          <h3 className="font-display text-2xl tracking-[-0.03em] text-ink">Professional interests</h3>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {about.interests.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.12} variant="scale">
                <article className="card card-hover h-full p-5">
                  <p className="font-mono text-[11px] tracking-[0.14em] text-glow uppercase">0{index + 1}</p>
                  <h4 className="mt-3 font-display text-lg leading-snug tracking-[-0.03em] text-ink">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

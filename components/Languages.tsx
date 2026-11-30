import { languages } from "@/lib/data";
import { Reveal } from "@/components/Reveal";

export function Languages() {
  return (
    <section id="languages" data-surface="dark" className="section band band-dark band-charcoal scroll-mt-24" aria-labelledby="languages-title">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">
            07 <span className="mx-2 text-faint">/</span> Languages
          </p>
          <h2 id="languages-title" className="mt-4 font-display text-4xl font-medium tracking-[-0.04em] text-ink sm:text-5xl">
            Languages
          </h2>
        </Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {languages.map((language, index) => (
            <Reveal key={language.name} delay={index * 0.05}>
              <article className="card card-hover flex items-end justify-between gap-4 p-6">
                <div>
                  <h3 className="font-display text-3xl tracking-[-0.04em] text-ink">{language.name}</h3>
                  <p className="mt-2 font-mono text-[11px] tracking-[0.16em] text-muted uppercase">{language.level}</p>
                </div>
                <span className="font-display text-4xl text-watermark" aria-hidden>
                  0{index + 1}
                </span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

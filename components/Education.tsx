import { certifications, education } from "@/lib/data";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { Award } from "lucide-react";

export function Education() {
  return (
    <>
    <section id="education" data-surface="light" className="section band band-light scroll-mt-24" aria-labelledby="education-title">
      <div className="shell">
        <SectionHeading
          index="05"
          label="Education"
          title="Education"
          titleId="education-title"
          lede="Formal study in electronics and communication, and higher secondary school. Dates are omitted where the CV does not list them."
        />

        <div className="edu-timeline relative mt-12">
          <span className="edu-fill" aria-hidden />
          <div className="grid gap-4 lg:grid-cols-2">
          {education.map((item, index) => (
              <article key={item.credential} className="edu-card card card-hover flex h-full flex-col justify-between p-6 sm:p-8">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.16em] text-glow uppercase">0{index + 1}</p>
                  <h3 className="mt-4 font-display text-2xl tracking-[-0.03em] text-ink sm:text-3xl">
                    {item.credential}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted sm:text-base">{item.institute}</p>
                </div>
                <p className="mt-8 border-t border-line pt-5">
                  <span className="block font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
                    {item.detail}
                  </span>
                  <span className="mt-1 block font-display text-4xl tracking-[-0.04em] text-ink">{item.value}</span>
                </p>
              </article>
          ))}
          </div>
        </div>

      </div>
    </section>
    <section id="certifications" data-surface="dark" className="section band band-dark scroll-mt-24" aria-labelledby="certifications-title">
      <div className="shell">
        <div>
          <Reveal>
            <p className="eyebrow">Certificates</p>
            <h2 id="certifications-title" className="mt-4 font-display text-3xl tracking-[-0.04em] text-ink sm:text-4xl">Certifications</h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
              Certificates named on the CV. Issuers are listed without dates, credential IDs, or verification links, because those details are not provided.
            </p>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {certifications.map((item, index) => (
              <Reveal key={item.name} delay={index * 0.12} variant="scale">
                <article className="card card-hover relative h-full overflow-hidden p-6">
                  <div className="absolute top-0 right-0 h-16 w-16 bg-gradient-to-bl from-glow/20 to-transparent" aria-hidden />
                  <Award className="text-glow" size={22} aria-hidden />
                  <p className="mt-8 font-mono text-[11px] tracking-[0.16em] text-muted uppercase">Certificate</p>
                  <h4 className="mt-2 font-display text-2xl tracking-[-0.03em] text-ink">{item.name}</h4>
                  <p className="mt-4 text-sm text-muted">{item.issuer}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
    </>
  );
}

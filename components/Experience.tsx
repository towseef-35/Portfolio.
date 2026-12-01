import { experience } from "@/lib/data";
import { SectionHeading } from "@/components/SectionHeading";

export function Experience() {
  return (
    <section id="experience" data-surface="light" className="section band band-light band-paper scroll-mt-24" aria-labelledby="experience-title">
      <div className="shell">
        <SectionHeading
          index="02"
          label="Experience"
          title="Professional Experience"
          titleId="experience-title"
          lede="Production web development at Petromin Corporation, and earlier internships in web, embedded systems, and Python."
        />

        <div className="timeline-scroll relative mt-12">
          <span className="timeline-fill" aria-hidden />
          <ol className="timeline relative space-y-5 pl-5 sm:pl-8">
          {experience.map((item) => (
            <li key={item.role + item.organization} className="relative">
              <span
                className={`timeline-mark absolute top-7 -left-[1.42rem] h-3 w-3 rounded-full border sm:-left-[2.15rem] ${
                  item.current ? "border-glow bg-glow" : "border-line bg-panel"
                }`}
                aria-hidden
              />
                <article className="experience-card card card-hover p-5 sm:p-7">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="font-mono text-[11px] tracking-[0.16em] text-glow uppercase">{item.index}</p>
                      <h3 className="mt-2 font-display text-2xl tracking-[-0.03em] text-ink sm:text-[1.7rem]">
                        {item.role}
                      </h3>
                      <p className="mt-1 text-base text-muted">{item.organization}</p>
                    </div>
                    <p className="font-mono text-xs tracking-[0.08em] text-ink uppercase sm:text-right">
                      <time>{item.dates}</time>
                    </p>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-muted">{item.summary}</p>
                  <ul className="mt-4 space-y-2.5">
                    {item.responsibilities.map((point) => (
                      <li key={point} className="flex gap-3 text-sm leading-6 text-ink/90">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-glow" aria-hidden />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used in this role">
                    {item.tags.map((tag) => (
                      <li key={tag} className="tag">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

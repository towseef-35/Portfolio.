import { skillGroups } from "@/lib/data";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { TechIcon } from "@/components/TechIcon";

export function Skills() {
  return (
    <section id="skills" data-surface="dark" className="section band band-dark scroll-mt-24" aria-labelledby="skills-title">
      <div className="shell">
        <Reveal>
          <SectionHeading
            index="03"
            label="Skills"
            title="Technical Skills"
            titleId="skills-title"
            lede="Tools and languages from the work itself. No scores, and no invented years beside each one."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 0.1} variant="fade">
              <article className="card h-full p-5 sm:p-6">
                <h3 className="font-display text-2xl tracking-[-0.03em] text-ink">{group.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{group.note}</p>
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {group.items.map((item, itemIndex) => (
                    <li key={item.name}>
                      <Reveal variant="scale" delay={itemIndex * 0.1} amount={0.5}>
                        <div className="skill-tile soft-tile group flex h-full items-center gap-3 rounded-xl px-3 py-3 transition hover:border-glow/40">
                          <span className="skill-icon soft-tile grid h-9 w-9 shrink-0 place-items-center rounded-lg text-glow transition group-hover:text-ink">
                            <TechIcon name={item.icon} />
                          </span>
                          <span className="text-sm leading-5 text-ink">{item.name}</span>
                        </div>
                      </Reveal>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

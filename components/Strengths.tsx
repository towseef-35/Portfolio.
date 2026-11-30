import { strengths } from "@/lib/data";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import {
  Bug,
  Gauge,
  Layers,
  MonitorSmartphone,
  Puzzle,
  Smartphone,
  Unplug,
  Users,
  AppWindow,
  type LucideIcon,
} from "lucide-react";

const icons: Record<(typeof strengths)[number]["icon"], LucideIcon> = {
  responsive: MonitorSmartphone,
  components: Puzzle,
  api: Unplug,
  debug: Bug,
  performance: Gauge,
  browser: AppWindow,
  mobile: Smartphone,
  team: Users,
  stack: Layers,
};

export function Strengths() {
  return (
    <section id="strengths" data-surface="light" className="section band band-light scroll-mt-24" aria-labelledby="strengths-title">
      <div className="shell">
        <Reveal>
          <SectionHeading
            index="06"
            label="Strengths"
            title="What I Bring to the Table"
            titleId="strengths-title"
            lede="Capabilities taken from the roles and responsibilities on the CV."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {strengths.map((item, index) => {
            const Icon = icons[item.icon];
            return (
              <Reveal key={item.title} delay={(index % 3) * 0.05}>
                <article className="card card-hover h-full p-5 sm:p-6">
                  <span className="soft-tile grid h-11 w-11 place-items-center rounded-xl text-glow">
                    <Icon size={20} aria-hidden />
                  </span>
                  <h3 className="mt-5 font-display text-xl leading-snug tracking-[-0.03em] text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { HeroAtmosphere } from "@/components/Chrome";
import { HeroPortrait, RoleCycle } from "@/components/HeroMotion";
import { hero } from "@/lib/data";
import { person } from "@/lib/site";
import { ArrowRight, Download } from "lucide-react";
import Image from "next/image";

export function Hero() {
  return (
    <section id="home" data-surface="dark" className="band band-dark hero-band relative">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <HeroAtmosphere />
      </div>

      <div className="shell relative flex min-h-[100svh] flex-col pt-28 pb-16">
        <div className="grid items-center gap-y-8 lg:grid-cols-[minmax(0,1.12fr)_minmax(280px,0.82fr)] lg:gap-x-16">
          <div className="hero-settle order-1 lg:order-none lg:col-start-1">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
              <span className="relative flex h-1.5 w-1.5" aria-hidden>
                <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-glow" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-glow" />
              </span>
              {hero.status}
            </p>
            <p className="eyebrow mt-7">{hero.eyebrow}</p>
            <h1 className="display mt-3 max-w-[12ch] text-[clamp(3.15rem,8vw,6.6rem)] font-medium text-ink">
              {hero.name}
            </h1>
            <p className="mt-5 font-mono text-sm tracking-[0.08em] text-muted">
              <RoleCycle />
            </p>
            <p className="mt-2 font-mono text-[11px] tracking-[0.16em] text-muted uppercase">{hero.experience}</p>
          </div>

          <HeroPortrait>
            <span
              className="float-delayed absolute -top-5 right-6 hidden h-14 w-14 rounded-full border border-white/15 lg:block"
              aria-hidden
            />
            <div className="portrait-float">
            <div className="portrait-frame">
            <div className="relative overflow-hidden rounded-[1.6rem] bg-panel">
              <div className="relative aspect-[4/5]">
                <Image
                  src="/images/towseef-portrait.jpg"
                  alt="Portrait of Towseef Ahmad Lone in a light suit, seated at a glass desk with his hands clasped and a city skyline at dusk behind him."
                  fill
                  priority
                  sizes="(min-width: 1024px) 420px, (min-width: 640px) 380px, 90vw"
                  className="object-cover object-[center_42%]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas/40 via-transparent to-transparent" />
                <span className="pointer-events-none absolute top-3 left-3 h-6 w-6 border-t-2 border-l-2 border-glow" aria-hidden />
                <span className="pointer-events-none absolute right-3 bottom-3 h-6 w-6 border-r-2 border-b-2 border-glow" aria-hidden />
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-white/10 px-4 py-3">
                <span>
                  <span className="block font-display text-sm text-ink">{person.name}</span>
                  <span className="mt-0.5 block font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                    {person.title}
                  </span>
                </span>
                <span className="font-display text-xs tracking-[0.16em] text-glow">TL</span>
              </div>
            </div>
            </div>
            </div>
          </HeroPortrait>

          <div className="hero-settle hero-settle-delay-2 order-2 lg:order-none lg:col-start-1">
            <p className="max-w-xl font-display text-[1.65rem] leading-[1.15] font-medium tracking-[-0.035em] text-ink sm:text-4xl">
              {hero.headlineLead} <span className="text-gradient">{hero.headlineAccent}</span>
            </p>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-[1.05rem]">{hero.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a className="btn btn-primary" href="#projects">
                Explore My Work
                <ArrowRight aria-hidden size={18} />
              </a>
              <a className="btn btn-ghost" href={person.cvPath} download={person.cvFileName}>
                <Download aria-hidden size={18} />
                Download My CV
              </a>
            </div>
          </div>
        </div>

        <a
          href="#about"
          className="mt-14 inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] text-muted uppercase"
        >
          <span className="scroll-line" aria-hidden />
          Scroll
        </a>
      </div>
    </section>
  );
}

import { HeroAtmosphere } from "@/components/Chrome";
import { CodeField } from "@/components/CodeField";
import { HeroCinema } from "@/components/HeroCinema";
import { HeroPortrait, RoleCycle } from "@/components/HeroMotion";
import { PortraitAssemble } from "@/components/PortraitAssemble";
import { NameMark } from "@/components/NameMark";
import { VoiceIntro } from "@/components/VoiceIntro";
import { Words } from "@/components/Words";
import { hero } from "@/lib/data";
import { person } from "@/lib/site";
import { ArrowRight, Download } from "lucide-react";

export function Hero() {
  return (
    <section id="home" data-surface="dark" className="band band-dark hero-band relative">
      <HeroCinema />
      <CodeField />
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <HeroAtmosphere />
        <div className="hero-pointer" />
      </div>

      <div className="shell relative flex min-h-[100svh] flex-col pt-28 pb-16">
        <div className="grid items-center gap-y-8 lg:grid-cols-[minmax(0,1.12fr)_minmax(280px,0.82fr)] lg:gap-x-16">
          <div className="hero-settle order-1 lg:order-none lg:col-start-1">
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-[var(--glass)] px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] text-muted uppercase backdrop-blur-md">
              <span className="relative flex h-1.5 w-1.5" aria-hidden>
                <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-glow" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-glow" />
              </span>
              {hero.status}
            </p>
            <p className="eyebrow mt-7">{hero.eyebrow}</p>
            <NameMark name={hero.name} />
            <p className="mt-5 font-mono text-sm tracking-[0.08em]">
              <RoleCycle />
            </p>
            <p className="mt-2 font-mono text-[11px] tracking-[0.16em] text-muted uppercase">{hero.experience}</p>
            <VoiceIntro />
          </div>

          <HeroPortrait>
            <div className="portrait-float mx-auto w-[min(78vw,340px)]">
              <div className="portrait-frame portrait-circle">
                <PortraitAssemble />
              </div>
              <p className="card mx-auto mt-4 w-fit px-4 py-2 text-center">
                <span className="block font-display text-sm text-ink">{person.name}</span>
                <span className="mt-0.5 block font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                  {person.title}
                </span>
              </p>
            </div>
          </HeroPortrait>

          <div className="hero-settle hero-settle-delay-2 order-2 lg:order-none lg:col-start-1">
            <p className="split-title max-w-xl font-display text-[1.65rem] leading-[1.15] font-medium tracking-[-0.035em] text-ink sm:text-4xl">
              <Words text={hero.headlineLead} />{" "}
              <Words text={hero.headlineAccent} className="text-gradient" />
            </p>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-[1.05rem]">{hero.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a className="btn btn-primary" href="#projects">
                View My Projects
                <ArrowRight aria-hidden size={18} />
              </a>
              <a className="btn btn-ghost" href="#contact">
                Contact Me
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
          <span className="scroll-line" aria-hidden>
            <span className="scroll-dot" />
          </span>
          Scroll
        </a>
      </div>
    </section>
  );
}

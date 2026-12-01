import { About } from "@/components/About";
import { BackToTop } from "@/components/BackToTop";
import { Ambient, Intro, ScrollProgress, ThemeReady } from "@/components/Chrome";
import { FluidCursor } from "@/components/FluidCursor";
import { Contact } from "@/components/Contact";
import { Education } from "@/components/Education";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Languages } from "@/components/Languages";
import { MotionRoot } from "@/components/MotionRoot";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Strengths } from "@/components/Strengths";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ThemeReady />
      <MotionRoot />
      <Ambient />
      <Intro />
      <ScrollProgress />
      <FluidCursor />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Strengths />
        <Languages />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}

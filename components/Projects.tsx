import { projects, type ProjectItem } from "@/lib/data";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { GoGoVisual, MiracoVisual, PerveVisual, SecureScanVisual } from "@/components/ProjectVisuals";

const visuals = {
  securescan: SecureScanVisual,
  perve: PerveVisual,
  gogo: GoGoVisual,
  miraco: MiracoVisual,
};

function ProjectCard({ project, flip }: { project: ProjectItem; flip?: boolean }) {
  const Visual = visuals[project.visual];

  return (
    <article className="card project-card overflow-hidden">
      <div className={`grid lg:grid-cols-2 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
        <div className="project-visual min-h-[280px] border-b border-line lg:border-r lg:border-b-0">
          <Visual />
        </div>
        <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
          <p className="font-mono text-[11px] tracking-[0.16em] text-glow uppercase">Project {project.index}</p>
          <h3 className="mt-3 font-display text-3xl tracking-[-0.04em] text-ink sm:text-4xl">{project.name}</h3>
          {project.subtitle ? <p className="mt-2 text-base text-ink/80">{project.subtitle}</p> : null}
          <p className="mt-4 text-sm leading-7 text-muted sm:text-base">{project.description}</p>
          <p className="mt-6">
            <span className="tag">{project.category}</span>
          </p>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects" data-surface="light" className="section band band-light scroll-mt-24" aria-labelledby="projects-title">
      <div className="shell">
        <Reveal>
          <SectionHeading
            index="04"
            label="Projects"
            title="Featured Projects"
            titleId="projects-title"
            lede="Selected work from the CV. The panels are original concept visuals, not product screenshots. Live links and repositories are shown only when a real URL exists."
          />
        </Reveal>

        <div className="mt-12 space-y-6">
          {projects.map((project, index) => (
            <Reveal key={project.name} delay={index * 0.12} variant="scale">
              <ProjectCard project={project} flip={index % 2 === 1} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

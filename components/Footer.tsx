import { navLinks, footerCopy } from "@/lib/data";
import { person } from "@/lib/site";

export function Footer() {
  return (
    <footer data-surface="dark" className="band band-dark border-t border-line">
      <div className="shell grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr] lg:py-14">
        <div>
          <p className="font-display text-2xl tracking-[-0.04em] text-ink">{footerCopy.name}</p>
          <p className="mt-2 text-sm text-muted">{footerCopy.role}</p>
        </div>
        <nav aria-label="Footer">
          <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">Navigate</p>
          <ul className="mt-4 grid grid-cols-2 gap-y-2">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a className="text-sm text-ink/90 transition hover:text-glow" href={`#${link.id}`}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">Contact</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a className="text-ink/90 transition hover:text-glow" href={`mailto:${person.email}`}>
                {person.email}
              </a>
            </li>
            <li>
              <a className="text-ink/90 transition hover:text-glow" href={person.phoneHref}>
                {person.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                className="text-ink/90 transition hover:text-glow"
                href={person.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="shell flex flex-col gap-2 py-5 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{footerCopy.copyright}</p>
          <a className="transition hover:text-ink" href={person.cvPath} download={person.cvFileName}>
            Download CV
          </a>
        </div>
      </div>
    </footer>
  );
}

type TechIconProps = {
  name: string;
  className?: string;
};

export function TechIcon({ name, className = "h-5 w-5" }: TechIconProps) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
  };

  switch (name) {
    case "react":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="2" />
          <ellipse cx="12" cy="12" rx="9" ry="3.4" />
          <ellipse cx="12" cy="12" rx="9" ry="3.4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.4" transform="rotate(120 12 12)" />
        </svg>
      );
    case "next":
      return (
        <svg {...common}>
          <path d="M5 6.5h6.5a5 5 0 0 1 0 10H9" />
          <path d="M14 7.5 19 17" />
          <path d="M19 7.5 14 17" />
        </svg>
      );
    case "js":
      return (
        <svg {...common}>
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <path d="M9 16v-4.2a1.4 1.4 0 0 1 2.6-.7" />
          <path d="M14 16c.8.7 1.6.8 2.4.3.6-.4.7-.9.7-1.4 0-1.8-3.1-1.2-3.1-2.8 0-.5.2-1 .8-1.3.7-.3 1.4-.2 2.1.2" />
        </svg>
      );
    case "html":
      return (
        <svg {...common}>
          <path d="m8 7-3 5 3 5" />
          <path d="m16 7 3 5-3 5" />
          <path d="m13 6-2 12" />
        </svg>
      );
    case "css":
      return (
        <svg {...common}>
          <path d="M7 8h10l-.7 8.2a2 2 0 0 1-2 1.8H9.8a2 2 0 0 1-2-1.7L7.2 12" />
          <path d="M9.5 11.5h6" />
        </svg>
      );
    case "layout":
      return (
        <svg {...common}>
          <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
          <path d="M3.5 9h17" />
          <path d="M9 9v10.5" />
        </svg>
      );
    case "node":
      return (
        <svg {...common}>
          <path d="m12 3 7.5 4.3v8.4L12 20l-7.5-4.3V7.3L12 3z" />
          <path d="M12 12 4.6 7.6" />
          <path d="M12 12v8" />
          <path d="m12 12 7.4-4.4" />
        </svg>
      );
    case "express":
      return (
        <svg {...common}>
          <path d="M4 16c2.5-6 4.2-8 8-8s5.2 2 8 8" />
          <path d="M8 13h8" />
          <path d="M15 10.5 18.5 14 15 17.5" />
        </svg>
      );
    case "csharp":
      return (
        <svg {...common}>
          <path d="M15.5 7.5 13 16.5" />
          <path d="M10 9h6.2" />
          <path d="M9.5 12.2H16" />
          <path d="M8.5 8.2 7 16" />
          <circle cx="16.8" cy="16.8" r="1.1" />
        </svg>
      );
    case "dotnet":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="7.5" />
          <circle cx="12" cy="12" r="2.2" />
          <path d="M12 4.5v3.2M12 16.3v3.2M4.5 12h3.2M16.3 12h3.2" />
        </svg>
      );
    case "aspnet":
      return (
        <svg {...common}>
          <path d="M5 16.5 12 5l7 11.5" />
          <path d="M8 16.5h8" />
          <path d="M9.2 13h5.6" />
        </svg>
      );
    case "api":
      return (
        <svg {...common}>
          <circle cx="6" cy="12" r="2" />
          <circle cx="18" cy="7" r="2" />
          <circle cx="18" cy="17" r="2" />
          <path d="M8 12h6M14.2 10.2 16.2 8.4M14.2 13.8 16.2 15.6" />
        </svg>
      );
    case "sql":
      return (
        <svg {...common}>
          <rect x="4" y="5" width="16" height="14" rx="2" />
          <path d="M4 9.5h16M4 14h16M9 9.5V19M14.5 9.5V19" />
        </svg>
      );
    case "database":
      return (
        <svg {...common}>
          <ellipse cx="12" cy="7" rx="6.5" ry="2.5" />
          <path d="M5.5 7v5c0 1.4 2.9 2.5 6.5 2.5s6.5-1.1 6.5-2.5V7" />
          <path d="M5.5 12v5c0 1.4 2.9 2.5 6.5 2.5s6.5-1.1 6.5-2.5v-5" />
        </svg>
      );
    case "python":
      return (
        <svg {...common}>
          <path d="M9 4.5h5.2a2 2 0 0 1 2 2V9H9.2A2.2 2.2 0 0 0 7 11.2V13" />
          <path d="M15 19.5H9.8a2 2 0 0 1-2-2V15H14.8A2.2 2.2 0 0 0 17 12.8V11" />
          <path d="M10 7h.01M14 17h.01" />
        </svg>
      );
    case "c":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="7.5" />
          <path d="M15 9.2A4.2 4.2 0 1 0 15 14.8" />
        </svg>
      );
    case "git":
      return (
        <svg {...common}>
          <circle cx="7" cy="7" r="2" />
          <circle cx="17" cy="7" r="2" />
          <circle cx="12" cy="17" r="2" />
          <path d="M7 9v2.2A3.8 3.8 0 0 0 10.8 15H12" />
          <path d="M17 9v1.2A5 5 0 0 1 12 15.2V15" />
        </svg>
      );
    case "branch":
      return (
        <svg {...common}>
          <circle cx="6.5" cy="6.5" r="2" />
          <circle cx="6.5" cy="17.5" r="2" />
          <circle cx="17.5" cy="8.5" r="2" />
          <path d="M6.5 8.5v7M6.5 12c4 0 6.2-1.2 8.8-3.2" />
        </svg>
      );
    case "matlab":
      return (
        <svg {...common}>
          <path d="M4 16c1.6-3 2.4-3 3.6 0s2 3 3.4 0 2-3 3.4 0 2.2 3 3.6 0 2-3 3.4-3" />
          <path d="M4 19.5h16" />
        </svg>
      );
    case "arduino":
      return (
        <svg {...common}>
          <rect x="5" y="7" width="14" height="10" rx="2" />
          <path d="M8 7V5M12 7V5M16 7V5M8 17v2M12 17v2M16 17v2" />
          <circle cx="12" cy="12" r="1.4" />
        </svg>
      );
    case "chip":
      return (
        <svg {...common}>
          <rect x="7" y="7" width="10" height="10" rx="1.5" />
          <path d="M9 4.5V7M12 4.5V7M15 4.5V7M9 17v2.5M12 17v2.5M15 17v2.5M4.5 9H7M4.5 12H7M4.5 15H7M17 9h2.5M17 12h2.5M17 15h2.5" />
        </svg>
      );
    case "spark":
      return (
        <svg {...common}>
          <path d="M12 3.5 13.4 9 19 10.5 13.4 12 12 17.5 10.6 12 5 10.5 10.6 9 12 3.5z" />
          <path d="M18 15.5 18.6 17.4 20.5 18 18.6 18.6 18 20.5 17.4 18.6 15.5 18 17.4 17.4 18 15.5z" />
        </svg>
      );
    case "nodes":
      return (
        <svg {...common}>
          <circle cx="6" cy="8" r="2" />
          <circle cx="17" cy="6.5" r="2" />
          <circle cx="15.5" cy="17" r="2" />
          <circle cx="8" cy="16" r="1.4" />
          <path d="m7.7 9.2 7.4-1.8M7.4 9.6 8.6 14.6M9.4 16.2l4.2.2M16 8.4l-.6 6.6" />
        </svg>
      );
    case "curve":
      return (
        <svg {...common}>
          <path d="M4 16c3-8 5.2-8 8 0s5 8 8 0" />
          <path d="M4 19h16" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="7" />
        </svg>
      );
  }
}

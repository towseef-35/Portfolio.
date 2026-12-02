import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import { getSiteUrl, person } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500"],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
  weight: ["500", "600"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500"],
  preload: false,
});

const siteUrl = getSiteUrl();
const description =
  "Explore the portfolio of Towseef Ahmad Lone, a Full-Stack Developer with 2+ years of experience in React, Next.js, JavaScript, Node.js, C#, .NET Core, and modern web development.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Towseef Ahmad Lone | Full-Stack Developer",
    template: "%s | Towseef Ahmad Lone",
  },
  description,
  applicationName: "Towseef Ahmad Lone",
  authors: [{ name: person.name, url: person.linkedin }],
  creator: person.name,
  keywords: [
    "Towseef Ahmad Lone",
    "Full-Stack Developer",
    "React",
    "Next.js",
    "JavaScript",
    "Node.js",
    "Express.js",
    "C#",
    ".NET Core",
    "ASP.NET Core",
    "SQL",
    "Petromin Corporation",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Towseef Ahmad Lone | Full-Stack Developer",
    description,
    siteName: "Towseef Ahmad Lone",
  },
  twitter: {
    card: "summary_large_image",
    title: "Towseef Ahmad Lone | Full-Stack Developer",
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e7eefb" },
    { media: "(prefers-color-scheme: dark)", color: "#070b16" },
  ],
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  jobTitle: person.title,
  email: `mailto:${person.email}`,
  telephone: person.phoneDisplay,
  url: siteUrl,
  image: `${siteUrl}/images/towseef-portrait-warm.webp`,
  sameAs: [person.linkedin],
  worksFor: {
    "@type": "Organization",
    name: "Petromin Corporation",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Institute of Technology, University of Kashmir",
  },
  knowsAbout: [
    "React",
    "Next.js",
    "JavaScript",
    "Node.js",
    "Express.js",
    "C#",
    ".NET Core",
    "ASP.NET Core",
    "SQL",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-canvas font-sans text-ink">
        <Script id="theme-init" strategy="beforeInteractive">
          {`(function(){try{var s=localStorage.getItem("theme");var t=(s==="light"||s==="dark")?s:(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");var root=document.documentElement;root.dataset.theme=t;root.classList.add("js");var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;var save=navigator.connection&&navigator.connection.saveData;var seen=false;try{seen=sessionStorage.getItem("intro-seen")==="1";}catch(e){}if(reduce||save||seen)root.classList.add("intro-seen");document.querySelectorAll('meta[name="theme-color"]').forEach(function(meta){meta.setAttribute("content",t==="dark"?"#070b16":"#e7eefb");});}catch(e){document.documentElement.dataset.theme="dark";}})();`}
        </Script>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <noscript>
          <style>{`[data-reveal]{opacity:1 !important;transform:none !important;}.loader{display:none !important;}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}

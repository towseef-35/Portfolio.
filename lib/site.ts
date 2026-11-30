/** Public site URL for canonical and social metadata. Set NEXT_PUBLIC_SITE_URL in production. */
export function getSiteUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return raw.replace(/\/$/, "");
}

export const person = {
  name: "Towseef Ahmad Lone",
  title: "Full-Stack Developer",
  email: "lonetowseef420@gmail.com",
  phoneDisplay: "+91-8899127721",
  phoneHref: "tel:+918899127721",
  linkedin: "https://linkedin.com/in/towseef-ahmad-879654299",
  cvPath: "/cv/Towseef_Ahmad_Lone_CV.pdf",
  cvFileName: "Towseef_Ahmad_Lone_CV.pdf",
} as const;

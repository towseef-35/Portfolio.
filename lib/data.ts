import { person } from "@/lib/site";

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export const hero = {
  eyebrow: "Hello, I’m",
  name: "Towseef Ahmad Lone",
  role: "Full-Stack Developer",
  experience: "2+ Years of Experience",
  status: "Currently at Petromin Corporation",
  headline:
    "Building Modern Digital Experiences Through Clean Code and Creative Engineering.",
  headlineLead:
    "Building Modern Digital Experiences Through Clean Code and",
  headlineAccent: "Creative Engineering.",
  intro:
    "I’m a Full-Stack Developer with 2+ years of experience developing and maintaining responsive web applications. I work across modern frontend and backend technologies, building user-friendly interfaces, integrating APIs, and creating reliable digital solutions.",
};

export const about = {
  paragraphs: [
    "I’m a full-stack developer with over two years of experience developing and maintaining responsive web applications. I work with React, Next.js, JavaScript, HTML, and CSS on the interface, and with Node.js, Express.js, C#, .NET Core, ASP.NET Core, and SQL behind it.",
    "The work is practical: modern user interfaces, reusable components, REST API integration, troubleshooting, and performance improvement. I currently develop at Petromin Corporation, and I have completed internships in web development, embedded systems and IoT, and Python development.",
  ],
  philosophy:
    "I treat clean code, reliable integrations, and usable interfaces as the same job. A screen that works on a phone, an API that the interface can trust, and a bug that gets found before a user does — that is the standard I build toward.",
  principles: [
    {
      title: "Clear interfaces",
      text: "Reusable components and responsive layout, built so the product stays coherent as it grows.",
    },
    {
      title: "Solid connections",
      text: "REST APIs wired into real workflows, not bolted on after the interface is finished.",
    },
    {
      title: "Care in the details",
      text: "Bugs, performance, and cross-browser behavior are part of delivery.",
    },
  ],
  interests: [
    {
      title: "Full-stack development",
      text: "Interfaces and the services that support them.",
    },
    {
      title: "Modern web technologies",
      text: "React, Next.js, and the current web platform.",
    },
    {
      title: "Application performance",
      text: "How software behaves once people are using it.",
    },
    {
      title: "AI and machine learning fundamentals",
      text: "Foundations, studied alongside product work.",
    },
  ],
  plate: [
    { label: "Role", value: "Full-Stack Developer" },
    { label: "Experience", value: "2+ years" },
    { label: "Organization", value: "Petromin Corporation" },
    { label: "Focus", value: "Interfaces, APIs, performance" },
  ],
};

export type ExperienceItem = {
  index: string;
  role: string;
  organization: string;
  dates: string;
  current?: boolean;
  summary: string;
  responsibilities: string[];
  tags: string[];
};

export const experience: ExperienceItem[] = [
  {
    index: "01",
    role: "Web Developer",
    organization: "Petromin Corporation",
    dates: "August 2025 – Present",
    current: true,
    summary:
      "Developing and maintaining responsive web applications for production use.",
    responsibilities: [
      "Develop responsive web applications using React, Next.js, HTML5, CSS3, and modern JavaScript.",
      "Create reusable UI components.",
      "Integrate REST APIs for dynamic features and smooth user workflows.",
      "Troubleshoot application bugs and performance issues.",
      "Address cross-browser compatibility.",
      "Collaborate with teams to deliver production features.",
    ],
    tags: ["React", "Next.js", "HTML5", "CSS3", "JavaScript", "REST APIs"],
  },
  {
    index: "02",
    role: "Embedded System Intern",
    organization: "IoT, University of Kashmir",
    dates: "January 2025 – February 2025",
    summary: "A short internship focused on Arduino systems and device communication.",
    responsibilities: [
      "Programmed Arduino-based systems.",
      "Worked on sensor interfacing.",
      "Worked with ADC/DAC conversion.",
      "Used UART, SPI, and I2C communication.",
    ],
    tags: ["Arduino", "Sensors", "ADC/DAC", "UART", "SPI", "I2C"],
  },
  {
    index: "03",
    role: "Web Development Intern",
    organization: "Girnar Care",
    dates: "January 2023 – April 2023",
    summary: "Frontend internship building and testing responsive web pages.",
    responsibilities: [
      "Developed frontend interfaces using HTML, CSS, and JavaScript.",
      "Applied mobile-first responsive design.",
      "Tested and debugged web pages.",
      "Improved navigation and client-side usability.",
    ],
    tags: ["HTML", "CSS", "JavaScript", "Responsive Design"],
  },
  {
    index: "04",
    role: "Python Development Intern",
    organization: "University of Kashmir",
    dates: "January 2022 – March 2022",
    summary: "Python internship centered on data handling and reporting scripts.",
    responsibilities: [
      "Created Python scripts.",
      "Worked on dataset processing.",
      "Implemented data validation.",
      "Automated reporting tasks.",
    ],
    tags: ["Python", "Datasets", "Validation", "Automation"],
  },
];

export type SkillGroup = {
  title: string;
  note: string;
  items: { name: string; icon: string }[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend Development",
    note: "Interfaces and the markup, style, and frameworks behind them.",
    items: [
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "next" },
      { name: "JavaScript", icon: "js" },
      { name: "HTML5", icon: "html" },
      { name: "CSS3", icon: "css" },
      { name: "Responsive UI/UX Design", icon: "layout" },
    ],
  },
  {
    title: "Backend Development",
    note: "Services, APIs, and application logic.",
    items: [
      { name: "Node.js", icon: "node" },
      { name: "Express.js", icon: "express" },
      { name: "C#", icon: "csharp" },
      { name: ".NET Core", icon: "dotnet" },
      { name: "ASP.NET Core", icon: "aspnet" },
      { name: "REST API Integration", icon: "api" },
    ],
  },
  {
    title: "Databases",
    note: "Relational data used with the applications above.",
    items: [
      { name: "SQL", icon: "sql" },
      { name: "SQL Server", icon: "database" },
    ],
  },
  {
    title: "Programming Languages",
    note: "Languages used across web, application, and earlier academic work.",
    items: [
      { name: "JavaScript", icon: "js" },
      { name: "C#", icon: "csharp" },
      { name: "Python", icon: "python" },
      { name: "C", icon: "c" },
    ],
  },
  {
    title: "Tools and Other Technologies",
    note: "Version control, numerical work, and embedded hardware.",
    items: [
      { name: "Git", icon: "git" },
      { name: "Version Control", icon: "branch" },
      { name: "MATLAB", icon: "matlab" },
      { name: "Arduino", icon: "arduino" },
      { name: "Embedded Systems", icon: "chip" },
    ],
  },
  {
    title: "Additional Knowledge",
    note: "Fundamentals studied alongside software development.",
    items: [
      { name: "Artificial Intelligence Fundamentals", icon: "spark" },
      { name: "Machine Learning Fundamentals", icon: "nodes" },
      { name: "Machine Learning Algorithms", icon: "curve" },
    ],
  },
];

export type ProjectItem = {
  index: string;
  name: string;
  subtitle?: string;
  description: string;
  category: string;
  visual: "securescan" | "perve" | "gogo" | "miraco";
};

export const projects: ProjectItem[] = [
  {
    index: "01",
    name: "SecureScan",
    subtitle: "Security Scanning & VAPT Platform",
    description:
      "Developed a full-stack platform for automated repository scanning, vulnerability detection, and VAPT reporting using multiple security engines.",
    category: "Full-Stack Development / Cybersecurity",
    visual: "securescan",
  },
  {
    index: "02",
    name: "Team Management Application (PERVE)",
    description:
      "Built a team management platform with employee management, attendance tracking, resource allocation, and workforce visibility.",
    category: "Web Application Development",
    visual: "perve",
  },
  {
    index: "03",
    name: "GoGo Motor",
    subtitle: "Automotive E-commerce Platform",
    description:
      "Contributed to website development and maintenance through frontend enhancements, responsive UI, API integration, and user-experience improvements.",
    category: "E-commerce Development",
    visual: "gogo",
  },
  {
    index: "04",
    name: "Miracobiocare Website",
    description:
      "Developed and maintained a responsive business website focused on user experience, performance, and modern UI design.",
    category: "Website Development",
    visual: "miraco",
  },
];

export const education = [
  {
    credential: "B.Tech in Electronics & Communication",
    institute: "Institute of Technology, University of Kashmir",
    detail: "CGPA",
    value: "7.4",
  },
  {
    credential: "Higher Secondary Education (Class 12)",
    institute: "Govt. Boys HS School, Harda Panzoo",
    detail: "Percentage",
    value: "84%",
  },
];

export const certifications = [
  { name: "Web Development", issuer: "Girnar Care" },
  { name: "Embedded Systems & IoT", issuer: "University of Kashmir" },
  { name: "Machine Learning Algorithms", issuer: "Codecasa" },
];

export const strengths = [
  {
    title: "Responsive Web Application Development",
    text: "Build and maintain web applications that adapt across screen sizes.",
    icon: "responsive",
  },
  {
    title: "Reusable UI Component Development",
    text: "Create interface pieces that stay consistent as a product grows.",
    icon: "components",
  },
  {
    title: "REST API Integration",
    text: "Connect interfaces to APIs for dynamic features and smoother workflows.",
    icon: "api",
  },
  {
    title: "Application Troubleshooting",
    text: "Track down bugs and the issues that get in the way of using an application.",
    icon: "debug",
  },
  {
    title: "Performance Improvement",
    text: "Look for what slows an application down and improve how it behaves.",
    icon: "performance",
  },
  {
    title: "Cross-Browser Compatibility",
    text: "Check that interfaces hold up across browsers, not only in one of them.",
    icon: "browser",
  },
  {
    title: "Mobile-First Development",
    text: "Start from smaller screens when shaping layout, navigation, and usability.",
    icon: "mobile",
  },
  {
    title: "Team Collaboration",
    text: "Work with teams to deliver features into production.",
    icon: "team",
  },
  {
    title: "Frontend and Backend Development",
    text: "Work across the interface and the services behind it, from React and Next.js to Node.js and .NET.",
    icon: "stack",
  },
] as const;

export const languages = [
  { name: "English", level: "Professional" },
  { name: "Urdu", level: "Fluent" },
  { name: "Kashmiri", level: "Native" },
];

export const contactCopy = {
  headline: "Let’s Build Something Great Together.",
  text: "Have an interesting project, opportunity, or idea? I’d be happy to connect and discuss how we can create something meaningful.",
  email: person.email,
  phoneDisplay: person.phoneDisplay,
  phoneHref: person.phoneHref,
  linkedin: person.linkedin,
};

export const footerCopy = {
  name: person.name,
  role: person.title,
  copyright: "© 2026 Towseef Ahmad Lone. All Rights Reserved.",
};

export type ProjectStatus = "Completed" | "In Progress" | "Concept";

export type Project = {
  title: string;
  description: string;
  tech: string[];
  status: ProjectStatus;
  demoLink?: string;
  githubLink: string;
};

export type FeaturedProjectData = {
  title: string;
  problem: string;
  solution: string;
  tech: string[];
  learned: string;
  demoLink?: string;
  githubLink: string;
  imagePlaceholder: string;
};

export const projects: Project[] = [
  {
    title: "Retailytics Dashboard",
    description: "A real-time retail sales analytics dashboard built with React, React Router, and Firebase, featuring transaction filtering and seeded analytics data.",
    tech: ["React", "Firebase", "React Router", "Vite", "JavaScript"],
    status: "Completed",
    githubLink: "https://github.com/azzkiaa/retailytics-dashboard",
  },
  {
    title: "Kajian Islam & Mental Health",
    description: "A responsive web application exploring Islamic perspectives on mental health through tasawwuf, built with HTML, JSX, and Tailwind CSS and deployed on Vercel.",
    tech: ["HTML", "React (JSX)", "Tailwind CSS", "Vercel"],
    status: "Completed",
    demoLink: "https://mental-healt-dalam-bertasawuf.vercel.app",
    githubLink: "https://github.com/azzkiaa/Kajian-Islam-Mental-Health-Melalui-Bertasawuf",
  },
  {
    title: "Portfolio Website",
    description: "An interactive personal portfolio website with prompt-based navigation, smooth animations, and clean personal branding.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    status: "Completed",
    githubLink: "https://github.com/azzkiaa/portofolio-",
  },
  {
    title: "Guardify",
    description: "A Laravel web application built with PHP, Tailwind CSS, Alpine.js, Vite, and Docker configuration.",
    tech: ["Laravel", "PHP", "Tailwind CSS", "Alpine.js", "Vite"],
    status: "Completed",
    githubLink: "https://github.com/azzkiaa/guardify",
  },
  {
    title: "MeowPhoria",
    description: "A semester final web application implementing data structures with Python, Flask, SQLAlchemy, and Jinja2.",
    tech: ["Python", "Flask", "SQLAlchemy", "Jinja2"],
    status: "Completed",
    githubLink: "https://github.com/azzkiaa/MeowPhoria",
  },
];

export const featuredProject: FeaturedProjectData = {
  title: "Retailytics Dashboard",
  problem: "Retail sales and transaction data are hard to monitor quickly without a centralized, real-time web analytics dashboard and clear filtering.",
  solution: "A real-time sales analytics web dashboard built with React, React Router, and Firebase, featuring transaction filtering and seeded analytics data.",
  tech: ["React", "Firebase", "React Router", "Vite", "JavaScript"],
  learned: "Real-time Firebase integration, multi-route dashboard architecture, transaction filtering logic, and Vite-based React workflows.",
  githubLink: "https://github.com/azzkiaa/retailytics-dashboard",
  imagePlaceholder: "/images/real-estate-placeholder.jpg",
};

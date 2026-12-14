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
    title: "Dark Market",
    description: "A Flutter mobile e-commerce app with login flow, product detail pages, cart management, checkout, order history, and Provider state management.",
    tech: ["Flutter", "Dart", "Provider"],
    status: "Completed",
    githubLink: "https://github.com/azzkiaa/dark-market-",
  },
  {
    title: "Kajian Islam & Mental Health",
    description: "A web project exploring Islamic perspectives on mental health through tasawwuf, built with HTML, JSX, and Tailwind CSS and deployed on Vercel.",
    tech: ["HTML", "React (JSX)", "Tailwind CSS", "Vercel"],
    status: "Completed",
    demoLink: "https://mental-healt-dalam-bertasawuf.vercel.app",
    githubLink: "https://github.com/azzkiaa/Kajian-Islam-Mental-Health-Melalui-Bertasawuf",
  },
  {
    title: "Portfolio Website",
    description: "An interactive personal portfolio with prompt-based navigation, animations, and clean personal branding.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    status: "Completed",
    githubLink: "https://github.com/azzkiaa/portofolio-",
  },
  {
    title: "MeowPhoria",
    description: "A semester final web application project implementing data structures with Python, Flask, SQLAlchemy, and Jinja2.",
    tech: ["Python", "Flask", "SQLAlchemy", "Jinja2"],
    status: "Completed",
    githubLink: "https://github.com/azzkiaa/MeowPhoria",
  },
  {
    title: "Guardify",
    description: "A Laravel web application built with PHP, Tailwind CSS, Alpine.js, Vite, and Docker configuration.",
    tech: ["Laravel", "PHP", "Tailwind CSS", "Alpine.js", "Vite"],
    status: "Completed",
    githubLink: "https://github.com/azzkiaa/guardify",
  },
  {
    title: "Image Histogram Processing",
    description: "A Python digital image processing project for computing and exporting image histograms.",
    tech: ["Python", "Image Processing"],
    status: "Completed",
    githubLink: "https://github.com/azzkiaa/histogram",
  },
  {
    title: "Python Cryptography",
    description: "A Python implementation of foundational cryptography algorithms.",
    tech: ["Python", "Cryptography"],
    status: "Completed",
    githubLink: "https://github.com/azzkiaa/kriptografi",
  },
  {
    title: "AI Experiments Notebook",
    description: "Exploratory artificial intelligence experiments and notebooks written in Python and Jupyter Notebook.",
    tech: ["Python", "Jupyter Notebook"],
    status: "In Progress",
    githubLink: "https://github.com/azzkiaa/ai",
  },
];

export const featuredProject: FeaturedProjectData = {
  title: "Retailytics Dashboard",
  problem: "Retail sales and transaction data are hard to monitor quickly without a centralized, real-time analytics view and clear filtering.",
  solution: "A real-time sales analytics dashboard built with React, React Router, and Firebase, featuring transaction filtering and seeded analytics data.",
  tech: ["React", "Firebase", "React Router", "Vite", "JavaScript"],
  learned: "Real-time Firebase integration, multi-route dashboard structure, transaction filtering logic, and Vite-based React workflows.",
  githubLink: "https://github.com/azzkiaa/retailytics-dashboard",
  imagePlaceholder: "/images/real-estate-placeholder.jpg",
};

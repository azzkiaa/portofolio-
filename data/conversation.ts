export type FollowUpItem = {
  id: string;
  question: string;
  answer: string;
  keywords?: string[];
};

export type ConversationItem = {
  id: string;
  question: string;
  shortAnswer: string;
  answer: string;
  category: string;
  keywords?: string[];
  followUps: FollowUpItem[];
};

export const conversations: ConversationItem[] = [
  {
    id: "internship",
    question: "Are you currently looking for an internship?",
    shortAnswer: "Yes, I’m open to internship opportunities in frontend and full-stack web development.",
    answer: "Yes, I’m currently open to internship opportunities, especially in frontend development, full-stack web development, and digital product teams. As a student at Universitas Negeri Surabaya, I’m looking for a company where I can learn from real production projects, improve my engineering skills, and contribute with clean, reliable work.",
    category: "Career",
    keywords: ["internship", "intern", "magang", "opportunity", "work", "job"],
    followUps: [
      {
        id: "internship-1",
        question: "What kind of internship are you looking for?",
        answer: "I’m looking for an internship related to Frontend Development, Web Development, React/Next.js engineering, or product-focused software engineering."
      },
      {
        id: "internship-2",
        question: "When are you available to start?",
        answer: "I’m flexible and open to discussing the timeline depending on the company’s schedule and internship program needs."
      },
      {
        id: "internship-3",
        question: "Are you open to remote work?",
        answer: "Yes, I’m open to onsite, hybrid, or remote opportunities as long as the role helps me grow and contribute to real web projects."
      }
    ]
  },
  {
    id: "study",
    question: "Where do you study?",
    shortAnswer: "I’m a student at Universitas Negeri Surabaya.",
    answer: "I’m a student at Universitas Negeri Surabaya. Alongside my studies, I’m focused on learning modern web development, especially React, Next.js, TypeScript, Tailwind CSS, backend integration, and practical digital product building.",
    category: "Education",
    keywords: ["study", "university", "campus", "unesa", "universitas negeri surabaya", "college", "student"],
    followUps: [
      {
        id: "study-1",
        question: "What semester are you in?",
        answer: "I’m currently a university student and actively building my web development skills through real projects, continuous practice, and collaboration."
      },
      {
        id: "study-2",
        question: "What are you studying there?",
        answer: "I’m studying at Universitas Negeri Surabaya while focusing my personal development on software engineering, web application development, UI/UX, and digital product building."
      },
      {
        id: "study-3",
        question: "Why did you choose software development?",
        answer: "I chose software development because I like building things that are useful, visual, and practical. It allows me to turn ideas into real web products."
      }
    ]
  },
  {
    id: "role",
    question: "What kind of role are you interested in?",
    shortAnswer: "I’m interested in Frontend Developer, Web Developer, and Full-Stack Web Intern roles.",
    answer: "I’m interested in roles related to frontend development, web application development, and product-focused software engineering. I enjoy building clean interfaces, responsive layouts, interactive dashboards, and practical features that feel simple and reliable.",
    category: "Career",
    keywords: ["role", "position", "developer", "web developer", "frontend", "fullstack"],
    followUps: [
      {
        id: "role-1",
        question: "Why web development?",
        answer: "I like web development because web apps are instantly accessible to anyone through a browser. Building fast, responsive, and well-structured web interfaces is something I genuinely enjoy."
      },
      {
        id: "role-2",
        question: "Are you also comfortable with backend integration?",
        answer: "Yes, I work with Firebase, Supabase, REST APIs, and frameworks like Laravel and Flask so my frontend interfaces connect cleanly to real data."
      },
      {
        id: "role-3",
        question: "What kind of team do you want to join?",
        answer: "I want to join a collaborative engineering team where I can learn from experienced developers, receive code reviews, contribute to real tasks, and grow professionally."
      }
    ]
  },
  {
    id: "contribute",
    question: "What can you contribute to a team?",
    shortAnswer: "I can contribute consistency, curiosity, UI taste, and the ability to build practical web features.",
    answer: "I can contribute by building clean web interfaces, turning designs into responsive components, integrating APIs or databases, learning quickly, and improving through feedback. I’m serious about writing maintainable code, understanding product requirements, and becoming useful in a real company team.",
    category: "Personal",
    keywords: ["contribute", "team", "teamwork", "value", "strength"],
    followUps: [
      {
        id: "contribute-1",
        question: "What is your strongest quality?",
        answer: "My strongest quality is consistency. I’m willing to learn, practice, ask thoughtful questions, and iterate step by step until the implementation is solid."
      },
      {
        id: "contribute-2",
        question: "How do you handle feedback?",
        answer: "I see feedback as part of growing as an engineer. If something can be improved, I prefer to fix it cleanly instead of defending weak code."
      },
      {
        id: "contribute-3",
        question: "Can you work in a team?",
        answer: "Yes. I use Git and GitHub for version control, communicate clearly, follow project direction, and take responsibility for assigned tasks."
      }
    ]
  },
  {
    id: "skills",
    question: "What are your main skills?",
    shortAnswer: "React, Next.js, TypeScript, Tailwind CSS, Laravel, Flask, Firebase, Supabase, REST APIs, and Git.",
    answer: "My main skills include React, Next.js, TypeScript, JavaScript, Tailwind CSS, HTML/CSS, Laravel, Flask, Firebase, Supabase, REST API integration, Git, and GitHub. I’m also continuously improving my UI/UX sensibility, component architecture, and product thinking through real web projects.",
    category: "Skills",
    keywords: ["skills", "tech stack", "technology", "tools", "programming"],
    followUps: [
      {
        id: "skills-1",
        question: "What is your strongest technical focus?",
        answer: "My strongest technical focus right now is modern frontend web development using React, Next.js, TypeScript, and Tailwind CSS."
      },
      {
        id: "skills-2",
        question: "Are you learning backend too?",
        answer: "Yes, I have hands-on experience with Firebase, Supabase, REST APIs, Laravel (PHP), and Flask (Python) with SQLAlchemy so I understand how full-stack web apps work."
      },
      {
        id: "skills-3",
        question: "What tools do you use?",
        answer: "I use React, Next.js, TypeScript, Tailwind CSS, Vite, Laravel, Flask, Firebase, Supabase, Git, GitHub, VS Code, and Figma."
      }
    ]
  },
  {
    id: "software",
    question: "What kind of software do you build?",
    shortAnswer: "I build web applications, analytics dashboards, company/landing websites, and practical digital tools.",
    answer: "I build web applications, real-time analytics dashboards, portfolio websites, and full-stack web tools. My focus is clean UI, responsive layout, smooth user experience, and practical features that solve real problems without unnecessary complexity.",
    category: "Work",
    keywords: ["software", "build", "apps", "website", "web app", "product"],
    followUps: [
      {
        id: "software-1",
        question: "Do you build interactive web apps?",
        answer: "Yes. I build interactive single-page and full-stack web applications using React, Next.js, TypeScript, and Firebase."
      },
      {
        id: "software-2",
        question: "Do you build responsive websites?",
        answer: "Yes, I build clean, responsive websites and landing pages using Next.js, React, and Tailwind CSS that work smoothly across desktop and mobile browsers."
      },
      {
        id: "software-3",
        question: "What makes your software different?",
        answer: "I focus on clean UI, intuitive user flow, and maintainable code instead of adding random complexity just to look busy."
      }
    ]
  },
  {
    id: "projects",
    question: "Tell me about your projects.",
    shortAnswer: "My projects focus on web applications, real-time dashboards, UI design, and full-stack data handling.",
    answer: "My web projects include Retailytics Dashboard (a real-time React + Firebase sales analytics dashboard), Kajian Islam & Mental Health (deployed on Vercel), Guardify (Laravel + Tailwind + Alpine.js), MeowPhoria (Python Flask + SQLAlchemy web app), and this Next.js Portfolio Website. Each project helps me practice frontend architecture, UI design, and data integration.",
    category: "Work",
    keywords: ["projects", "portfolio", "github", "web", "repository"],
    followUps: [
      {
        id: "projects-1",
        question: "What is your best project?",
        answer: "My featured project is Retailytics Dashboard, a real-time retail sales analytics web dashboard built with React, React Router, and Firebase with transaction filtering."
      },
      {
        id: "projects-2",
        question: "What did you learn from your projects?",
        answer: "I learned component architecture, client-side routing, real-time database integration, responsive styling, API/backend wiring, and product-oriented problem solving."
      },
      {
        id: "projects-3",
        question: "Where can I see your code?",
        answer: "You can inspect all of my public repositories and source code on GitHub."
      }
    ]
  },
  {
    id: "why-web",
    question: "Why did you choose web development?",
    shortAnswer: "Web development lets me build fast, accessible products that run everywhere via the browser.",
    answer: "I chose web development because the web is the most accessible platform for delivering products to users and businesses. With modern tools like React, Next.js, TypeScript, and Tailwind CSS, I can iterate quickly, build clean interfaces, and integrate real backend services seamlessly.",
    category: "Skills",
    keywords: ["web", "react", "nextjs", "frontend", "why web", "javascript", "typescript"],
    followUps: [
      {
        id: "why-web-1",
        question: "What do you like most about React & Next.js?",
        answer: "I like component reusability, clean state flow, strong TypeScript support, and how fast Next.js and Tailwind CSS make building production-ready interfaces."
      },
      {
        id: "why-web-2",
        question: "How do you keep your code clean?",
        answer: "I separate data from UI components, use TypeScript types, organize reusable components, and rely on linting and build checks to catch issues early."
      },
      {
        id: "why-web-3",
        question: "Do you use Firebase or REST APIs with React?",
        answer: "Yes, I’ve used Firebase in projects like Retailytics Dashboard for real-time analytics data, and I’m comfortable integrating REST APIs and Supabase."
      }
    ]
  },
  {
    id: "learning",
    question: "What are you currently learning?",
    shortAnswer: "I’m deepening my skills in Next.js, TypeScript, system architecture, REST APIs, and clean UI/UX.",
    answer: "I’m currently deepening my skills in React, Next.js, TypeScript, backend integration with Firebase/Supabase/Laravel, REST APIs, UI/UX design, and clean code practices. As a university student preparing for industry internships, I’m focused on building web apps that are clean, stable, and ready for real users.",
    category: "Education",
    keywords: ["learning", "currently learning", "study", "improve", "progress"],
    followUps: [
      {
        id: "learning-1",
        question: "What are you focusing on right now?",
        answer: "Right now, I’m focusing on strengthening my React and Next.js engineering skills, building production-style web projects, and preparing for company internships."
      },
      {
        id: "learning-2",
        question: "Are you learning UI/UX?",
        answer: "Yes, I’m learning UI/UX because good web applications aren’t only about code—they also need clear hierarchy, responsive layout, and smooth user flow."
      },
      {
        id: "learning-3",
        question: "Are you learning databases?",
        answer: "Yes, I work with Firebase, Supabase, and SQL databases via SQLAlchemy and Laravel so I can build web apps backed by real data."
      }
    ]
  },
  {
    id: "freelance",
    question: "Are you available for freelance work?",
    shortAnswer: "Yes, I’m open to internships, freelance web projects, and team collaborations.",
    answer: "Yes, alongside internships, I’m open to freelance web projects, collaboration, and practical digital product work. I’m especially interested in company websites, dashboards, landing pages, portfolio sites, and web apps that need clean design and reliable implementation.",
    category: "Career",
    keywords: ["freelance", "client", "available", "project", "hire"],
    followUps: [
      {
        id: "freelance-1",
        question: "What kind of freelance work can you do?",
        answer: "I can build company profile websites, landing pages, interactive dashboards, portfolio websites, and full-stack web prototypes."
      },
      {
        id: "freelance-2",
        question: "What stack do you use for client websites?",
        answer: "I usually use Next.js, React, TypeScript, and Tailwind CSS for modern frontend websites, paired with Firebase, Supabase, or Laravel when backend features are needed."
      },
      {
        id: "freelance-3",
        question: "How can clients or recruiters contact you?",
        answer: "You can reach me directly through the email, WhatsApp, or LinkedIn links in the Connect section of this portfolio."
      }
    ]
  },
  {
    id: "workflow",
    question: "How do you work on a project?",
    shortAnswer: "I start from the problem, plan the flow, design the UI, then build and test it.",
    answer: "I usually start by understanding the problem and user needs first, then planning the page flow, designing the interface, building modular components, and improving the result through testing and feedback. I prefer simple solutions that are clear, useful, and maintainable.",
    category: "Work",
    keywords: ["workflow", "process", "project", "work", "build process"],
    followUps: [
      {
        id: "workflow-1",
        question: "Do you plan before coding?",
        answer: "Yes. I define the data structure, routes, and core user flows before coding so the codebase stays organized."
      },
      {
        id: "workflow-2",
        question: "How do you handle bugs?",
        answer: "I isolate the issue, inspect browser console/network logs and state flow, verify assumptions against documentation, and fix the root cause step by step."
      },
      {
        id: "workflow-3",
        question: "How do you improve a project?",
        answer: "I review responsiveness, refine confusing UI interactions, run typechecks and builds, and refactor repetitive code into reusable components."
      }
    ]
  },
  {
    id: "goal",
    question: "What is your long-term goal?",
    shortAnswer: "I want to become a strong software engineer and build wealth through real estate.",
    answer: "My long-term goal is to become a skilled software engineer and eventually build wealth through real estate investment. For now, as a student at Universitas Negeri Surabaya, I’m sharpening my skills by building real web products, gaining industry internship experience, and learning how real engineering teams operate.",
    category: "Personal",
    keywords: ["goal", "future", "career", "real estate", "long term"],
    followUps: [
      {
        id: "goal-1",
        question: "Why real estate?",
        answer: "I’m interested in real estate because it is a long-term asset-building path. I want to combine technical discipline, career growth, and financial planning over time."
      },
      {
        id: "goal-2",
        question: "What is your career goal?",
        answer: "My career goal is to become a reliable software engineer who can build impactful web products, collaborate well in a team, and keep improving continuously."
      },
      {
        id: "goal-3",
        question: "What are you doing now to reach that goal?",
        answer: "Right now, I’m building web projects, sharpening my React/Next.js and backend skills, improving my UI/UX taste, and preparing for internship opportunities at tech companies."
      }
    ]
  },
  {
    id: "contact",
    question: "How can I contact you?",
    shortAnswer: "You can reach me through the contact links on this portfolio.",
    answer: "You can contact me through the contact links available on this portfolio. I’m open to internship opportunities, freelance web work, collaboration, and engineering conversations.",
    category: "Contact",
    keywords: ["contact", "email", "whatsapp", "phone", "linkedin", "github", "instagram"],
    followUps: [
      {
        id: "contact-1",
        question: "Where can I contact you?",
        answer: "You can use the email, WhatsApp, or LinkedIn links provided in the Connect section of this portfolio."
      },
      {
        id: "contact-2",
        question: "Where can I see your code?",
        answer: "You can see my web projects and repositories through the GitHub links on this portfolio."
      },
      {
        id: "contact-3",
        question: "Are you open to collaboration?",
        answer: "Yes, I’m open to internship opportunities, team collaboration, and useful web project conversations."
      }
    ]
  }
];

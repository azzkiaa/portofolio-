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
    shortAnswer: "Yes, I’m open to internship opportunities in mobile and frontend development.",
    answer: "Yes, I’m currently open to internship opportunities, especially in mobile app development, frontend development, and digital product roles. As a student at Universitas Negeri Surabaya, I’m looking for a place where I can learn from real projects, improve my engineering skills, and contribute with clean, useful work.",
    category: "Career",
    keywords: ["internship", "intern", "magang", "opportunity", "work", "job"],
    followUps: [
      {
        id: "internship-1",
        question: "What kind of internship are you looking for?",
        answer: "I’m looking for an internship related to Flutter development, mobile app development, frontend development, or product-focused software engineering."
      },
      {
        id: "internship-2",
        question: "When are you available to start?",
        answer: "I’m flexible and open to discussing the timeline depending on the opportunity, schedule, and project needs."
      },
      {
        id: "internship-3",
        question: "Are you open to remote work?",
        answer: "Yes, I’m open to remote, hybrid, or onsite opportunities as long as the role helps me grow and contribute to real projects."
      }
    ]
  },
  {
    id: "study",
    question: "Where do you study?",
    shortAnswer: "I’m a student at Universitas Negeri Surabaya.",
    answer: "I’m a student at Universitas Negeri Surabaya. Alongside my studies, I’m focused on learning software development, especially Flutter, Dart, mobile app development, UI/UX, and practical digital product building.",
    category: "Education",
    keywords: ["study", "university", "campus", "unesa", "universitas negeri surabaya", "college", "student"],
    followUps: [
      {
        id: "study-1",
        question: "What semester are you in?",
        answer: "I’m currently a university student and actively building my software development skills through projects, practice, and continuous learning. This answer can be updated with my exact semester later."
      },
      {
        id: "study-2",
        question: "What are you studying there?",
        answer: "I’m studying at Universitas Negeri Surabaya while focusing my personal development on software engineering, mobile app development, UI/UX, and digital product building."
      },
      {
        id: "study-3",
        question: "Why did you choose software development?",
        answer: "I chose software development because I like building things that are useful, visual, and practical. It allows me to turn ideas into real products."
      }
    ]
  },
  {
    id: "role",
    question: "What kind of role are you interested in?",
    shortAnswer: "I’m interested in Flutter Developer, Mobile App Developer, and Frontend Developer roles.",
    answer: "I’m interested in roles related to Flutter development, mobile app development, frontend development, and product-focused software engineering. I enjoy working on clean interfaces, practical features, and user experiences that feel simple but useful.",
    category: "Career",
    keywords: ["role", "position", "developer", "flutter developer", "mobile developer", "frontend"],
    followUps: [
      {
        id: "role-1",
        question: "Why mobile development?",
        answer: "I like mobile development because apps are close to users. A good mobile app needs clean UI, smooth flow, and practical features, which makes it interesting to build."
      },
      {
        id: "role-2",
        question: "Are you also interested in frontend web?",
        answer: "Yes, I’m also interested in frontend web development, especially building clean portfolio websites, landing pages, and interactive user interfaces."
      },
      {
        id: "role-3",
        question: "What kind of team do you want to join?",
        answer: "I want to join a team where I can learn from experienced people, receive feedback, contribute to real tasks, and grow as a developer."
      }
    ]
  },
  {
    id: "contribute",
    question: "What can you contribute to a team?",
    shortAnswer: "I can contribute consistency, curiosity, UI taste, and the ability to build practical features.",
    answer: "I can contribute by building clean mobile interfaces, turning ideas into working prototypes, learning quickly, and improving through feedback. I’m still growing as a student developer, but I’m serious about writing better code, understanding product needs, and becoming useful in a real team.",
    category: "Personal",
    keywords: ["contribute", "team", "teamwork", "value", "strength"],
    followUps: [
      {
        id: "contribute-1",
        question: "What is your strongest quality?",
        answer: "My strongest quality is consistency. I’m willing to learn, practice, ask questions, and improve step by step until the result becomes better."
      },
      {
        id: "contribute-2",
        question: "How do you handle feedback?",
        answer: "I see feedback as part of the process. If something can be improved, I prefer to fix it instead of defending bad code like it is a family heirloom."
      },
      {
        id: "contribute-3",
        question: "Can you work in a team?",
        answer: "Yes. I can communicate clearly, follow project direction, ask when something is unclear, and contribute to tasks responsibly."
      }
    ]
  },
  {
    id: "skills",
    question: "What are your main skills?",
    shortAnswer: "Flutter, Dart, Firebase, Supabase, REST APIs, Git, GitHub, and UI/UX basics.",
    answer: "My main skills include Flutter, Dart, Firebase, Supabase, REST API integration, Git, GitHub, and modern frontend basics. I’m also improving my UI/UX taste, clean architecture understanding, state management, and product thinking through real projects.",
    category: "Skills",
    keywords: ["skills", "tech stack", "technology", "tools", "programming"],
    followUps: [
      {
        id: "skills-1",
        question: "What is your strongest technical skill?",
        answer: "My strongest technical focus right now is Flutter and Dart for mobile app development."
      },
      {
        id: "skills-2",
        question: "Are you learning backend too?",
        answer: "Yes, I’m learning backend-related tools such as Firebase, Supabase, REST APIs, and basic database concepts so my apps can be more useful and connected."
      },
      {
        id: "skills-3",
        question: "What tools do you use?",
        answer: "I use Flutter, Dart, Firebase, Supabase, Git, GitHub, VS Code, Figma, Tailwind CSS, Next.js, and TypeScript."
      }
    ]
  },
  {
    id: "software",
    question: "What kind of software do you build?",
    shortAnswer: "I build mobile apps, portfolio websites, productivity tools, and simple digital products.",
    answer: "I build mobile apps, portfolio websites, productivity tools, and simple digital products. My focus is clean UI, smooth user experience, and practical features that solve real problems without making the interface feel complicated.",
    category: "Work",
    keywords: ["software", "build", "apps", "website", "mobile app", "product"],
    followUps: [
      {
        id: "software-1",
        question: "Do you build mobile apps?",
        answer: "Yes. My main focus is mobile app development using Flutter and Dart."
      },
      {
        id: "software-2",
        question: "Do you build websites?",
        answer: "Yes, I can build clean portfolio websites, landing pages, and simple frontend interfaces using modern tools like Next.js and Tailwind CSS."
      },
      {
        id: "software-3",
        question: "What makes your software different?",
        answer: "I try to focus on clean UI, simple user flow, and practical features instead of adding random complexity just to look busy."
      }
    ]
  },
  {
    id: "projects",
    question: "Tell me about your projects.",
    shortAnswer: "My projects focus on mobile development, UI design, data handling, and product thinking.",
    answer: "My projects include Retailytics Dashboard (a real-time React + Firebase sales analytics dashboard), Dark Market (a Flutter e-commerce app), Kajian Islam & Mental Health, MeowPhoria, Guardify, and this Next.js Portfolio Website. Each project helps me practice software logic, UI design, data handling, and product thinking.",
    category: "Work",
    keywords: ["projects", "portfolio", "github", "app", "repository"],
    followUps: [
      {
        id: "projects-1",
        question: "What is your best project?",
        answer: "My featured project is Retailytics Dashboard, a real-time retail sales analytics dashboard built with React, React Router, and Firebase with transaction filtering."
      },
      {
        id: "projects-2",
        question: "What did you learn from your projects?",
        answer: "I learned UI composition, navigation, state management, data structure, API/database integration basics, and how to think more clearly about user flow."
      },
      {
        id: "projects-3",
        question: "Where can I see your code?",
        answer: "You can see my work and repositories on GitHub."
      }
    ]
  },
  {
    id: "why-flutter",
    question: "Why did you choose Flutter?",
    shortAnswer: "Flutter helps me build clean mobile apps quickly with one codebase.",
    answer: "I chose Flutter because it lets me build beautiful mobile apps with one codebase. I like how fast it is for creating interfaces, testing ideas, and building apps that can run on multiple platforms while keeping the development experience practical.",
    category: "Skills",
    keywords: ["flutter", "dart", "why flutter", "mobile framework"],
    followUps: [
      {
        id: "why-flutter-1",
        question: "What do you like most about Flutter?",
        answer: "I like Flutter’s widget system, fast UI development, hot reload, and the ability to build clean interfaces quickly."
      },
      {
        id: "why-flutter-2",
        question: "Is Flutter good for beginners?",
        answer: "Flutter is beginner-friendly in some ways, but it still requires discipline. The UI is fun, but state management will humble you quickly, as it should."
      },
      {
        id: "why-flutter-3",
        question: "Do you use Firebase with Flutter?",
        answer: "Yes, I’m learning how to use Firebase with Flutter for authentication, database features, and app backend functionality."
      }
    ]
  },
  {
    id: "learning",
    question: "What are you currently learning?",
    shortAnswer: "I’m learning Flutter architecture, Firebase, Supabase, REST APIs, UI/UX, and clean code.",
    answer: "I’m currently learning Flutter architecture, state management, Firebase, Supabase, REST APIs, UI/UX design, and clean code practices. As a university student, I’m focused on becoming better at building apps that are not only functional, but also clean, stable, and easy to use.",
    category: "Education",
    keywords: ["learning", "currently learning", "study", "improve", "progress"],
    followUps: [
      {
        id: "learning-1",
        question: "What are you focusing on right now?",
        answer: "Right now, I’m focusing on improving my Flutter skills, building real projects, and understanding how to structure apps better."
      },
      {
        id: "learning-2",
        question: "Are you learning UI/UX?",
        answer: "Yes, I’m learning UI/UX because good apps are not only about code. They also need clear layout, smooth flow, and design that does not make users suffer unnecessarily."
      },
      {
        id: "learning-3",
        question: "Are you learning databases?",
        answer: "Yes, I’m learning Firebase, Supabase, and basic database concepts so I can build apps with real data and user features."
      }
    ]
  },
  {
    id: "freelance",
    question: "Are you available for freelance work?",
    shortAnswer: "Yes, I’m open to small freelance projects and collaborations.",
    answer: "Yes, I’m open to small freelance projects, collaboration, and practical digital product work. I’m especially interested in mobile apps, simple landing pages, portfolio websites, and useful tools that need clean design and reliable implementation.",
    category: "Career",
    keywords: ["freelance", "client", "available", "project", "hire"],
    followUps: [
      {
        id: "freelance-1",
        question: "What kind of freelance work can you do?",
        answer: "I can help with simple mobile app prototypes, portfolio websites, landing pages, UI implementation, and small digital product concepts."
      },
      {
        id: "freelance-2",
        question: "Can you build websites too?",
        answer: "Yes, I can build clean portfolio websites and simple frontend pages using tools like Next.js, Tailwind CSS, and TypeScript."
      },
      {
        id: "freelance-3",
        question: "How can clients contact you?",
        answer: "Clients can contact me through the contact links available on this portfolio."
      }
    ]
  },
  {
    id: "workflow",
    question: "How do you work on a project?",
    shortAnswer: "I start from the problem, plan the flow, design the UI, then build and improve it.",
    answer: "I usually start by understanding the problem first, then planning the user flow, designing the interface, building the main features, and improving the result through testing and feedback. I prefer simple solutions that are clear, useful, and maintainable.",
    category: "Work",
    keywords: ["workflow", "process", "project", "work", "build process"],
    followUps: [
      {
        id: "workflow-1",
        question: "Do you plan before coding?",
        answer: "Yes. I usually think about the problem, user flow, and main features before coding so the project does not become a beautiful mess."
      },
      {
        id: "workflow-2",
        question: "How do you handle bugs?",
        answer: "I break the problem down, check the error, inspect the logic, search documentation when needed, and fix it step by step instead of randomly changing code like a keyboard exorcism."
      },
      {
        id: "workflow-3",
        question: "How do you improve a project?",
        answer: "I improve a project by testing the flow, checking the UI, simplifying confusing parts, and refining the code structure."
      }
    ]
  },
  {
    id: "goal",
    question: "What is your long-term goal?",
    shortAnswer: "I want to become a strong software engineer and build wealth through real estate.",
    answer: "My long-term goal is to become a skilled software engineer and eventually build wealth through real estate investment. For now, as a student at Universitas Negeri Surabaya, I’m sharpening my skills by building useful digital products, improving my discipline, and learning how real products are made.",
    category: "Personal",
    keywords: ["goal", "future", "career", "real estate", "long term"],
    followUps: [
      {
        id: "goal-1",
        question: "Why real estate?",
        answer: "I’m interested in real estate because it is a long-term asset-building path. I want to combine technical skills, discipline, and financial growth over time."
      },
      {
        id: "goal-2",
        question: "What is your career goal?",
        answer: "My career goal is to become a reliable software engineer who can build useful products, work well in a team, and keep improving over time."
      },
      {
        id: "goal-3",
        question: "What are you doing now to reach that goal?",
        answer: "Right now, I’m building projects, learning Flutter, improving my UI/UX taste, studying backend tools, and preparing myself for internship or work opportunities."
      }
    ]
  },
  {
    id: "contact",
    question: "How can I contact you?",
    shortAnswer: "You can reach me through the contact links on this portfolio.",
    answer: "You can contact me through the contact links available on this portfolio. I’m open to internship opportunities, freelance work, collaboration, and useful project conversations.",
    category: "Contact",
    keywords: ["contact", "email", "whatsapp", "phone", "linkedin", "github", "instagram"],
    followUps: [
      {
        id: "contact-1",
        question: "Where can I contact you?",
        answer: "You can use the contact links provided in the Connect section of this portfolio."
      },
      {
        id: "contact-2",
        question: "Where can I see your code?",
        answer: "You can see my work and repositories through the GitHub link on this portfolio."
      },
      {
        id: "contact-3",
        question: "Are you open to collaboration?",
        answer: "Yes, I’m open to collaboration, internship opportunities, freelance work, and useful project conversations."
      }
    ]
  }
];

export type Project = {
  title: string;
  description: string;
  image: string;
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  featuredLabel?: string;
};

export const portfolioProfile = {
  brand: "MarkDev",
  name: "Mark Ronaldo Fernandez",
  role: "Front-End / Full-Stack Web Developer",
  siteUrl: "https://markdev-portfolio.vercel.app",
  email: "mrfernandezdev@gmail.com",
  githubUrl: "https://github.com/mfernandez0928",
  linkedinUrl: "https://linkedin.com/in/mark-ronaldo-fernandez",
  // Replace this with a real hosted resume URL or add a file at /public/resume.pdf.
  resumeUrl: "/resume.pdf",
  intro:
    "I help turn ideas into polished, responsive web experiences with modern front-end development, practical full-stack thinking, and a strong focus on usability.",
  about:
    "I'm a developer focused on building interfaces that look professional, work smoothly across devices, and stay easy to use. My strongest work sits at the intersection of front-end implementation, clean design decisions, and product-minded problem solving. I enjoy taking a concept from rough direction to a finished experience that feels reliable, intentional, and ready to show to recruiters, clients, or real users.",
  strengthSummary: [
    "Responsive UI implementation with React, Next.js, and Tailwind CSS",
    "Clear component structure and maintainable TypeScript code",
    "Strong attention to spacing, readability, and visual hierarchy",
  ],
  buildsEnjoyed: [
    "Dashboards and productivity tools",
    "Service and business websites with clean presentation",
    "Portfolio and product pages that need a stronger first impression",
  ],
};

export const siteSections = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];

export const heroMetrics = [
  {
    label: "Focus",
    value: "UI that feels sharp",
    detail: "Modern interfaces built for clarity, speed, and trust.",
  },
  {
    label: "Approach",
    value: "Practical product thinking",
    detail: "Clean solutions that support both user goals and business needs.",
  },
  {
    label: "Availability",
    value: "Open to work",
    detail: "Actively looking for interviews, freelance work, and collaborations.",
  },
];

export const strengths = [
  "Front-end builds with strong layout, spacing, and component consistency",
  "Responsive experiences that hold up well on mobile and desktop",
  "Product-minded decisions that keep interfaces clear and easy to trust",
];

// Update these project entries first when customizing the portfolio.
export const featuredProjects: Project[] = [
  {
    title: "Budget Tracker Pro",
    description:
      "A finance dashboard concept focused on clean information hierarchy, approachable charts, and day-to-day budget management.",
    image: "/images/projects/BudgetTrackerPro.png",
    stack: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    liveUrl: "https://budget-tracker-pro-one.vercel.app/dashboard",
    githubUrl: "https://github.com/mfernandez0928/budgetrackerpro.git",
    featuredLabel: "Featured",
  },
  {
    title: "Lumina Resort Dashboard",
    description:
      "A hospitality web app concept with a polished dashboard experience, responsive sections, and a stronger visual presentation than a typical starter build.",
    image: "/images/projects/Lumina-dashboard.png",
    stack: ["React", "Tailwind CSS", "Responsive UI"],
    liveUrl: "https://resort-pos.vercel.app/",
    githubUrl: "https://github.com/mfernandez0928/resort-pos.git",
  },
  {
    title: "Clinic Care System",
    description:
      "A healthcare-focused interface exploring service organization, appointment flows, and practical UI clarity for real-world users.",
    image: "/images/projects/clinic-care.png",
    stack: ["React", "CSS", "Responsive Design"],
    githubUrl: "https://github.com/mfernandez0928/cliniccaresystem",
  },
  {
    title: "To-do List App",
    description:
      "A simple productivity app with authentication, clear task states, and a structure built to stay easy to understand and expand.",
    image: "/images/projects/to-do-list.png",
    stack: ["React", "Firebase", "Google Sign-in", "Vite"],
    liveUrl: "https://todolist-green-eight.vercel.app/",
    githubUrl: "https://github.com/mfernandez0928/todolist",
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    description: "The tools I rely on most when building polished, responsive interfaces.",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Responsive Design"],
  },
  {
    title: "Backend",
    description: "Supporting technologies for APIs, data handling, and full-stack workflows.",
    items: ["Node.js", "Express", "REST APIs", "MySQL", "Firebase", "Zod"],
  },
  {
    title: "Tools",
    description: "Everyday tooling for shipping, collaboration, and iteration.",
    items: ["Git", "GitHub", "Vercel", "Figma", "VS Code", "PNPM"],
  },
];

// Keep this timeline honest. Replace placeholder milestones with real work, education, or freelance experience.
export const experienceTimeline = [
  {
    period: "2026",
    title: "Refining a recruiter-ready portfolio and product-focused front-end work",
    description:
      "Focused on improving project quality, writing stronger case-study-style summaries, and presenting my work in a way that feels credible to hiring teams and clients.",
    notes: "Good place to add your current goals, freelance work, or active job search focus.",
  },
  {
    period: "2025",
    title: "Built hands-on projects with React, TypeScript, and full-stack fundamentals",
    description:
      "Shipped portfolio pieces that strengthened my skills in responsive interfaces, reusable components, authentication flows, and practical application structure.",
    notes: "You can swap this with bootcamp, internship, freelance, or college milestones.",
  },
  {
    period: "Earlier",
    title: "Started learning by building and iterating consistently",
    description:
      "Developed core web foundations through self-driven practice, personal projects, and repeated improvement of design, layout, and front-end implementation skills.",
    notes: "Keep this concise and specific if you want to mention how you began.",
  },
];

export const contactLinks = [
  {
    label: "Email",
    value: portfolioProfile.email,
    href: `mailto:${portfolioProfile.email}`,
    icon: "mail",
    external: false,
  },
  {
    label: "GitHub",
    value: "@mfernandez0928",
    href: portfolioProfile.githubUrl,
    icon: "github",
    external: true,
  },
  {
    label: "LinkedIn",
    value: "Mark Ronaldo Fernandez",
    href: portfolioProfile.linkedinUrl,
    icon: "linkedin",
    external: true,
  },
];

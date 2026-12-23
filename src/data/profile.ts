export type ProjectId = "jarvis" | "reunite" | "web-experiments";

export interface ProfileProject {
  readonly id: ProjectId;
  readonly index: string;
  readonly name: string;
  readonly category: string;
  readonly type: string;
  readonly status: string;
  readonly summary: string;
  readonly description: string;
  readonly context: readonly string[];
  readonly technologies: readonly string[];
  readonly visualMode: "acoustic-chrome" | "converge-nodes" | "lattice-grid";
  readonly githubProfileUrl?: string;
  readonly note: string;
}

export interface SkillGroup {
  readonly index: string;
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly items: readonly {
    readonly name: string;
    readonly detail: string;
  }[];
}

export interface InterestArea {
  readonly index: string;
  readonly title: string;
  readonly items: readonly string[];
}

export interface SocialLink {
  readonly id: "email" | "github" | "linkedin" | "instagram";
  readonly label: string;
  readonly handle: string;
  readonly href: string;
  readonly external: boolean;
}

/**
 * Canonical site origin used for metadata, canonical URLs, sitemap,
 * robots.txt, and JSON-LD. Set NEXT_PUBLIC_SITE_URL in deployment env.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://anurag-pandey.netlify.app";

/**
 * Single source of truth for Anurag Pandey's personal portfolio data.
 * Every statement strictly reflects the supplied personal information document.
 */
export const PROFILE = {
  brandName: "Annii",
  brandDisplay: "Annii",
  fullName: "Anurag Pandey",
  preferredName: "Anurag",
  location: "Greater Noida, Uttar Pradesh, India",
  coordinates: "28.4744° N, 77.5040° E",
  status: "College Student · Seeking Internships",
  shortRole: "B.Tech CSE (Core) Student",
  identities: [
    "Computer Science and Engineering Student",
    "Aspiring Software Developer",
    "Technology Enthusiast",
  ] as const,
  headlineTagline:
    "Pursuing software development, modern web interfaces, Python programming, AI integration, and cloud fundamentals.",
  education: {
    degree: "Bachelor of Technology (B.Tech)",
    department: "Computer Science and Engineering (CSE Core)",
    institution: "KCC Institute of Technology",
    university: "Dr. A.P.J. Abdul Kalam Technical University (AKTU)",
    location: "Greater Noida, Uttar Pradesh, India",
    currentYear: "Second Year",
    journeyLabel: "Ongoing Undergraduate Degree",
    academicInterests: [
      "Computer Science Fundamentals",
      "Data Structures and Algorithms",
      "Programming",
      "Software Development",
      "Computer Organization and Architecture",
      "Digital Electronics",
      "Discrete Mathematics",
      "Python Programming",
    ] as const,
  },
  introduction: [
    "My name is Anurag Pandey. I am a Computer Science and Engineering student currently pursuing my B.Tech at KCC Institute of Technology, Greater Noida.",
    "I have a strong interest in technology, programming, software development, and building digital experiences. I enjoy exploring new technologies, learning programming concepts, experimenting with development tools, and turning ideas into practical projects.",
    "My technical learning journey includes frontend development, Python programming, AI-powered applications, and cloud technologies. I believe that practical experience, consistency, experimentation, and continuous learning are important parts of becoming a good developer.",
  ] as const,
  summary:
    "Second-year B.Tech Computer Science and Engineering (CSE Core) student at KCC Institute of Technology (AKTU), Greater Noida. Familiar with HTML, CSS, JavaScript, Python, Git, GitHub, Visual Studio Code, and Netlify, while exploring Google Cloud Platform, BigQuery, and AI-powered applications. Seeking internship opportunities and collaborative projects.",
  careerObjective:
    "To grow as a software developer by strengthening programming fundamentals, building practical applications, and gaining real-world experience through internship opportunities, collaborative projects, and entry-level technical work.",
  focusStatement:
    "Currently focused on improving programming knowledge, developing practical projects, and gaining hands-on experience with modern technologies.",
  skills: [
    {
      index: "01",
      id: "languages",
      title: "Programming Languages",
      subtitle: "Core syntax, logic & experimentation",
      items: [
        {
          name: "Python",
          detail:
            "Basic programming and problem-solving, working with Python libraries, experimenting with voice assistant applications, and learning application development.",
        },
        {
          name: "JavaScript",
          detail:
            "Frontend programming, interactive website functionality, and learning modern JavaScript concepts.",
        },
      ],
    },
    {
      index: "02",
      id: "web",
      title: "Web Development",
      subtitle: "Interfaces, structure & motion",
      items: [
        {
          name: "HTML",
          detail: "Website structure, semantic elements, and page layouts.",
        },
        {
          name: "CSS",
          detail:
            "Styling and layouts, responsive design, visual presentation, animations, and transitions.",
        },
        {
          name: "JavaScript",
          detail:
            "Interactive components, dynamic functionality, and frontend behavior.",
        },
      ],
    },
    {
      index: "03",
      id: "tools",
      title: "Development Tools",
      subtitle: "Workflow, version control & hosting",
      items: [
        {
          name: "Git",
          detail: "Version control fundamentals.",
        },
        {
          name: "GitHub",
          detail: "Repository management, code hosting, and project collaboration.",
        },
        {
          name: "Visual Studio Code",
          detail: "Primary code editor and development environment.",
        },
        {
          name: "Netlify",
          detail: "Website deployment and hosting frontend projects.",
        },
      ],
    },
    {
      index: "04",
      id: "cloud",
      title: "Cloud & Data",
      subtitle: "Ongoing exploration & lab work",
      items: [
        {
          name: "Google Cloud Platform",
          detail:
            "Exploring cloud computing and working through cloud learning labs.",
        },
        {
          name: "BigQuery",
          detail:
            "Learning SQL queries and exploring data analysis and cloud data tools.",
        },
        {
          name: "Cloud Data Analytics",
          detail: "Fundamentals and practical exploration.",
        },
      ],
    },
  ] satisfies readonly SkillGroup[],
  projects: [
    {
      id: "jarvis",
      index: "01",
      name: "Jarvis AI Voice Assistant",
      category: "Python Development / AI / Voice Assistant",
      type: "Personal Learning Project",
      status: "Prototype / Learning Project",
      summary:
        "A personal Python-based voice assistant prototype exploring speech interaction and AI-powered functionality.",
      description:
        "Inspired by intelligent digital assistants, Jarvis explores building a voice-controlled assistant in Python that interacts through speech and connects libraries and AI services. The project serves as a hands-on environment for strengthening Python fundamentals, understanding speech-processing workflows, and experimenting with assistant-style application logic.",
      context: [
        "Improve Python programming skills",
        "Understand speech recognition and voice processing",
        "Explore AI integration and connecting external libraries",
        "Experiment with assistant-style applications",
      ],
      technologies: [
        "Python",
        "Speech-processing libraries",
        "Voice interaction",
        "AI integration",
      ],
      visualMode: "acoustic-chrome",
      githubProfileUrl: "https://github.com/ap5294584-ship-it",
      note: "Abstract visual plate — no project screenshots supplied. Prototype / ongoing learning project.",
    },
    {
      id: "reunite",
      index: "02",
      name: "REUNITE",
      category: "College Mini Project / Academic Project",
      type: "Student Group Project",
      status: "Academic Mini-Project",
      summary:
        "A collaborative college mini-project developed as part of an academic student team.",
      description:
        "REUNITE represents practical academic experience in turning a group concept into a structured technical presentation. Built collaboratively with fellow students, it reflects teamwork, implementation planning, problem coordination, and presenting technical work within an undergraduate curriculum.",
      context: [
        "Academic mini-project within B.Tech CSE Core",
        "Collaborative student group work and coordination",
        "Practical development and implementation workflow",
        "Presenting technical concepts as a team",
      ],
      technologies: [
        "Collaborative development",
        "Teamwork & implementation",
        "Technical presentation",
      ],
      visualMode: "converge-nodes",
      note: "Abstract visual plate — no project documentation or screenshots supplied.",
    },
    {
      id: "web-experiments",
      index: "03",
      name: "Personal Web Development Projects",
      category: "Frontend Development / Web Development",
      type: "Personal Learning and Development",
      status: "Ongoing Learning Experiments",
      summary:
        "A collection of personal frontend experiments created while learning responsive web structure, styling, interactivity, and deployment.",
      description:
        "Built continuously alongside coursework, these web experiments focus on translating visual ideas into responsive browser interfaces. Each build reinforces semantic HTML structure, modern CSS layouts and motion, interactive JavaScript behavior, and shipping sites cleanly through Netlify.",
      context: [
        "Responsive website development and frontend layouts",
        "Interactive components and practical JavaScript",
        "CSS styling, visual hierarchy, and animations",
        "Website deployment workflow using Netlify",
      ],
      technologies: ["HTML", "CSS", "JavaScript", "Git & GitHub", "Netlify"],
      visualMode: "lattice-grid",
      githubProfileUrl: "https://github.com/ap5294584-ship-it",
      note: "Abstract visual plate representing ongoing frontend explorations.",
    },
  ] satisfies readonly ProfileProject[],
  interests: [
    {
      index: "01",
      title: "Software Development",
      items: [
        "Programming",
        "Application development",
        "Problem-solving",
        "Building practical software projects",
      ],
    },
    {
      index: "02",
      title: "Web Development",
      items: [
        "Frontend development",
        "Responsive websites",
        "Interactive interfaces",
        "Modern web technologies",
      ],
    },
    {
      index: "03",
      title: "Artificial Intelligence",
      items: [
        "AI-powered applications",
        "Voice assistants",
        "AI integration",
        "Experimenting with AI tools",
      ],
    },
    {
      index: "04",
      title: "Python Development",
      items: [
        "Python programming",
        "Libraries and modules",
        "Automation experiments",
        "Application development",
      ],
    },
    {
      index: "05",
      title: "Cloud Technologies",
      items: [
        "Google Cloud Platform",
        "BigQuery",
        "Cloud computing fundamentals",
        "Data analytics",
      ],
    },
  ] satisfies readonly InterestArea[],
  learningJourney: [
    {
      step: "01",
      area: "Web Foundations",
      description: "HTML, CSS, JavaScript, responsive layouts, and interactive frontend behavior.",
    },
    {
      step: "02",
      area: "Programming & AI",
      description: "Python programming fundamentals and voice assistant prototype experimentation.",
    },
    {
      step: "03",
      area: "Developer Workflow",
      description: "Git version control, GitHub repositories, Visual Studio Code, and Netlify deployment.",
    },
    {
      step: "04",
      area: "Cloud & Data Labs",
      description: "Google Cloud learning labs, BigQuery SQL fundamentals, and cloud data analytics.",
    },
  ] as const,
  workingApproach: [
    "Exploring new technologies with curiosity",
    "Learning by building practical projects",
    "Working through technical problems step by step",
    "Continuously strengthening programming fundamentals",
    "Experimenting with modern development tools",
    "Combining creativity with engineering structure",
    "Valuing practical experience alongside academics",
    "Open to collaborating on meaningful projects",
  ] as const,
  email: "ap5294584@gmail.com",
  socialLinks: [
    {
      id: "email",
      label: "Email",
      handle: "ap5294584@gmail.com",
      href: "mailto:ap5294584@gmail.com",
      external: false,
    },
    {
      id: "github",
      label: "GitHub",
      handle: "ap5294584-ship-it",
      href: "https://github.com/ap5294584-ship-it",
      external: true,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "anurag-pandey-6685243b0",
      href: "https://www.linkedin.com/in/anurag-pandey-6685243b0/",
      external: true,
    },
    {
      id: "instagram",
      label: "Instagram",
      handle: "@wzz.anii_28",
      href: "https://www.instagram.com/wzz.anii_28/",
      external: true,
    },
  ] satisfies readonly SocialLink[],
} as const;

export const NAV_ITEMS = [
  { id: "about", label: "About", index: "01" },
  { id: "skills", label: "Skill", index: "02" },
  { id: "projects", label: "Project", index: "03" },
  { id: "contact", label: "Contact", index: "04" },
] as const;

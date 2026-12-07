export interface NavLink {
  label: string;
  href: string;
}

export interface Profile {
  name: string;
  initials: string;
  role: string;
  tagline: string;
  summary: string;
  currentlyExploring: string;
  location: string;
  portraitSrc: string;
  portraitAlt: string;
  resumeHref: string;
  email: string;
  phone: string;
  linkedinUrl: string;
  githubUrl: string;
}

export interface ExperienceItem {
  index: string;
  role: string;
  company: string;
  period: string;
  location?: string;
  highlights: string[];
  tags: string[];
}

export type ProjectStatusTone = "live" | "active" | "archive";

export interface ProjectStatus {
  label: string;
  tone: ProjectStatusTone;
}

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  architectureHighlights: string[];
  tags: string[];
  featured?: boolean;
  liveUrl?: string;
  status: ProjectStatus;
}

export interface AchievementItem {
  title: string;
  detail: string;
  year: string;
}

export interface SkillCluster {
  index: string;
  category: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  location: string;
  detail?: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Blog", href: "/blog" },
];

export interface SiteVersion {
  id: "v1" | "v2" | "v3";
  label: string;
  title: string;
  url: string;
}

export const MAIN_SITE_URL = "https://sumanphuyal.com.np";

export const SITE_VERSIONS: SiteVersion[] = [
  {
    id: "v1",
    label: "v1",
    title: "Classic Bento",
    url: "https://v1.sumanphuyal.com.np",
  },
  {
    id: "v2",
    label: "v2",
    title: "Obsidian",
    url: "https://v2.sumanphuyal.com.np",
  },
  {
    id: "v3",
    label: "v3",
    title: "Warm Stone Editorial (Default)",
    url: "https://v3.sumanphuyal.com.np",
  },
];

export const PROFILE: Profile = {
  name: "Suman Phuyal",
  initials: "SP",
  role: "Backend Developer · ECE Engineer",
  tagline: "I engineer systems from the socket up.",
  summary:
    "Electronics, Communication & Information Engineering student at IOE Thapathali Campus — building from raw sockets and HTTP parsers to production Django APIs and real-time systems.",
  currentlyExploring: "AI × Backend Systems",
  location: "Kathmandu, Nepal",
  portraitSrc: "/suman_phuyal_photo-transparent.png",
  portraitAlt: "Portrait of Suman Phuyal",
  resumeHref: "/CV_Suman_Phuyal_V3.pdf",
  email: "sfuyal59@gmail.com",
  phone: "+977-9861840424",
  linkedinUrl: "https://www.linkedin.com/in/suman-phuyal-85595a209/",
  githubUrl: "https://github.com/suman03-en",
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    index: "01",
    role: "Python Developer Intern",
    company: "ITtogether.com.au",
    period: "2025 · 6 Months",
    location: "Remote — Australia",
    highlights: [
      "Developed and delivered software applications using Django following industry best practices for project structure and code quality.",
      "Built and integrated REST APIs to support core application features, handling data models, business logic, and PostgreSQL interactions.",
      "Collaborated in a remote engineering environment, participating in code reviews and iterative feature delivery.",
    ],
    tags: ["Django", "REST API", "PostgreSQL"],
  },
  {
    index: "02",
    role: "Backend Development Journey",
    company: "Self-Driven Engineering",
    period: "2024 — Present",
    highlights: [
      "Mastered Django, Django REST Framework, and Django Channels for asynchronous WebSocket communication.",
      "Developed practical fluency in PostgreSQL query optimization, Redis caching/channel layers, and Docker containerization.",
      "Deep-dived into low-level networking, socket programming, and HTTP/1.1 protocol implementation from scratch.",
    ],
    tags: ["Python", "Docker", "Redis"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "teacher2discord",
    title: "Teacher2Discord",
    subtitle: "Class Announcement Platform",
    description:
      "Broadcast class announcements, assignments, and files directly to student Discord servers using webhooks, solving fragmented class communication.",
    architectureHighlights: [
      "Webhook dispatch pipeline with Django and PostgreSQL persistence",
      "Structured announcement, assignment, and attachment routing",
    ],
    tags: ["Django", "PostgreSQL", "Discord Webhooks"],
    featured: true,
    liveUrl: "https://teacher2discord.onrender.com",
    status: { label: "Live", tone: "live" },
  },
  {
    slug: "connecthub",
    title: "ConnectHub",
    subtitle: "Social Networking Platform",
    description:
      "Full-featured social platform with real-time chat, user profiles, and a follow/unfollow system with optimized database queries.",
    architectureHighlights: [
      "Asynchronous WebSocket chat rooms powered by Django Channels and Redis channel layers",
      "Containerized multi-service workflow with Docker and PostgreSQL",
    ],
    tags: ["Django Channels", "WebSocket", "Redis", "PostgreSQL", "Docker"],
    status: { label: "Active", tone: "active" },
  },
  {
    slug: "gradus",
    title: "Gradus",
    subtitle: "Internal Marks Evaluation System",
    description:
      "Classroom management system enabling teachers to assign and grade tasks, assignments, and reports with real-time student progress tracking.",
    architectureHighlights: [
      "Role-based access separating student grade views from teacher evaluation dashboards",
      "REST API backend backed by Django and PostgreSQL with a React frontend",
    ],
    tags: ["Django", "REST API", "React", "PostgreSQL"],
    status: { label: "Active", tone: "active" },
  },
  {
    slug: "custom-web-server",
    title: "Custom Web Server",
    subtitle: "HTTP Parser & Config Tokenizer",
    description:
      "Built an HTTP parser from scratch and implemented a configuration file tokenizer with a custom lexer for low-level networking.",
    architectureHighlights: [
      "Manual TCP socket handling and HTTP/1.1 request line & header parsing",
      "Custom RegEx-driven configuration file lexer and tokenizer",
    ],
    tags: ["Python", "Sockets", "RegEx", "HTTP"],
    status: { label: "2024", tone: "archive" },
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: "IEEE CASS Student Design Competition — Nepal Region Winner",
    detail:
      "Winner in the Nepal Region of the IEEE Circuits and Systems Society (CASS) Student Design Competition.",
    year: "2025",
  },
  {
    title: "Department Topper",
    detail:
      "Achieved the highest marks in the Fourth Semester with a score of 89%.",
    year: "2025",
  },
  {
    title: "Golden Jubilee Scholarship",
    detail:
      "Awarded by the Embassy of India, Kathmandu, for academic excellence; selected as one of the top merit-based scholars in Nepal.",
    year: "2023",
  },
];

export const SKILL_CLUSTERS: SkillCluster[] = [
  {
    index: "01",
    category: "Languages",
    items: ["Python", "JavaScript", "SQL", "C/C++", "HTML/CSS"],
  },
  {
    index: "02",
    category: "Frameworks",
    items: [
      "Django",
      "Django Channels",
      "Django REST Framework",
      "Celery",
      "React",
    ],
  },
  {
    index: "03",
    category: "Tools & DevOps",
    items: ["Docker", "PostgreSQL", "Redis", "Git/GitHub", "VS Code"],
  },
  {
    index: "04",
    category: "ML & Data",
    items: ["NumPy", "Pandas", "Matplotlib", "Data Science"],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "Bachelor in Electronics, Communication & Information Engineering",
    institution: "Institute of Engineering, Thapathali Campus",
    period: "2023 — 2027 (Expected)",
    location: "Kathmandu, Nepal",
  },
  {
    degree: "Higher Secondary (+2 Science)",
    institution: "Xavier International College",
    period: "2021 — 2023",
    location: "Kathmandu, Nepal",
    detail: "CGPA: 3.67",
  },
  {
    degree: "Secondary Education Examination (SEE)",
    institution: "Triyuga English Medium Secondary School",
    period: "2021",
    location: "Udayapur, Nepal",
    detail: "CGPA: 4.00",
  },
];

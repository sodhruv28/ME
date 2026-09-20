export type Project = {
  id: string;
  title: string;
  desc: string;
  stack: string;
  link?: string;
  external?: string;
};

export const projects: Project[] = [
  {
    id: "01",
    title: "Parth - Therapy Centre Management System",
    desc: "Therapy centre management app and web admin panel, independently released on Google Play Store.",
    stack: "Flutter · Supabase · GetX · Google Play Console",
    external: "https://play.google.com/store/apps/details?id=com.parthcare.app",
  },
  {
    id: "02",
    title: "FTD Innovations - Drone & Defense Commercial Platform",
    desc: "Marketing site with GSAP scroll-led motion, SVG animation paths, a coverflow product slider, and responsive canvas scaling.",
    stack: "Next.js 14 · TypeScript · Tailwind CSS · GSAP",
    external: "https://www.ftd-innovations.com/",
  },
  {
    id: "03",
    title: "AI Resume Scanner",
    desc: "Parses resumes against JDs, ranks candidates with AI match scores.",
    stack: "React · Node.js · Gemini API · MongoDB",
    link: "https://github.com/sodhruv28/RESUME-scanning",
    external: "https://ai-resume-scan.netlify.app",
  },
  {
    id: "04",
    title: "Aid-LINK - Tender Scraper & Monitoring Platform",
    desc: "Tender scraping and monitoring platform that collected from 32 international sources. A recorded full run processed 1,732 tenders from 27 sources in 1 hour 33 minutes.",
    stack: "React.js · Node.js · Express.js · MongoDB · C#/.NET · Selenium · SSE",
    external: "https://aid-link.com/",
  },
  {
    id: "05",
    title: "Chat & Video App",
    desc: "One-to-one chat with read receipts, typing indicators, and WebRTC video calling.",
    stack: "MERN · Socket.IO · WebRTC · Firebase",
    link: "https://github.com/sodhruv28/chatting",
    external: "https://chattingvc.netlify.app",
  },
];

export const skillCategories = [
  {
    id: "AI",
    label: "AI & GENAI",
    skills: [
      "Gemini API",
      "Prompt Engineering",
      "LLM Document Parsing",
      "AI-driven UI",
    ],
  },
  {
    id: "FE",
    label: "FRONTEND",
    skills: ["React.js", "Next.js", "Flutter", "Tailwind CSS", "TypeScript"],
  },
  {
    id: "BE",
    label: "BACKEND",
    skills: [
      "Node.js",
      "Express.js",
      "Socket.IO",
      "WebRTC",
      "REST API Design",
    ],
  },
  {
    id: "DB",
    label: "DATA & INFRA",
    skills: ["MongoDB", "Supabase", "MySQL", "Firebase", "Redis", "Render"],
  },
] as const;

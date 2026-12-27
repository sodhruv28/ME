export type Project = {
  id: string;
  title: string;
  desc: string;
  stack: string[];
  link?: string;
  external?: string;
  /** Add a public screenshot path when available, e.g. /projects/parth.webp. */
  image?: string;
  imageFit?: "cover" | "contain";
};

export const projects: Project[] = [
  {
    id: "01",
    title: "Parth - Therapy Centre Management System",
    desc: "I built the Flutter app and web dashboard for a therapy centre and published the app on Google Play.",
    stack: ["Flutter", "Supabase", "GetX", "Google Play Console"],
    external: "https://play.google.com/store/apps/details?id=com.parthcare.app",
    image: "/projects/parth.jpeg",
    imageFit: "contain",
  },
  {
    id: "02",
    title: "FTD Innovations - Drone & Defense Commercial Platform",
    desc: "Marketing site with GSAP scroll-led motion, SVG animation paths, a coverflow product slider, and responsive canvas scaling.",
    stack: ["Next.js 14", "TypeScript", "Tailwind CSS", "GSAP"],
    external: "https://www.ftd-innovations.com/",
    image: "/projects/ftd.png",
  },
  {
    id: "03",
    title: "AI Resume Scanner",
    desc: "Compares resumes with a job description and ranks candidates using match scores from Gemini.",
    stack: ["React", "Node.js", "Gemini API", "MongoDB"],
    link: "https://github.com/sodhruv28/RESUME-scanning",
    external: "https://ai-resume-scan.netlify.app",
    image: "/projects/resume.png",
  },
  {
    id: "04",
    title: "Aid-LINK - Tender Scraper & Monitoring Platform",
    desc: "Tender scraping and monitoring platform that collected from 32 international sources. A recorded full run processed 1,732 tenders from 27 sources in 1 hour 33 minutes.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "C#/.NET", "Selenium", "SSE"],
    external: "https://aid-link.com/",
    image: "/projects/aid-link.png",
  },
];

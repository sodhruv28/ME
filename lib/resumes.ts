import { existsSync } from "node:fs";
import path from "node:path";
import { siteConfig } from "./site";

const definitions = [
  { title: "Full Stack Developer", file: "Full-Stack-Developer", description: "Web, mobile and backend development", primary: true },
  { title: "Flutter Developer", file: "Flutter-Developer", description: "Mobile apps and Android releases", primary: false },
  { title: "AI Application Developer", file: "AI-Developer", description: "AI integration and computer vision", primary: false },
];

const exists = (file: string) => existsSync(path.join(process.cwd(), "public", file));

export const resumes = definitions.map(item => {
  const specialized = "/resumes/Dhruv-Solanki-" + item.file + ".pdf";
  const href = item.primary && !exists(specialized) ? siteConfig.links.resume : specialized;
  return { ...item, href, available: exists(href) };
});

export const availableResumes = resumes.filter(item => item.available);

import { InspoSection } from "@/components/inspo-section";

const techStack = [
  { category: "LANGUAGES", tools: ["JavaScript", "TypeScript", "Python", "Dart", "SQL"] },
  { category: "FRONTEND", tools: ["React.js", "Next.js", "Redux Toolkit", "Tailwind CSS", "GSAP"] },
  { category: "BACKEND", tools: ["Node.js", "Express.js", "FastAPI", "REST APIs", "Socket.IO"] },
  { category: "DATABASES", tools: ["MongoDB", "PostgreSQL", "MySQL", "Supabase", "Prisma"] },
  { category: "MOBILE", tools: ["Flutter", "GetX", "Firebase", "OneSignal"] },
  { category: "AI & COMPUTER VISION", tools: ["Gemini API", "YOLO", "OpenCV", "PyTorch"] },
  { category: "CLOUD & DEVOPS", tools: ["AWS EC2", "Render", "Vercel", "Docker"] },
  { category: "TESTING & TOOLS", tools: ["Git", "GitHub", "Playwright", "Selenium"] },
  { category: "INTEGRATIONS", tools: ["WebRTC", "OAuth", "JWT", "Stripe"] },
];

export function TechStack() {
  return (
    <InspoSection
      id="techstack"
      index="05 / SKILLS"
      title="My tech stack"
      headerMeta="TOOLS USED ACROSS PROJECTS"
    >
      <div className="inspo-tech-list">
        {techStack.map((group) => (
          <div className="inspo-tech-row" key={group.category}>
            <span className="inspo-tech-cat">{group.category}</span>
            <div className="inspo-tech-pills">
              {group.tools.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </InspoSection>
  );
}

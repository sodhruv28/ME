import { InspoSection } from "@/components/inspo-section";

const techStack = [
  {
    category: "[A] FRONT-END ENGINEERING",
    tools: ["React.js", "Flutter", "Next.js", "TypeScript", "JavaScript", "Redux", "HTML", "CSS", "Tailwind CSS", "GSAP"],
  },
  {
    category: "[B] BACK-END & APIS",
    tools: ["Node.js", "Express.js", "REST APIs", "Socket.IO", "WebRTC", "C# / .NET"],
  },
  {
    category: "[C] AI & DATA",
    tools: ["Gemini API", "Prompt Engineering", "LLM Integrations", "Selenium", "Web Scraping"],
  },
  {
    category: "[D] DATABASE & INFRA",
    tools: ["MongoDB", "Supabase", "MySQL", "Firebase", "Redis", "AWS EC2", "Render"],
  },
  {
    category: "[E] TOOLS & WORKFLOW",
    tools: ["Git / GitHub", "Postman", "Google Play Console", "VS Code", "Figma"],
  },
];

export function TechStack() {
  return (
    <InspoSection
      id="techstack"
      index="05 / SKILLS"
      title="My tech stack"
      headerMeta="TOOLS & TECHNOLOGIES"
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

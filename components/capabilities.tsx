import { InspoSection } from "@/components/inspo-section";

const capabilities = [
  { title: "Front-end Architecture", sub: "Own frontend architecture from initial design through production deployment." },
  { title: "Full-Stack Development", sub: "Take a product from requirements to launch across the frontend and backend." },
  { title: "React & Next.js Development", sub: "Build responsive interfaces and server-rendered pages with React and Next.js." },
  { title: "Flutter & Mobile App Development", sub: "Develop cross-platform apps with Flutter and publish Android releases on Google Play." },
  { title: "REST API Development", sub: "Design REST endpoints and connect web and mobile clients to shared services." },
  { title: "Gemini / LLM API Integration", sub: "Use Gemini to compare resumes with job descriptions and score matches." },
  { title: "AI-Assisted Development", sub: "Use coding assistants to prototype features and review implementation options." },
  { title: "Real-time Systems", sub: "Build live chat and video calls with Socket.IO and WebRTC." },
  { title: "Cloud & Deployment", sub: "Deploy apps on AWS EC2 and Render and automate releases with CI/CD." },
];

export function Capabilities() {
  return (
    <InspoSection
      id="capabilities"
      index="02 / CAPABILITIES"
      title="What I build"
      headerMeta="AREAS OF FOCUS"
    >
      <div className="inspo-cap-list">
        {capabilities.map((cap, i) => (
          <div className="inspo-cap-row" key={cap.title}>
            <span className="inspo-cap-num">/{String(i + 1).padStart(2, "0")}</span>
            <div className="inspo-cap-info">
              <h3>{cap.title}</h3>
              <p>{cap.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </InspoSection>
  );
}

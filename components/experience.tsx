import { SectionTitle } from "@/components/section-title";

// Project experience supplied by Dhruv; no unverified employers or dates.
const experience = [
  { name: "Parth", role: "Flutter app & web admin development", detail: "Live on Google Play" },
  { name: "FTD Innovations", role: "Interactive commercial website development", detail: "Next.js · GSAP" },
  { name: "Aid-LINK", role: "Full-stack tender scraping & monitoring", detail: "32 international sources" },
  { name: "AI Resume Scanner", role: "AI-powered resume matching", detail: "React · Gemini API" },
  { name: "Chat & Video App", role: "Real-time messaging & video calling", detail: "Socket.IO · WebRTC" },
];

export function Experience() {
  return (
    <section id="experience" className="experience-section panel">
      <div className="experience-heading"><SectionTitle background="EXPERIENCE" title="EXPERIENCE" /><p>Independent project experience</p></div>
      <div className="experience-list">
        {experience.map((item) => <article className="experience-row" key={item.name} data-reveal><div><h3>{item.name}</h3><p>{item.role}</p></div><span>{item.detail}</span></article>)}
      </div>
    </section>
  );
}

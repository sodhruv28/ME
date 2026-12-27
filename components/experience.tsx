import { InspoSection } from "@/components/inspo-section";

const experience = [
  {
    date: "[2023-24] REMOTE - JAN 2023 - MAY 2024",
    company: "AANATKAL",
    role: "Full Stack Developer",
    detail: [
      "Built Aid-LINK tender scraping platform collecting from 32 international sources.",
      "Developed Node.js scrapers, React frontend, MongoDB backend, and SSE real-time updates.",
      "A single recorded run processed 1,732 tenders from 27 sources in 1 hour 33 minutes.",
    ],
    tech: "React.js · Node.js · Express.js · MongoDB · C#/.NET · Selenium · SSE",
  },
  {
    date: "[2022-23] REMOTE - FEB 2022 - JAN 2023",
    company: "Independent",
    role: "Flutter & Full Stack Developer",
    detail: [
      "Independently developed, signed, and published a production therapy centre management app (Parth) to the Google Play Store.",
      "Built an interactive commercial website for FTD Innovations with GSAP scroll animations.",
      "Created an AI resume scanner and a real-time chat and video app with Socket.IO & WebRTC.",
    ],
    tech: "Flutter · Supabase · Next.js · GSAP · React · Gemini API · Socket.IO",
  },
];

export function Experience() {
  return (
    <InspoSection
      id="experience"
      index="03 / EXPERIENCE"
      title="Where I've worked"
      headerMeta="CAREER TIMELINE"
    >
      <div className="inspo-exp-timeline">
        {experience.map((exp, i) => (
          <div className="inspo-exp-item" key={exp.company}>
            <div className="inspo-exp-node">
              <span>0{i + 1}</span>
              <div className="inspo-exp-line" />
            </div>
            <div className="inspo-exp-content">
              <span className="inspo-exp-date">{exp.date}</span>
              <h3 className="inspo-exp-role">
                {exp.role} <span>/ {exp.company}</span>
              </h3>
              <ul className="inspo-exp-bullets">
                {exp.detail.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <div className="inspo-exp-tech">
                {exp.tech.split(" · ").map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </InspoSection>
  );
}

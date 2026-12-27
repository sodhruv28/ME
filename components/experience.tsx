import { InspoSection } from "@/components/inspo-section";

const experience = [
  { company: "Founders-key LLP", role: "Junior Developer", date: "May 2026 – Present" },
  { company: "DKinfoway", role: "Software Developer Intern", date: "November 2025 – May 2026" },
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
            </div>
          </div>
        ))}
      </div>
    </InspoSection>
  );
}

import { InspoSection } from "@/components/inspo-section";

const learning = [
  {
    id: "DS-LEARN-01",
    title: "Advanced React Patterns",
    description: "Server Components, streaming SSR, and Next.js App Router architecture",
  },
  {
    id: "DS-LEARN-02",
    title: "Cloud & DevOps Fundamentals",
    description: "AWS services, Docker containers, CI/CD pipelines, and deployment automation",
  },
  {
    id: "DS-LEARN-03",
    title: "System Design",
    description: "Scalable architectures, caching strategies, and distributed systems basics",
  },
];

export function Upskilling() {
  return (
    <InspoSection
      id="upskilling"
      index="06 / UPSKILLING"
      title="What I’ve been studying"
    >
      <div className="inspo-learn-list">
        {learning.map((item) => (
          <div className="inspo-learn-row" key={item.id}>
            <span className="inspo-learn-id">{item.id}</span>
            <div className="inspo-learn-info">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </InspoSection>
  );
}

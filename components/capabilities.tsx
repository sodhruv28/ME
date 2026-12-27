import { InspoSection } from "@/components/inspo-section";

const capabilities = [
  { title: "Full Stack Development", sub: "I build enterprise applications, dashboards and backend services with React, Next.js, Node.js and Express. I connect databases, REST APIs and third-party services, including authentication and role-based access." },
  { title: "Mobile Application Development", sub: "I develop Flutter and Dart apps with state management, real-time data, Supabase or Firebase, push notifications and payments. I also manage Android signing and Google Play releases." },
  { title: "AI Integration & Computer Vision", sub: "I integrate generative AI APIs and build prototypes for image and video processing, object detection and data analysis using Python and FastAPI." },
];

export function Capabilities() {
  return (
    <InspoSection
      id="capabilities"
      index="02 / SERVICES"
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

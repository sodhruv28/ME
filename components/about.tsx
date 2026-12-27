import { InspoSection } from "@/components/inspo-section";

const stats = [
  { value: "5+", label: "PRODUCTS\nSHIPPED" },
  { value: "32", label: "TENDER\nSOURCES" },
  { value: "1", label: "APP ON\nPLAY STORE" },
  { value: "MCA", label: "PURSUING\nAT VNSGU" },
];

export function About() {
  return (
    <InspoSection
      id="about"
      index="01 / ABOUT"
      title="About me"
      headerMeta="BACKGROUND & FOCUS"
      leftContent={
        <figure className="inspo-about-card">
          <div className="about-logo-mark" role="img" aria-label="Dhruv Solanki monogram">
            <div className="dp-logo"><span>D</span><span>S</span></div>
          </div>
          <figcaption><span>SUBJECT</span><strong>DHRUV SOLANKI</strong><span>STATUS</span><strong>AVAILABLE FOR PROJECTS</strong></figcaption>
        </figure>
      }
    >
      <div className="inspo-about-content">
        <div className="inspo-about-text">
          <p>
            I’m Dhruv Solanki, a full-stack developer based in Surat, India.
            I take web and mobile products from the first screen to release.
            For Parth, I built a therapy centre’s app and admin dashboard
            and published the app on <strong>Google Play</strong>.
          </p>
          <p>
            I built Aid-LINK to collect tenders from <strong>32 international sources</strong>.
            In one recorded run, it processed <strong>1,732 tenders from 27 sources</strong> in
            1 hour and 33 minutes. I used Node.js for collection and streamed
            progress to a React dashboard.
          </p>
        </div>
        <div className="inspo-about-stats">
          {stats.map((stat) => (
            <div className="inspo-stat" key={stat.label}>
              <span className="inspo-stat-value">{stat.value}</span>
              <span className="inspo-stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </InspoSection>
  );
}

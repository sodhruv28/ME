import Image from "next/image";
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
          <Image src="/me.jpeg" alt="" width={800} height={800}
            sizes="(max-width: 600px) 72px, (max-width: 850px) 30vw, 280px" />
          <figcaption>
            <strong>Dhruv Solanki</strong>
            <span>Available for projects</span>
          </figcaption>
        </figure>
      }
    >
      <div className="inspo-about-content">
        <div className="inspo-about-text">
          <p>
            I’m Dhruv Solanki, a <strong>Full Stack Developer</strong> based in Surat, India.
            My work spans backend engineering, full-stack development, Flutter applications
            and computer vision.
          </p>
          <p>
            For Parth, I rebuilt the mobile app and web dashboard for therapy centres
            and managed the Android release on <strong>Google Play</strong>.
            My web work includes interactive product catalogues and scroll-driven
            demonstrations for commercial websites.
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

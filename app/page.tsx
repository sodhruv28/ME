import { projects } from "@/lib/projects";
import { siteConfig } from "@/lib/site";
import { Upskilling } from "@/components/upskilling";
import { About } from "@/components/about";
import { Capabilities } from "@/components/capabilities";
import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Hero } from "@/components/hero";
import { PortfolioShell } from "@/components/portfolio-shell";
import { TechStack } from "@/components/techstack";
import { Work } from "@/components/work";

export default function Home() {
  return (
    <PortfolioShell count={projects.length}>
      <main id="main-content">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org", "@type": "Person",
          name: siteConfig.name, url: siteConfig.url, jobTitle: "Full Stack Developer",
          sameAs: [siteConfig.links.github, siteConfig.links.linkedin],
        }) }} />
        <Hero />
        <About />
        <Capabilities />
        <Experience />
        <Work />
        <TechStack />
        <Upskilling />
        <Contact />
      </main>
    </PortfolioShell>
  );
}

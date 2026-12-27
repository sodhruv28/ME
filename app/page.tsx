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
    <PortfolioShell>
      <main id="main-content">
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

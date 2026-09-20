import { Contact } from "@/components/contact";
import { Hero } from "@/components/hero";
import { PortfolioShell } from "@/components/portfolio-shell";
import { Services } from "@/components/services";
import { Experience } from "@/components/experience";
import { Work } from "@/components/work";

export default function Home() {
  return (
    <PortfolioShell>
      <main id="main-content">
        <Hero />
        <Work />
        <Services />
        <Experience />
        <Contact />
      </main>
    </PortfolioShell>
  );
}

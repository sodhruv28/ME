import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SocialLinks } from "@/components/social-links";

export function Hero() {
  return (
    <section className="reference-hero panel" aria-labelledby="hero-title">
      <h1 id="hero-title" className="hero-name"><span>DHRUV</span> <strong>SOLANKI</strong></h1>
      <div className="hero-portrait">
        <Image src="/me-portrait.png" alt="Dhruv Solanki" width={1254} height={1254} priority sizes="(max-width: 700px) 95vw, 58vw" />
      </div>
      <div className="hero-summary">
        <h2>Full Stack Developer</h2>
        <p>I build web and mobile applications, enterprise software and AI-integrated products.</p>
        <a href="#contact" className="pill pill-dark">Let’s collaborate <ArrowUpRight size={19} /></a>
      </div>
      <SocialLinks className="hero-socials" />
    </section>
  );
}

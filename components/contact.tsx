import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { Footer } from "@/components/footer";

export function Contact() {
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(siteConfig.email)}&su=${encodeURIComponent("Project inquiry from your portfolio")}`;

  return (
    <section id="contact" className="contact-section panel">
      <div className="contact-content" data-reveal>
        <span className="availability"><span />Available for New Project</span>
        <h2>HAVE A PROJECT IN MIND?</h2>
        <p>Together, we can create something clear and impactful. Let’s collaborate to bring your ideas to life in a way that resonates with everyone.</p>
        <a
          href={gmailComposeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="pill pill-dark contact-button"
        >
          Contact Me <ArrowUpRight size={20} />
        </a>
      </div>
      <Footer />
    </section>
  );
}

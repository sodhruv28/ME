import { ResumeLink } from "./resume-link";
import { ContactForm } from "@/components/contact-form";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { Footer } from "@/components/footer";

const contactLinks = [
  { label: "GITHUB", href: siteConfig.links.github },
  { label: "LINKEDIN", href: siteConfig.links.linkedin },
];

export function Contact() {
  return (
    <section id="contact" className="contact-section panel">
      <div className="contact-content">
        <div className="contact-heading">
          <div className="inspo-section-index"><span aria-hidden="true" /><span>07 / CONTACT</span></div>
          <div className="inspo-section-heading-row">
            <h2>Let&apos;s build something useful.</h2>
            <span className="inspo-section-meta">GET IN TOUCH</span>
          </div>
        </div>
        <div className="contact-channel">
          <span className="contact-label">PRIMARY CHANNEL - CLICK TO EMAIL</span>
          <a href={`mailto:${siteConfig.email}?subject=${encodeURIComponent("Project inquiry from your portfolio")}`}>
            {siteConfig.email}<ArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <p className="contact-status"><span aria-hidden="true" />AVAILABLE FOR SELECT PROJECTS</p>
        {process.env.RESEND_API_KEY && <ContactForm />}
        <nav className="contact-links" aria-label="Contact and profile links">
          {contactLinks.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
              {link.label}<ArrowUpRight size={14} aria-hidden="true" />
            </a>
          ))}
          <ResumeLink />
        </nav>
      </div>
      <Footer />
    </section>
  );
}

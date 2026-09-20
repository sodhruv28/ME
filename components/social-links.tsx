import { FileText, Github, Instagram, Linkedin } from "lucide-react";
import { siteConfig } from "@/lib/site";

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`social-links ${className}`}>
      <a className="pill" href={siteConfig.links.github} target="_blank" rel="noopener noreferrer"><Github size={19} />GitHub</a>
      <a className="pill" href={siteConfig.links.instagram} target="_blank" rel="noopener noreferrer"><Instagram size={19} />Instagram</a>
      <a className="pill" href={siteConfig.links.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={19} />LinkedIn</a>
      <a className="pill" href={siteConfig.links.resume} target="_blank" rel="noopener noreferrer"><FileText size={19} />Resume</a>
    </div>
  );
}

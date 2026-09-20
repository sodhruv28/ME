import Image from "next/image";
import { SocialLinks } from "@/components/social-links";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="reference-footer">
      <a href="#top" className="identity-pill"><Image src="/me.jpeg" width={34} height={34} alt="" />{siteConfig.name}</a>
      <SocialLinks className="footer-socials" />
    </footer>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { Navbar } from "@/components/navbar";

gsap.registerPlugin(ScrollTrigger);

export function PortfolioShell({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({ duration: 1.05, anchors: true });
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.from(".hero-name", {
        y: 48,
        autoAlpha: 0,
        duration: 1.45,
        ease: "power3.out",
      });
      gsap.from(".hero-portrait", {
        y: 65,
        scale: 0.97,
        autoAlpha: 0,
        duration: 1.6,
        delay: 0.18,
        ease: "power3.out",
      });
      gsap.from(".hero-summary, .hero-socials", {
        y: 38,
        autoAlpha: 0,
        duration: 1.25,
        delay: 0.5,
        stagger: 0.14,
        ease: "power3.out",
      });
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.from(element, {
          y: 58,
          scale: 0.985,
          autoAlpha: 0,
          duration: 1.25,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 92%",
            end: "bottom 12%",
            toggleActions: "play reverse play reverse",
          },
        });
      });
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);
      const timer = window.setTimeout(refresh, 400);
      return () => {
        window.clearTimeout(timer);
        window.removeEventListener("load", refresh);
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    }, containerRef);
    return () => media.revert();
  }, []);
  return (
    <div id="top" ref={containerRef} className="portfolio-root">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Navbar />
      {children}
    </div>
  );
}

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
      // Hero Parallax
      gsap.to(".hero-name", {
        y: -100,
        ease: "none",
        scrollTrigger: {
          trigger: ".reference-hero",
          invalidateOnRefresh: true,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
      gsap.to(".hero-portrait", {
        y: () => window.innerWidth <= 850 ? 0 : 80,
        ease: "none",
        scrollTrigger: {
          trigger: ".reference-hero",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      const reveal = (
        elements: Element[],
        trigger: Element | null = null,
        options: gsap.TweenVars = {},
      ) => {
        if (!elements.length) return;
        gsap.from(elements, {
          y: 24,
          autoAlpha: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: trigger ?? elements[0],
            start: "top 84%",
            toggleActions: "play none none reverse",
          },
          ...options,
        });
      };

      // Section numbers and headings enter as each section reaches the viewport.
      gsap.utils.toArray<HTMLElement>(".inspo-section-header, .contact-heading").forEach((header) => {
        const index = header.querySelector(".inspo-section-index");
        const title = header.querySelector(".inspo-title, h2");
        const meta = header.querySelector(".inspo-section-meta");
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: header,
            start: "top 84%",
            toggleActions: "play none none reverse",
          },
        });
        if (index) timeline.from(index, { x: -16, autoAlpha: 0, duration: 0.45, ease: "power2.out" });
        if (title) timeline.from(title, { y: 34, autoAlpha: 0, duration: 0.8, ease: "power3.out" }, "-=0.12");
        if (meta) timeline.from(meta, { y: 12, autoAlpha: 0, duration: 0.5, ease: "power2.out" }, "-=0.4");
      });

      // About copy, capability rows, experience entries, and skill groups reveal in sequence.
      reveal(gsap.utils.toArray(".inspo-about-card"), document.querySelector("#about .inspo-section-body"), {
        x: -28,
        y: 0,
        duration: 0.9,
      });
      reveal(gsap.utils.toArray(".inspo-about-text p"), document.querySelector("#about .inspo-about-text"));
      reveal(gsap.utils.toArray(".inspo-about-stats .inspo-stat"), document.querySelector("#about .inspo-about-stats"), {
        y: 18,
        stagger: 0.12,
        duration: 0.65,
      });
      reveal(gsap.utils.toArray(".inspo-cap-row"), document.querySelector("#capabilities .inspo-cap-list"), {
        x: 24,
        y: 0,
        stagger: 0.07,
        duration: 0.65,
      });
      reveal(gsap.utils.toArray(".inspo-exp-item"), document.querySelector("#experience .inspo-exp-timeline"), {
        x: 24,
        y: 0,
        stagger: 0.18,
        duration: 0.75,
      });
      reveal(gsap.utils.toArray(".inspo-tech-row"), document.querySelector("#techstack .inspo-tech-list"), {
        y: 20,
        stagger: 0.12,
        duration: 0.7,
      });

      reveal(gsap.utils.toArray(".inspo-learn-row"), document.querySelector("#upskilling .inspo-learn-list"));

      // Project visuals wipe in; project copy follows each image.
      gsap.utils.toArray<HTMLElement>(".inspo-work-item").forEach((item) => {
        const visual = item.querySelector(".inspo-work-preview");
        const copy = item.querySelector(".inspo-work-copy");
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        });
        if (visual) timeline.from(visual, {
          clipPath: "inset(0 100% 0 0)",
          scale: 0.98,
          duration: 0.9,
          ease: "power3.inOut",
        });
        if (copy) timeline.from(copy, { y: 22, autoAlpha: 0, duration: 0.7, ease: "power3.out" }, "-=0.52");
      });

      // Contact call-to-action arrives after the heading.
      reveal(
        gsap.utils.toArray(".contact-channel, .contact-status, .contact-links"),
        document.querySelector("#contact .contact-content"),
        { y: 18, stagger: 0.12, duration: 0.65 },
      );

      // Experience Timeline Draw
      gsap.utils.toArray<HTMLElement>(".inspo-exp-line").forEach((line) => {
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: line,
              start: "top 60%",
              end: "bottom 40%",
              scrub: true,
            },
          }
        );
      });

      // Work Preview Image Parallax Zoom
      gsap.utils.toArray<HTMLElement>(".inspo-work-preview img:not(.contain-img)").forEach((img) => {
        gsap.to(img, {
          scale: 1.15,
          ease: "none",
          scrollTrigger: {
            trigger: img.parentElement,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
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

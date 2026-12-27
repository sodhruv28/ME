"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { projects } from "@/lib/projects";

const items = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#experience" },
  { label: "Projects", href: "#work", count: String(projects.length).padStart(2, "0") },
  { label: "Skills", href: "#techstack" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); menuButton.current?.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <a href="#contact" className="availability"><span />Available for New Project</a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {items.map((item) => <a key={item.href} href={item.href}>{item.label}{item.count && <small>[{item.count}]</small>}</a>)}
      </nav>
      <a href="#contact" className="pill pill-dark header-cta">Let’s Talk <ArrowUpRight size={19} /></a>
      <button ref={menuButton} type="button" className="menu-toggle" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" hidden={!open}>
        {items.map((item) => <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}<ArrowUpRight size={18} /></a>)}
      </nav>
    </header>
  );
}

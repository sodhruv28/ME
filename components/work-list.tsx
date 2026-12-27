"use client";

import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Category } from "@/lib/projects";
import { categories } from "@/lib/categories";

type Entry = { slug: string; featured: boolean; categories: Category[]; card: ReactNode };
const labels = { all: "All Work", ...categories };
type Filter = keyof typeof labels;

// Kept in memory for client-side case-study navigation only.
let returnTo: { slug: string; search: string; offset: number } | undefined;

export function WorkList({ entries }: { entries: Entry[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [expanded, setExpanded] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const controls = useRef<HTMLDivElement>(null);
  const matches = (key: Filter) => entries.filter(item => key === "all" || item.categories.includes(key));
  const visible = matches(filter).filter(item => filter !== "all" || expanded || item.featured);

  useEffect(() => {
    const restore = () => {
      const target = returnTo;
      if (target && location.hash === "#work" && !location.search) {
        window.history.replaceState(null, "", "/" + target.search + "#work");
      }
      const saved = new URLSearchParams(location.search).get("work");
      setFilter(saved && Object.hasOwn(labels, saved) ? saved as Filter : "all");
      setExpanded(saved === "expanded");
    };
    restore();
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);

  useEffect(() => {
    // Wait for the saved filter to mount the destination card before measuring it.
    const target = returnTo;
    if (!target) return;
    if (target.search !== location.search || (location.hash && location.hash !== "#work")) {
      returnTo = undefined;
      return;
    }
    const saved = new URLSearchParams(target.search).get("work");
    if ((saved || "all") !== (expanded ? "expanded" : filter)) return;
    const frame = requestAnimationFrame(() => {
      returnTo = undefined;
      const article = document.getElementById(target.slug);
      if (!article) return;
      const top = window.scrollY + article.getBoundingClientRect().top - target.offset;
      window.scrollTo({ top, behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, [filter, expanded]);

  useEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      list.current?.querySelectorAll("article").forEach(item => {
        const timeline = gsap.timeline({ scrollTrigger: { trigger: item, start: "top 95%", once: true } });
        timeline.from(item.querySelector(".inspo-work-preview"), {
          clipPath: "inset(0 100% 0 0)", duration: 0.55, ease: "power3.inOut",
        }).from(item.querySelector(".inspo-work-copy"), { y: 16, opacity: 0, duration: 0.4 }, "-=0.3");
      });
    });
    ScrollTrigger.refresh();
    return () => media.revert();
  }, [filter, expanded]);

  function select(key: Filter, showAll = false) {
    const url = new URL(location.href);
    url.hash = "work";
    if (key === "all" && !showAll) url.searchParams.delete("work");
    else url.searchParams.set("work", showAll ? "expanded" : key);
    window.history.replaceState(null, "", url);
    setFilter(key);
    setExpanded(showAll);
  }

  return (
    <>
      <div className="work-filters" role="group" aria-label="Filter projects" ref={controls}>
        {(Object.keys(labels) as Filter[]).map(key => {
          const count = matches(key).length;
          return count > 0 && (
            <button key={key} type="button" aria-pressed={filter === key} onClick={() => select(key)}>
              {labels[key]} <small>[{count}]</small>
            </button>
          );
        })}
      </div>
      <span className="sr-only" role="status">Showing {visible.length} projects</span>
      <div className="inspo-work-list" ref={list} id="project-list"
        onClickCapture={event => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || !(event.target instanceof Element)) return;
          const article = event.target.closest('a[href^="/projects/"]')?.closest("article");
          if (article) returnTo = { slug: article.id, search: location.search, offset: article.getBoundingClientRect().top };
        }}>
        {visible.map(item => <Fragment key={item.slug}>{item.card}</Fragment>)}
      </div>
      {filter === "all" && (
        <button className="pill pill-dark work-toggle" type="button" aria-expanded={expanded} aria-controls="project-list"
          onClick={() => {
            select("all", !expanded);
            requestAnimationFrame(() => {
              if (expanded) {
                controls.current?.querySelector("button")?.focus({ preventScroll: true });
                controls.current?.scrollIntoView({ block: "start" });
              } else {
                const first = entries.find(item => !item.featured);
                if (first) document.getElementById(first.slug)?.querySelector("a")?.focus({ preventScroll: true });
              }
            });
          }}>
          {expanded ? "Show Less" : "View All Work"}
        </button>
      )}
    </>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/projects";
import { SectionTitle } from "@/components/section-title";

const filters = ["All", "Real Project", "Exploration"] as const;

export function Work() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const visibleProjects = filter === "Exploration" ? [] : projects;
  return (
    <section id="work" className="work-section panel">
      <SectionTitle background="PORTFOLIO" title="SELECTED WORK" centered />
      <div className="work-inner">
        <div className="work-toolbar">
          <div className="work-filters" role="group" aria-label="Filter projects">
            {filters.map((item) => <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
          </div>
          <button className="pill" type="button" onClick={() => setFilter("All")}>View All Work <ArrowUpRight size={19} /></button>
        </div>
        <div className="reference-project-grid" aria-live="polite">
          {visibleProjects.map((project) => (
            <article className="reference-project" key={project.id} data-reveal>
              <a className="project-preview" href={project.external ?? project.link} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title}`}>
                {project.image ? <Image className={project.imageFit === "contain" ? "project-image-contain" : ""} style={{ objectFit: project.imageFit ?? "cover", background: project.imageFit === "contain" ? "#f3f8f8" : undefined }} src={project.image} alt={`${project.title} screenshot`} fill sizes="(max-width: 700px) 90vw, 40vw" /> : <span className="sr-only">Project screenshot coming soon</span>}
                <span className="project-badge">REAL PROJECT</span>
                <span className="project-open"><ArrowUpRight size={26} /></span>
              </a>
              <div className="project-copy">
                <h3><a href={project.external ?? project.link} target="_blank" rel="noopener noreferrer">{project.title.replace(" - ", " — ")}</a></h3>
                <div className="project-tags">{project.stack.split(" · ").slice(0, 2).map((tech) => <span key={tech}>{tech}</span>)}</div>
              </div>
            </article>
          ))}
          {visibleProjects.length === 0 && <p className="empty-projects">Explorations are coming soon. <button type="button" onClick={() => setFilter("All")}>View all projects <ArrowUpRight size={16} /></button></p>}
        </div>
      </div>
    </section>
  );
}

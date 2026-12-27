import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/projects";
import { InspoSection } from "@/components/inspo-section";

function ProjectPreview({ project }: { project: (typeof projects)[number] }) {
  const image = project.image ? (
    <Image
      className={project.imageFit === "contain" ? "contain-img" : ""}
      src={project.image}
      alt={`${project.title} preview`}
      fill
      sizes="(max-width: 600px) 90vw, 45vw"
    />
  ) : <div className="placeholder-img" />;
  const href = project.external ?? project.link;

  return href ? (
    <a className="inspo-work-preview" href={href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title}`}>
      {image}<span className="inspo-work-open" aria-hidden="true"><ArrowUpRight /></span>
    </a>
  ) : (
    <div className="inspo-work-preview" aria-hidden="true">{image}</div>
  );
}

export function Work() {
  return (
    <InspoSection id="work" index="04 / SELECTED WORK" title="Things I've built" headerMeta="PROJECT ARCHIVE">
      <div className="inspo-work-list">
        {projects.map((project) => (
          <article className="inspo-work-item" key={project.id}>
            <div className="inspo-work-visual">
              <ProjectPreview project={project} />
              <span className="inspo-work-badge">{project.id}</span>
            </div>
            <div className="inspo-work-copy">
              <div className="inspo-work-meta"><span>{project.id} / PROJECT</span></div>
              <h3 className="inspo-work-title">{project.title}</h3>
              <p className="inspo-work-desc">{project.desc}</p>
              <div className="inspo-work-tech">
                {project.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              {(project.external || project.link) && (
                <a className="inspo-work-link" href={project.external ?? project.link} target="_blank" rel="noopener noreferrer">
                  VIEW PROJECT <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </InspoSection>
  );
}

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/lib/projects";
import { InspoSection } from "@/components/inspo-section";
import { ProjectCover, ProjectLink } from "./project-cover";
import { WorkList } from "./work-list";

function ProjectCard({ project }: { project: Project }) {
  const href = "/projects/" + project.slug;
  return (
    <article className="inspo-work-item" id={project.slug}>
      <div className="inspo-work-visual">
        <Link href={href} className="inspo-work-preview" aria-label={"Explore " + project.title}>
          <ProjectCover project={project} />
          <span className="inspo-work-open" aria-hidden="true"><ArrowUpRight /></span>
        </Link>
      </div>
      <div className="inspo-work-copy">
        <div className="inspo-work-meta">{project.id} / {project.industry}</div>
        <h3 className="inspo-work-title"><Link href={href}>{project.title}</Link></h3>
        <p className="inspo-work-desc">{project.subtitle}</p>
        <div className="inspo-work-tech">
          {project.stack.map(tech => <span key={tech}>{tech}</span>)}
        </div>
        <div className="project-actions">
          <Link className="inspo-work-link" href={href} aria-label={"View case study for " + project.title}>
            View case study <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <ProjectLink project={project} />
        </div>
      </div>
    </article>
  );
}

export function Work() {
  return (
    <InspoSection id="work" index="04 / SELECTED WORK" title="Selected work" headerMeta="PROJECT ARCHIVE">
      <WorkList entries={projects.map(project => ({
        slug: project.slug, featured: project.featured, categories: project.categories,
        card: <ProjectCard project={project} />,
      }))} />
    </InspoSection>
  );
}

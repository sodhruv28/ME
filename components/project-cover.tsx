import Image from "next/image";
import type { Project, ProjectMedia } from "@/lib/projects";

export function Media({ item, large = false, eager = false }: { item: ProjectMedia; large?: boolean; eager?: boolean }) {
  if (item.type === "video" && large) {
    return <video controls playsInline preload="none" aria-label={item.alt} width={item.width} height={item.height} src={item.src} poster={item.poster} />;
  }
  const src = item.type === "image" ? item.src : item.poster;
  if (!src) return null;
  return <Image loading={eager ? "eager" : "lazy"} src={src} alt={item.alt} width={item.width} height={item.height}
    sizes={item.width < item.height ? "310px" : large ? "(max-width: 1200px) 90vw, 1080px" : "(max-width: 600px) 90vw, 45vw"}
    className={item.width < item.height ? "phone-preview" : "wide-preview"} />;
}

export function ProjectCover({ project, large = false }: { project: Project; large?: boolean }) {
  const item = project.media?.[0];
  if (item && (item.type === "image" || large || item.poster)) return <Media item={item} large={large} eager={large} />;
  return (
    <div className="type-cover" aria-hidden="true">
      <span>{project.id} / {project.industry}</span>
      <strong>{project.title}</strong>
      <span>{project.stack.slice(0, 2).join("  +  ")}</span>
    </div>
  );
}

export function ProjectLink({ project }: { project: Project }) {
  const href = project.liveUrl || project.playStoreUrl;
  return href ? (
    <a className="inspo-work-link" href={href} target="_blank" rel="noopener noreferrer">
      {project.liveUrl ? "Visit website" : "Google Play"} <span aria-hidden="true">↗</span>
    </a>
  ) : null;
}

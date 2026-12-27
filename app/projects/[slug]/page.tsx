import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Media, ProjectCover, ProjectLink } from "@/components/project-cover";
import { projects } from "@/lib/projects";
import { categories } from "@/lib/categories";
import { siteConfig } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

function findProject(slug: string) {
  return projects.find(project => project.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = findProject((await params).slug);
  const title = project.title + " — " + project.subtitle + " | " + siteConfig.name;
  const url = "/projects/" + project.slug;
  const images = [url + "/share"];
  return {
    title, description: project.desc, alternates: { canonical: url },
    openGraph: { title, description: project.desc, type: "article", url, images },
    twitter: { title, description: project.desc, card: "summary_large_image", images },
  };
}

export default async function CaseStudy({ params }: Props) {
  const project = findProject((await params).slug);
  const index = projects.indexOf(project);
  const previous = projects.at(index - 1)!;
  const next = projects[(index + 1) % projects.length];
  const url = siteConfig.url + "/projects/" + project.slug;
  return (
    <main className="case" key={project.slug}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "Article", headline: project.title,
        description: project.desc, url, image: url + "/share",
        author: { "@type": "Person", name: siteConfig.name, url: siteConfig.url },
      }) }} />
      <header>
        <Link href="/#work">← Back to all work</Link>
        <Link href="/#contact">Contact Dhruv ↗</Link>
      </header>
      <div className="case-meta">{project.id} / {project.industry} · {(project.disciplines ?? project.categories.map(key => categories[key])).join(" / ")}</div>
      <h1>{project.title}</h1>
      <p className="case-subtitle">{project.subtitle}</p>
      <p>{project.desc}</p>
      <ProjectLink project={project} />
      <div className="case-cover"><ProjectCover project={project} large /></div>
      <section><h2>Overview</h2><div>{project.overview.map(text => <p key={text}>{text}</p>)}</div></section>
      {project.contribution && <section><h2>My contribution</h2><p>{project.contribution}</p></section>}
      <section><h2>How it works</h2>
        <div className="case-modules">
          {project.modules.map(group => (
            <div key={group.title}>
              <h3>{group.title}</h3>
              <ul>{group.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>
      <section><h2>Technical architecture</h2><p>{project.architecture}</p></section>
      {project.challenge && <section><h2>Viewport scaling</h2><p>{project.challenge}</p></section>}
      {project.media && project.media.length > 1 && (
        <section><h2>Gallery</h2><div>{project.media.slice(1).map(item => <Media key={item.src} item={item} large />)}</div></section>
      )}
      <section><h2>Technology</h2>
        <dl>{Object.entries(project.technologies).map(([group, tools]) => (
          <div key={group}><dt>{group}</dt><dd>{tools.join(" · ")}</dd></div>
        ))}</dl>
      </section>
      {project.outcome && <section><h2>Outcome</h2><p>{project.outcome}</p></section>}
      <nav aria-label="Project navigation">
        <Link href={"/projects/" + previous.slug}><small>← Previous project</small>{previous.title}</Link>
        <Link href={"/projects/" + next.slug}><small>Next project →</small>{next.title}</Link>
      </nav>
      <Link href="/#work">Back to all work</Link>
    </main>
  );
}

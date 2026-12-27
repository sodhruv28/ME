import { createElement } from "react";
import { ImageResponse } from "next/og";
import { projects } from "@/lib/projects";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-static";
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) return new Response(null, { status: 404 });
  const element = createElement("div", {
    style: { display: "flex", flexDirection: "column", justifyContent: "space-between",
      width: "100%", height: "100%", background: "#202020", color: "white", padding: 72, fontSize: 36 },
  },
  createElement("div", { style: { color: "#59db8c" } }, project.id + " / " + project.industry),
  createElement("div", { style: { fontSize: 94, fontWeight: 700, letterSpacing: -4 } }, project.title),
  createElement("div", {}, siteConfig.name + "   /   Full Stack Developer"));
  return new ImageResponse(element, { width: 1200, height: 630 });
}

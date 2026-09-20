"use client";

import { useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { SectionTitle } from "@/components/section-title";

const services = [
  {
    title: "WEB DESIGN & DEV",
    description:
      "I design and build fast, responsive digital products—from focused landing pages to full dashboards and commercial platforms.",
    capabilities: ["Next.js platforms", "Responsive UI", "APIs & dashboards"],
  },
  {
    title: "MOBILE APP DEVELOPMENT",
    description:
      "I turn product ideas into polished Flutter applications, including admin workflows, backend integration, and release delivery.",
    capabilities: ["Flutter apps", "Admin panels", "Store deployment"],
  },
  {
    title: "AI & AUTOMATION",
    description:
      "I connect AI models, automation, and data pipelines to simplify repetitive work and make complex systems easier to use.",
    capabilities: ["AI integrations", "Automation flows", "Data pipelines"],
  },
];

export function Services() {
  const [active, setActive] = useState<number | null>(0);
  return (
    <section id="service" className="service-section panel">
      <SectionTitle background="SERVICE" title="SERVICE" />
      <div className="service-list">
        {services.map((service, index) => (
          <article key={service.title} className={`service-row ${active === index ? "is-open" : ""}`} data-reveal>
            <h3>
              <button type="button" aria-expanded={active === index} aria-controls={`service-description-${index}`} onClick={() => setActive(active === index ? null : index)}>
                <span className="service-index">0{index + 1}</span>
                <span className="service-title">{service.title}</span>
                <span className="service-icon">{active === index ? <X strokeWidth={1.3} /> : <ArrowUpRight strokeWidth={1.5} />}</span>
              </button>
            </h3>
            <div id={`service-description-${index}`} hidden={active !== index} className="service-description">
              <p>{service.description}</p>
              <div className="service-capabilities">
                <span className="service-capabilities-label">What I deliver</span>
                <div>{service.capabilities.map((capability) => <span key={capability}>{capability}</span>)}</div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

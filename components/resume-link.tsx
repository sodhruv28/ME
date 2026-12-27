import { FileText } from "lucide-react";
import { availableResumes } from "@/lib/resumes";

export function ResumeLink({ pill = false }: { pill?: boolean }) {
  if (!availableResumes.length) return null;
  const label = <>{pill && <FileText size={19} aria-hidden="true" />}Resume</>;
  if (availableResumes.length === 1) {
    return <a href={availableResumes[0].href} className={pill ? "pill" : undefined} target="_blank" rel="noopener noreferrer">{label}</a>;
  }
  return (
    <details className="resume-picker">
      <summary className={pill ? "pill" : undefined}>{label} ▾</summary>
      <div>
        {availableResumes.map(item => (
          <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer">
            {item.title}{item.primary && " (default)"}<small>{item.description}</small>
          </a>
        ))}
      </div>
    </details>
  );
}

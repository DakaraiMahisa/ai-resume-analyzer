import type {
  CandidateResumeResponse,
  ResumeContent,
} from "@/modules/candidate-resume/types/candidate-resume.types";

import { ModernPreview } from "./templates/ModernPreview";
import { MinimalPreview } from "./templates/MinimalPreview";
import { ProfessionalPreview } from "./templates/ProfessionalPreview";

interface ResumePreviewProps {
  resume: CandidateResumeResponse;
  content: ResumeContent;
}

type PreviewTemplateId = "modern" | "minimal" | "professional";

function resolveTemplateId(templateId: string | null): PreviewTemplateId {
  if (
    templateId === "modern" ||
    templateId === "minimal" ||
    templateId === "professional"
  ) {
    return templateId;
  }

  return "modern";
}

export function ResumePreview({ resume, content }: ResumePreviewProps) {
  const templateId = resolveTemplateId(resume.defaultTemplateId);

  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold">Live Preview</h2>
        <span className="text-xs text-muted-foreground">{templateId}</span>
      </div>
      {templateId === "modern" && <ModernPreview content={content} />}

      {templateId === "minimal" && <MinimalPreview content={content} />}

      {templateId === "professional" && (
        <ProfessionalPreview content={content} />
      )}
    </div>
  );
}

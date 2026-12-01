import { useState } from "react";
import type {
  CandidateResumeResponse,
  ResumeContent,
} from "@/modules/candidate-resume/types/candidate-resume.types";
import { ResumeEditorContent } from "@/modules/candidate-resume/components/editor";
import { ResumePreview } from "@/modules/candidate-resume/components/preview/ResumePreview";
import { ResumeTemplateSelector } from "./ResumeTemplateSelector";
import { ResumeDocumentActions } from "@/modules/candidate-resume/components/documents/ResumeDocumentActions";
import { ResumeDocumentHistory } from "@/modules/candidate-resume/components/documents/ResumeDocumentHistory";

interface ResumeWorkspaceProps {
  resume: CandidateResumeResponse;
  content: ResumeContent;
}

export function ResumeWorkspace({ resume, content }: ResumeWorkspaceProps) {
  const [editedContent, setEditedContent] = useState(content);

  return (
    <div className="grid grid-cols-1 gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)]">
      <div className="min-w-0">
        <ResumeEditorContent
          resume={resume}
          savedContent={content}
          editedContent={editedContent}
          onContentChange={setEditedContent}
        />
      </div>

      <div className="min-w-0">
        <div className="sticky top-6">
          <ResumeTemplateSelector
            resumeId={resume.id}
            selectedTemplateId={resume.defaultTemplateId}
            disabled={resume.status === "ARCHIVED"}
          />
          <ResumeDocumentActions
            resume={resume}
            content={editedContent}
            disabled={resume.status === "ARCHIVED"}
          />
          <ResumePreview resume={resume} content={editedContent} />
        </div>
      </div>
      <div className="xl:col-span-2">
        <ResumeDocumentHistory resumeId={resume.id} />
      </div>
    </div>
  );
}

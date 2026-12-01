import { notify } from "@/core/notifications/notification";
import { Button } from "@/components/ui";

import { useUpdateWorkingResumeContent } from "@/modules/candidate-resume/hooks/use-candidate-resume.mutation";
import { useCreateResumeVersion } from "@/modules/candidate-resume/hooks/use-resume-version.mutation";
import { useGenerateResumeDocument } from "@/modules/candidate-resume/hooks/use-resume-document.mutation";

import type {
  CandidateResumeResponse,
  ResumeContent,
} from "@/modules/candidate-resume/types/candidate-resume.types";

interface ResumeDocumentActionsProps {
  resume: CandidateResumeResponse;
  content: ResumeContent;
  disabled?: boolean;
}

export function ResumeDocumentActions({
  resume,
  content,
  disabled = false,
}: ResumeDocumentActionsProps) {
  const updateContentMutation = useUpdateWorkingResumeContent();
  const createVersionMutation = useCreateResumeVersion();
  const generateDocumentMutation = useGenerateResumeDocument();

  const isGenerating =
    updateContentMutation.isPending ||
    createVersionMutation.isPending ||
    generateDocumentMutation.isPending;

  const handleGenerate = async () => {
    try {
      // 1. Save the current working content.
      await updateContentMutation.mutateAsync({
        resumeId: resume.id,
        content,
      });

      // 2. Create an immutable version.
      const version = await createVersionMutation.mutateAsync({
        resumeId: resume.id,
        request: {
          content,
          changeSummary: "Generated PDF document",
        },
      });

      // 3. Generate the PDF from that exact version.
      await generateDocumentMutation.mutateAsync({
        resumeId: resume.id,
        request: {
          resumeVersionId: version.id,
          format: "PDF",
        },
      });

      notify.success("PDF generated successfully.");
    } catch {
      notify.error("We couldn't generate your PDF. Please try again.");
    }
  };

  return (
    <Button
      type="button"
      onClick={handleGenerate}
      disabled={disabled || isGenerating}
      loading={isGenerating}
    >
      Generate PDF
    </Button>
  );
}

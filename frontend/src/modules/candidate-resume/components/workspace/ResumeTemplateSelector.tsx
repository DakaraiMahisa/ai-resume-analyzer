import { notify } from "@/core/notifications/notification";
import { useResumeTemplates } from "@/modules/candidate-resume/hooks/use-resume-template.query";
import { useSelectResumeTemplate } from "@/modules/candidate-resume/hooks/use-resume-template.mutation";

interface ResumeTemplateSelectorProps {
  resumeId: string;
  selectedTemplateId: string | null;
  disabled?: boolean;
}

export function ResumeTemplateSelector({
  resumeId,
  selectedTemplateId,
  disabled = false,
}: ResumeTemplateSelectorProps) {
  const templatesQuery = useResumeTemplates();
  const selectTemplateMutation = useSelectResumeTemplate();

  const handleTemplateChange = (templateId: string) => {
    if (!templateId || templateId === selectedTemplateId) {
      return;
    }

    selectTemplateMutation.mutate(
      {
        resumeId,
        request: { templateId },
      },
      {
        onSuccess: () => {
          notify.success("Resume template updated successfully.");
        },
        onError: () => {
          notify.error(
            "We couldn't update the resume template. Please try again.",
          );
        },
      },
    );
  };

  if (templatesQuery.isPending) {
    return (
      <p className="text-sm text-muted-foreground">Loading templates...</p>
    );
  }

  if (templatesQuery.isError) {
    return (
      <p className="text-sm text-destructive">
        Unable to load resume templates.
      </p>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <label
        htmlFor="resume-template"
        className="text-sm font-medium text-foreground"
      >
        Template
      </label>

      <select
        id="resume-template"
        value={selectedTemplateId ?? ""}
        onChange={(event) => handleTemplateChange(event.target.value)}
        disabled={disabled || selectTemplateMutation.isPending}
        className="rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
      >
        {!selectedTemplateId && (
          <option value="" disabled>
            Select a template
          </option>
        )}

        {templatesQuery.data.map((template) => (
          <option key={template.templateId} value={template.templateId}>
            {template.displayName}
          </option>
        ))}
      </select>

      {selectTemplateMutation.isPending && (
        <span className="text-xs text-muted-foreground">Updating...</span>
      )}
    </div>
  );
}

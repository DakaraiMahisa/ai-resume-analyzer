import { Card, Label, Textarea } from "@/components/ui";

interface ProfessionalSummaryFormProps {
  professionalSummary: string | null;
  careerObjective: string | null;
  readOnly?: boolean;
  onChange: (
    professionalSummary: string | null,
    careerObjective: string | null,
  ) => void;
}

export function ProfessionalSummaryForm({
  professionalSummary,
  careerObjective,
  readOnly = false,
  onChange,
}: ProfessionalSummaryFormProps) {
  return (
    <Card>
      <div>
        <h2 className="text-base font-semibold text-text-primary">
          Professional summary
        </h2>
        <p className="mt-1 text-sm text-text-secondary">
          Highlight your professional background, strengths, and career
          direction.
        </p>
      </div>

      <div className="mt-6 space-y-5">
        <div className="space-y-2">
          <Label htmlFor="professional-summary">Professional summary</Label>

          <Textarea
            id="professional-summary"
            value={professionalSummary ?? ""}
            placeholder="Write a concise overview of your professional experience, technical skills, and key strengths."
            rows={5}
            maxLength={3000}
            disabled={readOnly}
            onChange={(event) =>
              onChange(event.target.value || null, careerObjective)
            }
          />

          <p className="text-right text-xs text-text-tertiary">
            {professionalSummary?.length ?? 0}/3000 characters
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="career-objective">Career objective</Label>

          <Textarea
            id="career-objective"
            value={careerObjective ?? ""}
            placeholder="Describe the type of role you are seeking and the value you aim to bring."
            rows={4}
            maxLength={2000}
            disabled={readOnly}
            onChange={(event) =>
              onChange(professionalSummary, event.target.value || null)
            }
          />

          <p className="text-right text-xs text-text-tertiary">
            {careerObjective?.length ?? 0}/2000 characters
          </p>
        </div>
      </div>
    </Card>
  );
}

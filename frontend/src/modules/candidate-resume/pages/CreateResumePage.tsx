import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { PageHeader } from "@/components/common";
import { Button, Card, Input, Textarea } from "@/components/ui";

import {
  useCreateCandidateResume,
  useCreateResumeWithGeneration,
} from "@/modules/candidate-resume/hooks/use-candidate-resume.mutation";

type CreationMode = "MANUAL" | "AI";

export function CreateResumePage() {
  const navigate = useNavigate();

  const [mode, setMode] = useState<CreationMode>("MANUAL");
  const [name, setName] = useState("");
  const [targetRole, setTargetRole] = useState("");
  const [description, setDescription] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [error, setError] = useState<string | null>(null);

  const createMutation = useCreateCandidateResume();
  const generateMutation = useCreateResumeWithGeneration();

  const isPending = createMutation.isPending || generateMutation.isPending;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    const candidateResume = {
      name: name.trim(),
      ...(targetRole.trim() && { targetRole: targetRole.trim() }),
      ...(description.trim() && { description: description.trim() }),
    };

    try {
      const resume =
        mode === "AI"
          ? (
              await generateMutation.mutateAsync({
                candidateResume,
                generation: {
                  ...(jobDescription.trim() && {
                    jobDescription: jobDescription.trim(),
                  }),
                },
              })
            ).candidateResume
          : await createMutation.mutateAsync(candidateResume);

      navigate(`/app/candidate-resumes/${resume.id}`);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to create your resume. Please try again.",
      );
    }
  };

  return (
    <section className="space-y-6">
      <PageHeader
        eyebrow="Resume management"
        title="Create Resume"
        description="Build a professional resume from scratch or generate an initial draft using AI."
      />

      <Card className="p-5 sm:p-6">
        <div className="flex flex-wrap gap-2 border-b border-border pb-4">
          <Button
            type="button"
            size="sm"
            variant={mode === "MANUAL" ? "primary" : "secondary"}
            onClick={() => setMode("MANUAL")}
          >
            Start from scratch
          </Button>

          <Button
            type="button"
            size="sm"
            variant={mode === "AI" ? "primary" : "secondary"}
            onClick={() => setMode("AI")}
          >
            Generate with AI
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label
              htmlFor="resume-name"
              className="mb-2 block text-sm font-medium text-text-primary"
            >
              Resume name
            </label>

            <Input
              id="resume-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="e.g. Backend Developer Resume"
              maxLength={150}
              required
              disabled={isPending}
            />
          </div>

          <div>
            <label
              htmlFor="target-role"
              className="mb-2 block text-sm font-medium text-text-primary"
            >
              Target role
            </label>

            <Input
              id="target-role"
              value={targetRole}
              onChange={(event) => setTargetRole(event.target.value)}
              placeholder="e.g. Java Backend Developer"
              maxLength={255}
              disabled={isPending}
            />
          </div>

          <div>
            <label
              htmlFor="resume-description"
              className="mb-2 block text-sm font-medium text-text-primary"
            >
              Description
            </label>

            <Textarea
              id="resume-description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="What is this resume intended for?"
              maxLength={1000}
              rows={3}
              disabled={isPending}
            />
          </div>

          {mode === "AI" && (
            <div>
              <label
                htmlFor="job-description"
                className="mb-2 block text-sm font-medium text-text-primary"
              >
                Job description
              </label>

              <Textarea
                id="job-description"
                value={jobDescription}
                onChange={(event) => setJobDescription(event.target.value)}
                placeholder="Paste the job description to generate a tailored resume..."
                maxLength={20000}
                rows={7}
                disabled={isPending}
              />

              <p className="mt-2 text-xs text-text-tertiary">
                Providing a job description helps AI tailor the initial draft to
                the target position.
              </p>
            </div>
          )}

          {error && (
            <p role="alert" className="text-sm text-danger">
              {error}
            </p>
          )}

          <div className="flex flex-wrap justify-end gap-3 border-t border-border pt-5">
            <Button
              type="button"
              variant="secondary"
              onClick={() => navigate("/app/candidate-resumes")}
              disabled={isPending}
            >
              Cancel
            </Button>

            <Button type="submit" loading={isPending} disabled={isPending}>
              {mode === "AI" ? "Generate Resume" : "Create Resume"}
            </Button>
          </div>
        </form>
      </Card>
    </section>
  );
}

import { Link } from "react-router-dom";

import { Badge, Card } from "@/components/ui";
import type { CandidateResumeResponse } from "@/modules/candidate-resume/types/candidate-resume.types";

const resumeStatusConfig = {
  DRAFT: {
    label: "Draft",
    variant: "warning",
  },
  ACTIVE: {
    label: "Active",
    variant: "success",
  },
  ARCHIVED: {
    label: "Archived",
    variant: "default",
  },
} as const;

type CandidateResumeActivityProps = {
  resumes: CandidateResumeResponse[];
};

export function CandidateResumeActivity({
  resumes,
}: CandidateResumeActivityProps) {
  const recentResumes = resumes.slice(0, 3);

  return (
    <Card className="overflow-hidden">
      <div className="flex items-center justify-between gap-3 px-5 py-5 sm:px-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-text-tertiary">
            Resume portfolio
          </p>

          <h2 className="mt-2 text-lg font-semibold tracking-tight text-text-primary">
            Your resumes
          </h2>

          <p className="mt-1 text-sm text-text-secondary">
            Your recently updated professional resumes.
          </p>
        </div>

        <Link
          to="/app/candidate-resumes"
          className="shrink-0 text-sm font-medium text-brand transition-colors hover:text-brand-hover"
        >
          View all
        </Link>
      </div>

      {recentResumes.length > 0 ? (
        <div className="divide-y divide-border border-t border-border">
          {recentResumes.map((resume) => {
            const status = resumeStatusConfig[resume.status];

            return (
              <Link
                key={resume.id}
                to={`/app/candidate-resumes/${resume.id}`}
                className="group block px-5 py-4 transition-colors duration-150 hover:bg-surface-muted/40 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-brand sm:px-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-text-primary transition-colors group-hover:text-brand">
                      {resume.name}
                    </p>

                    <p className="mt-1 truncate text-xs text-text-secondary">
                      {resume.targetRole || "No target role specified"}
                    </p>

                    <p className="mt-2 text-xs text-text-tertiary">
                      Updated{" "}
                      {new Date(resume.updatedAt).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    <Badge variant={status.variant}>{status.label}</Badge>

                    <span
                      aria-hidden="true"
                      className="text-sm text-text-tertiary transition-all duration-150 group-hover:translate-x-0.5 group-hover:text-brand"
                    >
                      →
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="border-t border-border px-5 py-10 text-center sm:px-6">
          <p className="text-sm font-medium text-text-primary">
            No resumes yet
          </p>

          <p className="mt-1 text-sm leading-6 text-text-secondary">
            Create or generate a resume to start building your portfolio.
          </p>

          <Link
            to="/app/candidate-resumes"
            className="mt-4 inline-block text-sm font-medium text-brand transition-colors hover:text-brand-hover"
          >
            Create your first resume →
          </Link>
        </div>
      )}
    </Card>
  );
}

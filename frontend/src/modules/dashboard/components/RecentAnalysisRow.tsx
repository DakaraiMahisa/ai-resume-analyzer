import { Link } from "react-router-dom";

import { Badge } from "@/components/ui";
import type { AnalysisSummaryResponse } from "@/modules/analysis";

const statusConfig = {
  COMPLETED: {
    label: "Completed",
    variant: "success",
  },
  RUNNING: {
    label: "Running",
    variant: "info",
  },
  FAILED: {
    label: "Failed",
    variant: "danger",
  },
} as const;

export function RecentAnalysisRow({
  analysis,
}: {
  analysis: AnalysisSummaryResponse;
}) {
  const isCompleted = analysis.status === "COMPLETED";
  const displayDate = isCompleted ? analysis.completedAt : analysis.createdAt;

  const status = statusConfig[analysis.status];

  return (
    <Link
      to={`/app/analyses/${analysis.analysisId}`}
      className="group block px-5 py-4 transition-colors duration-150 hover:bg-surface-muted/40 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-brand sm:px-6"
    >
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex min-w-0 items-center gap-2">
            <p className="truncate text-sm font-semibold text-text-primary transition-colors group-hover:text-brand">
              {analysis.resumeDisplayName}
            </p>
          </div>

          <p className="mt-1 truncate text-xs text-text-secondary">
            Compared against {analysis.jobDescriptionDisplayName}
          </p>

          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <Badge variant={status.variant}>{status.label}</Badge>

            {displayDate && (
              <time
                dateTime={displayDate}
                className="text-xs text-text-tertiary"
              >
                {new Date(displayDate).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </time>
            )}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <div className="text-right">
            {isCompleted ? (
              <>
                <p className="font-mono text-xl font-semibold tracking-tight text-text-primary">
                  {Math.round(analysis.overallScore * 100)}%
                </p>

                <p className="mt-0.5 text-[11px] text-text-tertiary">
                  ATS score
                </p>
              </>
            ) : (
              <span className="text-xs font-medium text-text-secondary">
                View details
              </span>
            )}
          </div>

          <span
            aria-hidden="true"
            className="text-sm text-text-tertiary transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-brand"
          >
            →
          </span>
        </div>
      </div>
    </Link>
  );
}

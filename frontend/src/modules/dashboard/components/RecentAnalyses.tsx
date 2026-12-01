import { Link } from "react-router-dom";

import type { AnalysisSummaryResponse } from "@/modules/analysis";
import { Card } from "@/components/ui";

import { RecentAnalysisRow } from "./RecentAnalysisRow";

type RecentAnalysesProps = {
  analyses: AnalysisSummaryResponse[];
};

export function RecentAnalyses({ analyses }: RecentAnalysesProps) {
  return (
    <Card className="overflow-hidden">
      <div className="px-5 py-5 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-text-tertiary">
          Recent activity
        </p>

        <div className="mt-2 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-text-primary">
              Recent analyses
            </h2>

            <p className="mt-1 text-sm text-text-secondary">
              Your latest resume-to-job comparisons.
            </p>
          </div>

          {analyses.length > 0 && (
            <span className="shrink-0 rounded-md bg-surface-muted px-2.5 py-1 text-xs font-medium text-text-secondary">
              {analyses.length} {analyses.length === 1 ? "record" : "records"}
            </span>
          )}
        </div>
      </div>

      {analyses.length > 0 ? (
        <div className="divide-y divide-border border-t border-border">
          {analyses.map((analysis) => (
            <RecentAnalysisRow key={analysis.analysisId} analysis={analysis} />
          ))}
        </div>
      ) : (
        <div className="border-t border-border px-5 py-10 text-center sm:px-6">
          <p className="text-sm font-medium text-text-primary">
            No analyses yet
          </p>

          <p className="mt-1 text-sm leading-6 text-text-secondary">
            Complete your first analysis and it will appear here.
          </p>

          <Link
            to="/app/analyze"
            className="mt-4 inline-block text-sm font-medium text-brand transition-colors hover:text-brand-hover"
          >
            Start your first analysis →
          </Link>
        </div>
      )}
    </Card>
  );
}

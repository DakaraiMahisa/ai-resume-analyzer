import { Card } from "@/components/ui";

type DashboardPerformanceProps = {
  completedAnalyses: number;
  averageScore: number;
};

export function DashboardPerformance({
  completedAnalyses,
  averageScore,
}: DashboardPerformanceProps) {
  const hasCompletedAnalyses = completedAnalyses > 0;

  const scorePercentage = hasCompletedAnalyses
    ? Math.min(Math.max(averageScore * 100, 0), 100)
    : 0;

  const circumference = 2 * Math.PI * 42;
  const strokeOffset = circumference - (scorePercentage / 100) * circumference;

  return (
    <Card className="relative flex flex-col justify-between gap-6 overflow-hidden p-6 sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-text-tertiary">
            Performance overview
          </p>
          <h2 className="mt-2 text-sm font-medium text-text-secondary">
            Average ATS score
          </h2>
        </div>

        <span className="rounded-md border border-border bg-surface-muted px-2.5 py-1 text-xs font-medium text-text-secondary">
          {hasCompletedAnalyses ? "Overall" : "No baseline"}
        </span>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="font-mono text-5xl font-semibold tracking-tight text-text-primary">
            {hasCompletedAnalyses ? `${Math.round(scorePercentage)}%` : "—"}
          </p>

          <p className="mt-2 max-w-42.5 text-xs leading-5 text-text-secondary">
            {hasCompletedAnalyses
              ? "Your average resume-to-job match score."
              : "Complete your first analysis to establish your baseline."}
          </p>
        </div>

        <div className="relative h-28 w-28 shrink-0">
          <svg
            viewBox="0 0 100 100"
            className="h-full w-full -rotate-90"
            role="img"
            aria-label={
              hasCompletedAnalyses
                ? `Average ATS score: ${Math.round(scorePercentage)} percent`
                : "No ATS score available"
            }
          >
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="currentColor"
              strokeWidth="7"
              className="text-surface-muted"
            />

            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="currentColor"
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeOffset}
              className="text-brand transition-[stroke-dashoffset] duration-700"
            />
          </svg>

          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs font-semibold text-text-secondary">
              {hasCompletedAnalyses ? "ATS" : "—"}
            </span>
          </div>
        </div>
      </div>

      <div className="border-t border-border pt-4">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs text-text-tertiary">Completed analyses</span>

          <span className="font-mono text-sm font-semibold text-text-primary">
            {completedAnalyses}
          </span>
        </div>
      </div>
    </Card>
  );
}

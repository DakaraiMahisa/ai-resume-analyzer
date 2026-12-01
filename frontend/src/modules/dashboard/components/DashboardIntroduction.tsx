import { Link } from "react-router-dom";

export function DashboardIntroduction() {
  return (
    <div className="flex flex-col justify-center py-3">
      <div className="mb-5 flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-brand" />
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
          Career intelligence
        </p>
      </div>

      <h1 className="max-w-2xl text-3xl font-semibold leading-[1.15] tracking-tight text-text-primary sm:text-4xl lg:text-[2.65rem]">
        Your career,
        <span className="text-brand"> measured against opportunity.</span>
      </h1>

      <p className="mt-5 max-w-xl text-sm leading-7 text-text-secondary sm:text-base">
        Understand how your experience aligns with target roles, identify skill
        gaps and make more informed career decisions.
      </p>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <Link
          to="/app/analyze"
          className="inline-flex h-11 items-center justify-center rounded-md bg-brand px-5 text-sm font-medium text-white shadow-sm transition-all hover:bg-brand-hover hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          Start an analysis
          <span aria-hidden="true" className="ml-2">
            →
          </span>
        </Link>

        <Link
          to="/app/candidate-resumes"
          className="inline-flex h-11 items-center justify-center rounded-md border border-border bg-surface px-5 text-sm font-medium text-text-primary transition-colors hover:border-brand/30 hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          My resumes
        </Link>
      </div>
    </div>
  );
}

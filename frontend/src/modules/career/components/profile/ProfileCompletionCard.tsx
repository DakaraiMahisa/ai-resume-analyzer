import { useCandidateProfileCompletion } from "@/modules/career/hooks/use-profile";

export function ProfileCompletionCard() {
  const completionQuery = useCandidateProfileCompletion();

  if (completionQuery.isLoading) {
    return (
      <div className="rounded-lg border border-border bg-surface p-5">
        <p className="text-sm text-text-secondary">
          Calculating profile completion...
        </p>
      </div>
    );
  }

  if (completionQuery.isError || !completionQuery.data) {
    return (
      <div
        role="alert"
        className="rounded-lg border border-border bg-surface p-5"
      >
        <p className="text-sm text-text-secondary">
          Profile completion information is currently unavailable.
        </p>
      </div>
    );
  }

  const completion = completionQuery.data;

  return (
    <section className="rounded-xl border border-border bg-surface p-5 sm:p-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="text-sm font-medium text-text-secondary">
            Profile completion
          </p>

          <p className="mt-1 text-sm text-text-muted">
            {completion.completedFields} of {completion.totalFields} fields
            completed
          </p>

          <p className="mt-3 text-sm text-text-secondary">
            {completion.isComplete
              ? "Your professional profile is complete."
              : "Complete your professional details to build a stronger career profile."}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <div
            className="h-2 w-24 overflow-hidden rounded-full bg-surface-subtle"
            role="progressbar"
            aria-label="Profile completion"
            aria-valuenow={completion.completionPercentage}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full rounded-full bg-brand transition-all duration-300"
              style={{ width: `${completion.completionPercentage}%` }}
            />
          </div>

          <span className="text-2xl font-semibold tabular-nums text-text-primary">
            {completion.completionPercentage}%
          </span>
        </div>
      </div>

      {!completion.isComplete && completion.missingFields.length > 0 && (
        <div className="mt-5 border-t border-border-subtle pt-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
            Still to complete
          </p>

          <div className="mt-3 flex flex-wrap gap-2">
            {completion.missingFields.map((field) => (
              <span
                key={field}
                className="rounded-md bg-surface-subtle px-2.5 py-1.5 text-xs font-medium text-text-secondary"
              >
                {field}
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

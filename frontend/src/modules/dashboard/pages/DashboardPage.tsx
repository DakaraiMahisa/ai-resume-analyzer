import { ErrorState, LoadingState } from "@/components/feedback";

import {
  CandidateResumeActivity,
  DashboardIntroduction,
  DashboardPerformance,
  DashboardStatistics,
  RecentAnalyses,
} from "@/modules/dashboard";

import {
  useAnalysisDashboardSummary,
  useRecentAnalyses,
} from "@/modules/analysis";

import { useJobDescriptions } from "@/modules/job";
import { useResumes } from "@/modules/resume";
import { useCandidateResumes } from "@/modules/candidate-resume/hooks/use-candidate-resume.query";

export function DashboardPage() {
  const {
    data: resumes,
    isLoading: isResumesLoading,
    isError: isResumesError,
  } = useResumes();

  const {
    data: jobDescriptions,
    isLoading: isJobsLoading,
    isError: isJobsError,
  } = useJobDescriptions();

  const {
    data: analysisSummary,
    isLoading: isSummaryLoading,
    isError: isSummaryError,
    refetch: refetchSummary,
  } = useAnalysisDashboardSummary();

  const {
    data: recentAnalyses,
    isLoading: isRecentLoading,
    isError: isRecentError,
    refetch: refetchRecent,
  } = useRecentAnalyses(0, 5);

  const {
    data: candidateResumes,
    isLoading: isCandidateResumesLoading,
    isError: isCandidateResumesError,
    refetch: refetchCandidateResumes,
  } = useCandidateResumes();

  return (
    <div className="space-y-8">
      {/* Introduction and primary performance */}
      <section className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(260px,0.7fr)]">
        <DashboardIntroduction />

        {isSummaryLoading ? (
          <LoadingState message="Loading performance..." />
        ) : isSummaryError ? (
          <ErrorState
            title="Unable to load performance"
            description="Your analysis performance is temporarily unavailable."
            actionLabel="Try again"
            onAction={() => void refetchSummary()}
          />
        ) : (
          <DashboardPerformance
            completedAnalyses={analysisSummary?.completedAnalyses ?? 0}
            averageScore={analysisSummary?.averageOverallScore ?? 0}
          />
        )}
      </section>

      {/* Supporting workspace statistics */}
      <DashboardStatistics
        totalAnalyses={
          isSummaryError ? "—" : (analysisSummary?.totalAnalyses ?? 0)
        }
        uploadedResumes={isResumesError ? "—" : (resumes?.length ?? 0)}
        jobDescriptions={isJobsError ? "—" : (jobDescriptions?.length ?? 0)}
        isTotalAnalysesLoading={isSummaryLoading}
        isUploadedResumesLoading={isResumesLoading}
        isJobDescriptionsLoading={isJobsLoading}
      />

      {/* Recent activity and resume portfolio */}
      <section
        aria-label="Career activity"
        className="grid gap-6 lg:grid-cols-2"
      >
        <div>
          {isRecentLoading ? (
            <LoadingState message="Loading recent analyses..." />
          ) : isRecentError ? (
            <ErrorState
              title="Unable to load recent analyses"
              description="Your recent activity is temporarily unavailable."
              actionLabel="Try again"
              onAction={() => void refetchRecent()}
            />
          ) : (
            <RecentAnalyses analyses={recentAnalyses?.analyses ?? []} />
          )}
        </div>

        <div>
          {isCandidateResumesLoading ? (
            <LoadingState message="Loading your resumes..." />
          ) : isCandidateResumesError ? (
            <ErrorState
              title="Unable to load your resumes"
              description="Your resume portfolio is temporarily unavailable."
              actionLabel="Try again"
              onAction={() => void refetchCandidateResumes()}
            />
          ) : (
            <CandidateResumeActivity resumes={candidateResumes ?? []} />
          )}
        </div>
      </section>
    </div>
  );
}

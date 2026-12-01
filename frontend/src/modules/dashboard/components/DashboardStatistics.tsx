import { MetricCard } from "./MetricCard";

type DashboardStatisticsProps = {
  totalAnalyses: number | string;
  uploadedResumes: number | string;
  jobDescriptions: number | string;

  isTotalAnalysesLoading: boolean;
  isUploadedResumesLoading: boolean;
  isJobDescriptionsLoading: boolean;
};

export function DashboardStatistics({
  totalAnalyses,
  uploadedResumes,
  jobDescriptions,
  isTotalAnalysesLoading,
  isUploadedResumesLoading,
  isJobDescriptionsLoading,
}: DashboardStatisticsProps) {
  return (
    <section
      aria-label="Workspace statistics"
      className="grid gap-3 sm:grid-cols-3"
    >
      <MetricCard
        label="Total analyses"
        value={totalAnalyses}
        description="Resume-to-job comparisons"
        isLoading={isTotalAnalysesLoading}
      />

      <MetricCard
        label="Uploaded resumes"
        value={uploadedResumes}
        description="Source documents available"
        isLoading={isUploadedResumesLoading}
      />

      <MetricCard
        label="Job descriptions"
        value={jobDescriptions}
        description="Target opportunities"
        isLoading={isJobDescriptionsLoading}
      />
    </section>
  );
}

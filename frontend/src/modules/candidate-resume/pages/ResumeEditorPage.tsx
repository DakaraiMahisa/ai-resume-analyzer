import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { ErrorState, LoadingState } from "@/components/feedback";

import {
  useCandidateResume,
  useWorkingResumeContent,
} from "@/modules/candidate-resume/hooks/use-candidate-resume.query";

import { normalizeResumeContent } from "@/modules/candidate-resume/utils/resume-content.utils";

import { ResumeWorkspace } from "@/modules/candidate-resume/components/workspace/ResumeWorkspace";

export function ResumeEditorPage() {
  const { resumeId } = useParams<{ resumeId: string }>();
  const navigate = useNavigate();

  const {
    data: resume,
    isLoading: isResumeLoading,
    isError: isResumeError,
    refetch: refetchResume,
  } = useCandidateResume(resumeId ?? "");

  const {
    data: workingContent,
    isLoading: isContentLoading,
    isError: isContentError,
    refetch: refetchContent,
  } = useWorkingResumeContent(resumeId ?? "");

  const content = useMemo(
    () => normalizeResumeContent(workingContent),
    [workingContent],
  );

  if (!resumeId) {
    return (
      <ErrorState
        title="Invalid resume"
        description="The requested resume could not be identified."
        onAction={() => navigate("/app/candidate-resumes")}
      />
    );
  }

  if (isResumeLoading || isContentLoading) {
    return <LoadingState message="Loading your resume editor..." />;
  }

  if (isResumeError || isContentError || !resume) {
    return (
      <ErrorState
        title="Unable to load resume"
        description="We couldn't retrieve this resume or its working content."
        onAction={() => {
          void refetchResume();
          void refetchContent();
        }}
      />
    );
  }

  return <ResumeWorkspace key={resume.id} resume={resume} content={content} />;
}

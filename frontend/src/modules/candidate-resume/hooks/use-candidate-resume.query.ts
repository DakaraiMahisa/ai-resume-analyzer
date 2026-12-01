import { useQuery } from "@tanstack/react-query";

import {
  getCandidateResume,
  getCandidateResumes,
  getWorkingResumeContent,
} from "@/modules/candidate-resume/api/candidate-resume.api";

import { candidateResumeQueryKeys } from "@/modules/candidate-resume/hooks/candidate-resume.query";

export const useCandidateResumes = () => {
  return useQuery({
    queryKey: candidateResumeQueryKeys.list(),
    queryFn: getCandidateResumes,
  });
};

export const useCandidateResume = (resumeId: string) => {
  return useQuery({
    queryKey: candidateResumeQueryKeys.detail(resumeId),
    queryFn: () => getCandidateResume(resumeId),
    enabled: Boolean(resumeId),
  });
};

export const useWorkingResumeContent = (resumeId: string) => {
  return useQuery({
    queryKey: candidateResumeQueryKeys.workingContent(resumeId),
    queryFn: () => getWorkingResumeContent(resumeId),
    enabled: Boolean(resumeId),
  });
};

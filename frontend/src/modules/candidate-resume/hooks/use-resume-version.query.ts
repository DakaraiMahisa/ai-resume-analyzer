import { useQuery } from "@tanstack/react-query";

import {
  getResumeVersion,
  getResumeVersions,
} from "@/modules/candidate-resume/api/resume-version.api";

import { resumeVersionQueryKeys } from "@/modules/candidate-resume/hooks/resume-version.query";

export const useResumeVersions = (resumeId: string) => {
  return useQuery({
    queryKey: resumeVersionQueryKeys.lists(resumeId),
    queryFn: () => getResumeVersions(resumeId),
    enabled: Boolean(resumeId),
  });
};

export const useResumeVersion = (resumeId: string, versionId: string) => {
  return useQuery({
    queryKey: resumeVersionQueryKeys.detail(resumeId, versionId),
    queryFn: () => getResumeVersion(resumeId, versionId),
    enabled: Boolean(resumeId) && Boolean(versionId),
  });
};

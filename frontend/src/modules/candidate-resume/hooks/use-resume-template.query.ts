import { useQuery } from "@tanstack/react-query";

import { getResumeTemplates } from "@/modules/candidate-resume/api/resume-template.api";

import { resumeTemplateQueryKeys } from "@/modules/candidate-resume/hooks/resume-template.query";

export const useResumeTemplates = () => {
  return useQuery({
    queryKey: resumeTemplateQueryKeys.list(),
    queryFn: getResumeTemplates,
  });
};

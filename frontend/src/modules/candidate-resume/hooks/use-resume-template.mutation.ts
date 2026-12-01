import { useMutation, useQueryClient } from "@tanstack/react-query";

import { selectResumeTemplate } from "@/modules/candidate-resume/api/resume-template.api";

import { candidateResumeQueryKeys } from "@/modules/candidate-resume/hooks/candidate-resume.query";

import type { UpdateResumeTemplateRequest } from "@/modules/candidate-resume/types/candidate-resume.types";

export const useSelectResumeTemplate = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      resumeId,
      request,
    }: {
      resumeId: string;
      request: UpdateResumeTemplateRequest;
    }) => selectResumeTemplate(resumeId, request),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: candidateResumeQueryKeys.detail(variables.resumeId),
      });

      queryClient.invalidateQueries({
        queryKey: candidateResumeQueryKeys.lists(),
      });
    },
  });
};

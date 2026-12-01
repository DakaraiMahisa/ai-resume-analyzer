import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createResumeVersion } from "@/modules/candidate-resume/api/resume-version.api";

import { candidateResumeQueryKeys } from "@/modules/candidate-resume/hooks/candidate-resume.query";
import { resumeVersionQueryKeys } from "@/modules/candidate-resume/hooks/resume-version.query";

import type { CreateResumeVersionRequest } from "@/modules/candidate-resume/types/candidate-resume.types";

export const useCreateResumeVersion = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      resumeId,
      request,
    }: {
      resumeId: string;
      request: CreateResumeVersionRequest;
    }) => createResumeVersion(resumeId, request),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: resumeVersionQueryKeys.lists(variables.resumeId),
      });

      queryClient.invalidateQueries({
        queryKey: candidateResumeQueryKeys.detail(variables.resumeId),
      });

      queryClient.invalidateQueries({
        queryKey: candidateResumeQueryKeys.lists(),
      });
    },
  });
};

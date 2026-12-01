import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  createCandidateResume,
  archiveCandidateResume,
  activateCandidateResume,
  restoreCandidateResume,
  updateWorkingResumeContent,
  createResumeWithGeneration,
} from "@/modules/candidate-resume/api/candidate-resume.api";

import { candidateResumeQueryKeys } from "@/modules/candidate-resume/hooks/candidate-resume.query";

import type {
  CreateCandidateResumeRequest,
  ResumeContent,
  CreateResumeWithGenerationRequest,
} from "@/modules/candidate-resume/types/candidate-resume.types";

export const useCreateCandidateResume = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: CreateCandidateResumeRequest) =>
      createCandidateResume(request),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: candidateResumeQueryKeys.lists(),
      });
    },
  });
};

export const useArchiveCandidateResume = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (resumeId: string) => archiveCandidateResume(resumeId),

    onSuccess: (archivedResume) => {
      queryClient.setQueryData(
        candidateResumeQueryKeys.detail(archivedResume.id),
        archivedResume,
      );

      queryClient.invalidateQueries({
        queryKey: candidateResumeQueryKeys.lists(),
      });
    },
  });
};

export const useActivateCandidateResume = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (resumeId: string) => activateCandidateResume(resumeId),

    onSuccess: (activatedResume) => {
      queryClient.setQueryData(
        candidateResumeQueryKeys.detail(activatedResume.id),
        activatedResume,
      );

      queryClient.invalidateQueries({
        queryKey: candidateResumeQueryKeys.lists(),
      });
    },
  });
};

export const useRestoreCandidateResume = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (resumeId: string) => restoreCandidateResume(resumeId),

    onSuccess: (restoredResume) => {
      queryClient.setQueryData(
        candidateResumeQueryKeys.detail(restoredResume.id),
        restoredResume,
      );

      queryClient.invalidateQueries({
        queryKey: candidateResumeQueryKeys.lists(),
      });
    },
  });
};

export const useUpdateWorkingResumeContent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      resumeId,
      content,
    }: {
      resumeId: string;
      content: ResumeContent;
    }) => updateWorkingResumeContent(resumeId, content),

    onSuccess: (_, variables) => {
      queryClient.setQueryData(
        candidateResumeQueryKeys.workingContent(variables.resumeId),
        variables.content,
      );
    },
  });
};

export const useCreateResumeWithGeneration = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: CreateResumeWithGenerationRequest) =>
      createResumeWithGeneration(request),

    onSuccess: (result) => {
      queryClient.setQueryData(
        candidateResumeQueryKeys.detail(result.candidateResume.id),
        result.candidateResume,
      );

      queryClient.setQueryData(
        candidateResumeQueryKeys.workingContent(result.candidateResume.id),
        result.content,
      );

      queryClient.invalidateQueries({
        queryKey: candidateResumeQueryKeys.lists(),
      });
    },
  });
};

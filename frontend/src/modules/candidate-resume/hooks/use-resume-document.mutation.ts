import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  generateResumeDocument,
  downloadResumeDocument,
  deleteResumeDocument,
} from "@/modules/candidate-resume/api/resume-document.api";

import { resumeDocumentQueryKeys } from "@/modules/candidate-resume/hooks/resume-document.query";

import type { GenerateResumeDocumentRequest } from "@/modules/candidate-resume/types/candidate-resume.types";

export const useGenerateResumeDocument = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      resumeId,
      request,
    }: {
      resumeId: string;
      request: GenerateResumeDocumentRequest;
    }) => generateResumeDocument(resumeId, request),

    onSuccess: (document, variables) => {
      queryClient.setQueryData(
        resumeDocumentQueryKeys.detail(variables.resumeId, document.id),
        document,
      );

      queryClient.invalidateQueries({
        queryKey: resumeDocumentQueryKeys.lists(variables.resumeId),
      });
    },
  });
};

export const useDownloadResumeDocument = () => {
  return useMutation({
    mutationFn: ({
      resumeId,
      documentId,
    }: {
      resumeId: string;
      documentId: string;
    }) => downloadResumeDocument(resumeId, documentId),
  });
};

export const useDeleteResumeDocument = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      resumeId,
      documentId,
    }: {
      resumeId: string;
      documentId: string;
    }) => deleteResumeDocument(resumeId, documentId),

    onSuccess: (_, variables) => {
      queryClient.removeQueries({
        queryKey: resumeDocumentQueryKeys.detail(
          variables.resumeId,
          variables.documentId,
        ),
      });

      queryClient.invalidateQueries({
        queryKey: resumeDocumentQueryKeys.lists(variables.resumeId),
      });
    },
  });
};

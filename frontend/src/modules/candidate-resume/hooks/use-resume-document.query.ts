import { useQuery } from "@tanstack/react-query";

import {
  getResumeDocument,
  getResumeDocuments,
} from "@/modules/candidate-resume/api/resume-document.api";

import { resumeDocumentQueryKeys } from "@/modules/candidate-resume/hooks/resume-document.query";

export const useResumeDocuments = (resumeId: string) => {
  return useQuery({
    queryKey: resumeDocumentQueryKeys.lists(resumeId),
    queryFn: () => getResumeDocuments(resumeId),
    enabled: Boolean(resumeId),
  });
};

export const useResumeDocument = (resumeId: string, documentId: string) => {
  return useQuery({
    queryKey: resumeDocumentQueryKeys.detail(resumeId, documentId),
    queryFn: () => getResumeDocument(resumeId, documentId),
    enabled: Boolean(resumeId) && Boolean(documentId),
  });
};

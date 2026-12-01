export const resumeDocumentQueryKeys = {
  all: ["candidate-resume-documents"] as const,

  lists: (resumeId: string) =>
    [...resumeDocumentQueryKeys.all, "list", resumeId] as const,

  details: (resumeId: string) =>
    [...resumeDocumentQueryKeys.all, "detail", resumeId] as const,

  detail: (resumeId: string, documentId: string) =>
    [...resumeDocumentQueryKeys.details(resumeId), documentId] as const,
};

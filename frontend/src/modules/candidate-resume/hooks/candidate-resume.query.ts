export const candidateResumeQueryKeys = {
  all: ["candidate-resumes"] as const,

  lists: () => [...candidateResumeQueryKeys.all, "list"] as const,
  list: () => [...candidateResumeQueryKeys.lists()] as const,

  details: () => [...candidateResumeQueryKeys.all, "detail"] as const,
  detail: (resumeId: string) =>
    [...candidateResumeQueryKeys.details(), resumeId] as const,

  workingContent: (resumeId: string) =>
    [...candidateResumeQueryKeys.detail(resumeId), "working-content"] as const,

  versions: (resumeId: string) =>
    [...candidateResumeQueryKeys.detail(resumeId), "versions"] as const,

  documents: (resumeId: string) =>
    [...candidateResumeQueryKeys.detail(resumeId), "documents"] as const,
};

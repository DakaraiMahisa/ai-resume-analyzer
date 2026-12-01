export const resumeVersionQueryKeys = {
  all: ["candidate-resume-versions"] as const,

  lists: (resumeId: string) =>
    [...resumeVersionQueryKeys.all, "list", resumeId] as const,

  details: (resumeId: string) =>
    [...resumeVersionQueryKeys.all, "detail", resumeId] as const,

  detail: (resumeId: string, versionId: string) =>
    [...resumeVersionQueryKeys.details(resumeId), versionId] as const,
};

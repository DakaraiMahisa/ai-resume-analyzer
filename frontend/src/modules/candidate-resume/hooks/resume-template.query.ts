export const resumeTemplateQueryKeys = {
  all: ["resume-templates"] as const,
  list: () => [...resumeTemplateQueryKeys.all, "list"] as const,
};

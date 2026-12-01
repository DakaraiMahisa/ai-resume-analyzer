import apiClient from "@/core/api/axios";
import type { ApiResponse } from "@/core/api/api-response";

import type {
  ResumeTemplateResponse,
  UpdateResumeTemplateRequest,
} from "../types/candidate-resume.types";

const TEMPLATES_URL = "/api/v1/resume-templates";

export const getResumeTemplates = async (): Promise<
  ResumeTemplateResponse[]
> => {
  const response =
    await apiClient.get<ApiResponse<ResumeTemplateResponse[]>>(TEMPLATES_URL);

  if (!response.data.data) {
    throw new Error(
      response.data.message ?? "Failed to fetch resume templates",
    );
  }

  return response.data.data;
};

export const selectResumeTemplate = async (
  resumeId: string,
  request: UpdateResumeTemplateRequest,
): Promise<void> => {
  await apiClient.patch<ApiResponse<void>>(
    `/api/v1/candidate-resumes/${resumeId}/template`,
    request,
  );
};

import apiClient from "@/core/api/axios";
import type { ApiResponse } from "@/core/api/api-response";

import type {
  CreateResumeVersionRequest,
  ResumeVersionDetailResponse,
  ResumeVersionResponse,
} from "../types/candidate-resume.types";

const getVersionsUrl = (resumeId: string) =>
  `/api/v1/candidate-resumes/${resumeId}/versions`;

export const createResumeVersion = async (
  resumeId: string,
  request: CreateResumeVersionRequest,
): Promise<ResumeVersionResponse> => {
  const response = await apiClient.post<ApiResponse<ResumeVersionResponse>>(
    getVersionsUrl(resumeId),
    request,
  );

  if (!response.data.data) {
    throw new Error(response.data.message ?? "Failed to create resume version");
  }

  return response.data.data;
};

export const getResumeVersions = async (
  resumeId: string,
): Promise<ResumeVersionResponse[]> => {
  const response = await apiClient.get<ApiResponse<ResumeVersionResponse[]>>(
    getVersionsUrl(resumeId),
  );

  if (!response.data.data) {
    throw new Error(response.data.message ?? "Failed to fetch resume versions");
  }

  return response.data.data;
};

export const getResumeVersion = async (
  resumeId: string,
  versionId: string,
): Promise<ResumeVersionDetailResponse> => {
  const response = await apiClient.get<
    ApiResponse<ResumeVersionDetailResponse>
  >(`${getVersionsUrl(resumeId)}/${versionId}`);

  if (!response.data.data) {
    throw new Error(response.data.message ?? "Failed to fetch resume version");
  }

  return response.data.data;
};

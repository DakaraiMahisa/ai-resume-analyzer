import apiClient from "@/core/api/axios";
import type { ApiResponse } from "@/core/api/api-response";

import type {
  CandidateResumeResponse,
  CreateCandidateResumeRequest,
  CreateResumeWithGenerationRequest,
  ResumeDraftCreationResponse,
  ResumeContent,
} from "../types/candidate-resume.types";

const BASE_URL = "/api/v1/candidate-resumes";

export const createCandidateResume = async (
  request: CreateCandidateResumeRequest,
): Promise<CandidateResumeResponse> => {
  const response = await apiClient.post<ApiResponse<CandidateResumeResponse>>(
    BASE_URL,
    request,
  );

  if (!response.data.data) {
    throw new Error(
      response.data.message ?? "Failed to create candidate resume",
    );
  }

  return response.data.data;
};

export const getCandidateResumes = async (): Promise<
  CandidateResumeResponse[]
> => {
  const response =
    await apiClient.get<ApiResponse<CandidateResumeResponse[]>>(BASE_URL);

  if (!response.data.data) {
    throw new Error(
      response.data.message ?? "Failed to fetch candidate resumes",
    );
  }

  return response.data.data;
};

export const getCandidateResume = async (
  resumeId: string,
): Promise<CandidateResumeResponse> => {
  const response = await apiClient.get<ApiResponse<CandidateResumeResponse>>(
    `${BASE_URL}/${resumeId}`,
  );

  if (!response.data.data) {
    throw new Error(
      response.data.message ?? "Failed to fetch candidate resume",
    );
  }

  return response.data.data;
};

export const archiveCandidateResume = async (
  resumeId: string,
): Promise<CandidateResumeResponse> => {
  const response = await apiClient.patch<ApiResponse<CandidateResumeResponse>>(
    `${BASE_URL}/${resumeId}/archive`,
  );

  if (!response.data.data) {
    throw new Error(
      response.data.message ?? "Failed to archive candidate resume",
    );
  }

  return response.data.data;
};

export const activateCandidateResume = async (
  resumeId: string,
): Promise<CandidateResumeResponse> => {
  const response = await apiClient.patch<ApiResponse<CandidateResumeResponse>>(
    `${BASE_URL}/${resumeId}/activate`,
  );

  if (!response.data.data) {
    throw new Error(
      response.data.message ?? "Failed to activate candidate resume",
    );
  }

  return response.data.data;
};

export const restoreCandidateResume = async (
  resumeId: string,
): Promise<CandidateResumeResponse> => {
  const response = await apiClient.patch<ApiResponse<CandidateResumeResponse>>(
    `${BASE_URL}/${resumeId}/restore`,
  );

  if (!response.data.data) {
    throw new Error(
      response.data.message ?? "Failed to restore candidate resume",
    );
  }

  return response.data.data;
};

export const updateWorkingResumeContent = async (
  resumeId: string,
  content: ResumeContent,
): Promise<void> => {
  await apiClient.put<ApiResponse<void>>(
    `${BASE_URL}/${resumeId}/working-content`,
    { content },
  );
};

export const getWorkingResumeContent = async (
  resumeId: string,
): Promise<ResumeContent> => {
  const response = await apiClient.get<ApiResponse<ResumeContent>>(
    `${BASE_URL}/${resumeId}/working-content`,
  );

  if (!response.data.data) {
    throw new Error(
      response.data.message ?? "Failed to fetch working resume content",
    );
  }

  return response.data.data;
};

export const createResumeWithGeneration = async (
  request: CreateResumeWithGenerationRequest,
): Promise<ResumeDraftCreationResponse> => {
  const response = await apiClient.post<
    ApiResponse<ResumeDraftCreationResponse>
  >(`${BASE_URL}/generation`, request);

  if (!response.data.data) {
    throw new Error(response.data.message ?? "Failed to generate resume draft");
  }

  return response.data.data;
};

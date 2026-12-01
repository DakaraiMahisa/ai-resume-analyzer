import apiClient from "@/core/api/axios";
import type { ApiResponse } from "@/core/api/api-response";

import type {
  GenerateResumeDocumentRequest,
  ResumeDocumentResponse,
} from "../types/candidate-resume.types";

const getDocumentsUrl = (resumeId: string) =>
  `/api/v1/candidate-resumes/${resumeId}/documents`;

export const generateResumeDocument = async (
  resumeId: string,
  request: GenerateResumeDocumentRequest,
): Promise<ResumeDocumentResponse> => {
  const response = await apiClient.post<ApiResponse<ResumeDocumentResponse>>(
    getDocumentsUrl(resumeId),
    request,
  );

  if (!response.data.data) {
    throw new Error(
      response.data.message ?? "Failed to generate resume document",
    );
  }

  return response.data.data;
};

export const getResumeDocuments = async (
  resumeId: string,
): Promise<ResumeDocumentResponse[]> => {
  const response = await apiClient.get<ApiResponse<ResumeDocumentResponse[]>>(
    getDocumentsUrl(resumeId),
  );

  if (!response.data.data) {
    throw new Error(
      response.data.message ?? "Failed to fetch resume documents",
    );
  }

  return response.data.data;
};

export const getResumeDocument = async (
  resumeId: string,
  documentId: string,
): Promise<ResumeDocumentResponse> => {
  const response = await apiClient.get<ApiResponse<ResumeDocumentResponse>>(
    `${getDocumentsUrl(resumeId)}/${documentId}`,
  );

  if (!response.data.data) {
    throw new Error(response.data.message ?? "Failed to fetch resume document");
  }

  return response.data.data;
};

export const downloadResumeDocument = async (
  resumeId: string,
  documentId: string,
): Promise<Blob> => {
  const response = await apiClient.get<Blob>(
    `${getDocumentsUrl(resumeId)}/${documentId}/download`,
    { responseType: "blob" },
  );

  return response.data;
};

export const deleteResumeDocument = async (
  resumeId: string,
  documentId: string,
): Promise<void> => {
  await apiClient.delete(`${getDocumentsUrl(resumeId)}/${documentId}`);
};

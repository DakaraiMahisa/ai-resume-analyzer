import { useMemo, useState } from "react";

import { Card, Badge, Button } from "@/components/ui";
import { LoadingState, ErrorState } from "@/components/feedback";
import { notify } from "@/core/notifications/notification";
import {
  useDownloadResumeDocument,
  useDeleteResumeDocument,
} from "@/modules/candidate-resume/hooks/use-resume-document.mutation";
import { useResumeDocuments } from "@/modules/candidate-resume/hooks/use-resume-document.query";
import type { ResumeDocumentResponse } from "@/modules/candidate-resume/types/candidate-resume.types";

interface ResumeDocumentHistoryProps {
  resumeId: string;
}

export function ResumeDocumentHistory({
  resumeId,
}: ResumeDocumentHistoryProps) {
  const {
    data: documents,
    isLoading,
    isError,
    refetch,
  } = useResumeDocuments(resumeId);

  const downloadMutation = useDownloadResumeDocument();

  const deleteMutation = useDeleteResumeDocument();

  const [currentPage, setCurrentPage] = useState(1);

  const pageSize = 5;

  const totalPages = Math.ceil((documents?.length ?? 0) / pageSize);
  const safeCurrentPage = Math.min(currentPage, Math.max(totalPages, 1));

  const paginatedDocuments = useMemo(() => {
    const startIndex = (safeCurrentPage - 1) * pageSize;

    return documents?.slice(startIndex, startIndex + pageSize) ?? [];
  }, [documents, safeCurrentPage]);

  const handleDownload = async (
    documentId: string,
    versionNumber: number,
    format: string,
  ) => {
    try {
      const blob = await downloadMutation.mutateAsync({
        resumeId,
        documentId,
      });

      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");

      anchor.href = url;
      anchor.download = `resume-version-${versionNumber}.${format.toLowerCase()}`;

      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();

      URL.revokeObjectURL(url);
    } catch {
      notify.error("We couldn't download this document. Please try again.");
    }
  };

  const handleDelete = async (documentId: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this generated resume document? This action cannot be undone.",
    );

    if (!confirmed) return;

    try {
      await deleteMutation.mutateAsync({
        resumeId,
        documentId,
      });

      notify.success("Resume document deleted successfully.");
    } catch {
      notify.error("We couldn't delete this document. Please try again.");
    }
  };

  if (isLoading) {
    return <LoadingState message="Loading generated documents..." />;
  }

  if (isError) {
    return (
      <ErrorState
        title="Unable to load documents"
        description="We couldn't retrieve your generated documents."
        onAction={() => void refetch()}
      />
    );
  }

  return (
    <Card>
      <div>
        <h2 className="text-base font-semibold text-text-primary">
          Generated documents
        </h2>
        <p className="mt-1 text-sm text-text-secondary">
          View and download previously generated resume documents.
        </p>
      </div>

      {!documents?.length ? (
        <p className="mt-4 text-sm text-text-secondary">
          No documents have been generated yet.
        </p>
      ) : (
        <div className="mt-4 divide-y divide-border">
          {paginatedDocuments.map((document: ResumeDocumentResponse) => (
            <div
              key={document.id}
              className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-medium text-text-primary">
                    Resume version {document.versionNumber}
                  </p>

                  <Badge variant="default">{document.format}</Badge>
                </div>

                <p className="mt-1 text-xs text-text-secondary">
                  Generated{" "}
                  {new Intl.DateTimeFormat(undefined, {
                    dateStyle: "medium",
                    timeStyle: "short",
                  }).format(new Date(document.createdAt))}
                </p>

                {document.fileSize !== null && (
                  <p className="mt-1 text-xs text-text-tertiary">
                    {(document.fileSize / 1024).toFixed(1)} KB
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() =>
                    void handleDownload(
                      document.id,
                      document.versionNumber,
                      document.format,
                    )
                  }
                  disabled={
                    downloadMutation.isPending || deleteMutation.isPending
                  }
                  loading={downloadMutation.isPending}
                >
                  Download PDF
                </Button>

                <Button
                  type="button"
                  variant="danger"
                  size="sm"
                  onClick={() => void handleDelete(document.id)}
                  disabled={
                    deleteMutation.isPending || downloadMutation.isPending
                  }
                  loading={deleteMutation.isPending}
                >
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
      {totalPages > 1 && (
        <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
          <p className="text-sm text-text-secondary">
            Page {safeCurrentPage} of {totalPages}
          </p>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              disabled={safeCurrentPage === 1}
              onClick={() => setCurrentPage((page) => page - 1)}
            >
              Previous
            </Button>

            <Button
              type="button"
              variant="secondary"
              size="sm"
              disabled={safeCurrentPage === totalPages}
              onClick={() => setCurrentPage((page) => page + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
}

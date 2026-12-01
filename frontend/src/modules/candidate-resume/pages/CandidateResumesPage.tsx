import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageHeader } from "@/components/common";
import { EmptyState, ErrorState, LoadingState } from "@/components/feedback";
import { Badge, Button, Card, ConfirmDialog } from "@/components/ui";

import { useCandidateResumes } from "@/modules/candidate-resume/hooks/use-candidate-resume.query";
import {
  useActivateCandidateResume,
  useArchiveCandidateResume,
  useRestoreCandidateResume,
} from "@/modules/candidate-resume/hooks/use-candidate-resume.mutation";

export function CandidateResumesPage() {
  const [pendingAction, setPendingAction] = useState<{
    resumeId: string;
    action: "ARCHIVE" | "RESTORE";
  } | null>(null);
  const navigate = useNavigate();
  const resumesQuery = useCandidateResumes();

  const activateMutation = useActivateCandidateResume();
  const archiveMutation = useArchiveCandidateResume();
  const restoreMutation = useRestoreCandidateResume();

  if (resumesQuery.isLoading) {
    return <LoadingState message="Loading your resumes..." />;
  }

  if (resumesQuery.isError) {
    return (
      <ErrorState
        title="Unable to load your resumes"
        description={
          resumesQuery.error instanceof Error
            ? resumesQuery.error.message
            : "Something went wrong while retrieving your resumes."
        }
        onAction={() => resumesQuery.refetch()}
      />
    );
  }

  const resumes = resumesQuery.data ?? [];

  return (
    <section className="space-y-6">
      <PageHeader
        eyebrow="Resume management"
        title="My Resumes"
        description="Create, manage and maintain tailored professional resumes for your career opportunities."
        actions={
          <Button onClick={() => navigate("/app/candidate-resumes/new")}>
            Create Resume
          </Button>
        }
      />

      {resumes.length === 0 ? (
        <Card>
          <EmptyState
            title="You haven't created any resumes yet"
            description="Create your first resume manually or generate a tailored draft using AI."
            actionLabel="Create your first resume"
            onAction={() => navigate("/app/candidate-resumes/new")}
          />
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {resumes.map((resume) => (
            <Card key={resume.id}>
              <div className="flex h-full flex-col gap-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="truncate font-semibold text-text-primary">
                      {resume.name}
                    </h2>

                    <p className="mt-1 text-sm text-text-secondary">
                      {resume.targetRole || "No target role specified"}
                    </p>
                  </div>

                  <Badge
                    variant={
                      resume.status === "ACTIVE"
                        ? "success"
                        : resume.status === "ARCHIVED"
                          ? "default"
                          : "warning"
                    }
                  >
                    {resume.status}
                  </Badge>
                </div>

                {resume.description && (
                  <p className="line-clamp-2 text-sm text-text-secondary">
                    {resume.description}
                  </p>
                )}

                <div className="mt-auto border-t border-border pt-3">
                  <p className="text-xs text-text-tertiary">
                    Updated {new Date(resume.updatedAt).toLocaleDateString()}
                  </p>

                  <div className="mt-3 flex flex-col gap-2">
                    <Button
                      className="w-full"
                      variant="secondary"
                      onClick={() =>
                        navigate(`/app/candidate-resumes/${resume.id}`)
                      }
                    >
                      Open Resume
                    </Button>

                    {resume.status === "DRAFT" && (
                      <Button
                        className="w-full"
                        onClick={() => activateMutation.mutate(resume.id)}
                        disabled={activateMutation.isPending}
                      >
                        Activate Resume
                      </Button>
                    )}

                    {resume.status === "ACTIVE" && (
                      <Button
                        className="w-full"
                        variant="secondary"
                        onClick={() =>
                          setPendingAction({
                            resumeId: resume.id,
                            action: "ARCHIVE",
                          })
                        }
                        disabled={archiveMutation.isPending}
                      >
                        Archive Resume
                      </Button>
                    )}

                    {resume.status === "ARCHIVED" && (
                      <Button
                        className="w-full"
                        onClick={() =>
                          setPendingAction({
                            resumeId: resume.id,
                            action: "RESTORE",
                          })
                        }
                        disabled={restoreMutation.isPending}
                      >
                        Restore Resume
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
      <ConfirmDialog
        isOpen={pendingAction !== null}
        title={
          pendingAction?.action === "ARCHIVE"
            ? "Archive Resume?"
            : "Restore Resume?"
        }
        description={
          pendingAction?.action === "ARCHIVE"
            ? "This resume will be archived and will no longer be editable until restored."
            : "This resume will become active and available for editing again."
        }
        confirmLabel={
          pendingAction?.action === "ARCHIVE"
            ? "Archive Resume"
            : "Restore Resume"
        }
        isLoading={archiveMutation.isPending || restoreMutation.isPending}
        onCancel={() => setPendingAction(null)}
        onConfirm={() => {
          if (!pendingAction) return;

          const { resumeId, action } = pendingAction;

          if (action === "ARCHIVE") {
            archiveMutation.mutate(resumeId, {
              onSuccess: () => setPendingAction(null),
            });
          } else {
            restoreMutation.mutate(resumeId, {
              onSuccess: () => setPendingAction(null),
            });
          }
        }}
      />
    </section>
  );
}

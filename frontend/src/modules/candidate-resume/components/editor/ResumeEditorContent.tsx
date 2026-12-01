import type { Dispatch, SetStateAction } from "react";
import { useNavigate } from "react-router-dom";
import { notify } from "@/core/notifications/notification";
import { PageHeader } from "@/components/common";
import { Badge, Button, Card } from "@/components/ui";

import {
  PersonalInformationForm,
  ProfessionalSummaryForm,
  SkillsForm,
  ExperienceForm,
  ProjectsForm,
  EducationForm,
  CertificationsForm,
  LanguagesForm,
  AchievementsForm,
  CustomSectionsForm,
  SectionConfigurationForm,
} from "@/modules/candidate-resume/components/editor";
import type {
  CandidateResumeResponse,
  PersonalInfo,
  PersonalInfoConfiguration,
  ResumeContent,
  SkillCategory,
  Experience,
  Project,
  Education,
  Certification,
  Language,
  Achievement,
  CustomSection,
  SectionConfiguration,
} from "@/modules/candidate-resume/types/candidate-resume.types";
import { useUpdateWorkingResumeContent } from "@/modules/candidate-resume/hooks/use-candidate-resume.mutation";

interface ResumeEditorContentProps {
  resume: CandidateResumeResponse;
  savedContent: ResumeContent;
  editedContent: ResumeContent;
  onContentChange: Dispatch<SetStateAction<ResumeContent>>;
}

export function ResumeEditorContent({
  resume,
  savedContent,
  editedContent,
  onContentChange,
}: ResumeEditorContentProps) {
  const navigate = useNavigate();

  const updateContentMutation = useUpdateWorkingResumeContent();
  const isArchived = resume.status === "ARCHIVED";

  const isDirty =
    JSON.stringify(editedContent) !== JSON.stringify(savedContent);

  const handlePersonalInformationChange = (
    personalInfo: PersonalInfo,
    configuration: PersonalInfoConfiguration,
  ) => {
    onContentChange((previous) => ({
      ...previous,
      personalInfo,
      personalInfoConfiguration: configuration,
    }));
  };
  const handleProfessionalSummaryChange = (
    professionalSummary: string | null,
    careerObjective: string | null,
  ) => {
    onContentChange((previous) => ({
      ...previous,
      professionalSummary,
      careerObjective,
    }));
  };

  const handleSkillsChange = (skills: SkillCategory[]) => {
    onContentChange((previous) => ({
      ...previous,
      skills,
    }));
  };

  const handleExperienceChange = (experience: Experience[]) => {
    onContentChange((previous) => ({
      ...previous,
      experience,
    }));
  };

  const handleProjectsChange = (projects: Project[]) => {
    onContentChange((previous) => ({
      ...previous,
      projects,
    }));
  };

  const handleEducationChange = (education: Education[]) => {
    onContentChange((previous) => ({
      ...previous,
      education,
    }));
  };

  const handleCertificationsChange = (certifications: Certification[]) => {
    onContentChange((previous) => ({
      ...previous,
      certifications,
    }));
  };

  const handleLanguagesChange = (languages: Language[]) => {
    onContentChange((previous) => ({
      ...previous,
      languages,
    }));
  };

  const handleAchievementsChange = (achievements: Achievement[]) => {
    onContentChange((previous) => ({
      ...previous,
      achievements,
    }));
  };

  const handleCustomSectionsChange = (customSections: CustomSection[]) => {
    onContentChange((previous) => ({
      ...previous,
      customSections,
    }));
  };

  const handleSectionConfigurationChange = (
    sectionConfiguration: SectionConfiguration[],
  ) => {
    onContentChange((previous) => ({
      ...previous,
      sectionConfiguration,
    }));
  };

  const handleSave = () => {
    if (!isDirty) return;

    updateContentMutation.mutate(
      {
        resumeId: resume.id,
        content: editedContent,
      },
      {
        onSuccess: () => {
          notify.success("Resume changes saved successfully.");
        },
        onError: () => {
          notify.error("We couldn't save your changes. Please try again.");
        },
      },
    );
  };

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Resume builder"
        title={resume.name}
        description={
          resume.targetRole
            ? `Creating a resume for ${resume.targetRole}`
            : "Build and manage your professional resume."
        }
        actions={
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="secondary"
              onClick={() => navigate("/app/candidate-resumes")}
            >
              Back to resumes
            </Button>

            {!isArchived && (
              <Button
                type="button"
                onClick={handleSave}
                disabled={!isDirty || updateContentMutation.isPending}
                loading={updateContentMutation.isPending}
              >
                Save changes
              </Button>
            )}
          </div>
        }
      />

      <Card>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-semibold text-text-primary">
                Resume overview
              </h2>

              <Badge
                variant={
                  isArchived
                    ? "warning"
                    : resume.status === "ACTIVE"
                      ? "success"
                      : "default"
                }
              >
                {resume.status}
              </Badge>
            </div>

            <p className="mt-1 text-sm text-text-secondary">
              {resume.description || "No description provided."}
            </p>
          </div>

          {isArchived && (
            <p className="text-sm font-medium text-danger">
              Archived resumes cannot be edited.
            </p>
          )}
        </div>
      </Card>
      <SectionConfigurationForm
        sectionConfiguration={editedContent.sectionConfiguration ?? []}
        readOnly={isArchived}
        onChange={handleSectionConfigurationChange}
      />
      <PersonalInformationForm
        personalInfo={editedContent.personalInfo!}
        configuration={editedContent.personalInfoConfiguration!}
        readOnly={isArchived}
        onChange={handlePersonalInformationChange}
      />
      <ProfessionalSummaryForm
        professionalSummary={editedContent.professionalSummary}
        careerObjective={editedContent.careerObjective}
        readOnly={isArchived}
        onChange={handleProfessionalSummaryChange}
      />

      <SkillsForm
        skills={editedContent.skills ?? []}
        readOnly={isArchived}
        onChange={handleSkillsChange}
      />

      <ExperienceForm
        experience={editedContent.experience ?? []}
        readOnly={isArchived}
        onChange={handleExperienceChange}
      />

      <ProjectsForm
        projects={editedContent.projects ?? []}
        readOnly={isArchived}
        onChange={handleProjectsChange}
      />

      <EducationForm
        education={editedContent.education ?? []}
        readOnly={isArchived}
        onChange={handleEducationChange}
      />

      <CertificationsForm
        certifications={editedContent.certifications ?? []}
        readOnly={isArchived}
        onChange={handleCertificationsChange}
      />

      <LanguagesForm
        languages={editedContent.languages ?? []}
        readOnly={isArchived}
        onChange={handleLanguagesChange}
      />

      <AchievementsForm
        achievements={editedContent.achievements ?? []}
        readOnly={isArchived}
        onChange={handleAchievementsChange}
      />
      <CustomSectionsForm
        customSections={editedContent.customSections ?? []}
        readOnly={isArchived}
        onChange={handleCustomSectionsChange}
      />
      <Card>
        <h2 className="text-base font-semibold text-text-primary">
          Resume content
        </h2>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-lg border border-border p-3">
            <p className="text-xs text-text-tertiary">Skills</p>
            <p className="mt-1 text-sm font-medium text-text-primary">
              {editedContent.skills?.length ?? 0} categories
            </p>
          </div>

          <div className="rounded-lg border border-border p-3">
            <p className="text-xs text-text-tertiary">Experience</p>
            <p className="mt-1 text-sm font-medium text-text-primary">
              {editedContent.experience?.length ?? 0} entries
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}

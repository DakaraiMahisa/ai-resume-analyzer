import type {
  ResumeSection,
  SectionConfiguration,
} from "../types/candidate-resume.types";

const MAIN_COLUMN_SECTIONS: ResumeSection[] = [
  "PROFESSIONAL_SUMMARY",
  "EXPERIENCE",
  "PROJECTS",
  "EDUCATION",
  "CUSTOM_SECTIONS",
];

const SIDEBAR_SECTIONS: ResumeSection[] = [
  "SKILLS",
  "CERTIFICATIONS",
  "ACHIEVEMENTS",
  "LANGUAGES",
];

export function getVisibleSections(
  configuration: SectionConfiguration[] | null | undefined,
) {
  return [...(configuration ?? [])]
    .filter((item) => item.visible && item.section !== "PERSONAL_INFORMATION")
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getVisibleSectionsByColumn(
  configuration: SectionConfiguration[] | null | undefined,
) {
  const orderedSections = [...(configuration ?? [])]
    .filter((item) => item.visible && item.section !== "PERSONAL_INFORMATION")
    .sort((a, b) => a.displayOrder - b.displayOrder);

  return {
    mainSections: orderedSections.filter((item) =>
      MAIN_COLUMN_SECTIONS.includes(item.section),
    ),
    sidebarSections: orderedSections.filter((item) =>
      SIDEBAR_SECTIONS.includes(item.section),
    ),
  };
}

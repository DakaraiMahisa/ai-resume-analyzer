import type {
  PersonalInfo,
  PersonalInfoConfiguration,
  ResumeContent,
  ResumeSection,
  SectionConfiguration,
} from "../types/candidate-resume.types";

const DEFAULT_SECTIONS: ResumeSection[] = [
  "PERSONAL_INFORMATION",
  "PROFESSIONAL_SUMMARY",
  "SKILLS",
  "EXPERIENCE",
  "PROJECTS",
  "EDUCATION",
  "CERTIFICATIONS",
  "LANGUAGES",
  "ACHIEVEMENTS",
  "CUSTOM_SECTIONS",
];

export function createEmptyResumeContent(): ResumeContent {
  const sectionConfiguration: SectionConfiguration[] = DEFAULT_SECTIONS.map(
    (section, index) => ({
      section,
      visible: true,
      displayOrder: index,
    }),
  );

  const personalInfo: PersonalInfo = {
    fullName: null,
    professionalTitle: null,
    email: null,
    phone: null,
    location: null,
    linkedin: null,
    github: null,
    portfolioUrl: null,
  };

  const personalInfoConfiguration: PersonalInfoConfiguration = {
    showProfessionalTitle: true,
    showEmail: true,
    showPhone: true,
    showLocation: true,
    showLinkedin: true,
    showGithub: true,
    showPortfolioUrl: true,
  };

  return {
    personalInfo,
    personalInfoConfiguration,
    professionalSummary: null,
    careerObjective: null,
    skills: [],
    experience: [],
    projects: [],
    education: [],
    certifications: [],
    languages: [],
    achievements: [],
    customSections: [],
    sectionConfiguration,
  };
}

function normalizeSectionConfiguration(
  configuration: SectionConfiguration[] | null | undefined,
): SectionConfiguration[] {
  const defaults = createEmptyResumeContent().sectionConfiguration!;

  const existingBySection = new Map(
    (configuration ?? []).map((item) => [item.section, item]),
  );

  const merged = defaults.map((defaultItem) => {
    const existingItem = existingBySection.get(defaultItem.section);

    return existingItem ? { ...defaultItem, ...existingItem } : defaultItem;
  });

  return merged
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .map((item, displayOrder) => ({
      ...item,
      displayOrder,
    }));
}

export function normalizeResumeContent(
  content: ResumeContent | null | undefined,
): ResumeContent {
  const defaults = createEmptyResumeContent();

  if (!content) {
    return defaults;
  }

  return {
    ...defaults,
    ...content,
    personalInfo: {
      ...defaults.personalInfo!,
      ...content.personalInfo,
    },
    personalInfoConfiguration: {
      ...defaults.personalInfoConfiguration!,
      ...content.personalInfoConfiguration,
    },
    skills: content.skills ?? [],
    experience: content.experience ?? [],
    projects: content.projects ?? [],
    education: content.education ?? [],
    certifications: content.certifications ?? [],
    languages: content.languages ?? [],
    achievements: content.achievements ?? [],
    customSections: content.customSections ?? [],
    sectionConfiguration: normalizeSectionConfiguration(
      content.sectionConfiguration,
    ),
  };
}

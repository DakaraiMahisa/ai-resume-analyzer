import type { AchievementType } from "@/modules/career/types/achievement.types";
import type { EmploymentType } from "@/modules/career/types/experience.types";
import type { LanguageProficiency } from "@/modules/career/types/language.types";
import type { ProficiencyLevel } from "@/modules/career/types/skill.types";

// Enums

export type CandidateResumeStatus = "DRAFT" | "ACTIVE" | "ARCHIVED";

export type ResumeDocumentFormat = "PDF" | "DOCX";

export type ResumeSection =
  | "PERSONAL_INFORMATION"
  | "PROFESSIONAL_SUMMARY"
  | "SKILLS"
  | "EXPERIENCE"
  | "PROJECTS"
  | "EDUCATION"
  | "CERTIFICATIONS"
  | "LANGUAGES"
  | "ACHIEVEMENTS"
  | "CUSTOM_SECTIONS";

// Candidate resume

export interface CandidateResumeResponse {
  id: string;
  name: string;
  targetRole: string | null;
  description: string | null;
  defaultTemplateId: string | null;
  status: CandidateResumeStatus;
  currentVersionId: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCandidateResumeRequest {
  name: string;
  targetRole?: string;
  description?: string;
}

// Resume generation

export interface GenerateResumeRequest {
  jobDescription?: string;
}

export interface CreateResumeWithGenerationRequest {
  candidateResume: CreateCandidateResumeRequest;
  generation: GenerateResumeRequest;
}

export interface ResumeDraftCreationResponse {
  candidateResume: CandidateResumeResponse;
  version: ResumeVersionResponse;
  content: ResumeContent;
}

// Resume versions

export interface ResumeVersionResponse {
  id: string;
  candidateResumeId: string;
  versionNumber: number;
  changeSummary: string | null;
  createdAt: string;
}

// Resume content

export interface ResumeContent {
  personalInfo: PersonalInfo | null;
  personalInfoConfiguration: PersonalInfoConfiguration | null;
  professionalSummary: string | null;
  careerObjective: string | null;
  skills: SkillCategory[] | null;
  experience: Experience[] | null;
  projects: Project[] | null;
  education: Education[] | null;
  certifications: Certification[] | null;
  languages: Language[] | null;
  achievements: Achievement[] | null;
  customSections: CustomSection[] | null;
  sectionConfiguration: SectionConfiguration[] | null;
}

export interface PersonalInfo {
  fullName: string | null;
  professionalTitle: string | null;
  email: string | null;
  phone: string | null;
  location: string | null;
  linkedin: string | null;
  github: string | null;
  portfolioUrl: string | null;
}

export interface PersonalInfoConfiguration {
  showProfessionalTitle: boolean;
  showEmail: boolean;
  showPhone: boolean;
  showLocation: boolean;
  showLinkedin: boolean;
  showGithub: boolean;
  showPortfolioUrl: boolean;
}

export interface SkillCategory {
  categoryName: string;
  skills: Skill[];
}

export interface Skill {
  name: string;
  proficiencyLevel: ProficiencyLevel | null;
  yearsOfExperience: number | null;
}

export interface Experience {
  companyName: string;
  jobTitle: string;
  employmentType: EmploymentType | null;
  location: string | null;
  startDate: string | null;
  endDate: string | null;
  currentlyWorking: boolean;
  description: string | null;
  achievements: string[] | null;
}

export interface Project {
  name: string;
  role: string | null;
  description: string | null;
  technologies: string[] | null;
  achievements: string[] | null;
  projectUrl: string | null;
  startDate: string | null;
  endDate: string | null;
  currentlyWorking: boolean;
}

export interface Education {
  institution: string;
  degree: string | null;
  fieldOfStudy: string | null;
  location: string | null;
  startDate: string | null;
  endDate: string | null;
  currentlyStudying: boolean;
  grade: string | null;
  description: string | null;
}

export interface Certification {
  name: string;
  issuingOrganization: string | null;
  issueDate: string | null;
  expirationDate: string | null;
  credentialId: string | null;
  credentialUrl: string | null;
  doesNotExpire: boolean;
}

export interface Language {
  language: string;
  speakingLevel: LanguageProficiency | null;
  listeningLevel: LanguageProficiency | null;
  readingLevel: LanguageProficiency | null;
  writingLevel: LanguageProficiency | null;
  nativeLanguage: boolean;
}

export interface Achievement {
  title: string;
  description: string | null;
  issuingOrganization: string | null;
  achievementType: AchievementType | null;
  date: string | null;
  credentialUrl: string | null;
}

export interface CustomSection {
  title: string;
  entries: CustomSectionEntry[];
}

export interface CustomSectionEntry {
  heading: string;
  subheading: string | null;
  description: string | null;
  bulletPoints: string[] | null;
}

export interface SectionConfiguration {
  section: ResumeSection;
  visible: boolean;
  displayOrder: number;
}

// Resume documents

export interface GenerateResumeDocumentRequest {
  resumeVersionId: string;
  format: ResumeDocumentFormat;
}

export interface ResumeDocumentResponse {
  id: string;
  resumeVersionId: string;
  versionNumber: number;
  templateId: string;
  templateVersion: number;
  format: ResumeDocumentFormat;
  fileSize: number | null;
  checksum: string | null;
  createdAt: string;
}

// Resume version management

export interface CreateResumeVersionRequest {
  content: ResumeContent;
  changeSummary?: string;
}

export interface ResumeVersionDetailResponse {
  id: string;
  candidateResumeId: string;
  versionNumber: number;
  content: ResumeContent;
  changeSummary: string | null;
  createdAt: string;
}

// Resume templates

export interface ResumeTemplateResponse {
  templateId: string;
  displayName: string;
  version: number;
  supportedFormats: ResumeDocumentFormat[];
  description: string | null;
}

export interface UpdateResumeTemplateRequest {
  templateId: string;
}

package com.airesumeanalyzer.backend.resume.generation.model;

import lombok.Builder;

import java.util.List;

@Builder
public record ResumeContent(
        PersonalInfo personalInfo,
        PersonalInfoConfiguration personalInfoConfiguration,
        String professionalSummary,
        String careerObjective,
        List<SkillCategory> skills,
        List<Experience> experience,
        List<Project> projects,
        List<Education> education,
        List<Certification> certifications,
        List<Language> languages,
        List<Achievement> achievements,
        List<CustomSection> customSections,
        List<SectionConfiguration> sectionConfiguration
) {
}
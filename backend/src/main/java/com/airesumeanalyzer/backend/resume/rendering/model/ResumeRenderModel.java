package com.airesumeanalyzer.backend.resume.rendering.model;

import com.airesumeanalyzer.backend.resume.generation.enums.ResumeSection;
import com.airesumeanalyzer.backend.resume.generation.model.*;
import lombok.Builder;

import java.util.List;

@Builder
public record ResumeRenderModel(
        String resumeName,
        String targetRole,
        Integer versionNumber,

        PersonalInfo personalInfo,

        String professionalSummary,

        List<SkillCategory> skills,
        List<Experience> experience,
        List<Project> projects,
        List<Education> education,
        List<Certification> certifications,
        List<Language> languages,
        List<Achievement> achievements,
        List<CustomSection> customSections,
        List<ResumeSection> visibleSections,
        List<ResumeSection> mainSections,
        List<ResumeSection> sidebarSections
) {}
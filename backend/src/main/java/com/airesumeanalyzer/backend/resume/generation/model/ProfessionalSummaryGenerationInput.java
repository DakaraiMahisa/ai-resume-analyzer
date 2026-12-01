package com.airesumeanalyzer.backend.resume.generation.model;

import lombok.Builder;

import java.util.List;

@Builder
public record ProfessionalSummaryGenerationInput(
        String professionalTitle,
        String careerObjective,
        String existingProfessionalSummary,
        List<SkillCategory> skills,
        List<Experience> experience,
        List<Project> projects,
        List<Education> education,
        List<Certification> certifications,
        List<Achievement> achievements,
        String targetRole,
        String jobDescription,
        CareerPreferenceContext careerPreferences
) {}

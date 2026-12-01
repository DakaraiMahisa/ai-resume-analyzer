package com.airesumeanalyzer.backend.resume.generation.model;

import lombok.Builder;

@Builder
public record ResumeGenerationContext(
        ResumeContent resumeContent,
        CareerPreferenceContext careerPreferences,
        String targetRole,
        String jobDescription
) {}
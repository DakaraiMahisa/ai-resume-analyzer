package com.airesumeanalyzer.backend.resume.generation.model;

import lombok.Builder;

@Builder
public record PersonalInfoConfiguration(
        boolean showProfessionalTitle,
        boolean showEmail,
        boolean showPhone,
        boolean showLocation,
        boolean showLinkedin,
        boolean showGithub,
        boolean showPortfolioUrl
) {
}
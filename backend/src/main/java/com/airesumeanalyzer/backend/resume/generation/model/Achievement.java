package com.airesumeanalyzer.backend.resume.generation.model;

import com.airesumeanalyzer.backend.career.achievements.enums.AchievementType;
import lombok.Builder;

import java.time.LocalDate;

@Builder
public record Achievement(
        String title,
        String description,
        String issuingOrganization,
        AchievementType achievementType,
        LocalDate date,
        String credentialUrl
) {}
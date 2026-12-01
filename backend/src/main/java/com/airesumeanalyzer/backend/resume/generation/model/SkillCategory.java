package com.airesumeanalyzer.backend.resume.generation.model;

import com.airesumeanalyzer.backend.career.skills.enums.ProficiencyLevel;
import lombok.Builder;

import java.math.BigDecimal;
import java.util.List;

@Builder
public record SkillCategory(
        String categoryName,
        List<Skill> skills
) {
    @Builder
    public record Skill(
            String name,
            ProficiencyLevel proficiencyLevel,
            BigDecimal yearsOfExperience
    ) {}
}
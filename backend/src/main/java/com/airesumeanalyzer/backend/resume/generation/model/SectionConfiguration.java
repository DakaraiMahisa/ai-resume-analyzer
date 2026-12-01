package com.airesumeanalyzer.backend.resume.generation.model;

import com.airesumeanalyzer.backend.resume.generation.enums.ResumeSection;
import lombok.Builder;

@Builder
public record SectionConfiguration(
        ResumeSection section,
        boolean visible,
        int displayOrder
) {
}
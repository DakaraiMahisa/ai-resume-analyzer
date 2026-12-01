package com.airesumeanalyzer.backend.resume.generation.model;

import lombok.Builder;

import java.util.List;

@Builder
public record CustomSection(
        String title,
        List<CustomSectionEntry> entries
) {
    @Builder
    public record CustomSectionEntry(
            String heading,
            String subheading,
            String description,
            List<String> bulletPoints
    ) {
    }
}
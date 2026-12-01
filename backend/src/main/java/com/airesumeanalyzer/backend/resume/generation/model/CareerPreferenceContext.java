package com.airesumeanalyzer.backend.resume.generation.model;

import lombok.Builder;

import java.util.List;

@Builder
public record CareerPreferenceContext(
        List<String> preferredJobTitles,
        List<String> preferredEmploymentTypes,
        List<String> preferredWorkModes,
        List<String> preferredLocations,
        List<String> preferredIndustries
) {}

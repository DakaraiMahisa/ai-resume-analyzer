package com.airesumeanalyzer.backend.resume.generation.model;

import lombok.Builder;

import java.time.LocalDate;
import java.util.List;

@Builder
public record Project(
        String name,
        String role,
        String description,
        List<String> technologies,
        List<String> achievements,
        String projectUrl,
        LocalDate startDate,
        LocalDate endDate,
        boolean currentlyWorking
) {}
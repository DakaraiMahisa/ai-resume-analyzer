package com.airesumeanalyzer.backend.resume.generation.model;

import lombok.Builder;

import java.time.LocalDate;

@Builder
public record Education(
        String institution,
        String degree,
        String fieldOfStudy,
        String location,
        LocalDate startDate,
        LocalDate endDate,
        boolean currentlyStudying,
        String grade,
        String description
) {
}
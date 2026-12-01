package com.airesumeanalyzer.backend.resume.generation.model;

import com.airesumeanalyzer.backend.career.experience.enums.EmploymentType;
import lombok.Builder;

import java.time.LocalDate;
import java.util.List;

@Builder
public record Experience(
        String companyName,
        String jobTitle,
        EmploymentType employmentType,
        String location,
        LocalDate startDate,
        LocalDate endDate,
        boolean currentlyWorking,
        String description,
        List<String> achievements
) {
}
package com.airesumeanalyzer.backend.resume.generation.model;

import lombok.Builder;

@Builder
public record PersonalInfo(
        String fullName,
        String professionalTitle,
        String email,
        String phone,
        String location,
        String linkedin,
        String github,
        String portfolioUrl
) {
}
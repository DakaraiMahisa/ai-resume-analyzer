package com.airesumeanalyzer.backend.resume.generation.model;

import lombok.Builder;

import java.time.LocalDate;

@Builder
public record Certification(
        String name,
        String issuingOrganization,
        LocalDate issueDate,
        LocalDate expirationDate,
        String credentialId,
        String credentialUrl,
        boolean doesNotExpire
) {}
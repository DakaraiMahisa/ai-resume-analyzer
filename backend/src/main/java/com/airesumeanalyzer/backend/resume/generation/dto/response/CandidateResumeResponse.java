package com.airesumeanalyzer.backend.resume.generation.dto.response;

import com.airesumeanalyzer.backend.resume.generation.enums.CandidateResumeStatus;

import java.time.Instant;
import java.util.UUID;

public record CandidateResumeResponse(
        UUID id,
        String name,
        String targetRole,
        String description,
        String defaultTemplateId,
        CandidateResumeStatus status,
        UUID currentVersionId,
        Instant createdAt,
        Instant updatedAt
) {}
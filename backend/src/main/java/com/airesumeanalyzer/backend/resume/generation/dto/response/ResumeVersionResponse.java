package com.airesumeanalyzer.backend.resume.generation.dto.response;

import java.time.Instant;
import java.util.UUID;

public record ResumeVersionResponse(
        UUID id,
        UUID candidateResumeId,
        Integer versionNumber,
        String changeSummary,
        Instant createdAt
) {}

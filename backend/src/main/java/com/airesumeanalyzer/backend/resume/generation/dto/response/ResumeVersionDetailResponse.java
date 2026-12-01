package com.airesumeanalyzer.backend.resume.generation.dto.response;

import com.airesumeanalyzer.backend.resume.generation.model.ResumeContent;

import java.time.Instant;
import java.util.UUID;

public record ResumeVersionDetailResponse(
        UUID id,
        UUID candidateResumeId,
        Integer versionNumber,
        ResumeContent content,
        String changeSummary,
        Instant createdAt
) {}

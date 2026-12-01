package com.airesumeanalyzer.backend.resume.rendering.document.dto.response;

import com.airesumeanalyzer.backend.resume.generation.enums.ResumeDocumentFormat;

import java.time.Instant;
import java.util.UUID;

public record ResumeDocumentResponse(
        UUID id,
        UUID resumeVersionId,
        Integer versionNumber,
        String templateId,
        Integer templateVersion,
        ResumeDocumentFormat format,
        Long fileSize,
        String checksum,
        Instant createdAt
) {}

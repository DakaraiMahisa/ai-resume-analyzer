package com.airesumeanalyzer.backend.resume.rendering.dto.response;

import com.airesumeanalyzer.backend.resume.generation.enums.ResumeDocumentFormat;

import java.util.Set;

public record ResumeTemplateResponse(
        String templateId,
        String displayName,
        int version,
        Set<ResumeDocumentFormat> supportedFormats,
        String description
) {}

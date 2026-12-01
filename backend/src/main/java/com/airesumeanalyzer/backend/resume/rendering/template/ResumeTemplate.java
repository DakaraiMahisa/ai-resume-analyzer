package com.airesumeanalyzer.backend.resume.rendering.template;

import com.airesumeanalyzer.backend.resume.generation.enums.ResumeDocumentFormat;
import lombok.Builder;

import java.util.Set;

@Builder
public record ResumeTemplate(
        String templateId,
        String displayName,
        int version,
        String templateName,
        Set<ResumeDocumentFormat> supportedFormats,
        String description
) {}
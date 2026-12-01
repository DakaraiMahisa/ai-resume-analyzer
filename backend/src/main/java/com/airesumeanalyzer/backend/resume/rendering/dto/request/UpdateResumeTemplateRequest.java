package com.airesumeanalyzer.backend.resume.rendering.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record UpdateResumeTemplateRequest(
        @NotBlank
        @Size(max = 100)
        String templateId
) {}
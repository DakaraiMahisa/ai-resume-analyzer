package com.airesumeanalyzer.backend.resume.rendering.document.dto.request;

import com.airesumeanalyzer.backend.resume.generation.enums.ResumeDocumentFormat;
import jakarta.validation.constraints.NotNull;

import java.util.UUID;

public record GenerateResumeDocumentRequest(
        @NotNull
        UUID resumeVersionId,

        @NotNull
        ResumeDocumentFormat format
) {}

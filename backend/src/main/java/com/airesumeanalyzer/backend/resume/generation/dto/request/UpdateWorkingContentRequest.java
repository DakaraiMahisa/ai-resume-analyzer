package com.airesumeanalyzer.backend.resume.generation.dto.request;

import com.airesumeanalyzer.backend.resume.generation.model.ResumeContent;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;

public record UpdateWorkingContentRequest(
        @NotNull
        @Valid
        ResumeContent content
) {}
package com.airesumeanalyzer.backend.resume.generation.dto.request;


import com.airesumeanalyzer.backend.resume.generation.model.ResumeContent;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record CreateResumeVersionRequest(
        @NotNull ResumeContent content,
        @Size(max = 1000) String changeSummary
) {}


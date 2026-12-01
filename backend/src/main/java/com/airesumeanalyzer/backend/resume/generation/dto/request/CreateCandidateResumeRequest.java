package com.airesumeanalyzer.backend.resume.generation.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record CreateCandidateResumeRequest(

        @NotBlank
        @Size(max = 150)
        String name,

        @Size(max = 255)
        String targetRole,

        @Size(max = 1000)
        String description

) {}

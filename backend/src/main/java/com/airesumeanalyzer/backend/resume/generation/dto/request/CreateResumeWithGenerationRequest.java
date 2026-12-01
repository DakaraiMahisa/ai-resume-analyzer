package com.airesumeanalyzer.backend.resume.generation.dto.request;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;

public record CreateResumeWithGenerationRequest(

        @NotNull
        @Valid
        CreateCandidateResumeRequest candidateResume,

        @NotNull
        @Valid
        GenerateResumeRequest generation

) {}
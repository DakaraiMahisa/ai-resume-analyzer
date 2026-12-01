package com.airesumeanalyzer.backend.resume.generation.dto.request;


import jakarta.validation.constraints.Size;

public record GenerateResumeRequest(

        @Size(max = 20000)
        String jobDescription
) {}

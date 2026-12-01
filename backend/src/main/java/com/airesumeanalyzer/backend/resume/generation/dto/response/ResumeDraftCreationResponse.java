package com.airesumeanalyzer.backend.resume.generation.dto.response;

import com.airesumeanalyzer.backend.resume.generation.model.ResumeContent;

public record ResumeDraftCreationResponse(
        CandidateResumeResponse candidateResume,
        ResumeVersionResponse version,
        ResumeContent content
) {}
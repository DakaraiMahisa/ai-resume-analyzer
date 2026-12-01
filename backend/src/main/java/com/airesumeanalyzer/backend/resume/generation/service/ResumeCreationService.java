package com.airesumeanalyzer.backend.resume.generation.service;

import com.airesumeanalyzer.backend.resume.generation.dto.request.CreateResumeWithGenerationRequest;
import com.airesumeanalyzer.backend.resume.generation.dto.response.ResumeDraftCreationResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Objects;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ResumeCreationService {

    private final CareerProfileResumeService careerProfileResumeService;
    private final ResumeGenerationService resumeGenerationService;
    private final ResumeDraftPersistenceService resumeDraftPersistenceService;

    public ResumeDraftCreationResponse createDraft(
            UUID userId,
            CreateResumeWithGenerationRequest request
    ) {
        Objects.requireNonNull(request, "Resume creation request must not be null");
        Objects.requireNonNull(request.candidateResume(), "Candidate resume details must not be null");
        Objects.requireNonNull(request.generation(), "Generation details must not be null");

        var context = careerProfileResumeService.buildGenerationContext(
                userId,
                request.candidateResume().targetRole(),
                request.generation().jobDescription()
        );

        var content = resumeGenerationService.generate(context);

        return resumeDraftPersistenceService.persistDraft(
                userId,
                request.candidateResume(),
                content
        );
    }

}
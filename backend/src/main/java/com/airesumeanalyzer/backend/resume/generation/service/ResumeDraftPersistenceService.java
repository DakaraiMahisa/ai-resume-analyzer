package com.airesumeanalyzer.backend.resume.generation.service;

import com.airesumeanalyzer.backend.resume.generation.dto.request.CreateCandidateResumeRequest;
import com.airesumeanalyzer.backend.resume.generation.dto.response.ResumeDraftCreationResponse;
import com.airesumeanalyzer.backend.resume.generation.model.ResumeContent;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Objects;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ResumeDraftPersistenceService {

    private final CandidateResumeService candidateResumeService;
    private final ResumeVersionService resumeVersionService;

    @Transactional
    public ResumeDraftCreationResponse persistDraft(
            UUID userId,
            CreateCandidateResumeRequest createRequest,
            ResumeContent content
    ) {
        Objects.requireNonNull(createRequest, "Resume creation details must not be null");
        Objects.requireNonNull(content, "Resume content must not be null");

        var candidateResume = candidateResumeService.create(
                userId,
                createRequest
        );

        candidateResumeService.updateWorkingContent(
                userId,
                candidateResume.id(),
                content
        );

        var initialVersion = resumeVersionService.createVersion(
                userId,
                candidateResume.id(),
                content,
                "Initial resume draft"
        );
        var updatedCandidateResume = candidateResumeService.getById(
                userId,
                candidateResume.id()
        );

        return new ResumeDraftCreationResponse(
                updatedCandidateResume,
                initialVersion,
                content
        );
    }
}

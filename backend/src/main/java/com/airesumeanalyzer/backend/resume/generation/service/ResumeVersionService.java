package com.airesumeanalyzer.backend.resume.generation.service;

import com.airesumeanalyzer.backend.common.exception.base.BadRequestException;
import com.airesumeanalyzer.backend.common.exception.base.ConflictException;
import com.airesumeanalyzer.backend.common.exception.base.ResourceNotFoundException;
import com.airesumeanalyzer.backend.resume.generation.dto.response.ResumeVersionDetailResponse;
import com.airesumeanalyzer.backend.resume.generation.dto.response.ResumeVersionResponse;
import com.airesumeanalyzer.backend.resume.generation.entity.CandidateResume;
import com.airesumeanalyzer.backend.resume.generation.entity.ResumeVersion;
import com.airesumeanalyzer.backend.resume.generation.enums.CandidateResumeStatus;
import com.airesumeanalyzer.backend.resume.generation.mapper.ResumeVersionMapper;
import com.airesumeanalyzer.backend.resume.generation.model.ResumeContent;
import com.airesumeanalyzer.backend.resume.generation.repository.CandidateResumeRepository;
import com.airesumeanalyzer.backend.resume.generation.repository.ResumeVersionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tools.jackson.databind.ObjectMapper;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ResumeVersionService {

    private final CandidateResumeRepository candidateResumeRepository;
    private final ResumeVersionRepository resumeVersionRepository;
    private final ResumeVersionMapper resumeVersionMapper;
    private final ObjectMapper objectMapper;

    @Transactional
    public ResumeVersionResponse createVersion(
            UUID userId,
            UUID resumeId,
            ResumeContent content,
            String changeSummary
    ) {
        if (content == null) {
            throw new BadRequestException("Resume content cannot be null.");
        }
        CandidateResume candidateResume = candidateResumeRepository
                .findByIdAndOwnerIdForUpdate(resumeId, userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Resume not found.")
                );
        if (candidateResume.getStatus() == CandidateResumeStatus.ARCHIVED) {
            throw new ConflictException(
                    "Cannot create a new version for an archived resume."
            );
        }
        String serializedContent = objectMapper.writeValueAsString(content);

        Integer nextVersionNumber = resumeVersionRepository
                .findTopByCandidateResumeIdAndCandidateResumeOwnerIdOrderByVersionNumberDesc(
                        resumeId,
                        userId
                )
                .map(version -> version.getVersionNumber() + 1)
                .orElse(1);

        ResumeVersion resumeVersion = ResumeVersion.builder()
                .candidateResume(candidateResume)
                .versionNumber(nextVersionNumber)
                .content(serializedContent)
                .changeSummary(changeSummary)
                .build();

        ResumeVersion savedVersion =
                resumeVersionRepository.save(resumeVersion);

        candidateResume.setCurrentVersion(savedVersion);
        candidateResumeRepository.save(candidateResume);

        return resumeVersionMapper.toResponse(savedVersion);
    }

    @Transactional(readOnly = true)
    public List<ResumeVersionResponse> getVersions(
            UUID userId,
            UUID resumeId
    ) {

        candidateResumeRepository.findByIdAndOwnerId(resumeId, userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Resume not found.")
                );

        return resumeVersionRepository
                .findAllByCandidateResumeIdAndCandidateResumeOwnerIdOrderByVersionNumberDesc(
                        resumeId,
                        userId
                )
                .stream()
                .map(resumeVersionMapper::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public ResumeVersionDetailResponse getVersion(
            UUID userId,
            UUID resumeId,
            UUID versionId
    ) {
        ResumeVersion resumeVersion = resumeVersionRepository
                .findByIdAndCandidateResumeIdAndCandidateResumeOwnerId(
                        versionId,
                        resumeId,
                        userId
                )
                .orElseThrow(() ->
                        new ResourceNotFoundException("Resume version not found.")
                );

        return resumeVersionMapper.toDetailResponse(resumeVersion);
    }
}

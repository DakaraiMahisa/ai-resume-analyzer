package com.airesumeanalyzer.backend.resume.generation.service;

import com.airesumeanalyzer.backend.common.exception.base.ConflictException;
import com.airesumeanalyzer.backend.common.exception.base.ResourceNotFoundException;
import com.airesumeanalyzer.backend.resume.generation.dto.request.CreateCandidateResumeRequest;
import com.airesumeanalyzer.backend.resume.generation.dto.response.CandidateResumeResponse;
import com.airesumeanalyzer.backend.resume.generation.entity.CandidateResume;
import com.airesumeanalyzer.backend.resume.generation.enums.CandidateResumeStatus;
import com.airesumeanalyzer.backend.resume.generation.mapper.CandidateResumeMapper;
import com.airesumeanalyzer.backend.resume.generation.model.ResumeContent;
import com.airesumeanalyzer.backend.resume.generation.repository.CandidateResumeRepository;
import com.airesumeanalyzer.backend.user.entity.User;
import com.airesumeanalyzer.backend.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tools.jackson.databind.ObjectMapper;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class CandidateResumeService {

    private final CandidateResumeRepository candidateResumeRepository;
    private final UserRepository userRepository;
    private final CandidateResumeMapper candidateResumeMapper;
    private final ObjectMapper objectMapper;
    private final ResumeContentFactory resumeContentFactory;


    @Transactional
    public CandidateResumeResponse create(
            UUID userId,
            CreateCandidateResumeRequest request
    ) {
        User owner = userRepository.findById(userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found.")
                );
        String workingContent = objectMapper.writeValueAsString(
                resumeContentFactory.createEmpty()
        );

        CandidateResume candidateResume = CandidateResume.builder()
                .owner(owner)
                .name(request.name().trim())
                .targetRole(request.targetRole())
                .description(request.description())
                .workingContent(workingContent)
                .status(CandidateResumeStatus.DRAFT)
                .currentVersion(null)
                .build();

        CandidateResume savedResume =
                candidateResumeRepository.save(candidateResume);

        return candidateResumeMapper.toResponse(savedResume);
    }

    @Transactional(readOnly = true)
    public CandidateResumeResponse getById(UUID userId, UUID resumeId) {
        CandidateResume candidateResume = candidateResumeRepository
                .findByIdAndOwnerId(resumeId, userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Resume not found.")
                );

        return candidateResumeMapper.toResponse(candidateResume);
    }

    @Transactional(readOnly = true)
    public List<CandidateResumeResponse> getAll(UUID userId) {
        return candidateResumeRepository
                .findAllByOwnerIdOrderByUpdatedAtDesc(userId)
                .stream()
                .map(candidateResumeMapper::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public CandidateResume getEntityById(UUID userId, UUID resumeId) {
        return candidateResumeRepository
                .findByIdAndOwnerId(resumeId, userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Resume not found.")
                );
    }

    @Transactional
    public void updateDefaultTemplate(
            UUID userId,
            UUID resumeId,
            String templateId
    ) {
        CandidateResume candidateResume = candidateResumeRepository
                .findByIdAndOwnerId(resumeId, userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Resume not found.")
                );

        if (candidateResume.getStatus() == CandidateResumeStatus.ARCHIVED) {
            throw new ConflictException(
                    "Cannot change the template of an archived resume."
            );
        }

        candidateResume.setDefaultTemplateId(templateId);
    }

    @Transactional
    public CandidateResumeResponse archive(UUID userId, UUID resumeId) {
        CandidateResume candidateResume = candidateResumeRepository
                .findByIdAndOwnerId(resumeId, userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Resume not found.")
                );

        if (candidateResume.getStatus() != CandidateResumeStatus.ACTIVE) {
            throw new ConflictException(
                    "Only active resumes can be archived."
            );
        }

        candidateResume.setStatus(CandidateResumeStatus.ARCHIVED);

        CandidateResume savedResume =
                candidateResumeRepository.save(candidateResume);

        return candidateResumeMapper.toResponse(candidateResume);
    }

    @Transactional
    public CandidateResumeResponse activate(UUID userId, UUID resumeId) {
        CandidateResume candidateResume = candidateResumeRepository
                .findByIdAndOwnerId(resumeId, userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Resume not found.")
                );

        if (candidateResume.getStatus() != CandidateResumeStatus.DRAFT) {
            throw new ConflictException(
                    "Only draft resumes can be activated."
            );
        }

        candidateResume.setStatus(CandidateResumeStatus.ACTIVE);

        CandidateResume savedResume =
                candidateResumeRepository.save(candidateResume);

        return candidateResumeMapper.toResponse(savedResume);
    }

    @Transactional
    public CandidateResumeResponse restore(UUID userId, UUID resumeId) {
        CandidateResume candidateResume = candidateResumeRepository
                .findByIdAndOwnerId(resumeId, userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Resume not found.")
                );

        if (candidateResume.getStatus() != CandidateResumeStatus.ARCHIVED) {
            throw new ConflictException(
                    "Only archived resumes can be restored."
            );
        }

        candidateResume.setStatus(CandidateResumeStatus.ACTIVE);

        CandidateResume savedResume =
                candidateResumeRepository.save(candidateResume);

        return candidateResumeMapper.toResponse(savedResume);
    }

    @Transactional
    public void updateWorkingContent(
            UUID userId,
            UUID resumeId,
            ResumeContent content
    ) {
        CandidateResume candidateResume = candidateResumeRepository
                .findByIdAndOwnerId(resumeId, userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Resume not found.")
                );

        if (candidateResume.getStatus() == CandidateResumeStatus.ARCHIVED) {
            throw new ConflictException(
                    "Cannot update an archived resume."
            );
        }

            String serializedContent = objectMapper.writeValueAsString(content);
            candidateResume.setWorkingContent(serializedContent);

    }


    @Transactional(readOnly = true)
    public ResumeContent getWorkingContent(
            UUID userId,
            UUID resumeId
    ) {
        CandidateResume candidateResume = candidateResumeRepository
                .findByIdAndOwnerId(resumeId, userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Resume not found.")
                );

        if (candidateResume.getWorkingContent() == null) {
            throw new ResourceNotFoundException(
                    "Resume working content not found."
            );
        }

        return objectMapper.readValue(
                candidateResume.getWorkingContent(),
                ResumeContent.class
        );
    }

}

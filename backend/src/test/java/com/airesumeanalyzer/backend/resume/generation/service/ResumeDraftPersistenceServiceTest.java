package com.airesumeanalyzer.backend.resume.generation.service;

import com.airesumeanalyzer.backend.resume.generation.dto.request.CreateCandidateResumeRequest;
import com.airesumeanalyzer.backend.resume.generation.dto.response.CandidateResumeResponse;
import com.airesumeanalyzer.backend.resume.generation.dto.response.ResumeVersionResponse;
import com.airesumeanalyzer.backend.resume.generation.enums.CandidateResumeStatus;
import com.airesumeanalyzer.backend.resume.generation.model.ResumeContent;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InOrder;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import tools.jackson.databind.ObjectMapper;

import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ResumeDraftPersistenceServiceTest {

    @Mock
    private CandidateResumeService candidateResumeService;

    @Mock
    private ResumeVersionService resumeVersionService;

    private ResumeDraftPersistenceService resumeDraftPersistenceService;


    @BeforeEach
    void setUp() {
        resumeDraftPersistenceService = new ResumeDraftPersistenceService(
                candidateResumeService,
                resumeVersionService

        );
    }

    @Test
    void persistDraft_shouldCreateResumeAndInitialVersion() {
        UUID userId = UUID.randomUUID();
        UUID resumeId = UUID.randomUUID();

        var createRequest = new CreateCandidateResumeRequest(
                "Backend Developer",
                "Java Backend Developer",
                "Backend-focused resume"
        );

        var content = ResumeContent.builder()
                .professionalSummary("Java backend developer.")
                .build();

        var candidateResumeResponse = new CandidateResumeResponse(
                resumeId,
                "Backend Developer",
                "Java Backend Developer",
                "Backend-focused resume",
                null, // defaultTemplateId
                CandidateResumeStatus.DRAFT,
                null,
                null,
                null
        );

        UUID versionId = UUID.randomUUID();

        var updatedCandidateResume = new CandidateResumeResponse(
                resumeId,
                "Backend Developer",
                "Java Backend Developer",
                "Backend-focused resume",
                null, // defaultTemplateId
                CandidateResumeStatus.DRAFT,
                versionId,
                null,
                null
        );

        var initialVersion = new ResumeVersionResponse(
                versionId,
                resumeId,
                1,
                "Initial resume draft",
                null
        );

        when(candidateResumeService.create(userId, createRequest))
                .thenReturn(candidateResumeResponse);

        when(resumeVersionService.createVersion(
                userId,
                resumeId,
                content,
                "Initial resume draft"
        )).thenReturn(initialVersion);

        when(candidateResumeService.getById(userId, resumeId))
                .thenReturn(updatedCandidateResume);

        var response = resumeDraftPersistenceService.persistDraft(
                userId,
                createRequest,
                content
        );

        assertNotNull(response);
        assertSame(updatedCandidateResume, response.candidateResume());
        assertSame(initialVersion, response.version());
        assertSame(content, response.content());

        InOrder inOrder = inOrder(
                candidateResumeService,
                resumeVersionService
        );

        inOrder.verify(candidateResumeService)
                .create(userId, createRequest);

        inOrder.verify(candidateResumeService)
                .updateWorkingContent(userId, resumeId, content);

        inOrder.verify(resumeVersionService)
                .createVersion(
                        userId,
                        resumeId,
                        content,
                        "Initial resume draft"
                );

        inOrder.verify(candidateResumeService)
                .getById(userId, resumeId);
    }

    @Test
    void persistDraft_shouldNotCreateVersionWhenResumeCreationFails() {
        UUID userId = UUID.randomUUID();

        var createRequest = new CreateCandidateResumeRequest(
                "Backend Developer",
                "Java Backend Developer",
                null
        );

        var content = ResumeContent.builder()
                .professionalSummary("Java backend developer.")
                .build();

        when(candidateResumeService.create(userId, createRequest))
                .thenThrow(new RuntimeException("Resume creation failed"));

        assertThrows(
                RuntimeException.class,
                () -> resumeDraftPersistenceService.persistDraft(
                        userId,
                        createRequest,
                        content
                )
        );

        verify(candidateResumeService).create(userId, createRequest);

        verifyNoInteractions(resumeVersionService);
    }
    @Test
    void persistDraft_shouldNotRetrieveResumeWhenVersionCreationFails() {
        UUID userId = UUID.randomUUID();
        UUID resumeId = UUID.randomUUID();

        var createRequest = new CreateCandidateResumeRequest(
                "Backend Developer",
                "Java Backend Developer",
                null
        );

        var content = ResumeContent.builder()
                .professionalSummary("Java backend developer.")
                .build();

        var candidateResumeResponse = new CandidateResumeResponse(
                resumeId,
                "Backend Developer",
                "Java Backend Developer",
                null,
                null, // defaultTemplateId
                CandidateResumeStatus.DRAFT,
                null,
                null,
                null
        );

        when(candidateResumeService.create(userId, createRequest))
                .thenReturn(candidateResumeResponse);

        when(resumeVersionService.createVersion(
                userId,
                resumeId,
                content,
                "Initial resume draft"
        )).thenThrow(new RuntimeException("Version creation failed"));

        assertThrows(
                RuntimeException.class,
                () -> resumeDraftPersistenceService.persistDraft(
                        userId,
                        createRequest,
                        content
                )
        );

        verify(candidateResumeService).create(userId, createRequest);

        verify(candidateResumeService).updateWorkingContent(
                userId,
                resumeId,
                content
        );

        verify(resumeVersionService).createVersion(
                userId,
                resumeId,
                content,
                "Initial resume draft"
        );

        verify(candidateResumeService, never()).getById(userId, resumeId);
    }

    @Test
    void persistDraft_shouldRejectNullCreateRequest() {
        UUID userId = UUID.randomUUID();

        var content = ResumeContent.builder()
                .professionalSummary("Java backend developer.")
                .build();

        assertThrows(
                NullPointerException.class,
                () -> resumeDraftPersistenceService.persistDraft(
                        userId,
                        null,
                        content
                )
        );

        verifyNoInteractions(
                candidateResumeService,
                resumeVersionService
        );
    }

    @Test
    void persistDraft_shouldRejectNullContent() {
        UUID userId = UUID.randomUUID();

        var createRequest = new CreateCandidateResumeRequest(
                "Backend Developer",
                "Java Backend Developer",
                null
        );

        assertThrows(
                NullPointerException.class,
                () -> resumeDraftPersistenceService.persistDraft(
                        userId,
                        createRequest,
                        null
                )
        );

        verifyNoInteractions(
                candidateResumeService,
                resumeVersionService
        );
    }
}
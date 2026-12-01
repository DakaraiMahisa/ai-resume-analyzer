package com.airesumeanalyzer.backend.resume.generation.service;

import com.airesumeanalyzer.backend.resume.generation.dto.request.CreateCandidateResumeRequest;
import com.airesumeanalyzer.backend.resume.generation.dto.request.CreateResumeWithGenerationRequest;
import com.airesumeanalyzer.backend.resume.generation.dto.request.GenerateResumeRequest;
import com.airesumeanalyzer.backend.resume.generation.dto.response.ResumeDraftCreationResponse;
import com.airesumeanalyzer.backend.resume.generation.model.ResumeContent;
import com.airesumeanalyzer.backend.resume.generation.model.ResumeGenerationContext;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ResumeCreationServiceTest {

    @Mock
    private CareerProfileResumeService careerProfileResumeService;

    @Mock
    private ResumeGenerationService resumeGenerationService;

    @Mock
    private ResumeDraftPersistenceService resumeDraftPersistenceService;

    @InjectMocks
    private ResumeCreationService resumeCreationService;


    @Test
    void createDraft_shouldGenerateAndPersistDraft() {
        UUID userId = UUID.randomUUID();

        var candidateResumeRequest = new CreateCandidateResumeRequest(
                "Backend Developer",
                "Java Backend Developer",
                "Resume for backend roles"
        );

        var generationRequest = new GenerateResumeRequest(
                "Looking for a Java developer with Spring Boot experience."
        );

        var request = new CreateResumeWithGenerationRequest(
                candidateResumeRequest,
                generationRequest
        );

        var context = ResumeGenerationContext.builder()
                .targetRole("Java Backend Developer")
                .jobDescription(generationRequest.jobDescription())
                .build();

        var generatedContent = ResumeContent.builder()
                .professionalSummary("Java backend developer with Spring Boot experience.")
                .build();

        var expectedResponse = new ResumeDraftCreationResponse(
                null,
                null,
                generatedContent
        );

        when(careerProfileResumeService.buildGenerationContext(
                userId,
                candidateResumeRequest.targetRole(),
                generationRequest.jobDescription()
        )).thenReturn(context);

        when(resumeGenerationService.generate(context))
                .thenReturn(generatedContent);

        when(resumeDraftPersistenceService.persistDraft(
                userId,
                candidateResumeRequest,
                generatedContent
        )).thenReturn(expectedResponse);

        var response = resumeCreationService.createDraft(userId, request);

        assertNotNull(response);
        assertSame(expectedResponse, response);

        verify(careerProfileResumeService).buildGenerationContext(
                userId,
                candidateResumeRequest.targetRole(),
                generationRequest.jobDescription()
        );

        verify(resumeGenerationService).generate(context);

        verify(resumeDraftPersistenceService).persistDraft(
                userId,
                candidateResumeRequest,
                generatedContent
        );

        verifyNoMoreInteractions(
                careerProfileResumeService,
                resumeGenerationService,
                resumeDraftPersistenceService
        );
    }

    @Test
    void createDraft_shouldRejectNullRequest() {
        UUID userId = UUID.randomUUID();

        assertThrows(
                NullPointerException.class,
                () -> resumeCreationService.createDraft(userId, null)
        );

        verifyNoInteractions(
                careerProfileResumeService,
                resumeGenerationService,
                resumeDraftPersistenceService
        );
    }

    @Test
    void createDraft_shouldRejectNullCandidateResumeDetails() {
        UUID userId = UUID.randomUUID();

        var request = new CreateResumeWithGenerationRequest(
                null,
                new GenerateResumeRequest(null)
        );

        assertThrows(
                NullPointerException.class,
                () -> resumeCreationService.createDraft(userId, request)
        );

        verifyNoInteractions(
                careerProfileResumeService,
                resumeGenerationService,
                resumeDraftPersistenceService
        );
    }

    @Test
    void createDraft_shouldRejectNullGenerationDetails() {
        UUID userId = UUID.randomUUID();

        var request = new CreateResumeWithGenerationRequest(
                new CreateCandidateResumeRequest(
                        "Backend Developer",
                        "Java Backend Developer",
                        null
                ),
                null
        );

        assertThrows(
                NullPointerException.class,
                () -> resumeCreationService.createDraft(userId, request)
        );

        verifyNoInteractions(
                careerProfileResumeService,
                resumeGenerationService,
                resumeDraftPersistenceService
        );
    }

    @Test
    void createDraft_shouldNotPersistDraftWhenGenerationFails() {
        UUID userId = UUID.randomUUID();

        var candidateResumeRequest = new CreateCandidateResumeRequest(
                "Backend Developer",
                "Java Backend Developer",
                null
        );

        var generationRequest = new GenerateResumeRequest(null);

        var request = new CreateResumeWithGenerationRequest(
                candidateResumeRequest,
                generationRequest
        );

        var context = ResumeGenerationContext.builder()
                .targetRole("Java Backend Developer")
                .build();

        when(careerProfileResumeService.buildGenerationContext(
                userId,
                candidateResumeRequest.targetRole(),
                null
        )).thenReturn(context);

        when(resumeGenerationService.generate(context))
                .thenThrow(new RuntimeException("AI provider unavailable"));

        assertThrows(
                RuntimeException.class,
                () -> resumeCreationService.createDraft(userId, request)
        );

        verify(careerProfileResumeService).buildGenerationContext(
                userId,
                candidateResumeRequest.targetRole(),
                null
        );

        verify(resumeGenerationService).generate(context);

        verifyNoInteractions(resumeDraftPersistenceService);
    }

    @Test
    void createDraft_shouldPropagatePersistenceFailure() {
        UUID userId = UUID.randomUUID();

        var candidateResumeRequest = new CreateCandidateResumeRequest(
                "Backend Developer",
                "Java Backend Developer",
                null
        );

        var generationRequest = new GenerateResumeRequest(null);

        var request = new CreateResumeWithGenerationRequest(
                candidateResumeRequest,
                generationRequest
        );

        var context = ResumeGenerationContext.builder()
                .targetRole("Java Backend Developer")
                .build();

        var generatedContent = ResumeContent.builder()
                .professionalSummary("Java backend developer.")
                .build();

        when(careerProfileResumeService.buildGenerationContext(
                userId,
                candidateResumeRequest.targetRole(),
                null
        )).thenReturn(context);

        when(resumeGenerationService.generate(context))
                .thenReturn(generatedContent);

        when(resumeDraftPersistenceService.persistDraft(
                userId,
                candidateResumeRequest,
                generatedContent
        )).thenThrow(new RuntimeException("Database unavailable"));

        assertThrows(
                RuntimeException.class,
                () -> resumeCreationService.createDraft(userId, request)
        );

        verify(resumeGenerationService).generate(context);

        verify(resumeDraftPersistenceService).persistDraft(
                userId,
                candidateResumeRequest,
                generatedContent
        );
    }
}
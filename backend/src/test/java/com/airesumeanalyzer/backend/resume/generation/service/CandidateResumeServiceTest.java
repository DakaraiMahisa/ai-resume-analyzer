package com.airesumeanalyzer.backend.resume.generation.service;

import com.airesumeanalyzer.backend.common.exception.base.ResourceNotFoundException;
import com.airesumeanalyzer.backend.resume.generation.dto.request.CreateCandidateResumeRequest;
import com.airesumeanalyzer.backend.resume.generation.dto.response.CandidateResumeResponse;
import com.airesumeanalyzer.backend.resume.generation.entity.CandidateResume;
import com.airesumeanalyzer.backend.resume.generation.enums.CandidateResumeStatus;
import com.airesumeanalyzer.backend.resume.generation.mapper.CandidateResumeMapper;
import com.airesumeanalyzer.backend.resume.generation.model.PersonalInfo;
import com.airesumeanalyzer.backend.resume.generation.model.ResumeContent;
import com.airesumeanalyzer.backend.resume.generation.repository.CandidateResumeRepository;
import com.airesumeanalyzer.backend.user.entity.User;
import com.airesumeanalyzer.backend.user.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import tools.jackson.databind.ObjectMapper;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class CandidateResumeServiceTest {

    @Mock
    private CandidateResumeRepository candidateResumeRepository;

    @Mock
    private UserRepository userRepository;

    @Mock
    private CandidateResumeMapper candidateResumeMapper;

    @Mock
    private ObjectMapper objectMapper;

    @Mock
    private ResumeContentFactory resumeContentFactory;

    @InjectMocks
    private CandidateResumeService candidateResumeService;

    @Test
    void getWorkingContent_shouldReturnDeserializedContent() throws Exception {
        UUID userId = UUID.randomUUID();
        UUID resumeId = UUID.randomUUID();

        String workingContentJson = """
            {"professionalSummary":"Java backend developer."}
            """;

        ResumeContent expectedContent = ResumeContent.builder()
                .professionalSummary("Java backend developer.")
                .build();

        CandidateResume candidateResume = mock(CandidateResume.class);

        when(candidateResumeRepository.findByIdAndOwnerId(resumeId, userId))
                .thenReturn(Optional.of(candidateResume));

        when(candidateResume.getWorkingContent())
                .thenReturn(workingContentJson);

        when(objectMapper.readValue(workingContentJson, ResumeContent.class))
                .thenReturn(expectedContent);

        ResumeContent result = candidateResumeService.getWorkingContent(
                userId,
                resumeId
        );

        assertEquals(expectedContent, result);

        verify(candidateResumeRepository).findByIdAndOwnerId(resumeId, userId);
        verify(objectMapper).readValue(workingContentJson, ResumeContent.class);
    }

    @Test
    void getWorkingContent_shouldThrowWhenResumeDoesNotBelongToUser() {
        UUID userId = UUID.randomUUID();
        UUID resumeId = UUID.randomUUID();

        when(candidateResumeRepository.findByIdAndOwnerId(resumeId, userId))
                .thenReturn(Optional.empty());

        assertThrows(
                ResourceNotFoundException.class,
                () -> candidateResumeService.getWorkingContent(userId, resumeId)
        );

        verify(candidateResumeRepository).findByIdAndOwnerId(resumeId, userId);
        verifyNoInteractions(objectMapper);
    }

    @Test
    void getWorkingContent_shouldThrowWhenWorkingContentIsMissing() {
        UUID userId = UUID.randomUUID();
        UUID resumeId = UUID.randomUUID();

        CandidateResume candidateResume = mock(CandidateResume.class);

        when(candidateResumeRepository.findByIdAndOwnerId(resumeId, userId))
                .thenReturn(Optional.of(candidateResume));

        when(candidateResume.getWorkingContent()).thenReturn(null);

        assertThrows(
                ResourceNotFoundException.class,
                () -> candidateResumeService.getWorkingContent(userId, resumeId)
        );

        verifyNoInteractions(objectMapper);
    }

    @Test
    void create_shouldInitializeEmptyWorkingContent() throws Exception {
        UUID userId = UUID.randomUUID();

        CreateCandidateResumeRequest request =
                new CreateCandidateResumeRequest(
                        "Backend Developer Resume",
                        "Java Backend Developer",
                        "My professional resume"
                );

        User owner = mock(User.class);

        ResumeContent emptyContent = ResumeContent.builder()
                .personalInfo(PersonalInfo.builder().build())
                .skills(List.of())
                .experience(List.of())
                .projects(List.of())
                .education(List.of())
                .certifications(List.of())
                .languages(List.of())
                .achievements(List.of())
                .customSections(List.of())
                .sectionConfiguration(List.of())
                .build();

        String serializedContent = "{\"skills\":[]}";

        CandidateResume savedResume = mock(CandidateResume.class);
        CandidateResumeResponse expectedResponse =
                mock(CandidateResumeResponse.class);

        when(userRepository.findById(userId))
                .thenReturn(Optional.of(owner));

        when(resumeContentFactory.createEmpty())
                .thenReturn(emptyContent);

        when(objectMapper.writeValueAsString(emptyContent))
                .thenReturn(serializedContent);

        when(candidateResumeRepository.save(any(CandidateResume.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        when(candidateResumeMapper.toResponse(any(CandidateResume.class)))
                .thenReturn(expectedResponse);

        CandidateResumeResponse result =
                candidateResumeService.create(userId, request);

        assertEquals(expectedResponse, result);

        ArgumentCaptor<CandidateResume> captor =
                ArgumentCaptor.forClass(CandidateResume.class);

        verify(candidateResumeRepository).save(captor.capture());

        CandidateResume createdResume = captor.getValue();

        assertEquals(serializedContent, createdResume.getWorkingContent());
        assertEquals(CandidateResumeStatus.DRAFT, createdResume.getStatus());
        assertEquals("Backend Developer Resume", createdResume.getName());

        verify(resumeContentFactory).createEmpty();
        verify(objectMapper).writeValueAsString(emptyContent);
    }
}

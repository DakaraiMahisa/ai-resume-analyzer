package com.airesumeanalyzer.backend.resume.generation.service;

import com.airesumeanalyzer.backend.auth.enums.Role;
import com.airesumeanalyzer.backend.config.TestcontainersConfiguration;
import com.airesumeanalyzer.backend.resume.generation.dto.request.CreateCandidateResumeRequest;
import com.airesumeanalyzer.backend.resume.generation.model.ResumeContent;
import com.airesumeanalyzer.backend.resume.generation.repository.CandidateResumeRepository;
import com.airesumeanalyzer.backend.user.entity.User;
import com.airesumeanalyzer.backend.user.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.bean.override.mockito.MockitoBean;

import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;

@SpringBootTest
@Import(TestcontainersConfiguration.class)
class ResumeDraftPersistenceIntegrationTest {

    @Autowired
    private ResumeDraftPersistenceService resumeDraftPersistenceService;

    @Autowired
    private CandidateResumeRepository candidateResumeRepository;

    @Autowired
    private UserRepository userRepository;

    @MockitoBean
    private ResumeVersionService resumeVersionService;

    @Test
    void persistDraft_shouldRollbackResumeCreationWhenVersionCreationFails() {
        User user = userRepository.saveAndFlush(
                User.builder()
                        .firstName("Test")
                        .lastName("User")
                        .email("draft-test-" + UUID.randomUUID() + "@example.com")
                        .passwordHash("not-a-real-password-hash")
                        .role(Role.USER)
                        .enabled(true)
                        .build()
        );

        UUID userId = user.getId();

        var createRequest = new CreateCandidateResumeRequest(
                "Backend Developer",
                "Java Backend Developer",
                null
        );

        var content = ResumeContent.builder()
                .professionalSummary("Java backend developer.")
                .build();

        when(resumeVersionService.createVersion(
                eq(userId),
                any(UUID.class),
                eq(content),
                eq("Initial resume draft")
        )).thenThrow(new RuntimeException("Version creation failed"));

        assertThrows(
                RuntimeException.class,
                () -> resumeDraftPersistenceService.persistDraft(
                        userId,
                        createRequest,
                        content
                )
        );

        var resumes = candidateResumeRepository
                .findAllByOwnerIdOrderByUpdatedAtDesc(userId);

        assertTrue(resumes.isEmpty());
    }
}
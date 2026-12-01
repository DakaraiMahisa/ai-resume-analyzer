package com.airesumeanalyzer.backend.resume.generation.service;

import com.airesumeanalyzer.backend.auth.enums.Role;
import com.airesumeanalyzer.backend.config.TestcontainersConfiguration;
import com.airesumeanalyzer.backend.resume.generation.dto.request.CreateCandidateResumeRequest;
import com.airesumeanalyzer.backend.resume.generation.enums.CandidateResumeStatus;
import com.airesumeanalyzer.backend.resume.generation.model.ResumeContent;
import com.airesumeanalyzer.backend.resume.generation.repository.CandidateResumeRepository;
import com.airesumeanalyzer.backend.resume.generation.repository.ResumeVersionRepository;
import com.airesumeanalyzer.backend.user.entity.User;
import com.airesumeanalyzer.backend.user.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.Import;
import tools.jackson.databind.ObjectMapper;

import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
@Import(TestcontainersConfiguration.class)
class ResumeDraftPersistenceSuccessIntegrationTest {

    @Autowired
    private ResumeDraftPersistenceService resumeDraftPersistenceService;

    @Autowired
    private CandidateResumeRepository candidateResumeRepository;

    @Autowired
    private ResumeVersionRepository resumeVersionRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void persistDraft_shouldCreateResumeAndInitialVersion() {
        User user = userRepository.saveAndFlush(
                User.builder()
                        .firstName("Test")
                        .lastName("User")
                        .email("draft-success-" + UUID.randomUUID() + "@example.com")
                        .passwordHash("not-a-real-password-hash")
                        .role(Role.USER)
                        .enabled(true)
                        .build()
        );

        var createRequest = new CreateCandidateResumeRequest(
                "Backend Developer",
                "Java Backend Developer",
                "Backend-focused resume"
        );

        var content = ResumeContent.builder()
                .professionalSummary("Java backend developer.")
                .build();

        var response = resumeDraftPersistenceService.persistDraft(
                user.getId(),
                createRequest,
                content
        );

        assertNotNull(response);
        assertNotNull(response.candidateResume());
        assertNotNull(response.version());

        assertEquals("Backend Developer", response.candidateResume().name());
        assertEquals(CandidateResumeStatus.DRAFT, response.candidateResume().status());

        assertEquals(1, response.version().versionNumber());
        assertEquals("Initial resume draft", response.version().changeSummary());

        assertEquals(
                response.version().id(),
                response.candidateResume().currentVersionId()
        );

        assertEquals(content, response.content());

        var savedResume = candidateResumeRepository
                .findByIdAndOwnerId(response.candidateResume().id(), user.getId());

        assertTrue(savedResume.isPresent());

        ResumeContent savedWorkingContent = objectMapper.readValue(
                savedResume.get().getWorkingContent(),
                ResumeContent.class
        );

        assertEquals(content, savedWorkingContent);

        var savedVersions = resumeVersionRepository
                .findAllByCandidateResumeIdAndCandidateResumeOwnerIdOrderByVersionNumberDesc(
                        response.candidateResume().id(),
                        user.getId()
                );

        assertEquals(1, savedVersions.size());
        assertEquals(1, savedVersions.getFirst().getVersionNumber());
    }
}
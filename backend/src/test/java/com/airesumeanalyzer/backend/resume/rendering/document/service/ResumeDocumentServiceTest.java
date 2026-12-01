package com.airesumeanalyzer.backend.resume.rendering.document.service;

import com.airesumeanalyzer.backend.common.exception.base.BadRequestException;
import com.airesumeanalyzer.backend.common.exception.base.ResourceNotFoundException;
import com.airesumeanalyzer.backend.common.storage.DocumentStorage;
import com.airesumeanalyzer.backend.processing.enums.StorageNamespace;
import com.airesumeanalyzer.backend.resume.generation.dto.response.ResumeVersionDetailResponse;
import com.airesumeanalyzer.backend.resume.generation.entity.CandidateResume;
import com.airesumeanalyzer.backend.resume.generation.entity.ResumeDocument;
import com.airesumeanalyzer.backend.resume.generation.entity.ResumeVersion;
import com.airesumeanalyzer.backend.resume.generation.enums.ResumeDocumentFormat;
import com.airesumeanalyzer.backend.resume.generation.model.ResumeContent;
import com.airesumeanalyzer.backend.resume.generation.repository.ResumeDocumentRepository;
import com.airesumeanalyzer.backend.resume.generation.repository.ResumeVersionRepository;
import com.airesumeanalyzer.backend.resume.generation.service.CandidateResumeService;
import com.airesumeanalyzer.backend.resume.generation.service.ResumeVersionService;
import com.airesumeanalyzer.backend.resume.rendering.document.dto.request.GenerateResumeDocumentRequest;
import com.airesumeanalyzer.backend.resume.rendering.document.dto.response.ResumeDocumentResponse;
import com.airesumeanalyzer.backend.resume.rendering.document.mapper.ResumeDocumentMapper;
import com.airesumeanalyzer.backend.resume.rendering.mapper.ResumeRenderModelMapper;
import com.airesumeanalyzer.backend.resume.rendering.model.ResumeRenderModel;
import com.airesumeanalyzer.backend.resume.rendering.pdf.ResumePdfRenderer;
import com.airesumeanalyzer.backend.resume.rendering.service.ResumeHtmlTemplateService;
import com.airesumeanalyzer.backend.resume.rendering.service.ResumeTemplateService;
import com.airesumeanalyzer.backend.resume.rendering.template.ResumeTemplate;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;

import java.io.ByteArrayInputStream;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.Set;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ResumeDocumentServiceTest {

    @Mock
    private CandidateResumeService candidateResumeService;

    @Mock
    private ResumeVersionService resumeVersionService;

    @Mock
    private ResumeDocumentRepository resumeDocumentRepository;

    @Mock
    private ResumeVersionRepository resumeVersionRepository;

    @Mock
    private ResumeTemplateService resumeTemplateService;

    @Mock
    private ResumeRenderModelMapper resumeRenderModelMapper;

    @Mock
    private ResumeHtmlTemplateService resumeHtmlTemplateService;

    @Mock
    private ResumePdfRenderer resumePdfRenderer;

    @Mock
    private DocumentStorage documentStorage;

    @Mock
    private ResumeDocumentMapper resumeDocumentMapper;

    @InjectMocks
    private ResumeDocumentService resumeDocumentService;

    @BeforeEach
    void setUp() {
        TransactionSynchronizationManager.initSynchronization();
    }

    @AfterEach
    void tearDown() {
        if (TransactionSynchronizationManager.isSynchronizationActive()) {
            TransactionSynchronizationManager.clearSynchronization();
        }
    }

    @Test
    void shouldGenerateAndStorePdfDocument() {
        UUID userId = UUID.randomUUID();
        UUID resumeId = UUID.randomUUID();
        UUID versionId = UUID.randomUUID();

        var candidateResume = CandidateResume.builder()
                .name("Backend Developer Resume")
                .targetRole("Java Backend Developer")
                .build();

        var resumeVersion = ResumeVersion.builder()
                .candidateResume(candidateResume)
                .versionNumber(1)
                .build();

        var versionDetail = new ResumeVersionDetailResponse(
                versionId,
                resumeId,
                1,
                ResumeContent.builder().build(),
                "Initial version",
                Instant.now()
        );

        var template = ResumeTemplate.builder()
                .templateId("modern")
                .version(1)
                .templateName("resume/modern")
                .supportedFormats(Set.of(ResumeDocumentFormat.PDF))
                .build();

        var renderModel = ResumeRenderModel.builder().build();

        var request = new GenerateResumeDocumentRequest(
                versionId,
                ResumeDocumentFormat.PDF
        );


        byte[] pdfBytes = "%PDF-test-content".getBytes();

        when(resumeVersionRepository.findForDocumentGeneration(
                versionId, resumeId, userId
        )).thenReturn(Optional.of(resumeVersion));

        when(resumeVersionService.getVersion(userId, resumeId, versionId))
                .thenReturn(versionDetail);

        when(candidateResumeService.getEntityById(userId, resumeId))
                .thenReturn(candidateResume);

        when(resumeTemplateService.resolveTemplate(candidateResume))
                .thenReturn(template);

        when(resumeDocumentRepository
                .findByResumeVersionIdAndFormatAndResumeVersionCandidateResumeOwnerId(
                        versionId, ResumeDocumentFormat.PDF, userId
                ))
                .thenReturn(Optional.empty());

        when(resumeRenderModelMapper.toRenderModel(
                any(), any(), any(), any()
        )).thenReturn(renderModel);

        when(resumeHtmlTemplateService.render(template, renderModel))
                .thenReturn("<html>Resume</html>");

        when(resumePdfRenderer.render("<html>Resume</html>", "file:///"))
                .thenReturn(pdfBytes);

        when(documentStorage.store(
                eq(StorageNamespace.GENERATED_RESUMES),
                any(UUID.class),
                anyString(),
                any(),
                eq((long) pdfBytes.length)
        )).thenReturn("generated-resumes/test/resume.pdf");

        when(resumeDocumentRepository.save(any(ResumeDocument.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        var expectedResponse = new ResumeDocumentResponse(
                UUID.randomUUID(),
                versionId,
                1,
                "modern",
                1,
                ResumeDocumentFormat.PDF,
                (long) pdfBytes.length,
                "test-checksum",
                Instant.now()
        );

        when(resumeDocumentMapper.toResponse(any(ResumeDocument.class)))
                .thenReturn(expectedResponse);

        var response = resumeDocumentService.generateDocument(
                userId, resumeId, request
        );

        completeTransaction(
                TransactionSynchronization.STATUS_ROLLED_BACK
        );

        assertNotNull(response);
        assertEquals(versionId, response.resumeVersionId());
        assertEquals("modern", response.templateId());
        assertEquals(ResumeDocumentFormat.PDF, response.format());

        verify(resumeVersionRepository).findForDocumentGeneration(
                versionId, resumeId, userId
        );
        verify(resumePdfRenderer).render("<html>Resume</html>", "file:///");
        verify(documentStorage).store(
                eq(StorageNamespace.GENERATED_RESUMES),
                any(UUID.class),
                anyString(),
                any(),
                eq((long) pdfBytes.length)
        );
        verify(resumeDocumentRepository).save(any(ResumeDocument.class));
        verify(documentStorage).delete(
                "generated-resumes/test/resume.pdf"
        );
    }

    @Test
    void shouldReturnExistingDocumentWhenTemplateIsUnchanged() {
        UUID userId = UUID.randomUUID();
        UUID resumeId = UUID.randomUUID();
        UUID versionId = UUID.randomUUID();

        var candidateResume = CandidateResume.builder()
                .name("Backend Developer Resume")
                .targetRole("Java Backend Developer")
                .build();

        var resumeVersion = ResumeVersion.builder()
                .candidateResume(candidateResume)
                .versionNumber(1)
                .build();

        var template = ResumeTemplate.builder()
                .templateId("modern")
                .version(1)
                .supportedFormats(Set.of(ResumeDocumentFormat.PDF))
                .build();

        var existingDocument = ResumeDocument.builder()
                .resumeVersion(resumeVersion)
                .templateId("modern")
                .templateVersion(1)
                .format(ResumeDocumentFormat.PDF)
                .storagePath("generated-resumes/existing/resume.pdf")
                .fileSize(1024L)
                .checksum("existing-checksum")
                .build();

        var expectedResponse = new ResumeDocumentResponse(
                UUID.randomUUID(),
                versionId,
                1,
                "modern",
                1,
                ResumeDocumentFormat.PDF,
                1024L,
                "existing-checksum",
                Instant.now()
        );

        when(resumeVersionRepository.findForDocumentGeneration(
                versionId, resumeId, userId
        )).thenReturn(Optional.of(resumeVersion));

        when(resumeVersionService.getVersion(userId, resumeId, versionId))
                .thenReturn(new ResumeVersionDetailResponse(
                        versionId, resumeId, 1,
                        ResumeContent.builder().build(),
                        "Initial version",
                        Instant.now()
                ));

        when(candidateResumeService.getEntityById(userId, resumeId))
                .thenReturn(candidateResume);

        when(resumeTemplateService.resolveTemplate(candidateResume))
                .thenReturn(template);

        when(resumeDocumentRepository
                .findByResumeVersionIdAndFormatAndResumeVersionCandidateResumeOwnerId(
                        versionId, ResumeDocumentFormat.PDF, userId
                ))
                .thenReturn(Optional.of(existingDocument));

        when(resumeDocumentMapper.toResponse(existingDocument))
                .thenReturn(expectedResponse);

        var response = resumeDocumentService.generateDocument(
                userId,
                resumeId,
                new GenerateResumeDocumentRequest(
                        versionId,
                        ResumeDocumentFormat.PDF
                )
        );

        assertNotNull(response);
        assertEquals("existing-checksum", response.checksum());
        assertEquals("modern", response.templateId());

        verify(resumeDocumentMapper).toResponse(existingDocument);
        verifyNoInteractions(resumeRenderModelMapper);
        verifyNoInteractions(resumeHtmlTemplateService);
        verifyNoInteractions(resumePdfRenderer);
        verifyNoInteractions(documentStorage);

        verify(resumeDocumentRepository, never()).save(any());
    }

    @Test
    void shouldRegenerateDocumentWhenTemplateChanges() {
        UUID userId = UUID.randomUUID();
        UUID resumeId = UUID.randomUUID();
        UUID versionId = UUID.randomUUID();

        var candidateResume = CandidateResume.builder()
                .name("Backend Developer Resume")
                .targetRole("Java Backend Developer")
                .build();

        var resumeVersion = ResumeVersion.builder()
                .candidateResume(candidateResume)
                .versionNumber(1)
                .build();

        var template = ResumeTemplate.builder()
                .templateId("professional")
                .version(1)
                .supportedFormats(Set.of(ResumeDocumentFormat.PDF))
                .build();

        var existingDocument = ResumeDocument.builder()
                .resumeVersion(resumeVersion)
                .templateId("modern")
                .templateVersion(1)
                .format(ResumeDocumentFormat.PDF)
                .storagePath("generated-resumes/old/resume.pdf")
                .fileSize(512L)
                .checksum("old-checksum")
                .build();

        var versionDetail = new ResumeVersionDetailResponse(
                versionId,
                resumeId,
                1,
                ResumeContent.builder().build(),
                "Initial version",
                Instant.now()
        );

        var renderModel = ResumeRenderModel.builder().build();
        byte[] pdfBytes = "%PDF-new-content".getBytes();

        var expectedResponse = new ResumeDocumentResponse(
                UUID.randomUUID(),
                versionId,
                1,
                "professional",
                1,
                ResumeDocumentFormat.PDF,
                (long) pdfBytes.length,
                "new-checksum",
                Instant.now()
        );

        when(resumeVersionRepository.findForDocumentGeneration(
                versionId, resumeId, userId
        )).thenReturn(Optional.of(resumeVersion));

        when(resumeVersionService.getVersion(userId, resumeId, versionId))
                .thenReturn(versionDetail);

        when(candidateResumeService.getEntityById(userId, resumeId))
                .thenReturn(candidateResume);

        when(resumeTemplateService.resolveTemplate(candidateResume))
                .thenReturn(template);

        when(resumeDocumentRepository
                .findByResumeVersionIdAndFormatAndResumeVersionCandidateResumeOwnerId(
                        versionId, ResumeDocumentFormat.PDF, userId
                ))
                .thenReturn(Optional.of(existingDocument));

        when(resumeRenderModelMapper.toRenderModel(
                any(), any(), any(), any()
        )).thenReturn(renderModel);

        when(resumeHtmlTemplateService.render(template, renderModel))
                .thenReturn("<html>Updated resume</html>");

        when(resumePdfRenderer.render(
                "<html>Updated resume</html>", "file:///"
        )).thenReturn(pdfBytes);

        when(documentStorage.store(
                eq(StorageNamespace.GENERATED_RESUMES),
                any(UUID.class),
                anyString(),
                any(),
                eq((long) pdfBytes.length)
        )).thenReturn("generated-resumes/new/resume.pdf");

        when(resumeDocumentRepository.save(any(ResumeDocument.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        when(resumeDocumentMapper.toResponse(existingDocument))
                .thenReturn(expectedResponse);

        var response = resumeDocumentService.generateDocument(
                userId,
                resumeId,
                new GenerateResumeDocumentRequest(
                        versionId,
                        ResumeDocumentFormat.PDF
                )
        );

        assertNotNull(response);
        assertEquals("professional", response.templateId());
        assertEquals("new-checksum", response.checksum());

        assertEquals("professional", existingDocument.getTemplateId());
        assertEquals("generated-resumes/new/resume.pdf",
                existingDocument.getStoragePath());
        assertEquals((long) pdfBytes.length, existingDocument.getFileSize());

        verify(documentStorage, never()).delete(
                "generated-resumes/old/resume.pdf"
        );

        completeTransaction(
                TransactionSynchronization.STATUS_COMMITTED
        );
        verify(documentStorage,times(1)).delete(
                "generated-resumes/old/resume.pdf"
        );
        verify(resumeDocumentRepository).save(existingDocument);
        verify(documentStorage).store(
                eq(StorageNamespace.GENERATED_RESUMES),
                any(UUID.class),
                anyString(),
                any(),
                eq((long) pdfBytes.length)
        );

        verify(resumeDocumentMapper).toResponse(existingDocument);
    }

    @Test
    void shouldThrowWhenResumeVersionDoesNotExistOrBelongToUser() {
        UUID userId = UUID.randomUUID();
        UUID resumeId = UUID.randomUUID();
        UUID versionId = UUID.randomUUID();

        when(resumeVersionRepository.findForDocumentGeneration(
                versionId, resumeId, userId
        )).thenReturn(Optional.empty());

        assertThrows(
                ResourceNotFoundException.class,
                () -> resumeDocumentService.generateDocument(
                        userId,
                        resumeId,
                        new GenerateResumeDocumentRequest(
                                versionId,
                                ResumeDocumentFormat.PDF
                        )
                )
        );

        verifyNoInteractions(resumeVersionService);
        verifyNoInteractions(candidateResumeService);
        verifyNoInteractions(resumeDocumentRepository);
        verifyNoInteractions(documentStorage);
    }

    @Test
    void shouldRejectUnsupportedDocumentFormat() {
        UUID userId = UUID.randomUUID();
        UUID resumeId = UUID.randomUUID();
        UUID versionId = UUID.randomUUID();

        var candidateResume = CandidateResume.builder()
                .name("Backend Developer Resume")
                .targetRole("Java Backend Developer")
                .build();

        var resumeVersion = ResumeVersion.builder()
                .candidateResume(candidateResume)
                .versionNumber(1)
                .build();

        var template = ResumeTemplate.builder()
                .templateId("modern")
                .version(1)
                .supportedFormats(Set.of(ResumeDocumentFormat.PDF))
                .build();

        when(resumeVersionRepository.findForDocumentGeneration(
                versionId, resumeId, userId
        )).thenReturn(Optional.of(resumeVersion));

        when(resumeVersionService.getVersion(userId, resumeId, versionId))
                .thenReturn(new ResumeVersionDetailResponse(
                        versionId,
                        resumeId,
                        1,
                        ResumeContent.builder().build(),
                        "Initial version",
                        Instant.now()
                ));

        when(candidateResumeService.getEntityById(userId, resumeId))
                .thenReturn(candidateResume);

        when(resumeTemplateService.resolveTemplate(candidateResume))
                .thenReturn(template);

        doThrow(new BadRequestException(
                "The selected template does not support the requested document format."
        )).when(resumeTemplateService).validateFormat(
                "modern",
                ResumeDocumentFormat.DOCX
        );

        assertThrows(
                BadRequestException.class,
                () -> resumeDocumentService.generateDocument(
                        userId,
                        resumeId,
                        new GenerateResumeDocumentRequest(
                                versionId,
                                ResumeDocumentFormat.DOCX
                        )
                )
        );

        verify(resumeTemplateService).validateFormat(
                "modern",
                ResumeDocumentFormat.DOCX
        );

        verifyNoInteractions(resumeRenderModelMapper);
        verifyNoInteractions(resumeHtmlTemplateService);
        verifyNoInteractions(resumePdfRenderer);
        verifyNoInteractions(documentStorage);
    }

    @Test
    void shouldStopWhenSelectedTemplateCannotBeResolved() {
        UUID userId = UUID.randomUUID();
        UUID resumeId = UUID.randomUUID();
        UUID versionId = UUID.randomUUID();

        var candidateResume = CandidateResume.builder()
                .name("Backend Developer Resume")
                .targetRole("Java Backend Developer")
                .build();

        var resumeVersion = ResumeVersion.builder()
                .candidateResume(candidateResume)
                .versionNumber(1)
                .build();

        when(resumeVersionRepository.findForDocumentGeneration(
                versionId, resumeId, userId
        )).thenReturn(Optional.of(resumeVersion));

        when(resumeVersionService.getVersion(userId, resumeId, versionId))
                .thenReturn(new ResumeVersionDetailResponse(
                        versionId,
                        resumeId,
                        1,
                        ResumeContent.builder().build(),
                        "Initial version",
                        Instant.now()
                ));

        when(candidateResumeService.getEntityById(userId, resumeId))
                .thenReturn(candidateResume);

        when(resumeTemplateService.resolveTemplate(candidateResume))
                .thenThrow(new ResourceNotFoundException(
                        "Resume template not found."
                ));

        assertThrows(
                ResourceNotFoundException.class,
                () -> resumeDocumentService.generateDocument(
                        userId,
                        resumeId,
                        new GenerateResumeDocumentRequest(
                                versionId,
                                ResumeDocumentFormat.PDF
                        )
                )
        );

        verify(resumeTemplateService).resolveTemplate(candidateResume);
        verify(resumeTemplateService, never())
                .validateFormat(anyString(), any());

        verifyNoInteractions(resumeRenderModelMapper);
        verifyNoInteractions(resumeHtmlTemplateService);
        verifyNoInteractions(resumePdfRenderer);
        verifyNoInteractions(documentStorage);
    }

    @Test
    void shouldReturnAllDocumentsForResume() {

        UUID userId = UUID.randomUUID();
        UUID resumeId = UUID.randomUUID();

        ResumeDocument document1 = mock(ResumeDocument.class);
        ResumeDocument document2 = mock(ResumeDocument.class);

        ResumeDocumentResponse response1 = mock(ResumeDocumentResponse.class);
        ResumeDocumentResponse response2 = mock(ResumeDocumentResponse.class);

        when(resumeDocumentRepository
                .findAllByResumeVersionCandidateResumeIdAndResumeVersionCandidateResumeOwnerId(
                        resumeId, userId))
                .thenReturn(List.of(document1, document2));

        when(resumeDocumentMapper.toResponse(document1))
                .thenReturn(response1);
        when(resumeDocumentMapper.toResponse(document2))
                .thenReturn(response2);

        List<ResumeDocumentResponse> result =
                resumeDocumentService.getDocuments(userId, resumeId);

        assertEquals(2, result.size());
        assertEquals(List.of(response1, response2), result);

        verify(candidateResumeService).getEntityById(userId, resumeId);

        verify(resumeDocumentRepository)
                .findAllByResumeVersionCandidateResumeIdAndResumeVersionCandidateResumeOwnerId(
                        resumeId, userId);

        verify(resumeDocumentMapper).toResponse(document1);
        verify(resumeDocumentMapper).toResponse(document2);
    }

    @Test
    void shouldReturnDocumentWhenItBelongsToUserAndResume() {

        UUID userId = UUID.randomUUID();
        UUID resumeId = UUID.randomUUID();
        UUID documentId = UUID.randomUUID();

        ResumeDocument document = mock(ResumeDocument.class);
        ResumeDocumentResponse expectedResponse =
                mock(ResumeDocumentResponse.class);

        when(resumeDocumentRepository
                .findByIdAndResumeVersionCandidateResumeIdAndResumeVersionCandidateResumeOwnerId(
                        documentId, resumeId, userId))
                .thenReturn(Optional.of(document));

        when(resumeDocumentMapper.toResponse(document))
                .thenReturn(expectedResponse);

        ResumeDocumentResponse result =
                resumeDocumentService.getDocument(userId, resumeId, documentId);

        assertSame(expectedResponse, result);

        verify(resumeDocumentRepository)
                .findByIdAndResumeVersionCandidateResumeIdAndResumeVersionCandidateResumeOwnerId(
                        documentId, resumeId, userId);

        verify(resumeDocumentMapper).toResponse(document);
    }

    @Test
    void shouldReturnDocumentInputStreamWhenDownloadIsAuthorized() throws Exception {

        UUID userId = UUID.randomUUID();
        UUID resumeId = UUID.randomUUID();
        UUID documentId = UUID.randomUUID();

        String storagePath = "generated-resumes/resume-test.pdf";
        InputStream expectedStream = new ByteArrayInputStream(
                "PDF content".getBytes(StandardCharsets.UTF_8)
        );

        ResumeDocument document = mock(ResumeDocument.class);

        when(resumeDocumentRepository
                .findByIdAndResumeVersionCandidateResumeIdAndResumeVersionCandidateResumeOwnerId(
                        documentId, resumeId, userId))
                .thenReturn(Optional.of(document));

        when(document.getStoragePath()).thenReturn(storagePath);
        when(documentStorage.load(storagePath)).thenReturn(expectedStream);

        InputStream result =
                resumeDocumentService.downloadDocument(userId, resumeId, documentId);

        assertSame(expectedStream, result);

        verify(documentStorage).load(storagePath);
    }

    @Test
    void shouldThrowWhenDownloadingDocumentThatDoesNotBelongToUserOrResume() {

        UUID userId = UUID.randomUUID();
        UUID resumeId = UUID.randomUUID();
        UUID documentId = UUID.randomUUID();

        when(resumeDocumentRepository
                .findByIdAndResumeVersionCandidateResumeIdAndResumeVersionCandidateResumeOwnerId(
                        documentId, resumeId, userId))
                .thenReturn(Optional.empty());


        assertThrows(
                ResourceNotFoundException.class,
                () -> resumeDocumentService.downloadDocument(
                        userId, resumeId, documentId
                )
        );

        verifyNoInteractions(documentStorage);
    }

    private void completeTransaction(int status) {
        TransactionSynchronizationManager.getSynchronizations()
                .forEach(sync -> sync.afterCompletion(status));
    }
}
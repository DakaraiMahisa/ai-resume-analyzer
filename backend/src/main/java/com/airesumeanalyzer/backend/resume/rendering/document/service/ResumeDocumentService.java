package com.airesumeanalyzer.backend.resume.rendering.document.service;

import com.airesumeanalyzer.backend.common.exception.base.ResourceNotFoundException;
import com.airesumeanalyzer.backend.common.storage.DocumentStorage;
import com.airesumeanalyzer.backend.processing.enums.StorageNamespace;
import com.airesumeanalyzer.backend.resume.generation.dto.response.ResumeVersionDetailResponse;
import com.airesumeanalyzer.backend.resume.generation.entity.CandidateResume;
import com.airesumeanalyzer.backend.resume.generation.entity.ResumeDocument;
import com.airesumeanalyzer.backend.resume.generation.entity.ResumeVersion;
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
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;

import java.io.ByteArrayInputStream;
import java.io.InputStream;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.*;


@Slf4j
@Service
@RequiredArgsConstructor
public class ResumeDocumentService {

    private final CandidateResumeService candidateResumeService;
    private final ResumeVersionService resumeVersionService;
    private final ResumeDocumentRepository resumeDocumentRepository;
    private final ResumeVersionRepository resumeVersionRepository;
    private final ResumeTemplateService resumeTemplateService;
    private final ResumeRenderModelMapper resumeRenderModelMapper;
    private final ResumeHtmlTemplateService resumeHtmlTemplateService;
    private final ResumePdfRenderer resumePdfRenderer;
    private final DocumentStorage documentStorage;
    private final ResumeDocumentMapper resumeDocumentMapper;

    @Transactional
    public ResumeDocumentResponse generateDocument(
            UUID userId,
            UUID resumeId,
            GenerateResumeDocumentRequest request
    ) {

        ResumeVersion resumeVersion = resumeVersionRepository
                .findForDocumentGeneration(
                        request.resumeVersionId(),
                        resumeId,
                        userId
                )
                .orElseThrow(() ->
                        new ResourceNotFoundException("Resume version not found.")
                );
        ResumeVersionDetailResponse versionDetail =
                resumeVersionService.getVersion(
                        userId,
                        resumeId,
                        request.resumeVersionId()
                );
        ;

        CandidateResume candidateResume =
                candidateResumeService.getEntityById(
                        userId,
                        resumeId
                );

        ResumeTemplate template =
                resumeTemplateService.resolveTemplate(candidateResume);

        resumeTemplateService.validateFormat(
                template.templateId(),
                request.format()
        );
        Optional<ResumeDocument> existingDocument =
                resumeDocumentRepository
                        .findByResumeVersionIdAndFormatAndResumeVersionCandidateResumeOwnerId(
                                versionDetail.id(),
                                request.format(),
                                userId
                        );

        if (existingDocument.isPresent()) {
            ResumeDocument document = existingDocument.get();

            if (template.templateId().equals(document.getTemplateId())
                    && Objects.equals(template.version(), document.getTemplateVersion())) {
                return resumeDocumentMapper.toResponse(document);
            }
        }

        ResumeRenderModel renderModel =
                resumeRenderModelMapper.toRenderModel(
                        versionDetail.content(),
                        candidateResume.getName(),
                        candidateResume.getTargetRole(),
                        versionDetail.versionNumber()
                );

        String html = resumeHtmlTemplateService.render(
                template,
                renderModel
        );

        byte[] pdfBytes = resumePdfRenderer.render(
                html,
                "file:///"
        );

        String checksum = calculateChecksum(pdfBytes);

        UUID storageKey = UUID.randomUUID();

        String storagePath = documentStorage.store(
                StorageNamespace.GENERATED_RESUMES,
                storageKey,
                "resume-" + versionDetail.versionNumber() + ".pdf",
                new ByteArrayInputStream(pdfBytes),
                pdfBytes.length
        );

        String oldStoragePath = existingDocument
                .map(ResumeDocument::getStoragePath)
                .orElse(null);

        registerStorageCleanup(storagePath, oldStoragePath);

        ResumeDocument document = existingDocument.orElseGet(
                () -> ResumeDocument.builder()
                        .resumeVersion(resumeVersion)
                        .build()
        );

        document.setTemplateId(template.templateId());
        document.setTemplateVersion(template.version());
        document.setFormat(request.format());
        document.setStoragePath(storagePath);
        document.setFileSize((long) pdfBytes.length);
        document.setChecksum(checksum);

        ResumeDocument savedDocument =
                resumeDocumentRepository.save(document);

        return resumeDocumentMapper.toResponse(savedDocument);
    }


    @Transactional(readOnly = true)
    public List<ResumeDocumentResponse> getDocuments(
            UUID userId,
            UUID resumeId
    ) {
        candidateResumeService.getEntityById(userId, resumeId);

        return resumeDocumentRepository
                .findAllByResumeVersionCandidateResumeIdAndResumeVersionCandidateResumeOwnerId(
                        resumeId,
                        userId
                )
                .stream()
                .map(resumeDocumentMapper::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public ResumeDocumentResponse getDocument(
            UUID userId,
            UUID resumeId,
            UUID documentId
    ) {
        ResumeDocument document = resumeDocumentRepository
                .findByIdAndResumeVersionCandidateResumeIdAndResumeVersionCandidateResumeOwnerId(
                        documentId,
                        resumeId,
                        userId
                )
                .orElseThrow(() ->
                        new ResourceNotFoundException("Resume document not found.")
                );

        return resumeDocumentMapper.toResponse(document);
    }

    @Transactional(readOnly = true)
    public InputStream downloadDocument(
            UUID userId,
            UUID resumeId,
            UUID documentId
    ) {
        ResumeDocument document = resumeDocumentRepository
                .findByIdAndResumeVersionCandidateResumeIdAndResumeVersionCandidateResumeOwnerId(
                        documentId,
                        resumeId,
                        userId
                )
                .orElseThrow(() ->
                        new ResourceNotFoundException("Resume document not found.")
                );

        return documentStorage.load(document.getStoragePath());
    }

    @Transactional
    public void deleteDocument(
            UUID userId,
            UUID resumeId,
            UUID documentId
    ) {
        ResumeDocument document = resumeDocumentRepository
                .findByIdAndResumeVersionCandidateResumeIdAndResumeVersionCandidateResumeOwnerId(
                        documentId,
                        resumeId,
                        userId
                )
                .orElseThrow(() ->
                        new ResourceNotFoundException("Resume document not found.")
                );

        String storagePath = document.getStoragePath();

        resumeDocumentRepository.delete(document);

        TransactionSynchronizationManager.registerSynchronization(
                new TransactionSynchronization() {
                    @Override
                    public void afterCompletion(int status) {
                        if (status == STATUS_COMMITTED) {
                            deleteStorageQuietly(storagePath);
                        }
                    }
                }
        );
    }

    private String calculateChecksum(byte[] content) {
        try {
            var digest = MessageDigest.getInstance("SHA-256");
            return HexFormat.of().formatHex(digest.digest(content));
        } catch (NoSuchAlgorithmException exception) {
            throw new IllegalStateException(
                    "SHA-256 algorithm is unavailable.",
                    exception
            );
        }
    }

    private void registerStorageCleanup(
            String newStoragePath,
            String oldStoragePath
    ) {
        TransactionSynchronizationManager.registerSynchronization(
                new TransactionSynchronization() {
                    @Override
                    public void afterCompletion(int status) {
                        if (status == STATUS_COMMITTED) {
                            if (oldStoragePath != null) {
                                deleteStorageQuietly(oldStoragePath);
                            }
                        } else {
                            deleteStorageQuietly(newStoragePath);
                        }
                    }
                }
        );
    }

    private void deleteStorageQuietly(String storagePath) {
        try {
            documentStorage.delete(storagePath);
        } catch (Exception exception) {
            log.error(
                    "Failed to clean up generated resume document at storage path: {}",
                    storagePath,
                    exception
            );
        }
    }
}

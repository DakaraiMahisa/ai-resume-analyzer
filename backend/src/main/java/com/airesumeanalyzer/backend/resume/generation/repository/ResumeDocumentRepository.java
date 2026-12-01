package com.airesumeanalyzer.backend.resume.generation.repository;

import com.airesumeanalyzer.backend.resume.generation.entity.ResumeDocument;
import com.airesumeanalyzer.backend.resume.generation.enums.ResumeDocumentFormat;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface ResumeDocumentRepository
        extends JpaRepository<ResumeDocument, UUID> {

    List<ResumeDocument>
    findAllByResumeVersionCandidateResumeIdAndResumeVersionCandidateResumeOwnerId(
            UUID candidateResumeId,
            UUID ownerId
    );

    Optional<ResumeDocument>
    findByIdAndResumeVersionCandidateResumeOwnerId(
            UUID documentId,
            UUID ownerId
    );

    Optional<ResumeDocument>
    findByResumeVersionIdAndFormatAndResumeVersionCandidateResumeOwnerId(
            UUID resumeVersionId,
            ResumeDocumentFormat format,
            UUID ownerId
    );

    Optional<ResumeDocument>
    findByIdAndResumeVersionCandidateResumeIdAndResumeVersionCandidateResumeOwnerId(
            UUID documentId,
            UUID resumeId,
            UUID ownerId
    );
}
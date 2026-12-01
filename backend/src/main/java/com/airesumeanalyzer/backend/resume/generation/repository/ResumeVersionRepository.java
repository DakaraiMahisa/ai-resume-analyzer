package com.airesumeanalyzer.backend.resume.generation.repository;

import com.airesumeanalyzer.backend.resume.generation.entity.ResumeVersion;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface ResumeVersionRepository
        extends JpaRepository<ResumeVersion, UUID> {

    List<ResumeVersion>
    findAllByCandidateResumeIdAndCandidateResumeOwnerIdOrderByVersionNumberDesc(
            UUID candidateResumeId,
            UUID ownerId
    );

    Optional<ResumeVersion>
    findByIdAndCandidateResumeOwnerId(
            UUID versionId,
            UUID ownerId
    );

    Optional<ResumeVersion>
    findByCandidateResumeIdAndVersionNumberAndCandidateResumeOwnerId(
            UUID candidateResumeId,
            Integer versionNumber,
            UUID ownerId
    );

    Optional<ResumeVersion>
    findTopByCandidateResumeIdAndCandidateResumeOwnerIdOrderByVersionNumberDesc(
            UUID candidateResumeId,
            UUID ownerId
    );

    Optional<ResumeVersion>
    findByIdAndCandidateResumeIdAndCandidateResumeOwnerId(
            UUID versionId,
            UUID candidateResumeId,
            UUID ownerId
    );

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("""
        SELECT rv
        FROM ResumeVersion rv
        WHERE rv.id = :versionId
          AND rv.candidateResume.id = :resumeId
          AND rv.candidateResume.owner.id = :ownerId
        """)
    Optional<ResumeVersion> findForDocumentGeneration(
            @Param("versionId") UUID versionId,
            @Param("resumeId") UUID resumeId,
            @Param("ownerId") UUID ownerId
    );

}
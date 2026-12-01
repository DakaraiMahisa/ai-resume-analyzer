package com.airesumeanalyzer.backend.resume.generation.repository;

import com.airesumeanalyzer.backend.resume.generation.entity.CandidateResume;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface CandidateResumeRepository
        extends JpaRepository<CandidateResume, UUID> {

    List<CandidateResume> findAllByOwnerIdOrderByUpdatedAtDesc(UUID ownerId);

    Optional<CandidateResume> findByIdAndOwnerId(
            UUID resumeId,
            UUID ownerId
    );

    boolean existsByIdAndOwnerId(
            UUID resumeId,
            UUID ownerId
    );

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("""
        SELECT cr
        FROM CandidateResume cr
        WHERE cr.id = :resumeId
          AND cr.owner.id = :ownerId
        """)
    Optional<CandidateResume> findByIdAndOwnerIdForUpdate(
            @Param("resumeId") UUID resumeId,
            @Param("ownerId") UUID ownerId
    );
}
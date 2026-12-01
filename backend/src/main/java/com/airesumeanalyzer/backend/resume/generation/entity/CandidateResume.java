package com.airesumeanalyzer.backend.resume.generation.entity;

import com.airesumeanalyzer.backend.common.entity.BaseEntity;
import com.airesumeanalyzer.backend.resume.generation.enums.CandidateResumeStatus;
import com.airesumeanalyzer.backend.user.entity.User;
import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.SuperBuilder;

@Entity
@Table(
        name = "candidate_resumes",
        indexes = {
                @Index(
                        name = "idx_candidate_resumes_owner",
                        columnList = "owner_id"
                )
        }
)
@Getter
@Setter
@SuperBuilder
@NoArgsConstructor
@AllArgsConstructor
public class CandidateResume extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(
            name = "owner_id",
            nullable = false,
            foreignKey = @ForeignKey(name = "fk_candidate_resumes_owner")
    )
    private User owner;

    @Column(nullable = false, length = 150)
    private String name;

    @Column(name = "target_role", length = 255)
    private String targetRole;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "working_content", columnDefinition = "TEXT")
    private String workingContent;

    @Column(name = "default_template_id", length = 100)
    private String defaultTemplateId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(
            name = "current_version_id",
            foreignKey = @ForeignKey(name = "fk_candidate_resumes_current_version")
    )
    private ResumeVersion currentVersion;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    @Builder.Default
    private CandidateResumeStatus status = CandidateResumeStatus.DRAFT;
}

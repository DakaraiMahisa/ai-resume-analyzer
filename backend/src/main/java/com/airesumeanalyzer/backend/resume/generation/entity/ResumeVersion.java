package com.airesumeanalyzer.backend.resume.generation.entity;


import com.airesumeanalyzer.backend.common.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.experimental.SuperBuilder;

@Entity
@Table(
        name = "resume_versions",
        uniqueConstraints = {
                @UniqueConstraint(
                        name = "uk_resume_versions_resume_number",
                        columnNames = {"candidate_resume_id", "version_number"}
                )
        },
        indexes = {
                @Index(
                        name = "idx_resume_versions_candidate_resume",
                        columnList = "candidate_resume_id"
                )
        }
)
@Getter
@Setter
@SuperBuilder
@NoArgsConstructor
@AllArgsConstructor
public class ResumeVersion extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(
            name = "candidate_resume_id",
            nullable = false,
            foreignKey = @ForeignKey(name = "fk_resume_versions_candidate_resume")
    )
    private CandidateResume candidateResume;

    @Column(name = "version_number", nullable = false)
    private Integer versionNumber;

    @Column(name = "content", nullable = false, columnDefinition = "JSON")
    private String content;

    @Column(name = "change_summary", columnDefinition = "TEXT")
    private String changeSummary;
}

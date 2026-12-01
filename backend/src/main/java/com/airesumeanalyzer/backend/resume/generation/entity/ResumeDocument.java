package com.airesumeanalyzer.backend.resume.generation.entity;

import com.airesumeanalyzer.backend.common.entity.BaseEntity;
import com.airesumeanalyzer.backend.resume.generation.enums.ResumeDocumentFormat;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.experimental.SuperBuilder;


@Entity
@Table(
        name = "resume_documents",
        uniqueConstraints = {
                @UniqueConstraint(
                        name = "uk_resume_documents_version_format",
                        columnNames = {"resume_version_id", "format"}
                )
        },
        indexes = {
                @Index(
                        name = "idx_resume_documents_version",
                        columnList = "resume_version_id"
                )
        }
)
@Getter
@Setter
@SuperBuilder
@NoArgsConstructor
@AllArgsConstructor
public class ResumeDocument extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(
            name = "resume_version_id",
            nullable = false,
            foreignKey = @ForeignKey(name = "fk_resume_documents_version")
    )
    private ResumeVersion resumeVersion;

    @Column(name = "template_id", length = 100)
    private String templateId;

    @Column(name = "template_version")
    private Integer templateVersion;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 10)
    private ResumeDocumentFormat format;

    @Column(name = "storage_path", nullable = false, length = 500)
    private String storagePath;

    @Column(name = "file_size", nullable = false)
    private Long fileSize;

    @Column(name = "checksum", nullable = false, length = 64)
    private String checksum;
}
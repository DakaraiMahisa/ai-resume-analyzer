CREATE TABLE resume_documents (
    id BINARY(16) NOT NULL,
    created_at TIMESTAMP(6) NOT NULL,
    updated_at TIMESTAMP(6) NOT NULL,
    version BIGINT NOT NULL,

    resume_version_id BINARY(16) NOT NULL,

    format VARCHAR(10) NOT NULL,
    storage_path VARCHAR(500) NOT NULL,
    file_size BIGINT NOT NULL,
    checksum VARCHAR(64) NOT NULL,

    PRIMARY KEY (id),

    INDEX idx_resume_documents_version (resume_version_id),

    CONSTRAINT uk_resume_documents_version_format
        UNIQUE (resume_version_id, format),

    CONSTRAINT fk_resume_documents_version
        FOREIGN KEY (resume_version_id)
            REFERENCES resume_versions (id)
            ON DELETE CASCADE
);
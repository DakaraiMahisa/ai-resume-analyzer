CREATE TABLE resume_versions (
    id BINARY(16) NOT NULL,
    created_at TIMESTAMP(6) NOT NULL,
    updated_at TIMESTAMP(6) NOT NULL,
    version BIGINT NOT NULL,

    candidate_resume_id BINARY(16) NOT NULL,

    version_number INTEGER NOT NULL,
    content JSON NOT NULL,
    change_summary TEXT,

    PRIMARY KEY (id),

    INDEX idx_resume_versions_candidate_resume (candidate_resume_id),

    CONSTRAINT uk_resume_versions_resume_number
        UNIQUE (candidate_resume_id, version_number),

    CONSTRAINT fk_resume_versions_candidate_resume
        FOREIGN KEY (candidate_resume_id)
            REFERENCES candidate_resumes (id)
            ON DELETE CASCADE
);

ALTER TABLE candidate_resumes
    ADD CONSTRAINT fk_candidate_resumes_current_version
        FOREIGN KEY (current_version_id)
            REFERENCES resume_versions (id)
            ON DELETE SET NULL;
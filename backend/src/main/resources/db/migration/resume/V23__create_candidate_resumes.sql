CREATE TABLE candidate_resumes (
    id BINARY(16) NOT NULL,
    created_at TIMESTAMP(6) NOT NULL,
    updated_at TIMESTAMP(6) NOT NULL,
    version BIGINT NOT NULL,

    owner_id BINARY(16) NOT NULL,

    name VARCHAR(150) NOT NULL,
    target_role VARCHAR(255),
    description TEXT,

    status VARCHAR(20) NOT NULL,

    current_version_id BINARY(16),

    PRIMARY KEY (id),

    INDEX idx_candidate_resumes_owner (owner_id),

    CONSTRAINT fk_candidate_resumes_owner
        FOREIGN KEY (owner_id) REFERENCES users (id)
            ON DELETE CASCADE
);
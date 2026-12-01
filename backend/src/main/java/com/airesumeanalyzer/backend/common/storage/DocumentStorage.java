package com.airesumeanalyzer.backend.common.storage;

import com.airesumeanalyzer.backend.processing.enums.StorageNamespace;

import java.io.InputStream;
import java.util.UUID;

public interface DocumentStorage {

    String store(
            StorageNamespace namespace,
            UUID storageKey,
            String originalFilename,
            InputStream content,
            long contentLength
    );

    InputStream load(String storagePath);

    void delete(String storagePath);
}

package com.airesumeanalyzer.backend.resume.rendering.document.mapper;

import com.airesumeanalyzer.backend.resume.generation.entity.ResumeDocument;
import com.airesumeanalyzer.backend.resume.rendering.document.dto.response.ResumeDocumentResponse;
import org.springframework.stereotype.Component;

@Component
public class ResumeDocumentMapper {

    public ResumeDocumentResponse toResponse(ResumeDocument document) {
        return new ResumeDocumentResponse(
                document.getId(),
                document.getResumeVersion().getId(),
                document.getResumeVersion().getVersionNumber(),
                document.getTemplateId(),
                document.getTemplateVersion(),
                document.getFormat(),
                document.getFileSize(),
                document.getChecksum(),
                document.getCreatedAt()
        );
    }
}
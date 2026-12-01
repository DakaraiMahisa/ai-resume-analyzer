package com.airesumeanalyzer.backend.resume.generation.mapper;

import com.airesumeanalyzer.backend.resume.generation.dto.response.ResumeVersionDetailResponse;
import com.airesumeanalyzer.backend.resume.generation.dto.response.ResumeVersionResponse;
import com.airesumeanalyzer.backend.resume.generation.entity.ResumeVersion;
import com.airesumeanalyzer.backend.resume.generation.model.ResumeContent;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import tools.jackson.databind.ObjectMapper;

@Component
@RequiredArgsConstructor
public class ResumeVersionMapper {
    private final ObjectMapper objectMapper;
    public ResumeVersionResponse toResponse(ResumeVersion resumeVersion) {
        return new ResumeVersionResponse(
                resumeVersion.getId(),
                resumeVersion.getCandidateResume().getId(),
                resumeVersion.getVersionNumber(),
                resumeVersion.getChangeSummary(),
                resumeVersion.getCreatedAt()
        );
    }

    public ResumeVersionDetailResponse toDetailResponse(
            ResumeVersion resumeVersion
    ) {
        ResumeContent content = objectMapper.readValue(
                resumeVersion.getContent(),
                ResumeContent.class
        );

        return new ResumeVersionDetailResponse(
                resumeVersion.getId(),
                resumeVersion.getCandidateResume().getId(),
                resumeVersion.getVersionNumber(),
                content,
                resumeVersion.getChangeSummary(),
                resumeVersion.getCreatedAt()
        );
    }
}
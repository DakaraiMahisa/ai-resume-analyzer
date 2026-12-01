package com.airesumeanalyzer.backend.resume.generation.mapper;

import com.airesumeanalyzer.backend.resume.generation.dto.response.CandidateResumeResponse;
import com.airesumeanalyzer.backend.resume.generation.entity.CandidateResume;
import org.springframework.stereotype.Component;

@Component
public class CandidateResumeMapper {

    public CandidateResumeResponse toResponse(
            CandidateResume candidateResume
    ) {
        return new CandidateResumeResponse(
                candidateResume.getId(),
                candidateResume.getName(),
                candidateResume.getTargetRole(),
                candidateResume.getDescription(),
                candidateResume.getDefaultTemplateId(),
                candidateResume.getStatus(),
                candidateResume.getCurrentVersion() != null
                        ? candidateResume.getCurrentVersion().getId()
                        : null,
                candidateResume.getCreatedAt(),
                candidateResume.getUpdatedAt()
        );
    }
}
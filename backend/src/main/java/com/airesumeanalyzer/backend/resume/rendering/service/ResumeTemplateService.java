package com.airesumeanalyzer.backend.resume.rendering.service;

import com.airesumeanalyzer.backend.common.exception.base.BadRequestException;
import com.airesumeanalyzer.backend.common.exception.base.ResourceNotFoundException;
import com.airesumeanalyzer.backend.resume.generation.entity.CandidateResume;
import com.airesumeanalyzer.backend.resume.generation.enums.ResumeDocumentFormat;
import com.airesumeanalyzer.backend.resume.generation.service.CandidateResumeService;
import com.airesumeanalyzer.backend.resume.rendering.dto.response.ResumeTemplateResponse;
import com.airesumeanalyzer.backend.resume.rendering.mapper.ResumeTemplateMapper;
import com.airesumeanalyzer.backend.resume.rendering.template.ResumeTemplate;
import com.airesumeanalyzer.backend.resume.rendering.template.ResumeTemplateRegistry;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Objects;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ResumeTemplateService {

    private final ResumeTemplateRegistry resumeTemplateRegistry;
    private final CandidateResumeService candidateResumeService;
    private final ResumeTemplateMapper resumeTemplateMapper;

    @Transactional(readOnly = true)
    public List<ResumeTemplate> getAvailableTemplates() {
        return resumeTemplateRegistry.findAll();
    }

    @Transactional(readOnly = true)
    public ResumeTemplate getTemplate(String templateId) {
        return resumeTemplateRegistry.findById(templateId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Resume template not found.")
                );
    }

    @Transactional(readOnly = true)
    public ResumeTemplate getDefaultTemplate() {
        return resumeTemplateRegistry.getDefaultTemplate();
    }


    @Transactional
    public void selectTemplate(
            UUID userId,
            UUID resumeId,
            String templateId
    ) {
        getTemplate(templateId);

        candidateResumeService.updateDefaultTemplate(
                userId,
                resumeId,
                templateId
        );
    }

    @Transactional(readOnly = true)
    public List<ResumeTemplateResponse> getAvailableTemplateResponses() {
        return resumeTemplateRegistry.findAll()
                .stream()
                .map(resumeTemplateMapper::toResponse)
                .toList();
    }
    public ResumeTemplate resolveTemplate(CandidateResume candidateResume) {
        Objects.requireNonNull(candidateResume, "Candidate resume must not be null.");

        String templateId = candidateResume.getDefaultTemplateId();

        if (templateId == null || templateId.isBlank()) {
            return getDefaultTemplate();
        }

        return getTemplate(templateId);
    }

    public void validateFormat(String templateId, ResumeDocumentFormat format) {
        ResumeTemplate template = getTemplate(templateId);

        if (!template.supportedFormats().contains(format)) {
            throw new BadRequestException(
                    "The selected template does not support the requested document format."
            );
        }
    }

}

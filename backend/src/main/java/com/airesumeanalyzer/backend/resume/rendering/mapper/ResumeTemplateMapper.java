package com.airesumeanalyzer.backend.resume.rendering.mapper;

import com.airesumeanalyzer.backend.resume.rendering.dto.response.ResumeTemplateResponse;
import com.airesumeanalyzer.backend.resume.rendering.template.ResumeTemplate;
import org.springframework.stereotype.Component;

@Component
public class ResumeTemplateMapper {

    public ResumeTemplateResponse toResponse(ResumeTemplate template) {
        return new ResumeTemplateResponse(
                template.templateId(),
                template.displayName(),
                template.version(),
                template.supportedFormats(),
                template.description()
        );
    }
}
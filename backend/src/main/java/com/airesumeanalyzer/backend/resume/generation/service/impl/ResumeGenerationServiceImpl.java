package com.airesumeanalyzer.backend.resume.generation.service.impl;

import com.airesumeanalyzer.backend.ai.provider.AiModelProvider;
import com.airesumeanalyzer.backend.resume.generation.dto.response.ProfessionalSummaryGenerationResponse;
import com.airesumeanalyzer.backend.resume.generation.model.ProfessionalSummaryGenerationInput;
import com.airesumeanalyzer.backend.resume.generation.model.ResumeContent;
import com.airesumeanalyzer.backend.resume.generation.model.ResumeGenerationContext;
import com.airesumeanalyzer.backend.resume.generation.prompt.ProfessionalSummaryPromptBuilder;
import com.airesumeanalyzer.backend.resume.generation.service.ResumeGenerationPiiSanitizer;
import com.airesumeanalyzer.backend.resume.generation.service.ResumeGenerationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Objects;

@Service
@RequiredArgsConstructor
public class ResumeGenerationServiceImpl implements ResumeGenerationService {

    private final AiModelProvider aiModelProvider;

    private final ResumeGenerationPiiSanitizer resumeGenerationPiiSanitizer;
    private final ProfessionalSummaryPromptBuilder professionalSummaryPromptBuilder;

    @Override
    public ResumeContent generate(ResumeGenerationContext context) {

        Objects.requireNonNull(context, "Resume generation context must not be null");

        var originalContent = context.resumeContent();

        var sanitizedInput = resumeGenerationPiiSanitizer.sanitize(context);

        var response = generateProfessionalSummary(sanitizedInput);

        if (response == null
                || response.professionalSummary() == null
                || response.professionalSummary().isBlank()) {
            throw new IllegalStateException(
                    "AI failed to generate a valid professional summary"
            );
        }

        return ResumeContent.builder()
                .personalInfo(originalContent.personalInfo())
                .personalInfoConfiguration(originalContent.personalInfoConfiguration())
                .professionalSummary(response.professionalSummary().trim())
                .careerObjective(originalContent.careerObjective())
                .skills(originalContent.skills())
                .experience(originalContent.experience())
                .projects(originalContent.projects())
                .education(originalContent.education())
                .certifications(originalContent.certifications())
                .languages(originalContent.languages())
                .achievements(originalContent.achievements())
                .customSections(originalContent.customSections())
                .sectionConfiguration(originalContent.sectionConfiguration())
                .build();
    }

    private ProfessionalSummaryGenerationResponse generateProfessionalSummary(
            ProfessionalSummaryGenerationInput input
    ) {
        String prompt = professionalSummaryPromptBuilder.buildPrompt(input);

        return aiModelProvider.generate(
                prompt,
                ProfessionalSummaryGenerationResponse.class
        );
    }

}
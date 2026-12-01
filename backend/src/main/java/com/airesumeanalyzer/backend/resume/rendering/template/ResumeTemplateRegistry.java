package com.airesumeanalyzer.backend.resume.rendering.template;

import com.airesumeanalyzer.backend.resume.generation.enums.ResumeDocumentFormat;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Set;

@Component
public class ResumeTemplateRegistry {

    private static final String DEFAULT_TEMPLATE_ID = "modern";

    public Optional<ResumeTemplate> findById(String templateId) {
        return Optional.ofNullable(TEMPLATES.get(templateId));
    }

    public List<ResumeTemplate> findAll() {
        return List.copyOf(TEMPLATES.values());
    }

    public boolean supportsFormat(String templateId, ResumeDocumentFormat format) {
        return findById(templateId)
                .map(template -> template.supportedFormats().contains(format))
                .orElse(false);
    }

    public ResumeTemplate getDefaultTemplate() {
        return findById(DEFAULT_TEMPLATE_ID)
                .orElseThrow(() ->
                        new IllegalStateException("Default resume template is not registered.")
                );
    }


    private static final Map<String, ResumeTemplate> TEMPLATES = Map.of(
            "modern",
            ResumeTemplate.builder()
                    .templateId("modern")
                    .displayName("Modern")
                    .version(1)
                    .templateName("resume/modern")
                    .supportedFormats(Set.of(
                            ResumeDocumentFormat.PDF
                    ))
                    .description("A clean, modern layout with clear visual hierarchy.")
                    .build(),

            "professional",
            ResumeTemplate.builder()
                    .templateId("professional")
                    .displayName("Professional")
                    .version(1)
                    .templateName("resume/professional")
                    .supportedFormats(Set.of(
                            ResumeDocumentFormat.PDF,
                            ResumeDocumentFormat.DOCX
                    ))
                    .description("A traditional professional layout suited to corporate roles.")
                    .build(),

            "minimal",
            ResumeTemplate.builder()
                    .templateId("minimal")
                    .displayName("Minimal")
                    .version(1)
                    .templateName("resume/minimal")
                    .supportedFormats(Set.of(
                            ResumeDocumentFormat.PDF,
                            ResumeDocumentFormat.DOCX
                    ))
                    .description("A minimal layout focused on readability and essential information.")
                    .build()
    );;
}
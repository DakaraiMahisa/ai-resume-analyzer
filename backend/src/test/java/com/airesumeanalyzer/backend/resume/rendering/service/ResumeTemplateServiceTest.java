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
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;
import java.util.Set;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ResumeTemplateServiceTest {

    @Mock
    private ResumeTemplateRegistry resumeTemplateRegistry;

    @Mock
    private CandidateResumeService candidateResumeService;

    @Mock
    private ResumeTemplateMapper resumeTemplateMapper;

    @InjectMocks
    private ResumeTemplateService resumeTemplateService;

    @Test
    void resolveTemplate_shouldReturnExplicitlySelectedTemplate() {
        CandidateResume candidateResume = mock(CandidateResume.class);

        when(candidateResume.getDefaultTemplateId())
                .thenReturn("modern");

        var modernTemplate = ResumeTemplate.builder()
                .templateId("modern")
                .displayName("Modern")
                .version(1)
                .supportedFormats(Set.of(
                        ResumeDocumentFormat.PDF,
                        ResumeDocumentFormat.DOCX
                ))
                .description("A clean, modern layout.")
                .build();

        when(resumeTemplateRegistry.findById("modern"))
                .thenReturn(Optional.of(modernTemplate));

        ResumeTemplate result =
                resumeTemplateService.resolveTemplate(candidateResume);

        assertSame(modernTemplate, result);

        verify(resumeTemplateRegistry).findById("modern");
        verify(resumeTemplateRegistry, never()).getDefaultTemplate();
    }

    @Test
    void resolveTemplate_shouldReturnDefaultTemplateWhenNoTemplateIsSelected() {
        CandidateResume candidateResume = mock(CandidateResume.class);

        when(candidateResume.getDefaultTemplateId()).thenReturn(null);

        var defaultTemplate = ResumeTemplate.builder()
                .templateId("modern")
                .displayName("Modern")
                .version(1)
                .supportedFormats(Set.of(
                        ResumeDocumentFormat.PDF,
                        ResumeDocumentFormat.DOCX
                ))
                .description("A clean, modern layout.")
                .build();

        when(resumeTemplateRegistry.getDefaultTemplate())
                .thenReturn(defaultTemplate);

        ResumeTemplate result =
                resumeTemplateService.resolveTemplate(candidateResume);

        assertSame(defaultTemplate, result);

        verify(resumeTemplateRegistry).getDefaultTemplate();
        verify(resumeTemplateRegistry, never()).findById(anyString());
    }

    @Test
    void resolveTemplate_shouldReturnDefaultTemplateWhenTemplateIdIsBlank() {
        CandidateResume candidateResume = mock(CandidateResume.class);

        when(candidateResume.getDefaultTemplateId()).thenReturn(" ");

        var defaultTemplate = ResumeTemplate.builder()
                .templateId("modern")
                .displayName("Modern")
                .version(1)
                .supportedFormats(Set.of(
                        ResumeDocumentFormat.PDF,
                        ResumeDocumentFormat.DOCX
                ))
                .description("A clean, modern layout.")
                .build();

        when(resumeTemplateRegistry.getDefaultTemplate())
                .thenReturn(defaultTemplate);

        ResumeTemplate result =
                resumeTemplateService.resolveTemplate(candidateResume);

        assertSame(defaultTemplate, result);

        verify(resumeTemplateRegistry).getDefaultTemplate();
        verify(resumeTemplateRegistry, never()).findById(anyString());
    }

    @Test
    void resolveTemplate_shouldThrowWhenSelectedTemplateDoesNotExist() {
        CandidateResume candidateResume = mock(CandidateResume.class);

        when(candidateResume.getDefaultTemplateId()).thenReturn("unknown");

        when(resumeTemplateRegistry.findById("unknown"))
                .thenReturn(Optional.empty());

        assertThrows(
                ResourceNotFoundException.class,
                () -> resumeTemplateService.resolveTemplate(candidateResume)
        );

        verify(resumeTemplateRegistry).findById("unknown");
        verify(resumeTemplateRegistry, never()).getDefaultTemplate();
    }

    @Test
    void validateFormat_shouldPassWhenTemplateSupportsRequestedFormat() {
        var modernTemplate = ResumeTemplate.builder()
                .templateId("modern")
                .displayName("Modern")
                .version(1)
                .supportedFormats(Set.of(
                        ResumeDocumentFormat.PDF,
                        ResumeDocumentFormat.DOCX
                ))
                .description("A clean, modern layout.")
                .build();

        when(resumeTemplateRegistry.findById("modern"))
                .thenReturn(Optional.of(modernTemplate));

        assertDoesNotThrow(() ->
                resumeTemplateService.validateFormat(
                        "modern",
                        ResumeDocumentFormat.PDF
                )
        );

        verify(resumeTemplateRegistry).findById("modern");
    }

    @Test
    void validateFormat_shouldThrowWhenTemplateDoesNotSupportRequestedFormat() {
        var pdfOnlyTemplate = ResumeTemplate.builder()
                .templateId("modern")
                .displayName("Modern")
                .version(1)
                .supportedFormats(Set.of(ResumeDocumentFormat.PDF))
                .description("A PDF-only template.")
                .build();

        when(resumeTemplateRegistry.findById("modern"))
                .thenReturn(Optional.of(pdfOnlyTemplate));

        assertThrows(
                BadRequestException.class,
                () -> resumeTemplateService.validateFormat(
                        "modern",
                        ResumeDocumentFormat.DOCX
                )
        );

        verify(resumeTemplateRegistry).findById("modern");
    }

    @Test
    void selectTemplate_shouldUpdateResumeDefaultTemplate() {
        when(resumeTemplateRegistry.findById("modern"))
                .thenReturn(Optional.of(
                        ResumeTemplate.builder()
                                .templateId("modern")
                                .displayName("Modern")
                                .version(1)
                                .supportedFormats(Set.of(
                                        ResumeDocumentFormat.PDF,
                                        ResumeDocumentFormat.DOCX
                                ))
                                .description("A clean, modern layout.")
                                .build()
                ));

        UUID userId = UUID.randomUUID();
        UUID resumeId = UUID.randomUUID();

        assertDoesNotThrow(() ->
                resumeTemplateService.selectTemplate(userId, resumeId, "modern")
        );

        verify(candidateResumeService)
                .updateDefaultTemplate(userId, resumeId, "modern");
    }

    @Test
    void selectTemplate_shouldNotUpdateResumeWhenTemplateDoesNotExist() {
        UUID userId = UUID.randomUUID();
        UUID resumeId = UUID.randomUUID();

        when(resumeTemplateRegistry.findById("unknown"))
                .thenReturn(Optional.empty());

        assertThrows(
                ResourceNotFoundException.class,
                () -> resumeTemplateService.selectTemplate(
                        userId,
                        resumeId,
                        "unknown"
                )
        );

        verify(candidateResumeService, never())
                .updateDefaultTemplate(any(), any(), anyString());
    }

    @Test
    void getTemplate_shouldReturnTemplateWhenItExists() {
        var modernTemplate = ResumeTemplate.builder()
                .templateId("modern")
                .displayName("Modern")
                .version(1)
                .supportedFormats(Set.of(
                        ResumeDocumentFormat.PDF,
                        ResumeDocumentFormat.DOCX
                ))
                .description("A clean, modern layout.")
                .build();

        when(resumeTemplateRegistry.findById("modern"))
                .thenReturn(Optional.of(modernTemplate));

        ResumeTemplate result = resumeTemplateService.getTemplate("modern");

        assertSame(modernTemplate, result);
        verify(resumeTemplateRegistry).findById("modern");
    }

    @Test
    void getTemplate_shouldThrowWhenTemplateDoesNotExist() {
        when(resumeTemplateRegistry.findById("unknown"))
                .thenReturn(Optional.empty());

        assertThrows(
                ResourceNotFoundException.class,
                () -> resumeTemplateService.getTemplate("unknown")
        );

        verify(resumeTemplateRegistry).findById("unknown");
    }

    @Test
    void getDefaultTemplate_shouldReturnRegistryDefaultTemplate() {
        var defaultTemplate = ResumeTemplate.builder()
                .templateId("modern")
                .displayName("Modern")
                .version(1)
                .supportedFormats(Set.of(
                        ResumeDocumentFormat.PDF,
                        ResumeDocumentFormat.DOCX
                ))
                .description("A clean, modern layout.")
                .build();

        when(resumeTemplateRegistry.getDefaultTemplate())
                .thenReturn(defaultTemplate);

        ResumeTemplate result = resumeTemplateService.getDefaultTemplate();

        assertSame(defaultTemplate, result);
        verify(resumeTemplateRegistry).getDefaultTemplate();
    }

    @Test
    void getAvailableTemplates_shouldReturnAllRegisteredTemplates() {
        var templates = List.of(
                ResumeTemplate.builder()
                        .templateId("modern")
                        .displayName("Modern")
                        .version(1)
                        .supportedFormats(Set.of(ResumeDocumentFormat.PDF))
                        .description("A clean, modern layout.")
                        .build(),
                ResumeTemplate.builder()
                        .templateId("minimal")
                        .displayName("Minimal")
                        .version(1)
                        .supportedFormats(Set.of(ResumeDocumentFormat.PDF))
                        .description("A minimal layout.")
                        .build()
        );

        when(resumeTemplateRegistry.findAll()).thenReturn(templates);

        List<ResumeTemplate> result = resumeTemplateService.getAvailableTemplates();

        assertEquals(templates, result);
        verify(resumeTemplateRegistry).findAll();
    }

    @Test
    void getAvailableTemplateResponses_shouldMapAllRegisteredTemplates() {
        var modernTemplate = ResumeTemplate.builder()
                .templateId("modern")
                .displayName("Modern")
                .version(1)
                .supportedFormats(Set.of(ResumeDocumentFormat.PDF))
                .description("A clean, modern layout.")
                .build();

        var minimalTemplate = ResumeTemplate.builder()
                .templateId("minimal")
                .displayName("Minimal")
                .version(1)
                .supportedFormats(Set.of(ResumeDocumentFormat.DOCX))
                .description("A minimal layout.")
                .build();

        var modernResponse = new ResumeTemplateResponse(
                "modern", "Modern", 1,
                Set.of(ResumeDocumentFormat.PDF),
                "A clean, modern layout."
        );

        var minimalResponse = new ResumeTemplateResponse(
                "minimal", "Minimal", 1,
                Set.of(ResumeDocumentFormat.DOCX),
                "A minimal layout."
        );

        when(resumeTemplateRegistry.findAll())
                .thenReturn(List.of(modernTemplate, minimalTemplate));

        when(resumeTemplateMapper.toResponse(modernTemplate))
                .thenReturn(modernResponse);

        when(resumeTemplateMapper.toResponse(minimalTemplate))
                .thenReturn(minimalResponse);

        List<ResumeTemplateResponse> result =
                resumeTemplateService.getAvailableTemplateResponses();

        assertEquals(List.of(modernResponse, minimalResponse), result);

        verify(resumeTemplateMapper).toResponse(modernTemplate);
        verify(resumeTemplateMapper).toResponse(minimalTemplate);
    }

    @Test
    void resolveTemplate_shouldThrowWhenCandidateResumeIsNull() {
        assertThrows(
                NullPointerException.class,
                () -> resumeTemplateService.resolveTemplate(null)
        );

        verifyNoInteractions(resumeTemplateRegistry);
    }
}

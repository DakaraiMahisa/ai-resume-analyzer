package com.airesumeanalyzer.backend.resume.rendering.service;

import com.airesumeanalyzer.backend.resume.generation.enums.ResumeSection;
import com.airesumeanalyzer.backend.resume.generation.model.*;
import com.airesumeanalyzer.backend.resume.rendering.model.ResumeRenderModel;
import com.airesumeanalyzer.backend.resume.rendering.pdf.ResumePdfRenderer;
import com.airesumeanalyzer.backend.resume.rendering.pdf.ResumePdfResourceResolver;
import com.airesumeanalyzer.backend.resume.rendering.template.ResumeTemplate;
import com.airesumeanalyzer.backend.resume.rendering.util.ResumeDateFormatter;
import com.airesumeanalyzer.backend.resume.rendering.util.ResumeUrlFormatter;
import com.airesumeanalyzer.backend.resume.rendering.util.ResumeUrlValidator;
import org.apache.pdfbox.Loader;
import org.apache.pdfbox.text.PDFTextStripper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.thymeleaf.spring6.SpringTemplateEngine;
import org.thymeleaf.templatemode.TemplateMode;
import org.thymeleaf.templateresolver.ClassLoaderTemplateResolver;

import java.io.IOException;
import java.math.BigDecimal;
import java.nio.charset.StandardCharsets;
import java.nio.file.Path;
import java.time.LocalDate;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

class ResumeHtmlTemplateServiceTest {

    private ResumeHtmlTemplateService service;

    @BeforeEach
    void setUp() {
        var resolver = new ClassLoaderTemplateResolver();
        resolver.setPrefix("templates/");
        resolver.setSuffix(".html");
        resolver.setTemplateMode(TemplateMode.HTML);
        resolver.setCharacterEncoding("UTF-8");
        resolver.setCacheable(false);

        var templateEngine = new SpringTemplateEngine();
        templateEngine.setTemplateResolver(resolver);

        service = new ResumeHtmlTemplateService(
                templateEngine,
                new ResumeDateFormatter(),
                new ResumeUrlValidator(),
                new ResumeUrlFormatter()
        );
    }

    @Test
    void shouldRenderHtmlUsingSelectedTemplate() {
        var renderModel = ResumeRenderModel.builder()
                .resumeName("Backend Developer Resume")
                .build();

        var template = ResumeTemplate.builder()
                .templateId("minimal")
                .templateName("resume/minimal")
                .build();

        var result = service.render(template, renderModel);

        assertNotNull(result);
        assertTrue(result.contains("Backend Developer Resume"));
    }

    @Test
    void shouldRenderResumeWithMultipleSections() {
        var personalInfo = PersonalInfo.builder()
                .fullName("John Doe")
                .professionalTitle("Backend Developer")
                .email("john@example.com")
                .phone("+123456789")
                .location("London")
                .build();

        var experience = Experience.builder()
                .companyName("Tech Solutions")
                .jobTitle("Java Developer")
                .startDate(LocalDate.of(2023, 1, 1))
                .currentlyWorking(true)
                .description("Developing REST APIs.")
                .achievements(List.of("Improved API performance"))
                .build();

        var project = Project.builder()
                .name("Inventory Management System")
                .role("Backend Developer")
                .description("A stock management application.")
                .technologies(List.of("Java", "Spring Boot"))
                .build();

        var education = Education.builder()
                .institution("ABC University")
                .degree("Bachelor of Engineering")
                .fieldOfStudy("Computer Engineering")
                .build();

        var skills = SkillCategory.builder()
                .categoryName("Technical Skills")
                .skills(List.of(
                        SkillCategory.Skill.builder()
                                .name("Java")
                                .yearsOfExperience(BigDecimal.valueOf(3))
                                .build()
                ))
                .build();

        var certification = Certification.builder()
                .name("Java Certification")
                .issuingOrganization("Oracle")
                .doesNotExpire(true)
                .build();

        var language = Language.builder()
                .language("English")
                .nativeLanguage(true)
                .build();

        var renderModel = ResumeRenderModel.builder()
                .resumeName("John Doe Resume")
                .personalInfo(personalInfo)
                .professionalSummary("Experienced Java backend developer.")
                .experience(List.of(experience))
                .projects(List.of(project))
                .education(List.of(education))
                .skills(List.of(skills))
                .certifications(List.of(certification))
                .languages(List.of(language))
                .mainSections(List.of(
                        ResumeSection.PROFESSIONAL_SUMMARY,
                        ResumeSection.EXPERIENCE,
                        ResumeSection.PROJECTS,
                        ResumeSection.EDUCATION
                ))
                .sidebarSections(List.of(
                        ResumeSection.SKILLS,
                        ResumeSection.CERTIFICATIONS,
                        ResumeSection.LANGUAGES
                ))
                .visibleSections(List.of(
                        ResumeSection.PERSONAL_INFORMATION,
                        ResumeSection.PROFESSIONAL_SUMMARY,
                        ResumeSection.EXPERIENCE,
                        ResumeSection.PROJECTS,
                        ResumeSection.EDUCATION,
                        ResumeSection.SKILLS,
                        ResumeSection.CERTIFICATIONS,
                        ResumeSection.LANGUAGES
                ))
                .build();

        var template = ResumeTemplate.builder()
                .templateId("minimal")
                .templateName("resume/minimal")
                .build();

        var result = service.render(template, renderModel);

        assertNotNull(result);

        assertTrue(result.contains("John Doe"));
        assertTrue(result.contains("john@example.com"));
        assertTrue(result.contains("Experienced Java backend developer."));
        assertTrue(result.contains("Java Developer"));
        assertTrue(result.contains("Tech Solutions"));
        assertTrue(result.contains("Inventory Management System"));
        assertTrue(result.contains("ABC University"));
        assertTrue(result.contains("Java"));
        assertTrue(result.contains("Java Certification"));
        assertTrue(result.contains("English"));
    }

    @Test
    void shouldOmitInvalidUrlsWhenRenderingResume() {
        var personalInfo = PersonalInfo.builder()
                .fullName("John Doe")
                .linkedin("javascript:alert(1)")
                .build();

        var renderModel = ResumeRenderModel.builder()
                .resumeName("Backend Developer Resume")
                .personalInfo(personalInfo)
                .build();

        var template = ResumeTemplate.builder()
                .templateId("minimal")
                .templateName("resume/minimal")
                .build();

        var result = service.render(template, renderModel);

        assertNotNull(result);
        assertFalse(result.contains("javascript:alert(1)"));
    }

    @Test
    void shouldRenderValidUrlsAsLinks() {
        var personalInfo = PersonalInfo.builder()
                .fullName("John Doe")
                .linkedin("https://www.linkedin.com/in/johndoe")
                .build();

        var renderModel = ResumeRenderModel.builder()
                .resumeName("Backend Developer Resume")
                .personalInfo(personalInfo)
                .build();

        var template = ResumeTemplate.builder()
                .templateId("minimal")
                .templateName("resume/minimal")
                .build();

        var result = service.render(template, renderModel);

        assertNotNull(result);
        assertTrue(result.contains(
                "href=\"https://www.linkedin.com/in/johndoe\""
        ));
    }

    @Test
    void shouldRenderProfessionalTemplate() {
        var renderModel = ResumeRenderModel.builder()
                .resumeName("Backend Developer Resume")
                .professionalSummary("Experienced Java backend developer.")
                .visibleSections(List.of(ResumeSection.PROFESSIONAL_SUMMARY))
                .build();

        var template = ResumeTemplate.builder()
                .templateId("professional")
                .templateName("resume/professional")
                .build();

        var result = service.render(template, renderModel);

        assertNotNull(result);
        assertTrue(result.contains("Backend Developer Resume"));
        assertTrue(result.contains("Professional Summary"));
        assertTrue(result.contains("Experienced Java backend developer."));
    }

    @Test
    void shouldRenderMinimalTemplate() {
        var renderModel = ResumeRenderModel.builder()
                .resumeName("Backend Developer Resume")
                .professionalSummary("Experienced Java backend developer.")
                .visibleSections(List.of(ResumeSection.PROFESSIONAL_SUMMARY))
                .build();

        var template = ResumeTemplate.builder()
                .templateId("minimal")
                .templateName("resume/minimal")
                .build();

        var result = service.render(template, renderModel);

        assertNotNull(result);

        assertTrue(
                result.contains("Backend Developer Resume"),
                "Resume name is missing"
        );


        assertTrue(
                result.contains("Experienced Java backend developer."),
                "Professional summary content is missing"
        );
    }


    @ParameterizedTest
    @ValueSource(strings = {
            "modern",
            "professional",
            "minimal"
    })
    void shouldRenderTemplateSuccessfullyAsPdf(String templateId) throws IOException {
        var renderModel = ResumeRenderModel.builder()
                .resumeName("Backend Developer Resume")
                .personalInfo(PersonalInfo.builder()
                        .fullName("Backend Developer Resume")
                        .build())
                .professionalSummary("Experienced Java backend developer.")
                .visibleSections(List.of(ResumeSection.PROFESSIONAL_SUMMARY))
                .mainSections(List.of(ResumeSection.PROFESSIONAL_SUMMARY))
                .build();

        var template = ResumeTemplate.builder()
                .templateId(templateId)
                .templateName("resume/" + templateId)
                .build();

        var html = service.render(template, renderModel);

        var renderer = new ResumePdfRenderer(
                new ResumePdfResourceResolver()
        );

        var baseUri = Path.of("src/main/resources/static/")
                .toAbsolutePath()
                .toUri()
                .toString();

        var pdf = renderer.render(html, baseUri);

        assertNotNull(pdf);
        assertTrue(pdf.length > 0);
        assertTrue(
                new String(pdf, 0, 5, StandardCharsets.US_ASCII).startsWith("%PDF-")
        );

        try (var document = Loader.loadPDF(pdf)) {
            var extractedText = new PDFTextStripper().getText(document);

            assertTrue(extractedText.contains("Backend Developer Resume"));
            assertTrue(extractedText.contains(
                    "Experienced Java backend developer."
            ));
        }
    }

}
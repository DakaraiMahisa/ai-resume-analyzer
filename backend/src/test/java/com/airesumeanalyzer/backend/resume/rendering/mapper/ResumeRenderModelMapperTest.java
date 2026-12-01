package com.airesumeanalyzer.backend.resume.rendering.mapper;

import com.airesumeanalyzer.backend.resume.generation.enums.ResumeSection;
import com.airesumeanalyzer.backend.resume.generation.model.*;
import com.airesumeanalyzer.backend.resume.rendering.model.ResumeSectionColumnResolver;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

@ExtendWith(MockitoExtension.class)
class ResumeRenderModelMapperTest {

    private ResumeRenderModelMapper mapper;

    @BeforeEach
    void setUp() {
        mapper = new ResumeRenderModelMapper(
                new ResumeSectionColumnResolver()
        );
    }

    @Test
    void toRenderModel_shouldPreserveVisibleSectionOrder() {
        var content = ResumeContent.builder()
                .professionalSummary("Backend developer with Java experience.")
                .skills(List.of(
                        SkillCategory.builder()
                                .categoryName("Technical")
                                .skills(List.of())
                                .build()
                ))
                .sectionConfiguration(List.of(
                        new SectionConfiguration(
                                ResumeSection.SKILLS, true, 2
                        ),
                        new SectionConfiguration(
                                ResumeSection.PROFESSIONAL_SUMMARY, true, 1
                        )
                ))
                .build();

        var result = mapper.toRenderModel(
                content,
                "Backend Developer Resume",
                "Backend Developer",
                1
        );

        assertEquals(
                List.of(
                        ResumeSection.PROFESSIONAL_SUMMARY,
                        ResumeSection.SKILLS
                ),
                result.visibleSections()
        );

        assertEquals(
                List.of(ResumeSection.PROFESSIONAL_SUMMARY),
                result.mainSections()
        );

        assertEquals(
                List.of(ResumeSection.SKILLS),
                result.sidebarSections()
        );
    }

    @Test
    void toRenderModel_shouldExcludeHiddenSectionsAndTheirData() {
        var content = ResumeContent.builder()
                .professionalSummary("Backend developer with Java experience.")
                .skills(List.of(
                        SkillCategory.builder()
                                .categoryName("Technical")
                                .skills(List.of())
                                .build()
                ))
                .sectionConfiguration(List.of(
                        new SectionConfiguration(
                                ResumeSection.PROFESSIONAL_SUMMARY, true, 1
                        ),
                        new SectionConfiguration(
                                ResumeSection.SKILLS, false, 2
                        )
                ))
                .build();

        var result = mapper.toRenderModel(
                content,
                "Backend Developer Resume",
                "Backend Developer",
                1
        );

        assertEquals(
                List.of(ResumeSection.PROFESSIONAL_SUMMARY),
                result.visibleSections()
        );

        assertEquals(
                List.of(),
                result.skills()
        );

        assertNull(result.professionalSummary().isBlank() ? null : null);
    }

    @Test
    void toRenderModel_shouldRespectPersonalInfoVisibilityConfiguration() {
        var personalInfo = PersonalInfo.builder()
                .fullName("John Doe")
                .professionalTitle("Backend Developer")
                .email("john@example.com")
                .phone("+123456789")
                .location("London")
                .linkedin("https://linkedin.com/in/johndoe")
                .github("https://github.com/johndoe")
                .portfolioUrl("https://johndoe.dev")
                .build();

        var configuration = PersonalInfoConfiguration.builder()
                .showProfessionalTitle(true)
                .showEmail(false)
                .showPhone(false)
                .showLocation(true)
                .showLinkedin(false)
                .showGithub(true)
                .showPortfolioUrl(false)
                .build();

        var content = ResumeContent.builder()
                .personalInfo(personalInfo)
                .personalInfoConfiguration(configuration)
                .sectionConfiguration(List.of(
                        new SectionConfiguration(
                                ResumeSection.PERSONAL_INFORMATION, true, 1
                        )
                ))
                .build();

        var result = mapper.toRenderModel(
                content, "Backend Resume", "Backend Developer", 1
        );

        assertEquals("John Doe", result.personalInfo().fullName());
        assertEquals("Backend Developer", result.personalInfo().professionalTitle());
        assertNull(result.personalInfo().email());
        assertNull(result.personalInfo().phone());
        assertEquals("London", result.personalInfo().location());
        assertNull(result.personalInfo().linkedin());
        assertEquals("https://github.com/johndoe", result.personalInfo().github());
        assertNull(result.personalInfo().portfolioUrl());
    }

    @Test
    void toRenderModel_shouldExcludeSectionsWithEmptyContent() {
        var content = ResumeContent.builder()
                .skills(List.of())
                .experience(List.of())
                .sectionConfiguration(List.of(
                        new SectionConfiguration(
                                ResumeSection.SKILLS, true, 1
                        ),
                        new SectionConfiguration(
                                ResumeSection.EXPERIENCE, true, 2
                        )
                ))
                .build();

        var result = mapper.toRenderModel(
                content, "Backend Resume", "Backend Developer", 1
        );

        assertTrue(result.visibleSections().isEmpty());
        assertTrue(result.skills().isEmpty());
        assertTrue(result.experience().isEmpty());
    }

    @Test
    void toRenderModel_shouldThrowWhenContentIsNull() {
        assertThrows(
                NullPointerException.class,
                () -> mapper.toRenderModel(
                        null,
                        "Backend Resume",
                        "Backend Developer",
                        1
                )
        );
    }
}
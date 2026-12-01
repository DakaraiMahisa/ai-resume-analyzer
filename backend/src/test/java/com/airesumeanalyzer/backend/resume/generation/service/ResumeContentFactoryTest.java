package com.airesumeanalyzer.backend.resume.generation.service;


import com.airesumeanalyzer.backend.resume.generation.enums.ResumeSection;
import com.airesumeanalyzer.backend.resume.generation.model.PersonalInfoConfiguration;
import com.airesumeanalyzer.backend.resume.generation.model.ResumeContent;
import com.airesumeanalyzer.backend.resume.generation.model.SectionConfiguration;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

@ExtendWith(MockitoExtension.class)
class ResumeContentFactoryTest {

    private ResumeContentFactory factory;

    @BeforeEach
    void setUp() {
        factory = new ResumeContentFactory();
    }

    @Test
    void createEmpty_shouldInitializePersonalInformation() {
        ResumeContent content = factory.createEmpty();

        assertNotNull(content.personalInfo());
        assertNull(content.personalInfo().fullName());
        assertNull(content.personalInfo().email());
        assertNull(content.personalInfo().phone());
        assertNull(content.professionalSummary());
        assertNull(content.careerObjective());
    }

    @Test
    void createEmpty_shouldEnablePersonalInformationVisibility() {
        ResumeContent content = factory.createEmpty();

        PersonalInfoConfiguration configuration =
                content.personalInfoConfiguration();

        assertNotNull(configuration);
        assertTrue(configuration.showProfessionalTitle());
        assertTrue(configuration.showEmail());
        assertTrue(configuration.showPhone());
        assertTrue(configuration.showLocation());
        assertTrue(configuration.showLinkedin());
        assertTrue(configuration.showGithub());
        assertTrue(configuration.showPortfolioUrl());
    }

    @Test
    void createEmpty_shouldInitializeAllContentCollections() {
        ResumeContent content = factory.createEmpty();

        assertNotNull(content.skills());
        assertNotNull(content.experience());
        assertNotNull(content.projects());
        assertNotNull(content.education());
        assertNotNull(content.certifications());
        assertNotNull(content.languages());
        assertNotNull(content.achievements());
        assertNotNull(content.customSections());

        assertTrue(content.skills().isEmpty());
        assertTrue(content.experience().isEmpty());
        assertTrue(content.projects().isEmpty());
        assertTrue(content.education().isEmpty());
        assertTrue(content.certifications().isEmpty());
        assertTrue(content.languages().isEmpty());
        assertTrue(content.achievements().isEmpty());
        assertTrue(content.customSections().isEmpty());
    }

    @Test
    void createEmpty_shouldConfigureAllSectionsInDefaultOrder() {
        ResumeContent content = factory.createEmpty();

        List<SectionConfiguration> sections =
                content.sectionConfiguration();

        assertEquals(ResumeSection.values().length, sections.size());

        for (int index = 0; index < sections.size(); index++) {
            SectionConfiguration section = sections.get(index);

            assertEquals(ResumeSection.values()[index], section.section());
            assertTrue(section.visible());
            assertEquals(index, section.displayOrder());
        }
    }
}


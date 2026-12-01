package com.airesumeanalyzer.backend.resume.generation.service;

import com.airesumeanalyzer.backend.resume.generation.enums.ResumeSection;
import com.airesumeanalyzer.backend.resume.generation.model.PersonalInfo;
import com.airesumeanalyzer.backend.resume.generation.model.PersonalInfoConfiguration;
import com.airesumeanalyzer.backend.resume.generation.model.ResumeContent;
import com.airesumeanalyzer.backend.resume.generation.model.SectionConfiguration;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.stream.IntStream;

@Component
public class ResumeContentFactory {

    public ResumeContent createEmpty() {

        List<SectionConfiguration> sectionConfiguration =
                IntStream.range(0, ResumeSection.values().length)
                        .mapToObj(index -> SectionConfiguration.builder()
                                .section(ResumeSection.values()[index])
                                .visible(true)
                                .displayOrder(index)
                                .build())
                        .toList();

        return ResumeContent.builder()
                .personalInfo(PersonalInfo.builder().build())
                .personalInfoConfiguration(
                        PersonalInfoConfiguration.builder()
                                .showProfessionalTitle(true)
                                .showEmail(true)
                                .showPhone(true)
                                .showLocation(true)
                                .showLinkedin(true)
                                .showGithub(true)
                                .showPortfolioUrl(true)
                                .build()
                )
                .professionalSummary(null)
                .careerObjective(null)
                .skills(List.of())
                .experience(List.of())
                .projects(List.of())
                .education(List.of())
                .certifications(List.of())
                .languages(List.of())
                .achievements(List.of())
                .customSections(List.of())
                .sectionConfiguration(sectionConfiguration)
                .build();
    }
}
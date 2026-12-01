package com.airesumeanalyzer.backend.resume.rendering.mapper;

import com.airesumeanalyzer.backend.resume.generation.enums.ResumeSection;
import com.airesumeanalyzer.backend.resume.generation.model.PersonalInfo;
import com.airesumeanalyzer.backend.resume.generation.model.ResumeContent;
import com.airesumeanalyzer.backend.resume.generation.model.SectionConfiguration;
import com.airesumeanalyzer.backend.resume.rendering.model.ResumeRenderModel;
import com.airesumeanalyzer.backend.resume.rendering.model.ResumeSectionColumn;
import com.airesumeanalyzer.backend.resume.rendering.model.ResumeSectionColumnResolver;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.Comparator;
import java.util.List;
import java.util.Objects;

@Component
@RequiredArgsConstructor
public class ResumeRenderModelMapper {

    private final ResumeSectionColumnResolver columnResolver;

    public ResumeRenderModel toRenderModel(
            ResumeContent content,
            String resumeName,
            String targetRole,
            Integer versionNumber
    ) {
        Objects.requireNonNull(content, "Resume content must not be null.");

        var visibleSections = getVisibleSections(content);

        var mainSections = visibleSections.stream()
                .filter(section ->
                        columnResolver.resolve(section) == ResumeSectionColumn.MAIN)
                .toList();

        var sidebarSections = visibleSections.stream()
                .filter(section ->
                        columnResolver.resolve(section) == ResumeSectionColumn.SIDEBAR)
                .toList();

        return ResumeRenderModel.builder()
                .resumeName(resumeName)
                .targetRole(targetRole)
                .versionNumber(versionNumber)
                .personalInfo(
                        visibleSections.contains(ResumeSection.PERSONAL_INFORMATION)
                                ? filterPersonalInfo(content) : null
                )
                .professionalSummary(
                        visibleSections.contains(ResumeSection.PROFESSIONAL_SUMMARY)
                                ? content.professionalSummary() : null
                )
                .skills(
                        visibleSections.contains(ResumeSection.SKILLS)
                                ? content.skills() : List.of()
                )
                .experience(
                        visibleSections.contains(ResumeSection.EXPERIENCE)
                                ? content.experience() : List.of()
                )
                .projects(
                        visibleSections.contains(ResumeSection.PROJECTS)
                                ? content.projects() : List.of()
                )
                .education(
                        visibleSections.contains(ResumeSection.EDUCATION)
                                ? content.education() : List.of()
                )
                .certifications(
                        visibleSections.contains(ResumeSection.CERTIFICATIONS)
                                ? content.certifications() : List.of()
                )
                .languages(
                        visibleSections.contains(ResumeSection.LANGUAGES)
                                ? content.languages() : List.of()
                )
                .achievements(
                        visibleSections.contains(ResumeSection.ACHIEVEMENTS)
                                ? content.achievements() : List.of()
                )
                .customSections(
                        visibleSections.contains(ResumeSection.CUSTOM_SECTIONS)
                                ? content.customSections() : List.of()
                )
                .visibleSections(visibleSections)
                .mainSections(mainSections)
                .sidebarSections(sidebarSections)
                .build();
    }

    private List<ResumeSection> getVisibleSections(ResumeContent content) {
        if (content.sectionConfiguration() == null) {
            return List.of();
        }

        return content.sectionConfiguration().stream()
                .filter(Objects::nonNull)
                .filter(SectionConfiguration::visible)
                .filter(configuration -> configuration.section() != null)
                .filter(configuration ->
                        hasRenderableContent(content, configuration.section())
                )
                .sorted(Comparator.comparingInt(SectionConfiguration::displayOrder))
                .map(SectionConfiguration::section)
                .distinct()
                .toList();
    }

    private boolean hasRenderableContent(
            ResumeContent content,
            ResumeSection section
    ) {
        return switch (section) {
            case PERSONAL_INFORMATION ->
                    hasPersonalInformation(content);

            case PROFESSIONAL_SUMMARY ->
                    content.professionalSummary() != null
                            && !content.professionalSummary().isBlank();

            case SKILLS ->
                    content.skills() != null && !content.skills().isEmpty();

            case EXPERIENCE ->
                    content.experience() != null && !content.experience().isEmpty();

            case PROJECTS ->
                    content.projects() != null && !content.projects().isEmpty();

            case EDUCATION ->
                    content.education() != null && !content.education().isEmpty();

            case CERTIFICATIONS ->
                    content.certifications() != null && !content.certifications().isEmpty();

            case LANGUAGES ->
                    content.languages() != null && !content.languages().isEmpty();

            case ACHIEVEMENTS ->
                    content.achievements() != null && !content.achievements().isEmpty();

            case CUSTOM_SECTIONS ->
                    content.customSections() != null && !content.customSections().isEmpty();
        };
    }

    private boolean hasPersonalInformation(ResumeContent content) {
        if (content.personalInfo() == null) {
            return false;
        }

        var personalInfo = content.personalInfo();
        var configuration = content.personalInfoConfiguration();

        if (hasText(personalInfo.fullName())) {
            return true;
        }

        if (configuration == null) {
            return false;
        }

        return (configuration.showProfessionalTitle()
                && hasText(personalInfo.professionalTitle()))
                || (configuration.showEmail()
                && hasText(personalInfo.email()))
                || (configuration.showPhone()
                && hasText(personalInfo.phone()))
                || (configuration.showLocation()
                && hasText(personalInfo.location()))
                || (configuration.showLinkedin()
                && hasText(personalInfo.linkedin()))
                || (configuration.showGithub()
                && hasText(personalInfo.github()))
                || (configuration.showPortfolioUrl()
                && hasText(personalInfo.portfolioUrl()));
    }

    private boolean hasText(String value) {
        return value != null && !value.isBlank();
    }

    private PersonalInfo filterPersonalInfo(ResumeContent content) {
        var personalInfo = content.personalInfo();

        if (personalInfo == null) {
            return null;
        }

        var configuration = content.personalInfoConfiguration();

        if (configuration == null) {
            return PersonalInfo.builder()
                    .fullName(personalInfo.fullName())
                    .build();
        }

        return PersonalInfo.builder()
                .fullName(personalInfo.fullName())
                .professionalTitle(
                        configuration.showProfessionalTitle()
                                ? personalInfo.professionalTitle() : null
                )
                .email(
                        configuration.showEmail()
                                ? personalInfo.email() : null
                )
                .phone(
                        configuration.showPhone()
                                ? personalInfo.phone() : null
                )
                .location(
                        configuration.showLocation()
                                ? personalInfo.location() : null
                )
                .linkedin(
                        configuration.showLinkedin()
                                ? personalInfo.linkedin() : null
                )
                .github(
                        configuration.showGithub()
                                ? personalInfo.github() : null
                )
                .portfolioUrl(
                        configuration.showPortfolioUrl()
                                ? personalInfo.portfolioUrl() : null
                )
                .build();
    }
}

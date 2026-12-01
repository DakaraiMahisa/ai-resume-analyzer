package com.airesumeanalyzer.backend.resume.generation.service;

import com.airesumeanalyzer.backend.pii.ResumePiiSanitizer;
import com.airesumeanalyzer.backend.resume.generation.model.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Objects;

@Component
@RequiredArgsConstructor
public class ResumeGenerationPiiSanitizer {

    private final ResumePiiSanitizer resumePiiSanitizer;


    public ProfessionalSummaryGenerationInput sanitize(
            ResumeGenerationContext context
    ) {
        var content = Objects.requireNonNull(
                context.resumeContent(),
                "Resume content must not be null"
        );

        var personalInfo = content.personalInfo();

        String candidateName = personalInfo != null
                ? personalInfo.fullName()
                : null;

        return ProfessionalSummaryGenerationInput.builder()
                .professionalTitle(sanitizeText(
                        personalInfo != null
                                ? personalInfo.professionalTitle() : null,
                        candidateName
                ))
                .careerObjective(sanitizeText(
                        content.careerObjective(), candidateName
                ))
                .existingProfessionalSummary(sanitizeText(
                        content.professionalSummary(), candidateName
                ))
                .skills(sanitizeSkills(content.skills(), candidateName))
                .experience(sanitizeExperiences(content.experience(), candidateName))
                .projects(sanitizeProjects(content.projects(), candidateName))
                .education(sanitizeEducation(content.education(), candidateName))
                .certifications(sanitizeCertifications(
                        content.certifications(), candidateName
                ))
                .achievements(sanitizeAchievements(
                        content.achievements(), candidateName
                ))
                .targetRole(sanitizeText(context.targetRole(), candidateName))
                .jobDescription(sanitizeText(context.jobDescription(), candidateName))
                .careerPreferences(sanitizeCareerPreferences(
                        context.careerPreferences(), candidateName
                ))
                .build();
    }

    private String sanitizeText(String text, String candidateName) {
        if (text == null || text.isBlank()) {
            return text;
        }

        return resumePiiSanitizer
                .sanitize(text, candidateName)
                .sanitizedText();
    }

    private List<String> sanitizeTexts(
            List<String> values,
            String candidateName
    ) {
        if (values == null || values.isEmpty()) {
            return values;
        }

        return values.stream()
                .map(value -> sanitizeText(value, candidateName))
                .toList();
    }

    private CareerPreferenceContext sanitizeCareerPreferences(
            CareerPreferenceContext preferences,
            String candidateName
    ) {
        if (preferences == null) {
            return null;
        }

        return CareerPreferenceContext.builder()
                .preferredJobTitles(sanitizeTexts(
                        preferences.preferredJobTitles(), candidateName
                ))
                .preferredEmploymentTypes(sanitizeTexts(
                        preferences.preferredEmploymentTypes(), candidateName
                ))
                .preferredWorkModes(sanitizeTexts(
                        preferences.preferredWorkModes(), candidateName
                ))
                .preferredLocations(sanitizeTexts(
                        preferences.preferredLocations(), candidateName
                ))
                .preferredIndustries(sanitizeTexts(
                        preferences.preferredIndustries(), candidateName
                ))
                .build();
    }

    private List<SkillCategory> sanitizeSkills(
            List<SkillCategory> categories,
            String candidateName
    ) {
        if (categories == null) {
            return null;
        }

        return categories.stream()
                .map(category -> SkillCategory.builder()
                        .categoryName(sanitizeText(
                                category.categoryName(), candidateName
                        ))
                        .skills(category.skills() == null ? null :
                                category.skills().stream()
                                        .map(skill -> SkillCategory.Skill.builder()
                                                .name(sanitizeText(
                                                        skill.name(), candidateName
                                                ))
                                                .proficiencyLevel(skill.proficiencyLevel())
                                                .yearsOfExperience(skill.yearsOfExperience())
                                                .build())
                                        .toList())
                        .build())
                .toList();
    }

    private List<Experience> sanitizeExperiences(
            List<Experience> experiences,
            String candidateName
    ) {
        if (experiences == null) {
            return null;
        }

        return experiences.stream()
                .map(experience -> Experience.builder()
                        .companyName(sanitizeText(
                                experience.companyName(), candidateName
                        ))
                        .jobTitle(sanitizeText(
                                experience.jobTitle(), candidateName
                        ))
                        .employmentType(experience.employmentType())
                        .location(sanitizeText(
                                experience.location(), candidateName
                        ))
                        .startDate(experience.startDate())
                        .endDate(experience.endDate())
                        .currentlyWorking(experience.currentlyWorking())
                        .description(sanitizeText(
                                experience.description(), candidateName
                        ))
                        .achievements(sanitizeTexts(
                                experience.achievements(), candidateName
                        ))
                        .build())
                .toList();
    }

    private List<Project> sanitizeProjects(
            List<Project> projects,
            String candidateName
    ) {
        if (projects == null) {
            return null;
        }

        return projects.stream()
                .map(project -> Project.builder()
                        .name(sanitizeText(
                                project.name(), candidateName
                        ))
                        .role(sanitizeText(
                                project.role(), candidateName
                        ))
                        .description(sanitizeText(
                                project.description(), candidateName
                        ))
                        .technologies(sanitizeTexts(
                                project.technologies(), candidateName
                        ))
                        .projectUrl(sanitizeText(
                                project.projectUrl(), candidateName
                        ))
                        .startDate(project.startDate())
                        .endDate(project.endDate())
                        .currentlyWorking(project.currentlyWorking())
                        .build())
                .toList();
    }
    private List<Education> sanitizeEducation(
            List<Education> education,
            String candidateName
    ) {
        if (education == null) {
            return null;
        }

        return education.stream()
                .map(item -> Education.builder()
                        .institution(sanitizeText(
                                item.institution(), candidateName
                        ))
                        .degree(sanitizeText(
                                item.degree(), candidateName
                        ))
                        .fieldOfStudy(sanitizeText(
                                item.fieldOfStudy(), candidateName
                        ))
                        .location(sanitizeText(
                                item.location(), candidateName
                        ))
                        .startDate(item.startDate())
                        .endDate(item.endDate())
                        .currentlyStudying(item.currentlyStudying())
                        .grade(sanitizeText(
                                item.grade(), candidateName
                        ))
                        .description(sanitizeText(
                                item.description(), candidateName
                        ))
                        .build())
                .toList();
    }

    private List<Certification> sanitizeCertifications(
            List<Certification> certifications,
            String candidateName
    ) {
        if (certifications == null) {
            return null;
        }

        return certifications.stream()
                .map(certification -> Certification.builder()
                        .name(sanitizeText(
                                certification.name(), candidateName
                        ))
                        .issuingOrganization(sanitizeText(
                                certification.issuingOrganization(), candidateName
                        ))
                        .issueDate(certification.issueDate())
                        .expirationDate(certification.expirationDate())
                        .credentialId(sanitizeText(
                                certification.credentialId(), candidateName
                        ))
                        .credentialUrl(sanitizeText(
                                certification.credentialUrl(), candidateName
                        ))
                        .doesNotExpire(certification.doesNotExpire())
                        .build())
                .toList();
    }

    private List<Achievement> sanitizeAchievements(
            List<Achievement> achievements,
            String candidateName
    ) {
        if (achievements == null) {
            return null;
        }

        return achievements.stream()
                .map(achievement -> Achievement.builder()
                        .title(sanitizeText(
                                achievement.title(), candidateName
                        ))
                        .description(sanitizeText(
                                achievement.description(), candidateName
                        ))
                        .issuingOrganization(sanitizeText(
                                achievement.issuingOrganization(), candidateName
                        ))
                        .achievementType(achievement.achievementType())
                        .date(achievement.date())
                        .credentialUrl(sanitizeText(
                                achievement.credentialUrl(), candidateName
                        ))
                        .build())
                .toList();
    }
}
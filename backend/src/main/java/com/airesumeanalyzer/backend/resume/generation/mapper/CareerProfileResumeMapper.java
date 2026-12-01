package com.airesumeanalyzer.backend.resume.generation.mapper;

import com.airesumeanalyzer.backend.career.achievements.entity.CandidateAchievement;
import com.airesumeanalyzer.backend.career.certifications.entity.CandidateCertification;
import com.airesumeanalyzer.backend.career.education.entity.Education;
import com.airesumeanalyzer.backend.career.experience.entity.ProfessionalExperience;
import com.airesumeanalyzer.backend.career.languages.entity.CandidateLanguage;
import com.airesumeanalyzer.backend.career.profile.entity.CandidateProfile;
import com.airesumeanalyzer.backend.career.projects.entity.CandidateProject;
import com.airesumeanalyzer.backend.career.skills.entity.CandidateSkill;
import com.airesumeanalyzer.backend.resume.generation.model.*;

import org.springframework.stereotype.Component;

import java.util.EnumMap;
import java.util.List;
import java.util.stream.Collectors;

@Component
public class CareerProfileResumeMapper {


    public ResumeContent toResumeContent(
            CandidateProfile candidateProfile,
            List<ProfessionalExperience> experiences,
            List<Education> education,
            List<CandidateSkill> skills,
            List<CandidateProject> projects,
            List<CandidateCertification> certifications,
            List<CandidateLanguage> languages,
            List<CandidateAchievement> achievements
    ) {

        var personalInfo = PersonalInfo.builder()
                .fullName(
                        candidateProfile.getUser().getFirstName() + " "
                                + candidateProfile.getUser().getLastName()
                )
                .professionalTitle(candidateProfile.getProfessionalHeadline())
                .email(candidateProfile.getUser().getEmail())
                .phone(candidateProfile.getPhone())
                .location(candidateProfile.getLocation())
                .linkedin(candidateProfile.getLinkedinUrl())
                .github(candidateProfile.getGithubUrl())
                .portfolioUrl(candidateProfile.getPortfolioUrl())
                .build();


        var personalInfoConfiguration = PersonalInfoConfiguration.builder()
                .showProfessionalTitle(true)
                .showEmail(true)
                .showPhone(true)
                .showLocation(true)
                .showLinkedin(true)
                .showGithub(true)
                .showPortfolioUrl(true)
                .build();

        var professionalSummary = candidateProfile.getProfessionalSummary();

        var resumeExperiences = experiences.stream()
                .map(experience -> com.airesumeanalyzer.backend.resume.generation.model.Experience.builder()
                        .companyName(experience.getCompanyName())
                        .jobTitle(experience.getJobTitle())
                        .employmentType(experience.getEmploymentType())
                        .location(experience.getLocation())
                        .startDate(experience.getStartDate())
                        .endDate(experience.getEndDate())
                        .currentlyWorking(experience.isCurrentlyWorking())
                        .description(experience.getDescription())
                        .achievements(List.of())
                        .build()
                )
                .toList();

        var resumeEducation = education.stream()
                .map(item -> com.airesumeanalyzer.backend.resume.generation.model.Education.builder()
                        .institution(item.getInstitution())
                        .degree(item.getDegree())
                        .fieldOfStudy(item.getFieldOfStudy())
                        .location(item.getLocation())
                        .startDate(item.getStartDate())
                        .endDate(item.getEndDate())
                        .currentlyStudying(item.isCurrentlyStudying())
                        .grade(item.getGrade())
                        .description(item.getDescription())
                        .build()
                )
                .toList();

        var resumeSkills = skills.stream()
                .collect(Collectors.groupingBy(
                        CandidateSkill::getCategory,
                        () -> new EnumMap<>( com.airesumeanalyzer.backend.career.skills.enums.SkillCategory.class),
                        Collectors.toList()
                ))
                .entrySet()
                .stream()
                .map(entry -> com.airesumeanalyzer.backend.resume.generation.model.SkillCategory.builder()
                        .categoryName(entry.getKey().name())
                        .skills(entry.getValue().stream()
                                .map(skill -> com.airesumeanalyzer.backend.resume.generation.model.SkillCategory.Skill.builder()
                                        .name(skill.getSkillName())
                                        .proficiencyLevel(skill.getProficiencyLevel())
                                        .yearsOfExperience(skill.getYearsOfExperience())
                                        .build()
                                )
                                .toList()
                        )
                        .build()
                )
                .toList();

        var resumeProjects = projects.stream()
                .map(project -> Project.builder()
                        .name(project.getProjectName())
                        .role(project.getRole())
                        .description(project.getDescription())
                        .technologies(project.getTechnologies())
                        .projectUrl(project.getProjectUrl())
                        .startDate(project.getStartDate())
                        .endDate(project.getEndDate())
                        .currentlyWorking(project.isCurrentlyWorking())
                        .achievements(List.of())
                        .build()
                )
                .toList();

        var resumeCertifications = certifications.stream()
                .map(certification ->Certification.builder()
                        .name(certification.getCertificationName())
                        .issuingOrganization(certification.getIssuingOrganization())
                        .issueDate(certification.getIssueDate())
                        .expirationDate(certification.getExpirationDate())
                        .credentialId(certification.getCredentialId())
                        .credentialUrl(certification.getCredentialUrl())
                        .doesNotExpire(certification.isDoesNotExpire())
                        .build()
                )
                .toList();

        var resumeLanguages = languages.stream()
                .map(language -> Language.builder()
                        .language(language.getLanguageName())
                        .speakingLevel(language.getSpeakingLevel())
                        .listeningLevel(language.getListeningLevel())
                        .readingLevel(language.getReadingLevel())
                        .writingLevel(language.getWritingLevel())
                        .nativeLanguage(language.isNativeLanguage())
                        .build()
                )
                .toList();

        var resumeAchievements = achievements.stream()
                .map(achievement -> Achievement.builder()
                        .title(achievement.getAchievementName())
                        .description(achievement.getDescription())
                        .issuingOrganization(achievement.getIssuingOrganization())
                        .achievementType(achievement.getAchievementType())
                        .date(achievement.getIssueDate())
                        .credentialUrl(achievement.getAchievementUrl())
                        .build()
                )
                .toList();

        return ResumeContent.builder()
                .personalInfo(personalInfo)
                .personalInfoConfiguration(personalInfoConfiguration)
                .professionalSummary(professionalSummary)
                .careerObjective(candidateProfile.getCareerObjective())
                .skills(resumeSkills)
                .experience(resumeExperiences)
                .projects(resumeProjects)
                .education(resumeEducation)
                .certifications(resumeCertifications)
                .languages(resumeLanguages)
                .achievements(resumeAchievements)
                .customSections(List.of())
                .sectionConfiguration(List.of())
                .build();
    }
}

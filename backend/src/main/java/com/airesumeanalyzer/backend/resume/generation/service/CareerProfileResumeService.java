package com.airesumeanalyzer.backend.resume.generation.service;

import com.airesumeanalyzer.backend.career.achievements.repository.CandidateAchievementRepository;
import com.airesumeanalyzer.backend.career.certifications.repository.CandidateCertificationRepository;
import com.airesumeanalyzer.backend.career.education.repository.EducationRepository;
import com.airesumeanalyzer.backend.career.experience.repository.ProfessionalExperienceRepository;
import com.airesumeanalyzer.backend.career.languages.repository.CandidateLanguageRepository;
import com.airesumeanalyzer.backend.career.preferences.repository.CandidateCareerPreferenceRepository;
import com.airesumeanalyzer.backend.career.profile.repository.CandidateProfileRepository;
import com.airesumeanalyzer.backend.career.projects.repository.CandidateProjectRepository;
import com.airesumeanalyzer.backend.career.skills.repository.CandidateSkillRepository;
import com.airesumeanalyzer.backend.common.exception.base.ResourceNotFoundException;
import com.airesumeanalyzer.backend.resume.generation.mapper.CareerPreferenceContextMapper;
import com.airesumeanalyzer.backend.resume.generation.mapper.CareerProfileResumeMapper;
import com.airesumeanalyzer.backend.resume.generation.model.CareerPreferenceContext;
import com.airesumeanalyzer.backend.resume.generation.model.ResumeContent;
import com.airesumeanalyzer.backend.resume.generation.model.ResumeGenerationContext;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class CareerProfileResumeService {

    private final CandidateProfileRepository candidateProfileRepository;
    private final ProfessionalExperienceRepository professionalExperienceRepository;
    private final EducationRepository educationRepository;
    private final CandidateSkillRepository candidateSkillRepository;
    private final CandidateProjectRepository candidateProjectRepository;
    private final CandidateCertificationRepository candidateCertificationRepository;
    private final CandidateLanguageRepository candidateLanguageRepository;
    private final CandidateAchievementRepository candidateAchievementRepository;
    private final CareerProfileResumeMapper careerProfileResumeMapper;
    private final CandidateCareerPreferenceRepository candidateCareerPreferenceRepository;
    private final CareerPreferenceContextMapper careerPreferenceContextMapper;


    public ResumeGenerationContext buildGenerationContext(
            UUID userId,
            String targetRole,
            String jobDescription
    ) {
        var resumeContent = buildFromCareerProfile(userId);

        var careerPreferences = getCareerPreferenceContext(userId)
                .orElse(null);

        return ResumeGenerationContext.builder()
                .resumeContent(resumeContent)
                .careerPreferences(careerPreferences)
                .targetRole(targetRole)
                .jobDescription(jobDescription)
                .build();
    }

    private ResumeContent buildFromCareerProfile(UUID userId) {

        var candidateProfile = candidateProfileRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Candidate profile not found"
                ));

        var experiences = professionalExperienceRepository
                .findAllByUserIdOrderByStartDateDesc(userId);

        var education = educationRepository
                .findAllByUserIdOrderByStartDateDesc(userId);

        var skills = candidateSkillRepository
                .findAllByUserIdOrderBySkillNameAsc(userId);

        var projects = candidateProjectRepository
                .findAllByUserIdOrderByCreatedAtDesc(userId);

        var certifications = candidateCertificationRepository
                .findAllByUserIdOrderByIssueDateDesc(userId);

        var languages = candidateLanguageRepository
                .findAllByUserIdOrderByLanguageNameAsc(userId);

        var achievements = candidateAchievementRepository
                .findAllByUserIdOrderByIssueDateDesc(userId);
        return careerProfileResumeMapper.toResumeContent(
                candidateProfile,
                experiences,
                education,
                skills,
                projects,
                certifications,
                languages,
                achievements
        );
    }

    private Optional<CareerPreferenceContext> getCareerPreferenceContext(UUID userId) {
        return candidateCareerPreferenceRepository.findByUserId(userId)
                .map(careerPreferenceContextMapper::toContext);
    }


}
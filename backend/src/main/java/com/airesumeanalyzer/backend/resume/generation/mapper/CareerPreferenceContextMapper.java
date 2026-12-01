package com.airesumeanalyzer.backend.resume.generation.mapper;

import com.airesumeanalyzer.backend.career.preferences.entity.CandidateCareerPreference;
import com.airesumeanalyzer.backend.resume.generation.model.CareerPreferenceContext;
import org.springframework.stereotype.Component;

@Component
public class CareerPreferenceContextMapper {

    public CareerPreferenceContext toContext(
            CandidateCareerPreference preference
    ) {
        return CareerPreferenceContext.builder()
                .preferredJobTitles(preference.getPreferredJobTitles())
                .preferredEmploymentTypes(preference.getPreferredEmploymentTypes())
                .preferredWorkModes(preference.getPreferredWorkModes())
                .preferredLocations(preference.getPreferredLocations())
                .preferredIndustries(preference.getPreferredIndustries())
                .build();
    }
}

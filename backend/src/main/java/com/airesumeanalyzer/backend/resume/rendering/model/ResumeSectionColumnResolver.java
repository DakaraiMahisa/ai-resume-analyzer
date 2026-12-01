package com.airesumeanalyzer.backend.resume.rendering.model;

import com.airesumeanalyzer.backend.resume.generation.enums.ResumeSection;
import org.springframework.stereotype.Component;

@Component
public class ResumeSectionColumnResolver {

    public ResumeSectionColumn resolve(ResumeSection section) {
        return switch (section) {
            case PERSONAL_INFORMATION ->
                    ResumeSectionColumn.HEADER;

            case SKILLS, CERTIFICATIONS, LANGUAGES,ACHIEVEMENTS ->
                    ResumeSectionColumn.SIDEBAR;

            case PROFESSIONAL_SUMMARY, EXPERIENCE, PROJECTS,
                 EDUCATION, CUSTOM_SECTIONS ->
                    ResumeSectionColumn.MAIN;
        };
    }
}

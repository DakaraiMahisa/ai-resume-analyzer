package com.airesumeanalyzer.backend.resume.generation.model;

import com.airesumeanalyzer.backend.career.languages.enums.LanguageProficiency;
import lombok.Builder;


@Builder
public record Language(
        String language,
        LanguageProficiency speakingLevel,
        LanguageProficiency listeningLevel,
        LanguageProficiency readingLevel,
        LanguageProficiency writingLevel,
        boolean nativeLanguage
) {}

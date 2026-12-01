package com.airesumeanalyzer.backend.resume.generation.service;

import com.airesumeanalyzer.backend.resume.generation.model.ResumeContent;
import com.airesumeanalyzer.backend.resume.generation.model.ResumeGenerationContext;

public interface ResumeGenerationService {

    ResumeContent generate(ResumeGenerationContext context);

}
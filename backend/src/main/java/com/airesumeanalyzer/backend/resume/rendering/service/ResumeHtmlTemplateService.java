package com.airesumeanalyzer.backend.resume.rendering.service;

import com.airesumeanalyzer.backend.resume.rendering.model.ResumeRenderModel;
import com.airesumeanalyzer.backend.resume.rendering.template.ResumeTemplate;
import com.airesumeanalyzer.backend.resume.rendering.util.ResumeDateFormatter;
import com.airesumeanalyzer.backend.resume.rendering.util.ResumeUrlFormatter;
import com.airesumeanalyzer.backend.resume.rendering.util.ResumeUrlValidator;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.thymeleaf.TemplateEngine;
import org.thymeleaf.context.Context;

@Service
@RequiredArgsConstructor
public class ResumeHtmlTemplateService {

    private final TemplateEngine templateEngine;

    private final ResumeDateFormatter resumeDateFormatter;
    private final ResumeUrlValidator resumeUrlValidator;
    private final ResumeUrlFormatter resumeUrlFormatter;

    public String render(ResumeTemplate template, ResumeRenderModel renderModel) {
        var context = new Context();
        context.setVariable("resume", renderModel);
        context.setVariable("dateFormatter", resumeDateFormatter);
        context.setVariable("urlValidator", resumeUrlValidator);
        context.setVariable("urlFormatter", resumeUrlFormatter);

        return templateEngine.process(template.templateName(), context);
    }
}
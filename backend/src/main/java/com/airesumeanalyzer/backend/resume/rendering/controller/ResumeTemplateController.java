package com.airesumeanalyzer.backend.resume.rendering.controller;

import com.airesumeanalyzer.backend.auth.security.CurrentUserPrincipal;
import com.airesumeanalyzer.backend.common.api.ApiResponse;
import com.airesumeanalyzer.backend.common.api.ApiRoutes;
import com.airesumeanalyzer.backend.resume.rendering.dto.request.UpdateResumeTemplateRequest;
import com.airesumeanalyzer.backend.resume.rendering.dto.response.ResumeTemplateResponse;
import com.airesumeanalyzer.backend.resume.rendering.service.ResumeTemplateService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequiredArgsConstructor
public class ResumeTemplateController {

    private final ResumeTemplateService resumeTemplateService;

    @GetMapping(ApiRoutes.RESUME_TEMPLATES)
    public ResponseEntity<ApiResponse<List<ResumeTemplateResponse>>> getAvailableTemplates() {
        return ResponseEntity.ok(
                ApiResponse.success(
                        resumeTemplateService.getAvailableTemplateResponses(),
                        "Resume templates retrieved successfully."
                )
        );
    }

    @PatchMapping(ApiRoutes.CANDIDATE_RESUMES + "/{resumeId}/template")
    public ResponseEntity<ApiResponse<Void>> selectTemplate(
            @AuthenticationPrincipal CurrentUserPrincipal principal,
            @PathVariable UUID resumeId,
            @Valid @RequestBody UpdateResumeTemplateRequest request
    ) {
        resumeTemplateService.selectTemplate(
                principal.getUserId(),
                resumeId,
                request.templateId()
        );

        return ResponseEntity.ok(
                ApiResponse.success(
                        null,
                        "Resume template updated successfully."
                )
        );
    }
}
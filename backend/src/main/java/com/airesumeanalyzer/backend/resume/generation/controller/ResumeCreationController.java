package com.airesumeanalyzer.backend.resume.generation.controller;

import com.airesumeanalyzer.backend.auth.security.CurrentUserPrincipal;
import com.airesumeanalyzer.backend.common.api.ApiResponse;
import com.airesumeanalyzer.backend.common.api.ApiRoutes;
import com.airesumeanalyzer.backend.resume.generation.dto.request.CreateResumeWithGenerationRequest;
import com.airesumeanalyzer.backend.resume.generation.dto.response.ResumeDraftCreationResponse;
import com.airesumeanalyzer.backend.resume.generation.service.ResumeCreationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping(ApiRoutes.CANDIDATE_RESUMES + "/generation")
@RequiredArgsConstructor
public class ResumeCreationController {

    private final ResumeCreationService resumeCreationService;


    @PostMapping
    public ResponseEntity<ApiResponse<ResumeDraftCreationResponse>> createDraft(
            @AuthenticationPrincipal CurrentUserPrincipal principal,
            @Valid @RequestBody CreateResumeWithGenerationRequest request
    ) {
        var response = resumeCreationService.createDraft(
                principal.getUserId(),
                request
        );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success(
                        response,
                        "Resume draft created successfully\""
                ));
    }

}
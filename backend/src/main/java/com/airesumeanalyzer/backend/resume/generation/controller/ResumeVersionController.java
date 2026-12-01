package com.airesumeanalyzer.backend.resume.generation.controller;


import com.airesumeanalyzer.backend.auth.security.CurrentUserPrincipal;
import com.airesumeanalyzer.backend.common.api.ApiResponse;
import com.airesumeanalyzer.backend.common.api.ApiRoutes;
import com.airesumeanalyzer.backend.resume.generation.dto.request.CreateResumeVersionRequest;
import com.airesumeanalyzer.backend.resume.generation.dto.response.ResumeVersionDetailResponse;
import com.airesumeanalyzer.backend.resume.generation.dto.response.ResumeVersionResponse;
import com.airesumeanalyzer.backend.resume.generation.service.ResumeVersionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping(ApiRoutes.CANDIDATE_RESUMES + "/{resumeId}/versions")
@RequiredArgsConstructor
public class ResumeVersionController {

    private final ResumeVersionService resumeVersionService;



    @PostMapping
    public ResponseEntity<ApiResponse<ResumeVersionResponse>> createVersion(
            @AuthenticationPrincipal CurrentUserPrincipal principal,
            @PathVariable UUID resumeId,
            @Valid @RequestBody CreateResumeVersionRequest request
    ) {
        ResumeVersionResponse response =
                resumeVersionService.createVersion(
                        principal.getUserId(),
                        resumeId,
                        request.content(),
                        request.changeSummary()
                );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success(
                        response,
                        "Resume version created successfully."
                ));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<ResumeVersionResponse>>> getVersions(
            @AuthenticationPrincipal CurrentUserPrincipal principal,
            @PathVariable UUID resumeId
    ) {
        List<ResumeVersionResponse> response =
                resumeVersionService.getVersions(
                        principal.getUserId(),
                        resumeId
                );

        return ResponseEntity.ok(
                ApiResponse.success(
                        response,
                        "Resume versions retrieved successfully."
                )
        );
    }

    @GetMapping("/{versionId}")
    public ResponseEntity<ApiResponse<ResumeVersionDetailResponse>> getVersion(
            @AuthenticationPrincipal CurrentUserPrincipal principal,
            @PathVariable UUID resumeId,
            @PathVariable UUID versionId
    ) {
        ResumeVersionDetailResponse response =
                resumeVersionService.getVersion(
                        principal.getUserId(),
                        resumeId,
                        versionId
                );

        return ResponseEntity.ok(
                ApiResponse.success(
                        response,
                        "Resume version retrieved successfully."
                )
        );
    }
}

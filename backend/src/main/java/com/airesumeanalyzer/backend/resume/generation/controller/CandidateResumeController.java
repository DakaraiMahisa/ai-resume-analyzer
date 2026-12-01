package com.airesumeanalyzer.backend.resume.generation.controller;

import com.airesumeanalyzer.backend.auth.security.CurrentUserPrincipal;
import com.airesumeanalyzer.backend.common.api.ApiResponse;
import com.airesumeanalyzer.backend.common.api.ApiRoutes;
import com.airesumeanalyzer.backend.resume.generation.dto.request.CreateCandidateResumeRequest;
import com.airesumeanalyzer.backend.resume.generation.dto.request.UpdateWorkingContentRequest;
import com.airesumeanalyzer.backend.resume.generation.dto.response.CandidateResumeResponse;
import com.airesumeanalyzer.backend.resume.generation.model.ResumeContent;
import com.airesumeanalyzer.backend.resume.generation.service.CandidateResumeService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping(ApiRoutes.CANDIDATE_RESUMES)
@RequiredArgsConstructor
public class CandidateResumeController {

    private final CandidateResumeService candidateResumeService;

    @PostMapping
    public ResponseEntity<ApiResponse<CandidateResumeResponse>> create(
            @AuthenticationPrincipal CurrentUserPrincipal principal,
            @Valid @RequestBody CreateCandidateResumeRequest request
    ) {
        CandidateResumeResponse response =
                candidateResumeService.create(principal.getUserId(), request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success(
                        response,
                        "Resume created successfully."
                ));
    }


    @GetMapping
    public ResponseEntity<ApiResponse<List<CandidateResumeResponse>>> getAll(
            @AuthenticationPrincipal CurrentUserPrincipal principal
    ) {
        List<CandidateResumeResponse> response =
                candidateResumeService.getAll(principal.getUserId());

        return ResponseEntity.ok(
                ApiResponse.success(
                        response,
                        "Resumes retrieved successfully."
                )
        );
    }

    @GetMapping("/{resumeId}")
    public ResponseEntity<ApiResponse<CandidateResumeResponse>> getById(
            @AuthenticationPrincipal CurrentUserPrincipal principal,
            @PathVariable UUID resumeId
    ) {
        CandidateResumeResponse response =
                candidateResumeService.getById(
                        principal.getUserId(),
                        resumeId
                );

        return ResponseEntity.ok(
                ApiResponse.success(
                        response,
                        "Resume retrieved successfully."
                )
        );
    }

    @PatchMapping("/{resumeId}/archive")
    public ResponseEntity<ApiResponse<CandidateResumeResponse>> archive(
            @AuthenticationPrincipal CurrentUserPrincipal principal,
            @PathVariable UUID resumeId
    ) {
        CandidateResumeResponse response =
                candidateResumeService.archive(
                        principal.getUserId(),
                        resumeId
                );

        return ResponseEntity.ok(
                ApiResponse.success(
                        response,
                        "Resume archived successfully."
                )
        );
    }

    @PatchMapping("/{resumeId}/activate")
    public ResponseEntity<ApiResponse<CandidateResumeResponse>> activate(
            @AuthenticationPrincipal CurrentUserPrincipal principal,
            @PathVariable UUID resumeId
    ) {
        CandidateResumeResponse response =
                candidateResumeService.activate(
                        principal.getUserId(),
                        resumeId
                );

        return ResponseEntity.ok(
                ApiResponse.success(
                        response,
                        "Resume activated successfully."
                )
        );
    }

    @PatchMapping("/{resumeId}/restore")
    public ResponseEntity<ApiResponse<CandidateResumeResponse>> restore(
            @AuthenticationPrincipal CurrentUserPrincipal principal,
            @PathVariable UUID resumeId
    ) {
        CandidateResumeResponse response =
                candidateResumeService.restore(
                        principal.getUserId(),
                        resumeId
                );

        return ResponseEntity.ok(
                ApiResponse.success(
                        response,
                        "Resume restored successfully."
                )
        );
    }

    @PutMapping("/{resumeId}/working-content")
    public ResponseEntity<ApiResponse<Void>> updateWorkingContent(
            @AuthenticationPrincipal CurrentUserPrincipal principal,
            @PathVariable UUID resumeId,
            @Valid @RequestBody UpdateWorkingContentRequest request
    ) {
        candidateResumeService.updateWorkingContent(
                principal.getUserId(),
                resumeId,
                request.content()
        );

        return ResponseEntity.ok(
                ApiResponse.success(
                        null,
                        "Resume working content updated successfully."
                )
        );
    }

    @GetMapping("/{resumeId}/working-content")
    public ResponseEntity<ApiResponse<ResumeContent>> getWorkingContent(
            @AuthenticationPrincipal CurrentUserPrincipal principal,
            @PathVariable UUID resumeId
    ) {
        ResumeContent response = candidateResumeService.getWorkingContent(
                principal.getUserId(),
                resumeId
        );

        return ResponseEntity.ok(
                ApiResponse.success(
                        response,
                        "Resume working content retrieved successfully."
                )
        );
    }

}
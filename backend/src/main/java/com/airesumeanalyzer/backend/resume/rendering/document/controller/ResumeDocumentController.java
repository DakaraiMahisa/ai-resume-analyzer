package com.airesumeanalyzer.backend.resume.rendering.document.controller;

import com.airesumeanalyzer.backend.auth.security.CurrentUserPrincipal;
import com.airesumeanalyzer.backend.common.api.ApiResponse;
import com.airesumeanalyzer.backend.common.api.ApiRoutes;
import com.airesumeanalyzer.backend.resume.rendering.document.dto.request.GenerateResumeDocumentRequest;
import com.airesumeanalyzer.backend.resume.rendering.document.dto.response.ResumeDocumentResponse;
import com.airesumeanalyzer.backend.resume.rendering.document.service.ResumeDocumentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.method.annotation.StreamingResponseBody;

import java.io.InputStream;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping(ApiRoutes.RESUME_DOCUMENTS)
@RequiredArgsConstructor
public class ResumeDocumentController {

    private final ResumeDocumentService resumeDocumentService;

    @PostMapping
    public ResponseEntity<ApiResponse<ResumeDocumentResponse>> generate(
            @AuthenticationPrincipal CurrentUserPrincipal principal,
            @PathVariable UUID resumeId,
            @Valid @RequestBody GenerateResumeDocumentRequest request
    ) {
        ResumeDocumentResponse response =
                resumeDocumentService.generateDocument(
                        principal.getUserId(),
                        resumeId,
                        request
                );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success(
                        response,
                        "Resume document generated successfully."
                ));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<ResumeDocumentResponse>>> getAll(
            @AuthenticationPrincipal CurrentUserPrincipal principal,
            @PathVariable UUID resumeId
    ) {
        List<ResumeDocumentResponse> response =
                resumeDocumentService.getDocuments(
                        principal.getUserId(),
                        resumeId
                );

        return ResponseEntity.ok(
                ApiResponse.success(
                        response,
                        "Resume documents retrieved successfully."
                )
        );
    }

    @GetMapping("/{documentId}")
    public ResponseEntity<ApiResponse<ResumeDocumentResponse>> getById(
            @AuthenticationPrincipal CurrentUserPrincipal principal,
            @PathVariable UUID resumeId,
            @PathVariable UUID documentId
    ) {
        ResumeDocumentResponse response =
                resumeDocumentService.getDocument(
                        principal.getUserId(),
                        resumeId,
                        documentId
                );

        return ResponseEntity.ok(
                ApiResponse.success(
                        response,
                        "Resume document retrieved successfully."
                )
        );
    }

    @GetMapping("/{documentId}/download")
    public ResponseEntity<StreamingResponseBody> download(
            @AuthenticationPrincipal CurrentUserPrincipal principal,
            @PathVariable UUID resumeId,
            @PathVariable UUID documentId
    ) {
        InputStream inputStream = resumeDocumentService.downloadDocument(
                principal.getUserId(),
                resumeId,
                documentId
        );

        StreamingResponseBody responseBody = outputStream -> {
            try (inputStream) {
                inputStream.transferTo(outputStream);
            }
        };

        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_PDF)
                .header(
                        HttpHeaders.CONTENT_DISPOSITION,
                        ContentDisposition.attachment()
                                .filename("resume-" + documentId + ".pdf")
                                .build()
                                .toString()
                )
                .header(HttpHeaders.CACHE_CONTROL, "no-store")
                .header("X-Content-Type-Options", "nosniff")
                .body(responseBody);
    }

    @DeleteMapping("/{documentId}")
    public ResponseEntity<ApiResponse<Void>> delete(
            @AuthenticationPrincipal CurrentUserPrincipal principal,
            @PathVariable UUID resumeId,
            @PathVariable UUID documentId
    ) {
        resumeDocumentService.deleteDocument(
                principal.getUserId(),
                resumeId,
                documentId
        );

        return ResponseEntity.ok(
                ApiResponse.success(
                        null,
                        "Resume document deleted successfully."
                )
        );
    }
}

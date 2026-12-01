package com.airesumeanalyzer.backend.resume.rendering.pdf;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

public class ResumePdfResourceResolverTest {

    private ResumePdfResourceResolver resolver;

    @BeforeEach
    void setUp() {
        resolver = new ResumePdfResourceResolver();
    }

    @Test
    void shouldThrowExceptionWhenCssResourceDoesNotExist() {
        var exception = assertThrows(
                IllegalStateException.class,
                () -> resolver.resolveURI(
                        null,
                        "/css/resume/unknown.css"
                )
        );

        assertTrue(exception.getMessage().contains(
                "PDF resource not found"
        ));
    }

    @Test
    void shouldDelegateNonCssResourcesToDefaultResolver() {
        var resolvedUri = resolver.resolveURI(
                "file:/tmp/",
                "images/profile.png"
        );

        assertNotNull(resolvedUri);
        assertTrue(resolvedUri.startsWith("file:"));
        assertTrue(resolvedUri.endsWith("images/profile.png"));
    }

}

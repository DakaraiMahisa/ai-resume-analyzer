package com.airesumeanalyzer.backend.resume.rendering.util;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class ResumeUrlValidatorTest {

    private final ResumeUrlValidator validator = new ResumeUrlValidator();

    @Test
    void shouldAcceptHttpUrl() {
        assertTrue(validator.isValid("http://example.com"));
    }

    @Test
    void shouldAcceptHttpsUrl() {
        assertTrue(validator.isValid("https://example.com/profile"));
    }

    @Test
    void shouldRejectJavascriptUrl() {
        assertFalse(validator.isValid("javascript:alert(1)"));
    }

    @Test
    void shouldRejectDataUrl() {
        assertFalse(validator.isValid("data:text/html,test"));
    }

    @Test
    void shouldRejectRelativeUrl() {
        assertFalse(validator.isValid("/profile"));
    }

    @Test
    void shouldRejectMalformedUrl() {
        assertFalse(validator.isValid("https://"));
    }

    @Test
    void shouldRejectBlankUrl() {
        assertFalse(validator.isValid("   "));
    }

    @Test
    void shouldRejectNullUrl() {
        assertFalse(validator.isValid(null));
    }
}
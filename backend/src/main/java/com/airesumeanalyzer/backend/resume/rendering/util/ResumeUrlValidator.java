package com.airesumeanalyzer.backend.resume.rendering.util;

import org.springframework.stereotype.Component;

import java.net.URI;

@Component
public class ResumeUrlValidator {

    public boolean isValid(String value) {
        if (value == null || value.isBlank()) {
            return false;
        }

        try {
            var uri = URI.create(value.trim());

            String scheme = uri.getScheme();
            String host = uri.getHost();

            return uri.isAbsolute()
                    && ("http".equalsIgnoreCase(scheme)
                    || "https".equalsIgnoreCase(scheme))
                    && host != null
                    && !host.isBlank()
                    && uri.getUserInfo() == null;

        } catch (IllegalArgumentException exception) {
            return false;
        }
    }
}
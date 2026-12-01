package com.airesumeanalyzer.backend.resume.rendering.util;

import org.springframework.stereotype.Component;

import java.net.URI;
import java.util.Locale;

@Component
public class ResumeUrlFormatter {

    public String extractIdentifier(String url, String platform) {
        if (url == null || url.isBlank() || platform == null) {
            return null;
        }

        try {
            URI uri = URI.create(url.trim());

            String host = uri.getHost();

            if (host == null) {
                return url;
            }

            host = host.toLowerCase(Locale.ROOT);

            String path = uri.getPath() == null
                    ? ""
                    : uri.getPath();

            String[] segments = path.split("/");

            return switch (platform.toLowerCase(Locale.ROOT)) {
                case "github" -> {
                    if (!isDomainOrSubdomain(host, "github.com")) {
                        yield url;
                    }

                    String identifier = firstNonBlankSegment(segments);
                    yield identifier != null ? identifier : url;
                }

                case "linkedin" -> {
                    if (!isDomainOrSubdomain(host, "linkedin.com")) {
                        yield url;
                    }

                    String identifier = extractLinkedInIdentifier(segments);
                    yield identifier != null && !identifier.isBlank()
                            ? identifier
                            : url;
                }

                case "portfolio" ->
                        host.startsWith("www.")
                                ? host.substring(4)
                                : host;

                default -> url;
            };

        } catch (IllegalArgumentException exception) {
            return url;
        }
    }

    private boolean isDomainOrSubdomain(String host, String domain) {
        return host.equals(domain);
    }

    private String firstNonBlankSegment(String[] segments) {
        for (String segment : segments) {
            if (!segment.isBlank()) {
                return segment;
            }
        }

        return null;
    }

    private String extractLinkedInIdentifier(String[] segments) {
        for (int i = 0; i < segments.length - 1; i++) {
            if ("in".equalsIgnoreCase(segments[i])) {
                return segments[i + 1];
            }
        }

        return null;
    }
}

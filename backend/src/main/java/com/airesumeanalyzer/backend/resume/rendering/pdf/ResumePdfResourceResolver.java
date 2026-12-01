package com.airesumeanalyzer.backend.resume.rendering.pdf;

import com.openhtmltopdf.extend.FSUriResolver;
import com.openhtmltopdf.swing.NaiveUserAgent;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;

import java.io.IOException;

@Component
public class ResumePdfResourceResolver implements FSUriResolver {

    private final FSUriResolver defaultResolver =
            new NaiveUserAgent.DefaultUriResolver();

    @Override
    public String resolveURI(String baseUri, String uri) {
        if (uri == null || uri.isBlank()) {
            return null;
        }

        if (uri.startsWith("/css/")) {
            try {
                var resource = new ClassPathResource("static" + uri);

                if (!resource.exists()) {
                    throw new IllegalStateException(
                            "PDF resource not found: " + uri
                    );
                }

                return resource.getURL().toExternalForm();

            } catch (IOException exception) {
                throw new IllegalStateException(
                        "Failed to resolve PDF resource: " + uri,
                        exception
                );
            }
        }

        return defaultResolver.resolveURI(baseUri, uri);
    }
}
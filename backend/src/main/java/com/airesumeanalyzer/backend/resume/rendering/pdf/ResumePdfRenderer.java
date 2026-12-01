package com.airesumeanalyzer.backend.resume.rendering.pdf;


import com.openhtmltopdf.pdfboxout.PdfRendererBuilder;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.io.ByteArrayOutputStream;

@Component
@RequiredArgsConstructor
public class ResumePdfRenderer {

    private final ResumePdfResourceResolver resourceResolver;

    public byte[] render(String html, String baseUri) {
        if (html == null || html.isBlank()) {
            throw new IllegalArgumentException("HTML content must not be empty");
        }

        if (baseUri == null || baseUri.isBlank()) {
            throw new IllegalArgumentException("Base URI must not be empty");
        }

        try (var outputStream = new ByteArrayOutputStream()) {
            var builder = new PdfRendererBuilder();

            builder.useFastMode();
            builder.useUriResolver(resourceResolver);
            builder.withHtmlContent(html, baseUri);
            builder.toStream(outputStream);
            builder.run();

            return outputStream.toByteArray();

        } catch (Exception exception) {
            throw new IllegalStateException(
                    "Failed to render resume HTML as PDF",
                    exception
            );
        }
    }
}

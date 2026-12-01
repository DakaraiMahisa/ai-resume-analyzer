package com.airesumeanalyzer.backend.resume.rendering.pdf;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;

import static org.junit.jupiter.api.Assertions.*;

class ResumePdfRendererTest {

    private ResumePdfRenderer renderer;

    private String baseUri;

    @BeforeEach
    void setUp() {
        renderer = new ResumePdfRenderer(
                new ResumePdfResourceResolver()
        );

        baseUri = Path.of("src/main/resources/static/")
                .toAbsolutePath()
                .toUri()
                .toString();
    }

    @Test
    void shouldRenderHtmlAsPdf() {
        var html = """
                <!DOCTYPE html>
                <html>
                <head>
                    <title>Resume</title>
                </head>
                <body>
                    <h1>Backend Developer</h1>
                    <p>Experienced Java backend developer.</p>
                </body>
                </html>
                """;

        var result = renderer.render(html, baseUri);

        assertNotNull(result);
        assertTrue(result.length > 0);

        var pdfHeader = new String(
                result,
                0,
                5,
                StandardCharsets.US_ASCII
        );

        assertEquals("%PDF-", pdfHeader);
    }

    @Test
    void shouldRejectNullHtml() {
        assertThrows(
                IllegalArgumentException.class,
                () -> renderer.render(null, baseUri)
        );
    }

    @Test
    void shouldRejectBlankHtml() {
        assertThrows(
                IllegalArgumentException.class,
                () -> renderer.render("   ", baseUri)
        );
    }

    @Test
    void shouldRejectNullBaseUri() {
        assertThrows(
                IllegalArgumentException.class,
                () -> renderer.render("<html><body>Resume</body></html>", null)
        );
    }

    @Test
    void shouldRejectBlankBaseUri() {
        assertThrows(
                IllegalArgumentException.class,
                () -> renderer.render("<html><body>Resume</body></html>", "  ")
        );
    }

    @Test
    void shouldLoadStylesheetWhenRenderingPdf() {
        var html = """
            <!DOCTYPE html>
            <html>
            <head>
                <title>Minimal Resume</title>
                <link rel="stylesheet" href="css/resume/minimal.css" />
            </head>
            <body>
                <main class="resume-container">
                    <header class="resume-header">
                        <h1 class="resume-name">Backend Developer</h1>
                    </header>
                    <section class="resume-section">
                        <h2 class="section-heading">Professional Summary</h2>
                        <p>Experienced Java backend developer.</p>
                    </section>
                </main>
            </body>
            </html>
            """;

        var result = renderer.render(html, baseUri);

        assertNotNull(result);
        assertTrue(result.length > 0);

        assertEquals(
                "%PDF-",
                new String(result, 0, 5, StandardCharsets.US_ASCII)
        );
    }
}

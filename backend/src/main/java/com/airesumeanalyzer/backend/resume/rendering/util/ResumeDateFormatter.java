package com.airesumeanalyzer.backend.resume.rendering.util;

import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.Locale;

@Component
public class ResumeDateFormatter {

    private static final DateTimeFormatter FORMATTER =
            DateTimeFormatter.ofPattern("MMMM yyyy", Locale.ENGLISH);

    public String format(LocalDate date) {
        return date == null ? null : date.format(FORMATTER);
    }
}

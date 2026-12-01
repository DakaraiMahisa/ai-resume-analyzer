package com.airesumeanalyzer.backend.resume.rendering.util;

import org.junit.jupiter.api.Test;

import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;

class ResumeDateFormatterTest {

    private final ResumeDateFormatter formatter = new ResumeDateFormatter();

    @Test
    void shouldFormatDateAsMonthAndYear() {
        var result = formatter.format(LocalDate.of(2023, 1, 15));

        assertEquals("January 2023", result);
    }

    @Test
    void shouldReturnNullWhenDateIsNull() {
        var result = formatter.format(null);

        assertNull(result);
    }
}

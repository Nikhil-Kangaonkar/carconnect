package com.carconnect.backend.config;

import java.util.Locale;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class UploadRequestLoggingFilter extends OncePerRequestFilter {

    private static final Logger logger = LoggerFactory.getLogger(UploadRequestLoggingFilter.class);

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, java.io.IOException {

        boolean isUpload =
                "POST".equalsIgnoreCase(request.getMethod())
                && ("/api/cars/upload".equals(request.getRequestURI())
                    || request.getRequestURI().endsWith("/api/cars/upload"));

        if (isUpload) {
            String contentType = request.getContentType();
            long contentLength = request.getContentLengthLong();

            // This runs before Spring's multipart parsing; it helps us confirm boundary/multipart correctness.
            logger.info(
                    "Upload request received. contentType='{}' contentLength={} uri='{}' locale='{}'",
                    contentType,
                    (contentLength >= 0 ? contentLength : null),
                    request.getRequestURI(),
                    Locale.getDefault().toString()
            );
        }

        filterChain.doFilter(request, response);
    }
}


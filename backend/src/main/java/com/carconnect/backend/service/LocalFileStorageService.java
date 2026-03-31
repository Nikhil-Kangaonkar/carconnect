package com.carconnect.backend.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.UUID;

@Service
public class LocalFileStorageService {

    @Value("${app.upload-dir:uploads}")
    private String uploadDir;

    /**
     * Stores the given file under:
     *   <uploadDir>/<relativeDir>/<generatedFileName>
     *
     * Returns a URL path that can be served by the backend, e.g.:
     *   /uploads/<relativeDir>/<generatedFileName>
     */
    public String upload(MultipartFile file, String relativeDir) {
        if (file == null || file.isEmpty()) {
            return null;
        }

        String original = file.getOriginalFilename();
        String filename = (original == null || original.isBlank()) ? "upload" : original;
        filename = filename.replaceAll("[^a-zA-Z0-9._-]", "_");

        String keyDir = (relativeDir == null || relativeDir.isBlank()) ? "" : relativeDir.trim();
        keyDir = keyDir.replace("\\", "/");

        String generated = UUID.randomUUID() + "-" + filename;

        Path base = Paths.get(uploadDir).toAbsolutePath().normalize();
        Path targetDir = keyDir.isEmpty() ? base : base.resolve(keyDir);

        try {
            Files.createDirectories(targetDir);
            Path targetFile = targetDir.resolve(generated);

            try (InputStream in = file.getInputStream()) {
                Files.copy(in, targetFile);
            }
        } catch (IOException e) {
            throw new RuntimeException("Failed to store file locally", e);
        }

        String urlDir = keyDir.isEmpty() ? "" : "/" + keyDir;
        return "/uploads" + urlDir + "/" + generated;
    }
}


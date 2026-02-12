package com.carconnect.backend.config;

import java.nio.charset.StandardCharsets;
import java.util.Date;

import javax.crypto.SecretKey;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;


@Component
public class JwtUtil {

    private static final Logger logger = LoggerFactory.getLogger(JwtUtil.class);
    
    private final SecretKey key;
    private final long expiration;


    public JwtUtil (
        @Value("${jwt.secret}") String secret,
        @Value("${jwt.expiration}") long expiration ) {

        if (secret == null || secret.length() < 32) {
            throw new IllegalArgumentException("JWT secret must be at least 32 characters long");
        }

        this.key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
        this.expiration = expiration;
    }

    public String generateToken(String email) {
        return Jwts
                    .builder()
                    .setSubject(email)
                    .setIssuedAt(new Date())
                    .setExpiration(new Date(System.currentTimeMillis() + expiration))
                    .signWith(key)
                    .compact();
    }

    public String extractEmail(String token) {
        return extractAllClaims(token).getSubject();
    }

    public boolean validateToken(String token, String email) {
        try {
            String extractedEmail = extractEmail(token);
            return extractedEmail.equals(email) && !isTokenExpired(token);

        } catch (JwtException | IllegalArgumentException e) {
            // Log detailed error for developers
            logger.warn("JWT validation failed: {}", e.getMessage());

            // Do NOT expose details to user
            return false;
        }
    }

    private Claims extractAllClaims(String token) {

        try {
            return Jwts
                        .parserBuilder()
                        .setSigningKey(key)
                        .build()
                        .parseClaimsJws(token)
                        .getBody();

        } catch(ExpiredJwtException e) {
            logger.warn("JWT expired");
            throw e;

        } catch(JwtException e) {
            logger.warn("Invalid JWT Token");
            throw e;
        }
    }

    private boolean isTokenExpired(String token) {
        return extractAllClaims(token)
                                    .getExpiration()
                                    .before(new Date());
    }
}

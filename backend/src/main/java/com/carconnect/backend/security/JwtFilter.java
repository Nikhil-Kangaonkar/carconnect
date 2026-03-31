package com.carconnect.backend.security;


import java.io.IOException;
import java.util.Collections;
import java.util.List;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import com.carconnect.backend.config.JwtUtil;
import com.carconnect.backend.model.User;
import com.carconnect.backend.repository.UserRepository;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class JwtFilter extends OncePerRequestFilter {
    
    private static final Logger logger = LoggerFactory.getLogger(JwtFilter.class);
    private final JwtUtil jwtUtil;
    private final UserRepository userRepository;

    public JwtFilter(JwtUtil jwtUtil, UserRepository userRepository) {
        this.jwtUtil = jwtUtil;
        this.userRepository = userRepository;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain) 
                throws ServletException, IOException {
                    
                    String authHeader = request.getHeader("Authorization");

                    if(authHeader != null && authHeader.startsWith("Bearer")) {

                        String token = authHeader.substring(7);
                        try {
                            String email = jwtUtil.extractEmail(token);

                            // Map DB role to Spring authorities so @PreAuthorize / hasRole works.
                            User user = userRepository.findByEmail(email).orElse(null);
                            List<GrantedAuthority> authorities = Collections.emptyList();
                            if (user != null && user.getRole() != null) {
                                authorities = List.of(
                                        new SimpleGrantedAuthority("ROLE_" + user.getRole().name())
                                );
                            }

                            UsernamePasswordAuthenticationToken authentication =
                                    new UsernamePasswordAuthenticationToken(email, null, authorities);

                            SecurityContextHolder.getContext().setAuthentication(authentication);
                        } catch (Exception ex) {
                            // If token is expired/invalid, don't crash the request. Just leave SecurityContext empty.
                            SecurityContextHolder.clearContext();
                            logger.warn("JWT token rejected: {}", ex.getMessage());
                        }
                    }

                    filterChain.doFilter(request, response);
                }

}


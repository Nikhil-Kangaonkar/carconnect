package com.carconnect.backend.controller;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.carconnect.backend.DTO.LoginRequest;
import com.carconnect.backend.DTO.LoginResponse;
import com.carconnect.backend.DTO.RegisterRequest;
import com.carconnect.backend.model.User;
import com.carconnect.backend.service.UserService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("api/auth")
public class UserController {
    

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody RegisterRequest request) {
        try {
            User user=userService.register(request);
            return ResponseEntity.ok(Map.of("message", "Registration Successful"));
        } catch(Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of("message", e.getMessage()));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        try {
            LoginResponse response = userService.login(request);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    @GetMapping("/profile")
    public ResponseEntity<?> profile(Authentication authentication) {
        
        String email = authentication.getName();

        User user = userService.profile(email);

        return ResponseEntity.ok(Map.of(
            "userName", user.getUserName(),
            "email", user.getEmail(),
            "mobileNumber", user.getMobileNumber()
        ));
    }


}

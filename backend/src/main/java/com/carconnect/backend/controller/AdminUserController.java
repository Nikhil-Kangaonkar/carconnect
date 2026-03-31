package com.carconnect.backend.controller;

import java.util.List;

import com.carconnect.backend.DTO.AdminUserResponse;
import com.carconnect.backend.model.Role;
import com.carconnect.backend.model.User;
import com.carconnect.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin")
public class AdminUserController {

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/users")
    public List<AdminUserResponse> getAllUsers() {
        // Admin dashboard should show only normal users (Role.USER)
        List<User> users = userRepository.findAll();

        return users.stream()
                .filter(u -> u.getRole() == Role.USER)
                .map(u -> new AdminUserResponse(
                        u.getId(),
                        u.getUserName(),
                        u.getEmail(),
                        u.getMobileNumber(),
                        u.getRole() != null ? u.getRole().name() : null
                ))
                .toList();
    }
}


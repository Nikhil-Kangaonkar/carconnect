package com.carconnect.backend.service;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.carconnect.backend.DTO.LoginRequest;
import com.carconnect.backend.DTO.LoginResponse;
import com.carconnect.backend.DTO.RegisterRequest;
import com.carconnect.backend.config.JwtUtil;
import com.carconnect.backend.exception.DuplicateResourceException;
import com.carconnect.backend.exception.ResourceNotFoundException;
import com.carconnect.backend.model.User;
import com.carconnect.backend.repository.UserRepository;

@Service
public class UserService {
    

    final private UserRepository userRepository;
    final private PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtUtil jwtUtil) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    public User register(RegisterRequest request) throws Exception {

        if(userRepository.findByMobileNumber(request.getMobileNumber()).isPresent()) {
            throw new DuplicateResourceException("Mobile number Already Registered");
        }

        if(userRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new DuplicateResourceException("Email Already Registered");
        }

        User user=new User();
        
        user.setUserName(request.getUserName());
        user.setEmail(request.getEmail());
        user.setMobileNumber(request.getMobileNumber());
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        return userRepository.save(user);
    }



    public LoginResponse login(LoginRequest request) throws Exception {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new Exception("User not found"));

        if(!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new Exception("Invalid Password");
        }

        String token = jwtUtil.generateToken(user.getEmail());

        return new LoginResponse(
            token,
            user.getEmail(),
            user.getUserName(),
            user.getRole().name()
        );
    }

    public User profile(String email) {

        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

    }
}

package com.carconnect.backend.service;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.carconnect.backend.DTO.RegisterRequest;
import com.carconnect.backend.model.User;
import com.carconnect.backend.repository.UserRepository;

@Service
public class UserService {
    

    final private UserRepository userRepository;
    final private PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public User register(RegisterRequest request) throws Exception {

        if(userRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new Exception("Email Already Registered");
        }

        User user=new User();
        
        user.setUserName(request.getUserName());
        user.setEmail(request.getEmail());
        user.setMobileNumber(request.getMobileNumber());
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        return userRepository.save(user);
    }
}

package com.carconnect.backend.DTO;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class AdminUserResponse {
    private Long id;
    private String userName;
    private String email;
    private String mobileNumber;
    private String role;
}


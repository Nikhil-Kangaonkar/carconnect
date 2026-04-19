package com.carconnect.backend.controller;

import com.carconnect.backend.DTO.SellerCarBookingResponse;
import com.carconnect.backend.service.SellerBookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/seller")
public class SellerBookingController {

    @Autowired
    private SellerBookingService sellerBookingService;

    /**
     * All bookings for cars listed by the authenticated user (matched to seller email).
     */
    @GetMapping("/bookings")
    public ResponseEntity<List<SellerCarBookingResponse>> myCarBookings(Authentication authentication) {
        String email = authentication.getName();
        return ResponseEntity.ok(sellerBookingService.listBookingsForSellerEmail(email));
    }
}

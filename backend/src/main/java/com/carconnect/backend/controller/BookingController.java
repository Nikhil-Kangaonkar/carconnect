package com.carconnect.backend.controller;

import com.carconnect.backend.model.Booking;
import com.carconnect.backend.service.BookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {

    @Autowired
    private BookingService bookingService;

    @PostMapping("/rent")
    public ResponseEntity<?> rentCar(
            Authentication authentication,
            @RequestBody Map<String, Object> body
    ) {
        try {
            String email = authentication.getName();
            Long carId = Long.valueOf(body.get("carId").toString());
            String startStr = body.get("startDate").toString();
            String endStr = body.get("endDate").toString();
            double totalPrice = Double.parseDouble(body.get("totalPrice").toString());

            LocalDate start = LocalDate.parse(startStr);
            LocalDate end = LocalDate.parse(endStr);

            Booking booking = bookingService.createRentBooking(email, carId, start, end, totalPrice);
            return ResponseEntity.ok(booking);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    @PostMapping("/buy")
    public ResponseEntity<?> buyCar(
            Authentication authentication,
            @RequestBody Map<String, Object> body
    ) {
        try {
            String email = authentication.getName();
            Long carId = Long.valueOf(body.get("carId").toString());
            double totalPrice = Double.parseDouble(body.get("totalPrice").toString());

            Booking booking = bookingService.createBuyBooking(email, carId, totalPrice);
            return ResponseEntity.ok(booking);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    @GetMapping("/my")
    public ResponseEntity<?> myBookings(Authentication authentication) {
        try {
            String email = authentication.getName();
            List<Booking> bookings = bookingService.getBookingsForUser(email);
            return ResponseEntity.ok(bookings);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }
}


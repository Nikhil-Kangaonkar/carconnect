package com.carconnect.backend.service;

import com.carconnect.backend.DTO.SellerCarBookingResponse;
import com.carconnect.backend.model.Booking;
import com.carconnect.backend.model.Car;
import com.carconnect.backend.model.User;
import com.carconnect.backend.repository.BookingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class SellerBookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Transactional(readOnly = true)
    public List<SellerCarBookingResponse> listBookingsForSellerEmail(String sellerEmail) {
        List<Booking> rows = bookingRepository.findAllBySellerEmailWithDetails(sellerEmail);
        rows.sort(Comparator.comparingLong(Booking::getId).reversed());
        return rows.stream().map(this::toResponse).collect(Collectors.toList());
    }

    private SellerCarBookingResponse toResponse(Booking b) {
        User u = b.getUser();
        Car c = b.getCar();
        return new SellerCarBookingResponse(
                b.getId(),
                b.getType(),
                b.getStatus(),
                b.getStartDate(),
                b.getEndDate(),
                b.getTotalPrice(),
                c.getId(),
                c.getBrand(),
                c.getName(),
                c.getModel(),
                c.getListingType(),
                u != null ? u.getId() : null,
                u != null ? u.getUserName() : null,
                u != null ? u.getEmail() : null,
                u != null ? u.getMobileNumber() : null
        );
    }
}

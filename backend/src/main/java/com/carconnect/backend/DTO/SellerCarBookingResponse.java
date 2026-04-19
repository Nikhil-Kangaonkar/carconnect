package com.carconnect.backend.DTO;

import java.time.LocalDate;

/**
 * Booking + renter/buyer info for a seller's car (no passwords).
 */
public record SellerCarBookingResponse(
        Long bookingId,
        String bookingType,
        String bookingStatus,
        LocalDate startDate,
        LocalDate endDate,
        double totalPrice,
        Long carId,
        String carBrand,
        String carName,
        String carModel,
        String listingType,
        Long customerUserId,
        String customerName,
        String customerEmail,
        String customerMobile
) {}

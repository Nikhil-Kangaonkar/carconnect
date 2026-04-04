package com.carconnect.backend.service;

import com.carconnect.backend.DTO.AdminDashboardStats;
import com.carconnect.backend.model.Role;
import com.carconnect.backend.repository.BookingRepository;
import com.carconnect.backend.repository.CarRepository;
import com.carconnect.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class AdminDashboardService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CarRepository carRepository;

    @Autowired
    private BookingRepository bookingRepository;

    public AdminDashboardStats getStats() {
        long totalUsers = userRepository.countByRole(Role.USER);
        long totalCars = carRepository.count();
        long rentalBookings = bookingRepository.countByType("RENT");
        double revenue = bookingRepository.sumTotalPrice();
        long pending = carRepository.countByStatus("Pending");

        return new AdminDashboardStats(
                totalUsers,
                totalCars,
                rentalBookings,
                revenue,
                pending
        );
    }
}

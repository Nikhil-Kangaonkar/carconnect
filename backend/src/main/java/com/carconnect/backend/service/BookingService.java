package com.carconnect.backend.service;

import com.carconnect.backend.model.Booking;
import com.carconnect.backend.model.Car;
import com.carconnect.backend.model.User;
import com.carconnect.backend.repository.BookingRepository;
import com.carconnect.backend.repository.CarRepository;
import com.carconnect.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private CarRepository carRepository;

    @Autowired
    private UserRepository userRepository;

    public Booking createRentBooking(String userEmail, Long carId,
                                     LocalDate start, LocalDate end, double totalPrice) throws Exception {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new Exception("User not found"));
        Car car = carRepository.findById(carId)
                .orElseThrow(() -> new Exception("Car not found"));

        // After renting, mark unavailable
        car.setAvailable(false);
        carRepository.save(car);

        Booking booking = new Booking();
        booking.setType("RENT");
        booking.setStartDate(start);
        booking.setEndDate(end);
        booking.setTotalPrice(totalPrice);
        booking.setStatus("CONFIRMED");
        booking.setUser(user);
        booking.setCar(car);

        return bookingRepository.save(booking);
    }

    public Booking createBuyBooking(String userEmail, Long carId, double totalPrice) throws Exception {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new Exception("User not found"));
        Car car = carRepository.findById(carId)
                .orElseThrow(() -> new Exception("Car not found"));

        // After buying, mark unavailable
        car.setAvailable(false);
        carRepository.save(car);

        Booking booking = new Booking();
        booking.setType("BUY");
        booking.setStartDate(LocalDate.now());
        booking.setEndDate(LocalDate.now());
        booking.setTotalPrice(totalPrice);
        booking.setStatus("CONFIRMED");
        booking.setUser(user);
        booking.setCar(car);

        return bookingRepository.save(booking);
    }

    public List<Booking> getBookingsForUser(String email) throws Exception {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new Exception("User not found"));
        return bookingRepository.findByUser(user);
    }
}


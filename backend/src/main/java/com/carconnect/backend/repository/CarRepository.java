package com.carconnect.backend.repository;

import com.carconnect.backend.model.Car;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CarRepository extends JpaRepository<Car, Long> {
    List<Car> findBySellerEmail(String email);
    List<Car> findByStatus(String status);
    List<Car> findByStatusAndIsAvailable(String status, boolean isAvailable);

    long countByStatus(String status);
}

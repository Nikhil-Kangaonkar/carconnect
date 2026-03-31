package com.carconnect.backend.controller;

import com.carconnect.backend.model.Car;
import com.carconnect.backend.service.CarService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/admin/cars")
public class AdminCarController {

    @Autowired
    private CarService carService;

    @GetMapping("/pending")
    public ResponseEntity<List<Car>> getPendingCars() {
        return ResponseEntity.ok(carService.getPendingCars());
    }

    @PutMapping("/{id}/approve")
    public ResponseEntity<Car> approveCar(@PathVariable Long id) {
        Car updated = carService.approveCar(id);
        if (updated == null) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(updated);
    }

    @PutMapping("/{id}/reject")
    public ResponseEntity<Car> rejectCar(@PathVariable Long id) {
        Car updated = carService.rejectCar(id);
        if (updated == null) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(updated);
    }
}


package com.carconnect.backend.service;

import com.carconnect.backend.model.Car;
import com.carconnect.backend.model.Seller;
import com.carconnect.backend.model.User;
import com.carconnect.backend.repository.CarRepository;
import com.carconnect.backend.repository.SellerRepository;
import com.carconnect.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CarService {
    @Autowired
    private CarRepository carRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private SellerRepository sellerRepository;

    public Car saveCar(Car car) {
        return carRepository.save(car);
    }

    public List<Car> getAllCars() {
        return carRepository.findAll();
    }

    public List<Car> getCarsBySellerEmail(String email) {
        return carRepository.findBySellerEmail(email);
    }

    public List<Car> getApprovedCars() {
        return carRepository.findByStatusAndIsAvailable("Approved", true);
    }

    public List<Car> getPendingCars() {
        List<Car> pending = carRepository.findByStatus("Pending");

        // Enrich seller info for admin view (in case seller was created earlier with unknown/null values)
        for (Car car : pending) {
            Seller seller = car.getSeller();
            if (seller == null || seller.getEmail() == null) continue;

            boolean needsSellerUpdate =
                    seller.getName() == null
                            || seller.getName().isBlank()
                            || "Unknown".equalsIgnoreCase(seller.getName())
                            || seller.getMobileNumber() == null
                            || seller.getMobileNumber().isBlank()
                            || seller.getListingCount() == null
                            || seller.getListingCount() == 0;

            if (!needsSellerUpdate) continue;

            User user = userRepository.findByEmail(seller.getEmail()).orElse(null);
            if (user != null) {
                seller.setName(user.getUserName());
                seller.setMobileNumber(user.getMobileNumber());
            }

            // If listingCount is missing, compute from existing car rows for this seller.
            if (seller.getListingCount() == null || seller.getListingCount() == 0) {
                List<Car> allBySeller = carRepository.findBySellerEmail(seller.getEmail());
                seller.setListingCount(allBySeller == null ? 0 : allBySeller.size());
            }

            sellerRepository.save(seller);
        }

        return pending;
    }

    public Car approveCar(Long id) {
        Car car = getCarById(id);
        if (car == null) return null;
        car.setStatus("Approved");
        car.setAvailable(true);
        return saveCar(car);
    }

    public Car rejectCar(Long id) {
        Car car = getCarById(id);
        if (car == null) return null;
        car.setStatus("Rejected");
        car.setAvailable(false);
        return saveCar(car);
    }

    public Car getCarById(Long id) {
        return carRepository.findById(id).orElse(null);
    }

    public void deleteCar(Long id) {
        carRepository.deleteById(id);
    }
}

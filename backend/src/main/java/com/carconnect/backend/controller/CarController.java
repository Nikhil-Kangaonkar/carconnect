package com.carconnect.backend.controller;

import com.carconnect.backend.model.Car;
import com.carconnect.backend.model.CarRequest;
import com.carconnect.backend.model.User;
import com.carconnect.backend.service.CarService;
import com.carconnect.backend.service.LocalFileStorageService;
import com.carconnect.backend.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import com.carconnect.backend.model.Seller;
import com.carconnect.backend.service.SellerService;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/cars")
public class CarController {
    
    @Autowired
    private CarService carService;
    @Autowired
    private SellerService sellerService;
    @Autowired
    private UserService userService;
    @Autowired
    private LocalFileStorageService localFileStorageService;

    @PostMapping(value = "/upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Car> uploadCar(
            @RequestParam("brand") String brand,
            @RequestParam("name") String name,
            @RequestParam("model") String model,
            @RequestParam("year") int year,
            @RequestParam("registration") String registration,
            @RequestParam("fuel") String fuel,
            @RequestParam("transmission") String transmission,
            @RequestParam("seats") int seats,
            @RequestParam("price") double price,
            @RequestParam("rentPrice") double rentPrice,
            @RequestParam("description") String description,
            @RequestParam("city") String city,
            @RequestParam("state") String state,
            @RequestParam("listingType") String listingType,
            @RequestParam("sellerEmail") String sellerEmail,
            @RequestParam(value = "image", required = false) MultipartFile image,
            @RequestParam(value = "document", required = false) MultipartFile document
    ) {
        if (image == null || image.isEmpty()) {
            return ResponseEntity.badRequest().body(null);
        }
        if (document == null || document.isEmpty()) {
            return ResponseEntity.badRequest().body(null);
        }

        Car car = new Car();
        car.setBrand(brand);
        car.setName(name);
        car.setModel(model);
        car.setYear(year);
        car.setRegistration(registration);
        car.setFuel(fuel);
        car.setTransmission(transmission);
        car.setSeats(seats);
        car.setPrice(price);
        car.setRentPrice(rentPrice);
        car.setDescription(description);
        car.setCity(city);
        car.setState(state);
        car.setListingType(listingType);

        car.setStatus("Pending");
        car.setAvailable(false);
        car.setCreatedAt(new java.util.Date());

        // Find or create seller and keep seller info in sync with registered User
        Seller seller = sellerService.getSellerByEmail(sellerEmail);

        User registeredUser = null;
        try {
            registeredUser = userService.profile(sellerEmail);
        } catch (Exception ignored) {
            // sellerEmail might not exist as a registered user (or user data isn't available)
        }

        if (seller == null) {
            seller = new Seller();
            seller.setEmail(sellerEmail);
            seller.setListingCount(1);

            if (registeredUser != null) {
                seller.setName(registeredUser.getUserName());
                seller.setMobileNumber(registeredUser.getMobileNumber());
            } else {
                seller.setName("Unknown");
                seller.setMobileNumber(null);
            }
            seller = sellerService.saveSeller(seller);
        } else {
            int currentCount = seller.getListingCount() == null ? 0 : seller.getListingCount();
            seller.setListingCount(currentCount + 1);

            // Fill defaults if seller was created earlier with unknown/null values
            if (registeredUser != null) {
                if (seller.getName() == null || seller.getName().isBlank() || "Unknown".equalsIgnoreCase(seller.getName())) {
                    seller.setName(registeredUser.getUserName());
                }
                if (seller.getMobileNumber() == null || seller.getMobileNumber().isBlank()) {
                    seller.setMobileNumber(registeredUser.getMobileNumber());
                }
            }

            sellerService.saveSeller(seller);
        }

        car.setSeller(seller);

        // Upload files to local folder and save URLs
        car.setImageUrl(
                localFileStorageService.upload(image, "cars/images/" + sellerEmail)
        );
        car.setDocumentUrl(
                localFileStorageService.upload(document, "cars/documents/" + sellerEmail)
        );

        Car saved = carService.saveCar(car);
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/all")
    public ResponseEntity<List<Car>> getAllCars() {
        return ResponseEntity.ok(carService.getAllCars());
    }

    // Cars visible to normal users only (Approved + currently available)
    @GetMapping("/available")
    public ResponseEntity<List<Car>> getAvailableCars() {
        return ResponseEntity.ok(carService.getApprovedCars());
    }

    @GetMapping("/by-seller")
    public ResponseEntity<List<Car>> getCarsBySeller(@RequestParam("sellerEmail") String sellerEmail) {
        return ResponseEntity.ok(carService.getCarsBySellerEmail(sellerEmail));
    }


    @GetMapping("/{id}")
    public ResponseEntity<Car> getCarById(@PathVariable Long id) {
        Car car = carService.getCarById(id);
        if (car == null) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(car);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCar(@PathVariable Long id) {
        carService.deleteCar(id);
        return ResponseEntity.ok().build();
    }

    @PutMapping("/{id}")
    public ResponseEntity<Car> updateCar(@PathVariable Long id, @RequestBody CarRequest request) {
        Car existing = carService.getCarById(id);
        if (existing == null) {
            return ResponseEntity.notFound().build();
        }

        existing.setBrand(request.brand);
        existing.setName(request.name);
        existing.setModel(request.model);
        existing.setYear(request.year);
        existing.setRegistration(request.registration);
        existing.setFuel(request.fuel);
        existing.setTransmission(request.transmission);
        existing.setSeats(request.seats);
        existing.setPrice(request.price);
        existing.setRentPrice(request.rentPrice);
        existing.setDescription(request.description);
        existing.setCity(request.city);
        existing.setState(request.state);
        existing.setListingType(request.listingType);
        // keep existing.getSeller() as is (seller is already linked)

        Car saved = carService.saveCar(existing);
        return ResponseEntity.ok(saved);
    }
}

package com.carconnect.backend.model;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;

import java.util.Date;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Car {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String brand;
    private String name;
    private String model;
    private int year;
    private String registration;
    private String fuel;
    private String transmission;
    private int seats;
    private double price;
    private double rentPrice;
    private String description;
    private String city;
    private String state;
    private String listingType; // rent, sell (legacy DB rows may still have "both")
    private String imageUrl;
    private String documentUrl;
    private String status; // Pending, Approved, Rejected
    private boolean isAvailable; // true if available for rent/sell
    private Date createdAt;

    @ManyToOne
    @JoinColumn(name = "seller_id")
    private Seller seller;
}

package com.carconnect.backend.model;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonIgnore;
import java.util.List;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Seller {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String email;
    private String mobileNumber;

    // How many times this seller has submitted/listed cars (all statuses).
    private Integer listingCount;

    @OneToMany(mappedBy = "seller")
    @JsonIgnore
    private List<Car> cars;
}

package com.carconnect.backend.repository;

import com.carconnect.backend.model.Booking;
import com.carconnect.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {
    List<Booking> findByUser(User user);

    long countByType(String type);

    @Query("SELECT COALESCE(SUM(b.totalPrice), 0.0) FROM Booking b")
    double sumTotalPrice();

    @Query("""
            SELECT DISTINCT b FROM Booking b
            JOIN FETCH b.user
            JOIN FETCH b.car c
            JOIN FETCH c.seller s
            WHERE s.email = :sellerEmail
            """)
    List<Booking> findAllBySellerEmailWithDetails(@Param("sellerEmail") String sellerEmail);
}


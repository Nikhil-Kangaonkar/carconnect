package com.carconnect.backend.DTO;


/**
 * Aggregated metrics for the admin dashboard (single request).
 */
public record AdminDashboardStats(
        long totalUsers,
        long totalCars,
        long rentalBookingsCount,
        double totalRevenue,
        long pendingCarApprovals
) {}

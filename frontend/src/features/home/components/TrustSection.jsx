// components/TrustSection.jsx
import React from "react";
import { FaShieldAlt, FaCarSide, FaClock, FaStar } from "react-icons/fa";
import "./TrustSection.css";

const TrustSection = () => {
  return (
    <section className="trust-section">
      <div className="trust-header">
        <h2>Why Choose CarConnect?</h2>
        <p>Trusted by thousands of car enthusiasts to buy, sell, or rent vehicles safely and conveniently.</p>
      </div>

      <div className="trust-cards">
        <div className="trust-card">
          <FaShieldAlt className="icon" />
          <h3>Verified Listings</h3>
          <p>Every car on our platform is verified for authenticity to ensure a smooth buying or renting experience.</p>
        </div>
        <div className="trust-card">
          <FaCarSide className="icon" />
          <h3>Wide Selection</h3>
          <p>Explore hundreds of cars available for sale or rent across multiple categories and price ranges.</p>
        </div>
        <div className="trust-card">
          <FaClock className="icon" />
          <h3>Fast & Easy</h3>
          <p>List your car or book a ride quickly with our streamlined process and intuitive interface.</p>
        </div>
        <div className="trust-card">
          <FaStar className="icon" />
          <h3>Trusted Reviews</h3>
          <p>Read honest feedback from our community to make informed decisions.</p>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;

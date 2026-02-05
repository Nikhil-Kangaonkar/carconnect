// components/AboutSection.jsx
import React from "react";
import "./AboutSection.css";

const AboutSection = () => {
  return (
    <section className="about-section">
      <div className="about-container">
        <div className="about-text">
          <h2>About CarConnect</h2>
          <p>
            CarConnect is your trusted platform to buy, sell, and rent cars with ease. 
            Our mission is to simplify car transactions by providing verified listings, 
            seamless booking, and a secure experience for both buyers and sellers.
          </p>
          <p>
            With a wide selection of vehicles and a dedicated support team, we make 
            car ownership, renting, and selling stress-free and reliable.
          </p>
        </div>
        <div className="about-image">
          <img src="https://i.pinimg.com/736x/dc/b3/cd/dcb3cdc7ef0a23a117c246b4ce093324.jpg" alt="About CarConnect"/>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

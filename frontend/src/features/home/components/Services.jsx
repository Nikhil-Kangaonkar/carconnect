import "./Services.css";
import { FaCar, FaDollarSign, FaUpload, FaCheckCircle } from "react-icons/fa";

const Services = () => {
  return (
    <section className="services-section">
      <div className="services-header">
        <h2>Our Services</h2>
        <p>
          Buy, rent, or sell your car with ease. We provide a seamless experience for every car owner and buyer.
        </p>
      </div>

      <div className="services-grid">
        <div className="service-card">
          <FaCar />
          <h3>Buy a Cars</h3>
          <p>Browse through a wide selection of cars and find your perfect match with complete transparency.</p>
        </div>

        <div className="service-card">
          <FaDollarSign />
          <h3>Rent a Cars</h3>
          <p>Rent cars on-demand for any duration — flexible, easy, and reliable for short or long trips.</p>
        </div>

        <div className="service-card">
          <FaUpload />
          <h3>Sell Your Car</h3>
          <p>List your car for sale and reach potential buyers quickly through a verified and secure platform.</p>
        </div>

        <div className="service-card">
          <FaCheckCircle />
          <h3>Verified Listings</h3>
          <p>All cars are carefully inspected and verified for quality, authenticity, and reliability.</p>
        </div>
      </div>
    </section>
  );
};

export default Services;

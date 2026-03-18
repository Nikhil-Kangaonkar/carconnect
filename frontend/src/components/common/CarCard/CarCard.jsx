import "./CarCard.css";
import { FaGasPump } from "react-icons/fa";
import { MdOutlineAirlineSeatReclineNormal } from "react-icons/md";
import { TbAutomaticGearbox } from "react-icons/tb";
import { GiSpeedometer } from "react-icons/gi";
import { FiHeart } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useBooking } from "../../../context/BookingContext";

const CarCard = ({ car }) => {
  const navigate = useNavigate();
  const { addBooking } = useBooking();

  const goToDetail = () => {
    navigate(`/cars/${car.id}`); // go to car detail page
  };

  const goToBooking = (e) => {
    e.stopPropagation(); // prevent triggering card click
    addBooking(car); // 🔥 add car to booking list
    navigate("/my-bookings");
  };

  return (
    <div className="car-card" onClick={goToDetail}>
      {/* Image */}
      <div className="car-image">
        <img src={car.image} alt={car.name} />
        {car.isNew && <span className="car-badge">NEW</span>}
        <button className="wishlist-btn">
          <FiHeart />
        </button>
      </div>

      {/* Content */}
      <div className="car-content">
        {/* Header */}
        <div className="car-header">
          <h3>{car.name}</h3>
          <p>{car.type}</p>
        </div>

        {/* Specs 2x2 */}
        <div className="car-specs-grid">
          <div className="spec-item">
            <TbAutomaticGearbox />
            <span>{car.transmission}</span>
          </div>
          <div className="spec-item">
            <FaGasPump />
            <span>{car.fuel}</span>
          </div>
          <div className="spec-item">
            <MdOutlineAirlineSeatReclineNormal />
            <span>{car.seats} Seats</span>
          </div>
          <div className="spec-item">
            <GiSpeedometer />
            <span>{car.mileage}</span>
          </div>
        </div>

        {/* Footer */}
        <div className="car-footer">
          <div className="car-price">
            <span className="price">${car.price}</span>
            <span className="per-day">/ day</span>
          </div>
          <button className="rent-btn" onClick={goToBooking}>
            Rent Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default CarCard;

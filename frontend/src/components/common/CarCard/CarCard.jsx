import "./CarCard.css";
import { FaGasPump, FaMapMarkerAlt } from "react-icons/fa";
import { MdOutlineAirlineSeatReclineNormal } from "react-icons/md";
import { TbAutomaticGearbox } from "react-icons/tb";
import { FiHeart } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const fmtRupee = (n) =>
  `₹${Number(n ?? 0).toLocaleString("en-IN")}`;

const CarCard = ({ car }) => {
  const navigate = useNavigate();

  const goToDetail = () => {
    navigate(`/cars/${car.id}`);
  };

  const goToBooking = (e) => {
    e.stopPropagation();
    if (!car.canRent) {
      alert("Booking is available only for RENT cars.");
      return;
    }
    navigate(`/booking/${car.id}`);
  };

  return (
    <div className="car-card" onClick={goToDetail}>
      <div className="car-image">
        <img src={car.image} alt={car.name} />
        {car.isNew && <span className="car-badge">NEW</span>}
        <button className="wishlist-btn" type="button">
          <FiHeart />
        </button>
      </div>

      <div className="car-content">
        <div className="car-header">
          <h3>{car.name}</h3>
          <p>{car.type}</p>
        </div>

        {car.description ? (
          <p className="car-desc">{car.description}</p>
        ) : null}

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
            <FaMapMarkerAlt />
            <span>{car.location || "Location not available"}</span>
          </div>
        </div>

        <div className="car-footer">
          <div className="car-price">
            <span className="price">{fmtRupee(car.price)}</span>
            <span className="per-day">
              {car.canRent ? "/ day" : " one-time"}
            </span>
          </div>
          <button
            className="rent-btn"
            type="button"
            onClick={goToBooking}
            disabled={!car.canRent}
            title={
              !car.canRent
                ? "Booking available only for rental cars"
                : "Book this car"
            }
          >
            {!car.canRent ? "For Sale" : "Rent Now"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CarCard;

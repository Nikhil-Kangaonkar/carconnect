import { useParams, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { FaGasPump, FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";
import { MdOutlineAirlineSeatReclineNormal } from "react-icons/md";
import { TbAutomaticGearbox } from "react-icons/tb";
import { FiArrowRightCircle } from "react-icons/fi";
import "./CarsDetails.css";
import { CarContext } from "../../../context/CarContext";

const CarDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { cars } = useContext(CarContext);

  const car = cars.find((c) => c.id.toString() === id);

  if (!car) {
    return <h2 style={{ padding: "2rem" }}>Car not found</h2>;
  }

  return (
    <div className="car-details">
      <img src={car.image} alt={car.name} className="details-image" />

      <div className="details-content">
        <h2>{car.name}</h2>
        <p className="car-type">{car.type}</p>

        <div className="details-specs">
          <div>
            <TbAutomaticGearbox /> {car.transmission}
          </div>
          <div>
            <FaGasPump /> {car.fuel}
          </div>
          <div>
            <MdOutlineAirlineSeatReclineNormal /> {car.seats} Seats
          </div>
          <div>
            <FaMapMarkerAlt /> {car.location || "Location not available"}
          </div>
        </div>

        <h3 className="details-price">${car.price} / day</h3>

        <p className="details-description">
          {car.description || "No description provided by the seller."}
        </p>

        {car.canRent ? (
          <button
            className="proceed-btn"
            onClick={() => navigate(`/booking/${car.id}`)}
          >
            <FaCalendarAlt />
            Proceed to Booking
            <FiArrowRightCircle />
          </button>
        ) : (
          <button className="proceed-btn disabled" disabled>
            Booking not available for this car (Sell)
          </button>
        )}
      </div>
    </div>
  );
};

export default CarDetails;

import { useParams, useNavigate } from "react-router-dom";
import { useContext } from "react";
import axios from "axios";
import { FaGasPump, FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";
import { MdOutlineAirlineSeatReclineNormal } from "react-icons/md";
import { TbAutomaticGearbox } from "react-icons/tb";
import { FiArrowRightCircle } from "react-icons/fi";
import "./CarsDetails.css";
import { CarContext } from "../../../context/CarContext";

const fmtRupee = (n) =>
  `₹${Number(n ?? 0).toLocaleString("en-IN")}`;

const CarDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { cars } = useContext(CarContext);
  const API_BASE = "http://localhost:8080";

  const car = cars.find((c) => c.id.toString() === id);

  if (!car) {
    return <h2 style={{ padding: "2rem" }}>Car not found</h2>;
  }

  const priceLabel = car.canRent
    ? `${fmtRupee(car.price)} / day`
    : `${fmtRupee(car.price)} (one-time)`;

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

        <h3 className="details-price">{priceLabel}</h3>

        <p className="details-description">
          {car.description || "No description provided by the seller."}
        </p>

        {car.canRent ? (
          <button
            type="button"
            className="proceed-btn"
            onClick={() => navigate(`/booking/${car.id}`)}
          >
            <FaCalendarAlt />
            Proceed to Booking
            <FiArrowRightCircle />
          </button>
        ) : (
          <button
            type="button"
            className="proceed-btn"
            onClick={async () => {
              const token = localStorage.getItem("token");
              if (!token) {
                alert("You must be logged in to buy a car.");
                return;
              }
              try {
                await axios.post(
                  `${API_BASE}/api/bookings/buy`,
                  {
                    carId: car.id,
                    totalPrice: car.price,
                  },
                  {
                    headers: { Authorization: `Bearer ${token}` },
                  }
                );
                alert("Car marked as bought and saved to your bookings.");
                navigate("/my-bookings");
              } catch (err) {
                console.error(err);
                alert(
                  err.response?.data?.message ||
                    "Failed to mark car as bought"
                );
              }
            }}
          >
            Buy Now
          </button>
        )}
      </div>
    </div>
  );
};

export default CarDetails;

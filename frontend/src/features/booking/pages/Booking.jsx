import { useParams, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { FaCalendarAlt, FaMoneyBillWave } from "react-icons/fa";
import "./Booking.css";
import { useBooking } from "../../../context/BookingContext";
import { CarContext } from "../../../context/CarContext";
import axios from "axios";

const fmtRupee = (n) =>
  `₹${Number(n ?? 0).toLocaleString("en-IN")}`;

const Booking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { cars } = useContext(CarContext);
  const { addLocalBooking, loadBookings } = useBooking();
  const API_BASE = "http://localhost:8080";

  const car = cars.find((c) => c.id.toString() === id);

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  if (!car) {
    return <h2 style={{ padding: "2rem" }}>Car not found</h2>;
  }

  if (!car.canRent) {
    return (
      <div className="booking-page">
        <h2>Booking not available</h2>
        <p style={{ padding: "0 2rem" }}>
          This car is listed for sale only. Booking is available for rental
          listings.
        </p>
      </div>
    );
  }

  const calculateDays = () => {
    if (!startDate || !endDate) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diff = (end - start) / (1000 * 60 * 60 * 24);
    return diff > 0 ? diff : 0;
  };

  const totalDays = calculateDays();
  const totalPrice = totalDays * car.price;

  const handleConfirmBooking = async () => {
    if (totalDays === 0) {
      alert("Please select valid dates");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      alert("You must be logged in to book a car.");
      return;
    }

    try {
      const res = await axios.post(
        `${API_BASE}/api/bookings/rent`,
        {
          carId: car.id,
          startDate,
          endDate,
          totalPrice,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      addLocalBooking(res.data);
      await loadBookings();
      navigate("/my-bookings");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to book car");
    }
  };

  return (
    <div className="booking-page">
      <h2>Booking Details</h2>

      <div className="booking-card">
        {car.image ? (
          <img src={car.image} alt={car.name} className="booking-image" />
        ) : null}
        <h3>{car.name}</h3>
        <p className="booking-subtitle">
          {car.type} • {car.location || "Location not available"}
        </p>

        <label>
          <FaCalendarAlt /> Start Date
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </label>

        <label>
          <FaCalendarAlt /> End Date
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </label>

        <div className="price-summary">
          <p>
            <FaMoneyBillWave /> {fmtRupee(car.price)} / day
          </p>
          <p>Total days: {totalDays}</p>
          <h3>Total: {fmtRupee(totalPrice)}</h3>
        </div>

        <button type="button" className="confirm-btn" onClick={handleConfirmBooking}>
          Confirm Booking
        </button>
      </div>
    </div>
  );
};

export default Booking;

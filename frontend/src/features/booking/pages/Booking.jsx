import { useParams, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { FaCalendarAlt, FaMoneyBillWave } from "react-icons/fa";
import "./Booking.css";
import { useBooking } from "../../../context/BookingContext";
import { CarContext } from "../../../context/CarContext";

const Booking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { cars } = useContext(CarContext);
  const { addBooking } = useBooking

  const car = cars.find((c) => c.id.toString() === id);

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  if (!car) {
    return <h2 style={{ padding: "2rem" }}>Car not found</h2>;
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

  const handleConfirmBooking = () => {
    if (totalDays === 0) {
      alert("Please select valid dates");
      return;
    }

    addBooking({
      bookingId: Date.now(),
      car,
      startDate,
      endDate,
      totalPrice,
      status: "CONFIRMED",
    });

    navigate("/my-bookings");
  };

  return (
    <div className="booking-page">
      <h2>Booking Details</h2>

      <div className="booking-card">
        <h3>{car.name}</h3>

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
            <FaMoneyBillWave /> ${car.price} / day
          </p>
          <p>Total days: {totalDays}</p>
          <h3>Total: ${totalPrice}</h3>
        </div>

        <button className="confirm-btn" onClick={handleConfirmBooking}>
          Confirm Booking
        </button>
      </div>
    </div>
  );
};

export default Booking;

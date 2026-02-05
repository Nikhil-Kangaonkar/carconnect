import "./MyBookings.css";
import { FaTrashAlt, FaCalendarAlt } from "react-icons/fa";
import { MdOutlineDirectionsCar } from "react-icons/md";
import { useBooking } from "../../../context/BookingContext";

const MyBooking = () => {
  const { bookings, removeBooking } = useBooking();

  if (bookings.length === 0) {
    return (
      <div className="booking-empty">
        <MdOutlineDirectionsCar className="empty-icon" />
        <h2>No bookings yet</h2>
        <p>You haven't booked any cars. Start exploring and book your ride.</p>
      </div>
    );
  }

  return (
    <div className="my-bookings">
      <h1 className="booking-title">My Bookings</h1>

      <div className="booking-list">
        {bookings.map((car) => (
          <div className="booking-card" key={car.id}>
            <div className="booking-image">
              <img src={car.image} alt={car.name} />
            </div>

            <div className="booking-info">
              <h3>{car.name}</h3>
              <p className="booking-type">{car.type}</p>

              <div className="booking-meta">
                <span>
                  <FaCalendarAlt />
                  {new Date(car.bookingDate).toLocaleDateString()}
                </span>
                <span>${car.price} / day</span>
              </div>
            </div>

            <button
              className="remove-btn"
              onClick={() => removeBooking(car.id)}
            >
              <FaTrashAlt />
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyBooking;

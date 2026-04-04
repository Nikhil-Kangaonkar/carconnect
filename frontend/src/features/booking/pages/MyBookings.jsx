import { useEffect } from "react";
import "./MyBookings.css";
import { FaTrashAlt, FaCalendarAlt } from "react-icons/fa";
import { MdOutlineDirectionsCar } from "react-icons/md";
import { useBooking } from "../../../context/BookingContext";

const API_BASE = "http://localhost:8080";

const toAbsoluteUrl = (url) => {
  if (!url) return url;
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  if (url.startsWith("/")) return `${API_BASE}${url}`;
  return `${API_BASE}/${url}`;
};

const fmtRupee = (n) =>
  `₹${Number(n ?? 0).toLocaleString("en-IN")}`;

const MyBooking = () => {
  const { bookings, removeBooking, loadBookings } = useBooking();

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  if (bookings.length === 0) {
    return (
      <div className="myBooking-empty">
        <MdOutlineDirectionsCar className="empty-icon" />
        <h2>No bookings yet</h2>
        <p>You haven't booked any cars. Start exploring and book your ride.</p>
      </div>
    );
  }

  return (
    <div className="my-bookings">
      <h1 className="myBooking-title">My Bookings</h1>

      <div className="myBooking-list">
        {bookings.map((booking) => {
          const car = booking.car || {};
          const isRent = booking.type === "RENT";

          const imageUrl = toAbsoluteUrl(car.imageUrl);
          const name = car.name || "Car";
          const typeLabel = isRent ? "Rental" : "Purchase";
          const priceLabel = isRent
            ? `${car.rentPrice || booking.totalPrice} / day`
            : booking.totalPrice;

          const dateLabel = isRent
            ? `${booking.startDate} → ${booking.endDate}`
            : booking.startDate || booking.endDate || "";

          return (
            <div className="myBooking-card" key={booking.id}>
              <div className="myBooking-image">
                {imageUrl ? (
                  <img src={imageUrl} alt={name} />
                ) : (
                  <div className="no-image">No Image</div>
                )}
              </div>

              <div className="myBooking-info">
                <h3>{name}</h3>
                <p className="myBooking-type">{typeLabel}</p>

                <div className="myBooking-meta">
                  <span>
                    <FaCalendarAlt />
                    {dateLabel}
                  </span>
                  <span>{priceLabel}</span>
                </div>
              </div>

              <button
                className="remove-btn"
                onClick={() => removeBooking(booking.id)}
              >
                <FaTrashAlt />
                Remove
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MyBooking;

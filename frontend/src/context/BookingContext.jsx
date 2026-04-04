// context/BookingContext.jsx
import { createContext, useContext, useEffect, useState, useCallback } from "react";
import axios from "axios";

const BookingContext = createContext();
const API_BASE = "http://localhost:8080";

export const BookingProvider = ({ children }) => {
  const [bookings, setBookings] = useState([]);

  const loadBookings = useCallback(async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setBookings([]);
      return;
    }

    try {
      const res = await axios.get(`${API_BASE}/api/bookings/my`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setBookings(res.data || []);
    } catch (err) {
      console.error("Failed to load bookings", err);
      setBookings([]);
    }
  }, []);

  useEffect(() => {
    loadBookings();

    const onAuth = () => loadBookings();
    window.addEventListener("carconnect-auth-change", onAuth);

    return () => {
      window.removeEventListener("carconnect-auth-change", onAuth);
    };
  }, [loadBookings]);

  const addLocalBooking = (booking) => {
    setBookings((prev) => [...prev, booking]);
  };

  const removeBooking = (id) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
  };

  return (
    <BookingContext.Provider
      value={{ bookings, addLocalBooking, removeBooking, loadBookings }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => useContext(BookingContext);

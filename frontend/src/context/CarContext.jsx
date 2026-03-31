// context/CarContext.jsx
import { createContext, useState, useEffect } from "react";
import axios from "axios";

const API_BASE = "http://localhost:8080";

const toAbsoluteUrl = (url) => {
  if (!url) return url;
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  if (url.startsWith("/")) return `${API_BASE}${url}`;
  return `${API_BASE}/${url}`;
};

export const CarContext = createContext();

export const CarProvider = ({ children }) => {
  const [cars, setCars] = useState([]);

  useEffect(() => {
    let active = true;

    const fetchCars = async (token) => {
      try {
        const res = await axios.get(
          "http://localhost:8080/api/cars/available",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        // Backend already returns only Approved + available cars,
        // so we just map everything we receive.
        const mapped = (res.data || []).map((c) => {
          const listingType = c.listingType || "";
          const type =
            listingType === "sell"
              ? "Buy"
              : listingType === "rent"
              ? "Rent"
              : "Rent or Buy";

          const ownerType = listingType === "sell" ? "buy" : "rent";

          const canRent = listingType === "rent" || listingType === "both";
          const price = canRent ? c.rentPrice : c.price;

          return {
            id: c.id,
            brand: c.brand,
            name: c.name,
            type,
            listingType,
            transmission: c.transmission,
            fuel: c.fuel,
            seats: c.seats,
            model: c.model,
            year: c.year,
            registration: c.registration,
            description: c.description,
            city: c.city,
            state: c.state,
            location: [c.city, c.state].filter(Boolean).join(", "),
            mileage: c.model || (c.year ? `${c.year} Model` : ""),
            price: Number(price || 0),
            image: toAbsoluteUrl(c.imageUrl),
            ownerType,
            canRent,
            isNew: false,
          };
        });

        if (active) setCars(mapped);
      } catch (err) {
        console.error("Failed to load available cars", err);
        if (active) setCars([]);
      }
    };

    const initialToken = localStorage.getItem("token");
    if (initialToken) {
      fetchCars(initialToken);
      return () => {
        active = false;
      };
    }

    // If user logs in after initial render, token appears later.
    // Poll briefly until token exists, then fetch once.
    const interval = setInterval(() => {
      const token = localStorage.getItem("token");
      if (!token) return;
      clearInterval(interval);
      fetchCars(token);
    }, 500);

    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  return <CarContext.Provider value={{ cars }}>{children}</CarContext.Provider>;
};

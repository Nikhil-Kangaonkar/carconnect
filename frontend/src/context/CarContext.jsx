// context/CarContext.jsx
import { createContext, useState, useEffect, useCallback } from "react";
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

  const refreshCars = useCallback(async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setCars([]);
      return;
    }
    try {
      const res = await axios.get(`${API_BASE}/api/cars/available`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const mapped = (res.data || []).map((c) => {
        const raw = (c.listingType || "").trim().toLowerCase();
        const listingType = raw === "both" ? "rent" : raw;
        const type = listingType === "sell" ? "Buy" : "Rent";
        const ownerType = listingType === "sell" ? "buy" : "rent";
        const canRent = listingType === "rent";
        const price = canRent
          ? Number(c.rentPrice ?? 0)
          : Number(c.price ?? 0);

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
          price,
          image: toAbsoluteUrl(c.imageUrl),
          ownerType,
          canRent,
          isNew: false,
        };
      });

      setCars(mapped);
    } catch (err) {
      console.error("Failed to load available cars", err);
      setCars([]);
    }
  }, []);

  useEffect(() => {
    let intervalId;

    const tryLoad = () => {
      const t = localStorage.getItem("token");
      if (t) {
        refreshCars();
        return true;
      }
      return false;
    };

    if (!tryLoad()) {
      intervalId = setInterval(() => {
        if (tryLoad() && intervalId) clearInterval(intervalId);
      }, 500);
    }

    const onAuth = () => refreshCars();
    const onCars = () => refreshCars();
    window.addEventListener("carconnect-auth-change", onAuth);
    window.addEventListener("carconnect-cars-updated", onCars);

    return () => {
      if (intervalId) clearInterval(intervalId);
      window.removeEventListener("carconnect-auth-change", onAuth);
      window.removeEventListener("carconnect-cars-updated", onCars);
    };
  }, [refreshCars]);

  return (
    <CarContext.Provider value={{ cars, refreshCars }}>
      {children}
    </CarContext.Provider>
  );
};

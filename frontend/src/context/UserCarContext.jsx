// context/UserCarContext.jsx
import { createContext, useState } from "react";

export const UserCarContext = createContext();

export const UserCarProvider = ({ children }) => {
  const [userCars, setUserCars] = useState([]);

  const setCars = (cars) => {
    if (Array.isArray(cars)) {
      setUserCars(cars);
    } else if (cars) {
      setUserCars([cars]);
    } else {
      setUserCars([]);
    }
  };

  const addCar = (car) => {
    setUserCars((prev) => [...prev, car]);
  };

  const updateCar = (index, updatedCar) => {
    setUserCars((prev) =>
      prev.map((car, i) => (i === index ? updatedCar : car))
    );
  };

  const deleteCar = (index) => {
    setUserCars((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <UserCarContext.Provider
      value={{ userCars, addCar, updateCar, deleteCar, setCars }}
    >
      {children}
    </UserCarContext.Provider>
  );
};

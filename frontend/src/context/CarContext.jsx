// context/CarContext.jsx
import { createContext, useState, useEffect } from "react";

export const CarContext = createContext();

export const CarProvider = ({ children }) => {
  const [cars, setCars] = useState([]);

  useEffect(() => {
    // Fetch from API or use mock data
    const data = [
      {
        id: 1,
        name: "Tesla Model S",
        type: "Electric Sedan",
        transmission: "Automatic",
        fuel: "Electric",
        seats: 5,
        mileage: "15 km/l",
        price: 120,
        image: "https://i.pinimg.com/1200x/78/01/de/7801dee896fef0fa01020d95aa458b31.jpg",
        ownerType: "rent",
        isNew: true,
      },
      {
        id: 2,
        name: "BMW X5",
        type: "SUV",
        transmission: "Automatic",
        fuel: "Petrol",
        seats: 5,
        mileage: "12 km/l",
        price: 150,
        image: "https://i.pinimg.com/736x/d9/5c/d0/d95cd04d85043401df2b957eeba934cd.jpg",
        ownerType: "buy",
        isNew: false,
      },
      {
        id: 3,
        name: "Audi A6",
        type: "Sedan",
        transmission: "Automatic",
        fuel: "Diesel",
        seats: 5,
        mileage: "14 km/l",
        price: 130,
        image: "https://i.pinimg.com/736x/f9/66/3b/f9663b615f85256d1656d6db174e7dd9.jpg",
        ownerType: "rent",
        isNew: true,
      },
      {
        id: 4,
        name: "Ford Mustang",
        type: "Coupe",
        transmission: "Manual",
        fuel: "Petrol",
        seats: 4,
        mileage: "10 km/l",
        price: 200,
        image: "https://i.pinimg.com/1200x/98/8e/99/988e99e2714bfda3185908429b61ccf7.jpg",
        ownerType: "buy",
        isNew: false,
      },
      {
        id: 5,
        name: "Mercedes-Benz GLE",
        type: "SUV",
        transmission: "Automatic",
        fuel: "Hybrid",
        seats: 5,
        mileage: "13 km/l",
        price: 180,
        image: "https://i.pinimg.com/736x/82/21/98/82219876656cca3c03e3c6b15c8475c7.jpg",
        ownerType: "rent",
        isNew: true,
      },
      {
        id: 6,
        name: "Honda Civic",
        type: "Sedan",
        transmission: "Automatic",
        fuel: "Petrol",
        seats: 5,
        mileage: "16 km/l",
        price: 90,
        image: "https://images.unsplash.com/photo-1617196034885-4c0e2d44d1a4",
        ownerType: "buy",
        isNew: false,
      },
    ];

    setCars(data);
  }, []);

  return <CarContext.Provider value={{ cars }}>{children}</CarContext.Provider>;
};

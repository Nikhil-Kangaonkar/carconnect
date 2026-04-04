import "./Cars.css";
import Search from "./Search";
import { useContext, useEffect, useMemo, useState } from "react";
import CarCard from "../../../components/common/CarCard/CarCard";
import { CarContext } from "../../../context/CarContext";

const Cars = () => {
  const { cars, refreshCars } = useContext(CarContext);
  const [query, setQuery] = useState("");

  useEffect(() => {
    refreshCars?.();
  }, [refreshCars]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return cars;

    return cars.filter((car) => {
      const fields = [
        car.brand,
        car.name,
        car.model,
        car.fuel,
        car.city,
        car.state,
        car.location,
        car.listingType,
        car.type,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return fields.includes(q);
    });
  }, [cars, query]);

  return (
    <main className="cars-page">
      <Search
        value={query}
        onChange={setQuery}
        onSubmit={() => {}}
      />

      <div className="cars-grid">
        {filtered.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>
    </main>
  );
};

export default Cars;

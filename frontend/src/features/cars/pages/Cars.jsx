import "./Cars.css";
import Search from "./Search";
import { useContext } from "react";
import CarCard from "../../../components/common/CarCard/CardCard";
import { CarContext } from "../../../context/CarContext";

const Cars = () => {
  const { cars } = useContext(CarContext);

  return (
    <main className="cars-page">
      <Search />

      <div className="cars-grid">
        {cars.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>
    </main>
  );
};

export default Cars;

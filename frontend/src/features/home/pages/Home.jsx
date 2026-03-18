
import { useContext } from "react";
import "./Home.css";
import FAQSection from "../components/FAQSection";
import AboutSection from "../components/AboutSection";
import { CarContext } from "../../../context/CarContext";
import CarCard from "../../../components/common/CarCard/CarCard";
import WelcomeHero from "../components/WelcomeHero";
import Services from "../components/Services";
import TrustSection from "../components/TrustSection";


const Home = () => {
  const { cars = [] } = useContext(CarContext) || {};
  const context = useContext(CarContext);
console.log("Context:", context);

  console.log("Home rendered");

  return (
    <div className="home-page">


      <WelcomeHero />

      <Services />

      
      <section className="featured-cars">
        <h2>Featured Cars</h2>

        <div className="cars-grid">
          {cars?.slice(0, 4)?.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      </section>

      <TrustSection />

      <FAQSection />

      <AboutSection />

    </div>
  );
};

export default Home;

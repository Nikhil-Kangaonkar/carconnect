import { Link } from "react-router-dom";
import "./WelcomeHero.css"

const WelcomeHero = () => {
  return (
    <section className="hero-section">
        <div className="hero-content">
          {/* Left: Greeting */}
          <div className="hero-text">
            <h1>
              Find Your Perfect Ride with <span>CarConnect</span>
            </h1>

            <p>
              Discover verified cars for rent or purchase. Seamless booking,
              trusted owners, and road-ready vehicles — all in one place.
            </p>

            <div className="hero-actions">
              <Link to="/cars" className="primary-btn">
                Explore Cars
              </Link>

              <Link to="/cars" className="secondary-btn">
                List Your Car
              </Link>
            </div>
          </div>

          {/* Right: Image */}
          <div className="hero-image">
            <img
              src="https://i.pinimg.com/736x/28/53/75/285375a6c0a8dedef4c8128c2ea47a90.jpg"
              alt="Road trip"
            />
          </div>
        </div>
      </section>
  )
}

export default WelcomeHero

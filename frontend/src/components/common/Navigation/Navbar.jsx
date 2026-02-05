import "./Navbar.css";
import { NavLink } from "react-router-dom";
import {
  FaCar,
  FaUserCircle,
  FaHome,
  FaPlusCircle,
  FaQuestionCircle,
  FaInfoCircle,
  FaTimes,
  FaBars,
  FaCalendarCheck,
} from "react-icons/fa";
import { useState } from "react";

const Navbar = () => {
  const menuOption = [
    { label: "Home", to: "/home", icon: <FaHome /> },
    { label: "Cars", to: "/cars", icon: <FaCar /> },
    { label: "My Bookings", to: "/my-bookings", icon: <FaCalendarCheck /> },
    { label: "List Your car", to: "/list-your-car", icon: <FaPlusCircle /> },
    { label: "Profile", to: "/profile", icon: <FaUserCircle /> },
  ];

  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setMobileMenuOpen(!isMobileMenuOpen);

  return (
    <nav className="nav-container">
      <div className="logo-container">
        <NavLink to="/home">
          <img
            src="https://i.pinimg.com/736x/dc/b3/cd/dcb3cdc7ef0a23a117c246b4ce093324.jpg"
            alt="logo"
            id="logo"
          />
        </NavLink>
        <p>CarConnect</p>
      </div>

      <button
        className="mobile-icon"
        onClick={toggleMobileMenu}
        aria-label="Toggle Menu"
      >
        {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
      </button>

      <div
        className={`menu ${isMobileMenuOpen ? "mobile-active" : ""}`}
        aria-label="Main Navigation"
      >
        <ul>
          {menuOption.map((item) => (
            <li key={item.label}>
              <NavLink
                to={item.to}
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                {item.icon}
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

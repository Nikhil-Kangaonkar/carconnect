import "./Footer.css";
import { Link } from "react-router-dom";

const Footer = () => {
  const quickLinks = [
    { label: "Home", to: "/home" },
    { label: "Browse Cars", to: "/cars" },
    { label: "List Your Car", to: "/list_a_car" },
    { label: "About", to: "/about" },
  ];

  const resources = [
    { label: "Help Center", to: "/home" },
    { label: "Terms of Service", to: "/home" },
    { label: "Privacy Policy", to: "/home" },
    { label: "Insurance", to: "/home" },
  ];

  const contactInfo = [
    { label: "1234 Luxury Drive, Karve Nagar", to: "/contact" },
    { label: "+91 01234 56789", to: "tel:+910123456789" },
    { label: "carconnect@gmail.com", to: "mailto:carconnect@gmail.com" },
  ];

  return (
    <footer className="footer">
      <div className="footer__about">
        <div className="footer__logo">
          <Link to="/home">
            <img
              src="https://i.pinimg.com/736x/dc/b3/cd/dcb3cdc7ef0a23a117c246b4ce093324.jpg"
              alt="CarConnect Logo"
            />
          </Link>
          <h2 className="footer__title">CarConnect</h2>
        </div>
        <p className="footer__description">
          A seamless car marketplace offering premium and everyday vehicles to
          buy, rent, or sell—all in one place.
        </p>
      </div>

      <nav className="footer__nav" aria-label="Quick Links">
        <h3>Quick Links</h3>
        <ul>
          {quickLinks.map((link) => (
            <li key={link.to}>
              <Link to={link.to}>{link.label}</Link>
            </li>
          ))}
        </ul>
      </nav>

      <nav className="footer__nav" aria-label="Resources">
        <h3>Resources</h3>
        <ul>
          {resources.map((link) => (
            <li key={link.label}>
              <Link to={link.to}>{link.label}</Link>
            </li>
          ))}
        </ul>
      </nav>

      <address className="footer__contact">
        <h3>Contact</h3>
        <ul>
          {contactInfo.map((item, index) => (
            <li key={index}>
              {item.to.startsWith("mailto:") || item.to.startsWith("tel:") ? (
                <a href={item.to}>{item.label}</a>
              ) : (
                <Link to={item.to}>{item.label}</Link>
              )}
            </li>
          ))}
        </ul>
      </address>

      <div className="footer__copyright">
        &copy; {new Date().getFullYear()} CarConnect. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;

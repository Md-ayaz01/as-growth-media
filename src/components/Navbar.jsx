import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import "../styles/navbar.css";
import logo from "../assets/logo.png";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Work From Home", path: "/affiliate" },
    { name: "Affiliate Webinar", path: "/webinar" },
    { name: "Instagram Webinar", path: "/webinar-landing" },
    { name: "Courses", path: "/CoursePage" },
    { name: "Contact", path: "/contact" },
  ];

  const handleLinkClick = () => {
    setIsOpen(false); // ✅ close mobile menu
  };

  return (
    <motion.nav
      className="navbar"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="navbar-container">
        {/* LOGO */}
        <Link to="/" onClick={handleLinkClick}>
          <img src={logo} alt="AS Growth Media" className="logo" />
        </Link>

        {/* LINKS */}
        <ul className={`nav-links ${isOpen ? "open" : ""}`}>
          {navLinks.map((link) => (
            <motion.li
              key={link.name}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className={location.pathname === link.path ? "active" : ""}
            >
              <Link to={link.path} onClick={handleLinkClick}>
                {link.name}
              </Link>
            </motion.li>
          ))}
        </ul>

        {/* HAMBURGER */}
        <div
          className={`hamburger ${isOpen ? "active" : ""}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </motion.nav>
  );
}

export default Navbar;

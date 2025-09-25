import React from "react";
import { Link } from "react-router-dom";
import "./App.css";
import heroImage from "./assets/doctor.jpg"; // Correct path inside src/assets

function Home() {
  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">Clinic Name</div>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="#services">Services</Link></li>
          <li><Link to="#contact">Contact</Link></li>
          <li><Link to="/appointment" className="appointment-btn">Appointment</Link></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="hero" style={{ backgroundImage: `url(${heroImage})` }}>
        <div className="hero-content">
          <h1>Welcome to Our Clinic</h1>
          <p>Providing the best healthcare services for you and your family.</p>
          <Link to="/appointment" className="hero-appointment-btn">Book Appointment</Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2025 Clinic Name. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Home;

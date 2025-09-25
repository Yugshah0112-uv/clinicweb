import React from "react";
import { Link } from "react-router-dom";
import "./App.css"; // Reuse the same CSS

function Services() {
  return (
    <div className="services-wrapper"> {/* Wrapper for layout */}
      {/* Navbar - Consistent with other pages */}
      <nav className="navbar">
        <div className="logo">MediCare Clinic</div>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/services" className="active">Services</Link></li> {/* Highlight active page */}
          <li><Link to="/contact">Contact</Link></li>
          <li><Link to="/appointment" className="appointment-btn">Book Appointment</Link></li>
        </ul>
      </nav>

      {/* Services Hero/Intro Section */}
      <section className="services-hero">
        <div className="container">
          <h1 className="services-title">Our Comprehensive Services</h1>
          <p className="services-subtitle">
            At MediCare Clinic, we offer a wide range of medical services tailored to your health needs. 
            Our experienced team uses state-of-the-art technology to provide quality care in a compassionate environment.
          </p>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="services-grid-section">
        <div className="container">
          <div className="services-grid">
            {/* Service Card 1 */}
            <div className="service-card">
              <div className="service-icon">🩺</div>
              <h3 className="service-title">General Checkups</h3>
              <p className="service-description">
                Routine health examinations, vital checks, and preventive screenings to keep you healthy year-round.
              </p>
              <Link to="/appointment" className="service-btn">Book Now</Link>
            </div>

            {/* Service Card 2 */}
            <div className="service-card">
              <div className="service-icon">🚑</div>
              <h3 className="service-title">Emergency Services</h3>
              <p className="service-description">
                24/7 emergency care for urgent medical needs, with rapid response and advanced life-support facilities.
              </p>
              <Link to="/appointment" className="service-btn">Book Now</Link>
            </div>

            {/* Service Card 3 */}
            <div className="service-card">
              <div className="service-icon">💉</div>
              <h3 className="service-title">Vaccinations & Immunizations</h3>
              <p className="service-description">
                Safe and effective vaccinations for all ages, including travel immunizations and flu shots.
              </p>
              <Link to="/appointment" className="service-btn">Book Now</Link>
            </div>

            {/* Service Card 4 */}
            <div className="service-card">
              <div className="service-icon">🧪</div>
              <h3 className="service-title">Laboratory Tests</h3>
              <p className="service-description">
                On-site lab services for blood work, urine analysis, and diagnostic testing with quick results.
              </p>
              <Link to="/appointment" className="service-btn">Book Now</Link>
            </div>

            {/* Service Card 5 */}
            <div className="service-card">
              <div className="service-icon">👨‍⚕️</div>
              <h3 className="service-title">Specialist Consultations</h3>
              <p className="service-description">
                Referrals to our network of specialists in cardiology, dermatology, pediatrics, and more.
              </p>
              <Link to="/appointment" className="service-btn">Book Now</Link>
            </div>

            {/* Service Card 6 */}
            <div className="service-card">
              <div className="service-icon">💊</div>
              <h3 className="service-title">Chronic Disease Management</h3>
              <p className="service-description">
                Personalized plans for diabetes, hypertension, and other ongoing conditions with regular monitoring.
              </p>
              <Link to="/appointment" className="service-btn">Book Now</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="cta-section">
        <div className="container">
          <h2 className="cta-title">Ready to Get Started?</h2>
          <p className="cta-subtitle">Schedule your appointment today and take the first step towards better health.</p>
          <Link to="/appointment" className="cta-btn">Book Appointment</Link>
        </div>
      </section>

      {/* Footer - Consistent */}
      <footer className="footer">
        <div className="footer-bottom">
          <p>&copy; 2025 MediCare Clinic. All rights reserved. | Designed for your health journey.</p>
        </div>
      </footer>
    </div>
  );
}

export default Services;

import React from "react";
import { Link } from "react-router-dom";
import doctorImage from "./assets/doctor.jpg"; // Ensure this file exists in src/assets/
import "./App.css"; // Reuse existing CSS

function About() {
  return (
    <div className="about-wrapper">
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">MediCare Clinic</div>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about" className="active">About</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          <li><Link to="/appointment" className="appointment-btn">Book Appointment</Link></li>
        </ul>
      </nav>

      {/* About Section */}
      <div className="about-container">
        <h1>About Our Chief Doctor</h1>
        <img 
          src={doctorImage} 
          alt="Dr. John Doe - Chief Physician" 
          className="doctor-img"
        />
        <h2 className="doctor-name">Dr. John Doe</h2>
        <p className="doctor-para">
          Dr. John Doe is a highly experienced and compassionate physician with over 15 years of experience
          in internal medicine and patient care. He specializes in preventive medicine, chronic disease 
          management, and personalized healthcare plans. Dr. Doe is committed to providing top-notch 
          medical services to ensure the health and wellbeing of all patients.
        </p>
        <div className="doctor-details">
          <p><strong>Education:</strong> MD, Harvard Medical School</p>
          <p><strong>Experience:</strong> 15+ years in healthcare</p>
          <p><strong>Specialization:</strong> Internal Medicine, Preventive Care</p>
          <p><strong>Languages:</strong> English, Spanish</p>
        </div>
        <p className="doctor-para">
          Dr. John Doe believes in building strong patient-doctor relationships and dedicates time to 
          understand each patient’s unique needs. His compassionate approach and medical expertise 
          have earned him recognition and trust in the community.
        </p>
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-bottom">
          <p>&copy; 2025 MediCare Clinic. All rights reserved. | Designed for your health journey.</p>
        </div>
      </footer>
    </div>
  );
}

export default About;

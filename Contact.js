import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./App.css"; // Reuse the same CSS

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here, you can integrate with a backend service (e.g., EmailJS)
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="contact-wrapper"> {/* Wrapper for layout */}
      {/* Navbar - Consistent with other pages */}
      <nav className="navbar">
        <div className="logo">MediCare Clinic</div>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/contact" className="active">Contact</Link></li>
          <li><Link to="/appointment" className="appointment-btn">Book Appointment</Link></li>
        </ul>
      </nav>

      {/* Contact Hero/Intro Section */}
      <section className="contact-hero">
        <div className="container">
          <h1 className="contact-title">Get In Touch With Us</h1>
          <p className="contact-subtitle">
            We're here to help with your healthcare needs. Reach out via form, phone, or visit us today.
          </p>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="contact-info-section">
        <div className="container">
          <div className="contact-info-grid">
            {/* Address Card */}
            <div className="contact-card">
              <div className="contact-icon">📍</div>
              <h3 className="contact-card-title">Our Address</h3>
              <p className="contact-card-text">123 Health Street, Wellness City, HC 12345</p>
            </div>

            {/* Phone Card */}
            <div className="contact-card">
              <div className="contact-icon">📞</div>
              <h3 className="contact-card-title">Phone</h3>
              <p className="contact-card-text">
                <a href="tel:+1234567890" className="contact-link">+1 (234) 567-8900</a>
              </p>
            </div>

            {/* Email Card */}
            <div className="contact-card">
              <div className="contact-icon">✉️</div>
              <h3 className="contact-card-title">Email</h3>
              <p className="contact-card-text">
                <a href="mailto:info@medicareclinic.com" className="contact-link">info@medicareclinic.com</a>
              </p>
            </div>

            {/* Hours Card */}
            <div className="contact-card">
              <div className="contact-icon">🕒</div>
              <h3 className="contact-card-title">Clinic Hours</h3>
              <p className="contact-card-text">
                Mon-Fri: 9AM - 6PM<br />
                Sat: 10AM - 4PM<br />
                Sun: Closed
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="contact-form-section">
        <div className="container">
          <h2 className="contact-form-title">Send Us a Message</h2>
          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
            <button type="submit" className="contact-submit-btn">Send Message</button>
          </form>
        </div>
      </section>

      {/* Map Section */}
      <section className="contact-map-section">
        <div className="container">
          <h2 className="contact-map-title">Find Us on the Map</h2>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.142347!2d-73.987319!3d40.758896!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQ1JzMyLjQiTiA3M8KwNTknMTYuMiJX!5e0!3m2!1sen!2sus!4v1630000000000" // Replace with your clinic's embed URL
            width="100%"
            height="400"
            style={{ border: 0, borderRadius: '15px' }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Clinic Location Map"
          ></iframe>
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

export default Contact;

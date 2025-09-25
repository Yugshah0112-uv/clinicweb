import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./App.css";

function Appointment() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (!formData.name || !formData.email || !formData.phone) {
      setError("Please fill in all required fields.");
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:5000/appointments",
        formData,
        { headers: { "Content-Type": "application/json" } }
      );

      if (response.data.success) {
        // Get existing appointments from localStorage
        const existingAppointments = JSON.parse(localStorage.getItem("appointments")) || [];
        // Add new appointment
        const newAppointments = [...existingAppointments, formData];
        // Save back to localStorage
        localStorage.setItem("appointments", JSON.stringify(newAppointments));

        setFormData({ name: "", email: "", phone: "", date: "", time: "" });
        navigate("/appointments-list");
      } else {
        setError(response.data.message || "Failed to book appointment.");
      }
    } catch (err) {
      console.error("Backend error:", err.response || err.message);
      setError(err.response?.data?.message || "Error saving appointment.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="appointment-container">
      <h2>Book Your Appointment</h2>
      <form onSubmit={handleSubmit} className="appointment-form">
        <input name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
        <input name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required />
        <input type="date" name="date" value={formData.date} onChange={handleChange} required />
        <input type="time" name="time" value={formData.time} onChange={handleChange} required />
        <button type="submit" disabled={loading}>{loading ? "Booking..." : "Book Appointment"}</button>
      </form>
      {error && <p className="error-message">{error}</p>}
    </div>
  );
}

export default Appointment;

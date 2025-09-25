import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./Home";
import About from "./About";
import Services from "./Services";
import Contact from "./Contact";
import Appointment from "./Appointment";
import AppointmentList from "./AppointmentList";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
         <Route path="/appointment" element={<Appointment />} />
        <Route path="/appointments-list" element={<AppointmentList />} />
      </Routes>
    </Router>
  );
}

export default App;

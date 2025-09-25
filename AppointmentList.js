import React, { useEffect, useState } from "react";
import "./App.css";

function AppointmentsList() {
  const [appointments, setAppointments] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [editForm, setEditForm] = useState({});

  useEffect(() => {
    const storedAppointments = JSON.parse(localStorage.getItem("appointments")) || [];
    setAppointments(storedAppointments);
  }, []);

  const handleEdit = (index) => {
    setEditingIndex(index);
    setEditForm({ ...appointments[index] });
  };

  const handleChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleUpdate = (index) => {
    const updatedAppointments = [...appointments];
    updatedAppointments[index] = editForm;
    setAppointments(updatedAppointments);
    localStorage.setItem("appointments", JSON.stringify(updatedAppointments));
    setEditingIndex(null);
  };

  return (
    <div className="appointments-list-container">
      <h2>Appointments List</h2>
      {appointments.length > 0 ? (
        <table className="appointments-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Date</th>
              <th>Time</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((appointment, index) => (
              <tr key={index}>
                <td>
                  {editingIndex === index ? (
                    <input name="name" value={editForm.name} onChange={handleChange} />
                  ) : (
                    appointment.name
                  )}
                </td>
                <td>
                  {editingIndex === index ? (
                    <input name="email" value={editForm.email} onChange={handleChange} />
                  ) : (
                    appointment.email
                  )}
                </td>
                <td>
                  {editingIndex === index ? (
                    <input name="phone" value={editForm.phone} onChange={handleChange} />
                  ) : (
                    appointment.phone
                  )}
                </td>
                <td>
                  {editingIndex === index ? (
                    <input type="date" name="date" value={editForm.date} onChange={handleChange} />
                  ) : (
                    appointment.date
                  )}
                </td>
                <td>
                  {editingIndex === index ? (
                    <input type="time" name="time" value={editForm.time} onChange={handleChange} />
                  ) : (
                    appointment.time
                  )}
                </td>
                <td>
                  {editingIndex === index ? (
                    <button className="update-btn" onClick={() => handleUpdate(index)}>Update</button>
                  ) : (
                    <button className="edit-btn" onClick={() => handleEdit(index)}>Edit</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No appointments yet.</p>
      )}
    </div>
  );
}

export default AppointmentsList;

import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import "./confirmation.css";

export default function Confirmation() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const service = state?.service;
  const [appointmentTime, setAppointmentTime] = useState("");
  const getLocalDateTime = () => {
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    return now.toISOString().slice(0, 16);
  };
  if (!service) return <p className="confirm-no-service">No service selected.</p>;
  const handleConfirm = (e) => {
    e.preventDefault();
    const booking = { serviceId: service._id || service.id, name: service.name, price: service.price, appointmentTime };
    navigate("/my-bookings", { state: { booking } });
  };
  return (
    <div className="confirm-page">
      <div className="confirm-card">
        <h3 className="confirm-title">{service.name}</h3>
        <p className="confirm-desc">{service.description}</p>
        <p className="confirm-price">${service.price}</p>
        <form className="confirm-form" onSubmit={handleConfirm}>
          <label className="datetime-label" htmlFor="appointment-time">Choose date &amp; time</label>
          <input id="appointment-time" type="datetime-local" className="confirm-input datetime-input" value={appointmentTime} min={getLocalDateTime()} onChange={(e) => setAppointmentTime(e.target.value)} required />
          <button type="submit" className="confirm-btn">Continue to Booking ✧</button>
        </form>
        <button type="button" className="confirm-btn back-btn" onClick={() => navigate("/services")}>↶ Back to Services</button>
      </div>
    </div>
  );
}

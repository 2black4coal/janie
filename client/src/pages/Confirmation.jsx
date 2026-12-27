import { useLocation, useNavigate } from "react-router-dom";
import { useState, useRef } from "react";
import "./confirmation.css";

export default function Confirmation() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const service = state?.service;
  const [appointmentTime, setAppointmentTime] = useState("");
  const pickerRef = useRef(null);

  const getLocalDateTime = () => {
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    return now.toISOString().slice(0, 16);
  };

  if (!service) {
    return (
      <div className="confirm-page">
        <div className="confirm-card">
          <p className="confirm-desc">No service selected.</p>
          <div className="confirm-back-wrap">
            <button type="button" className="confirm-btn" aria-label="Back to services" title="Back to services" onClick={() => navigate("/services")}>
              <span className="confirm-icon confirm-arrow">↶</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleConfirm = (e) => {
    e.preventDefault();
    if (!appointmentTime) { openPicker(); return; }
    const booking = {
      serviceId: service._id || service.id,
      name: service.name,
      price: service.price,
      appointmentTime,
    };
    navigate("/my-bookings", { state: { booking } });
  };

  const openPicker = () => {
    if (!pickerRef.current) return;
    try {
      if (pickerRef.current.showPicker) pickerRef.current.showPicker();
      else { pickerRef.current.focus(); pickerRef.current.click(); }
    } catch { pickerRef.current.focus(); pickerRef.current.click(); }
  };

  return (
    <div className="confirm-page">
      <div className="confirm-card">
        <h3 className="confirm-title">{service.name}</h3>
        <p className="confirm-desc">{service.description}</p>
        <form className="confirm-form" onSubmit={handleConfirm}>
          <div className="confirm-picker-wrap">
            <input ref={pickerRef} type="datetime-local" className="confirm-input" aria-label="Choose date and time" title="Choose date and time" value={appointmentTime} min={getLocalDateTime()} onChange={(e) => setAppointmentTime(e.target.value)} required />
            <span className="confirm-picker-icon" role="button" aria-label="Choose date and time" title="Choose date and time" onClick={openPicker}>♡</span>
          </div>
          {appointmentTime && (<p className="confirm-chosen-date">{new Date(appointmentTime).toLocaleString([], { dateStyle: "medium", timeStyle: "short" })}</p>)}
          <div className="confirm-actions">
            <button type="submit" className="confirm-btn" aria-label="Continue to booking" title="Continue to booking">
              <span className="confirm-icon confirm-diamond">✧</span>
            </button>
          </div>
        </form>
        <div className="confirm-back-wrap">
          <button type="button" className="confirm-btn" aria-label="Back to services" title="Back to services" onClick={() => navigate("/services")}>
            <span className="confirm-icon confirm-arrow">↶</span>
          </button>
        </div>
      </div>
    </div>
  );
}

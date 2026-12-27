"use client";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "./checkOut.css";

export default function CheckOut() {
  const navigate = useNavigate();
  const [bookings] = useState(() => { try { return JSON.parse(localStorage.getItem("myBookings")) || []; } catch { return []; } });
  const total = bookings.reduce((sum, b) => sum + Number(b.price || 0), 0);
  const [submitting, setSubmitting] = useState(false);
  async function handleSubmit(e) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    try {
      const formData = new FormData(e.target);
      const payload = { email: formData.get("email"), fullName: formData.get("fullName"), phone: formData.get("phone"), address: formData.get("address"), city: formData.get("city"), state: formData.get("state"), zip: formData.get("zip"), notes: formData.get("notes"), total: total.toFixed(2), services: JSON.stringify(bookings), bookings };
      const res = await fetch("/api/create-checkout-session", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.url) { alert(data.error || "Failed to start Stripe payment"); setSubmitting(false); return; }
      window.location.href = data.url;
    } catch (err) { console.error(err); alert("Something went wrong while submitting your booking. Please try again."); setSubmitting(false); }
  }
  return (
    <div className="checkout-page">
      {bookings.length === 0 ? (
        <div className="empty-state"><p>You have no bookings.</p><button className="add-service-btn" aria-label="Add a service" title="Add a service" onClick={() => navigate("/services")}>+</button></div>
      ) : (
        <div className="checkout-card">
          <table className="booking-table"><thead><tr><th>Service</th><th>Date</th><th>Price</th></tr></thead><tbody>{bookings.map((b, index) => (<tr key={index}><td>{b.name}</td><td>{new Date(b.appointmentTime).toLocaleString()}</td><td>${Number(b.price).toFixed(2)}</td></tr>))}</tbody></table>
          <div className="total-section"><h3>Total</h3><p>${total.toFixed(2)}</p></div>
          <form className="intake-form" onSubmit={handleSubmit}>
            <input type="text" name="fullName" placeholder="Full Name" autoComplete="name" required />
            <input type="email" name="email" placeholder="Email Address" autoComplete="email" required />
            <input type="tel" name="phone" placeholder="Phone Number" autoComplete="tel" required />
            <div className="address-row">
              <input type="text" name="address" placeholder="Address" autoComplete="street-address" required />
              <input type="text" name="city" placeholder="City" autoComplete="address-level2" required />
              <input type="text" name="state" placeholder="ST" autoComplete="address-level1" required maxLength={2} autoCapitalize="characters" autoCorrect="off" className="state-input" onChange={(e) => { e.target.value = e.target.value.toUpperCase(); }} />
              <input type="text" name="zip" placeholder="ZIP" autoComplete="postal-code" required maxLength={5} pattern="\d{5}" inputMode="numeric" onChange={(e) => { e.target.value = e.target.value.replace(/\D/g, ""); }} />
            </div>
            <textarea name="notes" placeholder="Notes (optional)" />
            <button type="submit" className="services-home-btn" aria-label="Continue to Stripe payment" title="Continue to Stripe payment" disabled={submitting}>⟡</button>
          </form>
          <div className="add-service-container"><button className="add-service-btn" aria-label="Add another service" title="Add another service" onClick={() => navigate("/services")}>+</button></div>
        </div>
      )}
    </div>
  );
}

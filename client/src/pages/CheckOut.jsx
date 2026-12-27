import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "./checkOut.css";

export default function CheckOut() {
  const navigate = useNavigate();
  const [bookings] = useState(() => JSON.parse(localStorage.getItem("myBookings")) || []);
  const total = bookings.reduce((sum, b) => sum + Number(b.price), 0);
  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const formData = new FormData(e.target);
      const payload = { email: formData.get("email"), fullName: formData.get("fullName"), phone: formData.get("phone"), address: formData.get("address"), city: formData.get("city"), state: formData.get("state"), zip: formData.get("zip"), notes: formData.get("notes"), total: total.toFixed(2), services: JSON.stringify(bookings), bookings };
      const res = await fetch("/api/create-checkout-session", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const data = await res.json();
      if (!res.ok) { alert(data.error || "Failed to start Stripe payment"); return; }
      window.location.href = data.url;
    } catch (err) { alert("Something went wrong while submitting your booking. Please try again."); }
  }
  return (
    <div className="checkout-page">
      <h1 className="checkout-heading">Checkout</h1>
      {bookings.length === 0 ? (
        <div className="empty-state"><p>You have no bookings.</p><button className="add-service-btn" onClick={() => navigate("/services")}>+ Add a Service</button></div>
      ) : (
        <div className="checkout-card">
          <table className="booking-table"><thead><tr><th>Service</th><th>Date</th><th>Price</th></tr></thead><tbody>{bookings.map((b, index) => (<tr key={index}><td>{b.name}</td><td>{new Date(b.appointmentTime).toLocaleString()}</td><td>${b.price}</td></tr>))}</tbody></table>
          <div className="total-section"><h3>Total</h3><p>${total.toFixed(2)}</p></div>
          <form className="intake-form" onSubmit={handleSubmit}>
            <label>Full Name<input type="text" name="fullName" placeholder="Full Name" autoComplete="name" required /></label>
            <label>Email Address<input type="email" name="email" placeholder="Email Address" autoComplete="email" required /></label>
            <label>Phone Number<input type="tel" name="phone" placeholder="Phone Number" autoComplete="tel" required /></label>
            <label>Address<input type="text" name="address" placeholder="Address" autoComplete="street-address" required /></label>
            <label>City<input type="text" name="city" placeholder="City" autoComplete="address-level2" required /></label>
            <label>State<input type="text" name="state" placeholder="ST" required maxLength={2} autoCapitalize="characters" className="state-input" onChange={(e) => { e.target.value = e.target.value.toUpperCase(); }} /></label>
            <label>ZIP<input type="text" name="zip" placeholder="ZIP" required maxLength={5} pattern="\d{5}" inputMode="numeric" onChange={(e) => { e.target.value = e.target.value.replace(/\D/g, ""); }} /></label>
            <label>Notes (optional)<textarea name="notes" placeholder="Notes (optional)" /></label>
            <button type="submit" className="services-home-btn checkout-pay-btn">Pay with Card ⟡</button>
          </form>
          <div className="add-service-container"><button className="add-service-btn" onClick={() => navigate("/services")}>+ Add Another Service</button></div>
        </div>
      )}
    </div>
  );
}

const PRICES = { "Deep Tissue Massage": 12000, "Aromatherapy": 9000, "Hot Stone Massage": 14000, "Female Hair‑Do": 8500, "Female Hair-Do": 8500, "Nail Care": 5500, "Infant Comfort Care": 7000 };
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return res.status(500).json({ error: "STRIPE_SECRET_KEY is not configured in Vercel" });
  const { bookings = [], email, fullName } = req.body || {};
  if (!Array.isArray(bookings) || bookings.length === 0) return res.status(400).json({ error: "No bookings" });
  const origin = req.headers.origin || "https://janie-care.vercel.app";
  const params = new URLSearchParams();
  params.set("mode", "payment");
  params.set("success_url", origin + "/checkout-success?session_id={CHECKOUT_SESSION_ID}");
  params.set("cancel_url", origin + "/checkout");
  if (email) params.set("customer_email", email);
  bookings.forEach((b, i) => {
    const amount = PRICES[b.name];
    if (!amount) throw new Error("Unknown service: " + b.name);
    params.set("line_items[" + i + "][quantity]", "1");
    params.set("line_items[" + i + "][price_data][currency]", "usd");
    params.set("line_items[" + i + "][price_data][unit_amount]", String(amount));
    params.set("line_items[" + i + "][price_data][product_data][name]", b.name + (b.appointmentTime ? " — " + new Date(b.appointmentTime).toLocaleString("en-US") : ""));
  });
  if (fullName) params.set("metadata[fullName]", String(fullName).slice(0, 200));
  params.set("metadata[bookings]", JSON.stringify(bookings).slice(0, 450));
  const r = await fetch("https://api.stripe.com/v1/checkout/sessions", { method: "POST", headers: { Authorization: "Bearer " + key, "Content-Type": "application/x-www-form-urlencoded" }, body: params });
  const data = await r.json();
  if (!r.ok) return res.status(502).json({ error: (data.error && data.error.message) || "Stripe error" });
  return res.status(200).json({ url: data.url, id: data.id });
}

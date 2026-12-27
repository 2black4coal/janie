import React, { Suspense, lazy } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import Home from "./pages/Home";
const Gallery = lazy(() => import("./pages/Gallery"));
const Now = lazy(() => import("./pages/Now"));
const Services = lazy(() => import("./pages/Services"));
const Confirmation = lazy(() => import("./pages/Confirmation"));
const MyBookings = lazy(() => import("./pages/MyBookings"));
const CheckOut = lazy(() => import("./pages/CheckOut"));
const CheckoutSuccess = lazy(() => import("./pages/CheckoutSuccess"));
const Remember = lazy(() => import("./pages/Remember"));
ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/remember" element={<Remember />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/services" element={<Services />} />
        <Route path="/now" element={<Now />} />
        <Route path="/confirmation/:serviceId" element={<Confirmation />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/checkout" element={<CheckOut />} />
        <Route path="/checkout-success" element={<CheckoutSuccess />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </Suspense>
  </BrowserRouter>
);

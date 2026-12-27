import React from "react";
import { Link } from "react-router-dom";
export default function Remember() {
  return (
    <main style={{ minHeight: "100vh", background: "linear-gradient(180deg,#0b1622,#16283a)", color: "#f3ead9", display: "flex", alignItems: "center", justifyContent: "center", padding: "32px 18px", textAlign: "center", fontFamily: "Georgia, serif" }}>
      <div style={{ maxWidth: 620 }}>
        <p style={{ letterSpacing: 3, textTransform: "uppercase", fontSize: 12, opacity: 0.8 }}>In loving memory</p>
        <img src="/images/janie-marie-green.webp" alt="Janie Marie Green" width="320" height="320" loading="lazy" decoding="async" onError={(e) => { e.currentTarget.src = "https://cache.legacy.net/legacy/images/cobrands/wktv/photos/29624e53-7a0a-48b4-bfe3-9e8213228bd4.pngx?w=678&h=880&option=3"; }} style={{ width: "min(72vw,320px)", height: "auto", aspectRatio: "1", objectFit: "cover", borderRadius: "50%", border: "3px solid rgba(243,234,217,.65)", margin: "18px auto" }} />
        <h1 style={{ fontSize: "clamp(32px,7vw,52px)", margin: "8px 0 4px", fontWeight: 500 }}>Janie Marie Green</h1>
        <p style={{ fontStyle: "italic", margin: 0, opacity: 0.9 }}>“Green Bean”</p>
        <p style={{ letterSpacing: 2, margin: "14px 0" }}>September 20, 1981 – December 20, 2026</p>
        <p style={{ lineHeight: 1.8, fontSize: 18 }}>This place was built with love for Janie, and it will keep her name, her care, and her light here — always. Rain falls, and we remember her.</p>
        <blockquote style={{ lineHeight: 1.8, fontSize: 19, fontStyle: "italic", margin: "26px auto" }}>“We had a ring together, and I still have my ring.”<br /><span style={{ fontSize: 16 }}>— Francis</span></blockquote>
        <p><a href="https://www.legacy.com/us/obituaries/wktv/name/janie-green-obituary?id=63295581" target="_blank" rel="noreferrer" style={{ color: "#f3ead9" }}>Visit Janie’s funeral page</a></p>
        <p style={{ marginTop: 28 }}><Link to="/" style={{ color: "#cfe0ef", fontSize: 14 }}>← Back to Janie’s Care</Link></p>
      </div>
    </main>
  );
}

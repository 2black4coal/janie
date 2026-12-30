import { useMemo, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./home.css";
export default function Home() {
  const navigate = useNavigate();
  const audioRef = useRef(null);
  const drops = useMemo(() => Array.from({ length: 180 }, (_, i) => ({ x: (i * 37 % 100) / 100, delay: (i * 13 % 30) / 10 })), []);
  const splashes = useMemo(() => Array.from({ length: 35 }, (_, i) => (i * 53 % 100) / 100), []);
  const startRain = () => { const a = audioRef.current; if (a && !a.src) { a.src = "/sounds/rain-light.mp3"; a.play().catch(() => {}); } };
  return (
    <div className="home-page" onPointerDown={startRain} onClick={() => navigate("/gallery")}>
      <div className="cinema-frame">
        <div className="home-overlay"></div>
        <div className="rain">{drops.map((d, i) => (<span key={i} className="drop" style={{ "--x": d.x, "--delay": d.delay }} />))}</div>
        <div className="splashes">{splashes.map((x, i) => (<span key={i} className="splash" style={{ "--x": x }} />))}</div>
        <div className="lightning"></div>
        <picture><img src="/images/media-generation-create-a-phone-front-page-samp-0-d936df35-df93-4ade-a64d-cfc4d8c53747.webp?v=jenny2" alt="Rain falling on a mother and child - Janie's Care" className="hero-image" fetchPriority="high" decoding="async" /></picture><div className="hero-title">Janie's Care</div>
        <div className="memorial-pill" onClick={(e) => e.stopPropagation()} style={{ position: "absolute", left: "50%", bottom: "14%", transform: "translateX(-50%)", zIndex: 5, textAlign: "center", color: "#f3ead9", background: "rgba(3,8,18,0.28)", border: "1px solid rgba(212,175,55,0.9)", padding: "8px 18px", borderRadius: 999, backdropFilter: "blur(4px)", fontFamily: "Georgia, serif", whiteSpace: "nowrap" }}>
          <div style={{ fontSize: 14, letterSpacing: 1 }}>In loving memory of Janie Marie Green</div>
          <Link to="/remember" style={{ color: "#cfe0ef", fontSize: 13 }}>Remembering Janie</Link>
        </div>
      </div>
      <audio ref={audioRef} loop preload="none" />
    </div>
  );
}

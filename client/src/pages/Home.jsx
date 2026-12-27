import { useMemo, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./home.css";
export default function Home() {
  const navigate = useNavigate();
  const audioRef = useRef(null);
  const drops = useMemo(() => Array.from({ length: 70 }, (_, i) => ({ x: (i * 37 % 100) / 100, delay: (i * 13 % 30) / 10 })), []);
  const splashes = useMemo(() => Array.from({ length: 14 }, (_, i) => (i * 53 % 100) / 100), []);
  const startRain = () => { const a = audioRef.current; if (a && !a.src) { a.src = "/sounds/rain-light.mp3"; a.play().catch(() => {}); } };
  return (
    <div className="home-page" onPointerDown={startRain} onClick={() => navigate("/gallery")}>
      <div className="cinema-frame">
        <div className="home-overlay"></div>
        <div className="rain">{drops.map((d, i) => (<span key={i} className="drop" style={{ "--x": d.x, "--delay": d.delay }} />))}</div>
        <div className="splashes">{splashes.map((x, i) => (<span key={i} className="splash" style={{ "--x": x }} />))}</div>
        <div className="lightning"></div>
        <picture>
          <source type="image/webp" srcSet="/images/rain2-900.webp 900w, /images/rain2.webp 1600w" sizes="100vw" />
          <img src="/images/rain2.png" alt="Rain falling on a mother and child — Janie's Care" className="hero-image" fetchPriority="high" decoding="async" />
        </picture>
        <div onClick={(e) => e.stopPropagation()} style={{ position: "absolute", left: "50%", bottom: "3.5%", transform: "translateX(-50%)", zIndex: 5, textAlign: "center", color: "#f3ead9", background: "rgba(8,18,28,.55)", padding: "8px 18px", borderRadius: 999, backdropFilter: "blur(4px)", fontFamily: "Georgia, serif", whiteSpace: "nowrap" }}>
          <div style={{ fontSize: 14, letterSpacing: 1 }}>In loving memory of Janie Marie Green</div>
          <Link to="/remember" style={{ color: "#cfe0ef", fontSize: 13 }}>Remembering Janie</Link>
        </div>
      </div>
      <audio ref={audioRef} loop preload="none" />
    </div>
  );
}

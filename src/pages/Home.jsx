import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Filters from "../components/Filters.jsx";
import Fleet from "../components/Fleet.jsx";
import { About } from "./Other.jsx";
import Contact from "./Contact.jsx";
import { THEMES, CARS, bg } from "../data.js";

const SLIDES = ["03/Photo_101-500x704.jpg", "03/circuit1.jpg", "03/circuit2.jpg", "03/circuit4.jpg"];

function Hero({ children }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((i + 1) % SLIDES.length), 5000);
    return () => clearTimeout(t);
  }, [i]);
  return (
    <div className="hero">
      {SLIDES.map((img, n) => <div key={img} className={n === i ? "slide on" : "slide"} style={bg(img)} aria-hidden="true" />)}
      <div className="hero-content">
        <h1>Madagascar, à votre rythme</h1>
        <p>Circuits, navette et location de véhicules avec une équipe malgache.</p>
        {children}
        <div className="dots">
          {SLIDES.map((img, n) => <button key={img} type="button" className={n === i ? "on" : ""} aria-label={`Image ${n + 1}`} aria-current={n === i} onClick={() => setI(n)} />)}
        </div>
      </div>
    </div>
  );
}

function Themes() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); io.disconnect(); }
    }, { threshold: 0.1 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <section>
      <h2>Choisissez votre façon de voyager</h2>
      <div ref={ref} className={seen ? "grid themes seen" : "grid themes"}>
        {THEMES.map(([t, text, img], n) => (
          <Link className="theme" style={{ "--delay": `${n * 120}ms` }} key={t} to={`/circuits?${new URLSearchParams({ theme: t })}`}>
            <span className="photo" style={bg(img)} aria-hidden="true" />
            <h3>{t}</h3><span className="desc">{text}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  const [f, setF] = useState({ theme: "", region: "" });
  const navigate = useNavigate();
  return (
    <>
      <Hero>
        <div className="search">
          <Filters {...f} onChange={(theme, region) => setF({ theme, region })} />
          <button className="btn" onClick={() => navigate(`/circuits?${new URLSearchParams(f)}`)}>Trouver mon circuit</button>
          <Link className="btn ghost" to="/circuits">Découvrir nos circuits</Link>
        </div>
      </Hero>
      <About />
      <Contact />
      <Themes />
      <section className="alt">
        <h2>Navette des Tsingy</h2>
        <p>Liaison Morondava, Bekopaka, Morondava.</p>
        <Link className="btn" to="/contact?sujet=Navette%20Tsingy">Réserver la navette</Link>
      </section>
      <section><h2>Nos véhicules</h2><Fleet cars={CARS.slice(1, 4)} /></section>
    </>
  );
}

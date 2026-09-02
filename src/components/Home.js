import { useEffect, useRef, useState } from "react";
import "../styles/Home.css";
import choco from "../assets/choco.png";

const MARQUEE_ITEMS = [
  "🍫 Handcrafted",
  "🏔️ Tian Shan",
  "🌿 100% Natural",
  "🍯 Mountain Honey",
  "🫐 Sea Buckthorn",
  "🌰 Cedar Nut",
  "❤️ Made in Kyrgyzstan",
  "✨ Small Batch",
];

const STATS = [
  { num: "100%", label: "Natural" },
  { num: "3+",   label: "Ingredients" },
  { num: "72%",  label: "Cacao" },
];

export default function Home() {
  const bgRef  = useRef(null);
  const imgRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (bgRef.current)
          bgRef.current.style.transform = `translateY(${y * 0.22}px)`;
        if (imgRef.current)
          imgRef.current.style.transform = `translateY(${y * 0.07}px)`;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const isTouch = useRef(
    typeof window !== "undefined" &&
      ("ontouchstart" in window || navigator.maxTouchPoints > 0)
  );

  const onMouseMove = (e) => {
    if (isTouch.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    setTilt({
      x: ((e.clientY - r.top)  / r.height - 0.5) * 9,
      y: ((e.clientX - r.left) / r.width  - 0.5) * -9,
    });
  };
  const onMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <section className="hero">
      <div className="hero__line" aria-hidden="true" />

      <div className="hero__bg" ref={bgRef} aria-hidden="true">
        <div className="hero__blob hero__blob--1" />
        <div className="hero__blob hero__blob--2" />
        <div className="hero__blob hero__blob--3" />
        <div className="hero__blob hero__blob--4" />
      </div>

      {/*
        ── DESKTOP: 2-column grid (eyebrow + title + desc + actions + pills + stats | image)
        ── MOBILE:  6 named grid areas stacked in this exact order:
             [title] → [image] → [eyebrow] → [desc] → [actions] → [pills] → [stats]

        Each element is placed into a named grid area so CSS can reorder
        them independently of DOM order without touching JavaScript.
        DOM order matches desktop reading order; CSS grid-area overrides for mobile.
      */}
      <div className="hero__inner">

        {/* AREA: eyebrow — desktop: top of left col · mobile: row 3 */}
        <span className="hero__eyebrow">
          <span className="hero__eyebrow-dot" />
          Kyrgyzstan · made with love
        </span>

        {/* AREA: title — desktop: left col row 2 · mobile: row 1 (first) */}
        <h1 className="hero__title">
          <span className="hero__title-line hero__title-line--1">Chocolate</span>
          <span className="hero__title-line hero__title-line--2">you can</span>
          <span className="hero__title-line hero__title-line--3"><em>feel</em></span>
        </h1>

        {/* AREA: desc — desktop: left col row 3 · mobile: row 4 */}
        <p className="hero__desc">
          Mountain honey, sea buckthorn and cedar from the Tian Shan —
          all in one bar. Handcrafted. Genuinely wild.
        </p>

        {/* AREA: actions — desktop: left col row 4 · mobile: row 5 */}
        <div className="hero__actions">
          <a href="/shop" className="hero__cta">
            <span className="hero__cta-label">Shop Now</span>
            <span className="hero__cta-icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </a>
          <a href="/about" className="hero__ghost">Our Story</a>
        </div>

        {/* AREA: pills — desktop: left col row 5 · mobile: row 6 */}
        <div className="hero__pills">
          <span className="hero__pill">🌿 Natural</span>
          <span className="hero__pill">🏔️ Tian Shan</span>
          <span className="hero__pill">✋ Handmade</span>
        </div>

        {/* AREA: stats — desktop: left col row 6 · mobile: row 7 */}
        <div className="hero__stats" aria-label="Product stats">
          {STATS.map((s, i) => (
            <div key={s.label} style={{ display: "contents" }}>
              <div className="hero__stat">
                <span className="hero__stat-num">{s.num}</span>
                <span className="hero__stat-label">{s.label}</span>
              </div>
              {i < STATS.length - 1 && (
                <div className="hero__stat-divider" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>

        {/* AREA: image — desktop: right col spans all rows · mobile: row 2 */}
        <div
          className="hero__right"
          onMouseMove={onMouseMove}
          onMouseLeave={onMouseLeave}
        >
          <div className="hero__bubble hero__bubble--1">
            <span className="hero__bubble-dot" />
            New Arrival
          </div>
          <div className="hero__bubble hero__bubble--2">🌿 100% Natural</div>
          <div className="hero__bubble hero__bubble--3">⭐ 5.0</div>

          <div
            className="hero__img-wrap"
            ref={imgRef}
            style={{
              transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              transition: tilt.x === 0
                ? "transform 0.8s ease"
                : "transform 0.1s ease",
            }}
          >
            <div className="hero__img-badge">
              <span>🏔️</span> Tian Shan, KG
            </div>

            <img
              src={choco}
              alt="Ala-Too Dark chocolate bar"
              className="hero__img"
              loading="eager"
              decoding="async"
            />

            <div className="hero__img-fade" aria-hidden="true" />

            <div className="hero__img-caption">
              <div className="hero__img-caption-left">
                <p className="hero__img-name">Ala-Too Dark</p>
                <p className="hero__img-sub">Cedar nut · 80 g · 72%</p>
              </div>
              <span className="hero__img-tag">Handcrafted</span>
            </div>
          </div>
        </div>

      </div>

      <div className="hero__marquee" aria-hidden="true">
        <div className="hero__marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="hero__marquee-item">
              {item}
              <span className="hero__marquee-sep">·</span>
            </span>
          ))}
        </div>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <span className="hero__scroll-label">scroll</span>
        <span className="hero__scroll-mouse">
          <span className="hero__scroll-wheel" />
        </span>
      </div>
    </section>
  );
}
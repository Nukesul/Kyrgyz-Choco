import { useEffect, useRef, useState } from "react";
import "../styles/Home.css";

const MARQUEE_ITEMS = [
  "🍫 Handcrafted",
  "🏔️ Tian Shan",
  "🌿 100% Natural",
  "🍯 Mountain Honey",
  "🫐 Sea Buckthorn",
  "🌰 Cedar Nut",
  "❤️ Made with Love in Kyrgyzstan",
];

export default function Home() {
  const cardRef = useRef(null);
  const bgRef   = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // Parallax on scroll
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (bgRef.current)   bgRef.current.style.transform   = `translateY(${y * 0.28}px)`;
      if (cardRef.current) cardRef.current.style.transform = `translateY(${y * 0.1}px)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 3D tilt on mouse
  const onMouseMove = (e) => {
    const el = e.currentTarget.getBoundingClientRect();
    const x  = ((e.clientY - el.top)  / el.height - 0.5) * 14;
    const y  = ((e.clientX - el.left) / el.width  - 0.5) * -14;
    setTilt({ x, y });
  };
  const onMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <section className="hero">

      {/* ── Blobs ── */}
      <div className="hero__bg" ref={bgRef} aria-hidden="true">
        <div className="hero__blob hero__blob--1" />
        <div className="hero__blob hero__blob--2" />
        <div className="hero__blob hero__blob--3" />
      </div>

      {/* ── Main content ── */}
      <div className="hero__inner">

        {/* Left column */}
        <div className="hero__left">

          <span className="hero__eyebrow">
            <span className="hero__eyebrow-dot" />
            Kyrgyzstan · made with love
          </span>

          <h1 className="hero__title">
            <span className="hero__title-line hero__title-line--1">Chocolate</span>
            <span className="hero__title-line hero__title-line--2">you can</span>
            <span className="hero__title-line hero__title-line--3">
              <em>feel</em>
            </span>
          </h1>

          <p className="hero__desc">
            Mountain honey, sea buckthorn and cedar from the Tian Shan —
            all in one bar. Handcrafted. Genuinely wild.
          </p>

          <div className="hero__actions">
            <a href="/shop" className="hero__cta">
              <span>Shop Now</span>
              <span className="hero__cta-icon">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8"
                    strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
            </a>
            <a href="/about" className="hero__ghost">Our Story</a>
          </div>

          <div className="hero__pills">
            <span className="hero__pill">🌿 Natural</span>
            <span className="hero__pill">🏔️ Tian Shan</span>
            <span className="hero__pill">✋ Handmade</span>
          </div>

        </div>

        {/* Right column */}
        <div
          className="hero__right"
          onMouseMove={onMouseMove}
          onMouseLeave={onMouseLeave}
        >
          {/* Floating badges */}
          <div className="hero__bubble hero__bubble--1">
            <span className="hero__bubble-dot"/>
            New Arrival
          </div>
          <div className="hero__bubble hero__bubble--2">
            320 som
          </div>
          <div className="hero__bubble hero__bubble--3">
            ⭐ 5.0
          </div>

          {/* Card with 3D effect */}
          <div
            className="hero__card"
            ref={cardRef}
            style={{
              transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              transition: tilt.x === 0 ? "transform 0.6s ease" : "transform 0.1s ease",
            }}
          >
            {/* Product image — vertical portrait format */}
            <div className="hero__photo">
              <img
                className="hero__photo-img"
                src="./docs/choco.png"
                alt="Ala-Too Dark chocolate bar"
              />
              {/* Gradient overlay at bottom for smooth card-body blend */}
              <div className="hero__photo-fade" />
              {/* Shine */}
              <div className="hero__photo-shine" />
            </div>

            <div className="hero__card-body">
              <div className="hero__card-info">
                <p className="hero__card-name">Ala-Too Dark</p>
                <p className="hero__card-sub">with cedar nut · 80g</p>
              </div>
              <div className="hero__card-right">
                <p className="hero__card-price">320 <span>som</span></p>
                <button className="hero__card-btn" aria-label="Add to cart">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="2"
                      strokeLinecap="round"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Marquee ── */}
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

      {/* Scroll indicator */}
      <div className="hero__scroll" aria-hidden="true">
        <span className="hero__scroll-mouse">
          <span className="hero__scroll-wheel" />
        </span>
      </div>

    </section>
  );
}
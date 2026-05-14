import { useEffect, useRef } from "react";
import "../styles/About.css";

const VALUES = [
  { icon: "🏔️", label: "Тянь-Шань", sub: "Дикая природа" },
  { icon: "🍯", label: "Горный мёд", sub: "100% натуральный" },
  { icon: "✋", label: "Ручная работа", sub: "С душой" },
  { icon: "🌿", label: "Без добавок", sub: "Чистый состав" },
];

export default function About() {
  const sectionRef = useRef(null);
  const bgRef      = useRef(null);

  // Parallax on scroll — same logic as Home
  useEffect(() => {
    const onScroll = () => {
      if (bgRef.current)
        bgRef.current.style.transform = `translateY(${window.scrollY * 0.18}px)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Intersection observer — triggers .is-visible on each animated child
  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll(".about__animate");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("is-visible")),
      { threshold: 0.15 }
    );
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="about" ref={sectionRef}>

      {/* ── Blobs (mirrors Home palette) ── */}
      <div className="about__bg" ref={bgRef} aria-hidden="true">
        <div className="about__blob about__blob--1" />
        <div className="about__blob about__blob--2" />
        <div className="about__blob about__blob--3" />
      </div>

      {/* ── Kyrgyz ornament — top ── */}
      <div className="about__ornament about__ornament--top" aria-hidden="true">
        <svg width="100%" height="18" viewBox="0 0 400 18"
          preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="orn-top" x="0" y="0" width="40" height="18" patternUnits="userSpaceOnUse">
              <path d="M0 9 L10 2 L20 9 L30 2 L40 9" stroke="#D2B48C" strokeWidth="1.5"
                fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.6"/>
              <circle cx="20" cy="9" r="1.8" fill="#8B2E2E" opacity="0.28"/>
            </pattern>
          </defs>
          <rect width="100%" height="18" fill="url(#orn-top)"/>
        </svg>
      </div>

      {/* ── Main content ── */}
      <div className="about__inner">

        {/* LEFT — story */}
        <div className="about__left">

          <span className="about__eyebrow about__animate">
            <span className="about__eyebrow-dot" />
            Наша история · Kyrgyzstan
          </span>

          <h2 className="about__title about__animate about__animate--d1">
            Шоколад,{" "}
            <span className="about__title-block">рождённый</span>{" "}
            <em>горами</em>
          </h2>

          <p className="about__text about__animate about__animate--d2">
            Всё началось с одной идеи — создать шоколад, в котором живёт настоящий
            Кыргызстан. Тянь-Шань, аромат горных трав, сила кедра и сладость
            дикого мёда — мы собрали это в каждую плитку вручную.
          </p>

          <p className="about__text about__animate about__animate--d3">
            Мы не используем искусственных ароматизаторов — только местные
            ингредиенты, старинные рецепты и любовь к нашей земле.
            Каждая плитка — маленькое путешествие на высоту 3 000 метров.
          </p>

          <div className="about__signature about__animate about__animate--d4">
            <div className="about__sig-line" />
            <span>Основатели Ala-Too Chocolate</span>
          </div>

        </div>

        {/* RIGHT — mountain + value chips */}
        <div className="about__right">

          {/* Stylised Tian Shan peaks */}
          <div className="about__mountain about__animate about__animate--d1" aria-hidden="true">
            <svg viewBox="0 0 340 150" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 135 L55 65 L110 95 L175 35 L230 85 L295 48 L340 72 L340 150 L0 150Z"
                fill="#D2B48C" opacity="0.20"/>
              <path d="M20 148 L115 55 L158 80 L195 38 L255 82 L315 150Z"
                fill="#8B2E2E" opacity="0.13"/>
              {/* Snow */}
              <path d="M185 38 L195 20 L205 38 L199 35 L195 44 L191 35Z"
                fill="#FAF6F0" opacity="0.90"/>
              {/* Stars / dots */}
              <circle cx="55"  cy="25" r="1.6" fill="#D2B48C" opacity="0.55"/>
              <circle cx="285" cy="18" r="1.1" fill="#D2B48C" opacity="0.45"/>
              <circle cx="155" cy="12" r="2"   fill="#D2B48C" opacity="0.35"/>
            </svg>
          </div>

          {/* Value chips */}
          <div className="about__values">
            {VALUES.map((v, i) => (
              <div key={v.label}
                className={`about__val about__animate about__animate--d${i + 2}`}>
                <span className="about__val-icon">{v.icon}</span>
                <div>
                  <p className="about__val-label">{v.label}</p>
                  <p className="about__val-sub">{v.sub}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* ── Kyrgyz ornament — bottom ── */}
      <div className="about__ornament about__ornament--bottom" aria-hidden="true">
        <svg width="100%" height="18" viewBox="0 0 400 18"
          preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="orn-bot" x="0" y="0" width="40" height="18" patternUnits="userSpaceOnUse">
              <path d="M0 9 L10 16 L20 9 L30 16 L40 9" stroke="#D2B48C" strokeWidth="1.5"
                fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.6"/>
              <circle cx="20" cy="9" r="1.8" fill="#8B2E2E" opacity="0.28"/>
            </pattern>
          </defs>
          <rect width="100%" height="18" fill="url(#orn-bot)"/>
        </svg>
      </div>

    </section>
  );
}
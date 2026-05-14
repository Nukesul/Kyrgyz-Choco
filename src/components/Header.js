import { useEffect, useState, useRef } from "react";
import "../styles/Header.css";

function Header() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const touchStartY = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (menuOpen) return;
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 50);
      setHidden(currentScrollY > lastScrollY && currentScrollY > 80);
      setLastScrollY(currentScrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY, menuOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape" && menuOpen) setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen) {
      window.history.pushState({ menuOpen: true }, "");
      const handlePop = () => setMenuOpen(false);
      window.addEventListener("popstate", handlePop);
      return () => window.removeEventListener("popstate", handlePop);
    }
  }, [menuOpen]);

  const handleTouchStart = (e) => {
    touchStartY.current = e.touches[0].clientY;
  };
  const handleTouchEnd = (e) => {
    if (touchStartY.current === null) return;
    const diff = touchStartY.current - e.changedTouches[0].clientY;
    if (diff > 60) setMenuOpen(false);
    touchStartY.current = null;
  };

  const closeMenu = () => setMenuOpen(false);

  const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/shop", label: "Choco Shop" },
    { href: "/news", label: "News" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <>
      <header
        className={`header ${hidden ? "header--hidden" : ""} ${
          scrolled ? "header--scrolled" : ""
        } ${menuOpen ? "header--menu-open" : ""}`}
      >
        {/* Левая часть: лого картинка + текст */}
        <div className="header__brand">
          <div className={`logo-cutout ${scrolled || menuOpen ? "logo-cutout--hidden" : ""}`} />
          <span className={`logo ${scrolled ? "logo--hidden" : ""}`}>
            Kyrgyz Chocolate
          </span>
        </div>

        {/* Разделитель */}
        <div className="header__divider" />

        {/* Правая часть: ссылки */}
        <nav className="nav-links">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        {/* Бургер (только мобайл) */}
        <button
          className={`burger ${menuOpen ? "burger--open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </header>

      {/* Fullscreen меню */}
      <div
        className={`fullscreen-menu ${menuOpen ? "fullscreen-menu--open" : ""}`}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <button className="fullscreen-menu__close" onClick={closeMenu} aria-label="Close">
          <span /><span />
        </button>

        <div className="fullscreen-menu__inner">
          <nav className="fullscreen-menu__nav">
            {links.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                className="fullscreen-menu__link"
                style={{ animationDelay: menuOpen ? `${0.05 + i * 0.07}s` : "0s" }}
                onClick={closeMenu}
              >
                <span className="fullscreen-menu__num">0{i + 1}</span>
                <span className="fullscreen-menu__label">{link.label}</span>
                <span className="fullscreen-menu__arrow">→</span>
              </a>
            ))}
          </nav>

          <div className="fullscreen-menu__footer">
            <p className="fullscreen-menu__copy">© 2024 Kyrgyz Chocolate</p>
            <div className="fullscreen-menu__socials">
              <a href="#">Instagram</a>
              <a href="#">Facebook</a>
              <a href="#">WhatsApp</a>
            </div>
          </div>
        </div>

        <div className="fullscreen-menu__swipe-hint">
          <span>↑ свайп чтобы закрыть</span>
        </div>
      </div>
    </>
  );
}

export default Header;
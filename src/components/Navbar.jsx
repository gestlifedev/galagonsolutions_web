import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";

export default function Navbar({ openLegal }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    if (!isHome) setScrolled(true);
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  // Determine if navbar should be transparent or white
  const transparent = isHome && !scrolled && !open;

  const linkStyle = {
    background: "none",
    border: "none",
    fontSize: "13px",
    textTransform: "uppercase",
    letterSpacing: "0.1em",
    fontWeight: 500,
    cursor: "pointer",
    fontFamily: "inherit",
    padding: 0,
    color: transparent ? "rgba(255,255,255,0.9)" : "#1a2744",
    transition: "color 0.2s",
    textDecoration: "none",
  };

  const navLinks = [
    { label: "Home", to: "/" },
    { label: "About", to: "/about" },
    { label: "Services", to: "/services" },
    { label: "Contact", to: "/contact" },
  ];

  return (
    <nav style={{
      position: "fixed",
      top: 0, left: 0, right: 0,
      zIndex: 100,
      height: "80px",
      display: "flex",
      alignItems: "center",
      background: transparent ? "transparent" : "rgba(255,255,255,0.97)",
      backdropFilter: transparent ? "none" : "blur(10px)",
      boxShadow: transparent ? "none" : "0 1px 4px rgba(0,0,0,0.06)",
      transition: "all 0.3s ease",
    }}>
      <div style={{
        width: "100%",
        maxWidth: "1280px",
        margin: "0 auto",
        padding: "0 24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        <Link to="/" style={{ display: "flex", alignItems: "center", gap: "12px", textDecoration: "none" }}>
          <svg width="40" height="40" viewBox="0 0 44 44" fill="none">
            <rect width="44" height="44" rx="8" fill={transparent ? "rgba(255,255,255,0.12)" : "rgba(26,39,68,0.08)"}/>
            <rect width="44" height="44" rx="8" stroke={transparent ? "rgba(255,255,255,0.25)" : "rgba(26,39,68,0.15)"} strokeWidth="1.5"/>
            <path d="M14 28V16L22 24L30 16V28" stroke="#c9a94e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="22" cy="13" r="3" fill="#c9a94e"/>
          </svg>
          <div>
            <div style={{ fontSize: "1rem", fontWeight: 700, color: transparent ? "#fff" : "#1a2744", letterSpacing: "-0.02em", lineHeight: 1.1 }}>GALAGON</div>
            <div style={{ fontSize: "9px", letterSpacing: "0.35em", color: transparent ? "rgba(255,255,255,0.6)" : "#7a8a9a", textTransform: "uppercase" }}>Solutions</div>
          </div>
        </Link>

        <div style={{ display: "flex", alignItems: "center", gap: "28px" }} className="nav-desktop">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              style={linkStyle}
              onMouseEnter={(e) => { e.target.style.color = transparent ? "#fff" : "#c9a94e"; }}
              onMouseLeave={(e) => { e.target.style.color = transparent ? "rgba(255,255,255,0.9)" : "#1a2744"; }}
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/contact"
            style={{
              background: "#c9a94e",
              color: "#fff",
              padding: "10px 22px",
              borderRadius: "6px",
              fontSize: "13px",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              textDecoration: "none",
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) => { e.target.style.background = "#b8943a"; }}
            onMouseLeave={(e) => { e.target.style.background = "#c9a94e"; }}
          >
            Free Consultation
          </Link>
        </div>

        <button
          className="nav-mobile-toggle"
          onClick={() => setOpen(!open)}
          style={{
            display: "none",
            background: "none",
            border: "none",
            fontSize: "24px",
            cursor: "pointer",
            color: transparent ? "#fff" : "#1a2744",
          }}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {open && (
        <div style={{
          position: "absolute",
          top: "80px",
          left: 0, right: 0,
          background: "#fff",
          borderTop: "1px solid #e8e4dc",
          display: "flex",
          flexDirection: "column",
          boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
        }}>
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              style={{
                padding: "14px 24px",
                fontSize: "13px",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                color: "#1a2744",
                textDecoration: "none",
                borderBottom: "1px solid #f0ede6",
                fontWeight: 500,
              }}
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}

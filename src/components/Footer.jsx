import { Link } from "react-router-dom";

export default function Footer({ openLegal }) {
  const linkStyle = {
    color: "#8a9aaa",
    fontSize: "14px",
    textDecoration: "none",
    transition: "color 0.2s",
    border: "none",
    background: "none",
    cursor: "pointer",
    fontFamily: "inherit",
    padding: 0,
  };

  const footerLinks = [
    { label: "Privacy Policy", key: "privacy" },
    { label: "Terms of Service", key: "terms" },
    { label: "Cookie Policy", key: "cookies" },
    { label: "Legal Disclaimer", key: "disclaimer" },
    { label: "Accessibility", key: "accessibility" },
  ];

  return (
    <footer style={{ background: "#111a28", color: "#6a7a8a", padding: "64px 24px" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "40px", marginBottom: "48px" }} className="footer-grid">
        {/* Brand */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
            <svg width="38" height="38" viewBox="0 0 44 44" fill="none">
              <rect width="44" height="44" rx="8" fill="rgba(255,255,255,0.06)"/>
              <rect width="44" height="44" rx="8" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5"/>
              <path d="M14 28V16L22 24L30 16V28" stroke="#c9a94e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="22" cy="13" r="2.5" fill="#c9a94e"/>
            </svg>
            <div>
              <div style={{ fontSize: "1rem", fontWeight: 700, color: "#fff", letterSpacing: "-0.02em", lineHeight: 1.1 }}>GALAGON</div>
              <div style={{ fontSize: "9px", letterSpacing: "0.35em", color: "#6a7a8a", textTransform: "uppercase" }}>Solutions</div>
            </div>
          </div>
          <p style={{ maxWidth: "280px", fontSize: "14px", color: "#8a9aaa", lineHeight: 1.6 }}>
            Strategic legal counsel for businesses and individuals nationwide. Serving clients in all 50 states.
          </p>
          <p style={{ fontSize: "12px", color: "#6a7a8a", marginTop: "8px" }}>
            Galagon Solutions LLC · EIN 61-2347384
          </p>
          <div style={{ display: "flex", gap: "12px", marginTop: "20px" }}>
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 style={{ color: "#fff", fontSize: "14px", fontWeight: 600, marginBottom: "16px" }}>Practice Areas</h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            <li style={{ marginBottom: "8px" }}><Link to="/services/corporate-law" style={linkStyle}>Corporate Law</Link></li>
            <li style={{ marginBottom: "8px" }}><Link to="/services/litigation-disputes" style={linkStyle}>Litigation</Link></li>
            <li style={{ marginBottom: "8px" }}><Link to="/services/regulatory-compliance" style={linkStyle}>Compliance</Link></li>
            <li style={{ marginBottom: "8px" }}><Link to="/services/employment-law" style={linkStyle}>Employment Law</Link></li>
            <li style={{ marginBottom: "8px" }}><Link to="/services/risk-management" style={linkStyle}>Risk Management</Link></li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 style={{ color: "#fff", fontSize: "14px", fontWeight: 600, marginBottom: "16px" }}>Company</h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            <li style={{ marginBottom: "8px" }}><Link to="/about" style={linkStyle}>About Us</Link></li>
            <li style={{ marginBottom: "8px" }}><Link to="/about#team" style={linkStyle}>Our Team</Link></li>
            <li style={{ marginBottom: "8px" }}><Link to="/contact" style={linkStyle}>Contact</Link></li>
            <li style={{ marginBottom: "8px" }}><Link to="/services" style={linkStyle}>Services</Link></li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h4 style={{ color: "#fff", fontSize: "14px", fontWeight: 600, marginBottom: "16px" }}>Legal</h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {footerLinks.map((item) => (
              <li key={item.key} style={{ marginBottom: "8px" }}>
                <button
                  onClick={() => openLegal(item.key)}
                  style={linkStyle}
                  onMouseEnter={(e) => { e.target.style.color = "#c9a94e"; }}
                  onMouseLeave={(e) => { e.target.style.color = "#8a9aaa"; }}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div style={{ maxWidth: "1280px", margin: "0 auto", borderTop: "1px solid #222", paddingTop: "32px", textAlign: "center", fontSize: "13px" }}>
        <p>© {new Date().getFullYear()} Galagon Solutions LLC. All rights reserved.</p>
        <p style={{ fontSize: "12px", color: "#555", marginTop: "4px", maxWidth: "800px", margin: "4px auto" }}>
          The hiring of a lawyer is an important decision that should not be based solely upon advertisements. Before you decide, ask us to send you free written information about our qualifications and experience. Galagon Solutions LLC is a Florida limited liability company owned and operated by Joan Gallego Aragon. Attorney advertising.
        </p>
        <address style={{ fontStyle: "normal", fontSize: "12px", color: "#555", marginTop: "4px" }}>
          407 Lincoln Road, Suite 708, Miami Beach, FL 33139
        </address>
      </div>
    </footer>
  );
}

import { Link } from "react-router-dom";
import { FiChevronRight, FiShield, FiBriefcase, FiUsers, FiClipboard, FiCheck, FiMail, FiMapPin } from "react-icons/fi";
import { HiScale } from "react-icons/hi";
import SEO from "../components/SEO";

export default function Home() {
  const scrollToContact = () => window.scrollTo({ top: document.body.scrollHeight - 200, behavior: "smooth" });

  return (
    <>
      <SEO
        title="Strategic Legal Counsel for Businesses"
        description="Galagon Solutions LLC delivers strategic legal counsel in corporate law, litigation, regulatory compliance, risk management, employment law, and contract advisory. Serving clients in all 50 states from Miami Beach, Florida."
        keywords="legal consulting firm Miami Beach, corporate law Florida, business litigation attorney, regulatory compliance lawyer, employment law counsel, risk management advisory, contract lawyer Florida"
        canonical="https://galagonsolutions.com"
      />
      {/* ======== HERO ======== */}
      <section style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        background: "linear-gradient(135deg, #0d1a2d 0%, #1a2744 40%, #1e3054 100%)",
        overflow: "hidden",
      }}>
        {/* Decorative pattern */}
        <div style={{
          position: "absolute", inset: 0, opacity: 0.04,
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 5 L55 30 L30 55 L5 30Z' fill='none' stroke='%23c9a94e' stroke-width='0.5'/%3E%3C/svg%3E\")",
          backgroundSize: "60px 60px"
        }}/>

        {/* Subtle gradient overlay */}
        <div style={{ position: "absolute", top: "-20%", right: "-10%", width: "600px", height: "600px", borderRadius: "50%", background: "radial-gradient(circle, rgba(201,169,78,0.08) 0%, transparent 70%)" }}/>

        <div style={{ position: "relative", zIndex: 10, maxWidth: "1280px", margin: "0 auto", padding: "140px 24px 80px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#c9a94e", fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.25em", marginBottom: "24px" }}>
            <HiScale size={20}/>
            <span>Legal Consulting Firm — Miami Beach, FL</span>
          </div>

          <h1 style={{
            fontSize: "clamp(2.5rem, 5.5vw, 4.2rem)",
            fontWeight: 800,
            color: "#fff",
            lineHeight: 1.12,
            marginBottom: "24px",
            maxWidth: "700px",
            letterSpacing: "-0.02em",
          }}>
            Legal Excellence<br/>
            <span style={{ color: "#c9a94e" }}>Tailored to Your Business</span>
          </h1>

          <p style={{
            fontSize: "1.15rem",
            color: "rgba(255,255,255,0.68)",
            maxWidth: "540px",
            marginBottom: "44px",
            lineHeight: 1.75,
          }}>
            Galagon Solutions LLC delivers strategic legal counsel to corporations, entrepreneurs, and individuals across the United States. Our practice combines elite legal expertise with a relentless commitment to client outcomes.
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
            <Link to="/contact" style={{
              background: "#c9a94e",
              color: "#fff",
              padding: "16px 36px",
              borderRadius: "6px",
              fontSize: "14px",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              transition: "background 0.2s",
            }}>
              Schedule a Consultation <FiChevronRight/>
            </Link>
            <Link to="/services" style={{
              padding: "16px 36px",
              border: "2px solid rgba(255,255,255,0.25)",
              color: "#fff",
              borderRadius: "6px",
              fontSize: "14px",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              transition: "background 0.2s",
            }}>
              Explore Services
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{ position: "absolute", bottom: "32px", left: "50%", transform: "translateX(-50%)", zIndex: 10, animation: "bounce 2s infinite" }}>
          <div style={{ width: "22px", height: "38px", border: "2px solid rgba(255,255,255,0.3)", borderRadius: "11px", display: "flex", justifyContent: "center", paddingTop: "6px" }}>
            <div style={{ width: "3px", height: "7px", background: "rgba(255,255,255,0.5)", borderRadius: "2px" }}/>
          </div>
        </div>
      </section>

      {/* ======== FIRM OVERVIEW ======== */}
      <section style={{ padding: "100px 24px", background: "#fff" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "72px", alignItems: "center" }}>
            <div>
              <div style={{ color: "#c9a94e", fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.2em", fontWeight: 600, marginBottom: "8px" }}>
                About the Firm
              </div>
              <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 700, color: "#1a2744", marginBottom: "20px", lineHeight: 1.2 }}>
                Strategic Counsel for Complex Legal Challenges
              </h2>
              <p style={{ color: "#666", lineHeight: 1.75, marginBottom: "16px" }}>
                Founded in 2026, Galagon Solutions LLC has established itself as a trusted advisor to businesses navigating an increasingly complex regulatory landscape. Our attorneys bring decades of combined experience from top-tier law firms, federal agencies, and corporate legal departments.
              </p>
              <p style={{ color: "#666", lineHeight: 1.75, marginBottom: "24px" }}>
                We take a proactive, business-minded approach to legal counsel — identifying risks before they escalate and crafting practical solutions that align with your strategic objectives. Every client engagement is built on a foundation of trust, discretion, and measurable results.
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#1a2744", fontWeight: 600, fontSize: "14px" }}>
                <FiShield style={{ color: "#c9a94e" }}/> Serving Clients in All 50 States
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
              {[
                { value: "2026", label: "Established" },
                { value: "500+", label: "Clients Represented" },
                { value: "98%", label: "Client Retention" },
                { value: "12", label: "Expert Attorneys" },
              ].map((s) => (
                <div key={s.label} style={{ background: "#faf9f7", padding: "36px 24px", borderRadius: "8px", textAlign: "center", border: "1px solid #e8e4dc" }}>
                  <div style={{ fontSize: "2rem", fontWeight: 700, color: "#c9a94e", marginBottom: "4px" }}>{s.value}</div>
                  <div style={{ fontSize: "13px", color: "#888", textTransform: "uppercase", letterSpacing: "0.06em" }}>{s.label}</div>
                </div>
              ))}
            </div>
            <p style={{ fontSize: "11px", color: "#bbb", marginTop: "16px", textAlign: "right" }}>
              These figures reflect the firm's historical data. Individual results vary. No guarantee of outcome is implied.
            </p>
          </div>
        </div>
      </section>

      {/* ======== PRACTICE AREAS ======== */}
      <section style={{ padding: "100px 24px", background: "#faf9f7" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <div style={{ color: "#c9a94e", fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.2em", fontWeight: 600, marginBottom: "8px" }}>Practice Areas</div>
            <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 700, color: "#1a2744", marginBottom: "16px" }}>Comprehensive Legal Services</h2>
            <p style={{ color: "#888", maxWidth: "560px", margin: "0 auto", fontSize: "15px", lineHeight: 1.6 }}>
              From entity formation to complex litigation, we provide full-spectrum legal support across all major practice areas.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "28px" }}>
            {[
              { icon: <FiBriefcase size={26}/>, title: "Corporate Law", slug: "corporate-law", desc: "Entity structuring, mergers and acquisitions, corporate governance, shareholder agreements, and ongoing compliance for businesses at every stage of growth." },
              { icon: <HiScale size={26}/>, title: "Litigation & Disputes", slug: "litigation-disputes", desc: "Aggressive representation in commercial disputes, breach of contract, partnership conflicts, and civil litigation in both state and federal courts." },
              { icon: <FiClipboard size={26}/>, title: "Regulatory Compliance", slug: "regulatory-compliance", desc: "SEC, FTC, HIPAA, and industry-specific regulatory compliance programs designed to mitigate risk and ensure adherence to evolving federal and state requirements." },
              { icon: <FiShield size={26}/>, title: "Risk Management", slug: "risk-management", desc: "Enterprise risk assessment, internal policy development, crisis response planning, and insurance coverage analysis to protect organizational assets." },
              { icon: <FiUsers size={26}/>, title: "Employment Law", slug: "employment-law", desc: "Wage and hour compliance, discrimination defense, wrongful termination, workplace investigations, and comprehensive employee handbook development." },
              { icon: <FiCheck size={26}/>, title: "Contract Advisory", slug: "contract-advisory", desc: "Drafting, review, and strategic negotiation of commercial contracts, vendor agreements, NDAs, and licensing arrangements that protect your interests." },
            ].map((s) => (
              <Link
                key={s.slug}
                to={`/services/${s.slug}`}
                style={{
                  background: "#fff",
                  padding: "36px 32px",
                  borderRadius: "8px",
                  border: "1px solid #e8e4dc",
                  textDecoration: "none",
                  transition: "all 0.3s",
                  display: "block",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#c9a94e"; e.currentTarget.style.boxShadow = "0 10px 36px rgba(0,0,0,0.07)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#e8e4dc"; e.currentTarget.style.boxShadow = "none"; }}
              >
                <div style={{ color: "#c9a94e", marginBottom: "16px" }}>{s.icon}</div>
                <h3 style={{ fontSize: "1.15rem", fontWeight: 700, color: "#1a2744", marginBottom: "10px" }}>{s.title}</h3>
                <p style={{ color: "#777", fontSize: "14px", lineHeight: 1.7 }}>{s.desc}</p>
              </Link>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "48px" }}>
            <Link to="/services" style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              color: "#1a2744",
              fontWeight: 600,
              fontSize: "14px",
              textDecoration: "none",
              borderBottom: "2px solid #c9a94e",
              paddingBottom: "4px",
              transition: "color 0.2s",
            }}>
              View All Practice Areas <FiChevronRight/>
            </Link>
          </div>
        </div>
      </section>

      {/* ======== CTA BANNER ======== */}
      <section style={{
        padding: "90px 24px",
        background: "#1a2744",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{ position: "absolute", inset: 0, opacity: 0.04, backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 5 L55 30 L30 55 L5 30Z' fill='none' stroke='%23fff' stroke-width='0.5'/%3E%3C/svg%3E\")", backgroundSize: "60px 60px" }}/>
        <div style={{ position: "relative", zIndex: 10, maxWidth: "600px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.3rem)", fontWeight: 700, color: "#fff", marginBottom: "16px" }}>
            Ready to Discuss Your Legal Needs?
          </h2>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "1.05rem", lineHeight: 1.7, marginBottom: "32px" }}>
            Contact our office to schedule a confidential consultation. We will review your situation and outline a clear, actionable path forward.
          </p>
          <Link to="/contact" style={{
            background: "#c9a94e",
            color: "#fff",
            padding: "16px 40px",
            borderRadius: "6px",
            fontSize: "14px",
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            transition: "background 0.2s",
          }}>
            Schedule a Call <FiChevronRight/>
          </Link>
        </div>
      </section>

      {/* ======== QUICK CONTACT ======== */}
      <section style={{ padding: "90px 24px", background: "#fff" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "40px" }}>
          {[
            { icon: <FiMail size={22}/>, title: "Email Us", content: "info@galagonsolutions.com", sub: "Response within 1 business day" },
            { icon: <FiMapPin size={22}/>, title: "Visit Us", content: "407 Lincoln Road, Suite 708", sub: "Miami Beach, FL 33139" },
          ].map((item) => (
            <div key={item.title} style={{ textAlign: "center", padding: "32px" }}>
              <div style={{ width: "56px", height: "56px", borderRadius: "50%", background: "#faf9f7", display: "flex", alignItems: "center", justifyContent: "center", color: "#c9a94e", margin: "0 auto 16px", border: "1px solid #e8e4dc" }}>
                {item.icon}
              </div>
              <h4 style={{ fontSize: "15px", fontWeight: 600, color: "#1a2744", marginBottom: "6px" }}>{item.title}</h4>
              <p style={{ fontSize: "14px", color: "#555", fontWeight: 500, marginBottom: "4px" }}>{item.content}</p>
              <p style={{ fontSize: "12px", color: "#aaa" }}>{item.sub}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

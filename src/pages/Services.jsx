import { Link } from "react-router-dom";
import { FiChevronRight, FiBriefcase, FiUsers, FiClipboard, FiShield, FiCheck, FiArrowRight } from "react-icons/fi";
import { HiScale } from "react-icons/hi";
import SEO from "../components/SEO";

export default function Services() {
  const services = [
    {
      slug: "corporate-law",
      icon: <FiBriefcase size={28}/>,
      title: "Corporate Law",
      intro: "Entity formation, M&A, corporate governance, joint ventures, and ongoing compliance for businesses at every stage of growth. Learn about entity structuring, shareholder agreements, and annual reporting.",
    },
    {
      slug: "litigation-disputes",
      icon: <HiScale size={28}/>,
      title: "Litigation & Dispute Resolution",
      intro: "Commercial disputes, breach of contract, partnership conflicts, fraud claims, and civil litigation in state and federal courts. Includes arbitration, mediation, and appellate practice.",
    },
    {
      slug: "regulatory-compliance",
      icon: <FiClipboard size={28}/>,
      title: "Regulatory Compliance",
      intro: "SEC and securities regulation, FTC consumer protection, HIPAA healthcare compliance, financial services regulation, and government investigations defense. Proactive compliance programs tailored to your industry.",
    },
    {
      slug: "risk-management",
      icon: <FiShield size={28}/>,
      title: "Risk Management & Advisory",
      intro: "Enterprise risk assessment, internal policy development, crisis management planning, cybersecurity risk advisory, insurance coverage analysis, and business continuity and succession planning.",
    },
    {
      slug: "employment-law",
      icon: <FiUsers size={28}/>,
      title: "Employment Law",
      intro: "Wage and hour compliance, discrimination and harassment defense, workplace investigations, employee handbook development, restrictive covenants, and agency representation before the EEOC and DOL.",
    },
    {
      slug: "contract-advisory",
      icon: <FiCheck size={28}/>,
      title: "Contract Law & Advisory",
      intro: "Commercial contract drafting and review, vendor and supplier agreements, NDAs and confidentiality, licensing and IP agreements, service level agreements, and contract lifecycle management.",
    },
  ];

  return (
    <>
      <SEO
        title="Practice Areas — Corporate Law, Litigation & Compliance"
        description="Explore our comprehensive legal services: corporate law, litigation and dispute resolution, regulatory compliance, risk management, employment law, and contract advisory. Serving businesses nationwide."
        keywords="corporate law services, business litigation attorney, regulatory compliance consulting, risk management legal services, employment law firm, contract lawyer Florida, Miami Beach legal practice areas"
        canonical="https://galagonsolutions.com/services"
      />

      {/* Page Header */}
      <section style={{
        padding: "140px 24px 60px",
        background: "linear-gradient(135deg, #0d1a2d 0%, #1a2744 100%)",
        textAlign: "center",
      }}>
        <h1 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, color: "#fff", marginBottom: "12px" }}>
          Practice Areas
        </h1>
        <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "1.1rem", maxWidth: "600px", margin: "0 auto", lineHeight: 1.6 }}>
          From corporate structuring to complex litigation, our practice areas span the full spectrum of business law.
        </p>
      </section>

      {/* Approach */}
      <section style={{ padding: "80px 24px", background: "#fff" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center" }}>
          <div style={{ color: "#c9a94e", fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.2em", fontWeight: 600, marginBottom: "8px" }}>Our Approach</div>
          <h2 style={{ fontSize: "clamp(1.8rem, 3vw, 2.3rem)", fontWeight: 700, color: "#1a2744", marginBottom: "20px" }}>
            Legal Strategy That Aligns With Business Goals
          </h2>
          <p style={{ color: "#666", lineHeight: 1.75, fontSize: "15px" }}>
            Every engagement at Galagon Solutions begins with a thorough assessment of your business objectives, risk profile, and legal landscape. We do not offer one-size-fits-all solutions. Our attorneys craft strategies that are precisely calibrated to your situation — whether you are launching a venture, navigating a dispute, or building a compliance infrastructure for long-term growth.
          </p>
        </div>
      </section>

      {/* Service Cards */}
      <section style={{ padding: "0 24px 100px", background: "#faf9f7" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "28px" }}>
            {services.map((s) => (
              <Link
                key={s.slug}
                to={`/services/${s.slug}`}
                style={{
                  background: "#fff",
                  padding: "44px 36px",
                  borderRadius: "10px",
                  border: "1px solid #e8e4dc",
                  textDecoration: "none",
                  transition: "all 0.3s",
                  display: "flex",
                  flexDirection: "column",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#c9a94e";
                  e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,0.07)";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "#e8e4dc";
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div style={{ display: "flex", alignItems: "flex-start", gap: "20px" }}>
                  <div style={{
                    width: "56px", height: "56px", borderRadius: "12px",
                    background: "#faf9f7", display: "flex", alignItems: "center",
                    justifyContent: "center", color: "#c9a94e", flexShrink: 0,
                    border: "1px solid #e8e4dc",
                  }}>
                    {s.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "#1a2744", marginBottom: "10px" }}>
                      {s.title}
                    </h3>
                    <p style={{ color: "#777", fontSize: "14px", lineHeight: 1.7 }}>
                      {s.intro}
                    </p>
                  </div>
                </div>
                <div style={{
                  marginTop: "20px", paddingTop: "16px", borderTop: "1px solid #f0ede6",
                  display: "flex", alignItems: "center", gap: "6px",
                  color: "#c9a94e", fontSize: "13px", fontWeight: 600,
                }}>
                  View Details <FiChevronRight size={14} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{
        padding: "80px 24px",
        background: "#1a2744",
        textAlign: "center",
      }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(1.6rem, 3vw, 2rem)", fontWeight: 700, color: "#fff", marginBottom: "16px" }}>
            Do Not See Your Legal Need Listed?
          </h2>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "1rem", lineHeight: 1.7, marginBottom: "28px" }}>
            Our practice is broad and adaptable. Contact us to discuss your specific legal challenges.
          </p>
          <Link to="/contact" style={{
            background: "#c9a94e",
            color: "#fff",
            padding: "14px 36px",
            borderRadius: "6px",
            fontSize: "14px",
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
          }}>
            Contact Us <FiChevronRight/>
          </Link>
        </div>
      </section>
    </>
  );
}

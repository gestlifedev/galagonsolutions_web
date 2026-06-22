import { Link, useParams } from "react-router-dom";
import { FiChevronRight, FiArrowLeft, FiPhone, FiMail } from "react-icons/fi";
import SEO from "./SEO";
import practiceAreas from "../data/practiceAreas";

export default function PracticeAreaPage() {
  const { slug } = useParams();
  const area = practiceAreas[slug];

  if (!area) {
    return (
      <section style={{ padding: "200px 24px 100px", textAlign: "center" }}>
        <h1 style={{ fontSize: "2rem", color: "#1a2744" }}>Practice Area Not Found</h1>
        <Link to="/services" style={{ color: "#c9a94e", marginTop: "16px", display: "inline-block" }}>
          ← Back to Practice Areas
        </Link>
      </section>
    );
  }

  const relatedAreas = (area.relatedServices || [])
    .map(s => practiceAreas[s])
    .filter(Boolean);

  return (
    <>
      <SEO
        title={area.seoTitle}
        description={area.seoDesc}
        keywords={area.seoKeywords}
        canonical={`https://galagonsolutions.com/services/${slug}`}
      />

      {/* Page Header */}
      <section style={{
        padding: "140px 24px 60px",
        background: "linear-gradient(135deg, #0d1a2d 0%, #1a2744 100%)",
        textAlign: "center",
      }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <Link to="/services" style={{
            color: "rgba(255,255,255,0.6)", fontSize: "13px", textDecoration: "none",
            display: "inline-flex", alignItems: "center", gap: "6px", marginBottom: "20px",
          }}>
            <FiArrowLeft size={14} /> Practice Areas
          </Link>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: "16px" }}>
            <div style={{
              width: "60px", height: "60px", borderRadius: "50%",
              background: "rgba(201,169,78,0.15)", display: "flex",
              alignItems: "center", justifyContent: "center",
              color: "#c9a94e",
            }}>
              {area.icon}
            </div>
          </div>
          <h1 style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 800, color: "#fff", marginBottom: "8px" }}>
            {area.title}
          </h1>
          <p style={{ color: "#c9a94e", fontSize: "1.05rem", fontWeight: 500 }}>
            {area.subtitle}
          </p>
        </div>
      </section>

      {/* Intro */}
      <section style={{ padding: "60px 24px", background: "#fff" }}>
        <div style={{ maxWidth: "860px", margin: "0 auto" }}>
          <p style={{ fontSize: "1.15rem", color: "#555", lineHeight: 1.8 }}>
            {area.intro}
          </p>
        </div>
      </section>

      {/* Content Sections */}
      <section style={{ padding: "0 24px 80px", background: "#fff" }}>
        <div style={{ maxWidth: "860px", margin: "0 auto" }}>
          {area.sections.map((section, i) => (
            <div key={i} style={{
              marginBottom: "48px",
              padding: "36px 40px",
              background: i % 2 === 0 ? "#faf9f7" : "#fff",
              borderRadius: "10px",
              border: "1px solid #e8e4dc",
            }}>
              <h2 style={{
                fontSize: "1.35rem", fontWeight: 700, color: "#1a2744",
                marginBottom: "16px", paddingBottom: "12px",
                borderBottom: "2px solid #c9a94e", display: "inline-block",
              }}>
                {section.heading}
              </h2>
              <p style={{ color: "#666", lineHeight: 1.8, fontSize: "15px" }}>
                {section.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQs */}
      {area.faqs && (
        <section style={{ padding: "60px 24px 80px", background: "#faf9f7" }}>
          <div style={{ maxWidth: "860px", margin: "0 auto" }}>
            <h2 style={{
              fontSize: "1.8rem", fontWeight: 700, color: "#1a2744",
              marginBottom: "36px", textAlign: "center",
            }}>
              Frequently Asked Questions
            </h2>
            {area.faqs.map((faq, i) => (
              <div key={i} style={{
                marginBottom: "20px", background: "#fff", borderRadius: "8px",
                padding: "28px 32px", border: "1px solid #e8e4dc",
              }}>
                <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "#1a2744", marginBottom: "8px" }}>
                  {faq.q}
                </h3>
                <p style={{ color: "#666", lineHeight: 1.7, fontSize: "14px" }}>
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Related Services */}
      {relatedAreas.length > 0 && (
        <section style={{ padding: "60px 24px 80px", background: "#fff" }}>
          <div style={{ maxWidth: "860px", margin: "0 auto" }}>
            <h2 style={{
              fontSize: "1.5rem", fontWeight: 700, color: "#1a2744",
              marginBottom: "24px", textAlign: "center",
            }}>
              Related Practice Areas
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px" }}>
              {relatedAreas.map((ra) => (
                <Link
                  key={ra.slug}
                  to={`/services/${ra.slug}`}
                  style={{
                    padding: "24px", borderRadius: "8px", border: "1px solid #e8e4dc",
                    textDecoration: "none", transition: "all 0.2s",
                    display: "flex", alignItems: "center", gap: "12px",
                    color: "#1a2744", fontWeight: 600, fontSize: "14px",
                  }}
                  onMouseEnter={(e) => { e.target.style.borderColor = "#c9a94e"; e.target.style.background = "#faf9f7"; }}
                  onMouseLeave={(e) => { e.target.style.borderColor = "#e8e4dc"; e.target.style.background = "#fff"; }}
                >
                  <span style={{ color: "#c9a94e" }}>{ra.icon}</span>
                  {ra.title}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section style={{
        padding: "70px 24px", background: "#1a2744", textAlign: "center",
      }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "#fff", marginBottom: "12px" }}>
            Need Legal Guidance in This Area?
          </h2>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "1rem", lineHeight: 1.7, marginBottom: "28px" }}>
            Schedule a confidential consultation with our {area.title.toLowerCase()} team. We will assess your situation and outline a clear path forward.
          </p>
          <Link to="/contact" style={{
            background: "#c9a94e", color: "#fff", padding: "14px 36px",
            borderRadius: "6px", fontSize: "14px", fontWeight: 600,
            textTransform: "uppercase", letterSpacing: "0.06em",
            textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "8px",
          }}>
            Request Consultation <FiChevronRight />
          </Link>
        </div>
      </section>
    </>
  );
}

import { useState } from "react";
import { FiMail, FiMapPin, FiClock, FiSend } from "react-icons/fi";
import SEO from "../components/SEO";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    practiceArea: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError(null);

    try {
      const response = await fetch("/api/contact.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (data.success) {
        setSubmitted(true);
      } else {
        setError(data.error || "Something went wrong. Please try again.");
      }
    } catch (err) {
      setError("Unable to send your message. Please email us directly at info@galagonsolutions.com.");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <SEO
        title="Contact Our Legal Team — Free Consultation"
        description="Contact Galagon Solutions LLC for a confidential legal consultation. Our Miami Beach office serves clients nationwide. Reach us by email or through our secure online form. 407 Lincoln Road, Suite 708."
        keywords="contact lawyer Miami Beach, free legal consultation Florida, schedule attorney call, Galagon Solutions contact, Miami Beach law office, legal inquiry form"
        canonical="https://galagonsolutions.com/contact"
      />
      {/* Page Header */}
      <section style={{
        padding: "140px 24px 60px",
        background: "linear-gradient(135deg, #0d1a2d 0%, #1a2744 100%)",
        textAlign: "center",
      }}>
        <h1 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, color: "#fff", marginBottom: "12px" }}>
          Contact Our Office
        </h1>
        <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "1.1rem", maxWidth: "600px", margin: "0 auto", lineHeight: 1.6 }}>
          Schedule a confidential consultation. All inquiries are protected by attorney-client privilege once representation is established.
        </p>
      </section>

      {/* Contact Info + Form */}
      <section style={{ padding: "90px 24px", background: "#fff" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: "64px" }}>
          {/* Left - Contact Info */}
          <div>
            <div style={{ color: "#c9a94e", fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.2em", fontWeight: 600, marginBottom: "8px" }}>Get in Touch</div>
            <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 700, color: "#1a2744", marginBottom: "20px", lineHeight: 1.2 }}>
              We Are Here to Help
            </h2>
            <p style={{ color: "#666", lineHeight: 1.7, marginBottom: "36px", fontSize: "15px" }}>
              Every legal matter begins with a conversation. Contact us by phone, email, or through the form below. We respond to all inquiries within one business day.
            </p>

            {[
              { icon: <FiMail size={20}/>, title: "Email", content: "info@galagonsolutions.com", sub: null },
              { icon: <FiMapPin size={20}/>, title: "Office Address", content: "407 Lincoln Road, Suite 708", sub: "Miami Beach, FL 33139" },
              { icon: <FiClock size={20}/>, title: "Office Hours", content: "Monday – Friday: 8:30 AM – 6:00 PM EST", sub: "Weekend consultations available by appointment" },
            ].map((item) => (
              <div key={item.title} style={{ display: "flex", gap: "16px", marginBottom: "28px", alignItems: "flex-start" }}>
                <div style={{ width: "48px", height: "48px", borderRadius: "8px", background: "#faf9f7", display: "flex", alignItems: "center", justifyContent: "center", color: "#c9a94e", border: "1px solid #e8e4dc", flexShrink: 0 }}>
                  {item.icon}
                </div>
                <div>
                  <h4 style={{ fontSize: "14px", fontWeight: 600, color: "#1a2744", marginBottom: "2px" }}>{item.title}</h4>
                  <p style={{ fontSize: "14px", color: "#555", marginBottom: item.sub ? "2px" : 0 }}>{item.content}</p>
                  {item.sub && <p style={{ fontSize: "12px", color: "#aaa" }}>{item.sub}</p>}
                </div>
              </div>
            ))}

            {/* Map Placeholder */}
            <div style={{
              marginTop: "16px",
              background: "#faf9f7",
              border: "1px solid #e8e4dc",
              borderRadius: "8px",
              height: "200px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#bbb",
              fontSize: "14px",
              textAlign: "center",
              padding: "20px",
            }}>
              <div>
                <FiMapPin size={28} style={{ marginBottom: "8px" }}/>
                <p>407 Lincoln Road, Suite 708</p>
                <p style={{ fontSize: "12px" }}>Miami Beach, FL 33139</p>
                <p style={{ fontSize: "11px", marginTop: "8px", color: "#ccc" }}>
                  Interactive map loads upon consent
                </p>
              </div>
            </div>
          </div>

          {/* Right - Form */}
          <div>
            <div style={{
              background: "#faf9f7",
              padding: "48px 40px",
              borderRadius: "10px",
              border: "1px solid #e8e4dc",
            }}>
              <h3 style={{ fontSize: "1.4rem", fontWeight: 700, color: "#1a2744", marginBottom: "8px" }}>
                Send Us a Message
              </h3>
              <p style={{ fontSize: "13px", color: "#999", marginBottom: "28px" }}>
                All fields marked with * are required.
              </p>

              {submitted ? (
                <div style={{ textAlign: "center", padding: "40px 20px" }}>
                  <div style={{ width: "64px", height: "64px", borderRadius: "50%", background: "#e8f5e9", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", color: "#2e7d32", fontSize: "28px" }}>
                    ✓
                  </div>
                  <h3 style={{ fontSize: "1.3rem", fontWeight: 700, color: "#1a2744", marginBottom: "8px" }}>Thank You</h3>
                  <p style={{ color: "#666", fontSize: "14px", lineHeight: 1.6 }}>
                    Your inquiry has been received. A member of our team will contact you within one business day to schedule a consultation.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  {error && (
                    <div style={{ background: "#fff0f0", color: "#c0392b", padding: "12px 16px", borderRadius: "6px", marginBottom: "16px", fontSize: "13px", border: "1px solid #f5c6cb" }}>
                      {error}
                    </div>
                  )}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "#555", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.05em" }}>First Name *</label>
                      <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} required style={{ width: "100%", padding: "12px 14px", border: "1px solid #e0dbd2", borderRadius: "6px", fontSize: "14px", fontFamily: "inherit", color: "#333", background: "#fff", outline: "none" }}
                        onFocus={(e) => { e.target.style.borderColor = "#c9a94e"; }}
                        onBlur={(e) => { e.target.style.borderColor = "#e0dbd2"; }}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "#555", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.05em" }}>Last Name *</label>
                      <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} required style={{ width: "100%", padding: "12px 14px", border: "1px solid #e0dbd2", borderRadius: "6px", fontSize: "14px", fontFamily: "inherit", color: "#333", background: "#fff", outline: "none" }}
                        onFocus={(e) => { e.target.style.borderColor = "#c9a94e"; }}
                        onBlur={(e) => { e.target.style.borderColor = "#e0dbd2"; }}
                      />
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "#555", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.05em" }}>Email *</label>
                      <input type="email" name="email" value={formData.email} onChange={handleChange} required style={{ width: "100%", padding: "12px 14px", border: "1px solid #e0dbd2", borderRadius: "6px", fontSize: "14px", fontFamily: "inherit", color: "#333", background: "#fff", outline: "none" }}
                        onFocus={(e) => { e.target.style.borderColor = "#c9a94e"; }}
                        onBlur={(e) => { e.target.style.borderColor = "#e0dbd2"; }}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "#555", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.05em" }}>Phone</label>
                      <input type="tel" name="phone" value={formData.phone} onChange={handleChange} style={{ width: "100%", padding: "12px 14px", border: "1px solid #e0dbd2", borderRadius: "6px", fontSize: "14px", fontFamily: "inherit", color: "#333", background: "#fff", outline: "none" }}
                        onFocus={(e) => { e.target.style.borderColor = "#c9a94e"; }}
                        onBlur={(e) => { e.target.style.borderColor = "#e0dbd2"; }}
                      />
                    </div>
                  </div>

                  <div style={{ marginBottom: "16px" }}>
                    <label style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "#555", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.05em" }}>Company / Organization</label>
                    <input type="text" name="company" value={formData.company} onChange={handleChange} style={{ width: "100%", padding: "12px 14px", border: "1px solid #e0dbd2", borderRadius: "6px", fontSize: "14px", fontFamily: "inherit", color: "#333", background: "#fff", outline: "none" }}
                      onFocus={(e) => { e.target.style.borderColor = "#c9a94e"; }}
                      onBlur={(e) => { e.target.style.borderColor = "#e0dbd2"; }}
                    />
                  </div>

                  <div style={{ marginBottom: "16px" }}>
                    <label style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "#555", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.05em" }}>Practice Area *</label>
                    <select name="practiceArea" value={formData.practiceArea} onChange={handleChange} required style={{ width: "100%", padding: "12px 14px", border: "1px solid #e0dbd2", borderRadius: "6px", fontSize: "14px", fontFamily: "inherit", color: formData.practiceArea ? "#333" : "#777", background: "#fff", outline: "none" }}
                      onFocus={(e) => { e.target.style.borderColor = "#c9a94e"; }}
                      onBlur={(e) => { e.target.style.borderColor = "#e0dbd2"; }}
                    >
                      <option value="" disabled>Select a practice area</option>
                      <option>Corporate Law</option>
                      <option>Litigation & Dispute Resolution</option>
                      <option>Regulatory Compliance</option>
                      <option>Risk Management</option>
                      <option>Employment Law</option>
                      <option>Contract Advisory</option>
                      <option>Other / Not Sure</option>
                    </select>
                  </div>

                  <div style={{ marginBottom: "20px" }}>
                    <label style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "#555", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.05em" }}>Tell Us About Your Legal Needs *</label>
                    <textarea name="message" value={formData.message} onChange={handleChange} required rows="5" style={{ width: "100%", padding: "12px 14px", border: "1px solid #e0dbd2", borderRadius: "6px", fontSize: "14px", fontFamily: "inherit", color: "#333", background: "#fff", outline: "none", resize: "vertical", minHeight: "120px" }}
                      onFocus={(e) => { e.target.style.borderColor = "#c9a94e"; }}
                      onBlur={(e) => { e.target.style.borderColor = "#e0dbd2"; }}
                      placeholder="Please provide a brief description of your legal matter..."
                    />
                  </div>

                  <button type="submit" disabled={sending} style={{
                    width: "100%",
                    padding: "16px",
                    background: sending ? "#8a9aaa" : "#1a2744",
                    color: "#fff",
                    border: "none",
                    borderRadius: "6px",
                    fontSize: "14px",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    cursor: sending ? "wait" : "pointer",
                    fontFamily: "inherit",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    transition: "background 0.2s",
                  }}
                    onMouseEnter={(e) => { if (!sending) e.target.style.background = "#2d4a6f"; }}
                    onMouseLeave={(e) => { if (!sending) e.target.style.background = "#1a2744"; }}
                  >
                    {sending ? "Sending..." : <><FiSend size={16}/> Submit Inquiry</>}
                  </button>

                  <p style={{ fontSize: "11px", color: "#bbb", textAlign: "center", marginTop: "16px", lineHeight: 1.5 }}>
                    By submitting this form, you acknowledge that no attorney-client relationship is formed until confirmed in writing by an authorized representative of Galagon Solutions LLC. Do not include confidential or sensitive information in this form.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

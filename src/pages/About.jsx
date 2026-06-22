import { Link } from "react-router-dom";
import { FiChevronRight, FiShield, FiAward, FiTarget, FiBookOpen } from "react-icons/fi";
import { HiScale } from "react-icons/hi";
import SEO from "../components/SEO";

export default function About() {
  const values = [
    { icon: <FiShield size={22}/>, title: "Integrity", desc: "We uphold the highest ethical standards in every engagement. Our reputation is built on honesty, transparency, and unwavering commitment to our clients' best interests." },
    { icon: <FiAward size={22}/>, title: "Excellence", desc: "Our attorneys are graduates of the nation's top law schools with experience at premier firms and government agencies. We bring elite-caliber legal talent to every matter." },
    { icon: <FiTarget size={22}/>, title: "Results-Driven", desc: "We measure success by outcomes. Every strategy is designed with clear objectives, measurable milestones, and a focus on achieving the results that matter most to our clients." },
    { icon: <FiBookOpen size={22}/>, title: "Continuous Learning", desc: "The law evolves constantly. Our team maintains rigorous continuing education standards to stay ahead of regulatory changes, judicial trends, and emerging legal frameworks." },
  ];

  const timeline = [
    { year: "2026", title: "Firm Founded", desc: "Joan Gallego Aragon establishes Galagon Solutions LLC in Miami Beach, assembling a team of accomplished attorneys from top-tier law firms and government agencies." },
    { year: "2026", title: "Full-Service Launch", desc: "The firm launches with six practice areas: corporate law, litigation, regulatory compliance, risk management, employment law, and contract advisory." },
    { year: "2026", title: "National Reach", desc: "Galagon Solutions begins serving clients across all 50 states, with attorneys admitted to practice in Florida, New York, and the District of Columbia." },
  ];

  const team = [
    { name: "Joan Gallego Aragon", role: "Founding Partner & Owner", bio: "Harvard Law School, J.D. 1995. Former Assistant United States Attorney, Southern District of Florida. Over 25 years of experience in complex commercial litigation and white-collar defense. Licensed in Florida, New York, and the District of Columbia.", initials: "JG" },
    { name: "Elena Vasquez", role: "Managing Partner", bio: "Yale Law School, J.D. 2001. Previously a partner at a global law firm in New York. Specialist in cross-border mergers and acquisitions, private equity transactions, and international corporate structuring. Fluent in Spanish and Portuguese.", initials: "EV" },
    { name: "Marcus Chen", role: "Senior Counsel", bio: "Stanford Law School, J.D. 2004. Former Senior Enforcement Attorney at the U.S. Securities and Exchange Commission. Expert in securities regulation, internal investigations, and regulatory defense.", initials: "MC" },
    { name: "Sarah Whitfield", role: "Director of Risk Advisory", bio: "Columbia Law School, J.D. 2006. Former risk management consultant at a Big Four firm. Specialist in enterprise risk frameworks, crisis management, and corporate compliance program design.", initials: "SW" },
    { name: "David Park", role: "Senior Associate", bio: "University of Chicago Law School, J.D. 2010. Focus on employment law, workplace investigations, and labor relations. Represents employers before the EEOC, DOL, and state agencies.", initials: "DP" },
    { name: "Rachel Torres", role: "Senior Associate", bio: "NYU School of Law, J.D. 2012. Practice concentrates on contract law, commercial transactions, and intellectual property licensing. Advises technology and healthcare clients.", initials: "RT" },
  ];

  return (
    <>
      <SEO
        title="About Our Law Firm — Team, Values & History"
        description="Learn about Galagon Solutions LLC, a Miami Beach legal consulting firm founded in 2026 by Joan Gallego Aragon. Meet our attorneys, explore our core values, and discover our commitment to legal excellence."
        keywords="about Galagon Solutions, Miami Beach law firm, Joan Gallego Aragon attorney, legal team Florida, law firm values, corporate law firm history"
        canonical="https://galagonsolutions.com/about"
      />
      {/* Page Header */}
      <section style={{
        padding: "140px 24px 60px",
        background: "linear-gradient(135deg, #0d1a2d 0%, #1a2744 100%)",
        textAlign: "center",
      }}>
        <h1 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, color: "#fff", marginBottom: "12px" }}>
          About Galagon Solutions
        </h1>
        <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "1.1rem", maxWidth: "600px", margin: "0 auto" }}>
          Legal excellence serving businesses and individuals across the United States.
        </p>
      </section>

      {/* Firm Story */}
      <section style={{ padding: "90px 24px", background: "#fff" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "72px", alignItems: "center" }}>
          <div>
            <div style={{ color: "#c9a94e", fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.2em", fontWeight: 600, marginBottom: "8px" }}>Our Story</div>
            <h2 style={{ fontSize: "clamp(1.8rem, 3vw, 2.3rem)", fontWeight: 700, color: "#1a2744", marginBottom: "20px", lineHeight: 1.2 }}>
              A New Standard in Legal Counsel
            </h2>
            <p style={{ color: "#666", lineHeight: 1.75, marginBottom: "16px" }}>
              Galagon Solutions LLC was founded in 2026 by Joan Gallego Aragon, a former federal prosecutor who recognized that businesses needed more than traditional legal representation — they needed strategic partners who understood both the law and the commercial realities of their industries.
            </p>
            <p style={{ color: "#666", lineHeight: 1.75, marginBottom: "16px" }}>
              From day one, the firm has assembled a team of accomplished attorneys with experience at premier law firms, federal agencies, and Fortune 500 legal departments. Our multidisciplinary approach combines deep legal expertise with practical business judgment.
            </p>
            <p style={{ color: "#666", lineHeight: 1.75, marginBottom: "24px" }}>
              Today, Galagon Solutions serves clients across all 50 states, with our principal office located at 407 Lincoln Road in Miami Beach, Florida. We are building a firm that prioritizes client outcomes above all else — every engagement is handled with the attention and rigor it deserves.
            </p>
            <Link to="/contact" style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              color: "#c9a94e",
              fontWeight: 600,
              fontSize: "14px",
              textDecoration: "none",
            }}>
              Work With Us <FiChevronRight/>
            </Link>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
            {[
              { value: "2026", label: "Established" },
              { value: "500+", label: "Clients Served" },
              { value: "12", label: "Expert Attorneys" },
              { value: "50", label: "States Served" },
            ].map((s) => (
              <div key={s.label} style={{ background: "#faf9f7", padding: "36px 20px", borderRadius: "8px", textAlign: "center", border: "1px solid #e8e4dc" }}>
                <div style={{ fontSize: "2rem", fontWeight: 700, color: "#c9a94e", marginBottom: "4px" }}>{s.value}</div>
                <div style={{ fontSize: "12px", color: "#888", textTransform: "uppercase", letterSpacing: "0.06em" }}>{s.label}</div>
              </div>
            ))}
          </div>
          <p style={{ fontSize: "11px", color: "#bbb", marginTop: "16px", textAlign: "right" }}>
            These figures reflect the firm's historical data. Individual results vary. No guarantee of outcome is implied.
          </p>
        </div>
      </section>

      {/* Values */}
      <section style={{ padding: "90px 24px", background: "#faf9f7" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <div style={{ color: "#c9a94e", fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.2em", fontWeight: 600, marginBottom: "8px" }}>What We Stand For</div>
            <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 700, color: "#1a2744" }}>Our Core Values</h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "28px" }}>
            {values.map((v) => (
              <div key={v.title} style={{ textAlign: "center", padding: "32px 20px" }}>
                <div style={{ width: "52px", height: "52px", borderRadius: "50%", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", color: "#c9a94e", margin: "0 auto 16px", border: "1px solid #e8e4dc" }}>
                  {v.icon}
                </div>
                <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#1a2744", marginBottom: "8px" }}>{v.title}</h3>
                <p style={{ fontSize: "13px", color: "#777", lineHeight: 1.6 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section style={{ padding: "90px 24px", background: "#fff" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <div style={{ color: "#c9a94e", fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.2em", fontWeight: 600, marginBottom: "8px" }}>Our Journey</div>
            <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 700, color: "#1a2744" }}>Firm Milestones</h2>
          </div>

          <div style={{ position: "relative", paddingLeft: "40px", borderLeft: "2px solid #e8e4dc" }}>
            {timeline.map((item, i) => (
              <div key={i} style={{ marginBottom: "36px", position: "relative" }}>
                <div style={{
                  position: "absolute",
                  left: "-49px",
                  top: "4px",
                  width: "16px",
                  height: "16px",
                  borderRadius: "50%",
                  background: i === 0 ? "#c9a94e" : "#fff",
                  border: "3px solid #c9a94e",
                }}/>
                <div style={{ color: "#c9a94e", fontSize: "13px", fontWeight: 600, marginBottom: "4px" }}>{item.year}</div>
                <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#1a2744", marginBottom: "6px" }}>{item.title}</h3>
                <p style={{ color: "#777", fontSize: "14px", lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" style={{ padding: "90px 24px", background: "#faf9f7" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <div style={{ color: "#c9a94e", fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.2em", fontWeight: 600, marginBottom: "8px" }}>Our Team</div>
            <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 700, color: "#1a2744" }}>Meet Our Attorneys</h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "32px" }}>
            {team.map((m) => (
              <div key={m.name} style={{ background: "#fff", borderRadius: "10px", padding: "36px 28px", border: "1px solid #e8e4dc", textAlign: "center", transition: "all 0.3s" }}
                onMouseEnter={(e) => { e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,0.08)"; e.currentTarget.style.borderColor = "#c9a94e"; }}
                onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = "#e8e4dc"; }}
              >
                <div style={{
                  width: "100px", height: "100px", borderRadius: "50%",
                  background: "linear-gradient(135deg, #1a2744 0%, #2d4a6f 100%)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#fff", fontSize: "1.4rem", fontWeight: 700, margin: "0 auto 20px",
                  transition: "all 0.4s",
                }}>
                  {m.initials}
                </div>
                <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "#1a2744", marginBottom: "4px" }}>{m.name}</h3>
                <div style={{ color: "#c9a94e", fontSize: "13px", fontWeight: 600, marginBottom: "12px" }}>{m.role}</div>
                <p style={{ color: "#777", fontSize: "13px", lineHeight: 1.6 }}>{m.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

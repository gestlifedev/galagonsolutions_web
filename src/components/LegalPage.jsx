import { FiX } from "react-icons/fi";

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.6)",
    zIndex: 1000,
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
    padding: "40px 16px",
    overflowY: "auto",
  },
  modal: {
    background: "#fff",
    maxWidth: "780px",
    width: "100%",
    borderRadius: "12px",
    boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
    position: "relative",
    marginTop: "20px",
  },
  header: {
    padding: "32px 40px 0",
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: "16px",
    borderBottom: "1px solid #e8e4dc",
    paddingBottom: "20px",
    position: "sticky",
    top: 0,
    background: "#fff",
    borderRadius: "12px 12px 0 0",
    zIndex: 10,
  },
  title: {
    fontSize: "1.6rem",
    fontWeight: 700,
    color: "#1a2744",
    margin: 0,
    lineHeight: 1.2,
  },
  updated: {
    fontSize: "12px",
    color: "#999",
    marginTop: "4px",
  },
  closeBtn: {
    width: "36px",
    height: "36px",
    borderRadius: "50%",
    border: "1px solid #e8e4dc",
    background: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    color: "#666",
    flexShrink: 0,
    transition: "all 0.2s",
  },
  body: {
    padding: "32px 40px 48px",
  },
  section: {
    marginBottom: "28px",
  },
  heading: {
    fontSize: "1.05rem",
    fontWeight: 700,
    color: "#1a2744",
    marginBottom: "10px",
  },
  paragraph: {
    fontSize: "14px",
    lineHeight: 1.75,
    color: "#555",
    marginBottom: "10px",
    whiteSpace: "pre-line",
  },
  list: {
    paddingLeft: "20px",
    margin: "8px 0 12px",
  },
  listItem: {
    fontSize: "14px",
    lineHeight: 1.75,
    color: "#555",
    marginBottom: "6px",
  },
  printBtn: {
    marginTop: "32px",
    padding: "10px 24px",
    border: "1px solid #e8e4dc",
    borderRadius: "6px",
    background: "#fff",
    color: "#666",
    fontSize: "13px",
    cursor: "pointer",
    fontFamily: "inherit",
  },
};

export default function LegalPage({ content, onClose }) {
  if (!content) return null;

  return (
    <div style={styles.overlay} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div style={styles.modal}>
        <div style={styles.header}>
          <div>
            <h2 style={styles.title}>{content.title}</h2>
            {content.lastUpdated && (
              <div style={styles.updated}>Last Updated: {content.lastUpdated}</div>
            )}
          </div>
          <button
            style={styles.closeBtn}
            onClick={onClose}
            onMouseEnter={(e) => {
              e.target.style.background = "#f5f5f5";
              e.target.style.color = "#333";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "#fff";
              e.target.style.color = "#666";
            }}
          >
            <FiX size={18} />
          </button>
        </div>
        <div style={styles.body}>
          {content.sections.map((section, i) => (
            <div key={i} style={styles.section}>
              <h3 style={styles.heading}>{section.heading}</h3>
              {section.body && <p style={styles.paragraph}>{section.body}</p>}
              {section.bullets && (
                <ul style={styles.list}>
                  {section.bullets.map((b, j) => (
                    <li key={j} style={styles.listItem}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          <button style={styles.printBtn} onClick={() => window.print()}>
            Print This Page
          </button>
        </div>
      </div>
    </div>
  );
}

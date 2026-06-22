export default function CookieBanner({ onAccept, onViewPolicy }) {
  return (
    <div style={{
      position: "fixed",
      bottom: 0,
      left: 0,
      right: 0,
      background: "#fff",
      borderTop: "1px solid #e8e4dc",
      boxShadow: "0 -4px 20px rgba(0,0,0,0.08)",
      zIndex: 999,
      padding: "20px 24px",
    }}>
      <div style={{
        maxWidth: "1280px",
        margin: "0 auto",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "24px",
        flexWrap: "wrap",
      }}>
        <p style={{ fontSize: "13px", color: "#555", lineHeight: 1.6, maxWidth: "700px", margin: 0 }}>
          This website uses essential cookies to ensure proper functionality and analytics cookies to help us improve your experience. By clicking "Accept," you consent to our use of cookies. 
          See our{" "}
          <button
            onClick={onViewPolicy}
            style={{ color: "#c9a94e", textDecoration: "underline", background: "none", border: "none", cursor: "pointer", fontFamily: "inherit", fontSize: "13px", padding: 0 }}
          >
            Cookie Policy
          </button>{" "}
          for details.
        </p>
        <div style={{ display: "flex", gap: "12px" }}>
          <button
            onClick={onAccept}
            style={{
              background: "#1a2744",
              color: "#fff",
              border: "none",
              padding: "10px 28px",
              borderRadius: "6px",
              fontSize: "13px",
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: "inherit",
              whiteSpace: "nowrap",
            }}
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}

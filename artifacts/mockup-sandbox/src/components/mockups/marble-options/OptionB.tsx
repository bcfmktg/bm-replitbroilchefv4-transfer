export function OptionB() {
  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", minHeight: "100vh", display: "flex", alignItems: "center" }}>
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=DM+Sans:wght@400;500&display=swap" rel="stylesheet" />
      {/* Full-bleed marble — the writing surface for the manifesto */}
      <div style={{ position: "relative", width: "100%", minHeight: 340, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <img src="/__mockup/marble-02.jpg" alt="" style={{
          position: "absolute", inset: 0, width: "100%", height: "100%",
          objectFit: "cover", objectPosition: "center 40%", opacity: 1
        }} />
        {/* Strong teal overlay so it reads as brand, not just a photo */}
        <div style={{
          position: "absolute", inset: 0,
          background: "rgba(0,43,43,0.82)"
        }} />
        {/* Content — centred editorial */}
        <div style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "64px 80px", maxWidth: 780, margin: "0 auto" }}>
          {/* Decorative rule */}
          <div style={{ display: "flex", alignItems: "center", gap: 16, justifyContent: "center", marginBottom: 40 }}>
            <div style={{ flex: 1, height: 1, background: "rgba(158,217,207,0.3)" }} />
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#c8a96e" }} />
            <div style={{ flex: 1, height: 1, background: "rgba(158,217,207,0.3)" }} />
          </div>
          <blockquote style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 42, fontStyle: "italic", fontWeight: 400,
            color: "#f5f0ea", lineHeight: 1.2, margin: "0 0 32px"
          }}>
            "We don't make outdoor grills.<br />We make outdoor kitchens."
          </blockquote>
          <div style={{ display: "flex", alignItems: "center", gap: 16, justifyContent: "center", marginBottom: 28 }}>
            <div style={{ flex: 1, height: 1, background: "rgba(158,217,207,0.2)" }} />
            <div style={{ flex: 1, height: 1, background: "rgba(158,217,207,0.2)" }} />
          </div>
          <p style={{ fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: "#9ed9cf", margin: 0 }}>BroilChef · Founded 1984 · European Design Tradition</p>
        </div>
      </div>
    </div>
  );
}

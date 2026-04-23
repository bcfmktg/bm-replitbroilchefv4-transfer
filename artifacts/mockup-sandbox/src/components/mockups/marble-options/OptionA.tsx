export function OptionA() {
  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#002b2b", display: "flex", alignItems: "stretch", minHeight: "100vh" }}>
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=DM+Sans:wght@400;500&display=swap" rel="stylesheet" />
      <div style={{ width: "100%", position: "relative", overflow: "hidden", padding: "64px 80px", display: "flex", flexDirection: "column", justifyContent: "center", minHeight: 340 }}>
        {/* Marble as environmental context — anchored right, fading left */}
        <div style={{
          position: "absolute", inset: 0, zIndex: 0,
          background: "linear-gradient(to right, #002b2b 32%, transparent 65%)"
        }} />
        <img src="/__mockup/marble-02.jpg" alt="" style={{
          position: "absolute", inset: 0, width: "100%", height: "100%",
          objectFit: "cover", objectPosition: "center",
          opacity: 0.55, mixBlendMode: "luminosity", zIndex: 0
        }} />
        <div style={{
          position: "absolute", inset: 0, zIndex: 1,
          background: "linear-gradient(to right, rgba(0,43,43,0.98) 30%, rgba(0,43,43,0.55) 58%, transparent 78%)"
        }} />
        {/* Content */}
        <div style={{ position: "relative", zIndex: 2, maxWidth: 520 }}>
          <div style={{ width: 36, height: 2, background: "#9ed9cf", marginBottom: 24 }} />
          <p style={{ fontFamily: "'DM Sans'", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: "#9ed9cf", marginBottom: 20, margin: "0 0 20px" }}>Designed for the spaces you love</p>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 44, fontWeight: 400, fontStyle: "italic",
            color: "#f5f0ea", lineHeight: 1.1, margin: "0 0 20px"
          }}>
            Built to stand beside<br />the best surfaces in your home.
          </h2>
          <p style={{ fontSize: 15, color: "rgba(245,240,234,0.65)", lineHeight: 1.6, margin: "0 0 32px", maxWidth: 400 }}>
            BroilChef grills are designed with your outdoor kitchen in mind — the proportions, finishes, and materials that complement marble, granite, and premium stone.
          </p>
          <a href="#" style={{ fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase", color: "#9ed9cf", textDecoration: "none", borderBottom: "1px solid rgba(158,217,207,0.4)", paddingBottom: 3 }}>Explore outdoor kitchen configurations →</a>
        </div>
        {/* Right label */}
        <div style={{ position: "absolute", right: 48, bottom: 36, zIndex: 2, textAlign: "right" }}>
          <p style={{ fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(158,217,207,0.35)", margin: 0 }}>The environment it's designed for</p>
        </div>
      </div>
    </div>
  );
}

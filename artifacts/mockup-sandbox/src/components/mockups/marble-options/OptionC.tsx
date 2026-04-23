export function OptionC() {
  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", minHeight: "100vh", display: "flex", alignItems: "center" }}>
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=DM+Sans:wght@400;500&display=swap" rel="stylesheet" />
      <div style={{ width: "100%", display: "flex", minHeight: 340 }}>
        {/* LEFT — marble surface */}
        <div style={{ flex: 1, position: "relative", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "48px 52px" }}>
          <img src="/__mockup/marble-02.jpg" alt="" style={{
            position: "absolute", inset: 0, width: "100%", height: "100%",
            objectFit: "cover", objectPosition: "center"
          }} />
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(to top, rgba(0,43,43,0.85) 0%, rgba(0,43,43,0.25) 60%, transparent 100%)"
          }} />
          <div style={{ position: "relative", zIndex: 2 }}>
            <p style={{ fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: "#9ed9cf", margin: "0 0 10px" }}>The surface it lives beside</p>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 28, fontStyle: "italic", color: "#f5f0ea",
              margin: 0, lineHeight: 1.2
            }}>Premium stone.<br />Marble. Granite.</p>
          </div>
        </div>

        {/* DIVIDER */}
        <div style={{ width: 1, background: "rgba(158,217,207,0.18)", flexShrink: 0, position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "#001e1e", padding: "12px 10px", position: "absolute", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
            <div style={{ width: 1, height: 24, background: "rgba(158,217,207,0.3)" }} />
            <div style={{ width: 24, height: 24, border: "1px solid rgba(200,169,110,0.5)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: 4, height: 4, background: "#c8a96e", borderRadius: "50%" }} />
            </div>
            <div style={{ width: 1, height: 24, background: "rgba(158,217,207,0.3)" }} />
          </div>
        </div>

        {/* RIGHT — stainless surface */}
        <div style={{ flex: 1, background: "#002b2b", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "48px 52px", position: "relative", overflow: "hidden" }}>
          {/* Brushed stainless texture via CSS gradient */}
          <div style={{
            position: "absolute", inset: 0,
            background: "repeating-linear-gradient(90deg, rgba(158,217,207,0.03) 0px, rgba(158,217,207,0.03) 1px, transparent 1px, transparent 6px)",
          }} />
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(135deg, rgba(158,217,207,0.07) 0%, transparent 50%, rgba(0,43,43,0.4) 100%)"
          }} />
          <div style={{ position: "relative", zIndex: 2 }}>
            <p style={{ fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: "#9ed9cf", margin: "0 0 10px" }}>The surface it's built from</p>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 28, fontStyle: "italic", color: "#f5f0ea",
              margin: 0, lineHeight: 1.2
            }}>304 commercial-grade<br />stainless steel.</p>
          </div>
          {/* Spec callout */}
          <div style={{ position: "absolute", top: 48, right: 52, textAlign: "right" }}>
            <p style={{ fontSize: 42, fontFamily: "'Cormorant Garamond', serif", color: "#c8a96e", fontWeight: 600, margin: 0, lineHeight: 1 }}>304</p>
            <p style={{ fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(158,217,207,0.5)", margin: "4px 0 0" }}>Grade stainless</p>
          </div>
        </div>
      </div>
    </div>
  );
}

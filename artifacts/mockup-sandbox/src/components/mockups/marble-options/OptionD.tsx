export function OptionD() {
  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#f5f0ea", minHeight: "100vh", display: "flex", alignItems: "center" }}>
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=DM+Sans:wght@400;500&display=swap" rel="stylesheet" />
      <div style={{ width: "100%" }}>
        {/* Marble serves as section-topper — a thin architectural band with caption */}
        <div style={{ position: "relative", height: 120, overflow: "hidden" }}>
          <img src="/__mockup/marble-02.jpg" alt="" style={{
            position: "absolute", inset: 0, width: "100%", height: "100%",
            objectFit: "cover", objectPosition: "center 30%"
          }} />
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(to right, rgba(0,43,43,0.72) 0%, rgba(0,43,43,0.48) 50%, rgba(0,43,43,0.72) 100%)"
          }} />
          {/* Caption — anchors the marble with context */}
          <div style={{
            position: "absolute", inset: 0, display: "flex",
            alignItems: "center", justifyContent: "center",
            flexDirection: "column", gap: 8
          }}>
            <p style={{ fontSize: 11, letterSpacing: "0.24em", textTransform: "uppercase", color: "#9ed9cf", margin: 0 }}>Proven on the world's finest patios</p>
            <div style={{ width: 48, height: 1, background: "rgba(158,217,207,0.4)" }} />
          </div>
          {/* Cream fade at bottom — bleeds into review cards naturally */}
          <div style={{
            position: "absolute", bottom: 0, left: 0, right: 0, height: 40,
            background: "linear-gradient(to bottom, transparent, #f5f0ea)"
          }} />
        </div>

        {/* Review cards — on cream, no marble overlap */}
        <div style={{ padding: "32px 80px 64px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {/* Section heading */}
          <div style={{ gridColumn: "1/-1", marginBottom: 16, display: "flex", alignItems: "baseline", gap: 24 }}>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 40, fontWeight: 400, fontStyle: "italic", color: "#002b2b", margin: 0, lineHeight: 1.1 }}>
              The grill your guests <em style={{ color: "#002b2b" }}>will ask about.</em>
            </h2>
          </div>
          {[
            { quote: '"The 82,000 BTUs hits differently. Preheated in 8 minutes. The 304 stainless still looks brand new after two seasons."', by: "Tina W. · Scottsdale, AZ" },
            { quote: '"I compared this to Napoleon and Weber for three weeks. The build quality at this price point is not close."', by: "Marcus T. · Austin, TX" }
          ].map((r, i) => (
            <div key={i} style={{
              background: "#ffffff",
              border: "1px solid rgba(192,181,168,0.4)",
              borderTop: "2px solid #c8a96e",
              padding: "32px 36px"
            }}>
              <div style={{ fontSize: 18, color: "#002b2b", letterSpacing: 3, marginBottom: 16 }}>★★★★★</div>
              <p style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 22, fontStyle: "italic", color: "#002b2b",
                lineHeight: 1.25, margin: "0 0 20px"
              }}>{r.quote}</p>
              <p style={{ fontSize: 13, fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "#7a6f65", margin: 0 }}>{r.by}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

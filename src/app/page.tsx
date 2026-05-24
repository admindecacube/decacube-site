import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Deca Cube Ltd — Software Company",
  description: "Deca Cube Ltd is a software company registered in England and Wales. We build tools for the construction industry.",
};

const S = {
  cream: "#f5f1ea", cream2: "#ede9e0", cream3: "#e6e1d6",
  white: "#ffffff", t1: "#1a1610", t2: "#6b5f50", t3: "#a89880", t4: "#c8bfb0",
  border: "rgba(0,0,0,0.08)", borderMd: "rgba(0,0,0,0.13)",
  terra: "#c8733a", terraBg: "#fdf0e8",
  green: "#2d5e38", greenBg: "#ebf4ed",
};

const CubeIcon = ({ size = 14, stroke = "#f5f1ea" }: { size?: number; stroke?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2L2 7l10 5 10-5-10-5M2 17l10 5 10-5M2 12l10 5 10-5" />
  </svg>
);

export default function DecaCubePage() {
  return (
    <div style={{ fontFamily: "'Inter', system-ui, -apple-system, sans-serif", background: S.cream2, color: S.t1, fontSize: 16, lineHeight: "1.6", WebkitFontSmoothing: "antialiased" as const }}>

      {/* ── NAV ── */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "rgba(245,241,234,0.95)",
        backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)",
        borderBottom: `1px solid ${S.border}`,
        padding: "0 2.5rem", height: 58,
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <a href="/" style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 15, fontWeight: 600, color: S.t1, textDecoration: "none" }}>
          <div style={{ width: 26, height: 26, background: S.t1, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <CubeIcon />
          </div>
          Deca Cube Ltd
        </a>
        <div className="dc-nav-links" style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
          <a href="#products" style={{ fontSize: 14, fontWeight: 400, color: S.t2, textDecoration: "none" }}>Products</a>
          <a href="#about" style={{ fontSize: 14, fontWeight: 400, color: S.t2, textDecoration: "none" }}>About</a>
          <a href="mailto:admin@decacube.com" style={{ fontSize: 14, fontWeight: 400, color: S.t2, textDecoration: "none" }}>Contact</a>
        </div>
      </nav>

      <main>

        {/* ── HERO ── */}
        <section style={{ maxWidth: 1080, margin: "0 auto", padding: "5rem 2.5rem 4rem" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 12, fontWeight: 500, color: S.terra, letterSpacing: "0.05em", textTransform: "uppercase" as const, marginBottom: "1.75rem" }}>
            <span style={{ width: 5, height: 5, background: S.terra, borderRadius: "50%", display: "inline-block" }} />
            Software company · Est. 2026
          </div>
          <h1 style={{ fontSize: "clamp(2.4rem, 5vw, 4rem)", fontWeight: 600, lineHeight: 1.15, letterSpacing: "-0.02em", color: S.t1, maxWidth: 640, marginBottom: "1.5rem" }}>
            Software built for where work actually happens
          </h1>

          <div className="dc-hero-grid" style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: "4rem", alignItems: "start", marginTop: "0.5rem" }}>
            <p style={{ fontSize: 16, color: S.t2, lineHeight: 1.75, maxWidth: 460 }}>
              We build focused software for industries that have been underserved by technology. Starting with construction — where quality control still runs on paper, memory, and WhatsApp messages.
            </p>

            {/* Company meta card */}
            <div style={{ background: S.white, border: `1px solid ${S.border}`, borderRadius: 14, overflow: "hidden" }}>
              <div style={{ padding: "1rem 1.25rem", borderBottom: `1px solid ${S.border}`, fontSize: 11, fontWeight: 600, color: S.t3, letterSpacing: "0.06em", textTransform: "uppercase" as const, background: S.cream }}>
                Company details
              </div>
              {[
                ["Registered", "England & Wales"],
                ["Company no.", "17153306"],
                ["Products", "1 live"],
                ["ICO", "ZC127083"],
                ["Contact", "admin@decacube.com"],
              ].map(([key, val], i, arr) => (
                <div key={key} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "0.75rem 1.25rem", borderBottom: i < arr.length - 1 ? `1px solid ${S.border}` : "none", gap: "1rem" }}>
                  <span style={{ fontSize: 12, fontWeight: 500, color: S.t3, flexShrink: 0 }}>{key}</span>
                  <span style={{ fontSize: 13, fontWeight: 500, color: S.t1, textAlign: "right" as const }}>{val}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <hr style={{ border: "none", borderTop: `1px solid ${S.border}` }} />

        {/* ── PRODUCTS ── */}
        <section id="products" style={{ maxWidth: 1080, margin: "0 auto", padding: "4rem 2.5rem" }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: S.t3, letterSpacing: "0.08em", textTransform: "uppercase" as const, marginBottom: "1.5rem" }}>Our products</div>

          {/* InspectCube — live */}
          <a href="https://inspectcube.com" target="_blank" rel="noopener noreferrer" style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", gap: "2rem", padding: "2rem 0", borderTop: `1px solid ${S.border}`, textDecoration: "none", color: "inherit" }} className="dc-product-row">
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11, fontWeight: 600, padding: "0.2rem 0.6rem", borderRadius: "100px", marginBottom: "0.6rem", background: S.greenBg, color: S.green }}>
                <span style={{ width: 5, height: 5, background: S.green, borderRadius: "50%", display: "inline-block" }} />
                Live · Construction
              </div>
              <div style={{ fontSize: "1.5rem", fontWeight: 600, letterSpacing: "-0.01em", marginBottom: "0.4rem", color: S.t1 }}>InspectCube</div>
              <p style={{ fontSize: 14, color: S.t2, lineHeight: 1.65, maxWidth: 520, margin: 0 }}>
                Site inspection and snag tracking for construction supervisors and operatives. QA checklists, drawing annotations, photo evidence, PDF sign-off reports — in one mobile app that works offline.
              </p>
            </div>
            <div className="dc-arrow-btn" style={{ width: 40, height: 40, border: `1px solid ${S.borderMd}`, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: S.t3, flexShrink: 0 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
              </svg>
            </div>
          </a>

          {/* Next product — coming soon */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", gap: "2rem", padding: "2rem 0", borderTop: `1px solid ${S.border}`, borderBottom: `1px solid ${S.border}`, opacity: 0.4, cursor: "default" }}>
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11, fontWeight: 600, padding: "0.2rem 0.6rem", borderRadius: "100px", marginBottom: "0.6rem", background: S.cream2, color: S.t3 }}>
                In development
              </div>
              <div style={{ fontSize: "1.5rem", fontWeight: 600, letterSpacing: "-0.01em", marginBottom: "0.4rem", color: S.t1 }}>Next product</div>
              <p style={{ fontSize: 14, color: S.t2, lineHeight: 1.65, maxWidth: 520, margin: 0 }}>
                We&apos;re building our next tool. Follow along to find out what&apos;s coming.
              </p>
            </div>
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section id="about" style={{ background: S.cream, borderTop: `1px solid ${S.border}`, borderBottom: `1px solid ${S.border}`, padding: "4rem 2.5rem" }}>
          <div className="dc-about-inner" style={{ maxWidth: 1080, margin: "0 auto", display: "grid", gridTemplateColumns: "260px 1fr", gap: "4rem", alignItems: "start" }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 600, color: S.t3, letterSpacing: "0.08em", textTransform: "uppercase" as const, marginBottom: "0.75rem" }}>About us</div>
              <h2 style={{ fontSize: "1.6rem", fontWeight: 600, lineHeight: 1.25, letterSpacing: "-0.01em", color: S.t1, position: "sticky" as const, top: 72 }}>Built for the real world</h2>
            </div>
            <div style={{ display: "flex", flexDirection: "column" as const, gap: "1.1rem" }}>
              <p style={{ fontSize: 15, color: S.t2, lineHeight: 1.8, margin: 0 }}>Deca Cube Ltd was founded on a simple observation: the people who build our buildings, fix our roads, and install our infrastructure are still doing quality control with paper forms, phone calls, and memory. The technology exists to do this better. We&apos;re building it.</p>
              <p style={{ fontSize: 15, color: S.t2, lineHeight: 1.8, margin: 0 }}>Our first product, InspectCube, gives construction supervisors and operatives the tools to track snags, run QA inspections, and produce sign-off documentation — all from a mobile app that doesn&apos;t need a signal to work.</p>
              <p style={{ fontSize: 15, color: S.t2, lineHeight: 1.8, margin: 0 }}>We&apos;re a small team. We ship real software, talk to real users, and improve quickly. If you&apos;re working in construction and have a problem worth solving, we&apos;d genuinely like to hear from you.</p>
            </div>
          </div>
        </section>

      </main>

      {/* ── FOOTER ── */}
      <footer style={{ background: S.cream2, borderTop: `1px solid ${S.border}`, padding: "2.5rem" }}>
        <div style={{ maxWidth: 1080, margin: "0 auto", display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "2rem", flexWrap: "wrap" as const }}>
          <div style={{ fontSize: 12, color: S.t3, lineHeight: 2 }}>
            <strong style={{ color: S.t2, fontWeight: 500 }}>Deca Cube Ltd</strong> is registered in England and Wales.<br />
            Company number: <strong style={{ color: S.t2, fontWeight: 500 }}>17153306</strong><br />
            Registered office: <strong style={{ color: S.t2, fontWeight: 500 }}>71-75 Shelton Street, Covent Garden, London, WC2H 9JQ</strong><br />
            ICO registration: <strong style={{ color: S.t2, fontWeight: 500 }}>ZC127083</strong><br />
            &copy; 2026 Deca Cube Ltd. All rights reserved.
          </div>
          <div style={{ display: "flex", flexDirection: "column" as const, alignItems: "flex-end", gap: "0.75rem" }}>
            <div style={{ width: 32, height: 32, background: S.t1, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <CubeIcon size={16} />
            </div>
            <div style={{ display: "flex", gap: "1.5rem" }}>
              {[
                ["InspectCube", "https://inspectcube.com"],
                ["Privacy", "https://inspectcube.com/privacy"],
                ["Terms", "https://inspectcube.com/terms"],
                ["Email us", "mailto:admin@decacube.com"],
              ].map(([label, href]) => (
                <a key={label} href={href} style={{ fontSize: 12, color: S.t3, textDecoration: "none" }}>{label}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        @media (max-width: 720px) {
          .dc-nav-links { display: none !important; }
          .dc-hero-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
          .dc-about-inner { grid-template-columns: 1fr !important; gap: 1.5rem !important; }
          .dc-product-row { grid-template-columns: 1fr !important; }
        }
        .dc-product-row:hover .dc-arrow-btn {
          border-color: #c8733a !important;
          color: #c8733a !important;
        }
      `}</style>
    </div>
  );
}

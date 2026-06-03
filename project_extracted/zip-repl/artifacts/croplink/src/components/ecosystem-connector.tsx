import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const GOLD = "#D4A017";
const SPRING = { type: "spring" as const, stiffness: 200, damping: 26 };

/* ── Tractor ── */
function TractorImg() {
  return (
    <img
      src="/tractor.svg"
      width={80}
      height={53}
      draggable={false}
      style={{
        display: "block",
        userSelect: "none",
        filter: [
          "brightness(1.4)",
          "saturate(0.5)",
          "sepia(0.3)",
          "hue-rotate(-6deg)",
          "drop-shadow(0 2px 8px rgba(212,161,23,0.6))",
        ].join(" "),
      }}
      alt="tractor"
    />
  );
}

/* ── Icons ── */
const IconUsers = ({ c = GOLD }: { c?: string }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);
const IconBank = ({ c = GOLD }: { c?: string }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/>
    <line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/>
    <line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/>
  </svg>
);
const IconContract = ({ c = GOLD }: { c?: string }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
  </svg>
);
const IconShield = ({ c = GOLD }: { c?: string }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    <rect x="9" y="10" width="6" height="5" rx="1"/><path d="M12 10V8a1 1 0 0 1 2 0"/>
  </svg>
);

/* ── Data ── */
const LAYERS = [
  {
    Icon: IconUsers, iconC: GOLD, num: "01",
    tag: "Farmer Aggregation",
    title: "FPO Compatible",
    sub: "We never contract with individual farmers.",
    body: "CropLink works exclusively through registered Farmer Producer Organisations — the legal collective representing 500–5,000 smallholder farmers. The FPO handles local onboarding, field verification, and last-mile trust. Buyers get one accountable partner. Farmers get institutional protection, collective bargaining power, and a local point of contact in their language.",
    bullets: ["50,000+ FPOs active across India", "FPO is the legal counterparty", "Registered under Companies Act or Cooperative Societies Act"],
    stat: "50,000+",
    statLabel: "registered FPOs",
    muted: false,
  },
  {
    Icon: IconBank, iconC: GOLD, num: "02",
    tag: "Policy Alignment",
    title: "Govt Scheme Ready",
    sub: "Zero friction with existing government programs.",
    body: "Every CropLink contract is architected to sit alongside — not compete with — PMFBY crop insurance, PM-KISAN direct benefit transfers, and NABARD credit lines. Our price floors are calibrated above MSP. A farmer can hold a CropLink contract and participate in any government scheme simultaneously. SFAC has reviewed the model.",
    bullets: ["NABARD & SFAC aligned", "PMFBY crop insurance compatible", "Price floors always above MSP"],
    stat: "₹0",
    statLabel: "conflict with schemes",
    muted: false,
  },
  {
    Icon: IconContract, iconC: GOLD, num: "03",
    tag: "Contract Structure",
    title: "Structured Contracts",
    sub: "Both sides sign before the first seed goes in.",
    body: "CropLink uses range-based pre-harvest agreements — not rigid fixed prices. The buyer commits to a ₹X–₹Y per quintal range. The FPO commits to volume and delivery window. If the market price at harvest exceeds the ceiling, farmers capture 70% of the upside. If it drops below the floor, the buyer absorbs the difference. No post-harvest renegotiation. Ever.",
    bullets: ["Farmer-first 70% upside sharing", "Signed before sowing — every time", "Legally reviewed, bilingual contracts"],
    stat: "70%",
    statLabel: "farmer upside share",
    muted: false,
  },
  {
    Icon: IconShield, iconC: "rgba(255,255,255,0.3)", num: "04",
    tag: "Payment Security",
    title: "Escrow Payment",
    sub: "No more 30–90 day invoicing delays.",
    body: "Once delivery is confirmed and quality graded, payment moves from buyer-held escrow to the FPO within 48 hours — no receivables cycle, no collection risk for farmers. This is our Year 2 roadmap item, currently in legal and regulatory review with our banking partners. The architecture is designed, the contracts are drafted.",
    bullets: ["48-hour post-delivery settlement", "Currently in legal review", "Launching Year 2"],
    stat: "48h",
    statLabel: "settlement target",
    muted: true,
  },
];

const NODE_POS = ["0%", "33.33%", "66.66%", "100%"];

const PULSE_CSS = `
  @keyframes vRing {
    0%   { transform: translate(-50%,-50%) scale(1); opacity: 0.7; }
    100% { transform: translate(-50%,-50%) scale(2.8); opacity: 0; }
  }
  .eco-ring {
    position: absolute; top: 50%; left: 50%;
    width: 18px; height: 18px; border-radius: 50%;
    border: 1.5px solid ${GOLD};
    animation: vRing 1.8s ease-out infinite;
    pointer-events: none;
  }
`;

/* ── Component ── */
export function EcosystemConnector() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const top    = el.offsetTop;
      const height = el.offsetHeight - window.innerHeight;
      setProgress(Math.max(0, Math.min(1, (window.scrollY - top) / height)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Which nodes are lit */
  const passed = [true, progress >= 0.333, progress >= 0.667, progress >= 1];
  /* Active card: highest passed node */
  const activeIdx = passed.lastIndexOf(true);
  const layer = LAYERS[activeIdx];

  /* Rail inset — nodes sit 40px from top/bottom of the rail container */
  const INSET = 40;
  /* Tractor top as a CSS calc string */
  const tractorCSS = `calc(${INSET}px + (100% - ${INSET * 2}px) * ${progress})`;

  return (
    <section
      ref={sectionRef}
      style={{ height: "500vh", position: "relative", background: "#0d2818" }}
    >
      <style>{PULSE_CSS}</style>

      {/* Sticky panel */}
      <div style={{
        position: "sticky",
        top: 0,
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "#0d2818",
        overflow: "hidden",
      }}>

        {/* Subtle dot grid */}
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }} />

        {/* ── Title ── */}
        <div style={{ textAlign: "center", padding: "40px 24px 24px", position: "relative", zIndex: 1, flexShrink: 0 }}>
          <div style={{
            display: "inline-block",
            background: "rgba(212,161,23,0.12)",
            border: "1px solid rgba(212,161,23,0.3)",
            borderRadius: 9999,
            padding: "4px 16px",
            fontFamily: "'DM Sans',sans-serif",
            fontSize: 11, fontWeight: 700,
            letterSpacing: "0.1em",
            color: GOLD,
            textTransform: "uppercase",
            marginBottom: 14,
          }}>
            How it works
          </div>
          <h2 style={{
            fontFamily: "'Syne','Outfit',sans-serif",
            fontWeight: 700,
            fontSize: "clamp(22px, 3vw, 38px)",
            color: "#fff",
            margin: "0 0 8px",
            lineHeight: 1.18,
          }}>
            Built for India's Agricultural Ecosystem
          </h2>
          <p style={{
            fontFamily: "'DM Sans',sans-serif",
            fontSize: 14,
            color: "rgba(255,255,255,0.4)",
            margin: 0,
          }}>
            Scroll to journey through each protection layer
          </p>
        </div>

        {/* ── Body: rail + card ── */}
        <div style={{
          flex: 1,
          display: "flex",
          minHeight: 0,
          maxWidth: 920,
          width: "100%",
          margin: "0 auto",
          padding: "0 24px 32px",
          position: "relative",
          zIndex: 1,
        }}>

          {/* ──── Rail column ──── */}
          <div style={{ width: 100, flexShrink: 0, position: "relative" }}>

            {/* Percentage-based rail — uses 100% height of flex child */}
            <div style={{ position: "absolute", inset: 0 }}>

              {/* Track background */}
              <div style={{
                position: "absolute",
                left: 50, top: INSET, bottom: INSET,
                width: 2,
                background: "rgba(255,255,255,0.1)",
                borderRadius: 9999,
              }} />

              {/* Gold fill */}
              <div style={{
                position: "absolute",
                left: 50, top: INSET,
                width: 2,
                height: `calc((100% - ${INSET * 2}px) * ${progress})`,
                background: `linear-gradient(180deg, #b8860b, ${GOLD} 60%, #f0c040)`,
                borderRadius: 9999,
                boxShadow: "0 0 10px rgba(212,161,23,0.5)",
                transition: "height 0.06s linear",
              }} />

              {/* Nodes */}
              {LAYERS.map((l, i) => {
                const isLit = passed[i] && !l.muted;
                return (
                  <div
                    key={i}
                    style={{
                      position: "absolute",
                      left: 50,
                      top: i === 0
                        ? INSET
                        : i === LAYERS.length - 1
                        ? undefined
                        : `calc(${INSET}px + (100% - ${INSET * 2}px) * ${i / (LAYERS.length - 1)})`,
                      bottom: i === LAYERS.length - 1 ? INSET : undefined,
                      transform: "translate(-50%, -50%)",
                      zIndex: 3,
                    }}
                  >
                    {isLit && <div className="eco-ring" />}
                    {/* Node number label */}
                    <div style={{
                      position: "absolute",
                      right: "calc(100% + 8px)",
                      top: "50%",
                      transform: "translateY(-50%)",
                      fontFamily: "'DM Sans',sans-serif",
                      fontSize: 10, fontWeight: 700,
                      letterSpacing: "0.06em",
                      color: isLit ? GOLD : "rgba(255,255,255,0.2)",
                      transition: "color 0.3s",
                      whiteSpace: "nowrap",
                    }}>
                      {l.num}
                    </div>
                    {/* Circle */}
                    <div style={{
                      width: 16, height: 16, borderRadius: "50%",
                      background: isLit ? GOLD : "rgba(255,255,255,0.12)",
                      border: `2px solid ${isLit ? GOLD : "rgba(255,255,255,0.2)"}`,
                      boxShadow: isLit ? "0 0 16px rgba(212,161,23,0.75)" : "none",
                      transition: "background 0.35s, box-shadow 0.35s",
                      position: "relative", zIndex: 2,
                    }} />
                    {/* Horizontal connector to card */}
                    {activeIdx === i && (
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        style={{
                          position: "absolute",
                          left: "100%",
                          top: "50%",
                          transform: "translateY(-50%)",
                          transformOrigin: "left center",
                          width: 36, height: 2,
                          background: `linear-gradient(90deg, ${GOLD}, rgba(212,161,23,0.3))`,
                        }}
                      />
                    )}
                  </div>
                );
              })}

              {/* Tractor */}
              <div style={{
                position: "absolute",
                left: 50,
                top: tractorCSS,
                transform: "translate(calc(-100% - 8px), -50%)",
                transition: "top 0.06s linear",
                zIndex: 10,
              }}>
                <TractorImg />
              </div>

            </div>
          </div>

          {/* ──── Card column ──── */}
          <div style={{
            flex: 1,
            position: "relative",
            paddingLeft: 48,
            display: "flex",
            alignItems: "center",
          }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIdx}
                initial={{ opacity: 0, x: 28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={SPRING}
                style={{ width: "100%", opacity: layer.muted ? 0.55 : 1 }}
              >
                {/* Tag pill */}
                <div style={{
                  display: "inline-flex", alignItems: "center", gap: 8,
                  marginBottom: 16,
                }}>
                  <div style={{
                    width: 6, height: 6, borderRadius: "50%",
                    background: layer.muted ? "rgba(255,255,255,0.3)" : GOLD,
                  }} />
                  <span style={{
                    fontFamily: "'DM Sans',sans-serif",
                    fontSize: 11, fontWeight: 700,
                    letterSpacing: "0.1em",
                    color: layer.muted ? "rgba(255,255,255,0.35)" : GOLD,
                    textTransform: "uppercase" as const,
                  }}>
                    Layer {layer.num} — {layer.tag}
                  </span>
                </div>

                {/* Card */}
                <div style={{
                  background: "rgba(255,255,255,0.04)",
                  border: `1px solid ${layer.muted ? "rgba(255,255,255,0.08)" : "rgba(212,161,23,0.3)"}`,
                  borderRadius: 16,
                  padding: "24px 28px",
                  position: "relative",
                  overflow: "hidden",
                }}>
                  {/* Subtle corner glow */}
                  {!layer.muted && (
                    <div style={{
                      position: "absolute", top: 0, right: 0,
                      width: 120, height: 120,
                      background: "radial-gradient(circle at top right, rgba(212,161,23,0.08), transparent 70%)",
                      pointerEvents: "none",
                    }} />
                  )}

                  {/* Icon + title row */}
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 16, marginBottom: 16 }}>
                    <div style={{
                      width: 48, height: 48, borderRadius: 12, flexShrink: 0,
                      background: layer.muted ? "rgba(255,255,255,0.05)" : "rgba(212,161,23,0.1)",
                      border: `1px solid ${layer.muted ? "rgba(255,255,255,0.08)" : "rgba(212,161,23,0.25)"}`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <layer.Icon c={layer.iconC} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{
                        fontFamily: "'Syne','Outfit',sans-serif",
                        fontWeight: 700, fontSize: 22,
                        color: "#fff", lineHeight: 1.2, marginBottom: 4,
                      }}>
                        {layer.title}
                      </div>
                      <div style={{
                        fontFamily: "'DM Sans',sans-serif",
                        fontSize: 13, color: "rgba(255,255,255,0.45)",
                      }}>
                        {layer.sub}
                      </div>
                    </div>
                    {/* Big stat */}
                    <div style={{ textAlign: "right", flexShrink: 0 }}>
                      <div style={{
                        fontFamily: "'Syne','Outfit',sans-serif",
                        fontWeight: 700, fontSize: 28,
                        color: layer.muted ? "rgba(255,255,255,0.25)" : GOLD,
                        lineHeight: 1,
                      }}>
                        {layer.stat}
                      </div>
                      <div style={{
                        fontFamily: "'DM Sans',sans-serif",
                        fontSize: 11, color: "rgba(255,255,255,0.3)",
                        marginTop: 3,
                      }}>
                        {layer.statLabel}
                      </div>
                    </div>
                  </div>

                  {/* Divider */}
                  <div style={{ height: 1, background: "rgba(255,255,255,0.07)", marginBottom: 16 }} />

                  {/* Body text */}
                  <p style={{
                    fontFamily: "'DM Sans',sans-serif",
                    fontSize: 14, lineHeight: 1.75,
                    color: "rgba(255,255,255,0.68)",
                    margin: "0 0 18px",
                  }}>
                    {layer.body}
                  </p>

                  {/* Bullets */}
                  <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
                    {layer.bullets.map((b) => (
                      <div key={b} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{
                          width: 5, height: 5, borderRadius: "50%", flexShrink: 0,
                          background: layer.muted ? "rgba(255,255,255,0.2)" : GOLD,
                        }} />
                        <span style={{
                          fontFamily: "'DM Sans',sans-serif",
                          fontSize: 13,
                          color: "rgba(255,255,255,0.52)",
                        }}>
                          {b}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Scroll nudge on first card */}
                {activeIdx === 0 && progress < 0.05 && (
                  <motion.div
                    animate={{ opacity: [0.4, 0.8, 0.4] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    style={{
                      marginTop: 18,
                      fontFamily: "'DM Sans',sans-serif",
                      fontSize: 12, letterSpacing: "0.07em",
                      color: "rgba(255,255,255,0.28)",
                    }}
                  >
                    scroll down to continue ↓
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

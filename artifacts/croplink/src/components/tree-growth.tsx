import { motion } from "framer-motion";

const GOLD = "#D4A017";

const rows = [
  {
    n: "01",
    title: "FPO Compatible",
    sub: "Works through registered farmer groups",
    stat: "50,000+ FPOs",
    muted: false,
  },
  {
    n: "02",
    title: "Govt Scheme Ready",
    sub: "NABARD & SFAC aligned",
    stat: "Zero friction",
    muted: false,
  },
  {
    n: "03",
    title: "Structured Contracts",
    sub: "Signed before the first seed goes in",
    stat: "Pre-harvest always",
    muted: false,
  },
  {
    n: "04",
    title: "Escrow Payment",
    sub: "Secure payment infrastructure",
    stat: "Year 2",
    muted: true,
  },
];

const pills = [
  "Madhya Pradesh — Pilot State",
  "January 2026 — Founded",
  "₹0 — Farmer Fees",
];

export function TreeGrowth() {
  return (
    <section
      style={{
        background: "#0d2818",
        paddingTop: 100,
        paddingBottom: 100,
        width: "100%",
      }}
    >
      {/* Title */}
      <motion.div
        style={{ textAlign: "center", marginBottom: 64, padding: "0 24px" }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <h2
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 700,
            fontSize: "clamp(28px, 4vw, 42px)",
            color: "white",
            margin: "0 0 12px 0",
            lineHeight: 1.15,
          }}
        >
          Built for India's Agricultural Ecosystem
        </h2>
        <p
          style={{
            fontSize: 16,
            color: "rgba(255,255,255,0.5)",
            margin: 0,
          }}
        >
          Every layer connects. Every layer protects.
        </p>
      </motion.div>

      {/* Rows */}
      <div
        style={{
          maxWidth: 860,
          margin: "0 auto",
          padding: "0 24px",
        }}
      >
        {rows.map((row, idx) => (
          <motion.div
            key={row.n}
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              type: "spring",
              stiffness: 120,
              damping: 20,
              delay: idx * 0.15,
            }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 32,
              paddingTop: 28,
              paddingBottom: 28,
              borderBottom: "1px solid rgba(255,255,255,0.06)",
              opacity: row.muted ? 0.35 : 1,
            }}
          >
            {/* Number */}
            <div
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700,
                fontSize: 48,
                color: `rgba(212,161,23,${row.muted ? 0.15 : 0.2})`,
                minWidth: 80,
                lineHeight: 1,
                flexShrink: 0,
              }}
            >
              {row.n}
            </div>

            {/* Text */}
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  fontSize: 22,
                  color: "white",
                  lineHeight: 1.2,
                }}
              >
                {row.title}
              </div>
              <div
                style={{
                  fontSize: 14,
                  color: "rgba(255,255,255,0.45)",
                  marginTop: 4,
                }}
              >
                {row.sub}
              </div>
            </div>

            {/* Stat */}
            <div style={{ textAlign: "right", flexShrink: 0 }}>
              {row.muted ? (
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
                  <span
                    style={{
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 700,
                      fontSize: 22,
                      color: GOLD,
                    }}
                  >
                    {row.stat}
                  </span>
                  <span
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: 20,
                      padding: "4px 12px",
                      fontSize: 11,
                      color: "rgba(255,255,255,0.25)",
                      whiteSpace: "nowrap",
                    }}
                  >
                    COMING SOON
                  </span>
                </div>
              ) : (
                <span
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    fontSize: 22,
                    color: GOLD,
                  }}
                >
                  {row.stat}
                </span>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Pills */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.8 }}
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 12,
          marginTop: 48,
          padding: "0 24px",
        }}
      >
        {pills.map((label) => (
          <span
            key={label}
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 20,
              padding: "8px 20px",
              fontSize: 13,
              color: "rgba(255,255,255,0.5)",
            }}
          >
            {label}
          </span>
        ))}
      </motion.div>
    </section>
  );
}

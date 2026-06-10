import { motion } from "framer-motion";

const GREEN = "#1B4332";
const GOLD = "#D4A017";

const labelCap: React.CSSProperties = {
  fontSize: 11,
  color: GOLD,
  letterSpacing: "2px",
  fontWeight: 700,
  textTransform: "uppercase",
  marginBottom: 6,
};

const titleStyle: React.CSSProperties = {
  fontFamily: "'Syne', sans-serif",
  fontWeight: 700,
  fontSize: 26,
  color: GREEN,
  lineHeight: 1.2,
};

const bodyStyle: React.CSSProperties = {
  fontSize: 13,
  color: "rgba(27,67,50,0.5)",
  marginTop: 6,
  lineHeight: 1.6,
};

const pointAnim = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true as const, margin: "-100px" },
  transition: { type: "spring" as const, stiffness: 80, damping: 18, delay },
});

export function StatColumns() {
  return (
    <div style={{ padding: "100px 24px", background: "#F8F4EE" }}>

      {/* Header row — title left, description right */}
      <div
        style={{
          maxWidth: 900,
          margin: "0 auto 72px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: 40,
        }}
      >
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 80, damping: 18 }}
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 700,
            fontSize: 42,
            color: GREEN,
            maxWidth: 400,
            lineHeight: 1.15,
            margin: 0,
          }}
        >
          What We're Building Toward
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 80, damping: 18, delay: 0.1 }}
          style={{
            fontSize: 14,
            color: "rgba(27,67,50,0.55)",
            maxWidth: 280,
            lineHeight: 1.7,
            margin: 0,
            paddingTop: 6,
          }}
        >
          CropLink is in active pilot development in Madhya Pradesh. These are our Year 1 targets.
        </motion.p>
      </div>

      {/* Main grid */}
      <div
        style={{
          maxWidth: 960,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 160px 1fr",
          gap: 56,
          alignItems: "center",
        }}
      >
        {/* LEFT COLUMN */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", stiffness: 80, damping: 18 }}
          style={{ display: "flex", flexDirection: "column", gap: 48, textAlign: "right" }}
        >
          <motion.div {...pointAnim(0.05)}>
            <div style={labelCap}>Pilot Target</div>
            <div style={titleStyle}>500 Farmers</div>
            <div style={bodyStyle}>Wheat and soybean farmers in Madhya Pradesh, Year 1.</div>
          </motion.div>
          <motion.div {...pointAnim(0.2)}>
            <div style={labelCap}>For Farmers, Always</div>
            <div style={titleStyle}>₹0 Hidden Fees</div>
            <div style={bodyStyle}>CropLink charges only the buyer. Farmers pay nothing. Ever.</div>
          </motion.div>
        </motion.div>

        {/* CENTER — wheat + connector lines */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 80, damping: 16, delay: 0.05 }}
          style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}
        >
          {/* Glow circle */}
          <div
            style={{
              position: "absolute",
              width: 120,
              height: 120,
              background: "rgba(212,161,23,0.08)",
              borderRadius: "50%",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              pointerEvents: "none",
            }}
          />

          {/* Animated connector lines via SVG pathLength */}
          {[38, 68].map((pct, i) => (
            <svg
              key={pct}
              style={{
                position: "absolute",
                left: -420,
                width: 840,
                top: `${pct}%`,
                height: 2,
                overflow: "visible",
                pointerEvents: "none",
              }}
              viewBox="0 0 840 2"
              preserveAspectRatio="none"
            >
              <motion.line
                x1="0" y1="1" x2="840" y2="1"
                stroke="rgba(212,161,23,0.3)"
                strokeWidth="1"
                strokeDasharray="4 4"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 + i * 0.1 }}
              />
            </svg>
          ))}

          {/* Wheat SVG */}
          <svg width="100" height="240" viewBox="0 0 100 240">
            <line x1="50" y1="235" x2="50" y2="30" stroke="#D4A017" strokeWidth="2.5" strokeLinecap="round" />
            <ellipse cx="34" cy="182" rx="7" ry="17" fill="#D4A017" opacity="0.8" transform="rotate(-35 34 182)" />
            <ellipse cx="66" cy="160" rx="7" ry="17" fill="#D4A017" opacity="0.8" transform="rotate(35 66 160)" />
            <ellipse cx="32" cy="136" rx="7" ry="17" fill="#D4A017" opacity="0.8" transform="rotate(-35 32 136)" />
            <ellipse cx="68" cy="113" rx="7" ry="17" fill="#D4A017" opacity="0.8" transform="rotate(35 68 113)" />
            <ellipse cx="34" cy="90" rx="7" ry="17" fill="#D4A017" opacity="0.8" transform="rotate(-30 34 90)" />
            <ellipse cx="66" cy="67" rx="7" ry="17" fill="#D4A017" opacity="0.8" transform="rotate(30 66 67)" />
            <ellipse cx="50" cy="34" rx="9" ry="19" fill="#D4A017" opacity="0.95" />
            <ellipse cx="24" cy="205" rx="3.5" ry="18" fill="#2D6A4F" opacity="0.55" transform="rotate(-50 24 205)" />
            <ellipse cx="76" cy="186" rx="3.5" ry="18" fill="#2D6A4F" opacity="0.55" transform="rotate(50 76 186)" />
            <ellipse cx="20" cy="150" rx="3.5" ry="16" fill="#2D6A4F" opacity="0.55" transform="rotate(-45 20 150)" />
            <ellipse cx="80" cy="128" rx="3.5" ry="16" fill="#2D6A4F" opacity="0.55" transform="rotate(45 80 128)" />
          </svg>
        </motion.div>

        {/* RIGHT COLUMN */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", stiffness: 80, damping: 18, delay: 0.1 }}
          style={{ display: "flex", flexDirection: "column", gap: 48, textAlign: "left" }}
        >
          <motion.div {...pointAnim(0.15)}>
            <div style={labelCap}>Every Contract</div>
            <div style={titleStyle}>100% Pre-harvest</div>
            <div style={bodyStyle}>Price agreed before sowing. No post-harvest renegotiation. Ever.</div>
          </motion.div>
          <motion.div {...pointAnim(0.3)}>
            <div style={labelCap}>Pilot State</div>
            <div style={titleStyle}>Madhya Pradesh</div>
            <div style={bodyStyle}>Starting local, proving the model, then scaling across India.</div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

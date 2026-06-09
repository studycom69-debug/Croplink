import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Users, Landmark, FileCheck, ShieldCheck } from "lucide-react";

const GOLD = "#D4A017";

const rows = [
  {
    n: "01",
    title: "FPO Compatible",
    sub: "Works through registered farmer groups",
    stat: "50,000+ FPOs",
    countUp: { target: 50000, suffix: "+ FPOs" },
    Icon: Users,
    muted: false,
  },
  {
    n: "02",
    title: "Govt Scheme Ready",
    sub: "NABARD & SFAC aligned",
    stat: "Zero friction",
    countUp: null,
    Icon: Landmark,
    muted: false,
  },
  {
    n: "03",
    title: "Structured Contracts",
    sub: "Signed before the first seed goes in",
    stat: "Pre-harvest always",
    countUp: null,
    Icon: FileCheck,
    muted: false,
  },
  {
    n: "04",
    title: "Escrow Payment",
    sub: "Secure payment infrastructure",
    stat: "Year 2",
    countUp: null,
    Icon: ShieldCheck,
    muted: true,
  },
];

const pills = [
  "Madhya Pradesh — Pilot State",
  "January 2026 — Founded",
  "₹0 — Farmer Fees",
];

function useCountUp(target: number, duration: number, triggered: boolean) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!triggered) return;
    const start = performance.now();

    function tick(now: number) {
      const t = Math.min(1, (now - start) / (duration * 1000));
      const progress = 1 - Math.pow(1 - t, 3); // ease-out cubic
      setValue(Math.round(progress * target));
      if (t < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }, [triggered, target, duration]);

  return value;
}

function Row({ row, idx }: { row: typeof rows[number]; idx: number }) {
  const [hovered, setHovered] = useState(false);
  const rowRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rowRef, { once: true, margin: "-60px" });
  const count = useCountUp(
    row.countUp?.target ?? 0,
    1.2,
    row.countUp != null && inView,
  );

  const statDisplay = row.countUp
    ? `${count.toLocaleString()}${row.countUp.suffix}`
    : row.stat;

  const iconColor = row.muted ? "rgba(255,255,255,0.15)" : GOLD;
  const iconBg = row.muted ? "rgba(255,255,255,0.04)" : "rgba(212,161,23,0.08)";

  return (
    <motion.div
      ref={rowRef}
      initial={{ opacity: 0, x: -60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 120, damping: 20, delay: idx * 0.15 }}
      style={{ opacity: row.muted ? 0.35 : 1 }}
    >
      {/* Row content */}
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 24,
          paddingTop: 28,
          paddingBottom: 28,
          paddingLeft: hovered ? 12 : 0,
          borderLeft: hovered ? `3px solid ${GOLD}` : "3px solid transparent",
          background: hovered ? "rgba(212,161,23,0.04)" : "transparent",
          transition: "all 0.25s ease",
          cursor: "default",
        }}
      >
        {/* Number */}
        <div
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 700,
            fontSize: 48,
            color: hovered
              ? "rgba(212,161,23,0.6)"
              : `rgba(212,161,23,${row.muted ? 0.15 : 0.2})`,
            minWidth: 72,
            lineHeight: 1,
            flexShrink: 0,
            transition: "color 0.25s ease",
          }}
        >
          {row.n}
        </div>

        {/* Icon */}
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 10,
            background: iconBg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            transition: "background 0.25s ease",
          }}
        >
          <row.Icon size={20} color={iconColor} />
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
          <div style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", marginTop: 4 }}>
            {row.sub}
          </div>
        </div>

        {/* Stat */}
        <div style={{ textAlign: "right", flexShrink: 0 }}>
          {row.muted ? (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
              <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 30, color: GOLD }}>
                {statDisplay}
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
            <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 30, color: GOLD }}>
              {statDisplay}
            </span>
          )}
        </div>
      </div>

      {/* Animated underline */}
      <div style={{ overflow: "hidden", height: 1 }}>
        <motion.div
          initial={{ width: "0%" }}
          whileInView={{ width: "100%" }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut", delay: idx * 0.15 }}
          style={{ height: 1, background: GOLD, opacity: row.muted ? 0.2 : 0.25 }}
        />
      </div>
    </motion.div>
  );
}

export function TreeGrowth() {
  return (
    <section style={{ background: "#0d2818", paddingTop: 100, paddingBottom: 100, width: "100%" }}>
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
        <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", margin: 0 }}>
          Every layer connects. Every layer protects.
        </p>
      </motion.div>

      {/* Rows */}
      <div style={{ maxWidth: 860, margin: "0 auto", padding: "0 24px" }}>
        {rows.map((row, idx) => (
          <Row key={row.n} row={row} idx={idx} />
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

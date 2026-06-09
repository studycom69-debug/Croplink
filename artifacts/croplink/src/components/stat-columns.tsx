import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

const GREEN = "#1B4332";
const GOLD = "#D4A017";

function useCountUp(target: number, duration: number, triggered: boolean) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!triggered) return;
    const start = performance.now();
    function tick(now: number) {
      const t = Math.min(1, (now - start) / (duration * 1000));
      const progress = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(progress * target));
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }, [triggered, target, duration]);
  return value;
}

const labelStyle: React.CSSProperties = {
  fontSize: 14,
  color: "rgba(27,67,50,0.5)",
  letterSpacing: "3px",
  textTransform: "uppercase",
  marginTop: 12,
};

const numStyle = (color: string): React.CSSProperties => ({
  fontFamily: "'Syne', sans-serif",
  fontWeight: 700,
  fontSize: 96,
  color,
  lineHeight: 1,
});

export function StatColumns() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const count500 = useCountUp(500, 1.2, inView);
  const count100 = useCountUp(100, 1.2, inView);

  return (
    <div
      ref={ref}
      style={{
        maxWidth: 700,
        margin: "0 auto",
        display: "flex",
        justifyContent: "space-between",
        padding: "0 24px",
      }}
    >
      {/* Stat 1 — 500 farmers */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ type: "spring", stiffness: 100, damping: 18, delay: 0 }}
        style={{ textAlign: "center" }}
      >
        <div style={numStyle(GREEN)}>{count500}</div>
        <div style={labelStyle}>farmers</div>
      </motion.div>

      {/* Stat 2 — ₹0 static */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ type: "spring", stiffness: 100, damping: 18, delay: 0.2 }}
        style={{ textAlign: "center" }}
      >
        <div style={numStyle(GOLD)}>₹0</div>
        <div style={labelStyle}>hidden fees</div>
      </motion.div>

      {/* Stat 3 — 100% */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ type: "spring", stiffness: 100, damping: 18, delay: 0.4 }}
        style={{ textAlign: "center" }}
      >
        <div style={numStyle(GREEN)}>{count100}%</div>
        <div style={labelStyle}>pre-harvest</div>
      </motion.div>
    </div>
  );
}

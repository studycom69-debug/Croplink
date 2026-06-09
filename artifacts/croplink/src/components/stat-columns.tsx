import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Users, TrendingUp, Calendar } from "lucide-react";

const GOLD = "#D4A017";
const GREEN = "#1B4332";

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

function Col1() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const count = useCountUp(500, 1.2, inView);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ type: "spring", stiffness: 120, damping: 20, delay: 0 }}
      style={{ flex: 1, textAlign: "center", padding: "0 32px" }}
    >
      <Users size={28} color={GOLD} style={{ margin: "0 auto 16px" }} />
      <div
        style={{
          fontFamily: "'Syne', sans-serif",
          fontWeight: 700,
          fontSize: 80,
          color: GREEN,
          lineHeight: 1,
          marginBottom: 8,
        }}
      >
        {count}
      </div>
      <div style={{ fontSize: 16, fontWeight: 600, color: GREEN, marginTop: 8 }}>
        Farmers — Pilot Target
      </div>
      <div style={{ fontSize: 13, color: "rgba(27,67,50,0.45)", marginTop: 4 }}>
        Madhya Pradesh, Year 1
      </div>
    </motion.div>
  );
}

function Col2() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ type: "spring", stiffness: 120, damping: 20, delay: 0.2 }}
      style={{ flex: 1, textAlign: "center", padding: "0 32px" }}
    >
      <TrendingUp size={28} color={GOLD} style={{ margin: "0 auto 16px" }} />
      <div
        style={{
          fontFamily: "'Syne', sans-serif",
          fontWeight: 700,
          fontSize: 80,
          color: GOLD,
          lineHeight: 1,
          marginBottom: 8,
        }}
      >
        ₹0
      </div>
      <div style={{ fontSize: 16, fontWeight: 600, color: GREEN, marginTop: 8 }}>
        Hidden fees for farmers
      </div>
      <div style={{ fontSize: 13, color: "rgba(27,67,50,0.45)", marginTop: 4 }}>
        Buyer-side commission only
      </div>
    </motion.div>
  );
}

function Col3() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ type: "spring", stiffness: 120, damping: 20, delay: 0.4 }}
      style={{ flex: 1, textAlign: "center", padding: "0 32px" }}
    >
      <Calendar size={28} color={GOLD} style={{ margin: "0 auto 16px" }} />
      <div style={{ lineHeight: 1, marginBottom: 8 }}>
        <div
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 700,
            fontSize: 80,
            color: GREEN,
            lineHeight: 1,
          }}
        >
          Pre
        </div>
        <div
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 700,
            fontSize: 48,
            color: "rgba(27,67,50,0.3)",
            lineHeight: 1,
          }}
        >
          harvest
        </div>
      </div>
      <div style={{ fontSize: 16, fontWeight: 600, color: GREEN, marginTop: 8 }}>
        Contract timing
      </div>
      <div style={{ fontSize: 13, color: "rgba(27,67,50,0.45)", marginTop: 4 }}>
        Agreed before sowing, not after
      </div>
    </motion.div>
  );
}

const DIVIDER = (
  <div
    style={{
      width: 1,
      alignSelf: "stretch",
      background: "rgba(27,67,50,0.12)",
      flexShrink: 0,
    }}
  />
);

export function StatColumns() {
  return (
    <div
      style={{
        maxWidth: 860,
        margin: "0 auto",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        padding: "0 24px",
      }}
    >
      <Col1 />
      {DIVIDER}
      <Col2 />
      {DIVIDER}
      <Col3 />
    </div>
  );
}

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

function ProgressBar({ fillPct, delay }: { fillPct: number; delay: number }) {
  return (
    <div
      style={{
        height: 3,
        background: "rgba(27,67,50,0.1)",
        borderRadius: 99,
        width: "100%",
        margin: "16px 0 0",
        overflow: "hidden",
      }}
    >
      <motion.div
        initial={{ width: "0%" }}
        whileInView={{ width: `${fillPct}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: "easeOut", delay }}
        style={{ height: "100%", background: GOLD, borderRadius: 99 }}
      />
    </div>
  );
}

function Col1() {
  const [hovered, setHovered] = useState(false);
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
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        flex: 1,
        textAlign: "center",
        padding: "0 32px",
        position: "relative",
        zIndex: 1,
        transform: hovered ? "scale(1.04)" : "scale(1)",
        transition: "transform 0.4s cubic-bezier(0.34,1.56,0.64,1)",
        cursor: "default",
      }}
    >
      <Users size={28} color={GOLD} style={{ margin: "0 auto 16px" }} />
      <div
        style={{
          fontFamily: "'Syne', sans-serif",
          fontWeight: 700,
          fontSize: 80,
          color: GREEN,
          lineHeight: 1,
        }}
      >
        {count}
      </div>
      <ProgressBar fillPct={10} delay={0.2} />
      <div style={{ fontSize: 13, color: "rgba(27,67,50,0.4)", marginTop: 6, marginBottom: 14 }}>
        10% of Year 1 goal
      </div>
      <div style={{ fontSize: 16, fontWeight: 600, color: GREEN }}>
        Farmers — Pilot Target
      </div>
      <div style={{ fontSize: 13, color: "rgba(27,67,50,0.45)", marginTop: 4 }}>
        Madhya Pradesh, Year 1
      </div>
    </motion.div>
  );
}

function Col2() {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ type: "spring", stiffness: 120, damping: 20, delay: 0.2 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        flex: 1,
        textAlign: "center",
        padding: "0 32px",
        position: "relative",
        zIndex: 1,
        transform: hovered ? "scale(1.04)" : "scale(1)",
        transition: "transform 0.4s cubic-bezier(0.34,1.56,0.64,1)",
        cursor: "default",
      }}
    >
      <TrendingUp size={28} color={GOLD} style={{ margin: "0 auto 16px" }} />
      <div
        style={{
          fontFamily: "'Syne', sans-serif",
          fontWeight: 700,
          fontSize: 80,
          color: GOLD,
          lineHeight: 1,
        }}
      >
        ₹0
      </div>
      <ProgressBar fillPct={100} delay={0.4} />
      <div style={{ fontSize: 13, color: "rgba(27,67,50,0.4)", marginTop: 6, marginBottom: 14 }}>
        100% committed
      </div>
      <div style={{ fontSize: 16, fontWeight: 600, color: GREEN }}>
        Hidden fees for farmers
      </div>
      <div style={{ fontSize: 13, color: "rgba(27,67,50,0.45)", marginTop: 4 }}>
        Buyer-side commission only
      </div>
    </motion.div>
  );
}

function Col3() {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ type: "spring", stiffness: 120, damping: 20, delay: 0.4 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        flex: 1,
        textAlign: "center",
        padding: "0 32px",
        position: "relative",
        zIndex: 1,
        transform: hovered ? "scale(1.04)" : "scale(1)",
        transition: "transform 0.4s cubic-bezier(0.34,1.56,0.64,1)",
        cursor: "default",
      }}
    >
      <Calendar size={28} color={GOLD} style={{ margin: "0 auto 16px" }} />
      <div style={{ lineHeight: 1 }}>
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
      <ProgressBar fillPct={100} delay={0.6} />
      <div style={{ fontSize: 13, color: "rgba(27,67,50,0.4)", marginTop: 6, marginBottom: 14 }}>
        Every contract, no exceptions
      </div>
      <div style={{ fontSize: 16, fontWeight: 600, color: GREEN }}>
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
    <div style={{ position: "relative", overflow: "hidden" }}>
      {/* Watermark */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          fontFamily: "'Syne', sans-serif",
          fontWeight: 900,
          fontSize: 220,
          color: "rgba(27,67,50,0.055)",
          whiteSpace: "nowrap",
          pointerEvents: "none",
          zIndex: 0,
          lineHeight: 1,
          userSelect: "none",
        }}
      >
        YEAR 1
      </div>

      {/* Columns */}
      <div
        style={{
          maxWidth: 860,
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          padding: "0 24px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <Col1 />
        {DIVIDER}
        <Col2 />
        {DIVIDER}
        <Col3 />
      </div>
    </div>
  );
}

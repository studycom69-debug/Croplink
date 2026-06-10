import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";

const GREEN = "#1B4332";
const GOLD = "#D4A017";
const RED = "#ef4444";

const LABELS = ["FARMERS REACHED", "FARMER COST", "CONTRACT TIMING", "PILOT STATE"];
const LOCKED_VALUES = ["500", "₹0", "PRE", "MP"];
const LOCKED_DESCS = [
  "Pilot target in Madhya Pradesh, Year 1",
  "Hidden fees for farmers — zero, always",
  "Every contract signed before sowing",
  "Madhya Pradesh — proving the model",
];
const LOCK_AT = [0.32, 0.48, 0.62, 0.76];

function randomChaos(i: number) {
  if (i === 0) return String(Math.floor(Math.random() * 999));
  if (i === 1) return `₹${Math.floor(Math.random() * 89) + 10}`;
  if (i === 2) return ["POST", "AFTER", "LATE", "???"][Math.floor(Math.random() * 4)];
  return ["??", "UP", "MH", "RJ", "KA"][Math.floor(Math.random() * 5)];
}

interface CardProps {
  idx: number;
  locked: boolean;
  pulsing: boolean;
  chaosVal: string;
  shake: number;
}

function Card({ idx, locked, pulsing, chaosVal, shake }: CardProps) {
  const displayVal = locked ? LOCKED_VALUES[idx] : chaosVal;

  return (
    <div
      style={{
        borderRadius: 16,
        padding: "28px 24px",
        transform: `translateX(${locked ? 0 : shake}px) scale(${pulsing ? 1.03 : 1})`,
        transition: locked
          ? "background 0.5s, border 0.5s, box-shadow 0.5s, transform 0.3s"
          : "transform 0.1s",
        background: locked ? "rgba(212,161,23,0.08)" : "rgba(239,68,68,0.06)",
        border: locked
          ? "1px solid rgba(212,161,23,0.4)"
          : "1px solid rgba(239,68,68,0.2)",
        boxShadow: locked ? "0 0 30px rgba(212,161,23,0.1)" : "none",
      }}
    >
      {/* Top row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 0 }}>
        <span
          style={{
            fontSize: 10,
            letterSpacing: "2px",
            textTransform: "uppercase",
            color: locked ? GOLD : "rgba(239,68,68,0.6)",
            fontWeight: 700,
            transition: "color 0.5s",
          }}
        >
          {LABELS[idx]}
        </span>
        <span
          style={{
            fontSize: 9,
            letterSpacing: "1px",
            padding: "3px 8px",
            borderRadius: 10,
            fontWeight: 700,
            border: locked ? "1px solid rgba(212,161,23,0.4)" : "1px solid rgba(239,68,68,0.3)",
            background: locked ? "rgba(212,161,23,0.15)" : "rgba(239,68,68,0.1)",
            color: locked ? GOLD : "rgba(239,68,68,0.7)",
            transition: "all 0.5s",
          }}
        >
          {locked ? "LOCKED IN" : "UNCERTAIN"}
        </span>
      </div>

      {/* Big number */}
      <div
        style={{
          fontFamily: "'Syne', sans-serif",
          fontWeight: 700,
          fontSize: "clamp(40px, 5vw, 52px)",
          lineHeight: 1,
          margin: "12px 0 8px",
          color: locked ? GOLD : RED,
          transition: "color 0.5s",
          minHeight: 56,
        }}
      >
        {displayVal}
      </div>

      {/* Description */}
      <div
        style={{
          fontSize: 13,
          color: locked ? "rgba(27,67,50,0.6)" : "rgba(27,67,50,0.3)",
          transition: "color 0.5s",
          minHeight: 18,
        }}
      >
        {locked ? LOCKED_DESCS[idx] : "— — —"}
      </div>
    </div>
  );
}

export function StatColumns() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const flashedRef = useRef(false);

  const [progress, setProgress] = useState(0);
  const [chaosValues, setChaosValues] = useState(() => LABELS.map((_, i) => randomChaos(i)));
  const [shakeOffsets, setShakeOffsets] = useState([0, 0, 0, 0]);
  const [lockedCards, setLockedCards] = useState([false, false, false, false]);
  const [pulsing, setPulsing] = useState([false, false, false, false]);
  const [flashOpacity, setFlashOpacity] = useState(0);
  const [sweepLine, setSweepLine] = useState(false);
  const [subtitle, setSubtitle] = useState("The mandi gave farmers chaos.");

  // Scroll progress
  useEffect(() => {
    function onScroll() {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const sectionScrollable = el.offsetHeight - window.innerHeight;
      const scrolled = Math.max(0, -rect.top);
      const p = Math.min(1, scrolled / sectionScrollable);
      setProgress(p);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isFlashed = progress >= 0.25;

  // Chaos flickering
  useEffect(() => {
    if (isFlashed) return;
    const id = setInterval(() => {
      setChaosValues(LABELS.map((_, i) => randomChaos(i)));
    }, 80);
    return () => clearInterval(id);
  }, [isFlashed]);

  // Shake
  useEffect(() => {
    if (isFlashed) {
      setShakeOffsets([0, 0, 0, 0]);
      return;
    }
    const id = setInterval(() => {
      setShakeOffsets(LABELS.map(() => (Math.random() - 0.5) * 4));
    }, 200);
    return () => clearInterval(id);
  }, [isFlashed]);

  // Flash trigger (once)
  useEffect(() => {
    if (progress >= 0.25 && !flashedRef.current) {
      flashedRef.current = true;
      setSubtitle("CropLink gives them certainty.");
      setFlashOpacity(0.15);
      setSweepLine(true);
      setTimeout(() => setFlashOpacity(0), 100);
    }
  }, [progress]);

  // Card locking
  useEffect(() => {
    setLockedCards(prev => {
      const next = LOCK_AT.map(t => progress >= t);
      next.forEach((locked, i) => {
        if (locked && !prev[i]) {
          // pulse this card
          setPulsing(p => { const n = [...p]; n[i] = true; return n; });
          setTimeout(() => setPulsing(p => { const n = [...p]; n[i] = false; return n; }), 300);
        }
      });
      return next;
    });
  }, [progress]);

  const allLocked = lockedCards.every(Boolean);

  return (
    <>
      {/* Wave from dark green above */}
      <div style={{ position: "relative", background: "#0d2818", lineHeight: 0 }}>
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none" style={{ width: "100%", height: 90, display: "block" }}>
          <path d="M0,0 C360,90 720,20 1080,70 C1260,90 1380,50 1440,60 L1440,0 Z" fill="#F8F4EE" />
        </svg>
      </div>

      {/* Scroll section */}
      <div ref={sectionRef} style={{ height: "500vh", position: "relative", background: "#F8F4EE" }}>
        <div
          style={{
            position: "sticky",
            top: 0,
            height: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 40,
            overflow: "hidden",
          }}
        >
          {/* Flash overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: GOLD,
              opacity: flashOpacity,
              pointerEvents: "none",
              zIndex: 10,
              transition: flashOpacity === 0 ? "opacity 0.4s ease" : "none",
            }}
          />

          {/* Sweep line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: sweepLine ? 1 : 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            style={{
              position: "absolute",
              left: 0,
              top: "50%",
              width: "100%",
              height: 2,
              background: GOLD,
              transformOrigin: "left",
              zIndex: 20,
              pointerEvents: "none",
            }}
          />

          {/* Title */}
          <div style={{ textAlign: "center", zIndex: 5 }}>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: progress >= 0.02 ? 1 : 0, y: progress >= 0.02 ? 0 : 20 }}
              transition={{ duration: 0.6 }}
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700,
                fontSize: "clamp(24px, 4vw, 40px)",
                color: GREEN,
                margin: "0 0 10px",
              }}
            >
              What We're Building Toward
            </motion.h2>
            <p
              style={{
                fontSize: 16,
                color: isFlashed ? GREEN : "rgba(239,68,68,0.55)",
                fontFamily: "sans-serif",
                margin: 0,
                transition: "color 0.5s",
              }}
            >
              {subtitle}
            </p>
          </div>

          {/* Card grid */}
          <div
            style={{
              maxWidth: 720,
              width: "100%",
              padding: "0 20px",
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: 16,
              position: "relative",
              zIndex: 5,
              outline: allLocked ? "1px solid rgba(212,161,23,0.3)" : "1px solid transparent",
              borderRadius: 20,
              transition: "outline 0.6s, border-radius 0.6s",
            }}
          >
            {LABELS.map((_, i) => (
              <Card
                key={i}
                idx={i}
                locked={lockedCards[i]}
                pulsing={pulsing[i]}
                chaosVal={chaosValues[i]}
                shake={shakeOffsets[i]}
              />
            ))}
          </div>

          {/* Bottom text after all locked */}
          <motion.p
            animate={{ opacity: allLocked ? 1 : 0, y: allLocked ? 0 : 12 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontStyle: "italic",
              fontSize: 18,
              color: "rgba(27,67,50,0.6)",
              textAlign: "center",
              margin: 0,
              zIndex: 5,
              maxWidth: 440,
              lineHeight: 1.6,
            }}
          >
            Built on certainty. Before the seed goes in the ground.
          </motion.p>

          {/* Scroll hint */}
          <motion.div
            animate={{ opacity: progress < 0.05 ? 1 : 0 }}
            transition={{ duration: 0.4 }}
            style={{
              position: "absolute",
              bottom: 48,
              fontSize: 11,
              color: "rgba(27,67,50,0.3)",
              letterSpacing: "2px",
              textTransform: "uppercase",
              pointerEvents: "none",
              zIndex: 5,
            }}
          >
            scroll to see the shift →
          </motion.div>
        </div>
      </div>
    </>
  );
}

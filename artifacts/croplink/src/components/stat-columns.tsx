import { useRef, useEffect, useState } from "react";

const GOLD = "#D4A017";
const GREEN = "#1B4332";
const RED = "#ef4444";

const CARDS = [
  {
    label: "FARMERS REACHED",
    chaosValues: ["247", "891", "034", "562", "128"],
    lockedValue: "500",
    description: "Pilot target — Madhya Pradesh, Year 1",
    lockAt: 0.35,
  },
  {
    label: "FARMER COST",
    chaosValues: ["₹43", "₹71", "₹28", "₹56", "₹19"],
    lockedValue: "₹0",
    description: "Hidden fees for farmers — zero, always",
    lockAt: 0.50,
  },
  {
    label: "CONTRACT TIMING",
    chaosValues: ["POST", "LATE", "AFTER", "???", "WHEN"],
    lockedValue: "PRE",
    description: "Every contract signed before sowing",
    lockAt: 0.65,
  },
  {
    label: "PILOT STATE",
    chaosValues: ["UP", "MH", "RJ", "KA", "GJ"],
    lockedValue: "MP",
    description: "Madhya Pradesh — proving the model",
    lockAt: 0.78,
  },
];

interface CardProps {
  label: string;
  chaosValues: string[];
  lockedValue: string;
  description: string;
  isLocked: boolean;
}

function Card({ label, chaosValues, lockedValue, description, isLocked }: CardProps) {
  const [chaosIdx, setChaosIdx] = useState(0);
  const [shake, setShake] = useState(0);
  const [pulsing, setPulsing] = useState(false);
  const prevLocked = useRef(false);

  // Chaos cycling
  useEffect(() => {
    if (isLocked) return;
    const id = setInterval(() => {
      setChaosIdx(i => (i + 1) % chaosValues.length);
    }, 80);
    return () => clearInterval(id);
  }, [isLocked, chaosValues]);

  // Shake
  useEffect(() => {
    if (isLocked) {
      setShake(0);
      return;
    }
    const id = setInterval(() => {
      setShake((Math.random() - 0.5) * 4);
    }, 200);
    return () => clearInterval(id);
  }, [isLocked]);

  // Lock pulse
  useEffect(() => {
    if (isLocked && !prevLocked.current) {
      setPulsing(true);
      setTimeout(() => setPulsing(false), 400);
    }
    prevLocked.current = isLocked;
  }, [isLocked]);

  const displayVal = isLocked ? lockedValue : chaosValues[chaosIdx];

  return (
    <div
      style={{
        borderRadius: 16,
        padding: "28px 24px",
        transition: "background 0.5s cubic-bezier(0.34,1.56,0.64,1), border 0.5s, box-shadow 0.5s, transform 0.5s cubic-bezier(0.34,1.56,0.64,1)",
        background: isLocked ? GREEN : "rgba(239,68,68,0.06)",
        border: isLocked
          ? "1px solid rgba(212,161,23,0.35)"
          : "1px solid rgba(239,68,68,0.2)",
        boxShadow: isLocked ? "0 12px 40px rgba(27,67,50,0.25)" : "none",
        transform: `translateX(${isLocked ? 0 : shake}px) scale(${pulsing ? 1.04 : 1})`,
      }}
    >
      {/* Top row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <span
          style={{
            fontSize: 10,
            letterSpacing: "2px",
            textTransform: "uppercase",
            fontWeight: 700,
            color: isLocked ? "rgba(212,161,23,0.8)" : "rgba(239,68,68,0.6)",
            transition: "color 0.5s",
          }}
        >
          {label}
        </span>
        <span
          style={{
            fontSize: 9,
            letterSpacing: "1px",
            padding: "3px 8px",
            borderRadius: 10,
            fontWeight: 700,
            flexShrink: 0,
            marginLeft: 8,
            background: isLocked ? "rgba(212,161,23,0.15)" : "rgba(239,68,68,0.1)",
            border: isLocked ? "1px solid rgba(212,161,23,0.35)" : "1px solid rgba(239,68,68,0.25)",
            color: isLocked ? GOLD : "rgba(239,68,68,0.7)",
            transition: "all 0.5s",
          }}
        >
          {isLocked ? "LOCKED IN" : "UNCERTAIN"}
        </span>
      </div>

      {/* Big number */}
      <div
        style={{
          fontFamily: "'Syne', sans-serif",
          fontWeight: 700,
          fontSize: "clamp(44px, 5vw, 56px)",
          lineHeight: 1,
          margin: "14px 0 10px",
          color: isLocked ? GOLD : RED,
          transition: "color 0.5s",
          minHeight: 60,
        }}
      >
        {displayVal}
      </div>

      {/* Description */}
      <div
        style={{
          fontSize: 13,
          lineHeight: 1.5,
          color: isLocked ? "rgba(255,255,255,0.65)" : "rgba(239,68,68,0.3)",
          transition: "color 0.5s",
          minHeight: 20,
        }}
      >
        {isLocked ? description : "— — —"}
      </div>
    </div>
  );
}

type SweepPhase = "hidden" | "sweeping" | "fading";

export function StatColumns() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const flashedRef = useRef(false);
  const [p, setP] = useState(0);
  const [flashOpacity, setFlashOpacity] = useState(0);
  const [sweepPhase, setSweepPhase] = useState<SweepPhase>("hidden");

  // Scroll progress
  useEffect(() => {
    function onScroll() {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      const progress = (window.scrollY - sectionTop) /
        (el.offsetHeight - window.innerHeight);
      setP(Math.min(1, Math.max(0, progress)));
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Flash + sweep trigger (once at p >= 0.28)
  useEffect(() => {
    if (p >= 0.28 && !flashedRef.current) {
      flashedRef.current = true;
      setFlashOpacity(0.2);
      setTimeout(() => setFlashOpacity(0), 100);
      setSweepPhase("sweeping");
      setTimeout(() => setSweepPhase("fading"), 500);
      setTimeout(() => setSweepPhase("hidden"), 800);
    }
  }, [p]);

  const isFlashed = p >= 0.28;
  const titleOpacity = Math.min(1, p / 0.04);
  const titleY = titleOpacity < 1 ? 20 * (1 - titleOpacity) : 0;
  const bottomOpacity = p > 0.88 ? Math.min(1, (p - 0.88) / 0.08) : 0;
  const bottomY = bottomOpacity < 1 ? 20 * (1 - bottomOpacity) : 0;

  const sweepStyle: React.CSSProperties = {
    position: "absolute",
    top: "50%",
    left: 0,
    height: 1,
    background: `linear-gradient(to right, transparent, ${GOLD}, ${GOLD}, transparent)`,
    pointerEvents: "none",
    zIndex: 15,
    ...(sweepPhase === "hidden" && { width: 0, opacity: 0 }),
    ...(sweepPhase === "sweeping" && {
      width: "100%",
      opacity: 1,
      transition: "width 0.5s ease",
    }),
    ...(sweepPhase === "fading" && {
      width: "100%",
      opacity: 0,
      transition: "opacity 0.3s ease",
    }),
  };

  return (
    <>
      {/* Wave from dark green above — fill from wave edge DOWN so no dark stripe shows */}
      <div style={{ background: "#0d2818", lineHeight: 0 }}>
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none" style={{ width: "100%", height: 90, display: "block" }}>
          <path d="M0,45 C360,90 720,20 1080,70 C1260,90 1380,50 1440,60 L1440,90 L0,90 Z" fill="#F8F4EE" />
        </svg>
      </div>

      {/* 500vh scroll section */}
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
            gap: 32,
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
              zIndex: 20,
              transition: flashOpacity === 0 ? "opacity 0.5s ease" : "none",
            }}
          />

          {/* Sweep line */}
          <div style={sweepStyle} />

          {/* Title */}
          <div
            style={{
              textAlign: "center",
              opacity: titleOpacity,
              transform: `translateY(${titleY}px)`,
              transition: "opacity 0.4s, transform 0.4s",
              zIndex: 5,
            }}
          >
            <div
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700,
                fontSize: "clamp(24px, 4vw, 40px)",
                color: GREEN,
                marginBottom: 8,
              }}
            >
              What We're Building Toward
            </div>
            <div
              style={{
                fontSize: 16,
                fontFamily: "'DM Sans', sans-serif",
                color: isFlashed ? GREEN : "rgba(239,68,68,0.7)",
                transition: "color 0.6s",
              }}
            >
              {isFlashed
                ? "CropLink gives them certainty."
                : "The mandi gave farmers chaos."}
            </div>
          </div>

          {/* Card grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: 14,
              maxWidth: 680,
              width: "90%",
              zIndex: 5,
            }}
          >
            {CARDS.map((card, i) => (
              <Card
                key={i}
                label={card.label}
                chaosValues={card.chaosValues}
                lockedValue={card.lockedValue}
                description={card.description}
                isLocked={p > card.lockAt}
              />
            ))}
          </div>

          {/* Bottom text */}
          <div
            style={{
              opacity: bottomOpacity,
              transform: `translateY(${bottomY}px)`,
              transition: "opacity 0.4s, transform 0.4s",
              textAlign: "center",
              zIndex: 5,
              pointerEvents: bottomOpacity < 0.1 ? "none" : "auto",
            }}
          >
            <p
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontStyle: "italic",
                fontSize: 18,
                color: GREEN,
                margin: 0,
                lineHeight: 1.6,
              }}
            >
              Built on certainty. Before the seed goes in the ground.
            </p>
          </div>

          {/* Scroll hint */}
          <div
            style={{
              position: "absolute",
              bottom: 48,
              fontSize: 11,
              color: "rgba(27,67,50,0.3)",
              letterSpacing: "2px",
              textTransform: "uppercase",
              opacity: p > 0.06 ? 0 : 1,
              transition: "opacity 0.4s",
              pointerEvents: "none",
              zIndex: 5,
            }}
          >
            scroll to see the shift →
          </div>
        </div>
      </div>
    </>
  );
}

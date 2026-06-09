import { useRef, useState, useEffect } from "react";

const GOLD = "#D4A017";
const LEAF = "#2D6A4F";

function sp(progress: number, start: number, end: number) {
  return Math.min(1, Math.max(0, (progress - start) / (end - start)));
}

export function TreeGrowth() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      const raw = (window.scrollY - top) / (el.offsetHeight - window.innerHeight);
      setProgress(Math.min(1, Math.max(0, raw)));
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const stage1    = sp(progress, 0,    0.15);
  const seedAppear = sp(progress, 0.15, 0.22);
  const trunkDraw  = sp(progress, 0.22, 0.45);
  const branch1   = sp(progress, 0.25, 0.45);
  const label1    = sp(progress, 0.38, 0.45);
  const branch2   = sp(progress, 0.45, 0.60);
  const label2    = sp(progress, 0.55, 0.62);
  const branch3   = sp(progress, 0.60, 0.75);
  const label3    = sp(progress, 0.70, 0.77);
  const branch4   = sp(progress, 0.75, 0.90);
  const label4    = sp(progress, 0.83, 0.90);
  const stage7    = sp(progress, 0.90, 1.0);

  const TRUNK = 215;
  const B1 = 180, B2 = 180, B3 = 190, B4 = 190;

  const farmerBends = stage1 >= 0.5;
  const farmerOpacity = Math.max(0, 1 - sp(progress, 0.20, 0.28));
  const farmerTransform = farmerBends
    ? "translateY(10px) rotate(-20deg)"
    : "translateY(0px)";

  const glowFilter =
    stage7 > 0
      ? `drop-shadow(0 0 ${6 * stage7}px rgba(212,161,23,${0.4 * stage7}))`
      : "none";

  const titleOpacity = Math.min(1, progress * 8);

  const sparkles = [
    { dx: -30, dy: -20 },
    { dx: 30,  dy: -25 },
    { dx: -20, dy: -40 },
    { dx: 25,  dy: -35 },
  ];

  return (
    <div ref={sectionRef} style={{ position: "relative", height: "500vh", background: "#0d2818" }}>

      {/* ── Mobile: static list ── */}
      <div
        className="md:hidden"
        style={{ background: "#0d2818", padding: "80px 24px" }}
      >
        <h2
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 700,
            fontSize: 28,
            color: "white",
            textAlign: "center",
            marginBottom: 48,
            lineHeight: 1.2,
          }}
        >
          Built for India's Agricultural Ecosystem
        </h2>
        {[
          { n: "01", title: "FPO Compatible",      sub: "Farmer aggregation layer", stat: "50,000+ FPOs",     muted: false },
          { n: "02", title: "Govt Scheme Ready",   sub: "NABARD & SFAC aligned",   stat: "Zero friction",    muted: false },
          { n: "03", title: "Structured Contracts",sub: "Signed before sowing",    stat: "Farmer-first terms",muted: false },
          { n: "04", title: "Escrow Payment",      sub: "Roadmap — Year 2",         stat: "Coming Soon",      muted: true  },
        ].map((item) => (
          <div
            key={item.n}
            style={{
              marginBottom: 24,
              padding: "24px",
              background: "rgba(255,255,255,0.04)",
              borderRadius: 12,
              border: "1px solid rgba(255,255,255,0.08)",
              opacity: item.muted ? 0.4 : 1,
            }}
          >
            <div style={{ fontSize: 36, fontWeight: 700, color: GOLD, marginBottom: 8 }}>{item.n}</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: "white", marginBottom: 4 }}>{item.title}</div>
            <div style={{ fontSize: 14, color: GOLD, marginBottom: 4 }}>{item.sub}</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)" }}>{item.stat}</div>
          </div>
        ))}
      </div>

      {/* ── Desktop: scroll animation ── */}
      <div
        className="hidden md:block"
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          background: "#0d2818",
          overflow: "hidden",
        }}
      >
        {/* Title */}
        <div
          style={{
            position: "absolute",
            top: 56,
            left: 0,
            right: 0,
            textAlign: "center",
            zIndex: 10,
            opacity: titleOpacity,
            transition: "opacity 0.5s",
            pointerEvents: "none",
          }}
        >
          <h2
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 700,
              fontSize: 36,
              color: "white",
              margin: 0,
            }}
          >
            Built for India's Agricultural Ecosystem
          </h2>
        </div>

        {/* Scroll hint */}
        <div
          style={{
            position: "absolute",
            bottom: 36,
            left: "50%",
            transform: "translateX(-50%)",
            fontSize: 13,
            color: "rgba(255,255,255,0.3)",
            zIndex: 10,
            opacity: progress < 0.05 ? 1 : Math.max(0, 1 - (progress - 0.05) / 0.03),
            transition: "opacity 0.2s",
            pointerEvents: "none",
            whiteSpace: "nowrap",
          }}
        >
          scroll to grow →
        </div>

        <svg
          width="100%"
          height="100%"
          viewBox="0 0 1000 600"
          preserveAspectRatio="xMidYMid meet"
          style={{ display: "block", filter: glowFilter, transition: "filter 0.4s" }}
        >
          {/* Soil line */}
          <line x1="300" y1="495" x2="700" y2="495"
            stroke="rgba(255,255,255,0.15)" strokeWidth="1" />

          {/* ── Farmer ── */}
          <g
            style={{
              opacity: farmerOpacity,
              transform: farmerTransform,
              transformOrigin: "500px 470px",
              transition: "transform 0.3s ease",
            }}
          >
            <circle cx="500" cy="425" r="10" fill={GOLD} />
            <rect x="492" y="435" width="16" height="40" rx="4" fill={GOLD} />
            <line x1="492" y1="448" x2="474" y2="462"
              stroke={GOLD} strokeWidth="3" strokeLinecap="round" />
            <line x1="508" y1="448" x2="526" y2="462"
              stroke={GOLD} strokeWidth="3" strokeLinecap="round" />
          </g>

          {/* ── Seed ── */}
          <circle cx="500" cy="492" r="4" fill={GOLD} opacity={seedAppear} />

          {/* ── Trunk ── */}
          <line
            x1="500" y1="495" x2="500" y2="280"
            stroke={GOLD} strokeWidth="3"
            strokeDasharray={TRUNK}
            strokeDashoffset={TRUNK - TRUNK * trunkDraw}
            strokeLinecap="round"
          />

          {/* ══ Branch 1 — FPO Compatible (left lower) ══ */}
          <line
            x1="500" y1="380" x2="350" y2="300"
            stroke={GOLD} strokeWidth="2"
            strokeDasharray={B1} strokeDashoffset={B1 - B1 * branch1}
            strokeLinecap="round"
          />
          <ellipse cx="345" cy="298" rx="12" ry="6"
            fill={LEAF} opacity={branch1}
            transform="rotate(-30 345 298)" />
          <g opacity={label1}>
            <text x="336" y="276" fill="white" fontSize="17" fontWeight="bold"
              fontFamily="Outfit, sans-serif" textAnchor="end">FPO Compatible</text>
            <text x="336" y="294" fill={GOLD} fontSize="12"
              fontFamily="DM Sans, sans-serif" textAnchor="end">Farmer aggregation layer</text>
            <text x="336" y="310" fill="rgba(255,255,255,0.5)" fontSize="11"
              fontFamily="DM Sans, sans-serif" textAnchor="end">50,000+ FPOs</text>
          </g>

          {/* ══ Branch 2 — Govt Scheme Ready (right lower) ══ */}
          <line
            x1="500" y1="360" x2="660" y2="285"
            stroke={GOLD} strokeWidth="2"
            strokeDasharray={B2} strokeDashoffset={B2 - B2 * branch2}
            strokeLinecap="round"
          />
          <ellipse cx="663" cy="283" rx="12" ry="6"
            fill={LEAF} opacity={branch2}
            transform="rotate(30 663 283)" />
          <g opacity={label2}>
            <text x="672" y="268" fill="white" fontSize="17" fontWeight="bold"
              fontFamily="Outfit, sans-serif">Govt Scheme Ready</text>
            <text x="672" y="286" fill={GOLD} fontSize="12"
              fontFamily="DM Sans, sans-serif">NABARD &amp; SFAC aligned</text>
            <text x="672" y="302" fill="rgba(255,255,255,0.5)" fontSize="11"
              fontFamily="DM Sans, sans-serif">Zero friction</text>
          </g>

          {/* ══ Branch 3 — Structured Contracts (left higher) ══ */}
          <line
            x1="500" y1="330" x2="330" y2="240"
            stroke={GOLD} strokeWidth="2"
            strokeDasharray={B3} strokeDashoffset={B3 - B3 * branch3}
            strokeLinecap="round"
          />
          <ellipse cx="326" cy="237" rx="12" ry="6"
            fill={LEAF} opacity={branch3}
            transform="rotate(-40 326 237)" />
          <g opacity={label3}>
            <text x="318" y="220" fill="white" fontSize="17" fontWeight="bold"
              fontFamily="Outfit, sans-serif" textAnchor="end">Structured Contracts</text>
            <text x="318" y="238" fill={GOLD} fontSize="12"
              fontFamily="DM Sans, sans-serif" textAnchor="end">Signed before sowing</text>
            <text x="318" y="254" fill="rgba(255,255,255,0.5)" fontSize="11"
              fontFamily="DM Sans, sans-serif" textAnchor="end">Farmer-first terms</text>
          </g>

          {/* ══ Branch 4 — Escrow Payment (right higher, muted) ══ */}
          <line
            x1="500" y1="310" x2="670" y2="225"
            stroke="rgba(212,161,23,0.3)" strokeWidth="2"
            strokeDasharray={B4} strokeDashoffset={B4 - B4 * branch4}
            strokeLinecap="round"
          />
          <ellipse cx="666" cy="222" rx="10" ry="5"
            fill={LEAF} opacity={branch4 * 0.3} />
          <g opacity={label4 * 0.4}>
            <text x="682" y="208" fill="rgba(255,255,255,0.4)" fontSize="17" fontWeight="bold"
              fontFamily="Outfit, sans-serif">Escrow Payment</text>
            <text x="682" y="226" fill="rgba(212,161,23,0.3)" fontSize="12"
              fontFamily="DM Sans, sans-serif">Roadmap — Year 2</text>
            <rect x="682" y="232" width="94" height="18" rx="4"
              fill="rgba(255,255,255,0.06)" />
            <text x="729" y="245" fill="rgba(255,255,255,0.3)" fontSize="10"
              textAnchor="middle" fontFamily="DM Sans, sans-serif">COMING SOON</text>
          </g>

          {/* ── Sparkles (stage7) ── */}
          {sparkles.map((s, i) => (
            <circle
              key={i}
              cx={500 + s.dx * stage7}
              cy={260 + s.dy * stage7}
              r="3"
              fill={GOLD}
              opacity={stage7 * (1 - stage7 * 0.7)}
            />
          ))}
        </svg>
      </div>
    </div>
  );
}

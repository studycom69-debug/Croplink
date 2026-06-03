import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ComposableMap, Geographies, Geography, Marker } from "react-simple-maps";

type Scenario = "normal" | "drought" | "oversupply";

const GEO_URL = "/india-states-simple.json";

// State order determines stagger sequence (300ms apart)
const STATE_ORDER = ["Madhya Pradesh", "Punjab", "Maharashtra", "Karnataka", "Uttar Pradesh"];

const STATE_DATA: Record<string, { farmers: number; crop: string; center: [number, number] }> = {
  "Madhya Pradesh": { farmers: 18, crop: "Wheat",   center: [78.5,  23.5] },
  Punjab:           { farmers: 12, crop: "Wheat",   center: [75.3,  31.1] },
  Maharashtra:      { farmers: 10, crop: "Onion",   center: [76.0,  19.7] },
  Karnataka:        { farmers:  8, crop: "Tomato",  center: [76.1,  15.3] },
  "Uttar Pradesh":  { farmers: 14, crop: "Potato",  center: [80.9,  26.8] },
};

type StateStatus = "active" | "drought" | "partial" | "backup" | "excess";

const SCENARIO_STATES: Record<Scenario, Record<string, StateStatus>> = {
  normal: {
    "Madhya Pradesh": "active",
    Punjab:           "active",
    Maharashtra:      "active",
    Karnataka:        "active",
    "Uttar Pradesh":  "active",
  },
  drought: {
    "Madhya Pradesh": "backup",
    Punjab:           "drought",
    Maharashtra:      "partial",
    Karnataka:        "backup",
    "Uttar Pradesh":  "backup",
  },
  oversupply: {
    "Madhya Pradesh": "active",
    Punjab:           "excess",
    Maharashtra:      "excess",
    Karnataka:        "active",
    "Uttar Pradesh":  "active",
  },
};

const STATUS_LABELS: Record<StateStatus, string> = {
  active:  "Active",
  drought: "Drought Affected",
  partial: "Partial Risk",
  backup:  "Backup Active",
  excess:  "Excess Supply",
};

const STATUS_COLORS: Record<StateStatus, string> = {
  active:  "#2D6A4F",
  drought: "#ef4444",
  partial: "#f97316",
  backup:  "#2D6A4F",
  excess:  "#2D6A4F",
};

const STATUS_BORDER: Partial<Record<StateStatus, string>> = {
  excess: "#D4A017",
};

const TOOLTIP_STATUS_COLOR: Record<string, string> = {
  "Drought Affected": "#ef4444",
  "Partial Risk":     "#f97316",
  "Excess Supply":    "#D4A017",
};

const SCENARIO_META = {
  normal: {
    label: "Normal Season",
    confidence: 94,
    priceRange: "₹26–₹32",
    statusText: "Optimal conditions. Full supply committed.",
    subText: "",
    delivering: 62,
    secured: 94,
  },
  drought: {
    label: "Drought Hits",
    confidence: 76,
    priceRange: "₹28–₹34",
    statusText: "Punjab & Maharashtra affected. Backup regions absorbing the shock. Contract holds.",
    subText: "40 farmers still delivering. Multi-region backup activated.",
    delivering: 40,
    secured: 76,
  },
  oversupply: {
    label: "Oversupply",
    confidence: 100,
    priceRange: "₹22–₹26",
    statusText: "Excess supply detected. Redirecting surplus from Punjab & Maharashtra.",
    subText: "Farmers protected. Buyers get committed supply. Surplus finds new buyers.",
    delivering: 62,
    secured: 100,
  },
};

const LEGEND_ITEMS = [
  { color: "#2D6A4F", label: "Active / Backup" },
  { color: "#ef4444", label: "Drought Affected" },
  { color: "#f97316", label: "Partial Risk" },
  { color: "#D4A017", label: "Excess Supply" },
];

// ---------- helpers ----------

function AnimatedNumber({ value }: { value: number }) {
  const [display, setDisplay] = useState(value);
  const prevRef = useRef(value);
  const rafRef  = useRef<number | null>(null);
  useEffect(() => {
    const start = prevRef.current;
    prevRef.current = value;
    const t0 = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - t0) / 700, 1);
      const e = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
      setDisplay(Math.round(start + (value - start) * e));
      if (t < 1) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [value]);
  return <>{display}</>;
}

// Pulse ring — single expanding circle, repeats via CSS animation
function PulseRing() {
  return (
    <>
      <style>{`
        @keyframes sonar {
          0%   { r: 8;  opacity: 0.55; }
          100% { r: 32; opacity: 0; }
        }
        .sonar-ring {
          animation: sonar 3s ease-out infinite;
          transform-origin: center;
        }
      `}</style>
      <circle
        className="sonar-ring"
        cx="0"
        cy="0"
        r="8"
        fill="none"
        stroke="rgba(45,106,79,0.35)"
        strokeWidth="2"
      />
    </>
  );
}

// ---------- main component ----------

export function BufferVisualizer() {
  const [active, setActive]       = useState<Scenario>("normal");
  const [sceneVer, setSceneVer]   = useState(0);          // bumped on every scenario change
  const [animatedConf, setAnimatedConf] = useState(94);
  const [tooltip, setTooltip]     = useState<{
    name: string; farmers: number; crop: string; status: string;
    x: number; y: number;
  } | null>(null);
  const mapRef  = useRef<HTMLDivElement>(null);
  const rafRef  = useRef<number | null>(null);

  // Animate confidence bar
  useEffect(() => {
    const target = SCENARIO_META[active].confidence;
    const start  = animatedConf;
    const t0     = performance.now();
    const tick   = (now: number) => {
      const t = Math.min((now - t0) / 700, 1);
      const e = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
      setAnimatedConf(Math.round(start + (target - start) * e));
      if (t < 1) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [active]);

  const handleScenario = (s: Scenario) => {
    setActive(s);
    setSceneVer((v) => v + 1);
  };

  const sc            = SCENARIO_META[active];
  const stateStatuses = SCENARIO_STATES[active];

  const getStateName = (geo: { properties: Record<string, string> }) =>
    geo.properties.NAME_1 || geo.properties.name || geo.properties.NAME || "";

  const getStateColor = (name: string) => {
    const status = stateStatuses[name];
    return status ? STATUS_COLORS[status] : "#e8f5e9";
  };

  const stateTransition = (name: string) => {
    const idx   = STATE_ORDER.indexOf(name);
    const delay = idx >= 0 ? idx * 300 : 0;
    return `fill 0.4s ease ${delay}ms`;
  };

  const isGreenState = (name: string) => {
    const s = stateStatuses[name];
    return s === "active" || s === "backup";
  };

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: 48,
        width: "100%",
        maxWidth: 1100,
        margin: "0 auto",
      }}
    >
      {/* ─── LEFT: Map ─── */}
      <div
        ref={mapRef}
        style={{ flex: "1 1 360px", maxWidth: "62%", position: "relative" }}
        onMouseLeave={() => setTooltip(null)}
      >
        <ComposableMap
          projection="geoMercator"
          projectionConfig={{ center: [82, 22], scale: 1150 }}
          width={600}
          height={700}
          style={{ width: "100%", height: "auto", display: "block" }}
        >
          {/* State fills */}
          <Geographies geography={GEO_URL}>
            {({ geographies }) =>
              geographies.map((geo) => {
                const name     = getStateName(geo);
                const isActive = STATE_ORDER.includes(name);
                const color    = getStateColor(name);
                const status   = stateStatuses[name] as StateStatus | undefined;
                const border   = status ? STATUS_BORDER[status] : undefined;
                return (
                  <Geography
                    key={`${geo.rsmKey}-${sceneVer}`}
                    geography={geo}
                    fill={color}
                    stroke={border ?? "#fff"}
                    strokeWidth={border ? 2 : 0.5}
                    style={{
                      default: {
                        fill: color,
                        outline: "none",
                        transition: stateTransition(name),
                      },
                      hover: {
                        fill: isActive ? color : "#c8e6c9",
                        outline: "none",
                        cursor: isActive ? "pointer" : "default",
                        filter: isActive ? "brightness(1.12)" : "none",
                      },
                      pressed: { outline: "none" },
                    }}
                    onMouseEnter={(e: React.MouseEvent<SVGPathElement>) => {
                      if (!isActive) return;
                      const rect = mapRef.current!.getBoundingClientRect();
                      const d    = STATE_DATA[name];
                      setTooltip({
                        name,
                        farmers: d.farmers,
                        crop:    d.crop,
                        status:  STATUS_LABELS[status ?? "active"],
                        x: e.clientX - rect.left,
                        y: e.clientY - rect.top,
                      });
                    }}
                    onMouseMove={(e: React.MouseEvent<SVGPathElement>) => {
                      if (!isActive) return;
                      const rect = mapRef.current!.getBoundingClientRect();
                      setTooltip((p) => p
                        ? { ...p, x: e.clientX - rect.left, y: e.clientY - rect.top }
                        : p
                      );
                    }}
                    onMouseLeave={() => setTooltip(null)}
                  />
                );
              })
            }
          </Geographies>

          {/* Pulse rings on active green states */}
          {STATE_ORDER.map((name, i) =>
            isGreenState(name) ? (
              <Marker
                key={`ring-${name}-${sceneVer}`}
                coordinates={STATE_DATA[name].center}
              >
                <g style={{ animationDelay: `${i * 0.6}s` }}>
                  <PulseRing />
                </g>
              </Marker>
            ) : null
          )}
        </ComposableMap>

        {/* Tooltip */}
        <AnimatePresence>
          {tooltip && (
            <motion.div
              key="tt"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.14 }}
              style={{
                position: "absolute",
                left: tooltip.x + 14,
                top:  tooltip.y - 14,
                background: "#fff",
                border: "1px solid rgba(27,67,50,0.14)",
                borderRadius: 8,
                padding: "8px 12px",
                pointerEvents: "none",
                boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                zIndex: 20,
                whiteSpace: "nowrap",
              }}
            >
              <div style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 13,
                fontWeight: 700,
                color: "#1B4332",
                marginBottom: 2,
              }}>
                {tooltip.name} · {tooltip.farmers} Farmers · {tooltip.crop}
              </div>
              <div style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 12,
                fontWeight: 600,
                color: TOOLTIP_STATUS_COLOR[tooltip.status] ?? "#2D6A4F",
              }}>
                {tooltip.status}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ─── RIGHT: Content ─── */}
      <div style={{ flex: "1 1 260px", maxWidth: "38%", minWidth: 240 }}>

        {/* Title */}
        <h2 style={{
          fontFamily: "'Syne', 'Outfit', sans-serif",
          fontWeight: 700,
          fontSize: 42,
          color: "#1B4332",
          lineHeight: 1.15,
          margin: 0,
        }}>
          How CropLink Handles Risk
        </h2>

        {/* Subtitle */}
        <p style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 18,
          color: "#6B7280",
          marginTop: 10,
          marginBottom: 28,
          lineHeight: 1.5,
        }}>
          One farmer fails.<br />The contract doesn't.
        </p>

        {/* Scenario buttons */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 32 }}>
          {(["normal", "drought", "oversupply"] as Scenario[]).map((s) => (
            <button
              key={s}
              onClick={() => handleScenario(s)}
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 600,
                fontSize: 13,
                padding: "7px 18px",
                borderRadius: 9999,
                border: "2px solid #1B4332",
                background: active === s ? "#1B4332" : "transparent",
                color: active === s ? "#fff" : "#1B4332",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
            >
              {SCENARIO_META[s].label}
            </button>
          ))}
        </div>

        {/* Stats card */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 8,
          background: "rgba(45,106,79,0.06)",
          borderRadius: 14,
          padding: "16px 14px",
          border: "1px solid rgba(45,106,79,0.12)",
        }}>
          {[
            {
              label: "Farmers Delivering",
              node: (
                <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 22, color: "#1B4332" }}>
                  <AnimatedNumber value={sc.delivering} />
                  <span style={{ fontWeight: 400, fontSize: 13, color: "#6b7280" }}>/62</span>
                </span>
              ),
            },
            {
              label: "Supply Secured",
              node: (
                <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 22, color: "#1B4332" }}>
                  <AnimatedNumber value={sc.secured} />
                  <span style={{ fontWeight: 400, fontSize: 13, color: "#6b7280" }}>%</span>
                </span>
              ),
            },
            {
              label: "Contract Status",
              node: (
                <span style={{
                  display: "inline-block",
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 800,
                  fontSize: 11,
                  color: "#fff",
                  background: "#2D6A4F",
                  borderRadius: 9999,
                  padding: "3px 10px",
                  letterSpacing: "0.06em",
                }}>
                  PROTECTED
                </span>
              ),
            },
          ].map(({ label, node }) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 10,
                fontWeight: 600,
                color: "#6b7280",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                marginBottom: 6,
              }}>
                {label}
              </div>
              <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: 30 }}>
                {node}
              </div>
            </div>
          ))}
        </div>

        {/* Confidence bar */}
        <div style={{ marginTop: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 13, color: "#1B4332" }}>
              Supply Confidence
            </span>
            <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 18, color: "#1B4332" }}>
              {animatedConf}%
            </span>
          </div>
          <div style={{ width: "100%", height: 8, borderRadius: 9999, background: "#d1fae5", overflow: "hidden" }}>
            <motion.div
              style={{ height: "100%", borderRadius: 9999, background: "#2D6A4F" }}
              animate={{ width: `${sc.confidence}%` }}
              transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
            />
          </div>
        </div>

        {/* Price range + status */}
        <div style={{ marginTop: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <span style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 600,
              fontSize: 11,
              color: "#6b7280",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}>
              Price Range
            </span>
            <AnimatePresence mode="wait">
              <motion.span
                key={sc.priceRange}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.22 }}
                style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 18, color: "#1B4332" }}
              >
                {sc.priceRange}
                <span style={{ fontWeight: 400, fontSize: 13, color: "#6b7280", marginLeft: 3 }}>/kg</span>
              </motion.span>
            </AnimatePresence>
          </div>
          <AnimatePresence mode="wait">
            <motion.p
              key={active + "-st"}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28 }}
              style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#374151", lineHeight: 1.6, marginTop: 6, marginBottom: 0 }}
            >
              {sc.statusText}
            </motion.p>
          </AnimatePresence>
          <AnimatePresence>
            {sc.subText && (
              <motion.p
                key={active + "-sub"}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#2D6A4F", fontWeight: 600, lineHeight: 1.6, marginTop: 4, overflow: "hidden" }}
              >
                {sc.subText}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Legend */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 14px", marginTop: 16 }}>
          {LEGEND_ITEMS.map(({ color, label }) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <div style={{ width: 9, height: 9, borderRadius: 3, background: color, flexShrink: 0 }} />
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#6b7280" }}>{label}</span>
            </div>
          ))}
        </div>

        {/* Closing quote */}
        <div style={{ marginTop: 32, paddingTop: 24, borderTop: "1px solid #d9cfc4" }}>
          <p style={{
            fontFamily: "'Playfair Display', 'Georgia', serif",
            fontStyle: "italic",
            fontSize: 18,
            color: "#1B4332",
            lineHeight: 1.6,
            margin: 0,
          }}>
            CropLink doesn't eliminate agricultural risk. It makes risk visible, distributed, and manageable — before planting.
          </p>
        </div>
      </div>
    </div>
  );
}

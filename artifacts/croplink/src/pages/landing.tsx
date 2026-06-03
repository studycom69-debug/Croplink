import { useState, useRef, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/navbar";
import {
  ArrowRight,
  ChevronDown,
  ShieldCheck,
  Tractor,
  TrendingUp,
  HandCoins,
  Sprout,
  CheckCircle2,
  MapPin,
  BadgeCheck,
  Users,
  CloudRain,
  Landmark,
  FileCheck,
  ShieldEllipsis,
  CreditCard,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { BufferVisualizer } from "@/components/buffer-visualizer";
import { EcosystemConnector } from "@/components/ecosystem-connector";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/20">
      <Navbar heroHeight="100vh" lightAfterVh={200} />

      {/* Hero — full-bleed video */}
      <section className="relative h-screen flex flex-col overflow-hidden">
        <div className="absolute inset-0 bg-black overflow-hidden">
          <video
            autoPlay
            muted
            loop
            playsInline
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              width: "max(100%, 177.78vh)",
              height: "max(100%, 56.25vw)",
              transform: "translate(-50%, -50%)",
              objectFit: "cover",
              pointerEvents: "none",
            }}
          >
            <source src="/farming-bg.mp4" type="video/mp4" />
          </video>
        </div>

        <div
          className="absolute inset-0 z-10"
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.50) 45%, rgba(0,0,0,0.18) 100%)",
          }}
        />
        <div
          className="absolute inset-0 z-10"
          style={{
            background:
              "linear-gradient(to right, rgba(0,0,0,0.40) 0%, transparent 55%)",
          }}
        />

        {/* Inline hero navbar */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-6 lg:px-8 pt-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="p-2 rounded-lg bg-white/10 group-hover:bg-white/20 transition-colors">
              <Sprout className="h-5 w-5 text-emerald-400" />
            </div>
            <span className="font-display font-bold text-xl text-white tracking-tight">CropLink</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {[
              { label: "How it Works", href: "/how-it-works" },
              { label: "For FPOs", href: "/for-fpos" },
              { label: "For Buyers", href: "/for-buyers" },
              { label: "About Us", href: "#" },
            ].map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="text-sm font-medium text-white/65 hover:text-white transition-colors"
              >
                {label}
              </Link>
            ))}
          </div>

          <Link href="/input">
            <Button
              size="sm"
              className="bg-emerald-500 hover:bg-emerald-400 text-white border-0 shadow-lg shadow-black/20 gap-1.5"
            >
              Try Decision Engine
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>

        {/* Hero copy */}
        <div className="relative z-20 mt-auto w-full max-w-7xl mx-auto px-6 lg:px-8 pb-14 pt-10">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-white/55 text-xs font-semibold tracking-[0.22em] uppercase mb-7"
          >
            For FPOs &amp; Buyers · Madhya Pradesh &amp; Beyond
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
            className="font-display font-extrabold tracking-tight text-white leading-[0.95] mb-7"
            style={{ fontSize: "clamp(48px, 7vw, 96px)" }}
          >
            Fair prices for
            <br />
            farmers, <span className="text-emerald-400">before</span>
            <br />
            they even plant.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="text-white/70 text-lg mb-10 max-w-lg leading-relaxed"
          >
            CropLink connects farmer groups (FPOs) with processors and traders
            through pre-harvest contracts — locking in fair prices before a
            single seed goes in the ground.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.35 }}
            className="flex flex-wrap items-center gap-3 mb-16"
          >
            <Link href="/input">
              <Button
                size="lg"
                className="text-base px-7 py-6 h-auto rounded-xl font-semibold bg-emerald-500 hover:bg-emerald-400 border-0 text-white shadow-xl shadow-black/30"
              >
                Try the Decision Engine
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/how-it-works">
              <Button
                size="lg"
                variant="outline"
                className="text-base px-7 py-6 h-auto rounded-xl text-white border-white/35 hover:bg-white/10 hover:border-white/55 bg-transparent"
              >
                How it works
              </Button>
            </Link>
          </motion.div>

        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-7 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          >
            <ChevronDown className="h-7 w-7 text-white/60" />
          </motion.div>
        </motion.div>
      </section>

      {/* Narrative storytelling section */}
      <NarrativeSection />

      {/* Farmer Assurance Section */}
      <section className="py-24 relative overflow-hidden" style={{ backgroundColor: "#F8F4EE" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold font-display mb-4">What farmers get from CropLink</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-6">
              We reduce price uncertainty before planting — so farming becomes a business decision, not a gamble.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard
              icon={<HandCoins className="w-8 h-8 text-primary" />}
              title="Price Locked"
              badge="Pre-Planting"
              description="Secure your selling price before you even plant a single seed. Guaranteed returns regardless of mandi fluctuations."
            />
            <FeatureCard
              icon={<ShieldCheck className="w-8 h-8 text-emerald-600" />}
              title="Buyer Committed"
              badge="Contractual"
              description="Guaranteed buyers for your harvest with legally binding, smart-contract backed procurement agreements."
            />
            <FeatureCard
              icon={<Sprout className="w-8 h-8 text-accent" />}
              title="Seed & Guidance"
              badge="Coming Soon"
              description="Access to premium seed varieties and customized crop management protocols to maximize yield quality."
            />
            <FeatureCard
              icon={<Tractor className="w-8 h-8 text-blue-600" />}
              title="Insurance Linked"
              badge="Planned — Year 2"
              description="Integrated crop insurance to protect against weather anomalies, directly linked to your supply contract."
            />
          </div>
        </div>
      </section>

      {/* Price Stability Comparison */}
      <section className="relative py-32 overflow-hidden" style={{ backgroundColor: "#1B4332" }}>
        {/* Top wave — flowing in from #F8F4EE above */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, lineHeight: 0 }}>
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none" style={{ width: "100%", height: 80, display: "block" }}>
            <path d="M0,40 C360,0 1080,80 1440,40 L1440,0 L0,0 Z" fill="#F8F4EE" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold font-display mb-4 tracking-tight" style={{ color: "#ffffff" }}>
              Price Stability Comparison
            </h2>
            <p className="text-xl max-w-2xl mx-auto leading-relaxed" style={{ color: "rgba(255,255,255,0.7)" }}>
              Eliminating market volatility through pre-planting agreements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Open Market card */}
            <div
              className="p-8 rounded-3xl relative overflow-hidden group"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.15)",
              }}
            >
              <div className="absolute top-0 left-0 w-1 h-full" style={{ background: "#ff6b6b", opacity: 0.6 }} />
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-xl font-bold mb-2" style={{ color: "#ffffff" }}>Open Market Price</h3>
                  <span className="text-xs font-semibold tracking-widest uppercase px-2 py-1 rounded" style={{ background: "rgba(255,107,107,0.2)", color: "#ff6b6b" }}>
                    High Volatility
                  </span>
                </div>
                <TrendingUp className="w-8 h-8 opacity-40 group-hover:scale-110 transition-transform" style={{ color: "#ff6b6b" }} />
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-end pb-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.12)" }}>
                  <span className="text-sm" style={{ color: "rgba(255,255,255,0.55)" }}>Average Price</span>
                  <span className="text-2xl font-display font-bold" style={{ color: "#ff6b6b" }}>
                    ₹12 - ₹45 <span className="text-xs font-normal" style={{ color: "rgba(255,255,255,0.5)" }}>/kg</span>
                  </span>
                </div>
                <div className="flex justify-between items-end pb-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.12)" }}>
                  <span className="text-sm" style={{ color: "rgba(255,255,255,0.55)" }}>Price Shock Risk</span>
                  <span className="text-lg font-bold" style={{ color: "#ff6b6b" }}>Extreme</span>
                </div>
                <p className="text-sm italic" style={{ color: "rgba(255,255,255,0.45)" }}>
                  "Farmers often forced to sell below cost during glut, while buyers face 300% spikes during shortages."
                </p>
              </div>
            </div>

            {/* CropLink Contract card */}
            <div
              className="p-8 rounded-3xl relative overflow-hidden group"
              style={{
                background: "rgba(45,106,79,0.5)",
                border: "2px solid #D4A017",
              }}
            >
              <div className="absolute top-0 left-0 w-1 h-full" style={{ background: "#D4A017" }} />
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-xl font-bold mb-2" style={{ color: "#ffffff" }}>CropLink Contract</h3>
                  <span className="text-xs font-semibold tracking-widest uppercase px-2 py-1 rounded" style={{ background: "rgba(212,160,23,0.2)", color: "#D4A017" }}>
                    Stable &amp; Pre-Agreed
                  </span>
                </div>
                <BadgeCheck className="w-8 h-8 group-hover:scale-110 transition-transform" style={{ color: "#D4A017" }} />
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-end pb-4" style={{ borderBottom: "1px solid rgba(212,160,23,0.25)" }}>
                  <span className="text-sm" style={{ color: "rgba(255,255,255,0.55)" }}>Locked Price</span>
                  <span className="text-2xl font-display font-bold" style={{ color: "#D4A017" }}>
                    ₹26 - ₹32 <span className="text-xs font-normal" style={{ color: "rgba(255,255,255,0.5)" }}>/kg</span>
                  </span>
                </div>
                <div className="flex justify-between items-end pb-4" style={{ borderBottom: "1px solid rgba(212,160,23,0.25)" }}>
                  <span className="text-sm" style={{ color: "rgba(255,255,255,0.55)" }}>Market Variance</span>
                  <span className="text-lg font-bold" style={{ color: "#D4A017" }}>+/- 5%</span>
                </div>
                <p className="text-sm italic" style={{ color: "rgba(255,255,255,0.55)" }}>
                  "Price agreed before sowing. No surprises at harvest."
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-base flex items-center justify-center gap-2" style={{ color: "rgba(255,255,255,0.55)" }}>
              <ShieldCheck className="w-5 h-5" style={{ color: "#D4A017" }} />
              Pre-harvest contracts reduce price shocks for farmers and buyers.
            </p>
          </div>
        </div>

        {/* Bottom wave — flowing out to #F8F4EE below */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, lineHeight: 0 }}>
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none" style={{ width: "100%", height: 80, display: "block" }}>
            <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#F8F4EE" />
          </svg>
        </div>
      </section>

      {/* Risk Handling — Buffer Visualizer */}
      <section className="relative overflow-hidden" style={{ backgroundColor: "#F8F4EE" }}>
        <div className="mx-auto px-4 sm:px-6 lg:px-8 relative z-10" style={{ maxWidth: 1100, paddingTop: 80, paddingBottom: 80 }}>
          <BufferVisualizer />
        </div>

        {/* Bottom wave — flowing out to bg-white below */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, lineHeight: 0 }}>
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none" style={{ width: "100%", height: 80, display: "block" }}>
            <path d="M0,40 C360,0 1080,80 1440,40 L1440,80 L0,80 Z" fill="#ffffff" />
          </svg>
        </div>
      </section>

      <EcosystemConnector />

      {/* Impact & Outcomes */}
      <section className="relative overflow-hidden" style={{ background: "#0d2818" }}>
        {/* Top wave — color matching EcosystemConnector above (#0d2818) */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, lineHeight: 0, zIndex: 1 }}>
          <svg viewBox="0 0 1440 90" preserveAspectRatio="none" style={{ width: "100%", height: 90, display: "block" }}>
            <path d="M0,0 C240,90 480,0 720,60 C960,90 1200,20 1440,60 L1440,0 Z" fill="#0d2818" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative" style={{ paddingTop: 120, paddingBottom: 96, zIndex: 2 }}>
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h2
              className="mb-4 tracking-tight"
              style={{ color: "white", fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "clamp(32px, 5vw, 48px)", lineHeight: 1.1 }}
            >
              What We're Building Toward
            </h2>
            <p className="text-xl max-w-2xl mx-auto leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>
              CropLink is in active pilot development in Madhya Pradesh. These are our Year 1 targets.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { label: "Farmers — Pilot Target", value: "500", sub: "Madhya Pradesh, Year 1", icon: Users },
              { label: "Hidden fees for farmers", value: "₹0", sub: "Buyer-side commission only", icon: TrendingUp },
              { label: "Contract timing", value: "Pre-harvest", sub: "Agreed before sowing, not after", icon: Sprout },
            ].map((metric, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: idx * 0.2, ease: "easeOut" }}
              >
                <div
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    borderRadius: 16,
                    padding: "40px 32px",
                    textAlign: "center",
                    height: "100%",
                  }}
                >
                  <div
                    style={{
                      marginBottom: 24,
                      marginLeft: "auto",
                      marginRight: "auto",
                      width: "fit-content",
                      background: "rgba(212,160,23,0.15)",
                      padding: 16,
                      borderRadius: 16,
                    }}
                  >
                    <metric.icon style={{ width: 32, height: 32, color: "#D4A017" }} />
                  </div>
                  <div
                    style={{
                      fontSize: 52,
                      fontWeight: 700,
                      color: "#D4A017",
                      fontFamily: "'Outfit', sans-serif",
                      marginBottom: 8,
                      lineHeight: 1.1,
                    }}
                  >
                    {metric.value}
                  </div>
                  <div style={{ color: "white", fontWeight: 700, fontSize: 16, marginBottom: 8 }}>
                    {metric.label}
                  </div>
                  <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 14 }}>
                    {metric.sub}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary/5">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold font-display mb-6">
            Ready to eliminate harvest risk?
          </h2>
          <p className="text-xl text-muted-foreground mb-10">
            Try the Decision Engine and get instant pre-harvest intelligence for your next procurement.
          </p>
          <Link href="/input">
            <Button size="lg" className="text-lg px-10 h-14">
              Launch Decision Engine
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-12 border-b border-white/10 pb-12">
            {/* Logo + description */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Sprout className="h-8 w-8 text-primary" />
                <span className="font-display font-bold text-2xl tracking-tight">CropLink</span>
              </div>
              <p className="text-gray-400 max-w-xs text-sm leading-relaxed">
                Pre-harvest contracts for farmers and buyers.<br />
                Gwalior, Madhya Pradesh.
              </p>
            </div>

            {/* Contact */}
            <div className="space-y-4">
              <h4 className="font-bold text-sm uppercase tracking-widest text-primary">Contact</h4>
              <div className="text-sm text-gray-400">croplinkindia@gmail.com</div>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                    For FPOs &amp; Farmer Groups →
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                    For Buyers &amp; Processors →
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-2 text-xs text-gray-500">
            <div>© 2026 CropLink Agritech. All rights reserved.</div>
            <div>BHASKAR ID: IN-0526-9471TJ</div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function NarrativeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const hasAnimated = useRef(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const timings = [300, 1800, 3200, 4800, 5600, 6800, 7800, 8500];
          timings.forEach((delay, i) => {
            setTimeout(() => setStep(i + 1), delay);
          });
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const show = (n: number) => step >= n;

  const fadeStyle = (n: number): React.CSSProperties => ({
    opacity: show(n) ? 1 : 0,
    transform: show(n) ? "translateY(0)" : "translateY(18px)",
    transition: "opacity 0.75s ease, transform 0.75s ease",
  });

  return (
    <section
      ref={sectionRef}
      style={{
        backgroundColor: "#000000",
        minHeight: "100vh",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px 24px 120px",
        overflow: "hidden",
        marginTop: "-2px",
      }}
    >
      {/* Subtle grain overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(ellipse at 30% 60%, rgba(45,106,79,0.12) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: 720, textAlign: "center", position: "relative", zIndex: 1 }}>
        {/* Step 1 */}
        <p
          style={{
            ...fadeStyle(1),
            fontFamily: "'Playfair Display', Georgia, serif",
            fontStyle: "italic",
            fontSize: "clamp(26px, 3vw, 38px)",
            color: "#ffffff",
            lineHeight: 1.45,
            marginBottom: 0,
          }}
        >
          A farmer in Madhya Pradesh plants wheat in October.
        </p>

        {/* Step 2 */}
        <p
          style={{
            ...fadeStyle(2),
            fontFamily: "'Playfair Display', Georgia, serif",
            fontStyle: "italic",
            fontSize: "clamp(26px, 3vw, 38px)",
            color: "rgba(255,255,255,0.70)",
            lineHeight: 1.45,
            marginTop: 28,
          }}
        >
          He won't know his selling price...
        </p>

        {/* Step 3 */}
        <p
          style={{
            ...fadeStyle(3),
            fontFamily: "'Playfair Display', Georgia, serif",
            fontStyle: "italic",
            fontSize: "clamp(26px, 3vw, 38px)",
            color: "rgba(255,255,255,0.50)",
            lineHeight: 1.45,
            marginTop: 28,
          }}
        >
          ...until harvest. Six months later.
        </p>

        {/* Step 4 — gold divider */}
        <div
          style={{
            ...fadeStyle(4),
            width: 120,
            height: 2,
            backgroundColor: "#D4A017",
            margin: "44px auto 0",
            borderRadius: 2,
          }}
        />

        {/* Step 5 — CropLink fixes that */}
        <p
          style={{
            ...fadeStyle(5),
            fontFamily: "'Syne', sans-serif",
            fontWeight: 700,
            fontSize: "clamp(36px, 4.5vw, 52px)",
            color: "#D4A017",
            lineHeight: 1.15,
            marginTop: 40,
            letterSpacing: "-0.01em",
          }}
        >
          CropLink fixes that.
        </p>

        {/* Step 6 — subtext */}
        <p
          style={{
            ...fadeStyle(6),
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 18,
            color: "rgba(255,255,255,0.60)",
            lineHeight: 1.6,
            marginTop: 20,
          }}
        >
          Price agreed. Before the seed goes in.
        </p>

        {/* Step 7 — button */}
        <div
          style={{
            ...fadeStyle(7),
            marginTop: 40,
            transform: show(7) ? "translateY(0) scale(1)" : "translateY(18px) scale(0.97)",
            transition: "opacity 0.75s ease, transform 0.75s ease",
          }}
        >
          <Link href="/how-it-works">
            <button
              style={{
                backgroundColor: "#2D6A4F",
                color: "#ffffff",
                height: 52,
                padding: "0 24px",
                borderRadius: 8,
                border: "none",
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 600,
                fontSize: 16,
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                transition: "background 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#3a8463")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#2D6A4F")}
            >
              See how it works →
            </button>
          </Link>
        </div>

        {/* Step 8 — scroll arrow */}
        <div
          style={{
            ...fadeStyle(8),
            position: "absolute",
            bottom: -60,
            left: "50%",
            transform: show(8) ? "translateX(-50%)" : "translateX(-50%) translateY(18px)",
            transition: "opacity 0.75s ease, transform 0.75s ease",
          }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          >
            <ChevronDown className="h-7 w-7 text-white/50" />
          </motion.div>
        </div>
      </div>

      {/* Wave transition into next section */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          lineHeight: 0,
        }}
      >
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" style={{ width: "100%", height: 80, display: "block" }}>
          <path
            d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z"
            fill="#F8F4EE"
          />
        </svg>
      </div>
    </section>
  );
}

function FeatureCard({
  icon,
  title,
  description,
  badge,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  badge: string;
}) {
  return (
    <div className="p-8 rounded-2xl bg-muted/30 border border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 group relative">
      <div className="absolute top-4 right-4 text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full uppercase tracking-widest">
        {badge}
      </div>
      <div className="mb-4 p-3 bg-white rounded-xl w-fit shadow-sm group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
    </div>
  );
}

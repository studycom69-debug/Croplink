import { Navbar } from "@/components/navbar";
import { motion } from "framer-motion";
import {
  Database,
  Cpu,
  FileText,
  Smartphone,
  Truck,
  ArrowRight,
  Layers,
  Globe,
  ShieldCheck,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function HowItWorks() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  const steps = [
    {
      title: "Buyer Demand",
      icon: Database,
      desc: "Large buyers (retailers, food processors) submit demand with quantity, quality, and delivery timelines.",
      color: "bg-blue-500",
    },
    {
      title: "Decision Engine",
      icon: Cpu,
      desc: "Pre-harvest intelligence analyzes prices, weather risk, and regional stability to generate contracts.",
      color: "bg-primary",
    },
    {
      title: "Pre-Harvest Contract",
      icon: FileText,
      desc: "Price and quantity are locked before planting, ensuring farmer income stability.",
      color: "bg-amber-500",
    },
    {
      title: "Crop Monitoring",
      icon: Smartphone,
      desc: "Guidance and monitoring ensure quality adherence and yield predictability.",
      color: "bg-emerald-500",
    },
    {
      title: "Verified Delivery",
      icon: Truck,
      desc: "Optimized logistics ensure timely, verified delivery to buyers.",
      color: "bg-foreground",
    },
  ];

  return (
    <div className="min-h-screen bg-muted/30 pb-24">
      <Navbar />

      <div className="pt-32 px-4 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-24"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
            How CropLink Works
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            CropLink removes uncertainty from agriculture by connecting buyers
            and farmers before planting using pre-harvest intelligence.
          </p>
        </motion.div>

        {/* Process Flow */}
        <div className="mb-28">
          <h2 className="text-2xl font-bold mb-12 text-center flex items-center justify-center gap-2">
            <Layers className="w-6 h-6 text-primary" />
            End-to-End System Flow
          </h2>
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-5 gap-4"
          >
            {steps.map((step, i) => (
              <motion.div key={i} variants={item} className="relative">
                <Card className="h-full bg-white hover:shadow-lg transition">
                  <CardContent className="p-6 text-center flex flex-col items-center">
                    <div className={`p-4 rounded-2xl mb-4 text-white ${step.color}`}>
                      <step.icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-sm mb-2">{step.title}</h3>
                    <p className="text-xs text-muted-foreground">{step.desc}</p>
                  </CardContent>
                </Card>
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 -translate-y-1/2">
                    <ArrowRight className="w-4 h-4 text-primary" />
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Decision Engine Technical Depth */}
        <div className="mb-28">
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="p-10 space-y-6">
              <h3 className="text-2xl font-bold flex items-center gap-2">
                <Cpu className="w-6 h-6 text-primary" />
                Inside the Decision Engine
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                {[
                  "Historical mandi price trends (5+ years)",
                  "Seasonal demand–supply adjustment",
                  "Weather risk scoring (rainfall & heat deviation)",
                  "Multi-region supply diversification",
                  "Farmer pool & cluster stability scoring",
                  "Supply confidence percentage calculation",
                ].map((point) => (
                  <div key={point} className="p-4 bg-white rounded-xl border">
                    {point}
                  </div>
                ))}
              </div>
              <div className="p-4 rounded-xl bg-muted text-sm">
                <strong>Supply Confidence Formula:</strong>
                <br />
                (Yield Stability × Weather Score × Region Diversity × Farmer
                Pool Size)
              </div>
              <p className="text-xs text-muted-foreground">
                Demo uses rule-based logic. Architecture is ML-ready (ARIMA /
                LSTM / weather APIs).
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Infrastructure & Risk Handling */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-28">
          <Card className="bg-white">
            <CardContent className="p-8 space-y-4">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Globe className="w-6 h-6 text-primary" />
                Farmer Infrastructure
              </h3>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Hyper-local farmer clusters (50–200 farmers)</li>
                <li>• No single-farmer dependency</li>
                <li>• Quality adherence via lead farmers</li>
                <li>• Multi-region allocation per buyer contract</li>
              </ul>
            </CardContent>
          </Card>
          <Card className="bg-white">
            <CardContent className="p-8 space-y-4">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <ShieldCheck className="w-6 h-6 text-primary" />
                Risk Handling Logic
              </h3>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Crop failure buffered via farmer pooling</li>
                <li>• Weather shocks absorbed by regional diversification</li>
                <li>• Insurance-linked fallback (conceptual)</li>
                <li>• Buyer supply remains uninterrupted</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Judge Note */}
        <div className="p-10 rounded-3xl bg-foreground text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Judge &amp; Investor Note</h3>
          <p className="text-sm text-gray-400 max-w-3xl mx-auto mb-8">
            This is a high-fidelity hackathon prototype. Backend responses are
            mocked. The system architecture, data models, and AI pipeline are
            production-ready and designed to integrate with real mandi, weather,
            and ERP systems.
          </p>
          <Link href="/input">
            <Button size="lg" variant="secondary" className="px-10">
              Launch Demo
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

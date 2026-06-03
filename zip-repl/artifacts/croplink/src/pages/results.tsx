import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  MapPin,
  BadgeCheck,
  Info,
  ShieldCheck,
  Zap,
  HandCoins,
  Sprout,
  Tractor,
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Recommendation = {
  suggestedPriceRange: string;
  risk: "Low" | "Medium" | "High";
  riskExplanation: string;
  supplyConfidence: number;
  recommendedRegions: string[];
  assurances: string[];
  riskHandlingPoints: string[];
};

export default function ResultsPage() {
  const [data, setData] = useState<Recommendation | null>(null);
  const [, navigate] = useLocation();

  useEffect(() => {
    const stored = sessionStorage.getItem("lastPrediction");
    if (!stored) {
      navigate("/input");
      return;
    }
    setData(JSON.parse(stored));
  }, [navigate]);

  if (!data) return null;

  return (
    <div className="min-h-screen bg-muted/30 font-sans pb-20">
      <Navbar />

      <div className="pt-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <Button
          variant="ghost"
          onClick={() => navigate("/input")}
          className="mb-8 hover:bg-white/50"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Input
        </Button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-4xl font-display font-bold mb-4">
                Decision Engine Analysis
              </h1>
              <p className="text-muted-foreground text-lg">
                Advanced pre-harvest intelligence for your specific demand
                requirements.
              </p>
            </div>
            <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 flex items-center gap-3 max-w-sm">
              <Info className="w-5 h-5 text-primary shrink-0" />
              <p className="text-xs text-primary/80 leading-snug">
                Recommendations generated using pre-harvest decision logic
                (ML-ready)
              </p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="md:col-span-2"
          >
            <Card className="h-full border-primary/20 shadow-lg bg-gradient-to-br from-white to-primary/5">
              <CardContent className="p-8 flex flex-col justify-between h-full">
                <div className="flex items-start justify-between mb-8">
                  <div>
                    <p className="text-sm font-bold text-primary uppercase tracking-wider mb-2">
                      Suggested Price Range
                    </p>
                    <h2 className="text-5xl sm:text-7xl font-display font-bold text-foreground">
                      {data.suggestedPriceRange}
                      <span className="text-2xl sm:text-3xl text-muted-foreground font-normal ml-2">
                        /kg
                      </span>
                    </h2>
                  </div>
                  <div className="bg-primary/10 p-3 rounded-full">
                    <TrendingUp className="w-8 h-8 text-primary" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    {
                      label: "Market Trend",
                      value: "Rising Demand",
                      valueClass: "font-bold text-emerald-600 flex items-center",
                      icon: <TrendingUp className="w-4 h-4 mr-1" />,
                    },
                    { label: "Seasonal Peak", value: "In 45 Days", valueClass: "font-bold" },
                    { label: "Cluster Stability", value: "High", valueClass: "font-bold text-primary" },
                  ].map(({ label, value, valueClass, icon }) => (
                    <div key={label} className="bg-white/60 p-4 rounded-xl border border-white/40">
                      <div className="text-sm text-muted-foreground mb-1">{label}</div>
                      <div className={valueClass}>
                        {icon}
                        {value}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card
              className={cn(
                "h-full border-none shadow-lg text-white",
                data.risk === "Low"
                  ? "bg-emerald-600"
                  : data.risk === "Medium"
                  ? "bg-amber-500"
                  : "bg-red-500"
              )}
            >
              <CardContent className="p-8 flex flex-col justify-between h-full">
                <div>
                  <p className="text-sm font-bold opacity-80 uppercase tracking-wider mb-2">
                    Weather Risk Assessment
                  </p>
                  <div className="flex items-center gap-3 mb-6">
                    {data.risk === "Low" ? (
                      <CheckCircle2 className="w-8 h-8" />
                    ) : (
                      <AlertTriangle className="w-8 h-8" />
                    )}
                    <h3 className="text-4xl font-display font-bold">{data.risk}</h3>
                  </div>
                  <p className="opacity-90 leading-relaxed text-sm italic mb-4">
                    "{data.riskExplanation}"
                  </p>
                </div>

                <div className="mt-auto pt-6 border-t border-white/20">
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-sm font-medium opacity-90">Supply Confidence</span>
                    <span className="text-2xl font-bold">{data.supplyConfidence}%</span>
                  </div>
                  <div className="w-full bg-black/20 rounded-full h-2">
                    <div
                      className="bg-white rounded-full h-2 transition-all duration-1000"
                      style={{ width: `${data.supplyConfidence}%` }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              Recommended Clusters
            </h3>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-border">
              <div className="space-y-4">
                {data.recommendedRegions.map((region, i) => (
                  <div
                    key={i}
                    className="flex flex-col p-3 rounded-xl bg-muted/30 border border-transparent hover:border-primary/20 transition-all"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold">{region}</span>
                      <span className="text-[10px] bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-bold uppercase">
                        Optimal
                      </span>
                    </div>
                    <div className="flex gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Zap className="w-3 h-3 text-amber-500" />
                        <span>Ready in {15 + i * 10} days</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3 text-primary" />
                        <span>Verified</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="lg:col-span-2"
          >
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-primary" />
              How CropLink Handles Risk
            </h3>
            <Card className="border-border/50">
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Our intelligence engine employs a proprietary "Buffer
                      Logic" to ensure your supply is resilient against local
                      shocks.
                    </p>
                    <ul className="space-y-3">
                      {data.riskHandlingPoints.map((point, i) => (
                        <li
                          key={i}
                          className="flex items-center gap-3 text-sm font-medium"
                        >
                          <div className="bg-primary/10 rounded-full p-1">
                            <CheckCircle2 className="w-3 h-3 text-primary" />
                          </div>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-muted/30 rounded-xl p-5 border border-dashed border-border flex flex-col justify-center">
                    <h4 className="font-bold text-sm mb-2">
                      Investor-Ready Architecture
                    </h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      The underlying model accounts for over 40 variables
                      including soil health, satellite indices (NDVI), and
                      historical price parity across mandis.
                    </p>
                    <div className="mt-4 flex items-center gap-2">
                      <div className="h-1 flex-1 bg-primary/20 rounded-full overflow-hidden">
                        <div className="h-full bg-primary w-2/3" />
                      </div>
                      <span className="text-[10px] font-bold">
                        Resilience Index: 8.4/10
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mb-12"
        >
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <BadgeCheck className="w-5 h-5 text-primary" />
            Farmer Protection Protocol
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Price Locked", icon: HandCoins, sub: "Pre-planting" },
              { label: "Buyer Committed", icon: ShieldCheck, sub: "Binding Contract" },
              { label: "Expert Guidance", icon: Sprout, sub: "Seed to Sale" },
              { label: "Insurance Linked", icon: Tractor, sub: "Weather Cover" },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white p-4 rounded-2xl border border-border flex flex-col items-center text-center hover:shadow-md transition-shadow"
              >
                <div className="bg-primary/5 p-3 rounded-full mb-3">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="font-bold text-sm">{item.label}</div>
                <div className="text-[10px] text-muted-foreground font-medium uppercase tracking-tighter mt-1">
                  {item.sub}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="text-center pb-12">
          <Button
            size="lg"
            className="bg-foreground text-white hover:bg-foreground/90 px-10 h-14 text-lg"
          >
            Proceed to Contract
          </Button>
          <p className="mt-4 text-sm text-muted-foreground max-w-lg mx-auto leading-relaxed">
            By clicking proceed, you initiate the "Smart-Contract" generation
            which locks these parameters for the upcoming growing season.
          </p>
        </div>
      </div>
    </div>
  );
}

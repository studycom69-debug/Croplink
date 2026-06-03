import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Navbar } from "@/components/navbar";
import { ArrowRight, ShieldCheck, TrendingDown, ClipboardList, MapPin } from "lucide-react";

export default function ForBuyers() {
  return (
    <div className="min-h-screen bg-background font-body">
      <Navbar heroHeight={0} />

      {/* Hero */}
      <section className="pt-28 pb-20 bg-foreground text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-6">
            For Buyers &amp; Processors
          </p>
          <h1 className="text-4xl md:text-6xl font-bold font-display leading-tight mb-6">
            Lock in supply<br />
            <span className="text-primary">before harvest season.</span>
          </h1>
          <p className="text-lg text-white/70 max-w-2xl leading-relaxed mb-10">
            CropLink helps processors and traders secure produce from verified FPO clusters
            at pre-agreed prices — so you plan your season without last-minute market shocks.
          </p>
          <Link href="/input">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white gap-2">
              Run a Demand Scenario <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* What buyers get */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-4 text-center">
            What you get as a buyer
          </h2>
          <p className="text-center text-muted-foreground mb-14 max-w-xl mx-auto">
            Predictable procurement from organised farmer clusters in Madhya Pradesh.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: TrendingDown,
                title: "Price certainty, both ways",
                body: "You agree the price before the crop is planted. No renegotiation at harvest. No surprise spikes from mandi volatility.",
              },
              {
                icon: ShieldCheck,
                title: "Multi-farmer supply buffer",
                body: "Demand is spread across a cluster of farmers, not one source. If one farm underdelivers, the contract is still on track.",
              },
              {
                icon: ClipboardList,
                title: "Structured, written agreements",
                body: "Every procurement is backed by a formal pre-harvest contract — quantity, price band, delivery window, and region all specified upfront.",
              },
              {
                icon: MapPin,
                title: "Sourced from Madhya Pradesh",
                body: "We're working with FPOs in and around Gwalior to start. Regional sourcing means shorter logistics and known cluster quality.",
              },
            ].map((item, i) => (
              <Card key={i} className="border-border">
                <CardContent className="p-8 flex gap-5">
                  <div className="bg-primary/10 p-3 rounded-xl h-fit">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.body}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Fee model */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold font-display mb-4">How we make money</h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-10">
            CropLink charges a commission on the buyer side only. Farmers pay nothing.
            This keeps our incentives aligned — we only succeed if you get reliable supply.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            <div className="bg-white rounded-xl p-6 border border-border">
              <div className="text-2xl font-bold text-primary mb-1">₹0</div>
              <div className="font-semibold mb-1">Farmer cost</div>
              <div className="text-sm text-muted-foreground">FPOs and farmers pay nothing to use CropLink.</div>
            </div>
            <div className="bg-white rounded-xl p-6 border border-border">
              <div className="text-2xl font-bold font-display mb-1">Buyer commission</div>
              <div className="font-semibold mb-1">Discussed on onboarding</div>
              <div className="text-sm text-muted-foreground">Small percentage on confirmed contracts. Discussed transparently before you commit.</div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold font-display mb-12 text-center">How procurement works</h2>
          <div className="space-y-8">
            {[
              { step: "1", title: "You submit a demand", body: "Crop type, quantity needed, delivery window, and preferred region. The decision engine returns a price band and supply confidence score." },
              { step: "2", title: "CropLink matches FPO clusters", body: "We identify farmer groups with the right crop plan and capacity in your target region." },
              { step: "3", title: "Contract is signed", body: "Both sides sign a structured pre-harvest agreement. Price and terms are fixed before the crop goes in the ground." },
              { step: "4", title: "Harvest delivery", body: "At the agreed window, the cluster delivers to your facility at the agreed price. No renegotiation, no surprises." },
            ].map((s) => (
              <div key={s.step} className="flex gap-6 items-start">
                <div className="bg-primary text-white font-bold text-sm rounded-full w-9 h-9 flex items-center justify-center shrink-0 mt-0.5">
                  {s.step}
                </div>
                <div>
                  <h3 className="font-bold text-base mb-1">{s.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary/5">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold font-display mb-4">Start a conversation</h2>
          <p className="text-muted-foreground mb-8">
            Email us at <a href="mailto:croplinkindia@gmail.com" className="text-primary font-medium">croplinkindia@gmail.com</a> or
            run a quick scenario to see the price range and supply confidence for your crop needs.
          </p>
          <Link href="/input">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white gap-2">
              Run a Demand Scenario <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-2 text-xs text-gray-500">
          <div>© 2026 CropLink Agritech. All rights reserved.</div>
          <div>BHASKAR ID: IN-0526-9471TJ</div>
        </div>
      </footer>
    </div>
  );
}

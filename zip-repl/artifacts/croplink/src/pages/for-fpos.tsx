import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Navbar } from "@/components/navbar";
import { ArrowRight, CheckCircle2, Sprout, HandCoins, FileText, Users } from "lucide-react";

export default function ForFPOs() {
  return (
    <div className="min-h-screen bg-background font-body">
      <Navbar heroHeight={0} />

      {/* Hero */}
      <section className="pt-28 pb-20 bg-foreground text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-6">
            For FPOs &amp; Farmer Groups
          </p>
          <h1 className="text-4xl md:text-6xl font-bold font-display leading-tight mb-6">
            Know your price<br />
            <span className="text-primary">before you plant.</span>
          </h1>
          <p className="text-lg text-white/70 max-w-2xl leading-relaxed mb-10">
            CropLink works with Farmer Producer Organisations to secure pre-harvest contracts
            with buyers — so your members farm with a price in hand, not a hope.
          </p>
          <Link href="/input">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white gap-2">
              Try the Decision Engine <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* What FPOs get */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-4 text-center">
            What your FPO gets
          </h2>
          <p className="text-center text-muted-foreground mb-14 max-w-xl mx-auto">
            Simple, honest, and designed for how farming actually works in Madhya Pradesh.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: HandCoins,
                title: "Price agreed before sowing",
                body: "Your members know the selling price before a single seed goes in. No guessing, no waiting for mandi rates on harvest day.",
              },
              {
                icon: Users,
                title: "Cluster-based fulfilment",
                body: "CropLink aggregates supply across your farmer members so one person's shortfall doesn't cancel the whole contract.",
              },
              {
                icon: FileText,
                title: "Structured contracts",
                body: "Written, signed agreements between your FPO and the buyer. No verbal commitments. No surprises.",
              },
              {
                icon: Sprout,
                title: "Crops we support right now",
                body: "Tomato, Onion, and Potato. Madhya Pradesh pilot. We're starting focused so we can do it properly.",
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

      {/* How it works for FPOs */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold font-display mb-12 text-center">How it works</h2>
          <div className="space-y-8">
            {[
              { step: "1", title: "Your FPO registers with CropLink", body: "Share your crop plan, approximate quantity, and delivery window. Takes 10 minutes." },
              { step: "2", title: "We run the decision engine", body: "CropLink matches your crop, quantity, and region against current buyer demand and gives you a price range before sowing." },
              { step: "3", title: "Contract is signed", body: "Both parties sign a structured pre-harvest agreement. Price is locked. Your farmers can plant with confidence." },
              { step: "4", title: "Harvest & delivery", body: "At harvest time, delivery goes to the agreed buyer at the agreed price. No renegotiation." },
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

      {/* Honest section */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold font-display mb-4">What we don't do (yet)</h2>
          <p className="text-muted-foreground mb-8">
            We'd rather tell you now than disappoint you later.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {[
              "Seed supply or inputs",
              "Crop insurance (on roadmap)",
              "Nationwide coverage",
            ].map((item) => (
              <div key={item} className="bg-muted/40 rounded-xl p-5 text-sm text-muted-foreground border border-border">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary/5">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold font-display mb-4">Ready to talk?</h2>
          <p className="text-muted-foreground mb-8">
            Reach us at <a href="mailto:croplinkindia@gmail.com" className="text-primary font-medium">croplinkindia@gmail.com</a> or
            run a quick scenario through the decision engine to see what price range your crop might get.
          </p>
          <Link href="/input">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white gap-2">
              Try the Decision Engine <ArrowRight className="h-4 w-4" />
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

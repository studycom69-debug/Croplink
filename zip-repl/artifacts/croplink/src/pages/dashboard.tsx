import { Navbar } from "@/components/navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Sprout,
  BarChart3,
  User,
  ShieldCheck,
} from "lucide-react";

const mockedOrders = [
  {
    id: "ORD-001",
    crop: "Tomato",
    quantity: 500,
    price: 28,
    confidence: 94,
    status: "On Track",
    region: "Karnataka North",
  },
  {
    id: "ORD-002",
    crop: "Onion",
    quantity: 1200,
    price: 18,
    confidence: 88,
    status: "Planned",
    region: "Maharashtra Cluster A",
  },
  {
    id: "ORD-003",
    crop: "Potato",
    quantity: 800,
    price: 15,
    confidence: 91,
    status: "On Track",
    region: "UP West",
  },
];

const mockedFarmers = [
  {
    name: "Ramesh Kumar",
    region: "Haveri, Karnataka",
    village: "Agadi Village",
    crop: "Tomato",
    area: "4.5 Acres",
    status: "Active Cultivation",
    badges: ["Price Locked", "Buyer Assigned", "Insurance Linked"],
  },
  {
    name: "Savitra Patil",
    region: "Nasik, Maharashtra",
    village: "Pimplad Village",
    crop: "Onion",
    area: "3.2 Acres",
    status: "Land Preparation",
    badges: ["Price Locked", "Buyer Assigned"],
  },
];

export default function BuyerDashboard() {
  return (
    <div className="min-h-screen bg-muted/30 pb-20">
      <Navbar />

      <div className="pt-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Buyer Dashboard
            </h1>
            <p className="text-muted-foreground">
              Monitor your active pre-harvest procurement contracts.
            </p>
          </div>
          <Badge
            variant="outline"
            className="w-fit px-4 py-1 text-xs font-bold bg-white/50"
          >
            HACKATHON DEMO MODE
          </Badge>
        </div>

        {/* Platform Health */}
        <div className="mb-12">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-primary" />
            Platform Health &amp; Scale Monitor
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { label: "Active Farmer Clusters", value: "12" },
              { label: "Total Farmers Onboarded", value: "2,430" },
              { label: "Supply Reliability Index", value: "91%", cls: "text-emerald-600" },
              { label: "Weather Alerts Active", value: "2 Regions", cls: "text-amber-600" },
            ].map(({ label, value, cls }) => (
              <Card key={label}>
                <CardContent className="p-6">
                  <p className="text-xs text-muted-foreground">{label}</p>
                  <p className={`text-2xl font-bold ${cls ?? ""}`}>{value}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Active Procurement Contracts */}
        <div className="mb-12">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Sprout className="w-5 h-5 text-primary" />
            Active Procurement Contracts
          </h2>
          <div className="grid grid-cols-1 gap-8">
            {mockedOrders.map((order) => (
              <Card
                key={order.id}
                className="border-border/50 overflow-hidden hover:border-primary/30 transition-all shadow-sm"
              >
                <div className="bg-primary/5 px-6 py-4 border-b flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="bg-white p-2 rounded-lg border">
                      <Sprout className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-muted-foreground uppercase">
                        {order.id}
                      </span>
                      <h3 className="font-bold text-lg">{order.crop}</h3>
                    </div>
                  </div>
                  <Badge className="bg-emerald-500/10 text-emerald-600">
                    {order.status}
                  </Badge>
                </div>
                <CardContent className="p-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div>
                      <p className="text-xs text-muted-foreground">Quantity Locked</p>
                      <p className="text-xl font-bold">{order.quantity} tons</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Contract Price</p>
                      <p className="text-xl font-bold">₹{order.price}/kg</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Supply Confidence</p>
                      <p className="text-xl font-bold">{order.confidence}%</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Region</p>
                      <p className="text-sm font-medium">{order.region}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Farmer Partners */}
        <div className="mb-12">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <User className="w-5 h-5 text-primary" />
            Key Farmer Partners
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mockedFarmers.map((farmer, idx) => (
              <Card key={idx}>
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg">{farmer.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {farmer.village}, {farmer.region}
                  </p>
                  <div className="flex gap-2 mt-3 flex-wrap">
                    {farmer.badges.map((b, i) => (
                      <Badge key={i} variant="secondary" className="text-xs">
                        <ShieldCheck className="w-3 h-3 mr-1" />
                        {b}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="mt-12 p-6 rounded-2xl bg-foreground text-white">
          <p className="text-xs text-gray-400">
            This dashboard represents a high-fidelity hackathon prototype.
            Backend responses are mocked; system design and decision
            architecture are production-ready.
          </p>
        </div>
      </div>
    </div>
  );
}

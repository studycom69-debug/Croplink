import { Router } from "express";
import { db } from "@workspace/db";
import { demandsTable } from "@workspace/db";
import { CreateDemandBody } from "@workspace/api-zod";

const router = Router();

function getDecision(crop: string, _quantity: number, _window: number, _region: string) {
  let priceRange = "₹18 - ₹28";
  let risk: "Low" | "Medium" | "High" = "Medium";
  let riskExplanation = "Standard market volatility expected.";
  let regions = ["Maharashtra", "Karnataka", "Gujarat"];

  if (crop === "Tomato") {
    priceRange = "₹20 - ₹35";
    risk = "High";
    riskExplanation = "High perishability risk and price sensitivity due to seasonal shifts.";
    regions = ["Maharashtra (Nashik)", "Karnataka (Kolar)", "Andhra Pradesh"];
  } else if (crop === "Onion") {
    priceRange = "₹15 - ₹25";
    risk = "Medium";
    riskExplanation = "Moderate risk linked to supply chain delays and storage availability.";
    regions = ["Maharashtra (Lasalgaon)", "Madhya Pradesh", "Karnataka"];
  } else if (crop === "Potato") {
    priceRange = "₹12 - ₹18";
    risk = "Low";
    riskExplanation = "Low risk due to long storage life and stable production clusters.";
    regions = ["Uttar Pradesh", "West Bengal", "Punjab"];
  }

  const confidence = Math.floor(Math.random() * (95 - 75 + 1)) + 75;

  return {
    suggestedPriceRange: priceRange,
    risk,
    riskExplanation,
    supplyConfidence: confidence,
    recommendedRegions: regions,
    assurances: [
      "Price locked pre-harvest",
      "Buyer committed",
      "Seed & crop guidance provided",
      "Crop insurance linked",
    ],
    riskHandlingPoints: [
      "Multi-farmer diversification",
      "Multi-region allocation",
      "Weather risk buffering",
      "No single-farmer dependency",
    ],
  };
}

router.post("/", async (req, res) => {
  const parsed = CreateDemandBody.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      message: parsed.error.errors[0]?.message ?? "Validation failed",
      field: parsed.error.errors[0]?.path?.join(".") ?? null,
    });
  }

  const input = parsed.data;
  const [demand] = await db
    .insert(demandsTable)
    .values({
      crop: input.crop,
      quantity: input.quantity,
      deliveryWindow: input.deliveryWindow,
      region: input.region,
    })
    .returning();

  const recommendation = getDecision(
    demand.crop,
    demand.quantity,
    demand.deliveryWindow,
    demand.region
  );

  res.status(200).json(recommendation);
});

router.get("/stats", async (_req, res) => {
  const all = await db.select().from(demandsTable);

  const totalDemands = all.length;
  const totalQuantity = all.reduce((sum, d) => sum + d.quantity, 0);
  const avgDeliveryWindow =
    totalDemands > 0
      ? Math.round(all.reduce((sum, d) => sum + d.deliveryWindow, 0) / totalDemands)
      : 0;

  const cropMap = new Map<string, { count: number; totalQuantity: number }>();
  for (const d of all) {
    const existing = cropMap.get(d.crop) ?? { count: 0, totalQuantity: 0 };
    cropMap.set(d.crop, {
      count: existing.count + 1,
      totalQuantity: existing.totalQuantity + d.quantity,
    });
  }

  const cropBreakdown = Array.from(cropMap.entries()).map(([crop, stats]) => ({
    crop,
    count: stats.count,
    totalQuantity: stats.totalQuantity,
  }));

  res.json({ totalDemands, totalQuantity, avgDeliveryWindow, cropBreakdown });
});

router.get("/", async (_req, res) => {
  const demands = await db.select().from(demandsTable).orderBy(demandsTable.createdAt);
  res.json(demands);
});

export default router;

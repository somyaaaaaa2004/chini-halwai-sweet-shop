import { Router, type IRouter } from "express";
import { count } from "drizzle-orm";
import { db, productsTable } from "@workspace/db";

const router: IRouter = Router();

const categoryDescriptions: Record<string, string> = {
  Ladoo: "Traditional round sweets made from gram flour, semolina, or wheat flour",
  Barfi: "Dense milk-based sweets with rich flavors and textures",
  Kaju: "Premium cashew-based sweets including the iconic Kaju Katli",
  Namkeen: "Savory snacks and crunchy delights perfect for chai time",
  "Gift Box": "Curated assortment boxes perfect for festivals and celebrations",
};

router.get("/categories", async (_req, res): Promise<void> => {
  const breakdown = await db
    .select({ category: productsTable.category, count: count() })
    .from(productsTable)
    .groupBy(productsTable.category);

  const categories = breakdown.map(row => ({
    name: row.category,
    count: Number(row.count),
    description: categoryDescriptions[row.category] ?? "",
  }));

  res.json(categories);
});

export default router;

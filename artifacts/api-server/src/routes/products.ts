import { Router, type IRouter } from "express";
import { eq, ilike, desc, asc, and, count, sql } from "drizzle-orm";
import { db, productsTable, ordersTable } from "@workspace/db";
import {
  ListProductsQueryParams,
  CreateProductBody,
  GetProductParams,
  UpdateProductParams,
  UpdateProductBody,
  DeleteProductParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/products", async (req, res): Promise<void> => {
  const parsed = ListProductsQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { category, page = 1, limit = 20, search, sortBy } = parsed.data;

  const conditions = [];
  if (category) {
    conditions.push(eq(productsTable.category, category));
  }
  if (search) {
    conditions.push(ilike(productsTable.name, `%${search}%`));
  }

  const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

  let orderBy;
  if (sortBy === "price_asc") orderBy = asc(productsTable.price);
  else if (sortBy === "price_desc") orderBy = desc(productsTable.price);
  else if (sortBy === "name_asc") orderBy = asc(productsTable.name);
  else orderBy = desc(productsTable.createdAt);

  const offset = (page - 1) * limit;

  const [products, totalCount] = await Promise.all([
    db.select().from(productsTable).where(whereClause).orderBy(orderBy).limit(limit).offset(offset),
    db.select({ count: count() }).from(productsTable).where(whereClause),
  ]);

  const total = Number(totalCount[0]?.count ?? 0);

  res.json({
    products: products.map(p => ({
      ...p,
      price: Number(p.price),
    })),
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  });
});

router.get("/products/featured", async (_req, res): Promise<void> => {
  const featured = await db
    .select()
    .from(productsTable)
    .where(eq(productsTable.featured, true))
    .limit(12);

  res.json(featured.map(p => ({ ...p, price: Number(p.price) })));
});

router.get("/products/stats", async (_req, res): Promise<void> => {
  const [productCount, orderCount, categoryBreakdown, revenueResult] = await Promise.all([
    db.select({ count: count() }).from(productsTable),
    db.select({ count: count() }).from(ordersTable),
    db.select({ category: productsTable.category, count: count() }).from(productsTable).groupBy(productsTable.category),
    db.select({ total: sql<number>`sum(total_amount::numeric)` }).from(ordersTable),
  ]);

  const categoryCounts: Record<string, number> = {};
  for (const row of categoryBreakdown) {
    categoryCounts[row.category] = Number(row.count);
  }

  res.json({
    totalProducts: Number(productCount[0]?.count ?? 0),
    totalCategories: Object.keys(categoryCounts).length,
    totalOrders: Number(orderCount[0]?.count ?? 0),
    totalRevenue: Number(revenueResult[0]?.total ?? 0),
    categoryCounts,
  });
});

router.get("/products/:id", async (req, res): Promise<void> => {
  const params = GetProductParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [product] = await db.select().from(productsTable).where(eq(productsTable.id, params.data.id));
  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }

  res.json({ ...product, price: Number(product.price) });
});

router.post("/products", async (req, res): Promise<void> => {
  const parsed = CreateProductBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [product] = await db
    .insert(productsTable)
    .values({
      ...parsed.data,
      price: String(parsed.data.price),
    })
    .returning();

  res.status(201).json({ ...product, price: Number(product.price) });
});

router.put("/products/:id", async (req, res): Promise<void> => {
  const params = UpdateProductParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const parsed = UpdateProductBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [product] = await db
    .update(productsTable)
    .set({
      ...parsed.data,
      price: String(parsed.data.price),
    })
    .where(eq(productsTable.id, params.data.id))
    .returning();

  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }

  res.json({ ...product, price: Number(product.price) });
});

router.delete("/products/:id", async (req, res): Promise<void> => {
  const params = DeleteProductParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [product] = await db
    .delete(productsTable)
    .where(eq(productsTable.id, params.data.id))
    .returning();

  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }

  res.sendStatus(204);
});

export default router;

import { Router, type IRouter } from "express";
import { desc } from "drizzle-orm";
import { db, ordersTable } from "@workspace/db";
import { CreateOrderBody } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/orders", async (req, res): Promise<void> => {
  const parsed = CreateOrderBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [order] = await db
    .insert(ordersTable)
    .values({
      customerName: parsed.data.customerName,
      customerPhone: parsed.data.customerPhone,
      customerEmail: parsed.data.customerEmail ?? "",
      deliveryAddress: parsed.data.deliveryAddress ?? "",
      items: parsed.data.items,
      totalAmount: String(parsed.data.totalAmount),
      status: "pending",
    })
    .returning();

  res.status(201).json({
    ...order,
    totalAmount: Number(order.totalAmount),
  });
});

router.get("/orders", async (_req, res): Promise<void> => {
  const orders = await db
    .select()
    .from(ordersTable)
    .orderBy(desc(ordersTable.createdAt));

  res.json(
    orders.map(o => ({
      ...o,
      totalAmount: Number(o.totalAmount),
    }))
  );
});

export default router;

import { z } from "zod";
import { desc } from "drizzle-orm";
import { base } from "../__core/app";
import { db } from "../database";
import * as schema from "../database/schema";

export const bookings = {
  create: base
    .input(
      z.object({
        fullName: z.string().min(1),
        phone: z.string().min(1),
        packageType: z.string().min(1),
        vehicleSize: z.string().min(1),
        preferredDate: z.string().min(1),
        window: z.string().min(1),
        notes: z.string().optional(),
      }),
    )
    .handler(async ({ input }) => {
      const [row] = await db.insert(schema.bookings).values(input).returning();
      return row;
    }),
  list: base.handler(() =>
    db.select().from(schema.bookings).orderBy(desc(schema.bookings.createdAt)),
  ),
};

import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

/**
 * Appointment / booking requests submitted from the website.
 */
export const bookings = sqliteTable("bookings", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  fullName: text("full_name").notNull(),
  phone: text("phone").notNull(),
  packageType: text("package_type").notNull(),
  vehicleSize: text("vehicle_size").notNull(),
  preferredDate: text("preferred_date").notNull(),
  window: text("window").notNull(),
  notes: text("notes"),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

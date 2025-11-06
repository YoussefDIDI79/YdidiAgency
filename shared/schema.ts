import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const vehicles = pgTable("vehicles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  category: text("category").notNull(),
  year: integer("year").notNull(),
  pricePerDay: integer("price_per_day").notNull(),
  transmission: text("transmission").notNull(),
  fuel: text("fuel").notNull(),
  seats: integer("seats").notNull(),
  hasAC: boolean("has_ac").notNull().default(true),
  hasBluetooth: boolean("has_bluetooth").notNull().default(true),
  hasGPS: boolean("has_gps").notNull().default(false),
  trunkSize: integer("trunk_size").notNull(),
  imageUrl: text("image_url").notNull(),
  badge: text("badge"),
  rating: integer("rating").notNull().default(5),
});

export const reservations = pgTable("reservations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  vehicleId: varchar("vehicle_id").notNull(),
  customerName: text("customer_name").notNull(),
  customerEmail: text("customer_email").notNull(),
  customerPhone: text("customer_phone").notNull(),
  customerWhatsApp: text("customer_whatsapp"),
  customerID: text("customer_id").notNull(),
  pickupCity: text("pickup_city").notNull(),
  returnCity: text("return_city").notNull(),
  pickupDate: timestamp("pickup_date").notNull(),
  returnDate: timestamp("return_date").notNull(),
  addGPS: boolean("add_gps").notNull().default(false),
  addBabySeat: boolean("add_baby_seat").notNull().default(false),
  addDriver: boolean("add_driver").notNull().default(false),
  addPremiumInsurance: boolean("add_premium_insurance").notNull().default(false),
  totalPrice: integer("total_price").notNull(),
  paymentMethod: text("payment_method").notNull(),
  status: text("status").notNull().default("pending"),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export const insertVehicleSchema = createInsertSchema(vehicles).omit({
  id: true,
});

export const insertReservationSchema = createInsertSchema(reservations).omit({
  id: true,
  createdAt: true,
});

export type InsertVehicle = z.infer<typeof insertVehicleSchema>;
export type Vehicle = typeof vehicles.$inferSelect;
export type InsertReservation = z.infer<typeof insertReservationSchema>;
export type Reservation = typeof reservations.$inferSelect;

var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// shared/schema.ts
var schema_exports = {};
__export(schema_exports, {
  calculateCustomerAccountSummary: () => calculateCustomerAccountSummary,
  colors: () => colors,
  colorsRelations: () => colorsRelations,
  customerAccounts: () => customerAccounts,
  customerAccountsRelations: () => customerAccountsRelations,
  formatDateToDDMMYYYY: () => formatDateToDDMMYYYY,
  getEffectiveRate: () => getEffectiveRate,
  insertColorSchema: () => insertColorSchema,
  insertCustomerAccountSchema: () => insertCustomerAccountSchema,
  insertLicenseAuditLogSchema: () => insertLicenseAuditLogSchema,
  insertPaymentHistorySchema: () => insertPaymentHistorySchema,
  insertProductSchema: () => insertProductSchema,
  insertReturnItemSchema: () => insertReturnItemSchema,
  insertReturnSchema: () => insertReturnSchema,
  insertSaleItemSchema: () => insertSaleItemSchema,
  insertSaleSchema: () => insertSaleSchema,
  insertSettingsSchema: () => insertSettingsSchema,
  insertSoftwareLicenseSchema: () => insertSoftwareLicenseSchema,
  insertStockInHistorySchema: () => insertStockInHistorySchema,
  insertVariantSchema: () => insertVariantSchema,
  isValidDDMMYYYY: () => isValidDDMMYYYY,
  licenseAuditLog: () => licenseAuditLog,
  parseDDMMYYYYToDate: () => parseDDMMYYYYToDate,
  paymentHistory: () => paymentHistory,
  paymentHistoryRelations: () => paymentHistoryRelations,
  products: () => products,
  productsRelations: () => productsRelations,
  returnItems: () => returnItems,
  returnItemsRelations: () => returnItemsRelations,
  returns: () => returns,
  returnsRelations: () => returnsRelations,
  saleItems: () => saleItems,
  saleItemsRelations: () => saleItemsRelations,
  sales: () => sales,
  salesRelations: () => salesRelations,
  selectColorSchema: () => selectColorSchema,
  selectCustomerAccountSchema: () => selectCustomerAccountSchema,
  selectLicenseAuditLogSchema: () => selectLicenseAuditLogSchema,
  selectPaymentHistorySchema: () => selectPaymentHistorySchema,
  selectProductSchema: () => selectProductSchema,
  selectReturnItemSchema: () => selectReturnItemSchema,
  selectReturnSchema: () => selectReturnSchema,
  selectSaleItemSchema: () => selectSaleItemSchema,
  selectSaleSchema: () => selectSaleSchema,
  selectSettingsSchema: () => selectSettingsSchema,
  selectSoftwareLicenseSchema: () => selectSoftwareLicenseSchema,
  selectStockInHistorySchema: () => selectStockInHistorySchema,
  selectVariantSchema: () => selectVariantSchema,
  settings: () => settings,
  softwareLicenses: () => softwareLicenses,
  stockInHistory: () => stockInHistory,
  stockInHistoryRelations: () => stockInHistoryRelations,
  updateSettingsSchema: () => updateSettingsSchema,
  updateSoftwareLicenseSchema: () => updateSoftwareLicenseSchema,
  variants: () => variants,
  variantsRelations: () => variantsRelations
});
import { sql, relations } from "drizzle-orm";
import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { z } from "zod";
function getEffectiveRate(color) {
  return color.rateOverride ?? color.variant.rate;
}
function formatDateToDDMMYYYY(date) {
  const d = new Date(date);
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();
  return `${day}-${month}-${year}`;
}
function parseDDMMYYYYToDate(dateString) {
  const [day, month, year] = dateString.split("-").map(Number);
  return new Date(year, month - 1, day);
}
function isValidDDMMYYYY(dateString) {
  const pattern = /^\d{2}-\d{2}-\d{4}$/;
  if (!pattern.test(dateString)) return false;
  const [day, month, year] = dateString.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return date.getDate() === day && date.getMonth() === month - 1 && date.getFullYear() === year;
}
function calculateCustomerAccountSummary(sales2, paymentHistory2) {
  const totalPurchased = sales2.reduce((sum, sale) => sum + Number.parseFloat(sale.totalAmount), 0);
  const totalPaid = sales2.reduce((sum, sale) => sum + Number.parseFloat(sale.amountPaid), 0);
  const currentBalance = totalPurchased - totalPaid;
  let paymentStatus;
  if (currentBalance <= 0) {
    paymentStatus = "paid";
  } else if (totalPaid > 0) {
    paymentStatus = "partial";
  } else {
    paymentStatus = "unpaid";
  }
  return {
    totalPurchased,
    totalPaid,
    currentBalance,
    paymentStatus
  };
}
var sqliteUuidDefault, products, variants, colors, sales, saleItems, stockInHistory, paymentHistory, returns, returnItems, customerAccounts, settings, softwareLicenses, licenseAuditLog, productsRelations, variantsRelations, colorsRelations, salesRelations, saleItemsRelations, stockInHistoryRelations, paymentHistoryRelations, returnsRelations, returnItemsRelations, customerAccountsRelations, insertProductSchema, insertVariantSchema, insertColorSchema, insertSaleSchema, insertSaleItemSchema, insertStockInHistorySchema, insertPaymentHistorySchema, insertReturnSchema, insertReturnItemSchema, insertCustomerAccountSchema, insertSettingsSchema, updateSettingsSchema, insertSoftwareLicenseSchema, updateSoftwareLicenseSchema, insertLicenseAuditLogSchema, selectProductSchema, selectVariantSchema, selectColorSchema, selectSaleSchema, selectSaleItemSchema, selectStockInHistorySchema, selectPaymentHistorySchema, selectReturnSchema, selectReturnItemSchema, selectCustomerAccountSchema, selectSettingsSchema, selectSoftwareLicenseSchema, selectLicenseAuditLogSchema;
var init_schema = __esm({
  "shared/schema.ts"() {
    "use strict";
    sqliteUuidDefault = sql`(lower(hex(randomblob(4))) || '-' || lower(hex(randomblob(2))) || '-4' || substr(lower(hex(randomblob(2))),2) || '-' || substr('89ab',abs(random()) % 4 + 1, 1) || substr(lower(hex(randomblob(2))),2) || '-' || lower(hex(randomblob(6))))`;
    products = sqliteTable("products", {
      id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
      company: text("company").notNull(),
      productName: text("product_name").notNull(),
      createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => /* @__PURE__ */ new Date()).notNull()
    });
    variants = sqliteTable("variants", {
      id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
      productId: text("product_id").notNull().references(() => products.id, { onDelete: "cascade" }),
      packingSize: text("packing_size").notNull(),
      // e.g., 1L, 4L, 16L
      rate: text("rate").notNull(),
      // stored as text to preserve decimal precision
      createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => /* @__PURE__ */ new Date()).notNull()
    });
    colors = sqliteTable("colors", {
      id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
      variantId: text("variant_id").notNull().references(() => variants.id, { onDelete: "cascade" }),
      colorName: text("color_name").notNull(),
      // e.g., "Sky Blue", "Sunset Red"
      colorCode: text("color_code").notNull(),
      // e.g., RAL1015, RAL5002
      stockQuantity: integer("stock_quantity").notNull().default(0),
      rateOverride: text("rate_override"),
      // optional per-color rate override (stored as text to preserve decimal precision)
      createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => /* @__PURE__ */ new Date()).notNull()
    });
    sales = sqliteTable("sales", {
      id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
      customerName: text("customer_name").notNull(),
      customerPhone: text("customer_phone").notNull(),
      totalAmount: text("total_amount").notNull(),
      // stored as text to preserve decimal precision
      amountPaid: text("amount_paid").notNull().default("0"),
      paymentStatus: text("payment_status").notNull().default("unpaid"),
      // unpaid, partial, paid
      dueDate: integer("due_date", { mode: "timestamp" }),
      // payment due date (nullable for old records)
      isManualBalance: integer("is_manual_balance", { mode: "boolean" }).notNull().default(false),
      // true if added manually (not from POS)
      notes: text("notes"),
      // optional notes for manual balances
      createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => /* @__PURE__ */ new Date()).notNull()
    });
    saleItems = sqliteTable("sale_items", {
      id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
      saleId: text("sale_id").notNull().references(() => sales.id, { onDelete: "cascade" }),
      colorId: text("color_id").notNull().references(() => colors.id),
      quantity: integer("quantity").notNull(),
      rate: text("rate").notNull(),
      // stored as text to preserve decimal precision
      subtotal: text("subtotal").notNull(),
      // stored as text to preserve decimal precision
      quantityReturned: integer("quantity_returned").notNull().default(0)
    });
    stockInHistory = sqliteTable("stock_in_history", {
      id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
      colorId: text("color_id").notNull().references(() => colors.id, { onDelete: "cascade" }),
      quantity: integer("quantity").notNull(),
      previousStock: integer("previous_stock").notNull(),
      newStock: integer("new_stock").notNull(),
      stockInDate: text("stock_in_date").notNull(),
      // Store as TEXT in DD-MM-YYYY format
      notes: text("notes"),
      type: text("type").notNull().default("stock_in"),
      // 'stock_in' for manual addition, 'return' for returned items
      saleId: text("sale_id"),
      // Optional: reference to sale for returns
      customerName: text("customer_name"),
      // Optional: customer name for returns
      customerPhone: text("customer_phone"),
      // Optional: customer phone for returns
      createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => /* @__PURE__ */ new Date()).notNull()
    });
    paymentHistory = sqliteTable("payment_history", {
      id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
      saleId: text("sale_id").notNull().references(() => sales.id, { onDelete: "cascade" }),
      customerPhone: text("customer_phone").notNull(),
      amount: text("amount").notNull(),
      // payment amount
      previousBalance: text("previous_balance").notNull(),
      // balance before payment
      newBalance: text("new_balance").notNull(),
      // balance after payment
      paymentMethod: text("payment_method").notNull().default("cash"),
      // cash, card, bank_transfer
      notes: text("notes"),
      // optional payment notes
      createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => /* @__PURE__ */ new Date()).notNull(),
      paymentDate: text("payment_date").$defaultFn(() => (/* @__PURE__ */ new Date()).toISOString()).notNull()
    });
    returns = sqliteTable("returns", {
      id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
      saleId: text("sale_id").references(() => sales.id, { onDelete: "set null" }),
      // Original sale (nullable for bill returns)
      customerName: text("customer_name").notNull(),
      customerPhone: text("customer_phone").notNull(),
      returnType: text("return_type").notNull().default("item"),
      // "bill" for full bill return, "item" for partial return
      totalRefund: text("total_refund").notNull().default("0"),
      // Total refund amount
      reason: text("reason"),
      // Optional reason for return
      refundMethod: text("refund_method").notNull().default("cash"),
      // cash, credit, bank_transfer
      status: text("status").notNull().default("completed"),
      // completed, pending
      createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => /* @__PURE__ */ new Date()).notNull()
    });
    returnItems = sqliteTable("return_items", {
      id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
      returnId: text("return_id").notNull().references(() => returns.id, { onDelete: "cascade" }),
      colorId: text("color_id").notNull().references(() => colors.id),
      saleItemId: text("sale_item_id").references(() => saleItems.id, { onDelete: "set null" }),
      // Original sale item
      quantity: integer("quantity").notNull(),
      rate: text("rate").notNull(),
      // Rate at time of return
      subtotal: text("subtotal").notNull(),
      // Refund subtotal
      stockRestored: integer("stock_restored", { mode: "boolean" }).notNull().default(true)
      // Whether stock was restored
    });
    customerAccounts = sqliteTable("customer_accounts", {
      id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
      customerPhone: text("customer_phone").notNull().unique(),
      customerName: text("customer_name").notNull(),
      totalPurchased: text("total_purchased").default("0"),
      totalPaid: text("total_paid").default("0"),
      currentBalance: text("current_balance").default("0"),
      lastTransactionDate: integer("last_transaction_date"),
      accountStatus: text("account_status").default("active"),
      // active, inactive, blocked
      notes: text("notes"),
      createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => /* @__PURE__ */ new Date()).notNull(),
      updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => /* @__PURE__ */ new Date()).notNull()
    });
    settings = sqliteTable("settings", {
      id: text("id").primaryKey().default("default"),
      // Store Settings
      storeName: text("store_name").notNull().default("PaintPulse"),
      // Date Format Setting (DD-MM-YYYY, MM-DD-YYYY, YYYY-MM-DD)
      dateFormat: text("date_format").notNull().default("DD-MM-YYYY"),
      // Card Design Settings
      cardBorderStyle: text("card_border_style").notNull().default("shadow"),
      // shadow, border, none
      cardShadowSize: text("card_shadow_size").notNull().default("sm"),
      // sm, md, lg
      cardButtonColor: text("card_button_color").notNull().default("gray-900"),
      // gray-900, blue-600, green-600, etc
      cardPriceColor: text("card_price_color").notNull().default("blue-600"),
      // blue-600, green-600, gray-900, etc
      showStockBadgeBorder: integer("show_stock_badge_border", { mode: "boolean" }).notNull().default(false),
      // Display Theme Settings
      displayTheme: text("display_theme").notNull().default("glass"),
      // glass, classic, minimal
      displayShadowIntensity: text("display_shadow_intensity").notNull().default("medium"),
      // light, medium, strong
      displayBlurIntensity: text("display_blur_intensity").notNull().default("medium"),
      // light, medium, strong
      // Audit PIN Settings (stored as hash for security)
      auditPinHash: text("audit_pin_hash"),
      // SHA-256 hash of PIN
      auditPinSalt: text("audit_pin_salt"),
      // Random salt for hashing
      // Role-Based Access Control Permissions (require PIN to enable)
      // Stock Management Permissions
      permStockDelete: integer("perm_stock_delete", { mode: "boolean" }).notNull().default(true),
      // Delete products/variants/colors
      permStockEdit: integer("perm_stock_edit", { mode: "boolean" }).notNull().default(true),
      // Edit products/variants/colors
      permStockHistoryDelete: integer("perm_stock_history_delete", { mode: "boolean" }).notNull().default(true),
      // Delete stock history
      // Sales Permissions
      permSalesDelete: integer("perm_sales_delete", { mode: "boolean" }).notNull().default(true),
      // Delete bills
      permSalesEdit: integer("perm_sales_edit", { mode: "boolean" }).notNull().default(true),
      // Edit bills
      // Unpaid Bills Permissions
      permPaymentEdit: integer("perm_payment_edit", { mode: "boolean" }).notNull().default(true),
      // Edit payments
      permPaymentDelete: integer("perm_payment_delete", { mode: "boolean" }).notNull().default(true),
      // Delete payments
      // Database Access (requires PIN)
      permDatabaseAccess: integer("perm_database_access", { mode: "boolean" }).notNull().default(true),
      // Access database tab
      // Cloud Database Sync Settings
      cloudDatabaseUrl: text("cloud_database_url"),
      // Neon/Supabase PostgreSQL connection URL
      cloudSyncEnabled: integer("cloud_sync_enabled", { mode: "boolean" }).notNull().default(false),
      // Auto-sync enabled
      lastSyncTime: integer("last_sync_time", { mode: "timestamp" }),
      // Last successful sync timestamp
      // Master Admin PIN for Software Blocking (stored as hash for security)
      masterPinHash: text("master_pin_hash"),
      // SHA-256 hash of master admin PIN
      masterPinSalt: text("master_pin_salt"),
      // Random salt for hashing
      // Software License Settings
      licenseExpiryDate: text("license_expiry_date"),
      // YYYY-MM-DD format for license expiration
      licenseStatus: text("license_status").notNull().default("active"),
      // active, deactivated, expired
      updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => /* @__PURE__ */ new Date()).notNull()
    });
    softwareLicenses = sqliteTable("software_licenses", {
      id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
      deviceId: text("device_id").notNull().unique(),
      // Unique device fingerprint
      deviceName: text("device_name"),
      // Optional friendly name for the device
      storeName: text("store_name"),
      // Store name associated with this device
      status: text("status").notNull().default("active"),
      // active, blocked, suspended
      blockedReason: text("blocked_reason"),
      // Reason for blocking (e.g., "overdue billing")
      blockedAt: integer("blocked_at", { mode: "timestamp" }),
      // When the device was blocked
      blockedBy: text("blocked_by"),
      // Who blocked it (admin identifier)
      autoBlockDate: text("auto_block_date"),
      // Date to automatically block (YYYY-MM-DD format)
      lastHeartbeat: integer("last_heartbeat", { mode: "timestamp" }),
      // Last time device checked in
      lastSyncTime: integer("last_sync_time", { mode: "timestamp" }),
      // Last successful sync
      ipAddress: text("ip_address"),
      // Last known IP address
      userAgent: text("user_agent"),
      // Browser/app user agent
      createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => /* @__PURE__ */ new Date()).notNull(),
      updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => /* @__PURE__ */ new Date()).notNull()
    });
    licenseAuditLog = sqliteTable("license_audit_log", {
      id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
      deviceId: text("device_id").notNull(),
      // Which device was affected
      action: text("action").notNull(),
      // block, unblock, suspend, activate
      reason: text("reason"),
      // Reason for the action
      performedBy: text("performed_by"),
      // Admin identifier
      previousStatus: text("previous_status"),
      // Status before the action
      newStatus: text("new_status"),
      // Status after the action
      ipAddress: text("ip_address"),
      // IP address of admin
      createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => /* @__PURE__ */ new Date()).notNull()
    });
    productsRelations = relations(products, ({ many }) => ({
      variants: many(variants)
    }));
    variantsRelations = relations(variants, ({ one, many }) => ({
      product: one(products, {
        fields: [variants.productId],
        references: [products.id]
      }),
      colors: many(colors)
    }));
    colorsRelations = relations(colors, ({ one, many }) => ({
      variant: one(variants, {
        fields: [colors.variantId],
        references: [variants.id]
      }),
      saleItems: many(saleItems),
      stockInHistory: many(stockInHistory)
    }));
    salesRelations = relations(sales, ({ many }) => ({
      saleItems: many(saleItems),
      paymentHistory: many(paymentHistory)
    }));
    saleItemsRelations = relations(saleItems, ({ one }) => ({
      sale: one(sales, {
        fields: [saleItems.saleId],
        references: [sales.id]
      }),
      color: one(colors, {
        fields: [saleItems.colorId],
        references: [colors.id]
      })
    }));
    stockInHistoryRelations = relations(stockInHistory, ({ one }) => ({
      color: one(colors, {
        fields: [stockInHistory.colorId],
        references: [colors.id]
      })
    }));
    paymentHistoryRelations = relations(paymentHistory, ({ one }) => ({
      sale: one(sales, {
        fields: [paymentHistory.saleId],
        references: [sales.id]
      })
    }));
    returnsRelations = relations(returns, ({ one, many }) => ({
      sale: one(sales, {
        fields: [returns.saleId],
        references: [sales.id]
      }),
      returnItems: many(returnItems)
    }));
    returnItemsRelations = relations(returnItems, ({ one }) => ({
      return: one(returns, {
        fields: [returnItems.returnId],
        references: [returns.id]
      }),
      color: one(colors, {
        fields: [returnItems.colorId],
        references: [colors.id]
      }),
      saleItem: one(saleItems, {
        fields: [returnItems.saleItemId],
        references: [saleItems.id]
      })
    }));
    customerAccountsRelations = relations(customerAccounts, ({ many }) => ({
      sales: many(sales),
      paymentHistory: many(paymentHistory)
    }));
    insertProductSchema = createInsertSchema(products).omit({
      id: true,
      createdAt: true
    });
    insertVariantSchema = createInsertSchema(variants).omit({
      id: true,
      createdAt: true
    }).extend({
      rate: z.string().or(z.number())
    });
    insertColorSchema = createInsertSchema(colors).omit({
      id: true,
      createdAt: true
    }).extend({
      stockQuantity: z.number().int().min(0),
      rateOverride: z.string().or(z.number()).optional().nullable()
    });
    insertSaleSchema = createInsertSchema(sales).omit({
      id: true,
      createdAt: true
    }).extend({
      totalAmount: z.string().or(z.number()),
      amountPaid: z.string().or(z.number()),
      paymentStatus: z.enum(["unpaid", "partial", "paid"])
    });
    insertSaleItemSchema = createInsertSchema(saleItems).omit({
      id: true,
      saleId: true
    }).extend({
      quantity: z.number().int().min(1),
      rate: z.string().or(z.number()),
      subtotal: z.string().or(z.number()),
      quantityReturned: z.number().int().min(0).default(0)
    });
    insertStockInHistorySchema = createInsertSchema(stockInHistory).omit({
      id: true,
      createdAt: true
    }).extend({
      stockInDate: z.string().min(1, "Stock in date is required")
      // Changed to string only
    });
    insertPaymentHistorySchema = createInsertSchema(paymentHistory).omit({
      id: true,
      createdAt: true
    });
    insertReturnSchema = createInsertSchema(returns).omit({
      id: true,
      createdAt: true
    }).extend({
      returnType: z.enum(["bill", "item"]),
      totalRefund: z.string().or(z.number())
    });
    insertReturnItemSchema = createInsertSchema(returnItems).omit({
      id: true
    }).extend({
      quantity: z.number().int().min(1),
      rate: z.string().or(z.number()),
      subtotal: z.string().or(z.number())
    });
    insertCustomerAccountSchema = createInsertSchema(customerAccounts).omit({
      id: true,
      createdAt: true,
      updatedAt: true
    }).extend({
      totalPurchased: z.string().or(z.number()).optional(),
      totalPaid: z.string().or(z.number()).optional(),
      currentBalance: z.string().or(z.number()).optional()
    });
    insertSettingsSchema = createInsertSchema(settings).omit({
      id: true,
      updatedAt: true
    });
    updateSettingsSchema = insertSettingsSchema.partial();
    insertSoftwareLicenseSchema = createInsertSchema(softwareLicenses).omit({
      id: true,
      createdAt: true,
      updatedAt: true
    });
    updateSoftwareLicenseSchema = insertSoftwareLicenseSchema.partial();
    insertLicenseAuditLogSchema = createInsertSchema(licenseAuditLog).omit({
      id: true,
      createdAt: true
    });
    selectProductSchema = createSelectSchema(products);
    selectVariantSchema = createSelectSchema(variants);
    selectColorSchema = createSelectSchema(colors);
    selectSaleSchema = createSelectSchema(sales);
    selectSaleItemSchema = createSelectSchema(saleItems);
    selectStockInHistorySchema = createSelectSchema(stockInHistory);
    selectPaymentHistorySchema = createSelectSchema(paymentHistory);
    selectReturnSchema = createSelectSchema(returns);
    selectReturnItemSchema = createSelectSchema(returnItems);
    selectCustomerAccountSchema = createSelectSchema(customerAccounts);
    selectSettingsSchema = createSelectSchema(settings);
    selectSoftwareLicenseSchema = createSelectSchema(softwareLicenses);
    selectLicenseAuditLogSchema = createSelectSchema(licenseAuditLog);
  }
});

// server/migrations.ts
import Database from "better-sqlite3";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
function migrateDatabase(db2) {
  console.log("[Migration] Starting database schema migration...");
  try {
    db2.pragma("foreign_keys = ON");
    db2.pragma("journal_mode = WAL");
    const salesColumns = db2.pragma("table_info(sales)");
    const salesColumnNames = salesColumns.map((col) => col.name);
    console.log("[Migration] Current sales columns:", salesColumnNames);
    if (!salesColumnNames.includes("due_date")) {
      console.log("[Migration] Adding due_date column to sales table");
      db2.exec("ALTER TABLE sales ADD COLUMN due_date INTEGER");
    }
    if (!salesColumnNames.includes("is_manual_balance")) {
      console.log("[Migration] Adding is_manual_balance column to sales table");
      db2.exec("ALTER TABLE sales ADD COLUMN is_manual_balance INTEGER NOT NULL DEFAULT 0");
    }
    if (!salesColumnNames.includes("notes")) {
      console.log("[Migration] Adding notes column to sales table");
      db2.exec("ALTER TABLE sales ADD COLUMN notes TEXT");
    }
    const colorsColumns = db2.pragma("table_info(colors)");
    const colorsColumnNames = colorsColumns.map((col) => col.name);
    console.log("[Migration] Current colors columns:", colorsColumnNames);
    if (!colorsColumnNames.includes("rate_override")) {
      console.log("[Migration] Adding rate_override column to colors table");
      db2.exec("ALTER TABLE colors ADD COLUMN rate_override TEXT");
    }
    const stockHistoryColumns = db2.pragma("table_info(stock_in_history)");
    const stockHistoryColumnNames = stockHistoryColumns.map((col) => col.name);
    console.log("[Migration] Current stock_in_history columns:", stockHistoryColumnNames);
    if (!stockHistoryColumnNames.includes("stock_in_date")) {
      console.log("[Migration] Adding stock_in_date column to stock_in_history table");
      db2.exec("ALTER TABLE stock_in_history ADD COLUMN stock_in_date TEXT");
      const now = /* @__PURE__ */ new Date();
      const day = String(now.getDate()).padStart(2, "0");
      const month = String(now.getMonth() + 1).padStart(2, "0");
      const year = now.getFullYear();
      const defaultDate = `${day}-${month}-${year}`;
      console.log("[Migration] Setting default stock_in_date for existing records:", defaultDate);
      db2.exec(`UPDATE stock_in_history SET stock_in_date = '${defaultDate}' WHERE stock_in_date IS NULL`);
    }
    console.log("[Migration] Creating/verifying settings table...");
    db2.exec(`
      CREATE TABLE IF NOT EXISTS settings (
        id TEXT PRIMARY KEY DEFAULT 'default',
        store_name TEXT NOT NULL DEFAULT 'PaintPulse',
        date_format TEXT NOT NULL DEFAULT 'DD-MM-YYYY',
        card_border_style TEXT NOT NULL DEFAULT 'shadow',
        card_shadow_size TEXT NOT NULL DEFAULT 'sm',
        card_button_color TEXT NOT NULL DEFAULT 'gray-900',
        card_price_color TEXT NOT NULL DEFAULT 'blue-600',
        show_stock_badge_border INTEGER NOT NULL DEFAULT 0,
        display_theme TEXT NOT NULL DEFAULT 'glass',
        display_shadow_intensity TEXT NOT NULL DEFAULT 'medium',
        display_blur_intensity TEXT NOT NULL DEFAULT 'medium',
        audit_pin_hash TEXT,
        audit_pin_salt TEXT,
        perm_stock_delete INTEGER NOT NULL DEFAULT 1,
        perm_stock_edit INTEGER NOT NULL DEFAULT 1,
        perm_stock_history_delete INTEGER NOT NULL DEFAULT 1,
        perm_sales_delete INTEGER NOT NULL DEFAULT 1,
        perm_sales_edit INTEGER NOT NULL DEFAULT 1,
        perm_payment_edit INTEGER NOT NULL DEFAULT 1,
        perm_payment_delete INTEGER NOT NULL DEFAULT 1,
        perm_database_access INTEGER NOT NULL DEFAULT 1,
        cloud_database_url TEXT,
        cloud_sync_enabled INTEGER NOT NULL DEFAULT 0,
        last_sync_time INTEGER,
        updated_at INTEGER NOT NULL
      );
    `);
    const settingsColumns = db2.pragma("table_info(settings)");
    const settingsColumnNames = settingsColumns.map((col) => col.name);
    console.log("[Migration] Current settings columns:", settingsColumnNames);
    const missingSettingsColumns = [
      { name: "date_format", sql: "ALTER TABLE settings ADD COLUMN date_format TEXT NOT NULL DEFAULT 'DD-MM-YYYY'" },
      { name: "display_theme", sql: "ALTER TABLE settings ADD COLUMN display_theme TEXT NOT NULL DEFAULT 'glass'" },
      { name: "display_shadow_intensity", sql: "ALTER TABLE settings ADD COLUMN display_shadow_intensity TEXT NOT NULL DEFAULT 'medium'" },
      { name: "display_blur_intensity", sql: "ALTER TABLE settings ADD COLUMN display_blur_intensity TEXT NOT NULL DEFAULT 'medium'" },
      { name: "audit_pin_hash", sql: "ALTER TABLE settings ADD COLUMN audit_pin_hash TEXT" },
      { name: "audit_pin_salt", sql: "ALTER TABLE settings ADD COLUMN audit_pin_salt TEXT" },
      {
        name: "perm_stock_delete",
        sql: "ALTER TABLE settings ADD COLUMN perm_stock_delete INTEGER NOT NULL DEFAULT 1"
      },
      { name: "perm_stock_edit", sql: "ALTER TABLE settings ADD COLUMN perm_stock_edit INTEGER NOT NULL DEFAULT 1" },
      {
        name: "perm_stock_history_delete",
        sql: "ALTER TABLE settings ADD COLUMN perm_stock_history_delete INTEGER NOT NULL DEFAULT 1"
      },
      {
        name: "perm_sales_delete",
        sql: "ALTER TABLE settings ADD COLUMN perm_sales_delete INTEGER NOT NULL DEFAULT 1"
      },
      { name: "perm_sales_edit", sql: "ALTER TABLE settings ADD COLUMN perm_sales_edit INTEGER NOT NULL DEFAULT 1" },
      {
        name: "perm_payment_edit",
        sql: "ALTER TABLE settings ADD COLUMN perm_payment_edit INTEGER NOT NULL DEFAULT 1"
      },
      {
        name: "perm_payment_delete",
        sql: "ALTER TABLE settings ADD COLUMN perm_payment_delete INTEGER NOT NULL DEFAULT 1"
      },
      {
        name: "perm_database_access",
        sql: "ALTER TABLE settings ADD COLUMN perm_database_access INTEGER NOT NULL DEFAULT 1"
      },
      { name: "license_expiry_date", sql: "ALTER TABLE settings ADD COLUMN license_expiry_date TEXT" },
      { name: "license_status", sql: "ALTER TABLE settings ADD COLUMN license_status TEXT NOT NULL DEFAULT 'active'" },
      { name: "cloud_database_url", sql: "ALTER TABLE settings ADD COLUMN cloud_database_url TEXT" },
      {
        name: "cloud_sync_enabled",
        sql: "ALTER TABLE settings ADD COLUMN cloud_sync_enabled INTEGER NOT NULL DEFAULT 0"
      },
      { name: "last_sync_time", sql: "ALTER TABLE settings ADD COLUMN last_sync_time INTEGER" }
    ];
    for (const col of missingSettingsColumns) {
      if (!settingsColumnNames.includes(col.name)) {
        console.log(`[Migration] Adding ${col.name} column to settings table`);
        try {
          db2.exec(col.sql);
        } catch (error) {
          console.log(`[Migration] Column ${col.name} might already exist:`, error);
        }
      }
    }
    const settingsExists = db2.prepare("SELECT COUNT(*) as count FROM settings WHERE id = ?").get("default");
    if (settingsExists.count === 0) {
      console.log("[Migration] Inserting default settings row");
      const timestamp = Date.now();
      try {
        db2.prepare(`
          INSERT INTO settings (
            id, store_name, date_format, card_border_style, card_shadow_size, 
            card_button_color, card_price_color, show_stock_badge_border, 
            display_theme, display_shadow_intensity, display_blur_intensity,
            audit_pin_hash, audit_pin_salt,
            perm_stock_delete, perm_stock_edit, perm_stock_history_delete,
            perm_sales_delete, perm_sales_edit, perm_payment_edit, 
            perm_payment_delete, perm_database_access,
            cloud_database_url, cloud_sync_enabled, last_sync_time,
            updated_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `).run(
          "default",
          "PaintPulse",
          "DD-MM-YYYY",
          "shadow",
          "sm",
          "gray-900",
          "blue-600",
          0,
          "glass",
          "medium",
          "medium",
          // display theme settings
          null,
          null,
          // audit_pin_hash, audit_pin_salt
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          1,
          // permissions
          null,
          0,
          null,
          // cloud settings
          timestamp
        );
      } catch (error) {
        console.log("[Migration] Error inserting default settings, might already exist:", error);
      }
    } else {
      console.log("[Migration] Updating existing settings with default values");
      const updateStmt = db2.prepare(`
        UPDATE settings SET 
          date_format = COALESCE(date_format, 'DD-MM-YYYY'),
          display_theme = COALESCE(display_theme, 'glass'),
          display_shadow_intensity = COALESCE(display_shadow_intensity, 'medium'),
          display_blur_intensity = COALESCE(display_blur_intensity, 'medium'),
          audit_pin_hash = COALESCE(audit_pin_hash, NULL),
          audit_pin_salt = COALESCE(audit_pin_salt, NULL),
          perm_stock_delete = COALESCE(perm_stock_delete, 1),
          perm_stock_edit = COALESCE(perm_stock_edit, 1),
          perm_stock_history_delete = COALESCE(perm_stock_history_delete, 1),
          perm_sales_delete = COALESCE(perm_sales_delete, 1),
          perm_sales_edit = COALESCE(perm_sales_edit, 1),
          perm_payment_edit = COALESCE(perm_payment_edit, 1),
          perm_payment_delete = COALESCE(perm_payment_delete, 1),
          perm_database_access = COALESCE(perm_database_access, 1),
          license_expiry_date = COALESCE(license_expiry_date, NULL),
          license_status = COALESCE(license_status, 'active'),
          cloud_database_url = COALESCE(cloud_database_url, NULL),
          cloud_sync_enabled = COALESCE(cloud_sync_enabled, 0),
          last_sync_time = COALESCE(last_sync_time, NULL),
          updated_at = ?
        WHERE id = 'default'
      `);
      updateStmt.run(Date.now());
    }
    console.log("[Migration] Creating/verifying payment_history table...");
    db2.exec(`
      CREATE TABLE IF NOT EXISTS payment_history (
        id TEXT PRIMARY KEY,
        sale_id TEXT NOT NULL,
        customer_phone TEXT NOT NULL,
        amount TEXT NOT NULL,
        previous_balance TEXT NOT NULL,
        new_balance TEXT NOT NULL,
        payment_method TEXT NOT NULL DEFAULT 'cash',
        notes TEXT,
        created_at INTEGER NOT NULL,
        FOREIGN KEY (sale_id) REFERENCES sales(id) ON DELETE CASCADE
      );
    `);
    console.log("[Migration] Creating/verifying payment_history indexes...");
    const paymentIndexes = [
      "CREATE INDEX IF NOT EXISTS idx_payment_history_customer_created ON payment_history(customer_phone, created_at)",
      "CREATE INDEX IF NOT EXISTS idx_payment_history_sale ON payment_history(sale_id)",
      "CREATE INDEX IF NOT EXISTS idx_payment_history_customer_method ON payment_history(customer_phone, payment_method)",
      "CREATE INDEX IF NOT EXISTS idx_payment_history_created ON payment_history(created_at)"
    ];
    for (const indexSql of paymentIndexes) {
      try {
        db2.exec(indexSql);
      } catch (e) {
        console.log("[Migration] Index might already exist:", indexSql);
      }
    }
    console.log("[Migration] Creating/verifying returns tables...");
    db2.exec(`
      CREATE TABLE IF NOT EXISTS returns (
        id TEXT PRIMARY KEY,
        sale_id TEXT,
        customer_name TEXT NOT NULL,
        customer_phone TEXT NOT NULL,
        return_type TEXT NOT NULL DEFAULT 'item',
        total_refund TEXT NOT NULL DEFAULT '0',
        reason TEXT,
        status TEXT NOT NULL DEFAULT 'completed',
        created_at INTEGER NOT NULL,
        FOREIGN KEY (sale_id) REFERENCES sales(id) ON DELETE SET NULL
      );
    `);
    db2.exec(`
      CREATE TABLE IF NOT EXISTS return_items (
        id TEXT PRIMARY KEY,
        return_id TEXT NOT NULL,
        color_id TEXT NOT NULL,
        sale_item_id TEXT,
        quantity INTEGER NOT NULL,
        rate TEXT NOT NULL,
        subtotal TEXT NOT NULL,
        stock_restored INTEGER NOT NULL DEFAULT 1,
        FOREIGN KEY (return_id) REFERENCES returns(id) ON DELETE CASCADE,
        FOREIGN KEY (color_id) REFERENCES colors(id),
        FOREIGN KEY (sale_item_id) REFERENCES sale_items(id) ON DELETE SET NULL
      );
    `);
    console.log("[Migration] Creating/verifying returns indexes...");
    const returnsIndexes = [
      "CREATE INDEX IF NOT EXISTS idx_returns_customer_phone ON returns(customer_phone)",
      "CREATE INDEX IF NOT EXISTS idx_returns_sale_id ON returns(sale_id)",
      "CREATE INDEX IF NOT EXISTS idx_returns_created ON returns(created_at)",
      "CREATE INDEX IF NOT EXISTS idx_returns_status ON returns(status)",
      "CREATE INDEX IF NOT EXISTS idx_return_items_return_id ON return_items(return_id)",
      "CREATE INDEX IF NOT EXISTS idx_return_items_color_id ON return_items(color_id)",
      "CREATE INDEX IF NOT EXISTS idx_return_items_sale_item ON return_items(sale_item_id)"
    ];
    for (const indexSql of returnsIndexes) {
      try {
        db2.exec(indexSql);
      } catch (e) {
        console.log("[Migration] Returns index might already exist:", indexSql);
      }
    }
    const saleItemsColumns = db2.pragma("table_info(sale_items)");
    const saleItemsColumnNames = saleItemsColumns.map((col) => col.name);
    console.log("[Migration] Current sale_items columns:", saleItemsColumnNames);
    if (!saleItemsColumnNames.includes("quantity_returned")) {
      console.log("[Migration] Adding quantity_returned column to sale_items table");
      try {
        db2.exec("ALTER TABLE sale_items ADD COLUMN quantity_returned INTEGER NOT NULL DEFAULT 0");
        try {
          db2.exec(`
            UPDATE sale_items 
            SET quantity_returned = COALESCE(
              (SELECT SUM(ri.quantity) 
               FROM return_items ri 
               WHERE ri.sale_item_id = sale_items.id), 
              0
            )
          `);
          console.log("[Migration] Backfilled quantity_returned from return_items");
        } catch (backfillError) {
          console.log("[Migration] Could not backfill quantity_returned:", backfillError);
        }
      } catch (error) {
        console.log("[Migration] Column quantity_returned might already exist:", error);
      }
    }
    const saleItemEnhancements = [
      { name: "is_edited", sql: "ALTER TABLE sale_items ADD COLUMN is_edited INTEGER NOT NULL DEFAULT 0" },
      { name: "original_quantity", sql: "ALTER TABLE sale_items ADD COLUMN original_quantity INTEGER" },
      { name: "original_rate", sql: "ALTER TABLE sale_items ADD COLUMN original_rate TEXT" },
      { name: "edit_notes", sql: "ALTER TABLE sale_items ADD COLUMN edit_notes TEXT" }
    ];
    for (const col of saleItemEnhancements) {
      if (!saleItemsColumnNames.includes(col.name)) {
        console.log(`[Migration] Adding ${col.name} column to sale_items table`);
        try {
          db2.exec(col.sql);
        } catch (error) {
          console.log(`[Migration] Column ${col.name} might already exist:`, error);
        }
      }
    }
    console.log("[Migration] Ensuring cloud sync compatibility...");
    const variantsColumns = db2.pragma("table_info(variants)");
    const variantsColumnNames = variantsColumns.map((col) => col.name);
    if (!variantsColumnNames.includes("created_at")) {
      console.log("[Migration] Adding created_at column to variants table");
      db2.exec("ALTER TABLE variants ADD COLUMN created_at INTEGER");
      const timestamp = Date.now();
      db2.exec(`UPDATE variants SET created_at = ${timestamp} WHERE created_at IS NULL`);
    }
    const saleItemsCols = db2.pragma("table_info(sale_items)");
    const saleItemsColNames = saleItemsCols.map((col) => col.name);
    if (!saleItemsColNames.includes("created_at")) {
      console.log("[Migration] Adding created_at column to sale_items table");
      db2.exec("ALTER TABLE sale_items ADD COLUMN created_at INTEGER");
      const timestamp = Date.now();
      db2.exec(`UPDATE sale_items SET created_at = ${timestamp} WHERE created_at IS NULL`);
    }
    console.log("[Migration] Creating/verifying indexes...");
    const allIndexes = [
      // Product indexes
      "CREATE INDEX IF NOT EXISTS idx_products_company_name ON products(company, product_name)",
      "CREATE INDEX IF NOT EXISTS idx_products_company ON products(company)",
      "CREATE INDEX IF NOT EXISTS idx_products_created ON products(created_at)",
      // Variant indexes
      "CREATE INDEX IF NOT EXISTS idx_variants_product_created ON variants(product_id, created_at)",
      "CREATE INDEX IF NOT EXISTS idx_variants_product_packing_rate ON variants(product_id, packing_size, rate)",
      "CREATE INDEX IF NOT EXISTS idx_variants_packing_size ON variants(packing_size)",
      "CREATE INDEX IF NOT EXISTS idx_variants_created ON variants(created_at)",
      // Color indexes
      "CREATE INDEX IF NOT EXISTS idx_colors_variant_created ON colors(variant_id, created_at)",
      "CREATE INDEX IF NOT EXISTS idx_colors_variant_code ON colors(variant_id, color_code)",
      "CREATE INDEX IF NOT EXISTS idx_colors_code_lookup ON colors(color_code)",
      "CREATE INDEX IF NOT EXISTS idx_colors_name_lookup ON colors(color_name)",
      "CREATE INDEX IF NOT EXISTS idx_colors_code_name ON colors(color_code, color_name)",
      "CREATE INDEX IF NOT EXISTS idx_colors_stock ON colors(stock_quantity)",
      // Sales indexes
      "CREATE INDEX IF NOT EXISTS idx_sales_phone_status ON sales(customer_phone, payment_status)",
      "CREATE INDEX IF NOT EXISTS idx_sales_status_created ON sales(payment_status, created_at)",
      "CREATE INDEX IF NOT EXISTS idx_sales_due_date ON sales(due_date)",
      "CREATE INDEX IF NOT EXISTS idx_sales_manual_balance ON sales(is_manual_balance)",
      "CREATE INDEX IF NOT EXISTS idx_sales_created ON sales(created_at)",
      "CREATE INDEX IF NOT EXISTS idx_sales_customer_name ON sales(customer_name)",
      // Sale items indexes
      "CREATE INDEX IF NOT EXISTS idx_sale_items_sale_color ON sale_items(sale_id, color_id)",
      "CREATE INDEX IF NOT EXISTS idx_sale_items_edited ON sale_items(is_edited)",
      "CREATE INDEX IF NOT EXISTS idx_sale_items_created ON sale_items(created_at)",
      // Stock in history indexes
      "CREATE INDEX IF NOT EXISTS idx_stock_history_color_created ON stock_in_history(color_id, created_at)",
      "CREATE INDEX IF NOT EXISTS idx_stock_history_created ON stock_in_history(created_at)",
      "CREATE INDEX IF NOT EXISTS idx_stock_history_stock_in_date ON stock_in_history(stock_in_date)",
      "CREATE INDEX IF NOT EXISTS idx_stock_history_quantity ON stock_in_history(quantity)"
    ];
    for (const indexSql of allIndexes) {
      try {
        db2.exec(indexSql);
      } catch (e) {
        console.log("[Migration] Index might already exist:", indexSql);
      }
    }
    try {
      let baseDir = process.cwd();
      try {
        baseDir = path.dirname(fileURLToPath(import.meta.url));
      } catch (err) {
      }
      const candidates = [
        path.join(process.cwd(), "migrations"),
        path.join(baseDir, "..", "migrations"),
        path.join(baseDir, "..", "..", "migrations")
      ];
      let migrationsDir = null;
      for (const c of candidates) {
        if (fs.existsSync(c)) {
          migrationsDir = c;
          break;
        }
      }
      if (migrationsDir) {
        console.log(`[Migration] Applying SQL files from ${migrationsDir}`);
        try {
          db2.exec(`CREATE TABLE IF NOT EXISTS applied_migrations (name TEXT PRIMARY KEY, applied_at INTEGER NOT NULL)`);
        } catch (err) {
          console.log("[Migration] Could not create applied_migrations table:", err);
        }
        const files = fs.readdirSync(migrationsDir).filter((f) => f.endsWith(".sql")).sort();
        for (const file of files) {
          const name = file;
          const already = db2.prepare("SELECT name FROM applied_migrations WHERE name = ?").get(name);
          if (already) continue;
          try {
            const sql3 = fs.readFileSync(path.join(migrationsDir, file), "utf8");
            console.log(`[Migration] Applying ${file}...`);
            db2.exec(sql3);
            db2.prepare("INSERT INTO applied_migrations (name, applied_at) VALUES (?, ?)").run(name, Date.now());
            console.log(`[Migration] Applied ${file}`);
          } catch (err) {
            console.error(`[Migration] Error applying ${file}:`, err);
          }
        }
      }
    } catch (err) {
      console.log("[Migration] Error while applying SQL files:", err);
    }
    console.log("[Migration] Creating/verifying stock_out_history table...");
    db2.exec(`
      CREATE TABLE IF NOT EXISTS stock_out_history (
        id TEXT PRIMARY KEY,
        color_id TEXT NOT NULL,
        quantity INTEGER NOT NULL,
        previous_stock INTEGER NOT NULL,
        new_stock INTEGER NOT NULL,
        movement_type TEXT NOT NULL DEFAULT 'sale',
        reference_id TEXT,
        reference_type TEXT,
        reason TEXT,
        stock_out_date TEXT NOT NULL,
        notes TEXT,
        created_at INTEGER NOT NULL,
        FOREIGN KEY (color_id) REFERENCES colors(id) ON DELETE CASCADE
      );
    `);
    console.log("[Migration] Creating/verifying customer_accounts table...");
    db2.exec(`
      CREATE TABLE IF NOT EXISTS customer_accounts (
        id TEXT PRIMARY KEY,
        customer_phone TEXT NOT NULL UNIQUE,
        customer_name TEXT NOT NULL,
        total_purchased TEXT NOT NULL DEFAULT '0',
        total_paid TEXT NOT NULL DEFAULT '0',
        current_balance TEXT NOT NULL DEFAULT '0',
        last_transaction_date INTEGER,
        account_status TEXT NOT NULL DEFAULT 'active',
        notes TEXT,
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL
      );
    `);
    console.log("[Migration] Creating/verifying stock_movement_summary table...");
    db2.exec(`
      CREATE TABLE IF NOT EXISTS stock_movement_summary (
        id TEXT PRIMARY KEY,
        color_id TEXT NOT NULL,
        date_summary TEXT NOT NULL,
        opening_stock INTEGER NOT NULL DEFAULT 0,
        total_inward INTEGER NOT NULL DEFAULT 0,
        total_outward INTEGER NOT NULL DEFAULT 0,
        closing_stock INTEGER NOT NULL DEFAULT 0,
        last_updated INTEGER NOT NULL,
        FOREIGN KEY (color_id) REFERENCES colors(id) ON DELETE CASCADE,
        UNIQUE(color_id, date_summary)
      );
    `);
    console.log("[Migration] Checking sales table for new columns...");
    const salesColumnsEnhanced = db2.pragma("table_info(sales)");
    const salesColumnNamesEnhanced = salesColumnsEnhanced.map((col) => col.name);
    const salesEnhancements = [
      { name: "sale_type", sql: "ALTER TABLE sales ADD COLUMN sale_type TEXT NOT NULL DEFAULT 'normal'" },
      { name: "discount_amount", sql: "ALTER TABLE sales ADD COLUMN discount_amount TEXT NOT NULL DEFAULT '0'" },
      { name: "discount_percentage", sql: "ALTER TABLE sales ADD COLUMN discount_percentage TEXT" },
      { name: "stock_updated", sql: "ALTER TABLE sales ADD COLUMN stock_updated INTEGER NOT NULL DEFAULT 0" }
    ];
    for (const col of salesEnhancements) {
      if (!salesColumnNamesEnhanced.includes(col.name)) {
        console.log(`[Migration] Adding ${col.name} column to sales table`);
        try {
          db2.exec(col.sql);
        } catch (error) {
          console.log(`[Migration] Column ${col.name} might already exist:`, error);
        }
      }
    }
    console.log("[Migration] Checking payment_history table for new columns...");
    const paymentColumnsEnhanced = db2.pragma("table_info(payment_history)");
    const paymentColumnNamesEnhanced = paymentColumnsEnhanced.map((col) => col.name);
    const paymentEnhancements = [
      { name: "transaction_id", sql: "ALTER TABLE payment_history ADD COLUMN transaction_id TEXT" },
      { name: "payment_date", sql: "ALTER TABLE payment_history ADD COLUMN payment_date TEXT NOT NULL" }
    ];
    for (const col of paymentEnhancements) {
      if (!paymentColumnNamesEnhanced.includes(col.name)) {
        console.log(`[Migration] Adding ${col.name} column to payment_history table`);
        try {
          db2.exec(col.sql);
        } catch (error) {
          console.log(`[Migration] Column ${col.name} might already exist:`, error);
        }
      }
    }
    console.log("[Migration] Creating/verifying new table indexes...");
    const newIndexes = [
      "CREATE INDEX IF NOT EXISTS idx_stock_out_color_date ON stock_out_history(color_id, stock_out_date)",
      "CREATE INDEX IF NOT EXISTS idx_stock_out_type ON stock_out_history(movement_type, created_at)",
      "CREATE INDEX IF NOT EXISTS idx_stock_out_reference ON stock_out_history(reference_type, reference_id)",
      "CREATE INDEX IF NOT EXISTS idx_customer_accounts_phone ON customer_accounts(customer_phone)",
      "CREATE INDEX IF NOT EXISTS idx_customer_accounts_status ON customer_accounts(account_status)",
      "CREATE INDEX IF NOT EXISTS idx_stock_summary_color_date ON stock_movement_summary(color_id, date_summary)",
      "CREATE INDEX IF NOT EXISTS idx_sales_sale_type ON sales(sale_type, created_at)",
      "CREATE INDEX IF NOT EXISTS idx_sales_stock_updated ON sales(stock_updated)"
    ];
    for (const indexSql of newIndexes) {
      try {
        db2.exec(indexSql);
      } catch (e) {
        console.log("[Migration] Index might already exist:", indexSql);
      }
    }
    console.log("[Migration] Running data consistency checks...");
    try {
      const invalidSales = db2.prepare("SELECT COUNT(*) as count FROM sales WHERE payment_status IS NULL").get();
      if (invalidSales.count > 0) {
        console.log(`[Migration] Fixing ${invalidSales.count} sales with missing payment_status`);
        db2.exec("UPDATE sales SET payment_status = 'unpaid' WHERE payment_status IS NULL");
      }
    } catch (error) {
      console.log("[Migration] Error fixing payment_status:", error);
    }
    try {
      const invalidPaid = db2.prepare("SELECT COUNT(*) as count FROM sales WHERE amount_paid IS NULL").get();
      if (invalidPaid.count > 0) {
        console.log(`[Migration] Fixing ${invalidPaid.count} sales with missing amount_paid`);
        db2.exec("UPDATE sales SET amount_paid = '0' WHERE amount_paid IS NULL");
      }
    } catch (error) {
      console.log("[Migration] Error fixing amount_paid:", error);
    }
    console.log("[Migration] Finalizing cloud sync readiness...");
    try {
      db2.prepare("UPDATE settings SET last_sync_time = ?, updated_at = ? WHERE id = ?").run(
        Date.now(),
        Date.now(),
        "default"
      );
    } catch (error) {
      console.log("[Migration] Error updating last_sync_time:", error);
    }
    console.log("[Migration] \u2705 Database migration completed successfully");
    try {
      const tableCounts = {
        products: db2.prepare("SELECT COUNT(*) as count FROM products").get(),
        variants: db2.prepare("SELECT COUNT(*) as count FROM variants").get(),
        colors: db2.prepare("SELECT COUNT(*) as count FROM colors").get(),
        sales: db2.prepare("SELECT COUNT(*) as count FROM sales").get(),
        returns: db2.prepare("SELECT COUNT(*) as count FROM returns").get(),
        stock_out_history: db2.prepare("SELECT COUNT(*) as count FROM stock_out_history").get(),
        customer_accounts: db2.prepare("SELECT COUNT(*) as count FROM customer_accounts").get(),
        stock_movement_summary: db2.prepare("SELECT COUNT(*) as count FROM stock_movement_summary").get()
      };
      console.log("[Migration] Database summary:", {
        products: tableCounts.products.count,
        variants: tableCounts.variants.count,
        colors: tableCounts.colors.count,
        sales: tableCounts.sales.count,
        returns: tableCounts.returns.count,
        stock_out_history: tableCounts.stock_out_history.count,
        customer_accounts: tableCounts.customer_accounts.count,
        stock_movement_summary: tableCounts.stock_movement_summary.count
      });
    } catch (error) {
      console.log("[Migration] Error getting table counts:", error);
    }
  } catch (error) {
    console.error("[Migration] \u274C ERROR during migration:", error);
  }
}
var init_migrations = __esm({
  "server/migrations.ts"() {
    "use strict";
  }
});

// server/db.ts
var db_exports = {};
__export(db_exports, {
  backupDatabase: () => backupDatabase,
  db: () => db,
  default: () => db_default,
  getDatabasePath: () => getDatabasePath,
  getDatabaseStats: () => getDatabaseStats,
  initializeDatabase: () => initializeDatabase,
  isDatabaseReady: () => isDatabaseReady,
  resetDatabase: () => resetDatabase,
  restoreDatabase: () => restoreDatabase,
  setDatabasePath: () => setDatabasePath,
  sqliteDb: () => sqliteDb
});
import Database2 from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import path2 from "path";
import fs2 from "fs";
function setDatabasePath(newPath) {
  dbPath = newPath;
  const dir = path2.dirname(dbPath);
  if (!fs2.existsSync(dir)) {
    fs2.mkdirSync(dir, { recursive: true });
  }
  initializeDatabase();
}
function getDatabasePath() {
  return dbPath;
}
function initializeDatabase() {
  try {
    console.log("[Database] Initializing database at:", dbPath);
    const dir = path2.dirname(dbPath);
    if (!fs2.existsSync(dir)) {
      console.log("[Database] Creating directory:", dir);
      fs2.mkdirSync(dir, { recursive: true });
    }
    if (sqlite) {
      console.log("[Database] Closing existing connection");
      sqlite.close();
    }
    console.log("[Database] Creating new database connection");
    sqlite = new Database2(dbPath);
    sqlite.pragma("journal_mode = WAL");
    sqlite.pragma("foreign_keys = ON");
    dbInstance = drizzle(sqlite, { schema: schema_exports });
    console.log("[Database] Creating tables and indexes");
    createTables();
    console.log("[Database] Running schema updates");
    updateSchema();
    console.log("[Database] Running schema migrations");
    try {
      migrateDatabase(sqlite);
    } catch (migrationError) {
      console.error("[Database] Migration failed, but continuing:", migrationError);
    }
    console.log("[Database] \u2705 Database initialized successfully");
  } catch (error) {
    console.error("[Database] \u274C ERROR initializing database:", error);
    console.error("[Database] Database path:", dbPath);
    try {
      console.log("[Database] Attempting to create fresh database...");
      if (fs2.existsSync(dbPath)) {
        const backupPath = `${dbPath}.backup-${Date.now()}`;
        console.log("[Database] Backing up corrupted database to:", backupPath);
        fs2.copyFileSync(dbPath, backupPath);
        fs2.unlinkSync(dbPath);
      }
      initializeDatabase();
    } catch (recoveryError) {
      console.error("[Database] \u274C Failed to recover database:", recoveryError);
      throw recoveryError;
    }
  }
}
function updateSchema() {
  try {
    console.log("[Database] Checking for schema updates...");
    const checkColumn = sqlite.prepare(`
      SELECT name FROM pragma_table_info('settings') WHERE name = 'cloud_database_url'
    `).get();
    if (!checkColumn) {
      console.log("[Database] Adding missing columns to settings table...");
      sqlite.exec(`
        ALTER TABLE settings ADD COLUMN cloud_database_url TEXT;
        ALTER TABLE settings ADD COLUMN cloud_sync_enabled INTEGER NOT NULL DEFAULT 0;
        ALTER TABLE settings ADD COLUMN last_sync_time INTEGER;
      `);
      console.log("[Database] \u2705 Cloud sync columns added to settings table");
    }
    const checkDateFormat = sqlite.prepare(`
      SELECT name FROM pragma_table_info('settings') WHERE name = 'date_format'
    `).get();
    if (!checkDateFormat) {
      console.log("[Database] Adding date_format column to settings table...");
      sqlite.exec(`ALTER TABLE settings ADD COLUMN date_format TEXT NOT NULL DEFAULT 'DD-MM-YYYY'`);
      console.log("[Database] \u2705 date_format column added to settings table");
    }
    const checkPermColumns = sqlite.prepare(`
      SELECT name FROM pragma_table_info('settings') WHERE name = 'perm_stock_delete'
    `).get();
    if (!checkPermColumns) {
      console.log("[Database] Adding permission columns to settings table...");
      sqlite.exec(`
        ALTER TABLE settings ADD COLUMN perm_stock_delete INTEGER NOT NULL DEFAULT 1;
        ALTER TABLE settings ADD COLUMN perm_stock_edit INTEGER NOT NULL DEFAULT 1;
        ALTER TABLE settings ADD COLUMN perm_stock_history_delete INTEGER NOT NULL DEFAULT 1;
        ALTER TABLE settings ADD COLUMN perm_sales_delete INTEGER NOT NULL DEFAULT 1;
        ALTER TABLE settings ADD COLUMN perm_sales_edit INTEGER NOT NULL DEFAULT 1;
        ALTER TABLE settings ADD COLUMN perm_payment_edit INTEGER NOT NULL DEFAULT 1;
        ALTER TABLE settings ADD COLUMN perm_payment_delete INTEGER NOT NULL DEFAULT 1;
        ALTER TABLE settings ADD COLUMN perm_database_access INTEGER NOT NULL DEFAULT 1;
      `);
      console.log("[Database] \u2705 Permission columns added to settings table");
    }
    const updateStmt = sqlite.prepare(`
      UPDATE settings SET 
        cloud_database_url = COALESCE(cloud_database_url, NULL),
        cloud_sync_enabled = COALESCE(cloud_sync_enabled, 0),
        last_sync_time = COALESCE(last_sync_time, NULL),
        date_format = COALESCE(date_format, 'DD-MM-YYYY'),
        perm_stock_delete = COALESCE(perm_stock_delete, 1),
        perm_stock_edit = COALESCE(perm_stock_edit, 1),
        perm_stock_history_delete = COALESCE(perm_stock_history_delete, 1),
        perm_sales_delete = COALESCE(perm_sales_delete, 1),
        perm_sales_edit = COALESCE(perm_sales_edit, 1),
        perm_payment_edit = COALESCE(perm_payment_edit, 1),
        perm_payment_delete = COALESCE(perm_payment_delete, 1),
        perm_database_access = COALESCE(perm_database_access, 1)
      WHERE id = 'default'
    `);
    updateStmt.run();
    console.log("[Database] \u2705 Settings table updated with default values");
    const checkConnectionId = sqlite.prepare(`
      SELECT name FROM pragma_table_info('cloud_sync_jobs') WHERE name = 'connection_id'
    `).get();
    if (!checkConnectionId) {
      console.log("[Database] Adding connection_id column to cloud_sync_jobs table...");
      try {
        sqlite.exec(`ALTER TABLE cloud_sync_jobs ADD COLUMN connection_id TEXT`);
        console.log("[Database] \u2705 connection_id column added to cloud_sync_jobs table");
      } catch (alterError) {
        console.error("[Database] Error adding connection_id column:", alterError);
      }
    }
    const checkStockHistoryType = sqlite.prepare(`
      SELECT name FROM pragma_table_info('stock_in_history') WHERE name = 'type'
    `).get();
    if (!checkStockHistoryType) {
      console.log("[Database] Adding return tracking columns to stock_in_history table...");
      try {
        sqlite.exec(`ALTER TABLE stock_in_history ADD COLUMN type TEXT NOT NULL DEFAULT 'stock_in'`);
        sqlite.exec(`ALTER TABLE stock_in_history ADD COLUMN sale_id TEXT`);
        sqlite.exec(`ALTER TABLE stock_in_history ADD COLUMN customer_name TEXT`);
        sqlite.exec(`ALTER TABLE stock_in_history ADD COLUMN customer_phone TEXT`);
        console.log("[Database] \u2705 Return tracking columns added to stock_in_history table");
      } catch (alterError) {
        console.error("[Database] Error adding stock_in_history columns:", alterError);
      }
    }
    const checkRefundMethod = sqlite.prepare(`
      SELECT name FROM pragma_table_info('returns') WHERE name = 'refund_method'
    `).get();
    if (!checkRefundMethod) {
      console.log("[Database] Adding refund_method column to returns table...");
      try {
        sqlite.exec(`ALTER TABLE returns ADD COLUMN refund_method TEXT DEFAULT 'cash'`);
        console.log("[Database] \u2705 refund_method column added to returns table");
      } catch (err) {
        console.error("[Database] Error adding refund_method column (continuing):", err);
      }
    }
    const checkLicenseExpiry = sqlite.prepare(`
      SELECT name FROM pragma_table_info('settings') WHERE name = 'license_expiry_date'
    `).get();
    const checkLicenseStatus = sqlite.prepare(`
      SELECT name FROM pragma_table_info('settings') WHERE name = 'license_status'
    `).get();
    if (!checkLicenseExpiry || !checkLicenseStatus) {
      console.log("[Database] Adding license columns to settings table...");
      try {
        if (!checkLicenseExpiry) sqlite.exec(`ALTER TABLE settings ADD COLUMN license_expiry_date TEXT`);
        if (!checkLicenseStatus) sqlite.exec(`ALTER TABLE settings ADD COLUMN license_status TEXT NOT NULL DEFAULT 'active'`);
        console.log("[Database] \u2705 License columns added to settings table");
      } catch (err) {
        console.error("[Database] Error adding license columns (continuing):", err);
      }
    }
  } catch (error) {
    console.error("[Database] \u274C Error updating schema:", error);
  }
}
function createTables() {
  if (!sqlite) {
    console.error("[Database] \u274C Cannot create tables - SQLite instance not initialized");
    return;
  }
  try {
    sqlite.exec(`
      CREATE TABLE IF NOT EXISTS products (
        id TEXT PRIMARY KEY,
        company TEXT NOT NULL,
        product_name TEXT NOT NULL,
        created_at INTEGER NOT NULL
      );
    `);
    sqlite.exec(`
      CREATE TABLE IF NOT EXISTS variants (
        id TEXT PRIMARY KEY,
        product_id TEXT NOT NULL,
        packing_size TEXT NOT NULL,
        rate TEXT NOT NULL,
        created_at INTEGER NOT NULL,
        FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
      );
    `);
    sqlite.exec(`
      CREATE TABLE IF NOT EXISTS colors (
        id TEXT PRIMARY KEY,
        variant_id TEXT NOT NULL,
        color_name TEXT NOT NULL,
        color_code TEXT NOT NULL,
        stock_quantity INTEGER NOT NULL DEFAULT 0,
        rate_override TEXT,
        created_at INTEGER NOT NULL,
        FOREIGN KEY (variant_id) REFERENCES variants(id) ON DELETE CASCADE
      );
    `);
    sqlite.exec(`
      CREATE TABLE IF NOT EXISTS sales (
        id TEXT PRIMARY KEY,
        customer_name TEXT NOT NULL,
        customer_phone TEXT NOT NULL,
        total_amount TEXT NOT NULL,
        amount_paid TEXT NOT NULL DEFAULT '0',
        payment_status TEXT NOT NULL DEFAULT 'unpaid',
        due_date INTEGER,
        is_manual_balance INTEGER NOT NULL DEFAULT 0,
        notes TEXT,
        created_at INTEGER NOT NULL
      );
    `);
    if (!sqlite.prepare(`SELECT name FROM pragma_table_info('sales') WHERE name = 'sale_type'`).get()) {
      sqlite.exec(`
        ALTER TABLE sales ADD COLUMN sale_type TEXT NOT NULL DEFAULT 'normal';
        ALTER TABLE sales ADD COLUMN discount_amount TEXT NOT NULL DEFAULT '0';
        ALTER TABLE sales ADD COLUMN discount_percentage TEXT;
        ALTER TABLE sales ADD COLUMN stock_updated INTEGER NOT NULL DEFAULT 0;
      `);
    }
    sqlite.exec(`
      CREATE TABLE IF NOT EXISTS sale_items (
        id TEXT PRIMARY KEY,
        sale_id TEXT NOT NULL,
        color_id TEXT NOT NULL,
        quantity INTEGER NOT NULL,
        rate TEXT NOT NULL,
        subtotal TEXT NOT NULL,
        quantity_returned INTEGER NOT NULL DEFAULT 0,
        FOREIGN KEY (sale_id) REFERENCES sales(id) ON DELETE CASCADE,
        FOREIGN KEY (color_id) REFERENCES colors(id)
      );
    `);
    const saleItemsCheck = sqlite.prepare(`SELECT name FROM pragma_table_info('sale_items') WHERE name = 'quantity_returned'`).get();
    if (!saleItemsCheck) {
      console.log("[Database] Adding missing quantity_returned column to sale_items");
      try {
        sqlite.exec("ALTER TABLE sale_items ADD COLUMN quantity_returned INTEGER NOT NULL DEFAULT 0");
      } catch (e) {
        console.log("[Database] quantity_returned column might already exist");
      }
    }
    sqlite.exec(`
      CREATE TABLE IF NOT EXISTS stock_in_history (
        id TEXT PRIMARY KEY,
        color_id TEXT NOT NULL,
        quantity INTEGER NOT NULL,
        previous_stock INTEGER NOT NULL,
        new_stock INTEGER NOT NULL,
        stock_in_date TEXT NOT NULL,
        notes TEXT,
        type TEXT NOT NULL DEFAULT 'stock_in',
        sale_id TEXT,
        customer_name TEXT,
        customer_phone TEXT,
        created_at INTEGER NOT NULL,
        FOREIGN KEY (color_id) REFERENCES colors(id) ON DELETE CASCADE
      );
    `);
    console.log("[Database] Creating settings table...");
    sqlite.exec(`
      CREATE TABLE IF NOT EXISTS settings (
        id TEXT PRIMARY KEY DEFAULT 'default',
        store_name TEXT NOT NULL DEFAULT 'PaintPulse',
        date_format TEXT NOT NULL DEFAULT 'DD-MM-YYYY',
        card_border_style TEXT NOT NULL DEFAULT 'shadow',
        card_shadow_size TEXT NOT NULL DEFAULT 'sm',
        card_button_color TEXT NOT NULL DEFAULT 'gray-900',
        card_price_color TEXT NOT NULL DEFAULT 'blue-600',
        show_stock_badge_border INTEGER NOT NULL DEFAULT 0,
        audit_pin_hash TEXT,
        audit_pin_salt TEXT,
        master_pin_hash TEXT,
        master_pin_salt TEXT,
        perm_stock_delete INTEGER NOT NULL DEFAULT 1,
        perm_stock_edit INTEGER NOT NULL DEFAULT 1,
        perm_stock_history_delete INTEGER NOT NULL DEFAULT 1,
        perm_sales_delete INTEGER NOT NULL DEFAULT 1,
        perm_sales_edit INTEGER NOT NULL DEFAULT 1,
        perm_payment_edit INTEGER NOT NULL DEFAULT 1,
        perm_payment_delete INTEGER NOT NULL DEFAULT 1,
        perm_database_access INTEGER NOT NULL DEFAULT 1,
        cloud_database_url TEXT,
        cloud_sync_enabled INTEGER NOT NULL DEFAULT 0,
        last_sync_time INTEGER,
        updated_at INTEGER NOT NULL
      );
    `);
    console.log("[Database] \u2705 Settings table created");
    try {
      const checkStmt = sqlite.prepare("SELECT COUNT(*) as count FROM settings");
      const checkResult = checkStmt.get();
      if (checkResult.count === 0) {
        console.log("[Database] Inserting default settings...");
        const defaultTimestamp = (/* @__PURE__ */ new Date()).getTime();
        sqlite.exec(`
          INSERT INTO settings (
            id, 
            store_name, 
            date_format, 
            card_border_style, 
            card_shadow_size, 
            card_button_color, 
            card_price_color, 
            show_stock_badge_border,
            audit_pin_hash,
            audit_pin_salt,
            perm_stock_delete,
            perm_stock_edit,
            perm_stock_history_delete,
            perm_sales_delete,
            perm_sales_edit,
            perm_payment_edit,
            perm_payment_delete,
            perm_database_access,
            cloud_database_url,
            cloud_sync_enabled,
            last_sync_time,
            updated_at
          ) VALUES (
            'default',
            'PaintPulse',
            'DD-MM-YYYY',
            'shadow',
            'sm',
            'gray-900',
            'blue-600',
            0,
            NULL,
            NULL,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            NULL,
            0,
            NULL,
            ${defaultTimestamp}
          )
        `);
        console.log("[Database] \u2705 Default settings inserted");
      }
    } catch (settingsError) {
      console.log("[Database] Settings already exist or error:", settingsError);
    }
    sqlite.exec(`
      CREATE TABLE IF NOT EXISTS returns (
        id TEXT PRIMARY KEY,
        sale_id TEXT,
        customer_name TEXT NOT NULL,
        customer_phone TEXT NOT NULL,
        return_type TEXT NOT NULL DEFAULT 'item',
        total_refund TEXT NOT NULL DEFAULT '0',
        reason TEXT,
        status TEXT NOT NULL DEFAULT 'completed',
        refund_method TEXT DEFAULT 'cash',
        created_at INTEGER NOT NULL,
        FOREIGN KEY (sale_id) REFERENCES sales(id) ON DELETE SET NULL
      );
    `);
    sqlite.exec(`
      CREATE TABLE IF NOT EXISTS return_items (
        id TEXT PRIMARY KEY,
        return_id TEXT NOT NULL,
        color_id TEXT NOT NULL,
        sale_item_id TEXT,
        quantity INTEGER NOT NULL,
        rate TEXT NOT NULL,
        subtotal TEXT NOT NULL,
        stock_restored INTEGER NOT NULL DEFAULT 1,
        created_at INTEGER NOT NULL DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (return_id) REFERENCES returns(id) ON DELETE CASCADE,
        FOREIGN KEY (color_id) REFERENCES colors(id),
        FOREIGN KEY (sale_item_id) REFERENCES sale_items(id) ON DELETE SET NULL
      );
    `);
    sqlite.exec(`
      CREATE TABLE IF NOT EXISTS payment_history (
        id TEXT PRIMARY KEY,
        sale_id TEXT NOT NULL,
        customer_phone TEXT NOT NULL,
        amount TEXT NOT NULL,
        previous_balance TEXT NOT NULL,
        new_balance TEXT NOT NULL,
        payment_method TEXT DEFAULT 'cash',
        notes TEXT,
        created_at INTEGER NOT NULL,
        FOREIGN KEY (sale_id) REFERENCES sales(id) ON DELETE CASCADE
      );
    `);
    if (!sqlite.prepare(`SELECT name FROM pragma_table_info('payment_history') WHERE name = 'transaction_id'`).get()) {
      sqlite.exec(`
        ALTER TABLE payment_history ADD COLUMN transaction_id TEXT;
        ALTER TABLE payment_history ADD COLUMN payment_date TEXT NOT NULL;
      `);
    }
    sqlite.exec(`
      CREATE TABLE IF NOT EXISTS stock_out_history (
        id TEXT PRIMARY KEY,
        color_id TEXT NOT NULL,
        quantity INTEGER NOT NULL,
        previous_stock INTEGER NOT NULL,
        new_stock INTEGER NOT NULL,
        movement_type TEXT NOT NULL DEFAULT 'sale',
        reference_id TEXT,
        reference_type TEXT,
        reason TEXT,
        stock_out_date TEXT NOT NULL,
        notes TEXT,
        created_at INTEGER NOT NULL,
        FOREIGN KEY (color_id) REFERENCES colors(id) ON DELETE CASCADE
      );
    `);
    sqlite.exec(`
      CREATE TABLE IF NOT EXISTS customer_accounts (
        id TEXT PRIMARY KEY,
        customer_phone TEXT NOT NULL UNIQUE,
        customer_name TEXT NOT NULL,
        total_purchased TEXT NOT NULL DEFAULT '0',
        total_paid TEXT NOT NULL DEFAULT '0',
        current_balance TEXT NOT NULL DEFAULT '0',
        last_transaction_date INTEGER,
        account_status TEXT NOT NULL DEFAULT 'active',
        notes TEXT,
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL
      );
    `);
    sqlite.exec(`
      CREATE TABLE IF NOT EXISTS stock_movement_summary (
        id TEXT PRIMARY KEY,
        color_id TEXT NOT NULL,
        date_summary TEXT NOT NULL,
        opening_stock INTEGER NOT NULL DEFAULT 0,
        total_inward INTEGER NOT NULL DEFAULT 0,
        total_outward INTEGER NOT NULL DEFAULT 0,
        closing_stock INTEGER NOT NULL DEFAULT 0,
        last_updated INTEGER NOT NULL,
        FOREIGN KEY (color_id) REFERENCES colors(id) ON DELETE CASCADE,
        UNIQUE(color_id, date_summary)
      );
    `);
    sqlite.exec(`
      CREATE TABLE IF NOT EXISTS software_licenses (
        id TEXT PRIMARY KEY,
        device_id TEXT NOT NULL UNIQUE,
        device_name TEXT,
        store_name TEXT,
        status TEXT NOT NULL DEFAULT 'active',
        blocked_reason TEXT,
        blocked_at INTEGER,
        blocked_by TEXT,
        last_heartbeat INTEGER,
        last_sync_time INTEGER,
        ip_address TEXT,
        user_agent TEXT,
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL
      );
    `);
    sqlite.exec(`
      CREATE TABLE IF NOT EXISTS license_audit_log (
        id TEXT PRIMARY KEY,
        device_id TEXT NOT NULL,
        action TEXT NOT NULL,
        reason TEXT,
        performed_by TEXT,
        previous_status TEXT,
        new_status TEXT,
        ip_address TEXT,
        created_at INTEGER NOT NULL
      );
    `);
    sqlite.exec(`
      CREATE TABLE IF NOT EXISTS cloud_sync_jobs (
        id TEXT PRIMARY KEY,
        job_type TEXT NOT NULL,
        provider TEXT NOT NULL,
        connection_id TEXT,
        status TEXT NOT NULL DEFAULT 'pending', -- pending, running, success, failed
        dry_run INTEGER DEFAULT 1,
        initiated_by TEXT,
        details TEXT,
        attempts INTEGER DEFAULT 0,
        last_error TEXT,
        created_at DATETIME DEFAULT (datetime('now')),
        updated_at DATETIME DEFAULT (datetime('now'))
      );
    `);
    sqlite.exec(`
      CREATE TABLE IF NOT EXISTS cloud_sync_connections (
        id TEXT PRIMARY KEY,
        provider TEXT NOT NULL,
        label TEXT,
        connection_string_encrypted TEXT,
        created_at DATETIME DEFAULT (datetime('now')),
        updated_at DATETIME DEFAULT (datetime('now'))
      );
    `);
    try {
      sqlite.exec("ALTER TABLE settings ADD COLUMN master_pin_hash TEXT");
    } catch (e) {
      console.log("[Database] master_pin_hash column might already exist");
    }
    try {
      sqlite.exec("ALTER TABLE settings ADD COLUMN master_pin_salt TEXT");
    } catch (e) {
      console.log("[Database] master_pin_salt column might already exist");
    }
    try {
      sqlite.exec("ALTER TABLE software_licenses ADD COLUMN auto_block_date TEXT");
    } catch (e) {
      console.log("[Database] auto_block_date column might already exist");
    }
    console.log("[Database] Creating stock movement indexes...");
    try {
      sqlite.exec("CREATE INDEX IF NOT EXISTS idx_stock_out_color_date ON stock_out_history(color_id, stock_out_date)");
    } catch (error) {
      console.log("[Database] Index already exists: idx_stock_out_color_date");
    }
    try {
      sqlite.exec("CREATE INDEX IF NOT EXISTS idx_stock_out_type ON stock_out_history(movement_type, created_at)");
    } catch (error) {
      console.log("[Database] Index already exists: idx_stock_out_type");
    }
    try {
      sqlite.exec(
        "CREATE INDEX IF NOT EXISTS idx_stock_out_reference ON stock_out_history(reference_type, reference_id)"
      );
    } catch (error) {
      console.log("[Database] Index already exists: idx_stock_out_reference");
    }
    try {
      sqlite.exec("CREATE INDEX IF NOT EXISTS idx_customer_accounts_phone ON customer_accounts(customer_phone)");
    } catch (error) {
      console.log("[Database] Index already exists: idx_customer_accounts_phone");
    }
    try {
      sqlite.exec("CREATE INDEX IF NOT EXISTS idx_customer_accounts_status ON customer_accounts(account_status)");
    } catch (error) {
      console.log("[Database] Index already exists: idx_customer_accounts_status");
    }
    try {
      sqlite.exec(
        "CREATE INDEX IF NOT EXISTS idx_stock_summary_color_date ON stock_movement_summary(color_id, date_summary)"
      );
    } catch (error) {
      console.log("[Database] Index already exists: idx_stock_summary_color_date");
    }
    try {
      sqlite.exec("CREATE INDEX IF NOT EXISTS idx_sales_sale_type ON sales(sale_type, created_at)");
    } catch (error) {
      console.log("[Database] Index already exists: idx_sales_sale_type");
    }
    try {
      sqlite.exec("CREATE INDEX IF NOT EXISTS idx_sales_stock_updated ON sales(stock_updated)");
    } catch (error) {
      console.log("[Database] Index already exists: idx_sales_stock_updated");
    }
    try {
      sqlite.exec("CREATE INDEX IF NOT EXISTS idx_cloud_sync_jobs_status ON cloud_sync_jobs(status)");
    } catch (error) {
      console.log("[Database] Index already exists: idx_cloud_sync_jobs_status");
    }
    try {
      sqlite.exec("CREATE INDEX IF NOT EXISTS idx_cloud_sync_connections_provider ON cloud_sync_connections(provider)");
    } catch (error) {
      console.log("[Database] Index already exists: idx_cloud_sync_connections_provider");
    }
    sqlite.exec("CREATE INDEX IF NOT EXISTS idx_sales_payment_status ON sales(payment_status, created_at)");
    sqlite.exec("CREATE INDEX IF NOT EXISTS idx_sales_customer_phone ON sales(customer_phone, payment_status)");
    sqlite.exec("CREATE INDEX IF NOT EXISTS idx_sales_due_date ON sales(due_date) WHERE payment_status != 'paid'");
    sqlite.exec(
      "CREATE INDEX IF NOT EXISTS idx_payment_history_customer ON payment_history(customer_phone, created_at)"
    );
    sqlite.exec("CREATE INDEX IF NOT EXISTS idx_payment_history_sale ON payment_history(sale_id, created_at)");
    sqlite.exec("CREATE INDEX IF NOT EXISTS idx_stock_in_color_date ON stock_in_history(color_id, stock_in_date)");
    const indexQueries = [
      "CREATE INDEX IF NOT EXISTS idx_sales_unpaid ON sales(customer_phone) WHERE payment_status IN ('unpaid', 'partial')",
      "CREATE INDEX IF NOT EXISTS idx_colors_stock ON colors(stock_quantity)",
      "CREATE UNIQUE INDEX IF NOT EXISTS idx_payment_history_unique ON payment_history(sale_id, created_at)"
    ];
    for (const indexQuery of indexQueries) {
      try {
        sqlite.exec(indexQuery);
      } catch (error) {
        console.log("[Database] Index creation note:", error instanceof Error ? error.message : "Index already exists");
      }
    }
    console.log("[Database] \u2705 All tables and indexes created successfully");
  } catch (error) {
    console.error("[Database] \u274C ERROR creating tables:", error);
    if (error instanceof Error) {
      if (error.message.includes("no such table")) {
        console.error("[Database] Missing table detected, this might be a schema issue");
      } else if (error.message.includes("duplicate column name")) {
        console.error("[Database] Column already exists, continuing...");
        return;
      }
    }
    throw error;
  }
}
function isDatabaseReady() {
  return !!sqlite && !!dbInstance;
}
function backupDatabase(backupPath) {
  if (!sqlite) {
    throw new Error("Database not initialized");
  }
  const actualBackupPath = backupPath || `${dbPath}.backup-${Date.now()}`;
  try {
    sqlite.close();
    fs2.copyFileSync(dbPath, actualBackupPath);
    initializeDatabase();
    console.log(`[Database] Backup created at: ${actualBackupPath}`);
    return actualBackupPath;
  } catch (error) {
    console.error("[Database] Backup failed:", error);
    initializeDatabase();
    throw error;
  }
}
function restoreDatabase(backupPath) {
  if (!fs2.existsSync(backupPath)) {
    throw new Error(`Backup file not found: ${backupPath}`);
  }
  try {
    if (sqlite) {
      sqlite.close();
    }
    fs2.copyFileSync(backupPath, dbPath);
    initializeDatabase();
    console.log(`[Database] Database restored from: ${backupPath}`);
  } catch (error) {
    console.error("[Database] Restore failed:", error);
    initializeDatabase();
    throw error;
  }
}
function resetDatabase() {
  try {
    if (sqlite) {
      sqlite.close();
    }
    if (fs2.existsSync(dbPath)) {
      fs2.unlinkSync(dbPath);
    }
    initializeDatabase();
    console.log("[Database] Database reset successfully");
  } catch (error) {
    console.error("[Database] Reset failed:", error);
    throw error;
  }
}
function getDatabaseStats() {
  if (!sqlite) {
    throw new Error("Database not initialized");
  }
  const tableCounts = {};
  const tables = [
    "products",
    "variants",
    "colors",
    "sales",
    "sale_items",
    "stock_in_history",
    "settings",
    "returns",
    "return_items",
    "payment_history",
    "stock_out_history",
    "customer_accounts",
    "stock_movement_summary"
  ];
  for (const table of tables) {
    try {
      const result = sqlite.prepare(`SELECT COUNT(*) as count FROM ${table}`).get();
      tableCounts[table] = result.count;
    } catch (error) {
      tableCounts[table] = 0;
    }
  }
  const databaseSize = fs2.existsSync(dbPath) ? fs2.statSync(dbPath).size : 0;
  let lastBackup;
  const backupFiles = fs2.readdirSync(path2.dirname(dbPath)).filter((file) => file.startsWith(path2.basename(dbPath)) && file.includes(".backup-")).sort().reverse();
  if (backupFiles.length > 0) {
    lastBackup = path2.join(path2.dirname(dbPath), backupFiles[0]);
  }
  return {
    tableCounts,
    databaseSize,
    lastBackup
  };
}
var dbPath, sqlite, dbInstance, db, sqliteDb, db_default;
var init_db = __esm({
  "server/db.ts"() {
    "use strict";
    init_schema();
    init_migrations();
    dbPath = process.env.DATABASE_PATH || path2.join(process.cwd(), "paintpulse.db");
    initializeDatabase();
    db = dbInstance;
    sqliteDb = sqlite;
    db_default = db;
  }
});

// server/cloudSync.ts
var cloudSync_exports = {};
__export(cloudSync_exports, {
  decryptString: () => decryptString,
  deleteConnection: () => deleteConnection,
  encryptString: () => encryptString,
  enqueueJob: () => enqueueJob,
  getConnection: () => getConnection,
  listConnections: () => listConnections,
  saveConnection: () => saveConnection
});
import crypto2 from "crypto";
function getKey() {
  const key = process.env.CLOUD_SYNC_ENCRYPTION_KEY;
  if (!key) {
    if (!sessionKey) {
      console.warn("[CloudSync] \u26A0\uFE0F  CLOUD_SYNC_ENCRYPTION_KEY not set!");
      console.warn("[CloudSync] Generating temporary session key. Cloud sync features will work for this session only.");
      console.warn("[CloudSync] To enable persistent cloud sync, set CLOUD_SYNC_ENCRYPTION_KEY environment variable.");
      sessionKey = crypto2.randomBytes(32);
    }
    return sessionKey;
  }
  const buf = Buffer.alloc(32);
  Buffer.from(key).copy(buf);
  return buf;
}
function encryptString(plain) {
  const iv = crypto2.randomBytes(12);
  const cipher = crypto2.createCipheriv(ALGO, getKey(), iv);
  const encrypted = Buffer.concat([cipher.update(plain, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return Buffer.concat([iv, tag, encrypted]).toString("base64");
}
function decryptString(payload) {
  const data = Buffer.from(payload, "base64");
  const iv = data.slice(0, 12);
  const tag = data.slice(12, 28);
  const encrypted = data.slice(28);
  const decipher = crypto2.createDecipheriv(ALGO, getKey(), iv);
  decipher.setAuthTag(tag);
  const plain = Buffer.concat([decipher.update(encrypted), decipher.final()]).toString("utf8");
  return plain;
}
async function saveConnection({ id, provider, label, connectionString }) {
  const { sqliteDb: sqliteDb2 } = await Promise.resolve().then(() => (init_db(), db_exports));
  if (!sqliteDb2) throw new Error("sqliteDb not available");
  const encrypted = encryptString(connectionString);
  sqliteDb2.prepare(`INSERT OR REPLACE INTO cloud_sync_connections (id, provider, label, connection_string_encrypted, created_at, updated_at) VALUES (?, ?, ?, ?, datetime('now'), datetime('now'))`).run(id, provider, label || null, encrypted);
}
async function listConnections() {
  const { sqliteDb: sqliteDb2 } = await Promise.resolve().then(() => (init_db(), db_exports));
  if (!sqliteDb2) return [];
  return sqliteDb2.prepare("SELECT id, provider, label, created_at, updated_at FROM cloud_sync_connections ORDER BY created_at DESC").all();
}
async function getConnection(connectionId) {
  const { sqliteDb: sqliteDb2 } = await Promise.resolve().then(() => (init_db(), db_exports));
  if (!sqliteDb2) return null;
  const row = sqliteDb2.prepare("SELECT * FROM cloud_sync_connections WHERE id = ?").get(connectionId);
  if (!row) return null;
  try {
    const decrypted = decryptString(row.connection_string_encrypted);
    return { ...row, connectionString: decrypted };
  } catch (err) {
    console.error("[CloudSync] Error decrypting connection string:", err);
    return null;
  }
}
async function deleteConnection(connectionId) {
  const { sqliteDb: sqliteDb2 } = await Promise.resolve().then(() => (init_db(), db_exports));
  if (!sqliteDb2) return;
  sqliteDb2.prepare("DELETE FROM cloud_sync_connections WHERE id = ?").run(connectionId);
}
async function enqueueJob(params) {
  const { sqliteDb: sqliteDb2 } = await Promise.resolve().then(() => (init_db(), db_exports));
  if (!sqliteDb2) throw new Error("sqliteDb not available");
  sqliteDb2.prepare(`INSERT INTO cloud_sync_jobs (id, job_type, provider, connection_id, status, dry_run, initiated_by, details, attempts, created_at, updated_at) VALUES (?, ?, ?, ?, 'pending', ?, ?, ?, 0, datetime('now'), datetime('now'))`).run(params.id, params.jobType, params.provider, params.connectionId, params.dryRun ? 1 : 0, params.initiatedBy || null, params.details || null);
}
var ALGO, sessionKey;
var init_cloudSync = __esm({
  "server/cloudSync.ts"() {
    "use strict";
    ALGO = "aes-256-gcm";
    sessionKey = null;
  }
});

// server/cloudSyncExport.ts
var cloudSyncExport_exports = {};
__export(cloudSyncExport_exports, {
  exportToPostgres: () => exportToPostgres,
  verifyExport: () => verifyExport
});
import crypto3 from "crypto";
function pgBigIntFromHash(s) {
  const h = crypto3.createHash("sha256").update(s).digest();
  const hex = h.slice(0, 8).toString("hex");
  return BigInt(`0x${hex}`) & BigInt("0x7fffffffffffffff");
}
function generateChecksum(data) {
  if (data.length === 0) return "empty";
  const dataString = JSON.stringify(data.map((row) => {
    const sortedRow = {};
    Object.keys(row).sort().forEach((key) => {
      sortedRow[key] = row[key];
    });
    return sortedRow;
  }));
  return crypto3.createHash("sha256").update(dataString).digest("hex").substring(0, 16);
}
function sqliteTypeToPgType(sqliteType, columnName) {
  const typ = (sqliteType || "").toUpperCase();
  if (columnName === "id") return "TEXT PRIMARY KEY";
  if (columnName.endsWith("_id") && columnName !== "id") return "TEXT";
  if (columnName.endsWith("_at") || columnName.endsWith("_date")) return "TIMESTAMPTZ";
  if (typ.includes("INT")) return "BIGINT";
  if (typ.includes("REAL") || typ.includes("FLOAT") || typ.includes("DOUBLE")) return "DOUBLE PRECISION";
  if (typ.includes("BOOL")) return "BOOLEAN";
  if (typ.includes("BLOB")) return "BYTEA";
  if (typ.includes("DATE") || typ.includes("TIME")) return "TIMESTAMPTZ";
  if (typ.includes("NUMERIC") || typ.includes("DECIMAL")) return "DECIMAL";
  return "TEXT";
}
function validateRow(row, table) {
  const errors = [];
  if (!row.id && row.id !== 0) {
    errors.push(`Missing required 'id' field`);
  }
  switch (table) {
    case "products":
      if (!row.company) errors.push("Missing 'company' field");
      if (!row.product_name) errors.push("Missing 'product_name' field");
      break;
    case "variants":
      if (!row.product_id) errors.push("Missing 'product_id' field");
      if (!row.packing_size) errors.push("Missing 'packing_size' field");
      break;
    case "colors":
      if (!row.variant_id) errors.push("Missing 'variant_id' field");
      if (!row.color_name) errors.push("Missing 'color_name' field");
      if (!row.color_code) errors.push("Missing 'color_code' field");
      break;
    case "sales":
      if (!row.customer_name) errors.push("Missing 'customer_name' field");
      if (!row.customer_phone) errors.push("Missing 'customer_phone' field");
      break;
    case "sale_items":
      if (!row.sale_id) errors.push("Missing 'sale_id' field");
      if (!row.color_id) errors.push("Missing 'color_id' field");
      break;
    case "returns":
      if (!row.customer_name) errors.push("Missing 'customer_name' field");
      if (!row.customer_phone) errors.push("Missing 'customer_phone' field");
      break;
  }
  return { valid: errors.length === 0, errors };
}
function convertValue(value, columnName) {
  if (value === null || value === void 0) return null;
  if (columnName.endsWith("_at") || columnName.endsWith("_date")) {
    if (typeof value === "number") {
      return new Date(value).toISOString();
    }
    if (typeof value === "string" && /^\d+$/.test(value)) {
      return new Date(parseInt(value)).toISOString();
    }
    return value;
  }
  if (columnName.startsWith("is_") || columnName.startsWith("stock_restored") || columnName.startsWith("perm_") || columnName.startsWith("show_")) {
    return value === 1 || value === true || value === "1" || value === "true";
  }
  return value;
}
async function ensurePgTable(client, table, cols) {
  const existsRes = await client.query(
    `SELECT to_regclass($1) as exists`,
    [table]
  );
  if (existsRes.rows[0] && existsRes.rows[0].exists) {
    const existingCols = await client.query(
      `SELECT column_name FROM information_schema.columns WHERE table_name = $1`,
      [table]
    );
    const existingColNames = new Set(existingCols.rows.map((r) => r.column_name));
    for (const col of cols) {
      if (!existingColNames.has(col.name)) {
        const pgType = sqliteTypeToPgType(col.type, col.name);
        const typeWithoutPK = pgType.replace(" PRIMARY KEY", "");
        try {
          await client.query(`ALTER TABLE "${table}" ADD COLUMN IF NOT EXISTS "${col.name}" ${typeWithoutPK}`);
          console.log(`[CloudSyncExport] Added missing column "${col.name}" to table "${table}"`);
        } catch (err) {
          console.warn(`[CloudSyncExport] Could not add column "${col.name}" to table "${table}":`, err);
        }
      }
    }
    return;
  }
  const colsSql = cols.map((c) => {
    const pgType = sqliteTypeToPgType(c.type, c.name);
    return `"${c.name}" ${pgType}`;
  }).join(", ");
  const ddl = `CREATE TABLE IF NOT EXISTS "${table}" (${colsSql})`;
  await client.query(ddl);
  console.log(`[CloudSyncExport] Created table "${table}"`);
}
async function processBatch(client, table, rows, cols, startIndex) {
  let inserted = 0;
  let errors = 0;
  const errorDetails = [];
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    const rowIndex = startIndex + i;
    const validation = validateRow(row, table);
    if (!validation.valid) {
      errors++;
      errorDetails.push(`Row ${rowIndex}: ${validation.errors.join(", ")}`);
      continue;
    }
    const vals = cols.map((c) => convertValue(row[c], c));
    const placeholders = cols.map((_, i2) => `$${i2 + 1}`).join(",");
    const setClause = cols.filter((c) => c !== "id").map((c) => `"${c}" = EXCLUDED."${c}"`).join(",");
    const sql3 = setClause ? `INSERT INTO "${table}" (${cols.map((c) => `"${c}"`).join(",")}) VALUES (${placeholders}) ON CONFLICT (id) DO UPDATE SET ${setClause}` : `INSERT INTO "${table}" (${cols.map((c) => `"${c}"`).join(",")}) VALUES (${placeholders}) ON CONFLICT (id) DO NOTHING`;
    const savepointName = `sp_${table}_${rowIndex}`.replace(/[^a-zA-Z0-9_]/g, "_");
    try {
      await client.query(`SAVEPOINT ${savepointName}`);
      await client.query(sql3, vals);
      await client.query(`RELEASE SAVEPOINT ${savepointName}`);
      inserted++;
    } catch (err) {
      try {
        await client.query(`ROLLBACK TO SAVEPOINT ${savepointName}`);
      } catch (rollbackErr) {
        console.error(`[CloudSyncExport] Error rolling back savepoint for ${table}:`, rollbackErr);
      }
      errors++;
      errorDetails.push(`Row ${rowIndex} (id: ${row.id}): ${err.message || String(err)}`);
    }
  }
  return { inserted, errors, errorDetails };
}
async function exportToPostgres(connectionString, dryRun = true) {
  const startTime = Date.now();
  console.log(`[CloudSyncExport] Starting export (dryRun: ${dryRun})...`);
  const { Client } = await import("pg");
  const client = new Client({
    connectionString,
    statement_timeout: EXPORT_TIMEOUT_MS,
    connectionTimeoutMillis: CONNECTION_TIMEOUT_MS
  });
  try {
    await client.connect();
    console.log("[CloudSyncExport] Connected to PostgreSQL database");
  } catch (connErr) {
    throw new Error(`Failed to connect to PostgreSQL: ${connErr.message || String(connErr)}`);
  }
  const lockKey = pgBigIntFromHash(connectionString);
  const lockRes = await client.query("SELECT pg_try_advisory_lock($1) as locked", [lockKey]);
  if (!lockRes.rows[0].locked) {
    await client.end();
    throw new Error("Unable to acquire advisory lock on remote DB - another sync may be in progress");
  }
  const { sqliteDb: sqliteDb2 } = await Promise.resolve().then(() => (init_db(), db_exports));
  if (!sqliteDb2) {
    await client.query("SELECT pg_advisory_unlock($1)", [lockKey]);
    await client.end();
    throw new Error("Local SQLite database not available");
  }
  let totalRows = 0;
  let totalExported = 0;
  let totalErrors = 0;
  const allChecksums = [];
  try {
    await client.query("BEGIN");
    console.log("[CloudSyncExport] Transaction started");
    const summary = {};
    for (const table of EXPORT_TABLES) {
      const tableStartTime = Date.now();
      console.log(`[CloudSyncExport] Processing table: ${table}`);
      const info = sqliteDb2.prepare(`PRAGMA table_info(${table})`).all();
      if (!info || info.length === 0) {
        console.log(`[CloudSyncExport] Table ${table} not found in SQLite, skipping`);
        summary[table] = { rows: 0 };
        continue;
      }
      const rows = sqliteDb2.prepare(`SELECT * FROM ${table}`).all();
      const checksum = generateChecksum(rows);
      totalRows += rows.length;
      summary[table] = { rows: rows.length, checksum };
      allChecksums.push(`${table}:${checksum}`);
      console.log(`[CloudSyncExport] Table ${table}: ${rows.length} rows, checksum: ${checksum}`);
      if (dryRun) {
        continue;
      }
      await ensurePgTable(client, table, info.map((c) => ({ name: c.name, type: c.type })));
      const cols = Object.keys(rows[0] || {});
      let tableInserted = 0;
      let tableErrors = 0;
      const allErrorDetails = [];
      for (let i = 0; i < rows.length; i += BATCH_SIZE) {
        const batch = rows.slice(i, Math.min(i + BATCH_SIZE, rows.length));
        const batchResult = await processBatch(client, table, batch, cols, i);
        tableInserted += batchResult.inserted;
        tableErrors += batchResult.errors;
        allErrorDetails.push(...batchResult.errorDetails);
        if (rows.length > BATCH_SIZE && (i + BATCH_SIZE) % (BATCH_SIZE * 5) === 0) {
          console.log(`[CloudSyncExport] ${table}: Processed ${Math.min(i + BATCH_SIZE, rows.length)}/${rows.length} rows`);
        }
      }
      summary[table].inserted = tableInserted;
      summary[table].errors = tableErrors;
      if (allErrorDetails.length > 0) {
        summary[table].errorDetails = allErrorDetails.slice(0, MAX_ERROR_DETAILS);
      }
      totalExported += tableInserted;
      totalErrors += tableErrors;
      const tableDuration = Date.now() - tableStartTime;
      console.log(`[CloudSyncExport] Table ${table}: ${tableInserted} exported, ${tableErrors} errors, took ${tableDuration}ms`);
    }
    await client.query("COMMIT");
    console.log("[CloudSyncExport] Transaction committed successfully");
    await client.query("SELECT pg_advisory_unlock($1)", [lockKey]);
    await client.end();
    const duration = Date.now() - startTime;
    const exportChecksum = crypto3.createHash("sha256").update(allChecksums.join("|")).digest("hex").substring(0, 32);
    console.log(`[CloudSyncExport] Export completed: ${totalExported}/${totalRows} rows exported, ${totalErrors} errors, took ${duration}ms`);
    return {
      ok: true,
      dryRun,
      summary,
      totalRows,
      totalExported,
      totalErrors,
      exportChecksum,
      duration,
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    };
  } catch (err) {
    console.error("[CloudSyncExport] Export failed:", err);
    try {
      await client.query("ROLLBACK");
    } catch (rollbackErr) {
      console.error("[CloudSyncExport] Rollback failed:", rollbackErr);
    }
    try {
      await client.query("SELECT pg_advisory_unlock($1)", [lockKey]);
    } catch (unlockErr) {
      console.error("[CloudSyncExport] Unlock failed:", unlockErr);
    }
    try {
      await client.end();
    } catch (endErr) {
      console.error("[CloudSyncExport] Connection close failed:", endErr);
    }
    throw new Error(`Export failed: ${err.message || String(err)}`);
  }
}
async function verifyExport(connectionString) {
  console.log("[CloudSyncExport] Starting export verification...");
  const { Client } = await import("pg");
  const { sqliteDb: sqliteDb2 } = await Promise.resolve().then(() => (init_db(), db_exports));
  if (!sqliteDb2) {
    throw new Error("Local SQLite database not available");
  }
  const client = new Client({ connectionString, statement_timeout: 6e4 });
  await client.connect();
  const details = {};
  const mismatches = [];
  try {
    for (const table of EXPORT_TABLES) {
      const localRows = sqliteDb2.prepare(`SELECT * FROM ${table}`).all();
      const localChecksum = generateChecksum(localRows);
      let remoteChecksum = "not_found";
      try {
        const remoteRows = await client.query(`SELECT * FROM "${table}" ORDER BY id`);
        remoteChecksum = generateChecksum(remoteRows.rows);
      } catch (err) {
        remoteChecksum = "table_not_found";
      }
      const match = localChecksum === remoteChecksum;
      details[table] = { local: localChecksum, remote: remoteChecksum, match };
      if (!match) {
        mismatches.push(table);
      }
    }
    await client.end();
    console.log(`[CloudSyncExport] Verification completed: ${mismatches.length} mismatches`);
    return {
      ok: mismatches.length === 0,
      mismatches,
      details
    };
  } catch (err) {
    await client.end();
    throw new Error(`Verification failed: ${err.message || String(err)}`);
  }
}
var EXPORT_TABLES, BATCH_SIZE, MAX_ERROR_DETAILS, EXPORT_TIMEOUT_MS, CONNECTION_TIMEOUT_MS;
var init_cloudSyncExport = __esm({
  "server/cloudSyncExport.ts"() {
    "use strict";
    EXPORT_TABLES = [
      "products",
      // No dependencies
      "variants",
      // Depends on products
      "colors",
      // Depends on variants
      "sales",
      // No dependencies (customer data is inline)
      "sale_items",
      // Depends on sales and colors
      "stock_in_history",
      // Depends on colors
      "payment_history",
      // Depends on sales
      "returns",
      // Depends on sales (optional)
      "return_items",
      // Depends on returns and colors
      "customer_accounts",
      // No dependencies
      "settings"
      // No dependencies
    ];
    BATCH_SIZE = 100;
    MAX_ERROR_DETAILS = 10;
    EXPORT_TIMEOUT_MS = 12e4;
    CONNECTION_TIMEOUT_MS = 1e4;
  }
});

// server/cloudSyncImport.ts
var cloudSyncImport_exports = {};
__export(cloudSyncImport_exports, {
  importFromPostgres: () => importFromPostgres,
  restoreFromBackup: () => restoreFromBackup,
  verifyImport: () => verifyImport
});
import crypto4 from "crypto";
import fs3 from "fs";
import path3 from "path";
function pgBigIntFromHash2(s) {
  const h = crypto4.createHash("sha256").update(s).digest();
  const hex = h.slice(0, 8).toString("hex");
  return BigInt(`0x${hex}`) & BigInt("0x7fffffffffffffff");
}
function generateChecksum2(data) {
  if (data.length === 0) return "empty";
  const dataString = JSON.stringify(data.map((row) => {
    const sortedRow = {};
    Object.keys(row).sort().forEach((key) => {
      sortedRow[key] = row[key];
    });
    return sortedRow;
  }));
  return crypto4.createHash("sha256").update(dataString).digest("hex").substring(0, 16);
}
async function createBackup() {
  try {
    const { getDatabasePath: getDatabasePath2 } = await Promise.resolve().then(() => (init_db(), db_exports));
    const dbPath2 = getDatabasePath2();
    if (!fs3.existsSync(dbPath2)) {
      console.log("[CloudSyncImport] No existing database to backup");
      return null;
    }
    const timestamp = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-").replace("T", "_").substring(0, 19);
    const backupDir = path3.dirname(dbPath2);
    const backupName = `backup-before-import-${timestamp}.db`;
    const backupPath = path3.join(backupDir, backupName);
    fs3.copyFileSync(dbPath2, backupPath);
    console.log(`[CloudSyncImport] Backup created: ${backupPath}`);
    return backupPath;
  } catch (error) {
    console.error("[CloudSyncImport] Backup creation failed:", error);
    return null;
  }
}
function convertValueToSQLite(value, columnName) {
  if (value === null || value === void 0) return null;
  if (columnName.endsWith("_at") || columnName.endsWith("_date")) {
    if (value instanceof Date) {
      return value.getTime();
    }
    if (typeof value === "string") {
      const date = new Date(value);
      if (!isNaN(date.getTime())) {
        return date.getTime();
      }
    }
    return value;
  }
  if (columnName.startsWith("is_") || columnName.startsWith("stock_restored") || columnName.startsWith("perm_") || columnName.startsWith("show_")) {
    if (value === true || value === "true" || value === "t") return 1;
    if (value === false || value === "false" || value === "f") return 0;
    return value ? 1 : 0;
  }
  return value;
}
function validateImportRow(row, table) {
  const errors = [];
  if (!row.id && row.id !== 0) {
    errors.push("Missing 'id' field");
  }
  return { valid: errors.length === 0, errors };
}
async function verifySchema(client, sqliteDb2) {
  const issues = [];
  for (const table of IMPORT_TABLES) {
    try {
      const remoteExists = await client.query(`SELECT to_regclass($1) as exists`, [table]);
      if (!remoteExists.rows[0]?.exists) {
        issues.push(`Remote table '${table}' does not exist`);
        continue;
      }
    } catch (err) {
      issues.push(`Cannot check remote table '${table}': ${err}`);
      continue;
    }
    try {
      const localInfo = sqliteDb2.prepare(`PRAGMA table_info(${table})`).all();
      if (!localInfo || localInfo.length === 0) {
        issues.push(`Local table '${table}' does not exist - will be created if needed`);
      }
    } catch (err) {
      issues.push(`Cannot check local table '${table}': ${err}`);
    }
  }
  return {
    compatible: issues.filter((i) => !i.includes("will be created")).length === 0,
    issues
  };
}
function processImportBatch(sqliteDb2, table, rows, strategy, startIndex) {
  let inserted = 0;
  let updated = 0;
  let skipped = 0;
  let errors = 0;
  const errorDetails = [];
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i];
    const rowIndex = startIndex + i;
    const id = r.id;
    const validation = validateImportRow(r, table);
    if (!validation.valid) {
      errors++;
      errorDetails.push(`Row ${rowIndex}: ${validation.errors.join(", ")}`);
      continue;
    }
    if (!id) {
      skipped++;
      continue;
    }
    try {
      const localRow = sqliteDb2.prepare(`SELECT * FROM ${table} WHERE id = ?`).get(id);
      if (!localRow) {
        const cols = Object.keys(r);
        const vals = cols.map((c) => convertValueToSQLite(r[c], c));
        const placeholders = cols.map(() => "?").join(",");
        const sql3 = `INSERT INTO ${table} (${cols.map((c) => `"${c}"`).join(",")}) VALUES (${placeholders})`;
        sqliteDb2.prepare(sql3).run(...vals);
        inserted++;
        continue;
      }
      if (strategy === "skip") {
        skipped++;
        continue;
      }
      if (strategy === "overwrite") {
        const cols = Object.keys(r);
        const setClause = cols.map((c) => `"${c}" = ?`).join(",");
        const vals = cols.map((c) => convertValueToSQLite(r[c], c));
        sqliteDb2.prepare(`UPDATE ${table} SET ${setClause} WHERE id = ?`).run(...vals, id);
        updated++;
        continue;
      }
      if (strategy === "merge") {
        const cols = Object.keys(r);
        const updates = [];
        const vals = [];
        for (const c of cols) {
          const remoteVal = convertValueToSQLite(r[c], c);
          const localVal = localRow[c];
          if ((localVal === null || localVal === void 0 || localVal === "") && remoteVal !== null && remoteVal !== void 0 && remoteVal !== "") {
            updates.push(`"${c}" = ?`);
            vals.push(remoteVal);
          }
        }
        if (updates.length === 0) {
          skipped++;
          continue;
        }
        sqliteDb2.prepare(`UPDATE ${table} SET ${updates.join(",")} WHERE id = ?`).run(...vals, id);
        updated++;
      }
      if (strategy === "newest") {
        const remoteTime = r.updated_at || r.created_at;
        const localTime = localRow.updated_at || localRow.created_at;
        if (remoteTime && localTime) {
          const remoteDate = new Date(remoteTime).getTime();
          const localDate = typeof localTime === "number" ? localTime : new Date(localTime).getTime();
          if (remoteDate > localDate) {
            const cols = Object.keys(r);
            const setClause = cols.map((c) => `"${c}" = ?`).join(",");
            const vals = cols.map((c) => convertValueToSQLite(r[c], c));
            sqliteDb2.prepare(`UPDATE ${table} SET ${setClause} WHERE id = ?`).run(...vals, id);
            updated++;
          } else {
            skipped++;
          }
        } else {
          skipped++;
        }
      }
    } catch (err) {
      errors++;
      errorDetails.push(`Row ${rowIndex} (id: ${id}): ${err.message || String(err)}`);
    }
  }
  return { inserted, updated, skipped, errors, errorDetails };
}
async function importFromPostgres(connectionString, strategy = "merge", dryRun = true, createBackupFirst = true) {
  const startTime = Date.now();
  console.log(`[CloudSyncImport] Starting import (dryRun: ${dryRun}, strategy: ${strategy})...`);
  let backupPath;
  if (!dryRun && createBackupFirst) {
    const backup = await createBackup();
    if (backup) {
      backupPath = backup;
    }
  }
  const { Client } = await import("pg");
  const client = new Client({
    connectionString,
    statement_timeout: IMPORT_TIMEOUT_MS,
    connectionTimeoutMillis: CONNECTION_TIMEOUT_MS2
  });
  try {
    await client.connect();
    console.log("[CloudSyncImport] Connected to PostgreSQL database");
  } catch (connErr) {
    throw new Error(`Failed to connect to PostgreSQL: ${connErr.message || String(connErr)}`);
  }
  const lockKey = pgBigIntFromHash2(connectionString);
  const lockRes = await client.query("SELECT pg_try_advisory_lock($1) as locked", [lockKey]);
  if (!lockRes.rows[0].locked) {
    await client.end();
    throw new Error("Unable to acquire advisory lock on remote DB - another sync may be in progress");
  }
  const { sqliteDb: sqliteDb2 } = await Promise.resolve().then(() => (init_db(), db_exports));
  if (!sqliteDb2) {
    await client.query("SELECT pg_advisory_unlock($1)", [lockKey]);
    await client.end();
    throw new Error("Local SQLite database not available");
  }
  let totalRows = 0;
  let totalImported = 0;
  let totalSkipped = 0;
  let totalErrors = 0;
  const allChecksums = [];
  try {
    const schemaCheck = await verifySchema(client, sqliteDb2);
    if (!schemaCheck.compatible) {
      console.warn("[CloudSyncImport] Schema compatibility issues:", schemaCheck.issues);
    }
    if (!dryRun) {
      sqliteDb2.prepare("BEGIN TRANSACTION").run();
      console.log("[CloudSyncImport] Local transaction started");
    }
    const summary = {};
    for (const table of IMPORT_TABLES) {
      const tableStartTime = Date.now();
      console.log(`[CloudSyncImport] Processing table: ${table}`);
      try {
        const chk = await client.query(`SELECT 1 FROM "${table}" LIMIT 1`);
      } catch (err) {
        console.log(`[CloudSyncImport] Table ${table} not found in remote, skipping`);
        summary[table] = { remoteRows: 0, inserted: 0, updated: 0, skipped: 0 };
        continue;
      }
      const remoteRowsRes = await client.query(`SELECT * FROM "${table}" ORDER BY id`);
      const rows = remoteRowsRes.rows || [];
      const checksum = generateChecksum2(rows);
      totalRows += rows.length;
      summary[table] = { remoteRows: rows.length, inserted: 0, updated: 0, skipped: 0 };
      allChecksums.push(`${table}:${checksum}`);
      console.log(`[CloudSyncImport] Table ${table}: ${rows.length} rows, checksum: ${checksum}`);
      if (dryRun) {
        continue;
      }
      const localInfo = sqliteDb2.prepare(`PRAGMA table_info(${table})`).all();
      if (!localInfo || localInfo.length === 0) {
        console.warn(`[CloudSyncImport] Local table ${table} does not exist, skipping`);
        continue;
      }
      let tableInserted = 0;
      let tableUpdated = 0;
      let tableSkipped = 0;
      let tableErrors = 0;
      const allErrorDetails = [];
      for (let i = 0; i < rows.length; i += BATCH_SIZE2) {
        const batch = rows.slice(i, Math.min(i + BATCH_SIZE2, rows.length));
        const batchResult = processImportBatch(sqliteDb2, table, batch, strategy, i);
        tableInserted += batchResult.inserted;
        tableUpdated += batchResult.updated;
        tableSkipped += batchResult.skipped;
        tableErrors += batchResult.errors;
        allErrorDetails.push(...batchResult.errorDetails);
        if (rows.length > BATCH_SIZE2 && (i + BATCH_SIZE2) % (BATCH_SIZE2 * 5) === 0) {
          console.log(`[CloudSyncImport] ${table}: Processed ${Math.min(i + BATCH_SIZE2, rows.length)}/${rows.length} rows`);
        }
      }
      summary[table].inserted = tableInserted;
      summary[table].updated = tableUpdated;
      summary[table].skipped = tableSkipped;
      if (tableErrors > 0) {
        summary[table].errors = tableErrors;
        summary[table].errorDetails = allErrorDetails.slice(0, MAX_ERROR_DETAILS2);
      }
      totalImported += tableInserted + tableUpdated;
      totalSkipped += tableSkipped;
      totalErrors += tableErrors;
      const tableDuration = Date.now() - tableStartTime;
      console.log(`[CloudSyncImport] Table ${table}: +${tableInserted} inserted, ~${tableUpdated} updated, =${tableSkipped} skipped, ${tableErrors} errors, took ${tableDuration}ms`);
    }
    if (!dryRun) {
      sqliteDb2.prepare("COMMIT").run();
      console.log("[CloudSyncImport] Local transaction committed");
    }
    await client.query("SELECT pg_advisory_unlock($1)", [lockKey]);
    await client.end();
    const duration = Date.now() - startTime;
    const importChecksum = crypto4.createHash("sha256").update(allChecksums.join("|")).digest("hex").substring(0, 32);
    console.log(`[CloudSyncImport] Import completed: ${totalImported} imported, ${totalSkipped} skipped, ${totalErrors} errors, took ${duration}ms`);
    return {
      ok: true,
      dryRun,
      strategy,
      summary,
      totalRows,
      totalImported,
      totalSkipped,
      totalErrors,
      importChecksum,
      backupPath,
      duration,
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    };
  } catch (err) {
    console.error("[CloudSyncImport] Import failed:", err);
    if (!dryRun) {
      try {
        sqliteDb2.prepare("ROLLBACK").run();
        console.log("[CloudSyncImport] Local transaction rolled back");
      } catch (rollbackErr) {
        console.error("[CloudSyncImport] Rollback failed:", rollbackErr);
      }
    }
    try {
      await client.query("SELECT pg_advisory_unlock($1)", [lockKey]);
    } catch (unlockErr) {
      console.error("[CloudSyncImport] Unlock failed:", unlockErr);
    }
    try {
      await client.end();
    } catch (endErr) {
      console.error("[CloudSyncImport] Connection close failed:", endErr);
    }
    throw new Error(`Import failed: ${err.message || String(err)}`);
  }
}
async function verifyImport(connectionString) {
  console.log("[CloudSyncImport] Starting import verification...");
  const { Client } = await import("pg");
  const { sqliteDb: sqliteDb2 } = await Promise.resolve().then(() => (init_db(), db_exports));
  if (!sqliteDb2) {
    throw new Error("Local SQLite database not available");
  }
  const client = new Client({ connectionString, statement_timeout: 6e4 });
  await client.connect();
  const details = {};
  const mismatches = [];
  try {
    for (const table of IMPORT_TABLES) {
      let remoteCount = 0;
      try {
        const remoteRes = await client.query(`SELECT COUNT(*) as count FROM "${table}"`);
        remoteCount = parseInt(remoteRes.rows[0]?.count || "0");
      } catch (err) {
        remoteCount = -1;
      }
      let localCount = 0;
      try {
        const localRes = sqliteDb2.prepare(`SELECT COUNT(*) as count FROM ${table}`).get();
        localCount = localRes?.count || 0;
      } catch (err) {
        localCount = -1;
      }
      const match = remoteCount === localCount;
      details[table] = { remote: remoteCount, local: localCount, match };
      if (!match) {
        mismatches.push(table);
      }
    }
    await client.end();
    console.log(`[CloudSyncImport] Verification completed: ${mismatches.length} mismatches`);
    return {
      ok: mismatches.length === 0,
      mismatches,
      details
    };
  } catch (err) {
    await client.end();
    throw new Error(`Verification failed: ${err.message || String(err)}`);
  }
}
async function restoreFromBackup(backupPath) {
  console.log(`[CloudSyncImport] Restoring from backup: ${backupPath}`);
  const pathModule = await import("path");
  const resolvedBackupPath = pathModule.resolve(backupPath);
  const filename = pathModule.basename(resolvedBackupPath);
  if (!filename.startsWith("backup-") || !filename.endsWith(".db")) {
    throw new Error("Invalid backup file: must be a backup-*.db file");
  }
  if (!fs3.existsSync(resolvedBackupPath)) {
    throw new Error(`Backup file not found: ${backupPath}`);
  }
  try {
    const { getDatabasePath: getDatabasePath2, restoreDatabase: restoreDatabase2 } = await Promise.resolve().then(() => (init_db(), db_exports));
    const dbPath2 = getDatabasePath2();
    restoreDatabase2(resolvedBackupPath);
    console.log("[CloudSyncImport] Database restored from backup using db.restoreDatabase()");
    return {
      ok: true,
      message: `Database successfully restored from ${filename}`
    };
  } catch (err) {
    throw new Error(`Restore failed: ${err.message || String(err)}`);
  }
}
var IMPORT_TABLES, BATCH_SIZE2, MAX_ERROR_DETAILS2, IMPORT_TIMEOUT_MS, CONNECTION_TIMEOUT_MS2;
var init_cloudSyncImport = __esm({
  "server/cloudSyncImport.ts"() {
    "use strict";
    IMPORT_TABLES = [
      "products",
      // No dependencies
      "variants",
      // Depends on products
      "colors",
      // Depends on variants
      "sales",
      // No dependencies
      "sale_items",
      // Depends on sales and colors
      "stock_in_history",
      // Depends on colors
      "payment_history",
      // Depends on sales
      "returns",
      // Depends on sales (optional)
      "return_items",
      // Depends on returns and colors
      "customer_accounts",
      // No dependencies
      "settings"
      // No dependencies
    ];
    BATCH_SIZE2 = 100;
    MAX_ERROR_DETAILS2 = 10;
    IMPORT_TIMEOUT_MS = 12e4;
    CONNECTION_TIMEOUT_MS2 = 1e4;
  }
});

// server/cloudSyncWorker.ts
var cloudSyncWorker_exports = {};
__export(cloudSyncWorker_exports, {
  cancelJob: () => cancelJob,
  cleanupOldJobs: () => cleanupOldJobs,
  getJobStatus: () => getJobStatus,
  processAllPendingJobs: () => processAllPendingJobs,
  processNextJob: () => processNextJob,
  retryJob: () => retryJob
});
async function processNextJob() {
  const { sqliteDb: sqliteDb2 } = await Promise.resolve().then(() => (init_db(), db_exports));
  if (!sqliteDb2) throw new Error("sqliteDb not available");
  const job = sqliteDb2.prepare("SELECT * FROM cloud_sync_jobs WHERE status = 'pending' ORDER BY created_at ASC LIMIT 1").get();
  if (!job) return null;
  const startTime = Date.now();
  sqliteDb2.prepare("UPDATE cloud_sync_jobs SET status = 'running', attempts = attempts + 1, updated_at = datetime('now') WHERE id = ?").run(job.id);
  try {
    console.log(`[CloudSyncWorker] Processing job ${job.id} type=${job.job_type} dry_run=${job.dry_run}`);
    try {
      if (job.job_type === "export") {
        const { getConnection: getConnection2 } = await Promise.resolve().then(() => (init_cloudSync(), cloudSync_exports));
        const conn = await getConnection2(job.connection_id);
        if (!conn) throw new Error("Connection not found");
        const { exportToPostgres: exportToPostgres2 } = await Promise.resolve().then(() => (init_cloudSyncExport(), cloudSyncExport_exports));
        const result = await exportToPostgres2(conn.connectionString, job.dry_run === 1);
        const duration2 = Date.now() - startTime;
        const resultSummary = {
          ...result.summary,
          totalRows: result.totalRows,
          totalExported: result.totalExported,
          totalErrors: result.totalErrors,
          exportChecksum: result.exportChecksum,
          duration: result.duration,
          timestamp: result.timestamp
        };
        sqliteDb2.prepare("UPDATE cloud_sync_jobs SET status = 'success', details = ?, updated_at = datetime('now') WHERE id = ?").run(JSON.stringify(resultSummary), job.id);
        console.log(`[CloudSyncWorker] Job ${job.id} completed (export) in ${duration2}ms`);
        return {
          id: job.id,
          status: "success",
          result: resultSummary,
          duration: duration2
        };
      }
      if (job.job_type === "import") {
        const { getConnection: getConnection2 } = await Promise.resolve().then(() => (init_cloudSync(), cloudSync_exports));
        const conn = await getConnection2(job.connection_id);
        if (!conn) throw new Error("Connection not found");
        const { importFromPostgres: importFromPostgres2 } = await Promise.resolve().then(() => (init_cloudSyncImport(), cloudSyncImport_exports));
        let strategy = "merge";
        let createBackup2 = true;
        try {
          const details = job.details ? JSON.parse(job.details) : null;
          if (details && details.strategy) strategy = details.strategy;
          if (details && details.createBackup !== void 0) createBackup2 = details.createBackup;
        } catch (err) {
        }
        const result = await importFromPostgres2(conn.connectionString, strategy, job.dry_run === 1, createBackup2);
        const duration2 = Date.now() - startTime;
        const resultSummary = {
          ...result.summary,
          totalRows: result.totalRows,
          totalImported: result.totalImported,
          totalSkipped: result.totalSkipped,
          totalErrors: result.totalErrors,
          importChecksum: result.importChecksum,
          backupPath: result.backupPath,
          duration: result.duration,
          timestamp: result.timestamp
        };
        sqliteDb2.prepare("UPDATE cloud_sync_jobs SET status = 'success', details = ?, updated_at = datetime('now') WHERE id = ?").run(JSON.stringify(resultSummary), job.id);
        console.log(`[CloudSyncWorker] Job ${job.id} completed (import) in ${duration2}ms`);
        return {
          id: job.id,
          status: "success",
          result: resultSummary,
          duration: duration2
        };
      }
      if (job.job_type === "verify_export") {
        const { getConnection: getConnection2 } = await Promise.resolve().then(() => (init_cloudSync(), cloudSync_exports));
        const conn = await getConnection2(job.connection_id);
        if (!conn) throw new Error("Connection not found");
        const { verifyExport: verifyExport2 } = await Promise.resolve().then(() => (init_cloudSyncExport(), cloudSyncExport_exports));
        const result = await verifyExport2(conn.connectionString);
        const duration2 = Date.now() - startTime;
        sqliteDb2.prepare("UPDATE cloud_sync_jobs SET status = 'success', details = ?, updated_at = datetime('now') WHERE id = ?").run(JSON.stringify(result), job.id);
        console.log(`[CloudSyncWorker] Job ${job.id} completed (verify_export) in ${duration2}ms`);
        return {
          id: job.id,
          status: "success",
          result,
          duration: duration2
        };
      }
      if (job.job_type === "verify_import") {
        const { getConnection: getConnection2 } = await Promise.resolve().then(() => (init_cloudSync(), cloudSync_exports));
        const conn = await getConnection2(job.connection_id);
        if (!conn) throw new Error("Connection not found");
        const { verifyImport: verifyImport2 } = await Promise.resolve().then(() => (init_cloudSyncImport(), cloudSyncImport_exports));
        const result = await verifyImport2(conn.connectionString);
        const duration2 = Date.now() - startTime;
        sqliteDb2.prepare("UPDATE cloud_sync_jobs SET status = 'success', details = ?, updated_at = datetime('now') WHERE id = ?").run(JSON.stringify(result), job.id);
        console.log(`[CloudSyncWorker] Job ${job.id} completed (verify_import) in ${duration2}ms`);
        return {
          id: job.id,
          status: "success",
          result,
          duration: duration2
        };
      }
      const duration = Date.now() - startTime;
      sqliteDb2.prepare("UPDATE cloud_sync_jobs SET status = 'failed', last_error = ?, updated_at = datetime('now') WHERE id = ?").run("Unknown job type: " + job.job_type, job.id);
      return { id: job.id, status: "failed", error: "Unknown job type: " + job.job_type, duration };
    } catch (err) {
      const duration = Date.now() - startTime;
      console.error(`[CloudSyncWorker] Job ${job.id} execution error:`, err);
      sqliteDb2.prepare("UPDATE cloud_sync_jobs SET status = 'failed', last_error = ?, updated_at = datetime('now') WHERE id = ?").run(err?.message || String(err), job.id);
      return { id: job.id, status: "failed", error: err?.message, duration };
    }
  } catch (err) {
    const duration = Date.now() - startTime;
    console.error(`[CloudSyncWorker] Job ${job.id} failed:`, err);
    sqliteDb2.prepare("UPDATE cloud_sync_jobs SET status = 'failed', last_error = ?, updated_at = datetime('now') WHERE id = ?").run(err?.message || String(err), job.id);
    return { id: job.id, status: "failed", error: err?.message, duration };
  }
}
async function processAllPendingJobs() {
  const results = [];
  let processed = 0;
  while (true) {
    const result = await processNextJob();
    if (!result) break;
    results.push(result);
    processed++;
    await new Promise((resolve) => setTimeout(resolve, JOB_PROCESSING_DELAY_MS));
  }
  return { processed, results };
}
async function getJobStatus(jobId) {
  const { sqliteDb: sqliteDb2 } = await Promise.resolve().then(() => (init_db(), db_exports));
  if (!sqliteDb2) return null;
  const job = sqliteDb2.prepare("SELECT * FROM cloud_sync_jobs WHERE id = ?").get(jobId);
  if (!job) return null;
  let parsedDetails = null;
  if (job.details) {
    try {
      parsedDetails = JSON.parse(job.details);
    } catch (e) {
      parsedDetails = job.details;
    }
  }
  return {
    ...job,
    parsedDetails
  };
}
async function cancelJob(jobId) {
  const { sqliteDb: sqliteDb2 } = await Promise.resolve().then(() => (init_db(), db_exports));
  if (!sqliteDb2) return false;
  const job = sqliteDb2.prepare("SELECT status FROM cloud_sync_jobs WHERE id = ?").get(jobId);
  if (!job) return false;
  if (job.status !== "pending") {
    throw new Error(`Cannot cancel job with status: ${job.status}`);
  }
  sqliteDb2.prepare("UPDATE cloud_sync_jobs SET status = 'cancelled', updated_at = datetime('now') WHERE id = ?").run(jobId);
  return true;
}
async function retryJob(jobId) {
  const { sqliteDb: sqliteDb2 } = await Promise.resolve().then(() => (init_db(), db_exports));
  if (!sqliteDb2) return false;
  const job = sqliteDb2.prepare("SELECT status FROM cloud_sync_jobs WHERE id = ?").get(jobId);
  if (!job) return false;
  if (job.status !== "failed") {
    throw new Error(`Cannot retry job with status: ${job.status}`);
  }
  sqliteDb2.prepare("UPDATE cloud_sync_jobs SET status = 'pending', last_error = NULL, updated_at = datetime('now') WHERE id = ?").run(jobId);
  return true;
}
async function cleanupOldJobs(daysOld = 30) {
  const { sqliteDb: sqliteDb2 } = await Promise.resolve().then(() => (init_db(), db_exports));
  if (!sqliteDb2) return 0;
  const result = sqliteDb2.prepare(`
    DELETE FROM cloud_sync_jobs 
    WHERE status IN ('success', 'failed', 'cancelled') 
    AND datetime(updated_at) < datetime('now', '-' || ? || ' days')
  `).run(daysOld);
  return result.changes;
}
var JOB_PROCESSING_DELAY_MS;
var init_cloudSyncWorker = __esm({
  "server/cloudSyncWorker.ts"() {
    "use strict";
    JOB_PROCESSING_DELAY_MS = 100;
  }
});

// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path5 from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
var vite_config_default;
var init_vite_config = __esm({
  async "vite.config.ts"() {
    "use strict";
    vite_config_default = defineConfig({
      plugins: [
        react(),
        runtimeErrorOverlay(),
        ...process.env.NODE_ENV !== "production" && process.env.REPL_ID !== void 0 ? [
          await import("@replit/vite-plugin-cartographer").then(
            (m) => m.cartographer()
          ),
          await import("@replit/vite-plugin-dev-banner").then(
            (m) => m.devBanner()
          )
        ] : []
      ],
      resolve: {
        alias: {
          "@": path5.resolve(import.meta.dirname, "client", "src"),
          "@shared": path5.resolve(import.meta.dirname, "shared"),
          "@assets": path5.resolve(import.meta.dirname, "attached_assets")
        }
      },
      root: path5.resolve(import.meta.dirname, "client"),
      build: {
        outDir: path5.resolve(import.meta.dirname, "dist/public"),
        emptyOutDir: true
      },
      server: {
        fs: {
          strict: true,
          deny: ["**/.*"]
        }
      }
    });
  }
});

// server/vite.ts
var vite_exports = {};
__export(vite_exports, {
  log: () => log2,
  serveStatic: () => serveStatic2,
  setupVite: () => setupVite
});
import express2 from "express";
import fs5 from "fs";
import path6 from "path";
import { createServer as createViteServer, createLogger } from "vite";
import { nanoid } from "nanoid";
function log2(message, source = "express") {
  const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}
async function setupVite(app2, server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true
  };
  const vite = await createViteServer({
    ...vite_config_default,
    configFile: false,
    customLogger: {
      ...viteLogger,
      error: (msg, options) => {
        viteLogger.error(msg, options);
        process.exit(1);
      }
    },
    server: serverOptions,
    appType: "custom"
  });
  app2.use(vite.middlewares);
  app2.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      const clientTemplate = path6.resolve(
        import.meta.dirname,
        "..",
        "client",
        "index.html"
      );
      let template = await fs5.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      next(e);
    }
  });
}
function serveStatic2(app2) {
  const distPath = path6.resolve(import.meta.dirname, "public");
  if (!fs5.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }
  app2.use(express2.static(distPath));
  app2.use("*", (_req, res) => {
    res.sendFile(path6.resolve(distPath, "index.html"));
  });
}
var viteLogger;
var init_vite = __esm({
  async "server/vite.ts"() {
    "use strict";
    await init_vite_config();
    viteLogger = createLogger();
  }
});

// server/index.ts
import express3 from "express";
import compression from "compression";

// server/routes.ts
import { createServer } from "http";

// server/storage.ts
init_schema();
init_db();
import { eq, desc, sql as sql2, and, gt } from "drizzle-orm";
var DEFAULT_LIMIT = 100;
var MAX_LIMIT = 500;
var SYNC_CONFIG = {
  batchSize: 50,
  // Process 50 records at a time for faster sync
  retryAttempts: 3,
  // Retry failed sync operations
  retryDelay: 1e3,
  // 1 second delay between retries
  deltaThreshold: 5e3,
  // 5 seconds - only sync records changed since last sync
  autoSyncDelay: 15e3,
  // 15 seconds delay before auto-sync (reduced from 30s)
  conflictStrategy: "server-wins"
};
var DatabaseStorage = class {
  // ENHANCED: Sync queue with better structure for offline changes
  syncQueue = [];
  // ENHANCED: Sync status tracking
  syncStatus = {
    isOnline: true,
    lastSyncTime: null,
    pendingChanges: 0,
    syncInProgress: false,
    lastError: null,
    syncStats: { uploaded: 0, downloaded: 0, conflicts: 0 }
  };
  // Auto-sync timer reference
  autoSyncTimer = null;
  // Pending changes detection
  pendingChanges = {
    products: false,
    sales: false,
    colors: false,
    payments: false,
    variants: false,
    returns: false,
    customer_accounts: false
  };
  // Helper method to format dates to DD-MM-YYYY
  formatDateToDDMMYYYY(date) {
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  }
  // Helper method to validate DD-MM-YYYY format
  isValidDDMMYYYY(dateString) {
    const pattern = /^\d{2}-\d{2}-\d{4}$/;
    if (!pattern.test(dateString)) return false;
    const [day, month, year] = dateString.split("-").map(Number);
    const date = new Date(year, month - 1, day);
    return date.getDate() === day && date.getMonth() === month - 1 && date.getFullYear() === year;
  }
  // NEW: Helper to execute raw SQL for pending sales table
  async executeRawSQL(query, params = []) {
    try {
      const { sqliteDb: sqliteDb2 } = await Promise.resolve().then(() => (init_db(), db_exports));
      if (!sqliteDb2) {
        throw new Error("SQLite database not available");
      }
      const stmt = sqliteDb2.prepare(query);
      return params.length > 0 ? stmt.all(...params) : stmt.all();
    } catch (error) {
      console.error("[Storage] Raw SQL error:", error);
      throw error;
    }
  }
  // NEW: Initialize pending sales table
  async ensurePendingSalesTable() {
    try {
      const createTableSQL = `
        CREATE TABLE IF NOT EXISTS pending_sales (
          id TEXT PRIMARY KEY,
          offline_id TEXT UNIQUE NOT NULL,
          sale_data TEXT NOT NULL,
          items TEXT NOT NULL,
          timestamp DATETIME NOT NULL,
          status TEXT DEFAULT 'pending' CHECK(status IN ('pending', 'synced', 'failed')),
          attempts INTEGER DEFAULT 0,
          last_error TEXT,
          synced_at DATETIME,
          synced_sale_id TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `;
      await this.executeRawSQL(createTableSQL);
      console.log("[Storage] Pending sales table verified");
    } catch (error) {
      console.error("[Storage] Error ensuring pending sales table:", error);
    }
  }
  // NEW: Get all pending sales
  async getPendingSales() {
    try {
      await this.ensurePendingSalesTable();
      const rows = await this.executeRawSQL(
        "SELECT * FROM pending_sales ORDER BY timestamp DESC"
      );
      return rows.map((row) => ({
        ...row,
        timestamp: new Date(row.timestamp),
        syncedAt: row.synced_at ? new Date(row.synced_at) : void 0,
        createdAt: new Date(row.created_at)
      }));
    } catch (error) {
      console.error("[Storage] Error getting pending sales:", error);
      return [];
    }
  }
  // NEW: Create pending sale
  async createPendingSale(data) {
    try {
      await this.ensurePendingSalesTable();
      const pendingSale = {
        id: crypto.randomUUID(),
        offlineId: data.offlineId,
        saleData: data.saleData,
        items: data.items,
        timestamp: data.timestamp,
        status: data.status,
        attempts: data.attempts || 0,
        lastError: data.lastError,
        syncedAt: data.syncedAt,
        syncedSaleId: data.syncedSaleId,
        createdAt: /* @__PURE__ */ new Date()
      };
      const insertSQL = `
        INSERT INTO pending_sales 
        (id, offline_id, sale_data, items, timestamp, status, attempts, last_error, synced_at, synced_sale_id, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;
      await this.executeRawSQL(insertSQL, [
        pendingSale.id,
        pendingSale.offlineId,
        pendingSale.saleData,
        pendingSale.items,
        pendingSale.timestamp.toISOString(),
        pendingSale.status,
        pendingSale.attempts,
        pendingSale.lastError || null,
        pendingSale.syncedAt ? pendingSale.syncedAt.toISOString() : null,
        pendingSale.syncedSaleId || null,
        pendingSale.createdAt.toISOString()
      ]);
      console.log(`[Storage] Pending sale created: ${pendingSale.offlineId}`);
      return pendingSale;
    } catch (error) {
      console.error("[Storage] Error creating pending sale:", error);
      throw error;
    }
  }
  // NEW: Get pending sale by offline ID
  async getPendingSale(offlineId) {
    try {
      await this.ensurePendingSalesTable();
      const rows = await this.executeRawSQL(
        "SELECT * FROM pending_sales WHERE offline_id = ?",
        [offlineId]
      );
      if (rows.length === 0) return void 0;
      const row = rows[0];
      return {
        ...row,
        timestamp: new Date(row.timestamp),
        syncedAt: row.synced_at ? new Date(row.synced_at) : void 0,
        createdAt: new Date(row.created_at)
      };
    } catch (error) {
      console.error("[Storage] Error getting pending sale:", error);
      return void 0;
    }
  }
  // NEW: Update pending sale
  async updatePendingSale(id, data) {
    try {
      await this.ensurePendingSalesTable();
      const updates = [];
      const params = [];
      if (data.status !== void 0) {
        updates.push("status = ?");
        params.push(data.status);
      }
      if (data.attempts !== void 0) {
        updates.push("attempts = ?");
        params.push(data.attempts);
      }
      if (data.lastError !== void 0) {
        updates.push("last_error = ?");
        params.push(data.lastError);
      }
      if (data.syncedAt !== void 0) {
        updates.push("synced_at = ?");
        params.push(data.syncedAt.toISOString());
      }
      if (data.syncedSaleId !== void 0) {
        updates.push("synced_sale_id = ?");
        params.push(data.syncedSaleId);
      }
      if (updates.length === 0) {
        return null;
      }
      params.push(id);
      const updateSQL = `UPDATE pending_sales SET ${updates.join(", ")} WHERE id = ?`;
      await this.executeRawSQL(updateSQL, params);
      const rows = await this.executeRawSQL("SELECT * FROM pending_sales WHERE id = ?", [id]);
      if (rows.length === 0) return null;
      const row = rows[0];
      return {
        ...row,
        timestamp: new Date(row.timestamp),
        syncedAt: row.synced_at ? new Date(row.synced_at) : void 0,
        createdAt: new Date(row.created_at)
      };
    } catch (error) {
      console.error("[Storage] Error updating pending sale:", error);
      return null;
    }
  }
  // NEW: Delete pending sale
  async deletePendingSale(id) {
    try {
      await this.ensurePendingSalesTable();
      await this.executeRawSQL("DELETE FROM pending_sales WHERE id = ?", [id]);
      console.log(`[Storage] Pending sale deleted: ${id}`);
    } catch (error) {
      console.error("[Storage] Error deleting pending sale:", error);
      throw error;
    }
  }
  // NEW: Process pending sales (sync when online)
  async processPendingSales() {
    try {
      const pendingSales = await this.getPendingSales();
      const pending = pendingSales.filter((s) => s.status === "pending");
      if (pending.length === 0) {
        return { processed: 0, failed: 0, errors: [] };
      }
      console.log(`[Storage] Processing ${pending.length} pending sales...`);
      let processed = 0;
      let failed = 0;
      const errors = [];
      for (const pendingSale of pending) {
        try {
          const saleData = JSON.parse(pendingSale.saleData);
          const items = JSON.parse(pendingSale.items);
          const sale = await this.createSale(saleData, items);
          await this.updatePendingSale(pendingSale.id, {
            status: "synced",
            syncedAt: /* @__PURE__ */ new Date(),
            syncedSaleId: sale.id,
            attempts: pendingSale.attempts + 1
          });
          processed++;
          console.log(`[Storage] Pending sale processed: ${pendingSale.offlineId} -> ${sale.id}`);
        } catch (error) {
          failed++;
          const errorMsg = `Failed to process pending sale ${pendingSale.offlineId}: ${error instanceof Error ? error.message : String(error)}`;
          errors.push(errorMsg);
          await this.updatePendingSale(pendingSale.id, {
            status: "failed",
            attempts: pendingSale.attempts + 1,
            lastError: errorMsg
          });
          console.error(`[Storage] ${errorMsg}`);
        }
      }
      console.log(`[Storage] Pending sales processed: ${processed} successful, ${failed} failed`);
      return { processed, failed, errors };
    } catch (error) {
      console.error("[Storage] Error processing pending sales:", error);
      return { processed: 0, failed: 0, errors: [error instanceof Error ? error.message : String(error)] };
    }
  }
  // NEW: Clear all data (for import/export)
  async clearAllData() {
    try {
      console.log("[Storage] Clearing all data...");
      await db.delete(returnItems);
      await db.delete(returns);
      await db.delete(paymentHistory);
      await db.delete(saleItems);
      await db.delete(sales);
      await db.delete(stockInHistory);
      await db.delete(colors);
      await db.delete(variants);
      await db.delete(products);
      await db.delete(customerAccounts);
      await this.executeRawSQL("DELETE FROM pending_sales");
      console.log("[Storage] All data cleared");
    } catch (error) {
      console.error("[Storage] Error clearing data:", error);
      throw error;
    }
  }
  // ENHANCED: Get current sync status
  getSyncStatus() {
    return {
      ...this.syncStatus,
      pendingChanges: this.syncQueue.filter((c) => !c.synced).length
    };
  }
  // ENHANCED: Set online/offline status
  setOnlineStatus(isOnline) {
    const wasOffline = !this.syncStatus.isOnline;
    this.syncStatus.isOnline = isOnline;
    if (wasOffline && isOnline) {
      console.log("[Sync] Back online - triggering sync...");
      this.triggerAutoSync();
    }
  }
  // ENHANCED: Smart Auto Sync with debouncing and delta sync
  async triggerAutoSync() {
    if (this.syncStatus.syncInProgress) {
      return { success: false, message: "Sync already in progress" };
    }
    try {
      const settings2 = await this.getSettings();
      if (!settings2.cloudDatabaseUrl || !settings2.cloudSyncEnabled) {
        return { success: false, message: "Cloud sync not configured" };
      }
      if (!this.syncStatus.isOnline) {
        return { success: false, message: "Offline - changes queued for later sync" };
      }
      this.syncStatus.syncInProgress = true;
      this.syncStatus.lastError = null;
      console.log("[Smart-Sync] Starting optimized sync...");
      const startTime = Date.now();
      const stats = { uploaded: 0, downloaded: 0, conflicts: 0 };
      const queueResult = await this.processOfflineQueue();
      stats.uploaded += queueResult.processed;
      const pendingSalesResult = await this.processPendingSales();
      stats.uploaded += pendingSalesResult.processed;
      const lastSync = settings2.lastSyncTime || /* @__PURE__ */ new Date(0);
      const importResult = await this.smartImportFromCloud(lastSync);
      stats.downloaded += importResult.imported;
      stats.conflicts += importResult.conflicts;
      const exportResult = await this.smartExportToCloud(lastSync);
      stats.uploaded += exportResult.exported;
      this.syncStatus.lastSyncTime = /* @__PURE__ */ new Date();
      this.syncStatus.syncStats = stats;
      await this.updateSettings({ lastSyncTime: /* @__PURE__ */ new Date() });
      this.pendingChanges = {
        products: false,
        sales: false,
        colors: false,
        payments: false,
        variants: false,
        returns: false,
        customer_accounts: false
      };
      const syncTime = Date.now() - startTime;
      console.log(`[Smart-Sync] Completed in ${syncTime}ms - Uploaded: ${stats.uploaded}, Downloaded: ${stats.downloaded}, Conflicts: ${stats.conflicts}`);
      this.syncStatus.syncInProgress = false;
      return { success: true, message: `Sync completed in ${syncTime}ms`, stats };
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : String(error);
      this.syncStatus.lastError = errorMsg;
      this.syncStatus.syncInProgress = false;
      console.error("[Smart-Sync] Failed:", errorMsg);
      return { success: false, message: `Sync failed: ${errorMsg}` };
    }
  }
  // ENHANCED: Detect changes with smart debouncing
  detectChanges(entity) {
    this.pendingChanges[entity] = true;
    if (this.autoSyncTimer) {
      clearTimeout(this.autoSyncTimer);
    }
    this.autoSyncTimer = setTimeout(async () => {
      const hasChanges = Object.values(this.pendingChanges).some((changed) => changed);
      if (hasChanges) {
        const settings2 = await this.getSettings();
        if (settings2.cloudSyncEnabled && this.syncStatus.isOnline) {
          await this.triggerAutoSync();
        }
      }
    }, SYNC_CONFIG.autoSyncDelay);
  }
  // ENHANCED: Queue changes for offline sync with better structure
  async queueChange(action, entity, entityId, data) {
    const change = {
      id: crypto.randomUUID(),
      action,
      entity,
      entityId,
      data,
      timestamp: /* @__PURE__ */ new Date(),
      synced: false,
      retryCount: 0
    };
    const existingIndex = this.syncQueue.findIndex(
      (c) => c.entity === entity && c.entityId === entityId && !c.synced
    );
    if (existingIndex > -1) {
      this.syncQueue[existingIndex] = change;
      console.log(`[Sync] Updated queued change: ${action} ${entity}/${entityId}`);
    } else {
      this.syncQueue.push(change);
      console.log(`[Sync] Queued change: ${action} ${entity}/${entityId}`);
    }
    this.syncStatus.pendingChanges = this.syncQueue.filter((c) => !c.synced).length;
  }
  // ENHANCED: Get sync queue with status
  async getSyncQueue() {
    return this.syncQueue.filter((c) => !c.synced);
  }
  // ENHANCED: Process offline queue with batching and retry
  async processOfflineQueue() {
    const pendingChanges = this.syncQueue.filter((c) => !c.synced);
    if (pendingChanges.length === 0) {
      return { processed: 0, failed: 0 };
    }
    const settings2 = await this.getSettings();
    if (!settings2.cloudSyncEnabled || !settings2.cloudDatabaseUrl) {
      return { processed: 0, failed: 0 };
    }
    console.log(`[Sync] Processing ${pendingChanges.length} offline changes in batches of ${SYNC_CONFIG.batchSize}...`);
    let processed = 0;
    let failed = 0;
    for (let i = 0; i < pendingChanges.length; i += SYNC_CONFIG.batchSize) {
      const batch = pendingChanges.slice(i, i + SYNC_CONFIG.batchSize);
      const results = await Promise.allSettled(
        batch.map((change) => this.applyChangeToCloudWithRetry(change, settings2.cloudDatabaseUrl))
      );
      results.forEach((result, index) => {
        const change = batch[index];
        if (result.status === "fulfilled") {
          change.synced = true;
          processed++;
        } else {
          change.retryCount++;
          if (change.retryCount >= SYNC_CONFIG.retryAttempts) {
            console.error(`[Sync] Permanently failed after ${SYNC_CONFIG.retryAttempts} attempts:`, change.id);
            failed++;
          }
        }
      });
    }
    this.syncQueue = this.syncQueue.filter((c) => !c.synced || c.retryCount < SYNC_CONFIG.retryAttempts);
    console.log(`[Sync] Queue processing completed: ${processed} processed, ${failed} failed`);
    return { processed, failed };
  }
  // ENHANCED: Apply change to cloud with retry logic
  async applyChangeToCloudWithRetry(change, cloudUrl) {
    const { neon } = await import("@neondatabase/serverless");
    const sql3 = neon(cloudUrl);
    for (let attempt = 0; attempt < SYNC_CONFIG.retryAttempts; attempt++) {
      try {
        await this.applyChangeToCloud(change, sql3);
        return;
      } catch (error) {
        if (attempt < SYNC_CONFIG.retryAttempts - 1) {
          console.log(`[Sync] Retry ${attempt + 1} for change ${change.id}...`);
          await new Promise((resolve) => setTimeout(resolve, SYNC_CONFIG.retryDelay * (attempt + 1)));
        } else {
          throw error;
        }
      }
    }
  }
  // ENHANCED: Apply single change to cloud database
  async applyChangeToCloud(change, sql3) {
    const { action, entity, entityId, data } = change;
    switch (entity) {
      case "products":
        if (action === "DELETE") {
          await sql3`DELETE FROM products WHERE id = ${entityId}`;
        } else {
          await sql3`
            INSERT INTO products (id, company, product_name, created_at)
            VALUES (${data.id}, ${data.company}, ${data.productName}, ${data.createdAt})
            ON CONFLICT (id) DO UPDATE SET
              company = EXCLUDED.company,
              product_name = EXCLUDED.product_name
          `;
        }
        break;
      case "variants":
        if (action === "DELETE") {
          await sql3`DELETE FROM variants WHERE id = ${entityId}`;
        } else {
          await sql3`
            INSERT INTO variants (id, product_id, packing_size, rate, created_at)
            VALUES (${data.id}, ${data.productId}, ${data.packingSize}, ${data.rate}, ${data.createdAt})
            ON CONFLICT (id) DO UPDATE SET
              product_id = EXCLUDED.product_id,
              packing_size = EXCLUDED.packing_size,
              rate = EXCLUDED.rate
          `;
        }
        break;
      case "colors":
        if (action === "DELETE") {
          await sql3`DELETE FROM colors WHERE id = ${entityId}`;
        } else {
          await sql3`
            INSERT INTO colors (id, variant_id, color_name, color_code, stock_quantity, rate_override, created_at)
            VALUES (${data.id}, ${data.variantId}, ${data.colorName}, ${data.colorCode}, ${data.stockQuantity}, ${data.rateOverride}, ${data.createdAt})
            ON CONFLICT (id) DO UPDATE SET
              variant_id = EXCLUDED.variant_id,
              color_name = EXCLUDED.color_name,
              color_code = EXCLUDED.color_code,
              stock_quantity = EXCLUDED.stock_quantity,
              rate_override = EXCLUDED.rate_override
          `;
        }
        break;
      case "sales":
        if (action === "DELETE") {
          await sql3`DELETE FROM sales WHERE id = ${entityId}`;
        } else {
          await sql3`
            INSERT INTO sales (id, customer_name, customer_phone, total_amount, amount_paid, payment_status, due_date, is_manual_balance, notes, created_at)
            VALUES (${data.id}, ${data.customerName}, ${data.customerPhone}, ${data.totalAmount}, ${data.amountPaid}, ${data.paymentStatus}, ${data.dueDate}, ${data.isManualBalance}, ${data.notes}, ${data.createdAt})
            ON CONFLICT (id) DO UPDATE SET
              customer_name = EXCLUDED.customer_name,
              customer_phone = EXCLUDED.customer_phone,
              total_amount = EXCLUDED.total_amount,
              amount_paid = EXCLUDED.amount_paid,
              payment_status = EXCLUDED.payment_status,
              due_date = EXCLUDED.due_date,
              notes = EXCLUDED.notes
          `;
        }
        break;
      default:
        console.log(`[Sync] Unhandled entity type: ${entity}`);
    }
  }
  // ENHANCED: Smart delta import from cloud (only changes since last sync)
  async smartImportFromCloud(lastSync) {
    const settings2 = await this.getSettings();
    if (!settings2.cloudDatabaseUrl) return { imported: 0, conflicts: 0 };
    try {
      const { neon } = await import("@neondatabase/serverless");
      const sql3 = neon(settings2.cloudDatabaseUrl);
      let imported = 0;
      let conflicts = 0;
      const cloudProducts = await sql3`SELECT * FROM products WHERE created_at > ${lastSync} ORDER BY created_at`;
      for (const p of cloudProducts) {
        try {
          await this.upsertProduct({
            id: p.id,
            company: p.company,
            productName: p.product_name,
            createdAt: new Date(p.created_at)
          });
          imported++;
        } catch (err) {
          console.error(`[Import] Conflict on product ${p.id}:`, err);
          conflicts++;
        }
      }
      const cloudVariants = await sql3`SELECT * FROM variants WHERE created_at > ${lastSync} ORDER BY created_at`;
      for (const v of cloudVariants) {
        try {
          await this.upsertVariant({
            id: v.id,
            productId: v.product_id,
            packingSize: v.packing_size,
            rate: v.rate,
            createdAt: new Date(v.created_at)
          });
          imported++;
        } catch (err) {
          console.error(`[Import] Conflict on variant ${v.id}:`, err);
          conflicts++;
        }
      }
      const cloudColors = await sql3`SELECT * FROM colors WHERE created_at > ${lastSync} ORDER BY created_at`;
      for (const c of cloudColors) {
        try {
          await this.upsertColor({
            id: c.id,
            variantId: c.variant_id,
            colorName: c.color_name,
            colorCode: c.color_code,
            stockQuantity: c.stock_quantity,
            rateOverride: c.rate_override,
            createdAt: new Date(c.created_at)
          });
          imported++;
        } catch (err) {
          console.error(`[Import] Conflict on color ${c.id}:`, err);
          conflicts++;
        }
      }
      const cloudSales = await sql3`SELECT * FROM sales WHERE created_at > ${lastSync} ORDER BY created_at`;
      for (const s of cloudSales) {
        try {
          await this.upsertSale({
            id: s.id,
            customerName: s.customer_name,
            customerPhone: s.customer_phone,
            totalAmount: s.total_amount,
            amountPaid: s.amount_paid,
            paymentStatus: s.payment_status,
            dueDate: s.due_date ? new Date(s.due_date) : null,
            isManualBalance: s.is_manual_balance,
            notes: s.notes,
            createdAt: new Date(s.created_at)
          });
          imported++;
        } catch (err) {
          console.error(`[Import] Conflict on sale ${s.id}:`, err);
          conflicts++;
        }
      }
      console.log(`[Import] Delta import completed: ${imported} records, ${conflicts} conflicts`);
      return { imported, conflicts };
    } catch (error) {
      console.error("[Import] Delta import failed:", error);
      return { imported: 0, conflicts: 0 };
    }
  }
  // ENHANCED: Smart delta export to cloud (only local changes since last sync)
  async smartExportToCloud(lastSync) {
    const settings2 = await this.getSettings();
    if (!settings2.cloudDatabaseUrl) return { exported: 0 };
    try {
      const { neon } = await import("@neondatabase/serverless");
      const cloudSql = neon(settings2.cloudDatabaseUrl);
      let exported = 0;
      const localProducts = await db.select().from(products).where(gt(products.createdAt, lastSync));
      for (const p of localProducts) {
        try {
          await cloudSql`
            INSERT INTO products (id, company, product_name, created_at)
            VALUES (${p.id}, ${p.company}, ${p.productName}, ${p.createdAt})
            ON CONFLICT (id) DO UPDATE SET
              company = EXCLUDED.company,
              product_name = EXCLUDED.product_name
          `;
          exported++;
        } catch (err) {
          console.error(`[Export] Error exporting product ${p.id}:`, err);
        }
      }
      const localVariants = await db.select().from(variants).where(gt(variants.createdAt, lastSync));
      for (const v of localVariants) {
        try {
          await cloudSql`
            INSERT INTO variants (id, product_id, packing_size, rate, created_at)
            VALUES (${v.id}, ${v.productId}, ${v.packingSize}, ${v.rate}, ${v.createdAt})
            ON CONFLICT (id) DO UPDATE SET
              product_id = EXCLUDED.product_id,
              packing_size = EXCLUDED.packing_size,
              rate = EXCLUDED.rate
          `;
          exported++;
        } catch (err) {
          console.error(`[Export] Error exporting variant ${v.id}:`, err);
        }
      }
      const localColors = await db.select().from(colors).where(gt(colors.createdAt, lastSync));
      for (const c of localColors) {
        try {
          await cloudSql`
            INSERT INTO colors (id, variant_id, color_name, color_code, stock_quantity, rate_override, created_at)
            VALUES (${c.id}, ${c.variantId}, ${c.colorName}, ${c.colorCode}, ${c.stockQuantity}, ${c.rateOverride}, ${c.createdAt})
            ON CONFLICT (id) DO UPDATE SET
              variant_id = EXCLUDED.variant_id,
              color_name = EXCLUDED.color_name,
              color_code = EXCLUDED.color_code,
              stock_quantity = EXCLUDED.stock_quantity,
              rate_override = EXCLUDED.rate_override
          `;
          exported++;
        } catch (err) {
          console.error(`[Export] Error exporting color ${c.id}:`, err);
        }
      }
      const localSales = await db.select().from(sales).where(gt(sales.createdAt, lastSync));
      for (const s of localSales) {
        try {
          await cloudSql`
            INSERT INTO sales (id, customer_name, customer_phone, total_amount, amount_paid, payment_status, due_date, is_manual_balance, notes, created_at)
            VALUES (${s.id}, ${s.customerName}, ${s.customerPhone}, ${s.totalAmount}, ${s.amountPaid}, ${s.paymentStatus}, ${s.dueDate}, ${s.isManualBalance}, ${s.notes}, ${s.createdAt})
            ON CONFLICT (id) DO UPDATE SET
              customer_name = EXCLUDED.customer_name,
              customer_phone = EXCLUDED.customer_phone,
              total_amount = EXCLUDED.total_amount,
              amount_paid = EXCLUDED.amount_paid,
              payment_status = EXCLUDED.payment_status,
              due_date = EXCLUDED.due_date,
              notes = EXCLUDED.notes
          `;
          exported++;
        } catch (err) {
          console.error(`[Export] Error exporting sale ${s.id}:`, err);
        }
      }
      console.log(`[Export] Delta export completed: ${exported} records`);
      return { exported };
    } catch (error) {
      console.error("[Export] Delta export failed:", error);
      return { exported: 0 };
    }
  }
  // Legacy methods kept for backward compatibility
  async exportToCloud() {
    const lastSync = /* @__PURE__ */ new Date(0);
    await this.smartExportToCloud(lastSync);
  }
  async importFromCloud() {
    const lastSync = /* @__PURE__ */ new Date(0);
    await this.smartImportFromCloud(lastSync);
  }
  // ENHANCED: Process sync queue (legacy wrapper)
  async processSyncQueue() {
    return this.processOfflineQueue();
  }
  // Settings
  async getSettings() {
    try {
      const [setting] = await db.select().from(settings).where(eq(settings.id, "default"));
      if (!setting) {
        const defaultSettings = {
          id: "default",
          storeName: "PaintPulse",
          dateFormat: "DD-MM-YYYY",
          cardBorderStyle: "shadow",
          cardShadowSize: "sm",
          cardButtonColor: "gray-900",
          cardPriceColor: "blue-600",
          showStockBadgeBorder: false,
          displayTheme: "glass",
          displayShadowIntensity: "medium",
          displayBlurIntensity: "medium",
          auditPinHash: null,
          auditPinSalt: null,
          permStockDelete: true,
          permStockEdit: true,
          permStockHistoryDelete: true,
          permSalesDelete: true,
          permSalesEdit: true,
          permPaymentEdit: true,
          permPaymentDelete: true,
          permDatabaseAccess: true,
          cloudDatabaseUrl: null,
          cloudSyncEnabled: false,
          lastSyncTime: null,
          masterPinHash: null,
          masterPinSalt: null,
          updatedAt: /* @__PURE__ */ new Date()
        };
        try {
          await db.insert(settings).values(defaultSettings);
          console.log("[Storage] Default settings created");
        } catch (insertError) {
          console.error("[Storage] Error inserting default settings:", insertError);
        }
        return defaultSettings;
      }
      return setting;
    } catch (error) {
      console.error("[Storage] Error getting settings:", error);
      const defaultSettings = {
        id: "default",
        storeName: "PaintPulse",
        dateFormat: "DD-MM-YYYY",
        cardBorderStyle: "shadow",
        cardShadowSize: "sm",
        cardButtonColor: "gray-900",
        cardPriceColor: "blue-600",
        showStockBadgeBorder: false,
        displayTheme: "glass",
        displayShadowIntensity: "medium",
        displayBlurIntensity: "medium",
        auditPinHash: null,
        auditPinSalt: null,
        permStockDelete: true,
        permStockEdit: true,
        permStockHistoryDelete: true,
        permSalesDelete: true,
        permSalesEdit: true,
        permPaymentEdit: true,
        permPaymentDelete: true,
        permDatabaseAccess: true,
        cloudDatabaseUrl: null,
        cloudSyncEnabled: false,
        lastSyncTime: null,
        masterPinHash: null,
        masterPinSalt: null,
        updatedAt: /* @__PURE__ */ new Date()
      };
      return defaultSettings;
    }
  }
  async updateSettings(data) {
    try {
      const existing = await db.select().from(settings).where(eq(settings.id, "default"));
      if (existing.length === 0) {
        const defaultSettings = {
          id: "default",
          storeName: data.storeName || "PaintPulse",
          dateFormat: data.dateFormat || "DD-MM-YYYY",
          cardBorderStyle: data.cardBorderStyle || "shadow",
          cardShadowSize: data.cardShadowSize || "sm",
          cardButtonColor: data.cardButtonColor || "gray-900",
          cardPriceColor: data.cardPriceColor || "blue-600",
          showStockBadgeBorder: data.showStockBadgeBorder ?? false,
          displayTheme: data.displayTheme || "glass",
          displayShadowIntensity: data.displayShadowIntensity || "medium",
          displayBlurIntensity: data.displayBlurIntensity || "medium",
          auditPinHash: data.auditPinHash || null,
          auditPinSalt: data.auditPinSalt || null,
          permStockDelete: data.permStockDelete ?? true,
          permStockEdit: data.permStockEdit ?? true,
          permSalesDelete: data.permSalesDelete ?? true,
          permSalesEdit: data.permSalesEdit ?? true,
          permPaymentEdit: data.permPaymentEdit ?? true,
          permPaymentDelete: data.permPaymentDelete ?? true,
          permDatabaseAccess: data.permDatabaseAccess ?? true,
          cloudDatabaseUrl: data.cloudDatabaseUrl || null,
          cloudSyncEnabled: data.cloudSyncEnabled ?? false,
          lastSyncTime: data.lastSyncTime ?? null,
          masterPinHash: data.masterPinHash || null,
          masterPinSalt: data.masterPinSalt || null,
          updatedAt: /* @__PURE__ */ new Date()
        };
        await db.insert(settings).values(defaultSettings);
        return defaultSettings;
      }
      const updateData = {
        updatedAt: /* @__PURE__ */ new Date()
      };
      if (data.storeName !== void 0) updateData.storeName = data.storeName;
      if (data.dateFormat !== void 0) updateData.dateFormat = data.dateFormat;
      if (data.cardBorderStyle !== void 0) updateData.cardBorderStyle = data.cardBorderStyle;
      if (data.cardShadowSize !== void 0) updateData.cardShadowSize = data.cardShadowSize;
      if (data.cardButtonColor !== void 0) updateData.cardButtonColor = data.cardButtonColor;
      if (data.cardPriceColor !== void 0) updateData.cardPriceColor = data.cardPriceColor;
      if (data.showStockBadgeBorder !== void 0) updateData.showStockBadgeBorder = data.showStockBadgeBorder;
      if (data.displayTheme !== void 0) updateData.displayTheme = data.displayTheme;
      if (data.displayShadowIntensity !== void 0) updateData.displayShadowIntensity = data.displayShadowIntensity;
      if (data.displayBlurIntensity !== void 0) updateData.displayBlurIntensity = data.displayBlurIntensity;
      if (data.auditPinHash !== void 0) updateData.auditPinHash = data.auditPinHash;
      if (data.auditPinSalt !== void 0) updateData.auditPinSalt = data.auditPinSalt;
      if (data.permStockDelete !== void 0) updateData.permStockDelete = data.permStockDelete;
      if (data.permStockEdit !== void 0) updateData.permStockEdit = data.permStockEdit;
      if (data.permStockHistoryDelete !== void 0) updateData.permStockHistoryDelete = data.permStockHistoryDelete;
      if (data.permSalesDelete !== void 0) updateData.permSalesDelete = data.permSalesDelete;
      if (data.permSalesEdit !== void 0) updateData.permSalesEdit = data.permSalesEdit;
      if (data.permPaymentEdit !== void 0) updateData.permPaymentEdit = data.permPaymentEdit;
      if (data.permPaymentDelete !== void 0) updateData.permPaymentDelete = data.permPaymentDelete;
      if (data.permDatabaseAccess !== void 0) updateData.permDatabaseAccess = data.permDatabaseAccess;
      if (data.cloudDatabaseUrl !== void 0) updateData.cloudDatabaseUrl = data.cloudDatabaseUrl;
      if (data.cloudSyncEnabled !== void 0) updateData.cloudSyncEnabled = data.cloudSyncEnabled;
      if (data.lastSyncTime !== void 0) updateData.lastSyncTime = data.lastSyncTime;
      if (data.masterPinHash !== void 0) updateData.masterPinHash = data.masterPinHash;
      if (data.masterPinSalt !== void 0) updateData.masterPinSalt = data.masterPinSalt;
      if (data.licenseExpiryDate !== void 0) updateData.licenseExpiryDate = data.licenseExpiryDate;
      if (data.licenseStatus !== void 0) updateData.licenseStatus = data.licenseStatus;
      await db.update(settings).set(updateData).where(eq(settings.id, "default"));
      const updated = await this.getSettings();
      console.log("[Storage] Settings updated");
      return updated;
    } catch (error) {
      console.error("[Storage] Error updating settings:", error);
      throw new Error("Failed to update settings");
    }
  }
  // Products - UPDATED WITH AUTO-SYNC
  async getProducts() {
    return await db.select().from(products).orderBy(desc(products.createdAt));
  }
  async getProduct(id) {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product || void 0;
  }
  async createProduct(insertProduct) {
    const product = {
      id: crypto.randomUUID(),
      ...insertProduct,
      createdAt: /* @__PURE__ */ new Date()
    };
    await db.insert(products).values(product);
    this.detectChanges("products");
    return product;
  }
  async updateProduct(id, data) {
    await db.update(products).set({ company: data.company, productName: data.productName }).where(eq(products.id, id));
    const updated = await this.getProduct(id);
    if (!updated) throw new Error("Product not found after update");
    this.detectChanges("products");
    return updated;
  }
  async deleteProduct(id) {
    await db.delete(products).where(eq(products.id, id));
    this.detectChanges("products");
  }
  // Variants - UPDATED WITH AUTO-SYNC
  async getVariants() {
    const result = await db.query.variants.findMany({
      with: {
        product: true
      },
      orderBy: desc(variants.createdAt)
    });
    return result;
  }
  async getVariant(id) {
    const [variant] = await db.select().from(variants).where(eq(variants.id, id));
    return variant || void 0;
  }
  async createVariant(insertVariant) {
    const variant = {
      id: crypto.randomUUID(),
      ...insertVariant,
      rate: typeof insertVariant.rate === "number" ? insertVariant.rate.toString() : insertVariant.rate,
      createdAt: /* @__PURE__ */ new Date()
    };
    await db.insert(variants).values(variant);
    this.detectChanges("variants");
    return variant;
  }
  async updateVariant(id, data) {
    await db.update(variants).set({
      productId: data.productId,
      packingSize: data.packingSize,
      rate: data.rate.toString()
    }).where(eq(variants.id, id));
    const [variant] = await db.select().from(variants).where(eq(variants.id, id));
    if (!variant) throw new Error("Variant not found after update");
    this.detectChanges("variants");
    return variant;
  }
  async updateVariantRate(id, rate) {
    await db.update(variants).set({ rate: rate.toString() }).where(eq(variants.id, id));
    const [variant] = await db.select().from(variants).where(eq(variants.id, id));
    if (!variant) throw new Error("Variant not found after update");
    this.detectChanges("variants");
    return variant;
  }
  async deleteVariant(id) {
    await db.delete(variants).where(eq(variants.id, id));
    this.detectChanges("variants");
  }
  // Colors - UPDATED WITH AUTO-SYNC
  async getColors() {
    const result = await db.query.colors.findMany({
      with: {
        variant: {
          with: {
            product: true
          }
        }
      },
      orderBy: desc(colors.createdAt)
    });
    return result;
  }
  async getColor(id) {
    const [color] = await db.select().from(colors).where(eq(colors.id, id));
    return color || void 0;
  }
  async createColor(insertColor) {
    const color = {
      id: crypto.randomUUID(),
      ...insertColor,
      rateOverride: typeof insertColor.rateOverride === "number" ? insertColor.rateOverride.toString() : insertColor.rateOverride || null,
      createdAt: /* @__PURE__ */ new Date()
    };
    await db.insert(colors).values(color);
    this.detectChanges("colors");
    return color;
  }
  async updateColor(id, data) {
    await db.update(colors).set({
      colorName: data.colorName,
      colorCode: data.colorCode,
      stockQuantity: data.stockQuantity
    }).where(eq(colors.id, id));
    const [color] = await db.select().from(colors).where(eq(colors.id, id));
    if (!color) throw new Error("Color not found after update");
    this.detectChanges("colors");
    return color;
  }
  async updateColorStock(id, stockQuantity) {
    await db.update(colors).set({ stockQuantity }).where(eq(colors.id, id));
    const [color] = await db.select().from(colors).where(eq(colors.id, id));
    if (!color) throw new Error("Color not found after update");
    this.detectChanges("colors");
    return color;
  }
  async updateColorRateOverride(id, rateOverride) {
    await db.update(colors).set({ rateOverride: rateOverride !== null ? rateOverride.toString() : null }).where(eq(colors.id, id));
    const [color] = await db.select().from(colors).where(eq(colors.id, id));
    if (!color) throw new Error("Color not found after update");
    this.detectChanges("colors");
    return color;
  }
  async stockIn(id, quantity, notes, stockInDate) {
    try {
      console.log(`[Storage] Starting stock in for color ${id}, quantity: ${quantity}, date: ${stockInDate}`);
      const [currentColor] = await db.select().from(colors).where(eq(colors.id, id));
      if (!currentColor) {
        console.error(`[Storage] Color not found: ${id}`);
        throw new Error("Color not found");
      }
      const previousStock = currentColor.stockQuantity;
      const newStock = previousStock + quantity;
      console.log(`[Storage] Stock update: Previous: ${previousStock}, Adding: ${quantity}, New: ${newStock}`);
      await db.update(colors).set({
        stockQuantity: newStock
      }).where(eq(colors.id, id));
      try {
        const actualStockInDate = stockInDate && this.isValidDDMMYYYY(stockInDate) ? stockInDate : this.formatDateToDDMMYYYY(/* @__PURE__ */ new Date());
        const historyRecord = {
          id: crypto.randomUUID(),
          colorId: id,
          quantity,
          previousStock,
          newStock,
          notes: notes || "Stock added via stock management",
          stockInDate: actualStockInDate,
          createdAt: /* @__PURE__ */ new Date()
        };
        console.log("[Storage] Recording stock history:", historyRecord);
        await db.insert(stockInHistory).values(historyRecord);
      } catch (historyError) {
        console.error("[Storage] Error recording history (non-fatal):", historyError);
      }
      const [updatedColor] = await db.select().from(colors).where(eq(colors.id, id));
      if (!updatedColor) {
        console.error(`[Storage] Color not found after update: ${id}`);
        throw new Error("Color not found after stock update");
      }
      console.log(`[Storage] Stock in successful: ${updatedColor.colorName} - New stock: ${updatedColor.stockQuantity}`);
      this.detectChanges("colors");
      return updatedColor;
    } catch (error) {
      console.error("[Storage] Error in stockIn:", error);
      throw new Error(`Failed to add stock: ${error instanceof Error ? error.message : "Unknown error"}`);
    }
  }
  async deleteColor(id) {
    await db.delete(colors).where(eq(colors.id, id));
    this.detectChanges("colors");
  }
  // Stock In History
  async getStockInHistory() {
    try {
      console.log("[Storage] Fetching stock in history");
      const result = await db.query.stockInHistory.findMany({
        with: {
          color: {
            with: {
              variant: {
                with: {
                  product: true
                }
              }
            }
          }
        },
        orderBy: desc(stockInHistory.createdAt)
      });
      console.log(`[Storage] Found ${result.length} history records`);
      return result;
    } catch (error) {
      console.error("[Storage] Error fetching stock in history:", error);
      if (error instanceof Error && error.message.includes("no such table")) {
        console.log("[Storage] stock_in_history table doesn't exist yet");
        return [];
      }
      throw error;
    }
  }
  // OPTIMIZED: Paginated stock history query for large datasets
  async getStockInHistoryPaginated(params = {}) {
    const page = Math.max(1, params.page || 1);
    const limit = Math.min(MAX_LIMIT, Math.max(1, params.limit || DEFAULT_LIMIT));
    const offset = (page - 1) * limit;
    try {
      const countResult = await db.select({ count: sql2`count(*)` }).from(stockInHistory);
      const total = Number(countResult[0]?.count || 0);
      const result = await db.query.stockInHistory.findMany({
        with: {
          color: {
            with: {
              variant: {
                with: {
                  product: true
                }
              }
            }
          }
        },
        orderBy: desc(stockInHistory.createdAt),
        limit,
        offset
      });
      return {
        data: result,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
          hasMore: page * limit < total
        }
      };
    } catch (error) {
      console.error("[Storage] Error fetching paginated stock history:", error);
      return {
        data: [],
        pagination: { page, limit, total: 0, totalPages: 0, hasMore: false }
      };
    }
  }
  async getFilteredStockInHistory(filters) {
    try {
      console.log("[Storage] Fetching filtered stock in history:", filters);
      const query = db.query.stockInHistory.findMany({
        with: {
          color: {
            with: {
              variant: {
                with: {
                  product: true
                }
              }
            }
          }
        },
        orderBy: desc(stockInHistory.createdAt)
      });
      const result = await query;
      let filtered = result;
      if (filters.startDate && filters.endDate) {
        const start = filters.startDate.getTime();
        const end = filters.endDate.getTime();
        filtered = filtered.filter((record) => {
          const recordDate = new Date(record.createdAt).getTime();
          return recordDate >= start && recordDate <= end;
        });
      } else if (filters.startDate) {
        const start = filters.startDate.getTime();
        filtered = filtered.filter((record) => new Date(record.createdAt).getTime() >= start);
      } else if (filters.endDate) {
        const end = filters.endDate.getTime();
        filtered = filtered.filter((record) => new Date(record.createdAt).getTime() <= end);
      }
      if (filters.company && filters.company !== "all") {
        filtered = filtered.filter((record) => record.color.variant.product.company === filters.company);
      }
      if (filters.product && filters.product !== "all") {
        filtered = filtered.filter((record) => record.color.variant.product.productName === filters.product);
      }
      if (filters.colorCode) {
        filtered = filtered.filter(
          (record) => record.color.colorCode.toLowerCase().includes(filters.colorCode.toLowerCase())
        );
      }
      if (filters.colorName) {
        filtered = filtered.filter(
          (record) => record.color.colorName.toLowerCase().includes(filters.colorName.toLowerCase())
        );
      }
      console.log(`[Storage] Found ${filtered.length} filtered history records`);
      return filtered;
    } catch (error) {
      console.error("[Storage] Error fetching filtered stock in history:", error);
      return [];
    }
  }
  async recordStockIn(colorId, quantity, previousStock, newStock, notes, stockInDate) {
    try {
      const actualStockInDate = stockInDate && this.isValidDDMMYYYY(stockInDate) ? stockInDate : this.formatDateToDDMMYYYY(/* @__PURE__ */ new Date());
      const historyRecord = {
        id: crypto.randomUUID(),
        colorId,
        quantity,
        previousStock,
        newStock,
        notes: notes || null,
        stockInDate: actualStockInDate,
        createdAt: /* @__PURE__ */ new Date()
      };
      console.log("Recording stock in history:", historyRecord);
      await db.insert(stockInHistory).values(historyRecord);
      const result = await db.query.stockInHistory.findFirst({
        where: eq(stockInHistory.id, historyRecord.id),
        with: {
          color: {
            with: {
              variant: {
                with: {
                  product: true
                }
              }
            }
          }
        }
      });
      if (!result) throw new Error("Failed to create stock in history record");
      return result;
    } catch (error) {
      console.error("Error recording stock in history:", error);
      throw error;
    }
  }
  async deleteStockInHistory(id) {
    try {
      await db.delete(stockInHistory).where(eq(stockInHistory.id, id));
      console.log(`[Storage] Deleted stock history record: ${id}`);
    } catch (error) {
      console.error("[Storage] Error deleting stock history:", error);
      throw new Error("Failed to delete stock history record");
    }
  }
  async updateStockInHistory(id, data) {
    try {
      const [currentRecord] = await db.query.stockInHistory.findFirst({
        where: eq(stockInHistory.id, id)
      });
      if (!currentRecord) {
        throw new Error("Stock history record not found");
      }
      const updateData = {};
      if (data.quantity !== void 0) {
        const newQuantity = data.quantity;
        const newStock = currentRecord.previousStock + newQuantity;
        updateData.quantity = newQuantity;
        updateData.newStock = newStock;
        await db.update(colors).set({
          stockQuantity: newStock
        }).where(eq(colors.id, currentRecord.colorId));
      }
      if (data.notes !== void 0) {
        updateData.notes = data.notes;
      }
      if (data.stockInDate !== void 0) {
        if (data.stockInDate && !this.isValidDDMMYYYY(data.stockInDate)) {
          throw new Error("Invalid date format. Please use DD-MM-YYYY format.");
        }
        updateData.stockInDate = data.stockInDate;
      }
      await db.update(stockInHistory).set(updateData).where(eq(stockInHistory.id, id));
      const result = await db.query.stockInHistory.findFirst({
        where: eq(stockInHistory.id, id),
        with: {
          color: {
            with: {
              variant: {
                with: {
                  product: true
                }
              }
            }
          }
        }
      });
      if (!result) throw new Error("Stock history record not found after update");
      return result;
    } catch (error) {
      console.error("[Storage] Error updating stock history:", error);
      throw new Error("Failed to update stock history record");
    }
  }
  // Payment History
  async recordPaymentHistory(data) {
    const paymentRecord = {
      id: crypto.randomUUID(),
      saleId: data.saleId,
      customerPhone: data.customerPhone,
      amount: data.amount.toString(),
      previousBalance: data.previousBalance.toString(),
      newBalance: data.newBalance.toString(),
      paymentMethod: data.paymentMethod || "cash",
      notes: data.notes || null,
      createdAt: /* @__PURE__ */ new Date(),
      paymentDate: (/* @__PURE__ */ new Date()).toISOString()
    };
    await db.insert(paymentHistory).values(paymentRecord);
    this.detectChanges("payments");
    return paymentRecord;
  }
  async getPaymentHistoryByCustomer(customerPhone) {
    const result = await db.query.paymentHistory.findMany({
      where: eq(paymentHistory.customerPhone, customerPhone),
      with: {
        sale: true
      },
      orderBy: desc(paymentHistory.createdAt)
    });
    return result;
  }
  async getPaymentHistoryBySale(saleId) {
    return await db.select().from(paymentHistory).where(eq(paymentHistory.saleId, saleId)).orderBy(desc(paymentHistory.createdAt));
  }
  async updatePaymentHistory(id, data) {
    const [existing] = await db.select().from(paymentHistory).where(eq(paymentHistory.id, id));
    if (!existing) {
      return null;
    }
    const oldAmount = Number.parseFloat(existing.amount);
    const newAmount = data.amount !== void 0 ? data.amount : oldAmount;
    const amountDifference = newAmount - oldAmount;
    const updateData = {};
    if (data.amount !== void 0) {
      updateData.amount = data.amount.toString();
    }
    if (data.paymentMethod !== void 0) {
      updateData.paymentMethod = data.paymentMethod;
    }
    if (data.notes !== void 0) {
      updateData.notes = data.notes;
    }
    await db.update(paymentHistory).set(updateData).where(eq(paymentHistory.id, id));
    if (amountDifference !== 0) {
      const [sale] = await db.select().from(sales).where(eq(sales.id, existing.saleId));
      if (sale) {
        const totalAmount = Number.parseFloat(sale.totalAmount);
        const currentPaid = Number.parseFloat(sale.amountPaid);
        const newPaid = Math.max(0, currentPaid + amountDifference);
        let newPaymentStatus;
        if (newPaid >= totalAmount) {
          newPaymentStatus = "paid";
        } else if (newPaid > 0) {
          newPaymentStatus = "partial";
        } else {
          newPaymentStatus = "unpaid";
        }
        await db.update(sales).set({
          amountPaid: newPaid.toString(),
          paymentStatus: newPaymentStatus
        }).where(eq(sales.id, existing.saleId));
      }
    }
    const [updated] = await db.select().from(paymentHistory).where(eq(paymentHistory.id, id));
    this.detectChanges("payments");
    this.detectChanges("sales");
    return updated;
  }
  async deletePaymentHistory(id) {
    const [existing] = await db.select().from(paymentHistory).where(eq(paymentHistory.id, id));
    if (!existing) {
      return false;
    }
    const deletedAmount = Number.parseFloat(existing.amount);
    const [sale] = await db.select().from(sales).where(eq(sales.id, existing.saleId));
    await db.delete(paymentHistory).where(eq(paymentHistory.id, id));
    if (sale) {
      const totalAmount = Number.parseFloat(sale.totalAmount);
      const currentPaid = Number.parseFloat(sale.amountPaid);
      const newPaid = Math.max(0, currentPaid - deletedAmount);
      let newPaymentStatus;
      if (newPaid >= totalAmount) {
        newPaymentStatus = "paid";
      } else if (newPaid > 0) {
        newPaymentStatus = "partial";
      } else {
        newPaymentStatus = "unpaid";
      }
      await db.update(sales).set({
        amountPaid: newPaid.toString(),
        paymentStatus: newPaymentStatus
      }).where(eq(sales.id, existing.saleId));
    }
    this.detectChanges("payments");
    this.detectChanges("sales");
    return true;
  }
  async getAllPaymentHistory() {
    const result = await db.query.paymentHistory.findMany({
      with: {
        sale: true
      },
      orderBy: desc(paymentHistory.createdAt)
    });
    return result;
  }
  // OPTIMIZED: Paginated payment history query for large datasets
  async getAllPaymentHistoryPaginated(params = {}) {
    const page = Math.max(1, params.page || 1);
    const limit = Math.min(MAX_LIMIT, Math.max(1, params.limit || DEFAULT_LIMIT));
    const offset = (page - 1) * limit;
    try {
      const countResult = await db.select({ count: sql2`count(*)` }).from(paymentHistory);
      const total = Number(countResult[0]?.count || 0);
      const result = await db.query.paymentHistory.findMany({
        with: {
          sale: true
        },
        orderBy: desc(paymentHistory.createdAt),
        limit,
        offset
      });
      return {
        data: result,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
          hasMore: page * limit < total
        }
      };
    } catch (error) {
      console.error("[Storage] Error fetching paginated payment history:", error);
      return {
        data: [],
        pagination: { page, limit, total: 0, totalPages: 0, hasMore: false }
      };
    }
  }
  // Sales - UPDATED WITH AUTO-SYNC AND FIXED PROPERTIES
  async getSales() {
    const salesData = await db.select().from(sales).orderBy(desc(sales.createdAt));
    return salesData.map((sale) => ({
      ...sale,
      dueDate: sale.dueDate,
      isManualBalance: sale.isManualBalance,
      notes: sale.notes
    }));
  }
  // OPTIMIZED: Paginated sales query for large datasets
  async getSalesPaginated(params = {}) {
    const page = Math.max(1, params.page || 1);
    const limit = Math.min(MAX_LIMIT, Math.max(1, params.limit || DEFAULT_LIMIT));
    const offset = (page - 1) * limit;
    const countResult = await db.select({ count: sql2`count(*)` }).from(sales);
    const total = Number(countResult[0]?.count || 0);
    const salesData = await db.select().from(sales).orderBy(desc(sales.createdAt)).limit(limit).offset(offset);
    const data = salesData.map((sale) => ({
      ...sale,
      dueDate: sale.dueDate,
      isManualBalance: sale.isManualBalance,
      notes: sale.notes
    }));
    return {
      data,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasMore: page * limit < total
      }
    };
  }
  async getSalesWithItems() {
    const allSales = await db.query.sales.findMany({
      with: {
        saleItems: {
          with: {
            color: {
              with: {
                variant: {
                  with: {
                    product: true
                  }
                }
              }
            }
          }
        }
      },
      orderBy: [desc(sales.createdAt)]
    });
    return allSales;
  }
  async getUnpaidSales() {
    const unpaidData = await db.select().from(sales).where(sql2`${sales.paymentStatus} != 'paid'`).orderBy(desc(sales.createdAt));
    return unpaidData.map((sale) => ({
      ...sale,
      dueDate: sale.dueDate,
      isManualBalance: sale.isManualBalance,
      notes: sale.notes
    }));
  }
  // OPTIMIZED: Paginated unpaid sales query for large datasets
  async getUnpaidSalesPaginated(params = {}) {
    const page = Math.max(1, params.page || 1);
    const limit = Math.min(MAX_LIMIT, Math.max(1, params.limit || DEFAULT_LIMIT));
    const offset = (page - 1) * limit;
    const countResult = await db.select({ count: sql2`count(*)` }).from(sales).where(sql2`${sales.paymentStatus} != 'paid'`);
    const total = Number(countResult[0]?.count || 0);
    const unpaidData = await db.select().from(sales).where(sql2`${sales.paymentStatus} != 'paid'`).orderBy(desc(sales.createdAt)).limit(limit).offset(offset);
    const data = unpaidData.map((sale) => ({
      ...sale,
      dueDate: sale.dueDate,
      isManualBalance: sale.isManualBalance,
      notes: sale.notes
    }));
    return {
      data,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasMore: page * limit < total
      }
    };
  }
  async getSalesByCustomerPhone(customerPhone) {
    const salesData = await db.select().from(sales).where(eq(sales.customerPhone, customerPhone)).orderBy(desc(sales.createdAt));
    return salesData.map((sale) => ({
      ...sale,
      dueDate: sale.dueDate,
      isManualBalance: sale.isManualBalance,
      notes: sale.notes
    }));
  }
  async getSalesByCustomerPhoneWithItems(customerPhone) {
    try {
      const customerSales = await db.query.sales.findMany({
        where: eq(sales.customerPhone, customerPhone),
        with: {
          saleItems: {
            with: {
              color: {
                with: {
                  variant: {
                    with: {
                      product: true
                    }
                  }
                }
              }
            }
          }
        },
        orderBy: [desc(sales.createdAt)]
      });
      return customerSales.map((sale) => ({
        ...sale,
        saleItems: (sale.saleItems || []).map((item) => ({
          ...item,
          quantityReturned: item.quantityReturned ?? 0
        }))
      }));
    } catch (error) {
      console.error("[Storage] Error in getSalesByCustomerPhoneWithItems:", error);
      return [];
    }
  }
  async findUnpaidSaleByPhone(customerPhone) {
    const [sale] = await db.select().from(sales).where(and(eq(sales.customerPhone, customerPhone), sql2`${sales.paymentStatus} != 'paid'`)).orderBy(desc(sales.createdAt)).limit(1);
    return sale ? {
      ...sale,
      dueDate: sale.dueDate,
      isManualBalance: sale.isManualBalance,
      notes: sale.notes
    } : void 0;
  }
  async getSale(id) {
    const result = await db.query.sales.findFirst({
      where: eq(sales.id, id),
      with: {
        saleItems: {
          with: {
            color: {
              with: {
                variant: {
                  with: {
                    product: true
                  }
                }
              }
            }
          }
        }
      }
    });
    return result;
  }
  async createSale(insertSale, items) {
    const sale = {
      id: crypto.randomUUID(),
      ...insertSale,
      totalAmount: typeof insertSale.totalAmount === "number" ? insertSale.totalAmount.toString() : insertSale.totalAmount,
      amountPaid: typeof insertSale.amountPaid === "number" ? insertSale.amountPaid.toString() : insertSale.amountPaid,
      dueDate: insertSale.dueDate || null,
      isManualBalance: insertSale.isManualBalance || false,
      notes: insertSale.notes || null,
      createdAt: /* @__PURE__ */ new Date()
    };
    await db.insert(sales).values(sale);
    const saleItemsToInsert = items.map((item) => ({
      id: crypto.randomUUID(),
      ...item,
      saleId: sale.id,
      rate: typeof item.rate === "number" ? item.rate.toString() : item.rate,
      subtotal: typeof item.subtotal === "number" ? item.subtotal.toString() : item.subtotal,
      quantityReturned: 0
      // Initialize quantityReturned
    }));
    await db.insert(saleItems).values(saleItemsToInsert);
    console.log(`[Storage] Updating stock for ${items.length} items...`);
    const { sqliteDb: sqliteDb2 } = await Promise.resolve().then(() => (init_db(), db_exports));
    const today = /* @__PURE__ */ new Date();
    const stockOutDate = `${String(today.getDate()).padStart(2, "0")}-${String(today.getMonth() + 1).padStart(2, "0")}-${today.getFullYear()}`;
    for (const item of items) {
      const [currentColor] = await db.select().from(colors).where(eq(colors.id, item.colorId));
      const previousStock = currentColor?.stockQuantity ?? 0;
      await db.update(colors).set({
        stockQuantity: sql2`${colors.stockQuantity} - ${item.quantity}`
      }).where(eq(colors.id, item.colorId));
      const [updatedColor] = await db.select().from(colors).where(eq(colors.id, item.colorId));
      const newStock = updatedColor?.stockQuantity ?? 0;
      console.log(
        `[Storage] Stock reduced: ${currentColor?.colorName || item.colorId} - Previous: ${previousStock}, Sold: ${item.quantity}, New: ${newStock}`
      );
      if (sqliteDb2) {
        try {
          sqliteDb2.prepare(`
              INSERT INTO stock_out_history (id, color_id, quantity, previous_stock, new_stock, movement_type, reference_id, reference_type, reason, stock_out_date, notes, created_at)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            `).run(
            crypto.randomUUID(),
            item.colorId,
            item.quantity,
            previousStock,
            newStock,
            "sale",
            sale.id,
            "sale",
            "Sold via POS",
            stockOutDate,
            `Customer: ${insertSale.customerName}`,
            Date.now()
          );
          console.log(`[Storage] Stock out history recorded for: ${currentColor?.colorName}`);
        } catch (err) {
          console.error("[Storage] Failed to record stock out history:", err);
        }
      }
    }
    this.detectChanges("sales");
    return sale;
  }
  // FIXED: updateSalePayment method with correct balance calculation
  async updateSalePayment(saleId, amount, paymentMethod, notes) {
    try {
      if (amount <= 0) {
        throw new Error("Payment amount must be greater than 0");
      }
      const [sale] = await db.select().from(sales).where(eq(sales.id, saleId));
      if (!sale) {
        throw new Error("Sale not found");
      }
      const totalAmount = Number.parseFloat(sale.totalAmount);
      const currentPaid = Number.parseFloat(sale.amountPaid);
      const previousBalance = Math.max(0, totalAmount - currentPaid);
      console.log("[Payment Debug Storage]", {
        saleId,
        totalAmount,
        currentPaid,
        previousBalance,
        paymentAmount: amount
      });
      if (amount > previousBalance) {
        throw new Error(`Payment amount (Rs. ${amount}) exceeds outstanding balance (Rs. ${previousBalance})`);
      }
      const newPaid = currentPaid + amount;
      const newBalance = Math.max(0, totalAmount - newPaid);
      let paymentStatus;
      if (newPaid >= totalAmount) {
        paymentStatus = "paid";
      } else if (newPaid > 0) {
        paymentStatus = "partial";
      } else {
        paymentStatus = "unpaid";
      }
      await db.update(sales).set({
        amountPaid: newPaid.toString(),
        paymentStatus
      }).where(eq(sales.id, saleId));
      try {
        const paymentRecord = await this.recordPaymentHistory({
          saleId,
          customerPhone: sale.customerPhone,
          amount,
          previousBalance,
          newBalance,
          paymentMethod: paymentMethod || "cash",
          notes
        });
        console.log("[Payment Recorded Storage]", {
          saleId,
          amount,
          previousBalance,
          newBalance,
          paymentRecordId: paymentRecord.id
        });
      } catch (paymentHistoryError) {
        console.error("[Storage] Error recording payment history:", paymentHistoryError);
      }
      await this.syncCustomerAccount(sale.customerPhone);
      const [updatedSale] = await db.select().from(sales).where(eq(sales.id, saleId));
      this.detectChanges("sales");
      this.detectChanges("payments");
      return {
        ...updatedSale,
        dueDate: updatedSale.dueDate,
        isManualBalance: updatedSale.isManualBalance,
        notes: updatedSale.notes
      };
    } catch (error) {
      console.error("[Storage] Payment update error:", error);
      throw new Error(`Failed to record payment: ${error instanceof Error ? error.message : "Unknown error"}`);
    }
  }
  async createManualBalance(data) {
    const amount = Number.parseFloat(data.totalAmount);
    if (isNaN(amount) || amount <= 0) {
      throw new Error("Invalid manual balance amount: must be a positive number");
    }
    const sale = {
      id: crypto.randomUUID(),
      customerName: data.customerName,
      customerPhone: data.customerPhone,
      totalAmount: amount.toString(),
      amountPaid: "0",
      paymentStatus: "unpaid",
      dueDate: data.dueDate,
      isManualBalance: true,
      notes: data.notes || null,
      createdAt: /* @__PURE__ */ new Date()
    };
    await db.insert(sales).values(sale);
    this.detectChanges("sales");
    return sale;
  }
  async updateSaleDueDate(saleId, data) {
    const updateData = {
      dueDate: data.dueDate
    };
    if (data.notes !== void 0) {
      updateData.notes = data.notes;
    }
    await db.update(sales).set(updateData).where(eq(sales.id, saleId));
    const [updatedSale] = await db.select().from(sales).where(eq(sales.id, saleId));
    this.detectChanges("sales");
    return {
      ...updatedSale,
      dueDate: updatedSale.dueDate,
      isManualBalance: updatedSale.isManualBalance,
      notes: updatedSale.notes
    };
  }
  // Update paid amount directly (for bill editing)
  async updateSalePaidAmount(saleId, amountPaid, paymentStatus) {
    await db.update(sales).set({
      amountPaid: amountPaid.toString(),
      paymentStatus
    }).where(eq(sales.id, saleId));
    const [updatedSale] = await db.select().from(sales).where(eq(sales.id, saleId));
    this.detectChanges("sales");
    this.detectChanges("payments");
    return {
      ...updatedSale,
      dueDate: updatedSale.dueDate,
      isManualBalance: updatedSale.isManualBalance,
      notes: updatedSale.notes
    };
  }
  async addSaleItem(saleId, item) {
    const saleItem = {
      id: crypto.randomUUID(),
      ...item,
      saleId,
      rate: typeof item.rate === "number" ? item.rate.toString() : item.rate,
      subtotal: typeof item.subtotal === "number" ? item.subtotal.toString() : item.subtotal,
      quantityReturned: 0
      // Initialize quantityReturned
    };
    await db.insert(saleItems).values(saleItem);
    await db.update(colors).set({
      stockQuantity: sql2`${colors.stockQuantity} - ${item.quantity}`
    }).where(eq(colors.id, item.colorId));
    const allItems = await db.select().from(saleItems).where(eq(saleItems.saleId, saleId));
    const newTotal = allItems.reduce((sum, item2) => sum + Number.parseFloat(item2.subtotal), 0);
    const [sale] = await db.select().from(sales).where(eq(sales.id, saleId));
    const amountPaid = Number.parseFloat(sale.amountPaid);
    let paymentStatus;
    if (amountPaid >= newTotal) {
      paymentStatus = "paid";
    } else if (amountPaid > 0) {
      paymentStatus = "partial";
    } else {
      paymentStatus = "unpaid";
    }
    await db.update(sales).set({
      totalAmount: newTotal.toString(),
      paymentStatus
    }).where(eq(sales.id, saleId));
    this.detectChanges("sales");
    return saleItem;
  }
  async updateSaleItem(id, data) {
    try {
      const [currentItem] = await db.select().from(saleItems).where(eq(saleItems.id, id));
      if (!currentItem) {
        throw new Error("Sale item not found");
      }
      const stockDifference = currentItem.quantity - data.quantity;
      const [updatedItem] = await db.update(saleItems).set({
        quantity: data.quantity,
        rate: data.rate.toString(),
        subtotal: data.subtotal.toString()
      }).where(eq(saleItems.id, id)).returning();
      if (stockDifference !== 0) {
        await db.update(colors).set({
          stockQuantity: sql2`${colors.stockQuantity} + ${stockDifference}`
        }).where(eq(colors.id, currentItem.colorId));
      }
      const saleId = currentItem.saleId;
      const allItems = await db.select().from(saleItems).where(eq(saleItems.saleId, saleId));
      const newTotal = allItems.reduce((sum, item) => sum + Number.parseFloat(item.subtotal), 0);
      const [sale] = await db.select().from(sales).where(eq(sales.id, saleId));
      const amountPaid = Number.parseFloat(sale.amountPaid);
      let paymentStatus;
      if (amountPaid >= newTotal) {
        paymentStatus = "paid";
      } else if (amountPaid > 0) {
        paymentStatus = "partial";
      } else {
        paymentStatus = "unpaid";
      }
      await db.update(sales).set({
        totalAmount: newTotal.toString(),
        paymentStatus
      }).where(eq(sales.id, saleId));
      this.detectChanges("sales");
      return updatedItem;
    } catch (error) {
      console.error("Error updating sale item:", error);
      throw new Error("Failed to update sale item");
    }
  }
  async deleteSaleItem(saleItemId) {
    const [item] = await db.select().from(saleItems).where(eq(saleItems.id, saleItemId));
    if (!item) {
      throw new Error("Sale item not found");
    }
    const saleId = item.saleId;
    await db.update(colors).set({
      stockQuantity: sql2`${colors.stockQuantity} + ${item.quantity}`
    }).where(eq(colors.id, item.colorId));
    await db.delete(saleItems).where(eq(saleItems.id, saleItemId));
    const allItems = await db.select().from(saleItems).where(eq(saleItems.saleId, saleId));
    const newTotal = allItems.reduce((sum, item2) => sum + Number.parseFloat(item2.subtotal), 0);
    const [sale] = await db.select().from(sales).where(eq(sales.id, saleId));
    const amountPaid = Number.parseFloat(sale.amountPaid);
    let paymentStatus;
    if (newTotal === 0) {
      paymentStatus = "paid";
    } else if (amountPaid >= newTotal) {
      paymentStatus = "paid";
    } else if (amountPaid > 0) {
      paymentStatus = "partial";
    } else {
      paymentStatus = "unpaid";
    }
    await db.update(sales).set({
      totalAmount: newTotal.toString(),
      paymentStatus
    }).where(eq(sales.id, saleId));
    this.detectChanges("sales");
  }
  async deleteSale(saleId) {
    const items = await db.select().from(saleItems).where(eq(saleItems.saleId, saleId));
    for (const item of items) {
      await db.update(colors).set({
        stockQuantity: sql2`${colors.stockQuantity} + ${item.quantity}`
      }).where(eq(colors.id, item.colorId));
    }
    await db.delete(saleItems).where(eq(saleItems.saleId, saleId));
    await db.delete(paymentHistory).where(eq(paymentHistory.saleId, saleId));
    await db.delete(sales).where(eq(sales.id, saleId));
    this.detectChanges("sales");
    this.detectChanges("payments");
  }
  // Dashboard Stats - FIXED: Return ExtendedSale[]
  async getDashboardStats() {
    const now = /* @__PURE__ */ new Date();
    const todayDateStr = now.toISOString().split("T")[0];
    const monthStartStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-01`;
    const todaySalesData = await db.select({
      revenue: sql2`COALESCE(SUM(CAST(${sales.totalAmount} AS REAL)), 0)`,
      transactions: sql2`COUNT(*)`
    }).from(sales).where(sql2`DATE(${sales.createdAt}, 'unixepoch') = ${todayDateStr}`);
    const monthlySalesData = await db.select({
      revenue: sql2`COALESCE(SUM(CAST(${sales.totalAmount} AS REAL)), 0)`,
      transactions: sql2`COUNT(*)`
    }).from(sales).where(sql2`DATE(${sales.createdAt}, 'unixepoch') >= ${monthStartStr}`);
    const totalProducts = await db.select({ count: sql2`COUNT(*)` }).from(products);
    const totalVariants = await db.select({ count: sql2`COUNT(*)` }).from(variants);
    const totalColors = await db.select({ count: sql2`COUNT(*)` }).from(colors);
    const lowStockColors = await db.select({ count: sql2`COUNT(*)` }).from(colors).where(sql2`${colors.stockQuantity} < 10 AND ${colors.stockQuantity} > 0`);
    const totalStockValue = await db.select({
      value: sql2`COALESCE(SUM(${colors.stockQuantity} * CAST(${variants.rate} AS REAL)), 0)`
    }).from(colors).innerJoin(variants, eq(colors.variantId, variants.id));
    const unpaidData = await db.select({
      count: sql2`COUNT(*)`,
      totalAmount: sql2`COALESCE(SUM(CAST(${sales.totalAmount} AS REAL) - CAST(${sales.amountPaid} AS REAL)), 0)`
    }).from(sales).where(sql2`${sales.paymentStatus} != 'paid'`);
    const recentSalesData = await db.select().from(sales).orderBy(desc(sales.createdAt)).limit(10);
    const recentSales = recentSalesData.map((sale) => ({
      ...sale,
      dueDate: sale.dueDate,
      isManualBalance: sale.isManualBalance,
      notes: sale.notes
    }));
    const thirtyDaysAgo = new Date(now);
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const thirtyDaysAgoStr = thirtyDaysAgo.toISOString().split("T")[0];
    const dailySales = await db.select({
      date: sql2`DATE(${sales.createdAt}, 'unixepoch')`,
      revenue: sql2`COALESCE(SUM(CAST(${sales.totalAmount} AS REAL)), 0)`
    }).from(sales).where(sql2`DATE(${sales.createdAt}, 'unixepoch') >= ${thirtyDaysAgoStr}`).groupBy(sql2`DATE(${sales.createdAt}, 'unixepoch')`).orderBy(sql2`DATE(${sales.createdAt}, 'unixepoch')`);
    const topCustomersData = await db.select({
      customerName: sql2`${sales.customerName}`,
      customerPhone: sql2`${sales.customerPhone}`,
      totalPurchases: sql2`COALESCE(SUM(CAST(${sales.totalAmount} AS REAL)), 0)`,
      transactionCount: sql2`COUNT(*)`
    }).from(sales).where(sql2`${sales.customerPhone} IS NOT NULL AND ${sales.customerPhone} != ''`).groupBy(sales.customerPhone, sales.customerName).orderBy(sql2`COALESCE(SUM(CAST(${sales.totalAmount} AS REAL)), 0) DESC`).limit(20);
    return {
      todaySales: {
        revenue: Number(todaySalesData[0]?.revenue || 0),
        transactions: Number(todaySalesData[0]?.transactions || 0)
      },
      monthlySales: {
        revenue: Number(monthlySalesData[0]?.revenue || 0),
        transactions: Number(monthlySalesData[0]?.transactions || 0)
      },
      inventory: {
        totalProducts: Number(totalProducts[0]?.count || 0),
        totalVariants: Number(totalVariants[0]?.count || 0),
        totalColors: Number(totalColors[0]?.count || 0),
        lowStock: Number(lowStockColors[0]?.count || 0),
        totalStockValue: Number(totalStockValue[0]?.value || 0)
      },
      unpaidBills: {
        count: Number(unpaidData[0]?.count || 0),
        totalAmount: Number(unpaidData[0]?.totalAmount || 0)
      },
      recentSales,
      monthlyChart: dailySales.map((day) => ({
        date: new Date(day.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        revenue: Number(day.revenue)
      })),
      topCustomers: topCustomersData.map((customer) => ({
        customerName: customer.customerName,
        customerPhone: customer.customerPhone,
        totalPurchases: Number(customer.totalPurchases || 0),
        transactionCount: Number(customer.transactionCount || 0)
      }))
    };
  }
  // RETURNS - UPDATED WITH AUTO-SYNC
  async getReturns() {
    try {
      const result = await db.query.returns.findMany({
        with: {
          sale: true,
          returnItems: {
            with: {
              color: {
                with: {
                  variant: {
                    with: {
                      product: true
                    }
                  }
                }
              }
            }
          }
        },
        orderBy: desc(returns.createdAt)
      });
      return result;
    } catch (error) {
      console.error("[Storage] Error fetching returns:", error);
      return [];
    }
  }
  async getReturn(id) {
    const result = await db.query.returns.findFirst({
      where: eq(returns.id, id),
      with: {
        sale: true,
        returnItems: {
          with: {
            color: {
              with: {
                variant: {
                  with: {
                    product: true
                  }
                }
              }
            }
          }
        }
      }
    });
    return result;
  }
  async createReturn(returnData, items) {
    try {
      console.log("[Storage] Creating return with items:", { returnData, items });
      const returnRecord = {
        id: crypto.randomUUID(),
        saleId: returnData.saleId || null,
        customerName: returnData.customerName,
        customerPhone: returnData.customerPhone,
        returnType: returnData.returnType || "item",
        totalRefund: String(returnData.totalRefund || "0"),
        refundMethod: returnData.refundMethod || "cash",
        reason: returnData.reason || null,
        status: returnData.status || "completed",
        createdAt: /* @__PURE__ */ new Date()
      };
      console.log("[Storage] Inserting return record:", returnRecord);
      await db.insert(returns).values(returnRecord);
      console.log("[Storage] Processing return items:", items.length);
      for (const item of items) {
        const returnItem = {
          id: crypto.randomUUID(),
          returnId: returnRecord.id,
          colorId: item.colorId,
          saleItemId: item.saleItemId || null,
          quantity: item.quantity,
          rate: String(item.rate),
          subtotal: String(item.subtotal),
          stockRestored: item.stockRestored !== false
        };
        console.log("[Storage] Inserting return item:", returnItem);
        await db.insert(returnItems).values(returnItem);
        if (item.saleItemId) {
          const [saleItem] = await db.select().from(saleItems).where(eq(saleItems.id, item.saleItemId));
          if (saleItem) {
            const newQuantityReturned = (saleItem.quantityReturned || 0) + item.quantity;
            await db.update(saleItems).set({ quantityReturned: newQuantityReturned }).where(eq(saleItems.id, item.saleItemId));
            console.log(`[Storage] Updated saleItem ${item.saleItemId} quantityReturned to ${newQuantityReturned}`);
          }
        }
        if (returnItem.stockRestored) {
          console.log(`[Storage] Restoring stock for color ${item.colorId}, quantity: ${item.quantity}`);
          const [color] = await db.select().from(colors).where(eq(colors.id, item.colorId));
          if (color) {
            const previousStock = color.stockQuantity;
            const newStock = color.stockQuantity + item.quantity;
            await db.update(colors).set({ stockQuantity: newStock }).where(eq(colors.id, item.colorId));
            console.log(`[Storage] Stock restored: ${color.colorName} - New stock: ${newStock}`);
            const today = /* @__PURE__ */ new Date();
            const stockInDate = `${String(today.getDate()).padStart(2, "0")}-${String(today.getMonth() + 1).padStart(2, "0")}-${today.getFullYear()}`;
            await db.insert(stockInHistory).values({
              id: crypto.randomUUID(),
              colorId: item.colorId,
              quantity: item.quantity,
              previousStock,
              newStock,
              stockInDate,
              notes: returnData.reason || "Item returned",
              type: "return",
              saleId: returnData.saleId || null,
              customerName: returnData.customerName,
              customerPhone: returnData.customerPhone,
              createdAt: /* @__PURE__ */ new Date()
            });
            console.log(`[Storage] Stock history recorded for return: ${color.colorName}`);
          } else {
            console.warn(`[Storage] Color not found for stock restoration: ${item.colorId}`);
          }
        }
      }
      if (returnData.returnType === "full_bill" && returnData.saleId) {
        console.log(`[Storage] Updating sale ${returnData.saleId} to full return`);
        const [sale] = await db.select().from(sales).where(eq(sales.id, returnData.saleId));
        if (sale) {
          await db.update(sales).set({
            paymentStatus: "full_return",
            amountPaid: "0"
          }).where(eq(sales.id, returnData.saleId));
        }
      }
      console.log("[Storage] Return created successfully:", returnRecord.id);
      try {
        if (returnData.refundMethod === "credit" && returnRecord.customerPhone) {
          const existingAccount = await this.getCustomerAccount(returnRecord.customerPhone);
          const prevBalance = Number(existingAccount?.current_balance || existingAccount?.currentBalance || 0);
          const refundAmount = Number(returnRecord.totalRefund || "0");
          const newBalance = (prevBalance - refundAmount).toString();
          await this.updateCustomerBalance(returnRecord.customerPhone, newBalance);
          this.detectChanges("customer_accounts");
          console.log(`[Storage] Applied credit refund to customer ${returnRecord.customerPhone}: -${refundAmount}, newBalance=${newBalance}`);
        }
      } catch (err) {
        console.error("[Storage] Error applying credit refund to customer account:", err);
      }
      this.detectChanges("returns");
      this.detectChanges("colors");
      this.detectChanges("sales");
      return returnRecord;
    } catch (error) {
      console.error("[Storage] Error creating return:", error);
      throw new Error(`Failed to create return: ${error instanceof Error ? error.message : "Unknown error"}`);
    }
  }
  async createQuickReturn(data) {
    try {
      const { customerName, customerPhone, colorId, quantity, rate, reason, restoreStock = true } = data;
      const [color] = await db.select().from(colors).where(eq(colors.id, colorId));
      if (!color) {
        throw new Error("Color not found");
      }
      const subtotal = quantity * rate;
      const returnRecord = {
        id: crypto.randomUUID(),
        saleId: null,
        customerName,
        customerPhone,
        returnType: "item",
        totalRefund: String(subtotal),
        refundMethod: data.refundMethod || "cash",
        reason: reason || "Quick return",
        status: "completed",
        createdAt: /* @__PURE__ */ new Date()
      };
      await db.insert(returns).values(returnRecord);
      const returnItem = {
        id: crypto.randomUUID(),
        returnId: returnRecord.id,
        colorId,
        saleItemId: null,
        quantity,
        rate: String(rate),
        subtotal: String(subtotal),
        stockRestored: restoreStock
      };
      await db.insert(returnItems).values(returnItem);
      if (restoreStock) {
        const previousStock = color.stockQuantity;
        const newStock = color.stockQuantity + quantity;
        await db.update(colors).set({ stockQuantity: newStock }).where(eq(colors.id, colorId));
        console.log(`[Storage] Quick return stock restored: ${color.colorName} - New stock: ${newStock}`);
        const today = /* @__PURE__ */ new Date();
        const stockInDate = `${String(today.getDate()).padStart(2, "0")}-${String(today.getMonth() + 1).padStart(2, "0")}-${today.getFullYear()}`;
        await db.insert(stockInHistory).values({
          id: crypto.randomUUID(),
          colorId,
          quantity,
          previousStock,
          newStock,
          stockInDate,
          notes: reason || "Quick return",
          type: "return",
          saleId: null,
          customerName,
          customerPhone,
          createdAt: /* @__PURE__ */ new Date()
        });
        console.log(`[Storage] Stock history recorded for quick return: ${color.colorName}`);
      }
      this.detectChanges("returns");
      this.detectChanges("colors");
      try {
        if (data.refundMethod === "credit" && customerPhone) {
          const existingAccount = await this.getCustomerAccount(customerPhone);
          const prevBalance = Number(existingAccount?.current_balance || existingAccount?.currentBalance || 0);
          const refundAmount = subtotal;
          const newBalance = (prevBalance - refundAmount).toString();
          await this.updateCustomerBalance(customerPhone, newBalance);
          this.detectChanges("customer_accounts");
          console.log(`[Storage] Applied quick return credit to customer ${customerPhone}: -${refundAmount}, newBalance=${newBalance}`);
        }
      } catch (err) {
        console.error("[Storage] Error applying quick return credit to customer account:", err);
      }
      return returnRecord;
    } catch (error) {
      console.error("[Storage] Error in quick return:", error);
      throw error;
    }
  }
  async getReturnsByCustomerPhone(customerPhone) {
    try {
      const result = await db.query.returns.findMany({
        where: eq(returns.customerPhone, customerPhone),
        with: {
          sale: true,
          returnItems: {
            with: {
              color: {
                with: {
                  variant: {
                    with: {
                      product: true
                    }
                  }
                }
              }
            }
          }
        },
        orderBy: desc(returns.createdAt)
      });
      return result || [];
    } catch (error) {
      console.error("[Storage] Error in getReturnsByCustomerPhone:", error);
      return [];
    }
  }
  async getReturnItems() {
    return await db.select().from(returnItems);
  }
  async canEditReturn(returnId) {
    try {
      const returnRecord = await db.query.returns.findFirst({
        where: eq(returns.id, returnId)
      });
      if (!returnRecord) {
        return { canEdit: false, reason: "Return not found" };
      }
      const now = /* @__PURE__ */ new Date();
      const createdAt = returnRecord.createdAt instanceof Date ? returnRecord.createdAt : new Date(returnRecord.createdAt);
      const hoursDifference = (now.getTime() - createdAt.getTime()) / (1e3 * 60 * 60);
      const hoursLeft = Math.max(0, 12 - hoursDifference);
      if (hoursDifference > 12) {
        return { canEdit: false, reason: "Return can only be edited within 12 hours of creation", hoursLeft: 0 };
      }
      return { canEdit: true, hoursLeft: Math.round(hoursLeft * 10) / 10 };
    } catch (error) {
      console.error("[Storage] Error checking if return can be edited:", error);
      return { canEdit: false, reason: "Error checking return status" };
    }
  }
  async updateReturn(returnId, data) {
    try {
      const canEdit = await this.canEditReturn(returnId);
      if (!canEdit.canEdit) {
        throw new Error(canEdit.reason || "Cannot edit this return");
      }
      const returnRecord = await db.query.returns.findFirst({
        where: eq(returns.id, returnId)
      });
      if (!returnRecord) {
        throw new Error("Return not found");
      }
      const updateData = {};
      if (data.reason !== void 0) updateData.reason = data.reason;
      if (data.refundMethod !== void 0) updateData.refundMethod = data.refundMethod;
      if (data.totalRefund !== void 0) updateData.totalRefund = String(data.totalRefund);
      if (data.status !== void 0) updateData.status = data.status;
      try {
        if (data.refundMethod !== void 0 && data.refundMethod !== returnRecord.refundMethod) {
          const refundAmt = Number(data.totalRefund ?? returnRecord.totalRefund ?? "0");
          const phone = returnRecord.customerPhone;
          if (phone) {
            const existingAccount = await this.getCustomerAccount(phone);
            const prevBalance = Number(existingAccount?.current_balance || existingAccount?.currentBalance || 0);
            if (data.refundMethod === "credit") {
              const newBalance = (prevBalance - refundAmt).toString();
              await this.updateCustomerBalance(phone, newBalance);
              console.log(`[Storage] Applied refund-method change to credit for ${phone}: -${refundAmt}, newBalance=${newBalance}`);
            }
            if (returnRecord.refundMethod === "credit" && data.refundMethod === "cash") {
              const newBalance = (prevBalance + refundAmt).toString();
              await this.updateCustomerBalance(phone, newBalance);
              console.log(`[Storage] Reverted credit refund for ${phone}: +${refundAmt}, newBalance=${newBalance}`);
            }
            this.detectChanges("customer_accounts");
          }
        }
      } catch (err) {
        console.error("[Storage] Error adjusting customer account for refund method change:", err);
      }
      await db.update(returns).set(updateData).where(eq(returns.id, returnId));
      console.log("[Storage] Return updated successfully:", returnId);
      this.detectChanges("returns");
      const updatedReturn = await db.query.returns.findFirst({
        where: eq(returns.id, returnId),
        with: {
          sale: true,
          returnItems: {
            with: {
              color: {
                with: {
                  variant: {
                    with: {
                      product: true
                    }
                  }
                }
              }
            }
          }
        }
      });
      return updatedReturn || null;
    } catch (error) {
      console.error("[Storage] Error updating return:", error);
      throw new Error(`Failed to update return: ${error instanceof Error ? error.message : "Unknown error"}`);
    }
  }
  // FIXED: Missing getSaleItems implementation
  async getSaleItems() {
    try {
      const result = await db.select().from(saleItems);
      return result;
    } catch (error) {
      console.error("[Storage] Error fetching sale items:", error);
      return [];
    }
  }
  // NEW: Customer Purchase History Tracking
  async getCustomerPurchaseHistory(customerPhone) {
    try {
      console.log(`[Storage] Getting purchase history for customer: ${customerPhone}`);
      if (!customerPhone || customerPhone.trim() === "") {
        throw new Error("Customer phone is required");
      }
      let sales2 = [];
      try {
        sales2 = await this.getSalesByCustomerPhoneWithItems(customerPhone);
      } catch (salesError) {
        console.error("[Storage] Error fetching sales:", salesError);
        sales2 = [];
      }
      console.log(`[Storage] Retrieved ${sales2.length} sales for customer`);
      let returns2 = [];
      try {
        returns2 = await this.getReturnsByCustomerPhone(customerPhone);
      } catch (returnsError) {
        console.error("[Storage] Error fetching returns:", returnsError);
        returns2 = [];
      }
      console.log(`[Storage] Retrieved ${returns2.length} returns for customer`);
      const returnedQuantities = /* @__PURE__ */ new Map();
      if (returns2 && Array.isArray(returns2)) {
        returns2.forEach((returnRecord) => {
          if (returnRecord && returnRecord.returnItems && Array.isArray(returnRecord.returnItems)) {
            returnRecord.returnItems.forEach((returnItem) => {
              if (returnItem && returnItem.saleItemId) {
                const key = returnItem.saleItemId;
                const currentQty = returnedQuantities.get(key) || 0;
                returnedQuantities.set(key, currentQty + (returnItem.quantity || 0));
              }
            });
          }
        });
      }
      const adjustedSales = (sales2 || []).map((sale) => {
        if (!sale) return null;
        const isManualBalance = sale.isManualBalance;
        if (isManualBalance) {
          return sale;
        }
        if (!sale.saleItems || !Array.isArray(sale.saleItems)) {
          return { ...sale, saleItems: [] };
        }
        const adjustedSaleItems = sale.saleItems.filter((item) => item != null).map((item) => {
          const returnedQty = returnedQuantities.get(item.id) || 0;
          const availableQty = Math.max(0, (item.quantity || 0) - returnedQty);
          const rate = item.rate ? String(item.rate) : "0";
          return {
            ...item,
            quantity: availableQty,
            subtotal: (availableQty * Number.parseFloat(rate)).toString()
          };
        }).filter((item) => item.quantity > 0);
        const totalAmount = adjustedSaleItems.reduce((sum, item) => {
          const subtotal = item.subtotal ? String(item.subtotal) : "0";
          return sum + Number.parseFloat(subtotal);
        }, 0);
        return {
          ...sale,
          saleItems: adjustedSaleItems,
          totalAmount: totalAmount.toString()
        };
      }).filter(
        (sale) => sale !== null && (sale.saleItems.length > 0 || sale.isManualBalance === true)
      );
      const availableItems = (sales2 || []).flatMap((sale) => {
        if (!sale || !sale.saleItems || !Array.isArray(sale.saleItems)) return [];
        return sale.saleItems.filter((item) => item != null).map((item) => {
          const returnedQty = returnedQuantities.get(item.id) || 0;
          const availableQty = Math.max(0, (item.quantity || 0) - returnedQty);
          const rate = item.rate ? String(item.rate) : "0";
          return {
            saleId: sale.id,
            saleItemId: item.id,
            colorId: item.colorId,
            color: item.color,
            originalQuantity: item.quantity || 0,
            availableQuantity: availableQty,
            rate: Number.parseFloat(rate),
            subtotal: availableQty * Number.parseFloat(rate),
            saleDate: sale.createdAt
          };
        }).filter((item) => item.availableQuantity > 0);
      });
      console.log(
        `[Storage] Purchase history calculated: ${sales2.length} original sales, ${adjustedSales.length} adjusted sales, ${availableItems.length} available items`
      );
      return {
        originalSales: sales2 || [],
        adjustedSales: adjustedSales || [],
        availableItems: availableItems || []
      };
    } catch (error) {
      console.error("[Storage] Error getting customer purchase history:", error);
      return {
        originalSales: [],
        adjustedSales: [],
        availableItems: []
      };
    }
  }
  // ============ NEW: STOCK OUT HISTORY TRACKING ============
  async recordStockOut(data) {
    try {
      const [color] = await db.select().from(colors).where(eq(colors.id, data.colorId));
      if (!color) throw new Error("Color not found");
      const previousStock = color.stockQuantity;
      const newStock = Math.max(0, previousStock - data.quantity);
      const actualStockOutDate = data.stockOutDate && this.isValidDDMMYYYY(data.stockOutDate) ? data.stockOutDate : this.formatDateToDDMMYYYY(/* @__PURE__ */ new Date());
      const stockOutRecord = {
        id: crypto.randomUUID(),
        colorId: data.colorId,
        quantity: data.quantity,
        previousStock,
        newStock,
        movementType: data.movementType,
        referenceId: data.referenceId || null,
        referenceType: data.referenceType || null,
        reason: data.reason || null,
        stockOutDate: actualStockOutDate,
        notes: data.notes || null,
        createdAt: /* @__PURE__ */ new Date()
      };
      await db.update(colors).set({ stockQuantity: newStock }).where(eq(colors.id, data.colorId));
      const { sqliteDb: sqliteDb2 } = await Promise.resolve().then(() => (init_db(), db_exports));
      if (sqliteDb2) {
        sqliteDb2.prepare(`
            INSERT INTO stock_out_history (id, color_id, quantity, previous_stock, new_stock, movement_type, reference_id, reference_type, reason, stock_out_date, notes, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          `).run(
          stockOutRecord.id,
          data.colorId,
          data.quantity,
          previousStock,
          newStock,
          data.movementType,
          data.referenceId || null,
          data.referenceType || null,
          data.reason || null,
          actualStockOutDate,
          data.notes || null,
          (/* @__PURE__ */ new Date()).getTime()
        );
      }
      console.log(`[Storage] Stock out recorded: ${data.colorId}, Type: ${data.movementType}, Qty: ${data.quantity}`);
      await this.updateStockMovementSummary(data.colorId, actualStockOutDate);
      this.detectChanges("colors");
    } catch (error) {
      console.error("[Storage] Error recording stock out:", error);
      throw error;
    }
  }
  async getStockOutHistory(filters) {
    try {
      const { sqliteDb: sqliteDb2 } = await Promise.resolve().then(() => (init_db(), db_exports));
      if (!sqliteDb2) return [];
      let query = "SELECT * FROM stock_out_history WHERE 1=1";
      const params = [];
      if (filters?.colorId) {
        query += " AND color_id = ?";
        params.push(filters.colorId);
      }
      if (filters?.movementType) {
        query += " AND movement_type = ?";
        params.push(filters.movementType);
      }
      if (filters?.startDate) {
        query += " AND stock_out_date >= ?";
        params.push(filters.startDate);
      }
      if (filters?.endDate) {
        query += " AND stock_out_date <= ?";
        params.push(filters.endDate);
      }
      query += " ORDER BY created_at DESC";
      return sqliteDb2.prepare(query).all(...params);
    } catch (error) {
      console.error("[Storage] Error fetching stock out history:", error);
      return [];
    }
  }
  // ============ NEW: CUSTOMER ACCOUNTS MANAGEMENT ============
  async createOrUpdateCustomerAccount(data) {
    try {
      const { sqliteDb: sqliteDb2 } = await Promise.resolve().then(() => (init_db(), db_exports));
      if (!sqliteDb2) return;
      const existingCustomer = sqliteDb2.prepare("SELECT id FROM customer_accounts WHERE customer_phone = ?").get(data.customerPhone);
      const timestamp = (/* @__PURE__ */ new Date()).getTime();
      if (existingCustomer) {
        const updates = ["updated_at = ?"];
        const values = [timestamp];
        if (data.customerName) {
          updates.push("customer_name = ?");
          values.push(data.customerName);
        }
        if (data.totalPurchased !== void 0) {
          updates.push("total_purchased = ?");
          values.push(data.totalPurchased);
        }
        if (data.totalPaid !== void 0) {
          updates.push("total_paid = ?");
          values.push(data.totalPaid);
        }
        if (data.currentBalance !== void 0) {
          updates.push("current_balance = ?");
          values.push(data.currentBalance);
        }
        if (data.notes) {
          updates.push("notes = ?");
          values.push(data.notes);
        }
        values.push(data.customerPhone);
        sqliteDb2.prepare(`UPDATE customer_accounts SET ${updates.join(", ")} WHERE customer_phone = ?`).run(...values);
      } else {
        sqliteDb2.prepare(`
            INSERT INTO customer_accounts (id, customer_phone, customer_name, total_purchased, total_paid, current_balance, last_transaction_date, account_status, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          `).run(
          crypto.randomUUID(),
          data.customerPhone,
          data.customerName || "Unknown",
          data.totalPurchased || "0",
          data.totalPaid || "0",
          data.currentBalance || "0",
          timestamp,
          "active",
          timestamp,
          timestamp
        );
      }
      console.log(`[Storage] Customer account updated: ${data.customerPhone}`);
    } catch (error) {
      console.error("[Storage] Error managing customer account:", error);
      throw error;
    }
  }
  async getCustomerAccount(customerPhone) {
    try {
      const { sqliteDb: sqliteDb2 } = await Promise.resolve().then(() => (init_db(), db_exports));
      if (!sqliteDb2) return null;
      return sqliteDb2.prepare("SELECT * FROM customer_accounts WHERE customer_phone = ?").get(customerPhone);
    } catch (error) {
      console.error("[Storage] Error fetching customer account:", error);
      return null;
    }
  }
  async updateCustomerBalance(customerPhone, newBalance) {
    try {
      await this.createOrUpdateCustomerAccount({
        customerPhone,
        customerName: "",
        // Keep existing
        currentBalance: newBalance
      });
    } catch (error) {
      console.error("[Storage] Error updating customer balance:", error);
      throw error;
    }
  }
  async getConsolidatedCustomerAccount(customerPhone) {
    try {
      const customerSales = await this.getSalesByCustomerPhone(customerPhone);
      if (customerSales.length === 0) {
        return null;
      }
      let totalAmount = 0;
      let totalPaid = 0;
      let paymentCount = 0;
      let lastPaymentDate = null;
      const billDates = [];
      customerSales.forEach((sale) => {
        totalAmount += Number.parseFloat(sale.totalAmount || "0");
        totalPaid += Number.parseFloat(sale.amountPaid || "0");
        const createdAt = sale.createdAt instanceof Date ? sale.createdAt : new Date(sale.createdAt);
        billDates.push(createdAt);
      });
      const paymentRecords = await this.getPaymentHistoryByCustomer(customerPhone);
      paymentCount = paymentRecords.length;
      if (paymentRecords.length > 0) {
        const latestPayment = paymentRecords.reduce((latest, current) => {
          const latestDate = latest.createdAt instanceof Date ? latest.createdAt : new Date(latest.createdAt);
          const currentDate = current.createdAt instanceof Date ? current.createdAt : new Date(current.createdAt);
          return currentDate > latestDate ? current : latest;
        }, paymentRecords[0]);
        lastPaymentDate = latestPayment.createdAt instanceof Date ? latestPayment.createdAt : new Date(latestPayment.createdAt);
      }
      let averageDaysToPayment = 0;
      if (paymentRecords.length > 0 && customerSales.length > 0 && billDates.length > 0) {
        const billTimestamps2 = billDates.map((d) => d.getTime());
        const oldestBill = new Date(Math.min(...billTimestamps2));
        const newestPayment = lastPaymentDate;
        const timeDiff = newestPayment.getTime() - oldestBill.getTime();
        if (timeDiff >= 0) {
          averageDaysToPayment = Math.ceil(timeDiff / (1e3 * 60 * 60 * 24));
        }
      }
      const currentOutstanding = totalAmount - totalPaid;
      const paymentStatus = currentOutstanding <= 0 ? "paid" : totalPaid > 0 ? "partial" : "unpaid";
      const billTimestamps = billDates.map((d) => d.getTime());
      return {
        customerPhone,
        customerName: customerSales[0].customerName,
        totalBills: customerSales.length,
        totalAmount,
        totalPaid,
        currentOutstanding,
        oldestBillDate: new Date(Math.min(...billTimestamps)),
        newestBillDate: new Date(Math.max(...billTimestamps)),
        billCount: customerSales.length,
        paymentCount,
        lastPaymentDate,
        averageDaysToPayment,
        paymentStatus
      };
    } catch (error) {
      console.error("[Storage] Error getting consolidated account:", error);
      throw error;
    }
  }
  async syncCustomerAccount(customerPhone) {
    try {
      const consolidatedData = await this.getConsolidatedCustomerAccount(customerPhone);
      if (!consolidatedData) {
        console.log(`[Storage] No sales found for customer ${customerPhone}, skipping sync`);
        return;
      }
      const existingAccount = await db.select().from(customerAccounts).where(eq(customerAccounts.customerPhone, customerPhone));
      if (existingAccount.length > 0) {
        await db.update(customerAccounts).set({
          customerName: consolidatedData.customerName,
          totalPurchased: consolidatedData.totalAmount.toString(),
          totalPaid: consolidatedData.totalPaid.toString(),
          currentBalance: consolidatedData.currentOutstanding.toString(),
          lastTransactionDate: Date.now(),
          accountStatus: consolidatedData.paymentStatus === "paid" ? "active" : "active",
          updatedAt: /* @__PURE__ */ new Date()
        }).where(eq(customerAccounts.customerPhone, customerPhone));
      } else {
        await db.insert(customerAccounts).values({
          id: crypto.randomUUID(),
          customerPhone,
          customerName: consolidatedData.customerName,
          totalPurchased: consolidatedData.totalAmount.toString(),
          totalPaid: consolidatedData.totalPaid.toString(),
          currentBalance: consolidatedData.currentOutstanding.toString(),
          lastTransactionDate: Date.now(),
          accountStatus: "active",
          createdAt: /* @__PURE__ */ new Date(),
          updatedAt: /* @__PURE__ */ new Date()
        });
      }
      this.detectChanges("customer_accounts");
    } catch (error) {
      console.error("[Storage] Error syncing customer account:", error);
      throw error;
    }
  }
  // NEW: STOCK MOVEMENT SUMMARY
  async updateStockMovementSummary(colorId, dateStr) {
    try {
      const { sqliteDb: sqliteDb2 } = await Promise.resolve().then(() => (init_db(), db_exports));
      if (!sqliteDb2) return;
      const [inHistory] = await db.select({
        totalIn: sql2`COALESCE(SUM(${stockInHistory.quantity}), 0)`
      }).from(stockInHistory).where(and(eq(stockInHistory.colorId, colorId), eq(stockInHistory.stockInDate, dateStr)));
      const outHistory = sqliteDb2.prepare(
        "SELECT COALESCE(SUM(quantity), 0) as totalOut FROM stock_out_history WHERE color_id = ? AND stock_out_date = ?"
      ).get(colorId, dateStr);
      const [color] = await db.select().from(colors).where(eq(colors.id, colorId));
      if (!color) return;
      const prevDateObj = new Date(dateStr.split("-").reverse().join("-"));
      prevDateObj.setDate(prevDateObj.getDate() - 1);
      const prevDateStr = this.formatDateToDDMMYYYY(prevDateObj);
      const prevSummary = sqliteDb2.prepare("SELECT closing_stock FROM stock_movement_summary WHERE color_id = ? AND date_summary = ?").get(colorId, prevDateStr);
      const openingStock = prevSummary?.closing_stock || color.stockQuantity;
      const closingStock = openingStock + (inHistory?.totalIn || 0) - (outHistory?.totalOut || 0);
      const existingSummary = sqliteDb2.prepare("SELECT id FROM stock_movement_summary WHERE color_id = ? AND date_summary = ?").get(colorId, dateStr);
      if (existingSummary) {
        sqliteDb2.prepare(`
            UPDATE stock_movement_summary 
            SET opening_stock = ?, total_inward = ?, total_outward = ?, closing_stock = ?, last_updated = ?
            WHERE color_id = ? AND date_summary = ?
          `).run(
          openingStock,
          inHistory?.totalIn || 0,
          outHistory?.totalOut || 0,
          closingStock,
          (/* @__PURE__ */ new Date()).getTime(),
          colorId,
          dateStr
        );
      } else {
        sqliteDb2.prepare(`
            INSERT INTO stock_movement_summary (id, color_id, date_summary, opening_stock, total_inward, total_outward, closing_stock, last_updated)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
          `).run(
          crypto.randomUUID(),
          colorId,
          dateStr,
          openingStock,
          inHistory?.totalIn || 0,
          outHistory?.totalOut || 0,
          closingStock,
          (/* @__PURE__ */ new Date()).getTime()
        );
      }
      console.log(`[Storage] Stock movement summary updated: ${colorId} on ${dateStr}`);
    } catch (error) {
      console.error("[Storage] Error updating stock movement summary:", error);
    }
  }
  async getStockMovementSummary(colorId, dateStr) {
    try {
      const { sqliteDb: sqliteDb2 } = await Promise.resolve().then(() => (init_db(), db_exports));
      if (!sqliteDb2) return [];
      if (dateStr) {
        return sqliteDb2.prepare(
          "SELECT * FROM stock_movement_summary WHERE color_id = ? AND date_summary = ? ORDER BY date_summary DESC"
        ).all(colorId, dateStr);
      } else {
        return sqliteDb2.prepare("SELECT * FROM stock_movement_summary WHERE color_id = ? ORDER BY date_summary DESC LIMIT 30").all(colorId);
      }
    } catch (error) {
      console.error("[Storage] Error fetching stock movement summary:", error);
      return [];
    }
  }
  // ============ NEW: SYNC STOCK AND BALANCE ============
  async syncStockAndBalance() {
    try {
      let stockUpdated = 0;
      let balancesUpdated = 0;
      const allSales = await this.getSalesWithItems();
      for (const sale of allSales) {
        const totalAmount = Number(sale.totalAmount);
        const amountPaid = Number(sale.amountPaid);
        const currentBalance = Math.max(0, totalAmount - amountPaid);
        await this.createOrUpdateCustomerAccount({
          customerPhone: sale.customerPhone,
          customerName: sale.customerName,
          totalPurchased: String(totalAmount),
          totalPaid: String(amountPaid),
          currentBalance: String(currentBalance)
        });
        balancesUpdated++;
      }
      const { sqliteDb: sqliteDb2 } = await Promise.resolve().then(() => (init_db(), db_exports));
      if (sqliteDb2) {
        const allColors = await this.getColors();
        for (const color of allColors) {
          const inTotal = sqliteDb2.prepare("SELECT COALESCE(SUM(quantity), 0) as total FROM stock_in_history WHERE color_id = ?").get(color.id);
          const outTotal = sqliteDb2.prepare("SELECT COALESCE(SUM(quantity), 0) as total FROM stock_out_history WHERE color_id = ?").get(color.id);
          const calculatedStock = (inTotal?.total || 0) - (outTotal?.total || 0);
          if (calculatedStock !== color.stockQuantity) {
            console.log(
              `[Storage] Stock mismatch for ${color.colorName}: Stored=${color.stockQuantity}, Calculated=${calculatedStock}`
            );
            await db.update(colors).set({ stockQuantity: calculatedStock }).where(eq(colors.id, color.id));
            stockUpdated++;
          }
        }
      }
      console.log(`[Storage] Sync completed: ${stockUpdated} stocks updated, ${balancesUpdated} balances synced`);
      return { stockUpdated, balancesUpdated };
    } catch (error) {
      console.error("[Storage] Error syncing stock and balance:", error);
      throw error;
    }
  }
  // Cloud Sync Upserts - FIXED: ExtendedSale support
  async upsertProduct(data) {
    const existing = await db.select().from(products).where(eq(products.id, data.id));
    if (existing.length > 0) {
      await db.update(products).set({
        company: data.company,
        productName: data.productName
      }).where(eq(products.id, data.id));
    } else {
      await db.insert(products).values(data);
    }
  }
  async upsertVariant(data) {
    const existing = await db.select().from(variants).where(eq(variants.id, data.id));
    if (existing.length > 0) {
      await db.update(variants).set({
        productId: data.productId,
        packingSize: data.packingSize,
        rate: data.rate
      }).where(eq(variants.id, data.id));
    } else {
      await db.insert(variants).values(data);
    }
  }
  async upsertColor(data) {
    const existing = await db.select().from(colors).where(eq(colors.id, data.id));
    if (existing.length > 0) {
      await db.update(colors).set({
        variantId: data.variantId,
        colorName: data.colorName,
        colorCode: data.colorCode,
        stockQuantity: data.stockQuantity,
        rateOverride: data.rateOverride
      }).where(eq(colors.id, data.id));
    } else {
      await db.insert(colors).values(data);
    }
  }
  async upsertSale(data) {
    const existing = await db.select().from(sales).where(eq(sales.id, data.id));
    if (existing.length > 0) {
      await db.update(sales).set({
        customerName: data.customerName,
        customerPhone: data.customerPhone,
        totalAmount: data.totalAmount,
        amountPaid: data.amountPaid,
        paymentStatus: data.paymentStatus,
        dueDate: data.dueDate,
        isManualBalance: data.isManualBalance,
        notes: data.notes
      }).where(eq(sales.id, data.id));
    } else {
      await db.insert(sales).values(data);
    }
  }
  async upsertSaleItem(data) {
    const existing = await db.select().from(saleItems).where(eq(saleItems.id, data.id));
    if (existing.length > 0) {
      await db.update(saleItems).set({
        saleId: data.saleId,
        colorId: data.colorId,
        quantity: data.quantity,
        rate: data.rate,
        subtotal: data.subtotal,
        quantityReturned: data.quantityReturned
        // Keep quantityReturned during upsert
      }).where(eq(saleItems.id, data.id));
    } else {
      await db.insert(saleItems).values(data);
    }
  }
  async upsertStockInHistory(data) {
    const existing = await db.select().from(stockInHistory).where(eq(stockInHistory.id, data.id));
    if (existing.length > 0) {
      await db.update(stockInHistory).set({
        colorId: data.colorId,
        quantity: data.quantity,
        previousStock: data.previousStock,
        newStock: data.newStock,
        stockInDate: data.stockInDate,
        notes: data.notes
      }).where(eq(stockInHistory.id, data.id));
    } else {
      await db.insert(stockInHistory).values(data);
    }
  }
  async upsertPaymentHistory(data) {
    const existing = await db.select().from(paymentHistory).where(eq(paymentHistory.id, data.id));
    if (existing.length > 0) {
      await db.update(paymentHistory).set({
        saleId: data.saleId,
        customerPhone: data.customerPhone,
        amount: data.amount,
        previousBalance: data.previousBalance,
        newBalance: data.newBalance,
        paymentMethod: data.paymentMethod,
        notes: data.notes
      }).where(eq(paymentHistory.id, data.id));
    } else {
      await db.insert(paymentHistory).values(data);
    }
  }
  async upsertReturn(data) {
    const existing = await db.select().from(returns).where(eq(returns.id, data.id));
    if (existing.length > 0) {
      await db.update(returns).set({
        saleId: data.saleId,
        customerName: data.customerName,
        customerPhone: data.customerPhone,
        returnType: data.returnType,
        totalRefund: data.totalRefund,
        reason: data.reason,
        status: data.status
      }).where(eq(returns.id, data.id));
    } else {
      await db.insert(returns).values(data);
    }
  }
  async upsertReturnItem(data) {
    const existing = await db.select().from(returnItems).where(eq(returnItems.id, data.id));
    if (existing.length > 0) {
      await db.update(returnItems).set({
        returnId: data.returnId,
        colorId: data.colorId,
        saleItemId: data.saleItemId,
        quantity: data.quantity,
        rate: data.rate,
        subtotal: data.subtotal,
        stockRestored: data.stockRestored
      }).where(eq(returnItems.id, data.id));
    } else {
      await db.insert(returnItems).values(data);
    }
  }
  // ================== SOFTWARE LICENSE MANAGEMENT ==================
  async getSoftwareLicenses() {
    return await db.select().from(softwareLicenses).orderBy(desc(softwareLicenses.createdAt));
  }
  async getSoftwareLicense(deviceId) {
    const result = await db.select().from(softwareLicenses).where(eq(softwareLicenses.deviceId, deviceId));
    return result[0];
  }
  async createOrUpdateSoftwareLicense(data) {
    const existing = await this.getSoftwareLicense(data.deviceId);
    if (existing) {
      const [updated] = await db.update(softwareLicenses).set({
        ...data,
        updatedAt: /* @__PURE__ */ new Date()
      }).where(eq(softwareLicenses.deviceId, data.deviceId)).returning();
      return updated;
    } else {
      const [created] = await db.insert(softwareLicenses).values(data).returning();
      return created;
    }
  }
  async updateSoftwareLicense(deviceId, data) {
    const existing = await this.getSoftwareLicense(deviceId);
    if (!existing) return null;
    const [updated] = await db.update(softwareLicenses).set({
      ...data,
      updatedAt: /* @__PURE__ */ new Date()
    }).where(eq(softwareLicenses.deviceId, deviceId)).returning();
    return updated;
  }
  async blockSoftwareLicense(deviceId, reason, blockedBy) {
    const existing = await this.getSoftwareLicense(deviceId);
    if (!existing) return null;
    const previousStatus = existing.status;
    const [updated] = await db.update(softwareLicenses).set({
      status: "blocked",
      blockedReason: reason,
      blockedAt: /* @__PURE__ */ new Date(),
      blockedBy: blockedBy || "admin",
      updatedAt: /* @__PURE__ */ new Date()
    }).where(eq(softwareLicenses.deviceId, deviceId)).returning();
    await this.recordLicenseAudit({
      deviceId,
      action: "block",
      reason,
      performedBy: blockedBy || "admin",
      previousStatus,
      newStatus: "blocked"
    });
    return updated;
  }
  async unblockSoftwareLicense(deviceId) {
    const existing = await this.getSoftwareLicense(deviceId);
    if (!existing) return null;
    const previousStatus = existing.status;
    const [updated] = await db.update(softwareLicenses).set({
      status: "active",
      blockedReason: null,
      blockedAt: null,
      blockedBy: null,
      updatedAt: /* @__PURE__ */ new Date()
    }).where(eq(softwareLicenses.deviceId, deviceId)).returning();
    await this.recordLicenseAudit({
      deviceId,
      action: "unblock",
      reason: "Unblocked by admin",
      performedBy: "admin",
      previousStatus,
      newStatus: "active"
    });
    return updated;
  }
  async recordLicenseAudit(data) {
    const [created] = await db.insert(licenseAuditLog).values(data).returning();
    return created;
  }
  async getLicenseAuditLog(deviceId) {
    if (deviceId) {
      return await db.select().from(licenseAuditLog).where(eq(licenseAuditLog.deviceId, deviceId)).orderBy(desc(licenseAuditLog.createdAt));
    }
    return await db.select().from(licenseAuditLog).orderBy(desc(licenseAuditLog.createdAt));
  }
  async setAutoBlockDate(deviceId, autoBlockDate) {
    const existing = await this.getSoftwareLicense(deviceId);
    if (!existing) return null;
    const [updated] = await db.update(softwareLicenses).set({
      autoBlockDate,
      updatedAt: /* @__PURE__ */ new Date()
    }).where(eq(softwareLicenses.deviceId, deviceId)).returning();
    await this.recordLicenseAudit({
      deviceId,
      action: autoBlockDate ? "set_auto_block" : "clear_auto_block",
      reason: autoBlockDate ? `Auto-block date set to ${autoBlockDate}` : "Auto-block date cleared",
      performedBy: "admin",
      previousStatus: existing.status,
      newStatus: existing.status
    });
    return updated;
  }
  async checkAndApplyAutoBlocks() {
    const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
    const licenses = await this.getSoftwareLicenses();
    const blocked = [];
    for (const license of licenses) {
      if (license.status === "active" && license.autoBlockDate && license.autoBlockDate <= today) {
        await this.blockSoftwareLicense(
          license.deviceId,
          `Auto-blocked: License expired on ${license.autoBlockDate}`,
          "auto_system"
        );
        blocked.push(license.deviceId);
      }
    }
    return { blocked };
  }
};
var storage = new DatabaseStorage();

// server/permissions.ts
var permsCache = null;
var CACHE_TTL_MS = 1e4;
function mapSettingsToPerms(s) {
  return {
    "stock:edit": s?.permStockEdit ?? true,
    "stock:delete": s?.permStockDelete ?? true,
    "stockHistory:delete": s?.permStockHistoryDelete ?? true,
    "sales:edit": s?.permSalesEdit ?? true,
    "sales:delete": s?.permSalesDelete ?? true,
    "payment:edit": s?.permPaymentEdit ?? true,
    "payment:delete": s?.permPaymentDelete ?? true
  };
}
async function getPermsCached() {
  const now = Date.now();
  if (permsCache && now - permsCache.loadedAt < CACHE_TTL_MS) {
    return permsCache.perms;
  }
  const settings2 = await storage.getSettings();
  const perms = mapSettingsToPerms(settings2);
  permsCache = { perms, loadedAt: now };
  return perms;
}
function requirePerm(...requiredPerms) {
  return async (req, res, next) => {
    try {
      const perms = await getPermsCached();
      for (const perm of requiredPerms) {
        if (!perms[perm]) {
          return res.status(403).json({
            error: "Forbidden",
            code: "PERMISSION_DENIED",
            permission: perm,
            message: `You do not have permission to perform this action. Required: ${perm}`
          });
        }
      }
      next();
    } catch (error) {
      console.error("[Permissions] Error checking permissions:", error);
      next(error);
    }
  };
}

// server/routes.ts
init_schema();
import { z as z2 } from "zod";
import crypto5 from "crypto";
var pinAttempts = /* @__PURE__ */ new Map();
var MAX_PIN_ATTEMPTS = 5;
var LOCKOUT_DURATION = 15 * 60 * 1e3;
function checkPinRateLimit(ip) {
  const now = Date.now();
  const attempt = pinAttempts.get(ip);
  if (!attempt) {
    pinAttempts.set(ip, { count: 1, lastAttempt: now });
    return { allowed: true, remainingAttempts: MAX_PIN_ATTEMPTS - 1 };
  }
  if (attempt.count >= MAX_PIN_ATTEMPTS) {
    const timeSinceLast = now - attempt.lastAttempt;
    if (timeSinceLast < LOCKOUT_DURATION) {
      const lockoutTime = Math.ceil((LOCKOUT_DURATION - timeSinceLast) / 1e3 / 60);
      return { allowed: false, lockoutTime };
    }
    pinAttempts.set(ip, { count: 1, lastAttempt: now });
    return { allowed: true, remainingAttempts: MAX_PIN_ATTEMPTS - 1 };
  }
  attempt.count++;
  attempt.lastAttempt = now;
  return { allowed: true, remainingAttempts: MAX_PIN_ATTEMPTS - attempt.count };
}
function resetPinAttempts(ip) {
  pinAttempts.delete(ip);
}
var cleanupInterval = null;
function startPinCleanup() {
  if (cleanupInterval) return;
  cleanupInterval = setInterval(() => {
    const now = Date.now();
    for (const [ip, attempt] of pinAttempts.entries()) {
      if (now - attempt.lastAttempt > LOCKOUT_DURATION) {
        pinAttempts.delete(ip);
      }
    }
  }, 60 * 60 * 1e3);
}
var cache = {
  settings: null,
  products: null,
  variants: null,
  colors: null
};
var CACHE_TTL = {
  settings: 6e4,
  // 1 minute for settings
  products: 3e4,
  // 30 seconds for products
  variants: 3e4,
  // 30 seconds for variants
  colors: 3e4
  // 30 seconds for colors
};
function getCached(key) {
  const entry = cache[key];
  if (!entry) return null;
  if (Date.now() - entry.timestamp > entry.ttl) {
    cache[key] = null;
    return null;
  }
  return entry.data;
}
function setCache(key, data, ttl) {
  cache[key] = { data, timestamp: Date.now(), ttl };
}
function invalidateCache(key) {
  if (key) {
    cache[key] = null;
  } else {
    cache.settings = null;
    cache.products = null;
    cache.variants = null;
    cache.colors = null;
  }
}
function invalidateInventoryCache() {
  cache.products = null;
  cache.variants = null;
  cache.colors = null;
}
async function registerRoutes(app2) {
  startPinCleanup();
  app2.get("/api/products", async (_req, res) => {
    try {
      const cached = getCached("products");
      if (cached) {
        return res.json(cached);
      }
      const products2 = await storage.getProducts();
      setCache("products", products2, CACHE_TTL.products);
      res.json(products2);
    } catch (error) {
      console.error("Error fetching products:", error);
      res.status(500).json({ error: "Failed to fetch products" });
    }
  });
  app2.post("/api/products", requirePerm("stock:edit"), async (req, res) => {
    try {
      const validated = insertProductSchema.parse(req.body);
      const product = await storage.createProduct(validated);
      invalidateInventoryCache();
      res.json(product);
    } catch (error) {
      if (error instanceof z2.ZodError) {
        res.status(400).json({ error: "Invalid product data", details: error.errors });
      } else {
        console.error("Error creating product:", error);
        res.status(500).json({ error: "Failed to create product" });
      }
    }
  });
  app2.patch("/api/products/:id", requirePerm("stock:edit"), async (req, res) => {
    try {
      const { company, productName } = req.body;
      if (!company || !productName) {
        res.status(400).json({ error: "Company and product name are required" });
        return;
      }
      const product = await storage.updateProduct(req.params.id, { company, productName });
      invalidateInventoryCache();
      res.json(product);
    } catch (error) {
      console.error("Error updating product:", error);
      res.status(500).json({ error: "Failed to update product" });
    }
  });
  app2.delete("/api/products/:id", requirePerm("stock:delete"), async (req, res) => {
    try {
      await storage.deleteProduct(req.params.id);
      invalidateInventoryCache();
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting product:", error);
      res.status(500).json({ error: "Failed to delete product" });
    }
  });
  app2.get("/api/variants", async (_req, res) => {
    try {
      const cached = getCached("variants");
      if (cached) {
        return res.json(cached);
      }
      const variants2 = await storage.getVariants();
      setCache("variants", variants2, CACHE_TTL.variants);
      res.json(variants2);
    } catch (error) {
      console.error("Error fetching variants:", error);
      res.status(500).json({ error: "Failed to fetch variants" });
    }
  });
  app2.post("/api/variants", requirePerm("stock:edit"), async (req, res) => {
    try {
      const validated = insertVariantSchema.parse(req.body);
      const variant = await storage.createVariant(validated);
      invalidateInventoryCache();
      res.json(variant);
    } catch (error) {
      if (error instanceof z2.ZodError) {
        res.status(400).json({ error: "Invalid variant data", details: error.errors });
      } else {
        console.error("Error creating variant:", error);
        res.status(500).json({ error: "Failed to create variant" });
      }
    }
  });
  app2.patch("/api/variants/:id", requirePerm("stock:edit"), async (req, res) => {
    try {
      const { productId, packingSize, rate } = req.body;
      if (!productId || !packingSize || rate === void 0) {
        res.status(400).json({ error: "Product, packing size, and rate are required" });
        return;
      }
      const variant = await storage.updateVariant(req.params.id, {
        productId,
        packingSize,
        rate: Number.parseFloat(rate)
      });
      invalidateInventoryCache();
      res.json(variant);
    } catch (error) {
      console.error("Error updating variant:", error);
      res.status(500).json({ error: "Failed to update variant" });
    }
  });
  app2.patch("/api/variants/:id/rate", requirePerm("stock:edit"), async (req, res) => {
    try {
      const { rate } = req.body;
      if (typeof rate !== "number" || rate <= 0) {
        res.status(400).json({ error: "Invalid rate" });
        return;
      }
      const variant = await storage.updateVariantRate(req.params.id, rate);
      invalidateInventoryCache();
      res.json(variant);
    } catch (error) {
      console.error("Error updating variant rate:", error);
      res.status(500).json({ error: "Failed to update variant rate" });
    }
  });
  app2.delete("/api/variants/:id", requirePerm("stock:delete"), async (req, res) => {
    try {
      await storage.deleteVariant(req.params.id);
      invalidateInventoryCache();
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting variant:", error);
      res.status(500).json({ error: "Failed to delete variant" });
    }
  });
  app2.get("/api/colors", async (_req, res) => {
    try {
      const cached = getCached("colors");
      if (cached) {
        return res.json(cached);
      }
      const colors2 = await storage.getColors();
      setCache("colors", colors2, CACHE_TTL.colors);
      res.json(colors2);
    } catch (error) {
      console.error("Error fetching colors:", error);
      res.status(500).json({ error: "Failed to fetch colors" });
    }
  });
  app2.post("/api/colors", requirePerm("stock:edit"), async (req, res) => {
    try {
      const validated = insertColorSchema.parse(req.body);
      validated.colorCode = validated.colorCode.trim().toUpperCase();
      const color = await storage.createColor(validated);
      invalidateCache("colors");
      res.json(color);
    } catch (error) {
      if (error instanceof z2.ZodError) {
        res.status(400).json({ error: "Invalid color data", details: error.errors });
      } else {
        console.error("Error creating color:", error);
        res.status(500).json({ error: "Failed to create color" });
      }
    }
  });
  app2.patch("/api/colors/:id", requirePerm("stock:edit"), async (req, res) => {
    try {
      const { colorName, colorCode, stockQuantity } = req.body;
      if (!colorName || !colorCode || stockQuantity === void 0) {
        res.status(400).json({ error: "Color name, code, and stock quantity are required" });
        return;
      }
      const normalizedCode = colorCode.trim().toUpperCase();
      const color = await storage.updateColor(req.params.id, {
        colorName: colorName.trim(),
        colorCode: normalizedCode,
        stockQuantity: Number.parseInt(stockQuantity)
      });
      invalidateCache("colors");
      res.json(color);
    } catch (error) {
      console.error("Error updating color:", error);
      res.status(500).json({ error: "Failed to update color" });
    }
  });
  app2.patch("/api/colors/:id/stock", requirePerm("stock:edit"), async (req, res) => {
    try {
      const { stockQuantity } = req.body;
      if (typeof stockQuantity !== "number" || stockQuantity < 0) {
        res.status(400).json({ error: "Invalid stock quantity" });
        return;
      }
      const color = await storage.updateColorStock(req.params.id, stockQuantity);
      invalidateCache("colors");
      res.json(color);
    } catch (error) {
      console.error("Error updating color stock:", error);
      res.status(500).json({ error: "Failed to update color stock" });
    }
  });
  app2.patch("/api/colors/:id/rate-override", requirePerm("stock:edit"), async (req, res) => {
    try {
      const { rateOverride } = req.body;
      if (rateOverride !== null && (typeof rateOverride !== "number" || rateOverride < 0)) {
        res.status(400).json({ error: "Invalid rate override" });
        return;
      }
      const color = await storage.updateColorRateOverride(req.params.id, rateOverride);
      invalidateCache("colors");
      res.json(color);
    } catch (error) {
      console.error("Error updating color rate override:", error);
      res.status(500).json({ error: "Failed to update color rate override" });
    }
  });
  app2.post("/api/colors/:id/stock-in", requirePerm("stock:edit"), async (req, res) => {
    try {
      const { quantity, notes, stockInDate } = req.body;
      const colorId = req.params.id;
      console.log(
        `[API] Stock in request: Color ${colorId}, Quantity: ${quantity}, Notes: ${notes}, Date: ${stockInDate}`
      );
      if (typeof quantity !== "number" || quantity <= 0) {
        res.status(400).json({
          error: "Invalid quantity",
          details: "Quantity must be a positive number"
        });
        return;
      }
      if (!colorId || colorId === "undefined" || colorId === "null") {
        res.status(400).json({
          error: "Invalid color ID",
          details: "Color ID is required and must be valid"
        });
        return;
      }
      if (stockInDate && !/^\d{2}-\d{2}-\d{4}$/.test(stockInDate)) {
        res.status(400).json({
          error: "Invalid date format",
          details: "Stock in date must be in DD-MM-YYYY format"
        });
        return;
      }
      console.log(`[API] Processing stock in for color: ${colorId}`);
      const color = await storage.stockIn(colorId, quantity, notes, stockInDate);
      if (!color) {
        res.status(404).json({
          error: "Color not found",
          details: `No color found with ID: ${colorId}`
        });
        return;
      }
      invalidateCache("colors");
      console.log(`[API] Stock in successful: ${color.colorName} - New stock: ${color.stockQuantity}`);
      res.json({
        ...color,
        message: `Successfully added ${quantity} units to ${color.colorName}`
      });
    } catch (error) {
      console.error("[API] Error adding stock:", error);
      const errorMessage = "Failed to add stock";
      const errorDetails = error instanceof Error ? error.message : "Unknown error";
      if (errorDetails.includes("not found")) {
        res.status(404).json({
          error: "Color not found",
          details: errorDetails
        });
      } else {
        res.status(500).json({
          error: errorMessage,
          details: errorDetails
        });
      }
    }
  });
  app2.delete("/api/colors/:id", requirePerm("stock:delete"), async (req, res) => {
    try {
      await storage.deleteColor(req.params.id);
      invalidateCache("colors");
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting color:", error);
      res.status(500).json({ error: "Failed to delete color" });
    }
  });
  app2.get("/api/stock-in/history", async (_req, res) => {
    try {
      console.log("[API] Fetching stock in history");
      const history = await storage.getStockInHistory();
      console.log(`[API] Returning ${history.length} history records`);
      res.json(history);
    } catch (error) {
      console.error("[API] Error fetching stock in history:", error);
      res.json([]);
    }
  });
  app2.get("/api/stock-in/history/paginated", async (req, res) => {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 100;
      const result = await storage.getStockInHistoryPaginated({ page, limit });
      res.json(result);
    } catch (error) {
      console.error("Error fetching paginated stock history:", error);
      res.status(500).json({ error: "Failed to fetch paginated stock history" });
    }
  });
  app2.get("/api/stock-in/history/filtered", async (req, res) => {
    try {
      const { startDate, endDate, company, product, colorCode, colorName } = req.query;
      console.log("[API] Fetching filtered stock history with filters:", {
        startDate,
        endDate,
        company,
        product,
        colorCode,
        colorName
      });
      const filters = {};
      if (startDate && startDate !== "null" && startDate !== "undefined") {
        filters.startDate = new Date(startDate);
      }
      if (endDate && endDate !== "null" && endDate !== "undefined") {
        filters.endDate = new Date(endDate);
        filters.endDate.setHours(23, 59, 59, 999);
      }
      if (company && company !== "all" && company !== "null" && company !== "undefined") {
        filters.company = company;
      }
      if (product && product !== "all" && product !== "null" && product !== "undefined") {
        filters.product = product;
      }
      if (colorCode && colorCode !== "null" && colorCode !== "undefined") {
        filters.colorCode = colorCode;
      }
      if (colorName && colorName !== "null" && colorName !== "undefined") {
        filters.colorName = colorName;
      }
      const history = await storage.getFilteredStockInHistory(filters);
      console.log(`[API] Returning ${history.length} filtered history records`);
      res.json(history);
    } catch (error) {
      console.error("[API] Error fetching filtered stock history:", error);
      res.status(500).json({ error: "Failed to fetch filtered stock history" });
    }
  });
  app2.delete("/api/stock-in/history/:id", requirePerm("stockHistory:delete"), async (req, res) => {
    try {
      const { id } = req.params;
      console.log(`[API] Deleting stock history record: ${id}`);
      await storage.deleteStockInHistory(id);
      res.json({ success: true, message: "Stock history record deleted successfully" });
    } catch (error) {
      console.error("[API] Error deleting stock history:", error);
      res.status(500).json({ error: "Failed to delete stock history record" });
    }
  });
  app2.patch("/api/stock-in/history/:id", requirePerm("stock:edit"), async (req, res) => {
    try {
      const { id } = req.params;
      const { quantity, notes, stockInDate } = req.body;
      console.log(`[API] Updating stock history record: ${id}`, { quantity, notes, stockInDate });
      if (quantity !== void 0 && (typeof quantity !== "number" || quantity <= 0)) {
        res.status(400).json({ error: "Invalid quantity" });
        return;
      }
      if (stockInDate && !/^\d{2}-\d{2}-\d{4}$/.test(stockInDate)) {
        res.status(400).json({
          error: "Invalid date format",
          details: "Stock in date must be in DD-MM-YYYY format"
        });
        return;
      }
      const updatedRecord = await storage.updateStockInHistory(id, { quantity, notes, stockInDate });
      res.json(updatedRecord);
    } catch (error) {
      console.error("[API] Error updating stock history:", error);
      res.status(500).json({ error: "Failed to update stock history record" });
    }
  });
  app2.get("/api/stock-out/history", async (_req, res) => {
    try {
      console.log("[API] Fetching stock out history (sold items)");
      const allSales = await storage.getSales();
      const allColors = await storage.getColors();
      const colorMap = new Map(allColors.map((c) => [c.id, c]));
      const stockOutHistory = [];
      for (const sale of allSales) {
        if (sale.isManualBalance) continue;
        const saleItems2 = await storage.getSaleItems(sale.id);
        for (const item of saleItems2) {
          const color = colorMap.get(item.colorId);
          if (color) {
            stockOutHistory.push({
              id: item.id,
              saleId: sale.id,
              colorId: item.colorId,
              quantity: item.quantity,
              rate: item.rate,
              subtotal: item.subtotal,
              color,
              soldAt: sale.createdAt,
              customerName: sale.customerName,
              customerPhone: sale.customerPhone
            });
          }
        }
      }
      stockOutHistory.sort((a, b) => new Date(b.soldAt).getTime() - new Date(a.soldAt).getTime());
      console.log(`[API] Returning ${stockOutHistory.length} stock out records`);
      res.json(stockOutHistory);
    } catch (error) {
      console.error("[API] Error fetching stock out history:", error);
      res.json([]);
    }
  });
  app2.get("/api/payment-history", async (_req, res) => {
    try {
      const history = await storage.getAllPaymentHistory();
      res.json(history);
    } catch (error) {
      console.error("Error fetching all payment history:", error);
      res.status(500).json({ error: "Failed to fetch payment history" });
    }
  });
  app2.get("/api/payment-history/paginated", async (req, res) => {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 100;
      const result = await storage.getAllPaymentHistoryPaginated({ page, limit });
      res.json(result);
    } catch (error) {
      console.error("Error fetching paginated payment history:", error);
      res.status(500).json({ error: "Failed to fetch paginated payment history" });
    }
  });
  app2.get("/api/payment-history/customer/:phone", async (req, res) => {
    try {
      const history = await storage.getPaymentHistoryByCustomer(req.params.phone);
      res.json(history);
    } catch (error) {
      console.error("Error fetching payment history:", error);
      res.status(500).json({ error: "Failed to fetch payment history" });
    }
  });
  app2.get("/api/payment-history/sale/:saleId", async (req, res) => {
    try {
      const history = await storage.getPaymentHistoryBySale(req.params.saleId);
      res.json(history);
    } catch (error) {
      console.error("Error fetching payment history:", error);
      res.status(500).json({ error: "Failed to fetch payment history" });
    }
  });
  app2.post("/api/payment-history", async (req, res) => {
    try {
      const validated = insertPaymentHistorySchema.parse(req.body);
      const paymentHistory2 = await storage.recordPaymentHistory({
        saleId: validated.saleId,
        customerPhone: validated.customerPhone,
        amount: Number.parseFloat(validated.amount),
        previousBalance: Number.parseFloat(validated.previousBalance),
        newBalance: Number.parseFloat(validated.newBalance),
        paymentMethod: validated.paymentMethod,
        notes: validated.notes ?? void 0
      });
      res.json(paymentHistory2);
    } catch (error) {
      if (error instanceof z2.ZodError) {
        res.status(400).json({ error: "Invalid payment history data", details: error.errors });
      } else {
        console.error("Error creating payment history:", error);
        res.status(500).json({ error: "Failed to create payment history" });
      }
    }
  });
  app2.patch("/api/payment-history/:id", requirePerm("payment:edit"), async (req, res) => {
    try {
      const { id } = req.params;
      const { amount, paymentMethod, notes } = req.body;
      const updated = await storage.updatePaymentHistory(id, {
        amount: amount !== void 0 ? Number.parseFloat(amount) : void 0,
        paymentMethod,
        notes
      });
      if (!updated) {
        res.status(404).json({ error: "Payment record not found" });
        return;
      }
      res.json(updated);
    } catch (error) {
      console.error("Error updating payment history:", error);
      res.status(500).json({ error: "Failed to update payment history" });
    }
  });
  app2.delete("/api/payment-history/:id", requirePerm("payment:delete"), async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deletePaymentHistory(id);
      if (!deleted) {
        res.status(404).json({ error: "Payment record not found" });
        return;
      }
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting payment history:", error);
      res.status(500).json({ error: "Failed to delete payment history" });
    }
  });
  app2.get("/api/customer/:phone/notes", async (req, res) => {
    try {
      const { phone } = req.params;
      const sales2 = await storage.getSales();
      const customerNotes = sales2.filter((sale) => sale.customerPhone === phone && sale.isManualBalance && sale.notes).map((sale) => ({
        id: sale.id,
        saleId: sale.id,
        note: sale.notes,
        createdBy: "System",
        createdAt: sale.createdAt
      }));
      res.json(customerNotes);
    } catch (error) {
      console.error("Error fetching customer notes:", error);
      res.status(500).json({ error: "Failed to fetch customer notes" });
    }
  });
  app2.post("/api/customer/:phone/notes", async (req, res) => {
    try {
      const { phone } = req.params;
      const { note } = req.body;
      if (!note) {
        res.status(400).json({ error: "Note is required" });
        return;
      }
      const sales2 = await storage.getSales();
      const customerSale = sales2.find((sale2) => sale2.customerPhone === phone);
      const customerName = customerSale?.customerName || "Customer";
      const sale = await storage.createManualBalance({
        customerName,
        customerPhone: phone,
        totalAmount: "0",
        dueDate: null,
        notes: note
      });
      res.json({
        success: true,
        note: {
          id: sale.id,
          saleId: sale.id,
          note: sale.notes,
          createdBy: "System",
          createdAt: sale.createdAt
        }
      });
    } catch (error) {
      console.error("Error adding customer note:", error);
      res.status(500).json({ error: "Failed to add customer note" });
    }
  });
  app2.get("/api/sales", async (_req, res) => {
    try {
      const sales2 = await storage.getSalesWithItems();
      res.json(sales2);
    } catch (error) {
      console.error("Error fetching sales:", error);
      res.status(500).json({ error: "Failed to fetch sales" });
    }
  });
  app2.get("/api/sales/paginated", async (req, res) => {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 100;
      const result = await storage.getSalesPaginated({ page, limit });
      res.json(result);
    } catch (error) {
      console.error("Error fetching paginated sales:", error);
      res.status(500).json({ error: "Failed to fetch paginated sales" });
    }
  });
  app2.get("/api/sales/unpaid", async (_req, res) => {
    try {
      console.log("[API] Fetching unpaid sales");
      const unpaidSales = await storage.getUnpaidSales();
      console.log(`[API] Found ${unpaidSales.length} unpaid sales`);
      res.json(unpaidSales);
    } catch (error) {
      console.error("[API] Error fetching unpaid sales:", error);
      res.status(500).json({ error: "Failed to fetch unpaid sales" });
    }
  });
  app2.get("/api/sales/unpaid/paginated", async (req, res) => {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 100;
      const result = await storage.getUnpaidSalesPaginated({ page, limit });
      res.json(result);
    } catch (error) {
      console.error("Error fetching paginated unpaid sales:", error);
      res.status(500).json({ error: "Failed to fetch paginated unpaid sales" });
    }
  });
  app2.get("/api/sales/customer/:phone", async (req, res) => {
    try {
      const sales2 = await storage.getSalesByCustomerPhone(req.params.phone);
      res.json(sales2);
    } catch (error) {
      console.error("Error fetching customer sales:", error);
      res.status(500).json({ error: "Failed to fetch customer sales" });
    }
  });
  app2.get("/api/customer/:phone/purchase-history", async (req, res) => {
    try {
      const { phone } = req.params;
      console.log(`[API] Fetching purchase history for customer: ${phone}`);
      const purchaseHistory = await storage.getCustomerPurchaseHistory(phone);
      res.json(purchaseHistory);
    } catch (error) {
      console.error("[API] Error fetching customer purchase history:", error);
      res.status(500).json({ error: "Failed to fetch customer purchase history" });
    }
  });
  app2.get("/api/sales/customer/:phone/with-items", async (req, res) => {
    try {
      const { phone } = req.params;
      if (!phone || phone.trim() === "") {
        return res.status(400).json({ error: "Phone number is required" });
      }
      console.log(`[API] Fetching customer sales with items for: ${phone}`);
      const purchaseHistory = await storage.getCustomerPurchaseHistory(phone);
      if (!purchaseHistory || !purchaseHistory.adjustedSales) {
        return res.json({ adjustedSales: [] });
      }
      res.json(purchaseHistory.adjustedSales);
    } catch (error) {
      console.error("Error fetching customer sales with items:", error);
      const errorMessage = error instanceof Error ? error.message : String(error);
      console.error("Full error details:", errorMessage);
      res.status(500).json({
        error: "Failed to fetch customer sales with items",
        details: errorMessage
      });
    }
  });
  app2.get("/api/sales/:id", async (req, res) => {
    try {
      const sale = await storage.getSale(req.params.id);
      if (!sale) {
        res.status(404).json({ error: "Sale not found" });
        return;
      }
      res.json(sale);
    } catch (error) {
      console.error("Error fetching sale:", error);
      res.status(500).json({ error: "Failed to fetch sale" });
    }
  });
  app2.get("/api/customer/:phone/statement", async (req, res) => {
    try {
      const { phone } = req.params;
      if (!phone || phone.trim() === "") {
        return res.status(400).json({ error: "Phone number is required" });
      }
      console.log(`[API] Fetching combined customer statement for: ${phone}`);
      const [purchaseHistory, paymentHistory2, returns2] = await Promise.all([
        storage.getCustomerPurchaseHistory(phone),
        storage.getPaymentHistoryByCustomer(phone),
        storage.getReturnsByCustomerPhone(phone)
      ]);
      const response = {
        sales: purchaseHistory?.originalSales || [],
        payments: paymentHistory2 || [],
        returns: returns2 || [],
        summary: {
          totalSales: (purchaseHistory?.originalSales || []).length,
          totalPayments: paymentHistory2?.length || 0,
          totalReturns: returns2?.length || 0
        }
      };
      res.json(response);
    } catch (error) {
      console.error("Error fetching customer statement:", error);
      res.json({
        sales: [],
        payments: [],
        returns: [],
        summary: { totalSales: 0, totalPayments: 0, totalReturns: 0 }
      });
    }
  });
  app2.get("/api/customers/suggestions", async (_req, res) => {
    try {
      const sales2 = await storage.getSales();
      const customerMap = /* @__PURE__ */ new Map();
      sales2.forEach((sale) => {
        if (!sale.customerPhone) return;
        const existing = customerMap.get(sale.customerPhone);
        if (!existing || new Date(sale.createdAt) > new Date(existing.lastSaleDate)) {
          customerMap.set(sale.customerPhone, {
            customerName: sale.customerName,
            customerPhone: sale.customerPhone,
            lastSaleDate: sale.createdAt,
            totalSpent: (existing?.totalSpent || 0) + Number.parseFloat(sale.totalAmount),
            transactionCount: (existing?.transactionCount || 0) + 1
          });
        } else {
          existing.totalSpent += Number.parseFloat(sale.totalAmount);
          existing.transactionCount += 1;
        }
      });
      const suggestions = Array.from(customerMap.values()).sort(
        (a, b) => new Date(b.lastSaleDate).getTime() - new Date(a.lastSaleDate).getTime()
      );
      res.json(suggestions);
    } catch (error) {
      console.error("Error fetching customer suggestions:", error);
      res.status(500).json({ error: "Failed to fetch customer suggestions" });
    }
  });
  app2.post("/api/sales", requirePerm("sales:edit"), async (req, res) => {
    try {
      const { items, ...saleData } = req.body;
      console.log("Creating sale - request body:", JSON.stringify(req.body, null, 2));
      const validatedSale = insertSaleSchema.parse(saleData);
      const validatedItems = z2.array(insertSaleItemSchema).parse(items);
      const extendedSaleData = {
        ...validatedSale,
        dueDate: saleData.dueDate || null,
        isManualBalance: saleData.isManualBalance || false,
        notes: saleData.notes || null
      };
      const sale = await storage.createSale(extendedSaleData, validatedItems);
      console.log("Sale created successfully:", JSON.stringify(sale, null, 2));
      res.json(sale);
    } catch (error) {
      if (error instanceof z2.ZodError) {
        console.error("Validation error creating sale:", error.errors);
        res.status(400).json({ error: "Invalid sale data", details: error.errors });
      } else {
        console.error("Error creating sale:", error);
        res.status(500).json({ error: "Failed to create sale" });
      }
    }
  });
  app2.post("/api/sales/:id/payment", requirePerm("payment:edit"), async (req, res) => {
    try {
      const { amount, paymentMethod, notes } = req.body;
      if (typeof amount !== "number" || isNaN(amount) || amount <= 0) {
        res.status(400).json({ error: "Invalid payment amount: must be a positive number" });
        return;
      }
      const roundedAmount = Math.round(amount * 100) / 100;
      const sale = await storage.getSale(req.params.id);
      if (!sale) {
        res.status(404).json({ error: "Sale not found" });
        return;
      }
      const totalAmount = Math.round(Number.parseFloat(sale.totalAmount || "0") * 100) / 100;
      const amountPaid = Math.round(Number.parseFloat(sale.amountPaid || "0") * 100) / 100;
      const outstanding = Math.round(Math.max(0, totalAmount - amountPaid) * 100) / 100;
      if (roundedAmount > outstanding) {
        res.status(400).json({
          error: `Payment amount (Rs. ${roundedAmount}) exceeds outstanding balance (Rs. ${outstanding})`
        });
        return;
      }
      try {
        const updatedSale = await storage.updateSalePayment(req.params.id, roundedAmount, paymentMethod, notes);
        res.json(updatedSale);
      } catch (storageError) {
        console.error("[API] Storage error on payment update:", storageError);
        res.status(500).json({
          error: storageError instanceof Error ? storageError.message : "Failed to record payment"
        });
      }
    } catch (error) {
      console.error("Error recording payment:", error);
      res.status(500).json({
        error: error instanceof Error ? error.message : "Failed to record payment"
      });
    }
  });
  app2.patch("/api/sales/:id/paid-amount", requirePerm("payment:edit"), async (req, res) => {
    try {
      const { amountPaid } = req.body;
      if (typeof amountPaid !== "number" || isNaN(amountPaid) || amountPaid < 0) {
        res.status(400).json({ error: "Invalid amount: must be a non-negative number" });
        return;
      }
      const sale = await storage.getSale(req.params.id);
      if (!sale) {
        res.status(404).json({ error: "Sale not found" });
        return;
      }
      const roundedAmount = Math.round(amountPaid * 100) / 100;
      const totalAmount = Math.round(Number.parseFloat(sale.totalAmount || "0") * 100) / 100;
      let paymentStatus = "unpaid";
      if (roundedAmount >= totalAmount) {
        paymentStatus = "paid";
      } else if (roundedAmount > 0) {
        paymentStatus = "partial";
      }
      const updatedSale = await storage.updateSalePaidAmount(req.params.id, roundedAmount, paymentStatus);
      res.json(updatedSale);
    } catch (error) {
      console.error("Error updating paid amount:", error);
      res.status(500).json({
        error: error instanceof Error ? error.message : "Failed to update paid amount"
      });
    }
  });
  app2.post("/api/sales/:id/items", requirePerm("sales:edit"), async (req, res) => {
    try {
      const validated = insertSaleItemSchema.parse(req.body);
      const saleItem = await storage.addSaleItem(req.params.id, validated);
      res.json(saleItem);
    } catch (error) {
      if (error instanceof z2.ZodError) {
        res.status(400).json({ error: "Invalid sale item data", details: error.errors });
      } else {
        console.error("Error adding sale item:", error);
        res.status(500).json({ error: "Failed to add sale item" });
      }
    }
  });
  app2.patch("/api/sale-items/:id", requirePerm("sales:edit"), async (req, res) => {
    try {
      const { quantity, rate, subtotal } = req.body;
      if (typeof quantity !== "number" || quantity <= 0) {
        res.status(400).json({ error: "Invalid quantity" });
        return;
      }
      if (typeof rate !== "number" || rate <= 0) {
        res.status(400).json({ error: "Invalid rate" });
        return;
      }
      const saleItems2 = await storage.getSaleItems();
      const currentItem = saleItems2.find((item) => item.id === req.params.id);
      if (!currentItem) {
        res.status(404).json({ error: "Sale item not found" });
        return;
      }
      const sale = await storage.getSale(currentItem.saleId);
      if (!sale) {
        res.status(404).json({ error: "Sale not found" });
        return;
      }
      const saleItem = await storage.updateSaleItem(req.params.id, {
        quantity,
        rate,
        subtotal: rate * quantity
      });
      res.json(saleItem);
    } catch (error) {
      console.error("Error updating sale item:", error);
      res.status(500).json({ error: "Failed to update sale item" });
    }
  });
  app2.delete("/api/sale-items/:id", requirePerm("sales:delete"), async (req, res) => {
    try {
      const saleItems2 = await storage.getSaleItems();
      const item = saleItems2.find((si) => si.id === req.params.id);
      if (!item) {
        res.status(404).json({ error: "Sale item not found" });
        return;
      }
      const sale = await storage.getSale(item.saleId);
      if (!sale) {
        res.status(404).json({ error: "Sale not found" });
        return;
      }
      await storage.deleteSaleItem(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting sale item:", error);
      res.status(500).json({ error: "Failed to delete sale item" });
    }
  });
  app2.post("/api/sales/manual-balance", requirePerm("sales:edit"), async (req, res) => {
    try {
      const { customerName, customerPhone, totalAmount, dueDate, notes } = req.body;
      if (!customerName || !customerPhone || !totalAmount) {
        res.status(400).json({ error: "Customer name, phone, and amount are required" });
        return;
      }
      if (Number.parseFloat(totalAmount) <= 0) {
        res.status(400).json({ error: "Amount must be greater than 0" });
        return;
      }
      const sale = await storage.createManualBalance({
        customerName,
        customerPhone,
        totalAmount: totalAmount.toString(),
        dueDate: dueDate ? new Date(dueDate) : null,
        notes
      });
      res.json(sale);
    } catch (error) {
      console.error("Error creating manual balance:", error);
      res.status(500).json({ error: "Failed to create manual balance" });
    }
  });
  app2.patch("/api/sales/:id/due-date", requirePerm("sales:edit"), async (req, res) => {
    try {
      const { dueDate, notes } = req.body;
      const sale = await storage.getSale(req.params.id);
      if (!sale) {
        res.status(404).json({ error: "Sale not found" });
        return;
      }
      const updatedSale = await storage.updateSaleDueDate(req.params.id, {
        dueDate: dueDate ? new Date(dueDate) : null,
        notes
      });
      res.json(updatedSale);
    } catch (error) {
      console.error("Error updating due date:", error);
      res.status(500).json({ error: "Failed to update due date" });
    }
  });
  app2.delete("/api/sales/:id", requirePerm("sales:delete"), async (req, res) => {
    try {
      const sale = await storage.getSale(req.params.id);
      if (!sale) {
        res.status(404).json({ error: "Sale not found" });
        return;
      }
      const customerPhone = sale.customerPhone;
      await storage.deleteSale(req.params.id);
      res.json({ success: true, message: "Sale deleted successfully" });
    } catch (error) {
      console.error("Error deleting sale:", error);
      res.status(500).json({ error: "Failed to delete sale" });
    }
  });
  app2.get("/api/returns", async (_req, res) => {
    try {
      console.log("[API] Fetching returns");
      const returns2 = await storage.getReturns();
      console.log(`[API] Found ${returns2.length} returns`);
      res.json(returns2);
    } catch (error) {
      console.error("[API] Error fetching returns:", error);
      res.status(500).json({ error: "Failed to fetch returns" });
    }
  });
  app2.post("/api/returns", async (req, res) => {
    try {
      const { returnData, items } = req.body;
      console.log("[API] Creating return:", { returnData, items: items?.length });
      const returnRecord = await storage.createReturn(returnData, items || []);
      invalidateCache("colors");
      res.json(returnRecord);
    } catch (error) {
      console.error("[API] Error creating return:", error);
      res.status(500).json({ error: "Failed to create return" });
    }
  });
  app2.post("/api/returns/quick", async (req, res) => {
    try {
      console.log("[API] Creating quick return:", req.body);
      const returnRecord = await storage.createQuickReturn(req.body);
      invalidateCache("colors");
      res.json(returnRecord);
    } catch (error) {
      console.error("[API] Error creating quick return:", error);
      res.status(500).json({ error: "Failed to create quick return" });
    }
  });
  app2.post(
    "/api/cloud-sync/test-connection",
    requirePerm("payment:edit"),
    async (req, res) => {
      try {
        const { connectionString } = req.body;
        if (!connectionString || typeof connectionString !== "string") {
          return res.status(400).json({ ok: false, error: "connectionString is required" });
        }
        const { Client } = await import("pg");
        const client = new Client({ connectionString, statement_timeout: 5e3, connectionTimeoutMillis: 5e3 });
        try {
          await client.connect();
          const result = await client.query("SELECT 1 as ok");
          await client.end();
          if (result && result.rows && result.rows[0] && result.rows[0].ok === 1) {
            return res.json({ ok: true });
          }
          return res.json({ ok: true });
        } catch (err) {
          try {
            await client.end();
          } catch (_) {
          }
          console.error("[API] Cloud Sync test connection failed:", err);
          return res.status(400).json({ ok: false, error: err.message || "Connection failed" });
        }
      } catch (error) {
        console.error("[API] Error testing cloud connection:", error);
        return res.status(500).json({ ok: false, error: "Internal server error" });
      }
    }
  );
  app2.get("/api/cloud-sync/connections", requirePerm("payment:edit"), async (_req, res) => {
    try {
      const { listConnections: listConnections2 } = await Promise.resolve().then(() => (init_cloudSync(), cloudSync_exports));
      const rows = await listConnections2();
      res.json({ ok: true, connections: rows });
    } catch (err) {
      console.error("[API] Error listing cloud connections:", err);
      res.status(500).json({ ok: false, error: "Internal error" });
    }
  });
  app2.post("/api/cloud-sync/connections", requirePerm("payment:edit"), async (req, res) => {
    try {
      const { provider, label, connectionString } = req.body;
      if (!provider || !connectionString) return res.status(400).json({ ok: false, error: "provider and connectionString required" });
      const id = crypto5.randomUUID();
      const { saveConnection: saveConnection2 } = await Promise.resolve().then(() => (init_cloudSync(), cloudSync_exports));
      await saveConnection2({ id, provider, label, connectionString });
      res.json({ ok: true, id });
    } catch (err) {
      console.error("[API] Error saving cloud connection:", err);
      res.status(500).json({ ok: false, error: err.message || "Internal error" });
    }
  });
  app2.delete("/api/cloud-sync/connections/:id", requirePerm("payment:edit"), async (req, res) => {
    try {
      const { id } = req.params;
      const { deleteConnection: deleteConnection2 } = await Promise.resolve().then(() => (init_cloudSync(), cloudSync_exports));
      await deleteConnection2(id);
      res.json({ ok: true });
    } catch (err) {
      console.error("[API] Error deleting cloud connection:", err);
      res.status(500).json({ ok: false, error: "Internal error" });
    }
  });
  app2.post("/api/cloud-sync/jobs", requirePerm("payment:edit"), async (req, res) => {
    try {
      const { connectionId, jobType, dryRun, details } = req.body;
      if (!connectionId || !jobType) return res.status(400).json({ ok: false, error: "connectionId and jobType required" });
      const jobId = crypto5.randomUUID();
      const { getConnection: getConnection2, enqueueJob: enqueueJob2 } = await Promise.resolve().then(() => (init_cloudSync(), cloudSync_exports));
      const conn = await getConnection2(connectionId);
      if (!conn) return res.status(404).json({ ok: false, error: "connection not found" });
      await enqueueJob2({ id: jobId, jobType, provider: conn.provider, connectionId, dryRun: !!dryRun, initiatedBy: req.ip, details: details ? JSON.stringify(details) : void 0 });
      res.json({ ok: true, jobId });
    } catch (err) {
      console.error("[API] Error enqueuing cloud sync job:", err);
      res.status(500).json({ ok: false, error: "Internal error" });
    }
  });
  app2.get("/api/cloud-sync/jobs", requirePerm("payment:edit"), async (_req, res) => {
    try {
      const { sqliteDb: sqliteDb2 } = await Promise.resolve().then(() => (init_db(), db_exports));
      if (!sqliteDb2) return res.json({ ok: true, jobs: [] });
      const jobs = sqliteDb2.prepare("SELECT id, job_type, provider, connection_id, status, dry_run, initiated_by, details, attempts, last_error, created_at, updated_at FROM cloud_sync_jobs ORDER BY created_at DESC").all();
      res.json({ ok: true, jobs });
    } catch (err) {
      console.error("[API] Error listing jobs:", err);
      res.status(500).json({ ok: false, error: "Internal error" });
    }
  });
  app2.post("/api/cloud-sync/jobs/:id/process", requirePerm("payment:edit"), async (req, res) => {
    try {
      const { processNextJob: processNextJob2 } = await Promise.resolve().then(() => (init_cloudSyncWorker(), cloudSyncWorker_exports));
      const result = await processNextJob2();
      res.json({ ok: true, result });
    } catch (err) {
      console.error("[API] Error processing job:", err);
      res.status(500).json({ ok: false, error: "Internal error" });
    }
  });
  app2.post("/api/cloud-sync/process-next", requirePerm("payment:edit"), async (_req, res) => {
    try {
      const { processNextJob: processNextJob2 } = await Promise.resolve().then(() => (init_cloudSyncWorker(), cloudSyncWorker_exports));
      const result = await processNextJob2();
      res.json({ ok: true, result });
    } catch (err) {
      console.error("[API] Error processing next job:", err);
      res.status(500).json({ ok: false, error: "Internal error" });
    }
  });
  app2.post("/api/cloud-sync/process-all", requirePerm("payment:edit"), async (_req, res) => {
    try {
      const { processAllPendingJobs: processAllPendingJobs2 } = await Promise.resolve().then(() => (init_cloudSyncWorker(), cloudSyncWorker_exports));
      const result = await processAllPendingJobs2();
      res.json({ ok: true, ...result });
    } catch (err) {
      console.error("[API] Error processing all jobs:", err);
      res.status(500).json({ ok: false, error: "Internal error" });
    }
  });
  app2.get("/api/cloud-sync/jobs/:id/status", requirePerm("payment:edit"), async (req, res) => {
    try {
      const { getJobStatus: getJobStatus2 } = await Promise.resolve().then(() => (init_cloudSyncWorker(), cloudSyncWorker_exports));
      const status = await getJobStatus2(req.params.id);
      if (!status) {
        return res.status(404).json({ ok: false, error: "Job not found" });
      }
      res.json({ ok: true, job: status });
    } catch (err) {
      console.error("[API] Error getting job status:", err);
      res.status(500).json({ ok: false, error: "Internal error" });
    }
  });
  app2.post("/api/cloud-sync/jobs/:id/cancel", requirePerm("payment:edit"), async (req, res) => {
    try {
      const { cancelJob: cancelJob2 } = await Promise.resolve().then(() => (init_cloudSyncWorker(), cloudSyncWorker_exports));
      await cancelJob2(req.params.id);
      res.json({ ok: true, message: "Job cancelled" });
    } catch (err) {
      console.error("[API] Error cancelling job:", err);
      res.status(400).json({ ok: false, error: err.message || "Cannot cancel job" });
    }
  });
  app2.post("/api/cloud-sync/jobs/:id/retry", requirePerm("payment:edit"), async (req, res) => {
    try {
      const { retryJob: retryJob2 } = await Promise.resolve().then(() => (init_cloudSyncWorker(), cloudSyncWorker_exports));
      await retryJob2(req.params.id);
      res.json({ ok: true, message: "Job queued for retry" });
    } catch (err) {
      console.error("[API] Error retrying job:", err);
      res.status(400).json({ ok: false, error: err.message || "Cannot retry job" });
    }
  });
  app2.post("/api/cloud-sync/cleanup", requirePerm("payment:edit"), async (req, res) => {
    try {
      const { daysOld = 30 } = req.body;
      const { cleanupOldJobs: cleanupOldJobs2 } = await Promise.resolve().then(() => (init_cloudSyncWorker(), cloudSyncWorker_exports));
      const deleted = await cleanupOldJobs2(daysOld);
      res.json({ ok: true, deleted, message: `Deleted ${deleted} old jobs` });
    } catch (err) {
      console.error("[API] Error cleaning up jobs:", err);
      res.status(500).json({ ok: false, error: "Internal error" });
    }
  });
  app2.post("/api/cloud-sync/verify-export", requirePerm("payment:edit"), async (req, res) => {
    try {
      const { connectionId } = req.body;
      if (!connectionId) return res.status(400).json({ ok: false, error: "connectionId required" });
      const { getConnection: getConnection2 } = await Promise.resolve().then(() => (init_cloudSync(), cloudSync_exports));
      const conn = await getConnection2(connectionId);
      if (!conn) return res.status(404).json({ ok: false, error: "connection not found" });
      const { verifyExport: verifyExport2 } = await Promise.resolve().then(() => (init_cloudSyncExport(), cloudSyncExport_exports));
      const result = await verifyExport2(conn.connectionString);
      res.json({ ok: true, ...result });
    } catch (err) {
      console.error("[API] Error verifying export:", err);
      res.status(500).json({ ok: false, error: err.message || "Verification failed" });
    }
  });
  app2.post("/api/cloud-sync/verify-import", requirePerm("payment:edit"), async (req, res) => {
    try {
      const { connectionId } = req.body;
      if (!connectionId) return res.status(400).json({ ok: false, error: "connectionId required" });
      const { getConnection: getConnection2 } = await Promise.resolve().then(() => (init_cloudSync(), cloudSync_exports));
      const conn = await getConnection2(connectionId);
      if (!conn) return res.status(404).json({ ok: false, error: "connection not found" });
      const { verifyImport: verifyImport2 } = await Promise.resolve().then(() => (init_cloudSyncImport(), cloudSyncImport_exports));
      const result = await verifyImport2(conn.connectionString);
      res.json({ ok: true, ...result });
    } catch (err) {
      console.error("[API] Error verifying import:", err);
      res.status(500).json({ ok: false, error: err.message || "Verification failed" });
    }
  });
  app2.post("/api/cloud-sync/restore-backup", requirePerm("payment:edit"), async (req, res) => {
    try {
      const { backupPath } = req.body;
      if (!backupPath) return res.status(400).json({ ok: false, error: "backupPath required" });
      const { restoreFromBackup: restoreFromBackup2 } = await Promise.resolve().then(() => (init_cloudSyncImport(), cloudSyncImport_exports));
      const result = await restoreFromBackup2(backupPath);
      res.json({ ok: true, ...result });
    } catch (err) {
      console.error("[API] Error restoring backup:", err);
      res.status(500).json({ ok: false, error: err.message || "Restore failed" });
    }
  });
  app2.get("/api/cloud-sync/backups", requirePerm("payment:edit"), async (_req, res) => {
    try {
      const fs6 = await import("fs");
      const path7 = await import("path");
      const { getDatabasePath: getDatabasePath2 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const dbPath2 = getDatabasePath2();
      const dbDir = path7.dirname(dbPath2);
      const files = fs6.readdirSync(dbDir);
      const backups = files.filter((f) => f.startsWith("backup-") && f.endsWith(".db")).map((f) => {
        const fullPath = path7.join(dbDir, f);
        const stats = fs6.statSync(fullPath);
        return {
          name: f,
          path: fullPath,
          size: stats.size,
          created: stats.birthtime,
          modified: stats.mtime
        };
      }).sort((a, b) => b.modified.getTime() - a.modified.getTime());
      res.json({ ok: true, backups });
    } catch (err) {
      console.error("[API] Error listing backups:", err);
      res.status(500).json({ ok: false, error: err.message || "Failed to list backups" });
    }
  });
  app2.delete("/api/cloud-sync/backups/:filename", requirePerm("payment:edit"), async (req, res) => {
    try {
      const fs6 = await import("fs");
      const path7 = await import("path");
      const { getDatabasePath: getDatabasePath2 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const dbPath2 = getDatabasePath2();
      const dbDir = path7.dirname(dbPath2);
      const filename = path7.basename(req.params.filename);
      if (!filename.startsWith("backup-") || !filename.endsWith(".db")) {
        return res.status(400).json({ ok: false, error: "Invalid backup filename format" });
      }
      if (filename.includes(path7.sep) || filename.includes("/") || filename.includes("\\") || filename.includes("..")) {
        return res.status(400).json({ ok: false, error: "Invalid characters in filename" });
      }
      const backupPath = path7.join(dbDir, filename);
      const resolvedPath = path7.resolve(backupPath);
      const resolvedDir = path7.resolve(dbDir);
      if (!resolvedPath.startsWith(resolvedDir + path7.sep)) {
        return res.status(400).json({ ok: false, error: "Invalid backup file path" });
      }
      if (!fs6.existsSync(resolvedPath)) {
        return res.status(404).json({ ok: false, error: "Backup not found" });
      }
      fs6.unlinkSync(resolvedPath);
      res.json({ ok: true, message: "Backup deleted" });
    } catch (err) {
      console.error("[API] Error deleting backup:", err);
      res.status(500).json({ ok: false, error: err.message || "Failed to delete backup" });
    }
  });
  app2.get("/api/cloud-sync/stats", requirePerm("payment:edit"), async (_req, res) => {
    try {
      const { sqliteDb: sqliteDb2 } = await Promise.resolve().then(() => (init_db(), db_exports));
      if (!sqliteDb2) return res.json({ ok: true, stats: null });
      const jobStats = sqliteDb2.prepare(`
        SELECT 
          COUNT(*) as total,
          SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pending,
          SUM(CASE WHEN status = 'running' THEN 1 ELSE 0 END) as running,
          SUM(CASE WHEN status = 'success' THEN 1 ELSE 0 END) as success,
          SUM(CASE WHEN status = 'failed' THEN 1 ELSE 0 END) as failed
        FROM cloud_sync_jobs
      `).get();
      const lastExport = sqliteDb2.prepare("SELECT * FROM cloud_sync_jobs WHERE job_type = 'export' AND status = 'success' ORDER BY updated_at DESC LIMIT 1").get();
      const lastImport = sqliteDb2.prepare("SELECT * FROM cloud_sync_jobs WHERE job_type = 'import' AND status = 'success' ORDER BY updated_at DESC LIMIT 1").get();
      const connections = sqliteDb2.prepare("SELECT COUNT(*) as count FROM cloud_sync_connections").get();
      res.json({
        ok: true,
        stats: {
          jobs: {
            total: jobStats?.total || 0,
            pending: jobStats?.pending || 0,
            running: jobStats?.running || 0,
            success: jobStats?.success || 0,
            failed: jobStats?.failed || 0
          },
          connections: connections?.count || 0,
          lastExport: lastExport ? {
            id: lastExport.id,
            timestamp: lastExport.updated_at,
            details: lastExport.details ? JSON.parse(lastExport.details) : null
          } : null,
          lastImport: lastImport ? {
            id: lastImport.id,
            timestamp: lastImport.updated_at,
            details: lastImport.details ? JSON.parse(lastImport.details) : null
          } : null
        }
      });
    } catch (err) {
      console.error("[API] Error getting cloud sync stats:", err);
      res.status(500).json({ ok: false, error: "Internal error" });
    }
  });
  app2.get("/api/returns/:id", async (req, res) => {
    try {
      const returnRecord = await storage.getReturn(req.params.id);
      if (!returnRecord) {
        res.status(404).json({ error: "Return not found" });
        return;
      }
      res.json(returnRecord);
    } catch (error) {
      console.error("[API] Error fetching return:", error);
      res.status(500).json({ error: "Failed to fetch return" });
    }
  });
  app2.get("/api/returns/customer/:phone", async (req, res) => {
    try {
      const returns2 = await storage.getReturnsByCustomerPhone(req.params.phone);
      res.json(returns2);
    } catch (error) {
      console.error("[API] Error fetching customer returns:", error);
      res.status(500).json({ error: "Failed to fetch customer returns" });
    }
  });
  app2.get("/api/returns/:id/can-edit", async (req, res) => {
    try {
      const result = await storage.canEditReturn(req.params.id);
      res.json(result);
    } catch (error) {
      console.error("[API] Error checking return edit status:", error);
      res.status(500).json({ error: "Failed to check return edit status" });
    }
  });
  app2.patch("/api/returns/:id", async (req, res) => {
    try {
      const { reason, refundMethod, totalRefund, status } = req.body;
      console.log("[API] Updating return:", { id: req.params.id, reason, refundMethod, totalRefund, status });
      const updatedReturn = await storage.updateReturn(req.params.id, {
        reason,
        refundMethod,
        totalRefund,
        status
      });
      if (!updatedReturn) {
        res.status(404).json({ error: "Return not found" });
        return;
      }
      invalidateCache("returns");
      res.json(updatedReturn);
    } catch (error) {
      console.error("[API] Error updating return:", error);
      const message = error instanceof Error ? error.message : "Failed to update return";
      res.status(400).json({ error: message });
    }
  });
  app2.get("/api/dashboard-stats", async (_req, res) => {
    try {
      const stats = await storage.getDashboardStats();
      res.json(stats);
    } catch (error) {
      console.error("Error fetching dashboard stats:", error);
      res.status(500).json({ error: "Failed to fetch dashboard stats" });
    }
  });
  app2.get("/api/database/export", async (_req, res) => {
    try {
      const { getDatabasePath: getDatabasePath2 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const fs6 = await import("fs/promises");
      const path7 = await import("path");
      const dbPath2 = getDatabasePath2();
      const fileName = `paintpulse-backup-${(/* @__PURE__ */ new Date()).toISOString().split("T")[0]}.db`;
      const stats = await fs6.stat(dbPath2);
      if (!stats.isFile()) {
        throw new Error("Database file not found");
      }
      res.setHeader("Content-Type", "application/octet-stream");
      res.setHeader("Content-Disposition", `attachment; filename="${fileName}"`);
      res.setHeader("Content-Length", stats.size);
      const fileStream = (await import("fs")).createReadStream(dbPath2);
      fileStream.pipe(res);
    } catch (error) {
      console.error("Error exporting database:", error);
      res.status(500).json({ error: "Failed to export database" });
    }
  });
  app2.post("/api/database/import", async (req, res) => {
    try {
      const { getDatabasePath: getDatabasePath2, setDatabasePath: setDatabasePath2 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const fs6 = await import("fs/promises");
      const path7 = await import("path");
      const os = await import("os");
      const { fileData } = req.body;
      if (!fileData) {
        res.status(400).json({ error: "No file data provided" });
        return;
      }
      const tempPath = path7.join(os.tmpdir(), `paintpulse-import-${Date.now()}.db`);
      const buffer = Buffer.from(fileData, "base64");
      await fs6.writeFile(tempPath, buffer);
      const headerBuffer = await fs6.readFile(tempPath, { end: 15 });
      const header = headerBuffer.toString("ascii", 0, 15);
      if (header !== "SQLite format 3\0") {
        await fs6.unlink(tempPath);
        res.status(400).json({ error: "Invalid SQLite database file" });
        return;
      }
      const currentDbPath = getDatabasePath2();
      const backupPath = `${currentDbPath}.backup-${Date.now()}`;
      try {
        await fs6.copyFile(currentDbPath, backupPath);
      } catch (error) {
        console.log("No existing database to backup");
      }
      await fs6.copyFile(tempPath, currentDbPath);
      await fs6.unlink(tempPath);
      setDatabasePath2(currentDbPath);
      res.json({
        success: true,
        message: "Database imported successfully. Please refresh the page."
      });
    } catch (error) {
      console.error("Error importing database:", error);
      res.status(500).json({ error: "Failed to import database" });
    }
  });
  app2.get("/api/settings", async (req, res) => {
    try {
      const cached = getCached("settings");
      if (cached) {
        return res.json(cached);
      }
      const settings2 = await storage.getSettings();
      setCache("settings", settings2, CACHE_TTL.settings);
      res.json(settings2);
    } catch (error) {
      console.error("[API] Error getting settings:", error);
      res.status(500).json({
        error: "Failed to fetch settings",
        message: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });
  app2.patch("/api/settings", async (req, res) => {
    try {
      const updated = await storage.updateSettings(req.body);
      invalidateCache("settings");
      res.json(updated);
    } catch (error) {
      console.error("[API] Error updating settings:", error);
      res.status(500).json({
        error: "Failed to update settings",
        message: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });
  const MASTER_ADMIN_PIN = process.env.MASTER_ADMIN_PIN || "0000";
  function verifyMasterPin(pin) {
    if (!pin || !MASTER_ADMIN_PIN) return false;
    return pin === MASTER_ADMIN_PIN;
  }
  app2.post("/api/license/check", async (req, res) => {
    try {
      const { deviceId, deviceName, storeName } = req.body;
      if (!deviceId) {
        res.status(400).json({ error: "Device ID is required" });
        return;
      }
      const now = /* @__PURE__ */ new Date();
      const settings2 = await storage.getSettings();
      if (settings2 && settings2.licenseExpiryDate) {
        const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
        const expiryDate = settings2.licenseExpiryDate;
        if (expiryDate <= today || settings2.licenseStatus === "deactivated") {
          res.json({
            deviceId,
            status: "blocked",
            isBlocked: true,
            blockedReason: settings2.licenseStatus === "deactivated" ? "License deactivated by administrator. Contact support to reactivate." : `License expired on ${expiryDate}. Please contact support to renew.`,
            blockedAt: now,
            autoBlockDate: null,
            message: "License expired or deactivated"
          });
          return;
        }
      }
      await storage.checkAndApplyAutoBlocks();
      let license = await storage.createOrUpdateSoftwareLicense({
        deviceId,
        deviceName: deviceName || `Device-${deviceId.substring(0, 6)}`,
        storeName: storeName || "Unknown Store",
        lastHeartbeat: now,
        ipAddress: req.ip || req.socket.remoteAddress || null,
        userAgent: req.headers["user-agent"] || null
      });
      const updatedLicense = await storage.getSoftwareLicense(deviceId);
      if (updatedLicense) {
        license = updatedLicense;
      }
      res.json({
        deviceId: license.deviceId,
        status: license.status,
        isBlocked: license.status === "blocked",
        blockedReason: license.blockedReason,
        blockedAt: license.blockedAt,
        autoBlockDate: license.autoBlockDate,
        message: license.status === "blocked" ? `Software blocked: ${license.blockedReason || "Contact administrator"}` : "License active"
      });
    } catch (error) {
      console.error("Error checking license:", error);
      res.status(500).json({ error: "Failed to check license" });
    }
  });
  app2.post("/api/license/devices", async (req, res) => {
    try {
      const { masterPin } = req.body;
      if (!verifyMasterPin(masterPin)) {
        res.status(403).json({ error: "Invalid master PIN" });
        return;
      }
      const licenses = await storage.getSoftwareLicenses();
      res.json({ devices: licenses });
    } catch (error) {
      console.error("Error getting devices:", error);
      res.status(500).json({ error: "Failed to get devices" });
    }
  });
  app2.post("/api/license/block", async (req, res) => {
    try {
      const { masterPin, deviceId, reason } = req.body;
      if (!verifyMasterPin(masterPin)) {
        res.status(403).json({ error: "Invalid master PIN" });
        return;
      }
      if (!deviceId) {
        res.status(400).json({ error: "Device ID is required" });
        return;
      }
      const license = await storage.blockSoftwareLicense(
        deviceId,
        reason || "Blocked by administrator",
        "master_admin"
      );
      if (!license) {
        res.status(404).json({ error: "Device not found" });
        return;
      }
      res.json({
        success: true,
        message: `Device ${deviceId} has been blocked`,
        device: license
      });
    } catch (error) {
      console.error("Error blocking device:", error);
      res.status(500).json({ error: "Failed to block device" });
    }
  });
  app2.post("/api/license/unblock", async (req, res) => {
    try {
      const { masterPin, deviceId } = req.body;
      if (!verifyMasterPin(masterPin)) {
        res.status(403).json({ error: "Invalid master PIN" });
        return;
      }
      if (!deviceId) {
        res.status(400).json({ error: "Device ID is required" });
        return;
      }
      const license = await storage.unblockSoftwareLicense(deviceId);
      if (!license) {
        res.status(404).json({ error: "Device not found" });
        return;
      }
      res.json({
        success: true,
        message: `Device ${deviceId} has been unblocked`,
        device: license
      });
    } catch (error) {
      console.error("Error unblocking device:", error);
      res.status(500).json({ error: "Failed to unblock device" });
    }
  });
  app2.post("/api/license/set-auto-block", async (req, res) => {
    try {
      const { masterPin, deviceId, autoBlockDate } = req.body;
      if (!verifyMasterPin(masterPin)) {
        res.status(403).json({ error: "Invalid master PIN" });
        return;
      }
      if (!deviceId) {
        res.status(400).json({ error: "Device ID is required" });
        return;
      }
      const license = await storage.setAutoBlockDate(deviceId, autoBlockDate || null);
      if (!license) {
        res.status(404).json({ error: "Device not found" });
        return;
      }
      res.json({
        success: true,
        message: autoBlockDate ? `Auto-block date set to ${autoBlockDate}` : "Auto-block date cleared",
        device: license
      });
    } catch (error) {
      console.error("Error setting auto-block date:", error);
      res.status(500).json({ error: "Failed to set auto-block date" });
    }
  });
  app2.post("/api/license/audit", async (req, res) => {
    try {
      const { masterPin, deviceId } = req.body;
      if (!verifyMasterPin(masterPin)) {
        res.status(403).json({ error: "Invalid master PIN" });
        return;
      }
      const auditLog = await storage.getLicenseAuditLog(deviceId);
      res.json({ auditLog });
    } catch (error) {
      console.error("Error getting audit log:", error);
      res.status(500).json({ error: "Failed to get audit log" });
    }
  });
  app2.post("/api/license/verify-pin", async (req, res) => {
    try {
      const { masterPin } = req.body;
      const clientIp = req.ip || req.socket.remoteAddress;
      if (!clientIp) {
        console.log("[Admin PIN] Request rejected - no valid IP address");
        return res.status(400).json({ valid: false, error: "Unable to verify request origin" });
      }
      if (!masterPin) {
        console.log("[Admin PIN] Missing PIN in request");
        return res.status(400).json({ valid: false, error: "masterPin required" });
      }
      const rateLimit = checkPinRateLimit(clientIp);
      if (!rateLimit.allowed) {
        console.log(`[Admin PIN] Rate limit exceeded for ${clientIp} - locked out for ${rateLimit.lockoutTime} minutes`);
        return res.status(429).json({
          valid: false,
          error: `Too many failed attempts. Please wait ${rateLimit.lockoutTime} minutes before trying again.`,
          lockoutTime: rateLimit.lockoutTime
        });
      }
      console.log(`[Admin PIN] Verifying PIN attempt (${rateLimit.remainingAttempts} attempts remaining)`);
      const s = await storage.getSettings();
      let isValid = false;
      if (s.masterPinHash && s.masterPinSalt) {
        try {
          const derived = crypto5.scryptSync(masterPin, Buffer.from(s.masterPinSalt, "hex"), 64);
          if (derived.toString("hex") === s.masterPinHash) {
            isValid = true;
            console.log("[Admin PIN] Stored PIN verified successfully");
          }
        } catch (err) {
          console.log("[Admin PIN] Error checking stored PIN, falling back to default:", err);
        }
      }
      if (!isValid && verifyMasterPin(masterPin)) {
        isValid = true;
        console.log("[Admin PIN] Default PIN verified successfully");
      }
      if (!isValid) {
        console.log(`[Admin PIN] Verification failed - Invalid PIN (${rateLimit.remainingAttempts} attempts remaining)`);
        res.status(403).json({
          valid: false,
          error: "Invalid master PIN",
          remainingAttempts: rateLimit.remainingAttempts
        });
        return;
      }
      resetPinAttempts(clientIp);
      console.log("[Admin PIN] PIN verified successfully");
      res.json({ valid: true, message: "Master PIN verified" });
    } catch (error) {
      console.error("[Admin PIN] Error verifying PIN:", error);
      res.status(500).json({ error: "Failed to verify PIN" });
    }
  });
  app2.post("/api/license/set-master-pin", requirePerm("payment:edit"), async (req, res) => {
    try {
      const { currentPin, newPin } = req.body;
      const clientIp = req.ip || req.socket.remoteAddress;
      if (!clientIp) {
        console.log("[Admin PIN] Set PIN request rejected - no valid IP address");
        return res.status(400).json({ ok: false, error: "Unable to verify request origin" });
      }
      if (!newPin) return res.status(400).json({ ok: false, error: "newPin required" });
      const rateLimit = checkPinRateLimit(clientIp);
      if (!rateLimit.allowed) {
        console.log(`[Admin PIN] Set PIN rate limit exceeded for ${clientIp} - locked out for ${rateLimit.lockoutTime} minutes`);
        return res.status(429).json({
          ok: false,
          error: `Too many attempts. Please wait ${rateLimit.lockoutTime} minutes before trying again.`
        });
      }
      console.log("[Admin PIN] Attempting to change master PIN");
      const s = await storage.getSettings();
      let verified = false;
      if (s.masterPinHash && s.masterPinSalt && currentPin) {
        try {
          const derived2 = crypto5.scryptSync(currentPin, Buffer.from(s.masterPinSalt, "hex"), 64);
          verified = derived2.toString("hex") === s.masterPinHash;
          if (verified) {
            console.log("[Admin PIN] Current stored PIN verified");
          }
        } catch (err) {
          console.log("[Admin PIN] Error verifying stored PIN:", err);
          verified = false;
        }
      }
      if (!verified && currentPin) {
        verified = verifyMasterPin(currentPin);
        if (verified) {
          console.log("[Admin PIN] Current default PIN verified");
        }
      }
      if (!verified && s.masterPinHash) {
        console.log("[Admin PIN] Current PIN verification failed - stored PIN exists but invalid");
        return res.status(403).json({ ok: false, error: "Invalid current PIN" });
      }
      if (!s.masterPinHash && !currentPin) {
        console.log("[Admin PIN] First-time setup - no current PIN required");
      }
      const salt = crypto5.randomBytes(16);
      const derived = crypto5.scryptSync(newPin, salt, 64);
      await storage.updateSettings({ masterPinHash: derived.toString("hex"), masterPinSalt: salt.toString("hex") });
      invalidateCache("settings");
      resetPinAttempts(clientIp);
      console.log("[Admin PIN] Master PIN changed successfully");
      res.json({ ok: true });
    } catch (err) {
      console.error("[Admin PIN] Error setting master PIN:", err);
      res.status(500).json({ ok: false, error: "Failed to set master PIN" });
    }
  });
  function hashSecretKey(key) {
    return crypto5.createHash("sha256").update(key).digest("hex");
  }
  app2.get("/api/license/status", async (req, res) => {
    try {
      const settings2 = await storage.getSettings();
      const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
      const expiryDate = settings2?.licenseExpiryDate || null;
      const isExpired = expiryDate && expiryDate <= today;
      const isDeactivated = settings2?.licenseStatus === "deactivated";
      res.json({
        active: !isExpired && !isDeactivated && settings2?.licenseStatus === "active",
        expiryDate,
        status: isDeactivated ? "deactivated" : isExpired ? "expired" : "active",
        lastChecked: (/* @__PURE__ */ new Date()).toISOString()
      });
    } catch (error) {
      console.error("Error getting license status:", error);
      res.status(500).json({ error: "Failed to get license status" });
    }
  });
  app2.post("/api/license/set-expiry", async (req, res) => {
    try {
      const { expiryDate, secretKey } = req.body;
      if (!secretKey) {
        res.status(400).json({ error: "Secret key is required" });
        return;
      }
      if (!expiryDate) {
        res.status(400).json({ error: "Expiration date is required" });
        return;
      }
      const MASTER_SECRET_KEY = process.env.MASTER_SECRET_KEY || "3620192373285";
      const hashedInput = hashSecretKey(secretKey.toString());
      const hashedMaster = hashSecretKey(MASTER_SECRET_KEY);
      if (hashedInput !== hashedMaster) {
        res.status(403).json({ error: "Invalid secret key" });
        return;
      }
      if (!/^\d{4}-\d{2}-\d{2}$/.test(expiryDate)) {
        res.status(400).json({ error: "Invalid date format. Use YYYY-MM-DD" });
        return;
      }
      const settings2 = await storage.getSettings();
      if (settings2) {
        await storage.updateSettings({
          licenseExpiryDate: expiryDate,
          licenseStatus: "active"
        });
        invalidateCache("settings");
        console.log(`License expiry date set to ${expiryDate} with valid secret key`);
        res.json({
          success: true,
          message: `License expiration date set to ${expiryDate}`,
          expiryDate
        });
      } else {
        res.status(404).json({ error: "Settings not found" });
      }
    } catch (error) {
      console.error("Error setting license expiry:", error);
      res.status(500).json({ error: "Failed to set license expiry date" });
    }
  });
  app2.post("/api/license/deactivate", async (req, res) => {
    try {
      const { secretKey } = req.body;
      if (!secretKey) {
        res.status(400).json({ error: "Secret key is required" });
        return;
      }
      const MASTER_SECRET_KEY = process.env.MASTER_SECRET_KEY || "3620192373285";
      const hashedInput = hashSecretKey(secretKey.toString());
      const hashedMaster = hashSecretKey(MASTER_SECRET_KEY);
      if (hashedInput !== hashedMaster) {
        res.status(403).json({ error: "Invalid secret key" });
        return;
      }
      const settings2 = await storage.getSettings();
      if (settings2) {
        const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
        await storage.updateSettings({
          licenseExpiryDate: today,
          licenseStatus: "deactivated"
        });
        invalidateCache("settings");
        console.log("License deactivated by admin with valid secret key");
        res.json({
          success: true,
          message: "License has been deactivated. The software will require reactivation.",
          expiryDate: today
        });
      } else {
        res.status(404).json({ error: "Settings not found" });
      }
    } catch (error) {
      console.error("Error deactivating license:", error);
      res.status(500).json({ error: "Failed to deactivate license" });
    }
  });
  app2.post("/api/license/activate", async (req, res) => {
    try {
      const { secretKey } = req.body;
      if (!secretKey) {
        res.status(400).json({ error: "Secret key is required" });
        return;
      }
      const MASTER_SECRET_KEY = process.env.MASTER_SECRET_KEY || "3620192373285";
      const hashedInput = hashSecretKey(secretKey.toString());
      const hashedMaster = hashSecretKey(MASTER_SECRET_KEY);
      if (hashedInput !== hashedMaster) {
        res.status(403).json({ error: "Invalid secret key" });
        return;
      }
      const futureDate = /* @__PURE__ */ new Date();
      futureDate.setFullYear(futureDate.getFullYear() + 10);
      const expiryDate = futureDate.toISOString().split("T")[0];
      const settings2 = await storage.getSettings();
      if (settings2) {
        await storage.updateSettings({
          licenseExpiryDate: expiryDate,
          licenseStatus: "active"
        });
        invalidateCache("settings");
        console.log("License reactivated with valid secret key");
        res.json({
          success: true,
          message: "License successfully reactivated!",
          expiryDate
        });
      } else {
        res.status(404).json({ error: "Settings not found" });
      }
    } catch (error) {
      console.error("Error activating license:", error);
      res.status(500).json({ error: "Failed to activate license" });
    }
  });
  app2.post("/api/pos/offline-sales", async (req, res) => {
    try {
      const { saleData, items, offlineId, timestamp } = req.body;
      if (!offlineId) {
        res.status(400).json({ error: "Offline ID is required" });
        return;
      }
      const pendingSale = await storage.createPendingSale({
        offlineId,
        saleData: JSON.stringify(saleData),
        items: JSON.stringify(items),
        timestamp: new Date(timestamp),
        status: "pending",
        attempts: 0
      });
      res.json({
        success: true,
        pendingSale,
        message: "Sale stored offline, will sync when online"
      });
    } catch (error) {
      console.error("Error storing offline sale:", error);
      res.status(500).json({ error: "Failed to store offline sale" });
    }
  });
  app2.post("/api/pos/sync-pending", async (req, res) => {
    try {
      const { offlineIds } = req.body;
      const pendingSales = await storage.getPendingSales();
      const results = [];
      for (const pending of pendingSales) {
        if (offlineIds && !offlineIds.includes(pending.offlineId)) {
          continue;
        }
        try {
          const saleData = JSON.parse(pending.saleData);
          const items = JSON.parse(pending.items);
          const sale = await storage.createSale(saleData, items);
          await storage.updatePendingSale(pending.id, {
            status: "synced",
            syncedAt: /* @__PURE__ */ new Date(),
            syncedSaleId: sale.id,
            attempts: pending.attempts + 1
          });
          results.push({
            offlineId: pending.offlineId,
            success: true,
            saleId: sale.id
          });
        } catch (error) {
          await storage.updatePendingSale(pending.id, {
            attempts: pending.attempts + 1,
            lastError: error.message
          });
          results.push({
            offlineId: pending.offlineId,
            success: false,
            error: error.message
          });
        }
      }
      res.json({
        success: true,
        results,
        message: `Processed ${results.length} pending sales`
      });
    } catch (error) {
      console.error("Error syncing pending sales:", error);
      res.status(500).json({ error: "Failed to sync pending sales" });
    }
  });
  app2.get("/api/pos/pending-sales", async (req, res) => {
    try {
      const pendingSales = await storage.getPendingSales();
      res.json(pendingSales);
    } catch (error) {
      console.error("Error fetching pending sales:", error);
      res.status(500).json({ error: "Failed to fetch pending sales" });
    }
  });
  app2.delete("/api/pos/pending-sales/:id", async (req, res) => {
    try {
      await storage.deletePendingSale(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting pending sale:", error);
      res.status(500).json({ error: "Failed to delete pending sale" });
    }
  });
  app2.get("/api/pos/connectivity", async (_req, res) => {
    try {
      await storage.getSettings();
      res.json({ online: true, timestamp: (/* @__PURE__ */ new Date()).toISOString() });
    } catch (error) {
      res.json({ online: false, timestamp: (/* @__PURE__ */ new Date()).toISOString() });
    }
  });
  const httpServer = createServer(app2);
  return httpServer;
}

// server/static.ts
import express from "express";
import fs4 from "fs";
import path4 from "path";
import { fileURLToPath as fileURLToPath2 } from "url";
function serveStatic(app2) {
  const __dirname = path4.dirname(fileURLToPath2(import.meta.url));
  const distPath = path4.resolve(__dirname, "public");
  if (!fs4.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }
  app2.use(express.static(distPath));
  app2.use("*", (_req, res) => {
    res.sendFile(path4.resolve(distPath, "index.html"));
  });
}

// server/utils.ts
function log(message, source = "express") {
  const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}

// server/index.ts
init_db();
var app = express3();
app.use(compression({
  level: 6,
  // Balanced compression level (1-9, higher = more compression but slower)
  threshold: 1024,
  // Only compress responses larger than 1KB
  filter: (req, res) => {
    if (req.headers["x-no-compression"]) {
      return false;
    }
    return compression.filter(req, res);
  }
}));
app.use(express3.json({
  verify: (req, _res, buf) => {
    req.rawBody = buf;
  }
}));
app.use(express3.urlencoded({ extended: false }));
app.use((req, res, next) => {
  const start = Date.now();
  const path7 = req.path;
  let capturedJsonResponse = void 0;
  const originalResJson = res.json;
  res.json = function(bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path7.startsWith("/api")) {
      let logLine = `${req.method} ${path7} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }
      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "\u2026";
      }
      log(logLine);
    }
  });
  next();
});
(async () => {
  try {
    if (!isDatabaseReady()) {
      console.error("[Server] Database not initialized!");
      process.exit(1);
    }
    console.log("[Server] Database is ready");
    console.log("[Server] Registering API routes...");
    const server = await registerRoutes(app);
    app.use((err, _req, res, _next) => {
      const status = err.status || err.statusCode || 500;
      const message = err.message || "Internal Server Error";
      res.status(status).json({ message });
      throw err;
    });
    if (app.get("env") === "development") {
      const { setupVite: setupVite2 } = await init_vite().then(() => vite_exports);
      await setupVite2(app, server);
    } else {
      serveStatic(app);
    }
    const port = parseInt(process.env.PORT || "5000", 10);
    server.listen(port, "0.0.0.0", () => {
      log(`[Server] serving on port ${port}`);
    });
    process.on("SIGINT", () => {
      log("[Server] Shutting down gracefully...");
      process.exit(0);
    });
    process.on("SIGTERM", () => {
      log("[Server] Shutting down gracefully...");
      process.exit(0);
    });
  } catch (error) {
    console.error("[Server] \u274C FATAL ERROR starting server:", error);
    console.error("[Server] Stack trace:", error instanceof Error ? error.stack : String(error));
    process.exit(1);
  }
})();

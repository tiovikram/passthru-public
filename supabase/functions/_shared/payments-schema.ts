import { timestamp, text, pgTable } from "npm:drizzle-orm/pg-core";
import { sql } from "npm:drizzle-orm";

export const payments = pgTable('payments', {
    transactionId: text('transaction_id').notNull(),
    createdAt: timestamp('created_at').notNull().default(
        sql`NOW() AT TIME ZONE 'UTC'`,
    ),
    updatedAt: timestamp('updated_at').notNull().default(
        sql`NOW() AT TIME ZONE 'UTC'`,
    ),
    userEmail: text('user_email').notNull(),
    stripeCustomerId: text('stripe_customer_id').notNull(),
    products: text('products').array().notNull().default(
        sql`{}::text[]`,
    ),
});
import * as schema from "./schema.ts";

import { drizzle } from 'npm:drizzle-orm/postgres-js'
import process from "node:process";
import postgres from 'npm:postgres'

const connectionString = process.env.DATABASE_URL!;
console.log("connection String", connectionString);

// Disable prefetch as it is not supported for "Transaction" pool mode
export const client = postgres(connectionString, { prepare: false })
export const db = drizzle(client, { schema });
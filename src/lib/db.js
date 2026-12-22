import { Pool, neonConfig } from "@neondatabase/serverless";
import pg from "pg";
import { drizzle as localDrizzle } from "drizzle-orm/node-postgres";
import { drizzle } from "drizzle-orm/neon-serverless";
import ws from "ws";

neonConfig.webSocketConstructor = ws;

const connectionString = process.env.DATABASE_URL;
const local = connectionString && ["127.0.0.1", "localhost", "[::1]"].includes(
  new URL(connectionString).hostname,
);

export const db = local
  ? localDrizzle({ client: new pg.Pool({ connectionString }) })
  : drizzle({ client: new Pool({ connectionString }) });

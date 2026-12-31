import "server-only";
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import { config } from "../config";
import * as schema from "./schema";

export type Db = PgDatabase<PgQueryResultHKT, typeof schema>;
export type Tx = Parameters<Parameters<Db["transaction"]>[0]>[0];
export * from "./schema";

/** Live: a Postgres server. Local: the same Postgres, in a folder, with nothing to install. */
async function connect(): Promise<Db> {
  if (config.databaseUrl) {
    const [{ drizzle }, { Pool }] = await Promise.all([import("drizzle-orm/node-postgres"), import("pg")]);
    return drizzle(new Pool({ connectionString: config.databaseUrl, max: 5 }), { schema }) as unknown as Db;
  }
  const [{ drizzle }, { migrate }, { PGlite }] = await Promise.all([import("drizzle-orm/pglite"), import("drizzle-orm/pglite/migrator"), import("@electric-sql/pglite")]);
  const folder = process.env.LOCAL_DATA ?? ".data";
  const local = drizzle(await PGlite.create(folder === "memory" ? undefined : folder), { schema });
  await migrate(local, { migrationsFolder: "server/db/migrations" });
  return local as unknown as Db;
}

// Kept on globalThis, so that a reload while developing does not open it twice.
const store = globalThis as { scopeguardDb?: Promise<Db> };

export function getDb(): Promise<Db> {
  store.scopeguardDb ??= connect().catch((error) => { store.scopeguardDb = undefined; throw error; });
  return store.scopeguardDb;
}

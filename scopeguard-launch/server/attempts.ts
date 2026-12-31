import "server-only";
import { eq, sql } from "drizzle-orm";
import { attempts, getDb } from "./db";
import { MINUTE, fromNow } from "./time";

type Limit = { most: number; minutes: number };
export const TRIES = {
  login: { most: 5, minutes: 15 },
  signup: { most: 10, minutes: 15 },
  email: { most: 5, minutes: 15 },
  clientLink: { most: 20, minutes: 10 },
  clientText: { most: 10, minutes: 60 },
} satisfies Record<string, Limit>;
export type Tries = keyof typeof TRIES;

const keyOf = (kind: Tries, who: string) => `${kind}:${who}`;

/** Counts one try. False when there were too many. */
export async function countTry(kind: Tries, who: string) {
  const { most, minutes } = TRIES[kind];
  const db = await getDb();
  const over = sql`${attempts.resetAt} < now()`;
  const [row] = await db.insert(attempts).values({ key: keyOf(kind, who), count: 1, resetAt: fromNow(minutes * MINUTE) })
    .onConflictDoUpdate({ target: attempts.key, set: { count: sql`case when ${over} then 1 else ${attempts.count} + 1 end`, resetAt: sql`case when ${over} then excluded.reset_at else ${attempts.resetAt} end` } })
    .returning({ count: attempts.count });
  return row.count <= most;
}

/** Looks without counting. */
export async function isBlocked(kind: Tries, who: string) {
  const db = await getDb();
  const [row] = await db.select().from(attempts).where(eq(attempts.key, keyOf(kind, who)));
  return !!row && row.resetAt > new Date() && row.count >= TRIES[kind].most;
}

export async function clearTries(kind: Tries, who: string) {
  await (await getDb()).delete(attempts).where(eq(attempts.key, keyOf(kind, who)));
}

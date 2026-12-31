import "server-only";
import { eq } from "drizzle-orm";
import { getDb, handledEvents } from "./db";

/** Runs the work once for each notice. If the work fails, the notice is forgotten, so the service can send it again. */
export async function handleOnce(id: string, work: () => Promise<void>) {
  const db = await getDb();
  if (!(await db.insert(handledEvents).values({ id }).onConflictDoNothing().returning()).length) return;
  try { await work(); } catch (error) {
    await db.delete(handledEvents).where(eq(handledEvents.id, id));
    throw error;
  }
}

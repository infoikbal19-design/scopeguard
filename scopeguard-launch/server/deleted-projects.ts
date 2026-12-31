import "server-only";
import { and, eq } from "drizzle-orm";
import { lockAccount, type Account } from "./accounts";
import { getDb, projects, type Tx } from "./db";
import { notify } from "./emails/send";
import * as mail from "./emails/templates";
import { clientNews, isRestorable, ownedRows, projectRows } from "./projects";
import { projectMail, toClient } from "./requests";

const lockOwn = async (tx: Tx, account: Account, id: string) =>
  (await tx.select().from(projects).where(and(eq(projects.id, id), eq(projects.accountId, account.id))).for("update"))[0];
const waitingTitles = async (tx: Tx, id: string) => (await projectRows(tx, id)).own.filter((r) => r.status === "pending").map((r) => r.title);

/** `writes` is how often the client had written when the page was opened. If they wrote since, nothing is deleted. */
export async function deleteProject(account: Account, id: string, writes: number) {
  const result = await (await getDb()).transaction(async (tx) => {
    await lockAccount(tx, account.id);
    const project = await lockOwn(tx, account, id);
    if (!project || project.deletedAt) return { ok: false, problem: "gone" } as const;
    const news = clientNews(await projectRows(tx, id), project.client);
    if (news.length > writes) return { ok: false, problem: "wrote", news: news[0], writes: news.length } as const;
    const waiting = await waitingTitles(tx, id);
    await tx.update(projects).set({ deletedAt: new Date(), toldDeleted: waiting.length > 0 }).where(eq(projects.id, id));
    return { ok: true, project, waiting } as const;
  });
  if (!result.ok) return result;
  const found = { project: result.project, account };
  if (result.waiting.length) await notify(mail.projectDeleted(projectMail(found), result.waiting), toClient(found));
  return { ok: true } as const;
}

/** Everything comes back as it was. The client is told only if they were told about the deletion. */
export async function restoreProject(account: Account, id: string) {
  const result = await (await getDb()).transaction(async (tx) => {
    const owner = await lockAccount(tx, account.id);
    const project = await lockOwn(tx, account, id);
    if (!project || !isRestorable(project, account.timeZone)) return { ok: false, problem: "gone" } as const;
    const { rows, use } = await ownedRows(tx, owner);
    if (!project.closedAt && !use.canCreate) {
      const active = rows.find((p) => !p.closedAt && !use.isReadOnly(p.id));
      return { ok: false, problem: "limit", active: active ? { id: active.id, name: active.name } : null } as const;
    }
    await tx.update(projects).set({ deletedAt: null, toldDeleted: false }).where(eq(projects.id, id));
    return { ok: true, project, waiting: project.toldDeleted ? await waitingTitles(tx, id) : [] } as const;
  });
  if (!result.ok) return result;
  const found = { project: result.project, account };
  if (result.waiting.length) await notify(mail.projectRestored(projectMail(found), result.waiting), toClient(found));
  return { ok: true, told: result.waiting.length > 0 } as const;
}

import "server-only";
import { and, eq, isNull } from "drizzle-orm";
import type { ImprovementForm } from "@/lib/validation";
import type { Account } from "./accounts";
import { accounts, getDb, improvements, projects } from "./db";
import { notify } from "./emails/send";
import * as mail from "./emails/templates";
import { toImprovement } from "./projects";
import { projectMail, toClient } from "./requests";

/** A project and its owner, by the portal link. Null for a wrong link, a deleted project and a closed account. */
export async function findPortal(token: string) {
  const [row] = await (await getDb()).select({ project: projects, account: accounts }).from(projects)
    .innerJoin(accounts, eq(accounts.id, projects.accountId)).where(and(eq(projects.portalToken, token), isNull(projects.deletedAt)));
  return row ?? null;
}

/** The client's side. A project that was just closed takes nothing new. */
export async function suggest(token: string, form: ImprovementForm) {
  const found = await findPortal(token);
  if (!found) return { ok: false, problem: "gone" } as const;
  const { project, account } = found;
  const idea = await (await getDb()).transaction(async (tx) => {
    const [now] = await tx.select().from(projects).where(eq(projects.id, project.id)).for("update");
    return now && !now.closedAt && !now.deletedAt ? (await tx.insert(improvements).values({ projectId: project.id, name: form.name.trim(), text: form.text.trim() }).returning())[0] : null;
  });
  if (!idea) return { ok: false, problem: "closed" } as const;
  if (account.emailAnswers) await notify(mail.newImprovement(projectMail(found), toImprovement(idea, [], account.timeZone)), { to: account.email });
  return { ok: true } as const;
}

async function findOwn(account: Account, id: string) {
  const [row] = await (await getDb()).select({ idea: improvements, project: projects }).from(improvements)
    .innerJoin(projects, eq(projects.id, improvements.projectId)).where(and(eq(improvements.id, id), eq(projects.accountId, account.id), isNull(projects.deletedAt)));
  return row ? { ...row, account } : null;
}

/** One reply. A project that is read-only can still reply, but a closed one cannot. */
export async function replyToImprovement(account: Account, id: string, text: string) {
  const found = await findOwn(account, id);
  if (!found || found.project.closedAt) return { ok: false, problem: "closed" } as const;
  const now = new Date();
  const [idea] = await (await getDb()).update(improvements).set({ reply: text.trim(), repliedBy: account.businessName!, repliedAt: now, seenAt: found.idea.seenAt ?? now }).where(and(eq(improvements.id, id), isNull(improvements.reply))).returning();
  if (!idea) return { ok: false, problem: "closed" } as const;
  await notify(mail.replyToImprovement(projectMail(found), toImprovement(idea, [], account.timeZone)), toClient(found));
  return { ok: true } as const;
}

export async function markImprovementSeen(account: Account, id: string) {
  if (await findOwn(account, id)) await (await getDb()).update(improvements).set({ seenAt: new Date() }).where(and(eq(improvements.id, id), isNull(improvements.seenAt)));
}

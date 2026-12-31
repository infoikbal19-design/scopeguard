import { createHmac } from "node:crypto";
import { eq } from "drizzle-orm";
import Stripe from "stripe";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { GET as daily } from "@/app/api/cron/daily/route";
import { POST as emailNotice } from "@/app/api/webhooks/email/route";
import { POST as stripeNotice } from "@/app/api/webhooks/stripe/route";
import { getDb, handledEvents } from "@/server/db";
import { makeRecord } from "@/server/record";
import type { ProjectPageData } from "@/server/projects";

/* What other services may call. The signatures are made here, not with the app's own code. */
const SECRET = Buffer.from("email secret").toString("base64");
beforeAll(() => {
  Object.assign(process.env, { CRON_SECRET: "cron secret", RESEND_WEBHOOK_SECRET: `whsec_${SECRET}`, STRIPE_SECRET_KEY: "sk_test_none", STRIPE_WEBHOOK_SECRET: "stripe secret" });
});
afterEach(() => vi.restoreAllMocks());
const post = (body: string, headers: Record<string, string>) => new Request("http://localhost/", { method: "POST", body, headers });

describe("the email service", () => {
  const signed = (body: string, id: string, time = Math.floor(Date.now() / 1000), key = "email secret") =>
    post(body, { "svix-id": id, "svix-timestamp": String(time), "svix-signature": `v1,wrong v1,${createHmac("sha256", key).update(`${id}.${time}.${body}`).digest("base64")}` });
  const body = JSON.stringify({ type: "email.bounced", data: { email_id: "nobody" } });

  it("is believed only with a right and recent signature", async () => {
    expect((await emailNotice(signed(body, "a"))).status).toBe(200);
    expect((await emailNotice(signed(body, "b", undefined, "other"))).status).toBe(400);
    expect((await emailNotice(signed(body, "c", Math.floor(Date.now() / 1000) - 600))).status).toBe(400);
    expect((await emailNotice(post(body, {}))).status).toBe(400);
    const kept = (await (await getDb()).select().from(handledEvents)).map((e) => e.id);
    expect(kept).toContain("a");
    expect(kept).not.toContain("b");
  });
});

describe("the payment service", () => {
  const client = new Stripe("sk_test_none");
  const notice = async (id: string, type = "price.created", secret = "stripe secret") => {
    const payload = JSON.stringify({ id, object: "event", type, data: { object: { id: "x" } } });
    return post(payload, { "stripe-signature": await client.webhooks.generateTestHeaderStringAsync({ payload, secret }) });
  };
  it("is believed only with a right signature", async () => {
    expect((await stripeNotice(await notice("evt_1"))).status).toBe(200);
    expect((await stripeNotice(await notice("evt_1"))).status).toBe(200); // Sent twice, handled once
    expect((await stripeNotice(await notice("evt_2", undefined, "other"))).status).toBe(400);
    expect((await (await getDb()).select().from(handledEvents).where(eq(handledEvents.id, "evt_1"))).length).toBe(1);
  });
});

describe("the daily work", () => {
  it("runs only for the one who knows the secret", async () => {
    const call = (value?: string) => daily(new Request("http://localhost/", { headers: value ? { authorization: value } : {} }));
    expect((await call()).status).toBe(401);
    expect((await call("Bearer wrong")).status).toBe(401);
    expect((await call("Bearer cron secret")).status).toBe(200);
  });
});

describe("the project record", () => {
  const data = (title: string, count = 1) => ({
    project: { id: "p", name: "Website redesign", client: "Harbor Bakery", currency: "USD", agreedBudget: 3000, agreedDeadline: "2027-01-29", hourlyRate: 40, revisionLimit: 2, deliverables: ["Home page"], exclusions: [], closedAt: "2027-01-01T10:00", state: "closed" },
    requests: Array.from({ length: count }, (_, i) => ({ id: String(i), title, clientMessage: "Hello", cost: 800, extraDays: 7, hours: 20, status: "included", savedAt: "2027-01-01T10:00", answer: null, messages: [] })),
    improvements: [{ id: "i", name: "Nadia", text: title, at: "2027-01-01T10:00", status: "open", reply: null, requestId: null }],
    current: { budget: 3000, deadline: "2027-01-29" },
  }) as unknown as ProjectPageData;
  it("works for a project that is still open", async () => {
    const open = data("Online ordering page");
    Object.assign(open.project, { closedAt: null, state: "active" });
    expect(Buffer.from((await makeRecord(open, "Alder Studio", "2027-01-02")).slice(0, 5)).toString()).toBe("%PDF-");
  });
  it.each([["other letters", "অনলাইন অর্ডার 🎂", 1], ["a very long word", "x".repeat(400), 1], ["many pages", "Online ordering page", 60]])("copes with %s", async (_, title, count) => {
    const file = await makeRecord(data(title, count), "Alder Studio", "2027-01-02");
    expect(Buffer.from(file.slice(0, 5)).toString()).toBe("%PDF-");
  });
});

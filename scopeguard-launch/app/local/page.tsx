import { desc } from "drizzle-orm";
import { connection } from "next/server";
import { endPlan, failRenewal, threeDaysLater } from "@/app/actions/local";
import { LocalPage, Step } from "@/components/local-page";
import { Section } from "@/components/ui/blocks";
import { getDb, outbox } from "@/server/db";
import { isLocal } from "@/server/config";
import { currentAccount } from "@/server/session";

export default async function Page() {
  await connection();
  const mails = isLocal ? await (await getDb()).select().from(outbox).orderBy(desc(outbox.createdAt)).limit(50) : [];
  return (
    <LocalPage title="Local tools" text="Only on your own computer. Nothing here is ever sent to anybody.">
      {(await currentAccount()) && (
        <Section title="Make something happen">
          <div className="flex flex-wrap gap-3">
            <Step action={threeDaysLater}>Three days pass</Step><Step action={failRenewal}>Renewal fails</Step><Step action={endPlan}>Paid plan ends</Step>
          </div>
        </Section>
      )}
      <Section title={`Emails (${mails.length})`}>
        {mails.map((m) => (
          <details key={m.id} className="rounded-card border border-border bg-card">
            <summary className="focus-ring cursor-pointer rounded-card p-4 text-body wrap-break-word"><span className="font-medium">{m.subject}</span><span className="block text-small text-muted-foreground">To {m.to}. From {m.from}</span></summary>
            <iframe title={m.subject} srcDoc={m.html.replace("<head>", '<head><base target="_top">')} className="h-160 w-full border-t border-border" />
            <pre className="overflow-x-auto border-t border-border p-4 text-small whitespace-pre-wrap">{m.text}</pre>
          </details>
        ))}
      </Section>
    </LocalPage>
  );
}

import { payLocally } from "@/app/actions/local";
import { LocalPage, Step } from "@/components/local-page";

export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <LocalPage title="Payment page stand-in" text="On the live site, the payment provider’s own page opens here. No card is needed.">
      <div className="flex flex-wrap gap-3">
        <Step action={payLocally} name="paid">Payment works</Step><Step action={payLocally} name="failed">Card is refused</Step><Step action={payLocally} name="late">Confirmation is late</Step><Step action={payLocally} name="stopped">Go back without paying</Step>
      </div>
    </LocalPage>
  );
}

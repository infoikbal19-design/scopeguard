import { fixCard } from "@/app/actions/local";
import { LocalPage, Step } from "@/components/local-page";

export const dynamic = "force-dynamic";

export default function Page() {
  return <LocalPage title="Card page stand-in" text="On the live site, the payment provider’s own page opens here, with the card and all receipts."><Step action={fixCard}>Use a card that works</Step></LocalPage>;
}

import { AskReset } from "@/components/auth/reset";
import { config } from "@/server/config";

export default function Page() {
  return <AskReset google={config.google !== null} />;
}

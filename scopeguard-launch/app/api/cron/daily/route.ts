import { config } from "@/server/config";
import { runDaily } from "@/server/daily";
import { sameText } from "@/server/secrets";

export async function GET(request: Request) {
  if (!sameText(request.headers.get("authorization") ?? "", `Bearer ${config.cronSecret}`)) return new Response("Not allowed", { status: 401 });
  return (await runDaily()) ? new Response("OK") : new Response("Some work failed. See the log.", { status: 500 });
}

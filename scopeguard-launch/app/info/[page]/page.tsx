import { notFound } from "next/navigation";
import { PublicPage } from "@/components/page-shell";
import { InlineMessage } from "@/components/ui/inline-message";
import { inlineLink } from "@/components/ui/text-link";
import { NAME, PATHS } from "@/lib/site";
import { config } from "@/server/config";

const TITLES: Record<string, string> = { terms: "Terms", privacy: "Privacy policy", help: "Help" };

export default async function Page({ params }: PageProps<"/info/[page]">) {
  const { page } = await params;
  const title = TITLES[page];
  if (!title) notFound();
  const email = config.helpEmail;
  return (
    <PublicPage home={PATHS.home} title={title} scene={page === "help" ? "idea" : "calm"}>
      {page === "help" ? (
        email ? <p className="text-body">Write to <a href={`mailto:${email}`} className={inlineLink}>{email}</a>. If you saw an error code, add it to your message.</p>
          : <InlineMessage tone="info" title="There is no help address yet" text="It will be here before the product opens." />
      ) : <InlineMessage tone="info" title="This text is not written yet" text={`The ${title.toLowerCase()} of ${NAME} must be here before the product opens.`} />}
    </PublicPage>
  );
}

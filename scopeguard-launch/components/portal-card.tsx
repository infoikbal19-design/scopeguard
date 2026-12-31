"use client";

import { Copy, ExternalLink } from "lucide-react";
import { Portrait } from "./art";
import { LinkField, useCopyLink } from "./copy-link";
import { Card, Toast } from "./ui/blocks";
import { Button } from "./ui/button";
import { InlineMessage } from "./ui/inline-message";
import { TextLink } from "./ui/text-link";

/** The link that the designer shares. `next` when sharing it is the next step, straight after saving the project. */
export function PortalCard({ href, closed, next }: { href: string; closed: boolean; next: boolean }) {
  const link = useCopyLink(href);
  return (
    <Card className="border-sky bg-sky shadow-none">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:gap-8">
        <Portrait of="client" className="size-18 max-lg:hidden" />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <h2 className="text-heading font-semibold">Client portal</h2>
          <p className="text-body">{closed ? "Your client can still read the history here, but cannot add anything." : "Your client can read the history, answer requests and suggest improvements here. No account needed."}</p>
        </div>
        <div className="flex min-w-0 flex-col gap-1 lg:w-panel">
          <div className="flex flex-col gap-3 md:flex-row">
            <LinkField link={link} className="flex-1" />
            <Button variant={next ? "primary" : "outline"} onClick={link.copy}><Copy aria-hidden />Copy link</Button>
          </div>
          <TextLink href={href} target="_blank" plain>See what your client sees<ExternalLink aria-hidden /></TextLink>
        </div>
      </div>
      {link.failed && <InlineMessage announce tone="error" title="We could not copy the link" text="It is selected above. Copy it yourself." />}
      <Toast text={link.copied ? "Link copied" : null} />
    </Card>
  );
}

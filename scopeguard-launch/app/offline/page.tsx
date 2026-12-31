/** Saved in the browser by public/sw.js. It has no scripts or style files to rely on, so everything it needs is here. */
import { NAME } from "@/lib/site";
import { COLORS } from "@/lib/tokens";
import { LogoMark, Scene } from "@/components/art";
import { PageTitle } from "@/components/page-shell";

const css = `body{margin:0;background:${COLORS.background};color:${COLORS.foreground};font:1rem/1.5 ui-sans-serif,system-ui,sans-serif}
.off header{display:flex;align-items:center;gap:.625rem;min-height:3.75rem;padding:0 1rem;background:${COLORS.brand};color:${COLORS.white};font-size:1.25rem;font-weight:600}
.off header svg{width:1.75rem}
.off main{max-width:35rem;margin:auto;padding:2.5rem 1rem}.off figure{display:flex;justify-content:center;margin:0 0 1.5rem;padding-top:2.5rem;border-radius:1.75rem;background:${COLORS.sky}}.off figure svg{display:block;height:7.5rem}
.off h1{margin:0;font-size:2rem;line-height:2.5rem;font-weight:600}
.off p{margin:.5rem 0 1.5rem;color:${COLORS["muted-foreground"]}}
.off a{display:inline-flex;align-items:center;min-height:3rem;padding:0 1.125rem;border-radius:.875rem;background:${COLORS.primary};color:${COLORS["primary-foreground"]};font-weight:600;text-decoration:none}`;

export default function Page() {
  return (
    <div className="off">
      <PageTitle>You are offline</PageTitle>
      <style>{css}</style>
      <header><LogoMark />{NAME}</header>
      {/* An empty address means the page that they wanted to open. */}
      <main><figure><Scene name="sleep" /></figure><h1>You are offline</h1><p>Check your connection, then try again.</p><a href="">Try again</a></main>
    </div>
  );
}

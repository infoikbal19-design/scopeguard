# ScopeGuard, the launch app
Build from the Paper file (page "04 Launch screens v5"), `../ideate-screen-spec-v5.md` and PRD v4.1. If they disagree, ask. `../scopeguard-app` is the old demo. Do not change it.
- Use only the tokens in `app/globals.css`. No hard-coded colours or spacing.
- Reuse components before creating new ones. Anything written twice moves to one place.
- Movement is CSS only, uses the `--animate-*` tokens, and stops for people who ask for less motion.
- After changing a drawing in `components/art.tsx`, run `npm run pictures`. Emails and the PDF use the saved pictures.
- Calculations live only in `lib/calculations.ts`, wording of money and dates in `lib/text.ts`, and field rules in `lib/validation.ts`. The browser and the server use the same ones.
- Check every rule and permission again on the server. Every query for a project or request starts from the account.
- Never show clients the hourly rate or the hours, on any page of the portal.
- Build every state listed for a screen.
- Check 390 px and 1440 px before calling a screen done.
- No real customer data in the code or tests. No secrets in the code.
- No features outside the PRD.

@AGENTS.md

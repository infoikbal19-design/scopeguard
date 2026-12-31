# ScopeGuard: AI-Native Design Work Sample

**Name:** Ikbal Mahmud
**Role applied for:** Product Designer (UI/UX)

## 1. Live link

- **Website:** https://scopeguard-sandy.vercel.app
- **Product screen, client portal (no login):** [PASTE PORTAL LINK]

States beyond the main flow: [page not found](https://scopeguard-sandy.vercel.app/abc). In the portal, press Approve without a name to see the error state.

## 2. Paper.design file link

https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK

Start with the page [04 Launch screens v5](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/PaJ). It is large and can take up to a minute to open. Tokens are on 01 Foundations and components are on 03 Components.

## 3. Screen recording (optional)

[PASTE LOOM LINK, or delete this section]

## 4. Write-up

**1. Project, audience and role**

ScopeGuard helps freelance designers price extra client requests and get approval before work starts. It is a self-initiated product that I began for this assessment. I worked alone, as product designer and director of the AI agent.

**2. How I used AI agents**

I used Claude Code with Paper's MCP server, and the browser when the MCP reached its daily limit. The agent drafted the PRD and flows, built the screens as HTML and placed them in Paper, created tokens and components, wrote the Next.js code and ran the tests. I chose the concept, set the product rules, approved each stage, reviewed the results and decided what to change.

**3. How this reduced frontend work**

There was no separate handoff. Color tokens have the same names and values in Paper and in the code: `--color-primary` is #0F5C49 in both. The agent turned the version 5 screens into React components, updating the working app in about 36 minutes. The design covers 271 states. I estimate a normal handoff and build would take [3 WEEKS].

**4. What kept the output consistent**

- **Tokens:** color, type, spacing and radius variables in Paper, matched by a Tailwind theme with the default colors and text sizes removed.
- **Components:** 159 in Paper, and shared React components in code.
- **AI instructions:** a CLAUDE.md file with rules such as "no hard-coded colours", "reuse components before creating new ones", "build every state" and "check 390 px and 1440 px".

**5. What I checked and fixed**

I reviewed the output and directed the fixes; the agent made the edits.

- Version 4 looked dull, so I asked for a full redesign with characters.
- The flow lacked an instant client link, project deletion and client feedback, so I added them.
- Some text ignored the tokens, so I had it all linked, and I changed the headings to Geist.
- On the deployed app, I found that Copy link failed, and had it fixed.

It has not been tested with real users yet.

---

# For the assessment page (not part of the Google Doc)

**Submission Link:** [PASTE GOOGLE DOC LINK]

**Description:**

ScopeGuard helps freelance designers price extra client requests and get approval before the work starts. I directed Claude Code with Paper.design to create the screens, tokens and components, then turn them into a live, responsive Next.js app. The design covers 271 states, including loading, empty and error.

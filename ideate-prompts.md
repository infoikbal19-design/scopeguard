# ScopeGuard: Ideate stage prompts

Copy one whole block at a time.

| Order | Prompt | Result |
| --- | --- | --- |
| 1 | I1. Concepts | `ideate-concepts.md` |
| 2 | Choose a concept (done: Concept A) | |
| 3 | I2. Journeys and information architecture | `ideate-journeys.md` |
| 4 | I3. Design guide, copy and tokens | `ideate-design-guide.md` |
| 5 | I4. Paper file and foundations | A Paper file |
| 6 | I5. Screen design | Screens in Paper and `ideate-screen-spec.md` |
| Optional | I6, I7, I8 | Skip these unless you have spare time |

## What to know first

- **Use the updated PRD.** The prompts name `ScopeGuard PRD v2.pdf`. The older `ScopeGuard PRD.pdf` lacks your three decisions.
- **I4, I5 and I6 use Paper, not Figma.** The guide wrote them for Figma, but your PRD says the design is made in Paper. I changed the tool rules and a few tool words. The other tasks and rules are the guide's own.
- **Watch the Paper limit.** Your PRD says the free plan allows 100 agent calls a week. I have not checked that figure. I4 and I5 ask the AI to estimate its calls first.
- **No blanks are left.** The frame links in I6 are filled in.
- **I1 needs one inclusive option.** I chose low vision on a phone, because clients read the approval page there. Change it if you prefer another.

## I1. Concepts

Run this first, then choose a concept.

```text
Product: ScopeGuard, a demo web app that helps freelance designers and small agencies price extra client requests and get them approved before doing the work. The designer compares a request with the agreed scope and marks it in or out of scope. Out-of-scope work gets a cost and extra days, and the client approves or declines it from a link.
User: use define-personas.md. The designer wants to protect time and income without damaging the relationship, and may be unsure about price or afraid to raise it. The client wants no surprise in cost or date, and arrives with little context. No real users have been interviewed. Do not treat simulation-analysis.md as evidence.
Problem or feature to improve: the statement agreed in define-problem.md: freelance and small-agency designers need a way to settle an extra request with their client before the work starts, because few feel very confident pricing their work and many are sometimes afraid to ask for more money. Focus on the Review request and Client approval screens.
Desired outcome: every extra request ends in a clear, recorded answer. A designer can log and price one in under 2 minutes, and a client can understand the new cost and date on one phone screen.
Limits: web app for desktop and phone; four screens, set by ScopeGuard PRD v2.pdf; no backend, accounts, payments or AI scope detection; submit on 4 January 2027. Bolder ideas may go beyond these limits, but mark them "Outside the PRD" and do not recommend them for this version.

Task:
1. Give at least ten different ideas, including small fixes and bolder options.
2. Develop the best three: how it works, main flow, benefit, risk, effort and accessibility.
3. Include an inclusive option for users with low vision, reading the client approval page on a phone with large text.
4. Recommend one and say what we must test.

Rules:
- Use only what I give you and what you can verify. Never invent research, quotes, numbers, roles or requirements. Label important claims Confirmed, Strongly Supported, Inferred, Assumption or Unknown.
- Write in plain language. If information is missing, write "Needs Input", carry on, and list your questions at the end.
- If you can save files, save the result as ideate-concepts.md. Do not overwrite or delete other work. Otherwise reply here.
```

## I2. Journeys and information architecture

Concept A was chosen on 29 December 2026.

```text
Product and chosen concept: ScopeGuard, a demo web app that helps freelance designers and small agencies price extra client requests and get them approved before doing the work. The designer compares a request with the agreed scope and marks it in or out of scope. Out-of-scope work gets a cost and extra days, and the client approves or declines it from a link. Chosen concept: A, "One shared view", in ideate-concepts.md. The agreed scope sits beside the request, the live preview is the client's own card, the client's words come first, and a short message is copied with the link. Use the inclusive version of the approval page.
Users and roles: Designer (primary): freelance or at a small agency; sees everything. Client (secondary): opens one link, often on a phone; sees one request and no internal data. There are no accounts or team roles. Both personas are Provisional.
Material: ScopeGuard PRD v2.pdf, define-brief.md, define-personas.md, define-priorities.md, ideate-concepts.md and sample-scope-draft.md (fictional sample content, approved). Include the request details panel, sending free extra work at $0, and the states listed for each screen. The app has no search and no sign-up; first use starts with sample projects. No real users have been interviewed. Do not treat simulation-analysis.md as evidence.
FigJam link: none

Task:
1. For each surface, map entry, onboarding, first use, daily use, child flows, errors and recovery.
2. Each step: ID, trigger, user action, decision, system response, outcome and next step.
3. Build a page tree with ID, parent, purpose, permission, navigation, search and states. Organize by user tasks.
4. Use a short code per surface (for example WEB-01, MOB-01).
5. If there is a FigJam link, draw the journeys and page tree there: rounded = start or end, square = action, diamond = decision, parallelogram = input, one color per surface.

Rules:
- The Figma rules below apply only when a FigJam link is given.
- Use only what I give you and what you can verify. Never invent research, quotes, numbers, roles or requirements. Label important claims Confirmed, Strongly Supported, Inferred, Assumption or Unknown.
- Write in plain language. If information is missing, write "Needs Input", carry on, and list your questions at the end.
- If you can save files, save the result as ideate-journeys.md. Do not overwrite or delete other work. Otherwise reply here.

Figma rules:
- Work in Figma or FigJam only in the browser (Claude in Chrome, on figma.com). Do not use Figma MCP tools.
- Confirm the open file matches the link above before changing anything.
- Check each change on screen. If an action fails twice, mark it Blocked and continue.
- Stop if Figma asks for a sign-in, CAPTCHA or upgrade, the wrong account is open, or the browser disconnects.
- Do not delete files or pages, change sharing, publish libraries or post comments.
```

## I3. Design guide, copy and tokens

Run this after I2. Add style references first if you have any you like.

```text
Product and users: ScopeGuard, a demo web app that helps freelance designers and small agencies price extra client requests and get them approved before doing the work. The designer compares a request with the agreed scope and marks it in or out of scope. Out-of-scope work gets a cost and extra days, and the client approves or declines it from a link. Designer (primary): freelance or at a small agency; sees everything. Client (secondary): opens one link, often on a phone; sees one request and no internal data. There are no accounts or team roles. Both personas are Provisional. Read ScopeGuard PRD v2.pdf, define-personas.md and ideate-journeys.md. Cover every component the PRD lists, plus the request details panel.
Style references: none
Brand rules: use these PRD values. They are a starting proposal, so report any that fail contrast.
- Primary / text on primary: #1D4ED8 / #FFFFFF
- Text / muted text: #18181B / #52525B
- Background / surface / border: #FAFAFA / #FFFFFF / #E4E4E7
- Success / warning / danger: #15803D / #B45309 / #B91C1C
- Font: Geist at 28, 20, 16, 14 and 12
- Spacing: 4, 8, 12, 16, 24, 32, 48
- Radius: 8 for controls, 12 for cards
- Tokens must map one to one to Tailwind variables
- Layouts at 390 and 1440 px; one column below 768 px; no sideways scrolling at 360 px
- WCAG 2.2 AA; touch targets of at least 44 px; status shown with text as well as color
- Light theme only. Label the app as a demo
- Copy must help the designer raise a cost without sounding like a confrontation, and must say plainly when extra work is free

Task:
1. Summarize the style references, if any.
2. Define layout, type, color, spacing, radius, elevation, icons (Lucide) and motion.
3. For each component: purpose, variants, states, behavior, responsive rules, accessibility and any shadcn/ui match.
4. Write copy rules: tone, button labels, terms and error messages (what happened, what to do, whether data is safe).
5. List base, semantic, text, effect and motion tokens.

Rules:
- Mark new values "Proposed".
- Use only what I give you and what you can verify. Never invent research, quotes, numbers, roles or requirements. Label important claims Confirmed, Strongly Supported, Inferred, Assumption or Unknown.
- Write in plain language. If information is missing, write "Needs Input", carry on, and list your questions at the end.
- If you can save files, save the result as ideate-design-guide.md. Do not overwrite or delete other work. Otherwise reply here.
```

## I4. Paper file and foundations

Changed from Figma to Paper. Open Paper and connect it first.

```text
Project: ScopeGuard; for the Doin Tech Product Designer assessment; status: in design; version 1
Paper file link: create new
Tokens and design guide: ideate-design-guide.md. If it does not exist, stop and tell me.

Task:
1. Open or create the file. Add any missing pages: 00 Cover, 01 Foundations, 03 Components, 04 Screens, 05 QA, 99 Archive.
2. Create the tokens with the exact names and values given. If one exists with another value, keep it and report both.
3. Document each group on 01 Foundations.
4. Make a cover frame with the project details, using those tokens.

Rules:
- Use only what I give you and what you can verify. Never invent research, quotes, numbers, roles or requirements. Label important claims Confirmed, Strongly Supported, Inferred, Assumption or Unknown.
- Write in plain language. If information is missing, write "Needs Input", carry on, and list your questions at the end.

Paper rules:
- Work in Paper with the connected Paper tools. Load the Paper guide first.
- Confirm the open file matches the link above before changing anything.
- Check each change on screen. If an action fails twice, mark it Blocked and continue.
- Stop if Paper asks for a sign-in or upgrade, the wrong file is open, or the connection drops.
- Do not delete files or pages, change sharing, publish libraries or post comments.
- The PRD says the free plan allows 100 agent calls a week. Estimate the calls first, do the most important work first, and save a list of what is left if you may run out.
```

## I5. Screen design

Changed from Figma to Paper. The file link from I4 is filled in. Run it again to continue.

```text
Journey: the designer logs an extra request, prices it and sends it; the client approves or declines; the designer sees the updated budget and deadline. Surface: web app. Design in this order: Review request, Client approval, Project with the request details panel, Dashboard.
Paper file link: https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK
Users and roles: Designer (primary): freelance or at a small agency; sees everything. Client (secondary): opens one link, often on a phone; sees one request and no internal data. There are no accounts or team roles. Both personas are Provisional.
Pages, design guide, tokens and copy rules: ScopeGuard PRD v2.pdf, ideate-journeys.md, ideate-design-guide.md and define-priorities.md. Use the PRD's sample data and exact totals.
Style reference: none
Sizes for this project: 1440 and 390 only. Drop 768.
Priority: finish the P0 screens at both sizes before other states. Leave P1 features until every P0 state is done.
Touch targets: at least 44 px, as the PRD asks.

Task:
1. List every screen, size and state first. States: default, empty, loading, error, disabled or read-only, restricted roles and edge cases. Explain any you skip.
2. Sizes: websites and web apps at 1440, 768 and 390; mobile apps at 390. Drop a web size only if I say so.
3. Build all default screens, then the other states, in batches of up to 30 frames without pausing.
4. Name frames like "MOB-02 - Discover / 390 / Default". Use flex layout, tokens, shared components and Lucide icons. Add a note under each: when it shows, what it does, what comes next, roles.
5. Take a screenshot of each frame, fix clipping or overlap, and save its link if Paper gives one.
6. Write a specification per screen: user goal, access, layout changes, components, tokens, interactions, validation, states, accessibility, content, links and acceptance criteria.

Rules:
- Reuse built frames. Report any that need changes instead of editing them.
- Meet WCAG 2.2 AA: text contrast 4.5:1 (large text 3:1), controls and focus 3:1, targets at least 24 by 24 px, visible focus and labels, never color alone, and a click or tap alternative to dragging.
- Use realistic content, labelled Sample data. No Lorem Ipsum. Keep what users typed after errors.
- Use only what I give you and what you can verify. Never invent research, quotes, numbers, roles or requirements. Label important claims Confirmed, Strongly Supported, Inferred, Assumption or Unknown.
- Write in plain language. If information is missing, write "Needs Input", carry on, and list your questions at the end.
- If you can save files, save the result as ideate-screen-spec.md. Do not overwrite or delete other work. Otherwise reply here.

Paper rules:
- Work in Paper with the connected Paper tools. Load the Paper guide first.
- Confirm the open file matches the link above before changing anything.
- Check each change on screen. If an action fails twice, mark it Blocked and continue.
- Stop if Paper asks for a sign-in or upgrade, the wrong file is open, or the connection drops.
- Do not delete files or pages, change sharing, publish libraries or post comments.
- The PRD says the free plan allows 100 agent calls a week. Estimate the calls first, do the most important work first, and save a list of what is left if you may run out.
```

## I6. Alternative visual direction (optional)

Skip this unless you have spare time after I5. The direction is only my suggestion. Changed from Figma to Paper.

```text
Direction name and style: Quiet paper: calm and warm, off-white surfaces, dark ink text, one deep green accent, clear sans-serif type, small radius, thin lines and almost no shadow. Reference: none.
Frames to recreate: Review request https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aAV (1440) and https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aBO (390); Client approval https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aC1 (1440) and https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aEI (390)

Task:
1. Define the principles, type, colors, spacing and component variants.
2. Recreate the same screens and states on 04 Screens in a group "Quiet paper (Exploration)".
3. Explain the main differences and what adopting it would take.

Rules:
- Do not change existing frames, components or tokens. Make exploration copies.
- Usability matters more than novelty.
- Use only what I give you and what you can verify. Never invent research, quotes, numbers, roles or requirements. Label important claims Confirmed, Strongly Supported, Inferred, Assumption or Unknown.
- Write in plain language. If information is missing, write "Needs Input", carry on, and list your questions at the end.

Paper rules:
- Work in Paper with the connected Paper tools. Load the Paper guide first.
- Confirm the open file matches the link above before changing anything.
- Check each change on screen. If an action fails twice, mark it Blocked and continue.
- Stop if Paper asks for a sign-in or upgrade, the wrong file is open, or the connection drops.
- Do not delete files or pages, change sharing, publish libraries or post comments.
- The PRD says the free plan allows 100 agent calls a week. Estimate the calls first, do the most important work first, and save a list of what is left if you may run out.
```

## I7. Logo and custom UI concepts (optional)

Skip this for the submission unless you need a mark. A plain text name is enough for a demo.

```text
Brand: ScopeGuard, a concept name that other products also use
Mission and audience: help freelance designers and small agencies settle extra client requests before the work starts
Visual style: calm, clear and fair to both sides; uses #1D4ED8 and the Geist typeface
Elements needed: a simple wordmark and a small app icon
Sizes and places used: 32 px browser icon, 180 px phone icon, and a header about 24 px high
Avoid: shields, locks, police or legal imagery, warning colors, and anything close to the logos of other ScopeGuard products

Task:
1. Propose three distinct directions with the reasoning for each.
2. For each, write an image-generation prompt with subject, style, colors, composition, size and exclusions.
3. For UI elements, define variants and states.

Rules:
- Keep designs original. Treat generated images as sketches, not editable UI files.
- Use only what I give you and what you can verify. Never invent research, quotes, numbers, roles or requirements. Label important claims Confirmed, Strongly Supported, Inferred, Assumption or Unknown.
- Write in plain language. If information is missing, write "Needs Input", carry on, and list your questions at the end.
```

## I8. Launch and marketing visuals (optional)

Skip this unless you want an image for the submission. It is not in the PRD.

```text
Product or event: ScopeGuard, a demo built for the Doin Tech Product Designer assessment
Audience: the assessment reviewers
Goal: help reviewers understand the project at a glance and open the demo
Assets and channels: one cover image for the Google Doc (1600 x 900 px) and one link preview image (1200 x 630 px)
Brand rules: use ideate-design-guide.md. Say that it is a demo. Do not claim that the idea is unique or tested with users.

Task:
1. Propose three campaign ideas and recommend one.
2. For each asset give the layout, headline, call to action, image prompt and alt text.

Rules:
- Do not invent testimonials, results or product claims.
- Use only what I give you and what you can verify. Never invent research, quotes, numbers, roles or requirements. Label important claims Confirmed, Strongly Supported, Inferred, Assumption or Unknown.
- Write in plain language. If information is missing, write "Needs Input", carry on, and list your questions at the end.
```

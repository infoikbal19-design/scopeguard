# ScopeGuard: Test stage prompts

Copy one whole block at a time. The order below fits this project, so the numbers are not in sequence.

| Order | Prompt | Result | When (PRD plan) |
| --- | --- | --- | --- |
| 1 | T3. Design audit | `test-audit.md` | Now |
| 2 | T4. Developer handoff | `test-handoff.md` | By 31 Dec |
| 3 | T5. Build for testing | A working app in `scopeguard-app/` | 1–2 Jan |
| 4 | Deploy (your decision, see below) | A live link | 2 Jan |
| 5 | T6. Design QA | `test-qa.md` | 3 Jan |
| 6 | T1. Usability test plan | `test-plan.md` | Before you invite anyone |
| 7 | T2. Test results | `test-findings.md` | Only after real sessions |
| When needed | T7. Log feedback, T8. Resolve feedback | `test-feedback.md`, updated screens | After a review |
| Optional | U1. Project notes | `project-log.md` | At the end of each work session |

If time runs short, do T3, T4, T5, the deploy step and T6. The Google Doc and the 200–400 word write-up are separate, and no prompt here covers them.

## What to know first

- **Test the Paper link logged out before T5.** The PRD says to ask Doin Tech before building further if the link needs a login.
- **I changed Figma to Paper** in the tool rules, as in the Ideate prompts. The other tasks and rules are the guide's own. I added project details at the top of the prompts, a size check in T5 (step 3) and a fallback in T8 (step 1).
- **Paper has a limit.** Its agent tools stopped at a daily limit on 29 December, so the prompts can fall back to your Chrome browser.
- **T2 needs real people.** Never fill it with simulated sessions. If you run none, say in the write-up that the design is untested.
- **Two prompts have blanks for you:** the comments in T7, and your hours in U1.
- **Keep the log.** Your write-up needs hours spent, what the agent did, what you did, what you fixed by hand, and a normal handoff estimate. U1 records this. Only you know your hours.

## T3. Design audit

Run this first. The AI that drew the screens may also be the one auditing them, so look at the important findings yourself.

```text
What to audit: the Paper file https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK (pages 02 User flow, 03 Components and 04 Screens), ideate-screen-spec.md, ideate-screen-audit.md, ideate-journeys.md and ideate-design-guide.md
Requirements: ScopeGuard PRD v2.pdf, define-problem.md and define-priorities.md. Audit P0 only. List P1 features that are not drawn separately, and do not take points off for them.
Stage: final screens, at 1440 and 390 only

Task:
1. Check requirement coverage, journeys, permissions, terms, contradictions, broken links and, where screens exist, missing states and sizes.
2. Score out of 100: coverage 15, user and task clarity 15, workflows 15, interaction and states 15, visual consistency 15, accessibility 10, responsive 5, design system 5, handoff readiness 5. Skip what does not apply yet and show the evidence.
3. Make a table: Problem, User, Must-have feature, Journey step, Page, Screen, Traced or Broken.
4. Verdict: Ready, Requires Review or Blocked.

Rules:
- A critical functional, privacy, safety or accessibility defect means Blocked, whatever the score.
- Do not invent links between items. Do not claim WCAG conformance from a visual check.
- Report only. Do not change the design.
- For the Paper link, read it with the connected Paper tools. If their limit is reached, read it in the browser with Claude in Chrome.
- Use only what I give you and what you can verify. Never invent research, quotes, numbers, roles or requirements. Label important claims Confirmed, Strongly Supported, Inferred, Assumption or Unknown.
- Write in plain language. If information is missing, write "Needs Input", carry on, and list your questions at the end.
- If you can save files, save the result as test-audit.md. Do not overwrite or delete other work. Otherwise reply here.
```

## T4. Developer handoff

Run this when you have dealt with anything Critical in T3.

```text
Journey: log an extra request, price it, send it, get an answer, and see the updated budget and deadline. Cover all P0 screens: Dashboard, Project, Request details, Review request, Client approval and Page not found.
Screen links, specification and tokens: ideate-screen-spec.md (frame links are in section 1), ideate-design-guide.md (tokens, components and messages), ideate-journeys.md, ScopeGuard PRD v2.pdf, test-audit.md, and the Paper file https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK
Avoid repeating: where ideate-screen-spec.md already answers something, point to its section. Give exact values for what it leaves out. Include the calculations, the data fields and the exact sample totals from the PRD.

Task:
For each screen give: design link, states, sizes and what changes, grid, spacing, type, token names and values, interactions and timing, validation, permissions, sample content, focus order, keyboard and screen-reader needs, assets and acceptance criteria. Then list open questions and anything hard to build.

Rules:
- Add no new behavior.
- Mark the handoff Partial if screens are missing, and list them.
- For the Paper link, read it with the connected Paper tools. If their limit is reached, read it in the browser with Claude in Chrome.
- Use only what I give you and what you can verify. Never invent research, quotes, numbers, roles or requirements. Label important claims Confirmed, Strongly Supported, Inferred, Assumption or Unknown.
- Write in plain language. If information is missing, write "Needs Input", carry on, and list your questions at the end.
- If you can save files, save the result as test-handoff.md. Do not overwrite or delete other work. Otherwise reply here.
```

## T5. Build for testing

This builds the app on your computer. It does not put it online.

```text
Journey: log an extra request, price it, send it, get an answer, and see the updated budget and deadline
Stack: Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui and Lucide icons. Data in localStorage under a versioned key. No backend.
Designs, handoff and tokens: test-handoff.md, ideate-screen-spec.md, ideate-design-guide.md, ScopeGuard PRD v2.pdf, and the Paper file https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK
Codebase: a new folder, scopeguard-app, inside the ScopeGuard project folder. Copy the "AI agent instructions" from the PRD into its CLAUDE.md.
Build order: calculations, saved data and sample data with tests; Review request; Client approval; Project with the request details panel; Dashboard and demo controls; Page not found. Build each screen's states with that screen.
Must match: Website redesign shows $3,480 and 2 February 2027 on load, and $4,280 and 9 February 2027 after the pending request is approved.
Scope: P0 only. Leave revision counts and other P1 features off the screens.
If the design and the PRD disagree, follow ideate-screen-spec.md, carry on, and list the difference for me at the end.
Every state must be reachable. For states that are hard to trigger, such as a failed save, give me written steps to reach each one.
Do not deploy, create accounts or push code anywhere. I will decide that after I see it.

Task:
1. Write a short plan, then build without pausing, one screen at a time.
2. Reuse existing components and tokens.
3. Screenshot each screen, compare it with the design and fix differences. Check 1440 and 390, and check that nothing scrolls sideways at 360.
4. Report screens built, screens Blocked and anything you could not match.

Rules:
- For the Paper link, read it with the connected Paper tools. If their limit is reached, read it in the browser with Claude in Chrome.
- Use only what I give you and what you can verify. Never invent research, quotes, numbers, roles or requirements. Label important claims Confirmed, Strongly Supported, Inferred, Assumption or Unknown.
- Write in plain language. If information is missing, write "Needs Input", carry on, and list your questions at the end.
```

### Then deploy

Try the app yourself first. When you are happy with it, say "Deploy it to Vercel". This makes it public, and you may need to sign in to Vercel yourself. Afterwards, open the live link logged out and on your phone.

## T6. Design QA

Run this on the live link, or on the local app if it is not online yet. The prompt works for both.

```text
Build: the app in scopeguard-app, and its live Vercel link if it has been deployed. State which one you tested.
Designs and specification: ideate-screen-spec.md, test-handoff.md, ideate-design-guide.md, ScopeGuard PRD v2.pdf, and the Paper file https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK
Sizes: 1440 and 390, plus a check that nothing scrolls sideways at 360
Also check: the whole flow from new request to approved budget and date; the exact sample totals in the PRD; that data survives a refresh; that "Reset demo" restores the sample data; that the client page never shows the hourly rate or designer navigation; and the PRD's "Done when" list.

Task:
1. Check every screen, size, state and role: layout, type, color, components, content, keyboard, focus, validation, permissions and edge cases.
2. State the version, environment and what you tested.
3. Table: ID, screen, size, state, expected, actual, steps, evidence, severity, suggested fix, status.

Rules:
- Severity: Critical blocks a task or exposes data to the wrong role; Major has a workaround; Minor is polish.
- Report only what you have evidence for and list what you could not check. Do not change design or code.
- For the Paper link, read it with the connected Paper tools. If their limit is reached, read it in the browser with Claude in Chrome.
- Use only what I give you and what you can verify. Never invent research, quotes, numbers, roles or requirements. Label important claims Confirmed, Strongly Supported, Inferred, Assumption or Unknown.
- Write in plain language. If information is missing, write "Needs Input", carry on, and list your questions at the end.
- If you can save files, save the result as test-qa.md. Do not overwrite or delete other work. Otherwise reply here.
```

This prompt only reports. To repair what it finds, say: "Fix the Critical and Major items in test-qa.md, then check them again."

A small browser window is not a real phone. Test on your own phone too, as the PRD plans for 3 January.

## T1. Usability test plan

You can run this early, so that you have time to invite people.

```text
Product or prototype: ScopeGuard, a demo web app that helps freelance designers and small agencies price extra client requests and get them approved before doing the work. Test the build in scopeguard-app, on its live link. If it is not ready, use the Paper frames in ideate-screen-spec.md.
Users: designers who are freelance or at a small agency, and clients who have approved or paid for design work. Try to include someone with low vision who uses large text on a phone. Use define-personas.md, which is Provisional, and the fit questions in research-questions.md.
Feature or risk to test: (1) Can a designer log and price an extra request in under 2 minutes? (2) Can a client on a phone say what changes, what it costs and the new date, from one screen? (3) Does either of them find the wording awkward or confrontational? (4) Is $0 extra work understood as extra but free?
Format: remote, one person at a time, 20 minutes or less. Designers use a computer. Clients use their own phone.
Limits: I have about one day (3 January 2027). Plan for 5 people, and give a smaller version for 3. Links to new requests open only in the browser that created them, so clients must use the sample request.

Task:
1. State the test goals and questions.
2. Define participant criteria and number.
3. Write realistic tasks with success criteria.
4. Choose metrics: completion, errors, time and ease rating.
5. Recommend tools, including accessibility checks.
6. Write the intro, consent wording, script and follow-up questions.

Rules:
- Task wording must not reveal the answer.
- Use only what I give you and what you can verify. Never invent research, quotes, numbers, roles or requirements. Label important claims Confirmed, Strongly Supported, Inferred, Assumption or Unknown.
- Write in plain language. If information is missing, write "Needs Input", carry on, and list your questions at the end.
- If you can save files, save the result as test-plan.md. Do not overwrite or delete other work. Otherwise reply here.
```

## T2. Test results

Run this only after real sessions. Save one file per person in a folder called `test-notes`, such as `designer-01.md`. Leave out names, companies and contact details.

```text
Test goals and tasks: test-plan.md
Session notes and measures: every file in the test-notes folder. If the folder is missing or empty, stop and tell me. Do not use simulation-analysis.md or the interview transcripts, because they are fictional.

Task:
1. Report results per task.
2. For each issue: what happened, how many participants, evidence, severity and suggested fix.
3. Say what worked and what to test again.

Rules:
- Critical blocks a task or exposes data to the wrong role. Major causes serious difficulty with a workaround. Minor is polish.
- Report counts, not percentages, for small samples.
- Use only what I give you and what you can verify. Never invent research, quotes, numbers, roles or requirements. Label important claims Confirmed, Strongly Supported, Inferred, Assumption or Unknown.
- Write in plain language. If information is missing, write "Needs Input", carry on, and list your questions at the end.
- If you can save files, save the result as test-findings.md. Do not overwrite or delete other work. Otherwise reply here.
```

## T7. Log feedback

Use this when someone reviews the design. Paste their comments where shown.

```text
Source: [PASTE THE COMMENTS HERE, with who said each one and when]
Existing log: test-feedback.md if it exists, otherwise none. If it exists, add to it and keep every earlier entry.

Task:
1. Add each new comment with an ID, severity (Critical, Major or Minor), date, reviewer, screen, exact words and what it affects.
2. Give each an empty checkbox for me to mark. Flag conflicting comments.

Rules:
- Do not change designs.
- For the Paper link, read it with the connected Paper tools. If their limit is reached, read it in the browser with Claude in Chrome.
- Use only what I give you and what you can verify. Never invent research, quotes, numbers, roles or requirements. Label important claims Confirmed, Strongly Supported, Inferred, Assumption or Unknown.
- Write in plain language. If information is missing, write "Needs Input", carry on, and list your questions at the end.
- If you can save files, save the result as test-feedback.md. Do not overwrite or delete other work. Otherwise reply here.
```

## T8. Resolve feedback (Paper)

First tick the items you want fixed in `test-feedback.md`.

```text
Feedback to resolve: only the ticked items in test-feedback.md. If none are ticked, stop and tell me.
Paper file link: https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK
Also update: the frame links in ideate-screen-spec.md and ideate-screen-audit.md for every frame you replace. Move each frame's note with it.

Task:
1. Save a named version of the file. If Paper has no way to do this, say so and carry on, because step 3 keeps the old frames.
2. For each item and size, duplicate the frame and edit the copy.
3. Move the old frame to 99 Archive with the date, put the new one in its place with the same name, and reconnect links.
4. Report items Resolved or Blocked, and whether handoff documents are now out of date.

Rules:
- Change only the listed items. If anything else changes, undo it.
- Edit a shared component or token only if the item says "global". Otherwise make a variant.
- Use only what I give you and what you can verify. Never invent research, quotes, numbers, roles or requirements. Label important claims Confirmed, Strongly Supported, Inferred, Assumption or Unknown.
- Write in plain language. If information is missing, write "Needs Input", carry on, and list your questions at the end.

Paper rules:
- Work in Paper with the connected Paper tools. Load the Paper guide first. If their limit is reached, use Paper in the browser with Claude in Chrome.
- Confirm the open file matches the link above before changing anything.
- Check each change on screen. If an action fails twice, mark it Blocked and continue.
- Stop if Paper asks for a sign-in, CAPTCHA or upgrade, the wrong account or file is open, or the connection drops.
- Do not delete files or pages, change sharing, publish libraries or post comments.
```

## U1. Project notes (optional)

Run this at the end of each work session. It keeps the log your write-up needs. Fill in your hours first.

```text
Action: end session
Details: hours I spent: [NUMBER]. What I did or fixed by hand: [A FEW WORDS, OR NONE]
Project folder or notes: the ScopeGuard project folder. Use project-log.md, and create it if it does not exist. Also record what the agent did in this session. If I gave no hours, write "Needs Input". Do not estimate them.

Task:
- Start session: report the last work, next step and open items. Change nothing.
- End session: record results, open items and next step.
- Log decision: record date, context, options, decision, reason and affected files. Mark any replaced decision Superseded.
- Add rule: save it to the project's instruction file. If it conflicts with a rule, show me both.

Rules:
- Add to existing records. Do not erase history.
- Use only what I give you and what you can verify. Never invent research, quotes, numbers, roles or requirements. Label important claims Confirmed, Strongly Supported, Inferred, Assumption or Unknown.
- Write in plain language. If information is missing, write "Needs Input", carry on, and list your questions at the end.
```

# ScopeGuard: Define stage prompts

Copy one whole block at a time. The tasks and rules are unchanged from the prompt guide.

| Order | Prompt | Saves |
| --- | --- | --- |
| 1 | D1. Product brief and problems | `define-brief.md` |
| 2 | Answer D1's Blocking questions (done 29 December) | |
| 3 | D2. User types and personas | `define-personas.md` |
| 4 | D3. Problem statement | `define-problem.md` |
| 5 | D4. Feature priorities | `define-priorities.md` |

Check each result before you use it in the next prompt. Do not start Ideate while a blocking question is open.

## How the simulated interviews are used

`ScopeGuard - Interview transcripts.md` says its interviews are fictional. I analyzed them in `simulation-analysis.md`, and the prompts now use that analysis to **find problems and gaps to check**. They do not use it as proof, so nothing from it can be marked Confirmed or Strongly Supported.

When you have real notes, save them in `research-notes/`, run R4, and add `research-synthesis.md` to the Material line of D1 and D2 and the Evidence line of D3. Also remove the sentence that says no real interviews have been held.

## D1. Product brief and problems

Run this first, then answer its Blocking questions.

```text
Product: ScopeGuard, a demo web app that helps freelance designers and small agencies price extra client requests and get them approved before doing the work. The designer compares each request with the agreed scope and marks it in or out of scope. Out-of-scope work gets a cost and extra days, and the client approves or declines it from a link. Every request ends in a recorded answer: included, approved or declined.
Material: ScopeGuard PRD.pdf, research-market.md, research-competitors.md and simulation-analysis.md (attach them if you are not working in the project folder). No real user interviews have been held. simulation-analysis.md covers 12 SIMULATED interviews, not real ones. Use its themes and questions to look for problems and gaps, and label each one Assumption (simulated). Never quote those people, present the counts as findings, or use them to raise confidence.

Task:
1. Write a brief: overview, business goals, users and roles, jobs to be done, value, core workflows, scope and exclusions, functional and non-functional requirements, platforms, constraints, success measures, risks and open questions.
2. List one main problem and its smaller problems. For each: struggle, cause, impact, user type and evidence. No solutions yet.
3. Check for missing cases: permissions, empty, loading, error and offline states, duplicates, undo, data retention and export, notifications and integration failure.
4. Ask me your questions, marked Blocking or Non-blocking.
5. Rate readiness: Ready, Partially Ready or Blocked.

Rules:
- Keep business goals separate from user needs. A stakeholder request is not a proven user need.
- Show both sides when sources disagree.
- Use only what I give you and what you can verify. Never invent research, quotes, numbers, roles or requirements. Label important claims Confirmed, Strongly Supported, Inferred, Assumption or Unknown.
- Write in plain language. If information is missing, write "Needs Input", carry on, and list your questions at the end.
- If you can save files, save the result as define-brief.md. Do not overwrite or delete other work. Otherwise reply here.
```

## D2. User types and personas

Run this after D1's questions are answered. Every persona should come out marked "Provisional", because there are no real interviews yet.

```text
Product: ScopeGuard, a demo web app that helps freelance designers and small agencies price extra client requests and get them approved before doing the work. The designer compares each request with the agreed scope and marks it in or out of scope. Out-of-scope work gets a cost and extra days, and the client approves or declines it from a link. Every request ends in a recorded answer: included, approved or declined.
Known user groups: freelance designers and designers at small agencies (primary); clients who hire them (secondary). The assessment reviewer also uses the demo, but is not a target user.
Material: ScopeGuard PRD.pdf, research-market.md, research-competitors.md and simulation-analysis.md (attach them if you are not working in the project folder). Also define-brief.md. Decisions made after the PRD: (1) a details panel on the Project page shows each request and, while it is pending, lets the designer copy its link or withdraw it; there is no fifth screen. (2) Extra work done free is sent to the client at a cost of $0; there is no new status. No real user interviews have been held. simulation-analysis.md covers 12 SIMULATED interviews, not real ones. Use its themes and questions to look for problems and gaps, and label each one Assumption (simulated). Never quote those people, present the counts as findings, or use them to raise confidence.

Task:
1. Define the user types and the surface each one uses (website, web app or mobile app).
2. For each persona: context, goals, jobs, behaviors, workarounds, needs, frustrations, environment, accessibility needs, first-time and returning behavior, and permissions.
3. State the evidence, confidence and unknowns for each.

Rules:
- Without real research, mark the persona "Provisional".
- Use only what I give you and what you can verify. Never invent research, quotes, numbers, roles or requirements. Label important claims Confirmed, Strongly Supported, Inferred, Assumption or Unknown.
- Write in plain language. If information is missing, write "Needs Input", carry on, and list your questions at the end.
- If you can save files, save the result as define-personas.md. Do not overwrite or delete other work. Otherwise reply here.
```

## D3. Problem statement

The square brackets in Task 1 are the sentence pattern for the AI to fill. Leave them as they are.

```text
Product or feature: ScopeGuard, a demo web app that helps freelance designers and small agencies price extra client requests and get them approved before doing the work. The designer compares each request with the agreed scope and marks it in or out of scope. Out-of-scope work gets a cost and extra days, and the client approves or declines it from a link. Every request ends in a recorded answer: included, approved or declined.
User: freelance designers and designers at small agencies (primary); their clients (secondary)
Evidence: research-market.md, research-competitors.md and simulation-analysis.md (attach them if you are not working in the project folder). Unbilled extra work is reported by agencies, in surveys run by a company that sells billing software. For freelance designers it is an Assumption. How clients decide is Unknown. No real user interviews have been held. simulation-analysis.md covers 12 SIMULATED interviews, not real ones. Use its themes and questions to look for problems and gaps, and label each one Assumption (simulated). Never quote those people, present the counts as findings, or use them to raise confidence.

Task:
1. Write three versions in this form: [user] needs a way to [goal] because [obstacle shown by evidence].
2. Recommend one and say why.
3. Add three "How might we" questions and the signs that the problem is solved.

Rules:
- Do not put a solution inside the problem statement.
- Use only what I give you and what you can verify. Never invent research, quotes, numbers, roles or requirements. Label important claims Confirmed, Strongly Supported, Inferred, Assumption or Unknown.
- Write in plain language. If information is missing, write "Needs Input", carry on, and list your questions at the end.
- If you can save files, save the result as define-problem.md. Do not overwrite or delete other work. Otherwise reply here.
```

## D4. Feature priorities

Run this after D3, so that the main problem is settled.

```text
Product: ScopeGuard, a demo web app that helps freelance designers and small agencies price extra client requests and get them approved before doing the work. The designer compares each request with the agreed scope and marks it in or out of scope. Out-of-scope work gets a cost and extra days, and the client approves or declines it from a link. Every request ends in a recorded answer: included, approved or declined.
Main problem: use the recommended statement in define-problem.md, or the one I paste here. If there is neither, use this from the PRD and label it Assumption: clients often ask for work outside the original agreement, and the designer has no quick way to compare it with the agreed scope, show its cost and record the client's answer.
Desired outcome: every extra request ends in a clear, recorded answer, and the budget and deadline always reflect approved changes. The assessment reviewer can complete the whole flow without logging in.
Features: every requirement in ScopeGuard PRD.pdf (attach it if you are not working in the project folder). In short:
- Dashboard: summary figures, project list, demo banner and reset (P0); create project (P1)
- Project: deliverables and exclusions, original and current budget and deadline, revisions used, request history, new request (P0); filter by status (P1)
- Review request: request details, in or out of scope with a reason, hours, cost and extra days, live preview, send for approval (P0); save draft and unsaved-changes warning (P1)
- Client approval: plain summary, old and new cost and date, approve or decline, no internal data, back to designer view (P0)
- Request details panel on the Project page, with copy link and withdraw (decided after the PRD; no priority set yet)
- Extra work done free is sent at $0 (decided after the PRD; uses the existing form)
- The states listed for each screen
Already excluded by the PRD: accounts, real email, payments and invoices, contract upload, AI scope detection, team roles, charts, settings, dark mode, syncing between devices
Limits: one designer working with AI agents; submit on 4 January 2027, deadline 5 January; runs in the browser with no backend; Next.js, Tailwind and shadcn/ui; design in Paper, whose free plan allows 100 agent calls a week
Evidence note: simulation-analysis.md covers simulated interviews. Do not use it to rate value or confidence.

Task:
1. Rate each feature for user value, business value, confidence, effort, dependencies and risk.
2. Sort into Must, Should, Could and Won't.
3. Link every Must to a problem and a user.
4. List the top five in build order with reasons.

Rules:
- Use High, Medium and Low. Do not give false precision.
- Use only what I give you and what you can verify. Never invent research, quotes, numbers, roles or requirements. Label important claims Confirmed, Strongly Supported, Inferred, Assumption or Unknown.
- Write in plain language. If information is missing, write "Needs Input", carry on, and list your questions at the end.
- If you can save files, save the result as define-priorities.md. Do not overwrite or delete other work. Otherwise reply here.
```

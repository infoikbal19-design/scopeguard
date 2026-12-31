# D1. Product brief and problems: ScopeGuard

Written 29 December 2026. **Readiness: Ready for D2 to D4.** Both Blocking questions were answered on 29 December 2026; see section 4.

**Sources**

- **PRD**: `ScopeGuard PRD.pdf`, the version before the three decisions. `ScopeGuard PRD v2.pdf` now includes them
- **R1**: `research-market.md`
- **R2**: `research-competitors.md`
- **SIM**: `simulation-analysis.md`. These interviews are fictional, so anything from SIM is an *Assumption (simulated)*.

**Labels.** *Confirmed* on a product decision means the PRD states it. It does not mean users need it. No real users have been interviewed.

## 1. Brief

### Overview

ScopeGuard is a demo web app for freelance designers and small agencies. It helps them price extra client requests and get an answer before doing the work. It is a new project for the Doin Tech Product Designer assessment. *Confirmed (PRD)*

### Business goals

| Goal | Label |
| --- | --- |
| Submit a complete, working demo by 4 January 2027, one day before the deadline | Confirmed (PRD) |
| Let the reviewer finish the whole flow without logging in | Confirmed (PRD) |
| Show the full path from design in Paper to working code | Confirmed (PRD) |
| Revenue or growth goals | None stated; not needed for a demo |

### Users and roles

| User | Needs, as the PRD states them | Evidence for the need |
| --- | --- | --- |
| Freelance designer (primary) | Protect time and income without damaging the relationship | Assumption. R1 found no survey that measures unpaid extras for this group |
| Small-agency designer (primary) | The same | Strongly Supported that agencies lose money to unbilled work, but both surveys come from Ignition, which sells billing software (R1) |
| Client (secondary) | Understand what changes, the cost and the date | Assumption. R1 found no research on how clients decide |

The assessment reviewer uses the demo but is not a target user. There are no accounts or team roles. *Confirmed (PRD)*

### Jobs to be done

All are *Inferred* from the PRD:

- **Designer:** When a client asks for something new, I want to check it against what we agreed, so I can answer fairly and quickly.
- **Designer:** When a request is extra, I want to show its cost and time, so the client can decide before I start.
- **Client:** When I am asked to approve extra work, I want to see what changes, so I can answer with confidence.

### Value

- **Designer:** each request gets a clear, recorded answer. *Confirmed as the PRD's promise; the benefit is untested*
- **Client:** old and new cost and date are shown together. *Confirmed as a requirement; the benefit is untested*
- **Compared with others:** ScopePilot already offers a similar flow with AI, so the idea is not unique. The client's decision screen may be the difference, but rivals' real screens were not seen. *Inferred (R2)*

### Core workflow

1. The designer logs the request: title, client's words and date.
2. They compare it with the agreed scope, and choose in or out of scope with a reason.
3. **In scope:** mark as Included. This is final, and the client is not asked.
4. **Out of scope:** add hours, cost and extra days, check the preview, and send.
5. The client opens the link, then approves by typing their name, or declines with an optional comment.
6. If approved, the budget and deadline update. If declined, nothing changes.

*Confirmed (PRD)*

### Scope and exclusions

**In scope:** four screens (Dashboard, Project, Review request, Client approval), their listed states, and sample data.

**Out of scope:** accounts, real email, payments and invoices, contract upload, AI scope detection, team roles, charts, settings, dark mode, and syncing between devices.

*Confirmed (PRD)*

### Functional requirements

| Screen | Must work to submit (P0) | If time allows (P1) |
| --- | --- | --- |
| Dashboard | Project list, demo banner, reset with confirmation | Three summary figures (*made optional 29 December; P0 in the first PRD*); create project |
| Project | Deliverables, exclusions, original and current budget and deadline, request history, new request. *Added by decision B1:* request details panel with copy link and withdraw | Revisions used and the limit warning (*made optional 29 December; P0 in the first PRD*); filter by status |
| Review request | Request fields, scope choice with reason, hours, cost, extra days, live preview, send | Save draft, warning before leaving |
| Client approval | Plain summary, old and new values, approve or decline, no internal data, back to designer view | None |

Main rules: only approved requests change the totals; a sent request cannot be edited; a request can be answered once. *Confirmed (PRD)*

### Non-functional requirements

- WCAG 2.2 AA contrast, visible focus, full keyboard use, labelled fields, 44 px touch targets, and status never shown by color alone.
- Designed at 390 and 1440 px, with no sideways scrolling at 360 px.
- Data stays in the browser and survives a refresh.
- Calculations sit in one tested module.

*Confirmed (PRD)*

### Platforms and constraints

- Web app for desktop and mobile browsers. Next.js, TypeScript, Tailwind CSS and shadcn/ui, on Vercel with no backend.
- Seven days, 29 December to 4 January. Paper's free plan allows 100 agent calls a week.

*Confirmed (PRD)*

### Success measures

| Measure | Target | How to check it now |
| --- | --- | --- |
| Log and price a request | Under 2 minutes | Time a few people using the demo |
| Client understands cost and date | On one phone screen | Ask someone to repeat the new cost and date |
| Totals are right | Always match approved changes | Automated tests and sample data |
| Reviewer completes the flow | No login | Test the live link while logged out |

The first two are design targets and have not been tested. *Confirmed (PRD)*

### Risks

| Risk | Label |
| --- | --- |
| Doing small extras free is quicker than using any tool | Inferred (R1) |
| The problem is assumed for freelancers, not shown | Confirmed gap (R1) |
| Simulated interviews could be mistaken for research in the write-up | Inferred |
| Reviewers may know similar tools, including others named ScopeGuard | Inferred (R2) |
| A link to a newly created request will not open on another device | Confirmed (PRD) |

## 2. Problems

**Main problem:** when a client asks for something extra, the two sides have no shared, timely way to settle whether it is extra, what it changes, and what was decided.

| Problem | Struggle | Cause | Impact | User | Evidence |
| --- | --- | --- | --- | --- | --- |
| **Main** | Settling an extra request before work starts | Requests arrive casually, away from the agreement (PRD) | Unpaid work or a tense conversation | Both | Unbilled work: Strongly Supported for agencies (R1). Rest: Assumption |
| **P1. Is it extra?** | Judging whether a request fits the agreement | Vague scope, or relying on memory | Wrong or slow answers | Designer | Assumption (PRD, simulated) |
| **P2. What is it worth?** | Putting a price and time on it | Low pricing confidence | Undercharging, or not raising it | Designer | 12% of designers surveyed are very confident pricing work: Confirmed (R1). Link to extras: Inferred |
| **P3. How do I say it?** | Raising the cost | Fear of harming the relationship | Work absorbed in silence | Designer | 49% sometimes fear asking for a higher rate: Confirmed (R1). Link to extras: Inferred |
| **P4. What changes for me?** | Understanding cost and delay before deciding | Told late, or not told | Surprise, dispute or refusal | Client | Assumption (simulated) |
| **P5. What did we decide?** | Proving what was agreed, and by whom | Answers spread over chat and email | Disputes about payment | Both | One HoneyBook user's report of a dispute (R2). How common: Unknown |

**Where sources disagree**

- **Is extra work a loss or a choice?** Ignition's surveys treat unbilled work as lost revenue. R1 notes that doing small extras free may be deliberate, to keep a client. Real interviews should settle this.
- **Is awkwardness always there?** The PRD says work goes unpaid *or* turns awkward. The simulation also imagines extras being priced and accepted easily. Neither is evidence.

## 3. Missing cases

"Gap" means the PRD does not say.

| Case | What the PRD says | Gap |
| --- | --- | --- |
| **Request details** | History shows requests with a status badge | The PRD has no screen or panel for this. **Decided (B1):** details panel on the Project page |
| **Withdraw** | A pending request can be withdrawn | The PRD has no control for it. **Decided (B1):** in the details panel |
| **Drafts** | A draft can be finished or deleted; saving one is P1 | No way to reopen or delete a draft |
| **Free extras** | Cost can be 0, but every out-of-scope request goes to the client | The PRD does not describe "extra, but free". **Decided (B2):** send it at $0 |
| **Permissions** | No login; the client page hides internal data | Anyone with the link can answer, and a typed name does not prove who they are. Acceptable for a demo if stated |
| **Empty** | No projects; no requests | The Create project form (P1) has no field for exclusions, so a new project would have none to compare against |
| **Loading** | Dashboard skeleton; a saving state on Review request | None for Project or Client approval; may not be needed, as data is local |
| **Errors** | Field errors; project or request not found | Storage full or blocked; copying the link fails |
| **Damaged data** | Sample data loads if saved data cannot be read | The user's own data disappears without a message |
| **Offline** | Nothing | What happens if the connection drops. Low priority for a demo |
| **Duplicates** | A request can be answered once | Pressing Send twice; the same request logged twice; two tabs open |
| **Several pending** | Previews show the effect of a request | Which totals a client sees if another request is approved first |
| **Undo** | Answers are final; reset asks for confirmation | No confirmation or undo for approve, decline or withdraw |
| **Revision limit** | A warning appears when it is used up | Whether another "included" revision is still allowed |
| **Retention and export** | Data stays in the browser; reset restores samples | No export, and the "record" is lost if browser data is cleared |
| **Record of approval** | Name, date and comment are stored | The totals and deadline the client saw are not stored |
| **Notifications** | No real email | How the designer learns of an answer: only by looking |
| **Other device** | New requests do not sync | The message a client sees when a new link fails elsewhere |
| **Integration failure** | No integrations | Does not apply |

**A mismatch in the sample data:** the PRD says every main state is visible on first visit, but there is no Draft or Withdrawn example.

## 4. Questions for you

### Blocking: both answered on 29 December 2026

These decisions are now in the PRD (`ScopeGuard PRD v2.pdf`).

**B1. Where does the designer open a request to see details, copy the link or withdraw it?**
**Decision:** a details panel on the Project page. There is no fifth screen. It shows the request, its scope reason, cost, days, status and the client's answer. While a request is pending, it also offers copy link and withdraw.

**B2. What should happen when work is out of scope but the designer wants to do it free?**
**Decision:** the designer sets the cost to $0 and still sends it. The client sees that it is extra and free, then approves or declines. No new status is added. Extra days still move the deadline if the client approves.

### Decided after D4, on 29 December 2026

The three summary figures and the revision count, with its limit warning, are optional. The updated PRD lists them as P1.

The problem statement in `define-problem.md` is agreed. It narrows the main problem in section 2 to the designer, with the client's surprise as the supporting problem.

### Non-blocking

1. Can a designer mark another revision as included after the limit is used? *Suggested: yes, with the warning.*
2. Should approve and decline ask for confirmation? *Suggested: no for approve, since typing a name already slows it down; yes for withdraw.*
3. Should the client's view keep the totals they saw when they answered? *Suggested: yes, or the record can change later.*
4. What should a new link say on another device? *Suggested: explain that this demo link works only in the browser that created it.*
5. Should the sample data include a Draft and a Withdrawn request? *Suggested: Withdrawn yes; Draft only if saving drafts is built.*
6. Freelancers or small agencies first? *Suggested: freelancers, as the PRD has no team roles. The evidence is stronger for agencies, so say this openly.*
7. Can you hold two or three real interviews before 4 January?
8. How will the write-up describe the simulated interviews? *Suggested: as a practice exercise, not as research.*

## 5. Readiness

**Ready for D2 to D4.** It was Partially Ready until B1 and B2 were answered.

- **Clear enough to continue:** users, scope, rules, main flow and technical approach.
- **Still open:** the Non-blocking questions above. The suggested answers there are not decisions yet.
- **Known weakness:** user needs are untested. This does not block a demo, but it must be stated, and personas must be marked "Provisional".

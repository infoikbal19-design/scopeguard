# D2. User types and personas: ScopeGuard

Written 29 December 2026. **Both personas are Provisional**, because no real users have been interviewed.

**Sources:** PRD (`ScopeGuard PRD.pdf`), R1 (`research-market.md`), R2 (`research-competitors.md`), Brief (`define-brief.md`) and SIM (`simulation-analysis.md`). SIM covers fictional interviews, so anything from it is an *Assumption (simulated)*.

**Labels:** *Confirmed (PRD)* means the PRD decides it. It does not mean users need it. I gave the personas no names, ages or quotes, because those would be invented.

## 1. User types

| User type | Role in the product | Surface | Persona |
| --- | --- | --- | --- |
| Freelance designer | Logs, judges, prices and sends requests | Web app, on desktop or phone | A |
| Designer at a small agency | The same | Same as above | A, with the differences listed below |
| Client | Reads the request, then approves or declines | Web app, one page opened from a link, designed for a phone | B |

There is no separate website or mobile app. *Confirmed (PRD)*

**Why two personas and not three:** the PRD gives freelancers and agency designers the same tasks, and there are no team roles. A third persona would not change any screen.

**Not a persona:** the assessment reviewer. They need to finish the flow without logging in, but they are not a target user.

## 2. Persona A: the designer who gets extra requests (Provisional, primary)

| | Description | Label |
| --- | --- | --- |
| **Context** | Sells design work with an agreed scope, budget and deadline. Clients ask for more after the work is agreed | Confirmed (PRD) as the target situation |
| **Goals** | Protect time and income without damaging the relationship | Assumption (PRD) |
| **Jobs** | Decide if a request is extra; put a cost and time on it; get an answer before starting | Inferred (Brief) |
| **Behaviors** | Prices some extras and does others free. In agencies, charging is inconsistent | Agencies: Strongly Supported (R1). Freelancers: Assumption |
| **Workarounds** | Do it free, send a revised contract, or send a separate invoice | Reported by founders and a vendor (R2). How common: Unknown |
| **Needs** | A quick comparison with the agreement, a starting price, and neutral words for the client | Inferred (R1) |
| **Frustrations** | Doubt about price: 12% of freelance designers surveyed are very confident pricing their work | Confirmed (R1) |
| | Fear of asking: 49% are sometimes afraid to ask for a higher rate | Confirmed for rates (R1). For extra requests: Inferred |
| **Environment** | Requests arrive in casual messages | Assumption (PRD, simulated) |
| **Accessibility needs** | No information about this group. The app must meet WCAG 2.2 AA | Needs: Unknown. Requirement: Confirmed (PRD) |
| **First visit** | Sees sample projects at once, with no sign-up | Confirmed (PRD) |
| **Return visits** | Sees their saved data in the same browser, and looks for answers to pending requests | First part: Confirmed (PRD). Second: Inferred |
| **Permissions** | Sees everything, including the hourly rate. Can create, send and withdraw requests, but cannot edit one after sending it | Confirmed (PRD) |

**How a small-agency designer may differ**

- Someone else may own the price or the client relationship. *Assumption (simulated)*
- The evidence of lost money is stronger here than for freelancers, though both surveys come from a company that sells billing software. *Strongly Supported (R1)*
- The PRD has no roles or internal sign-off, so this need is not covered. *Confirmed (PRD)*

**Evidence:** two agency surveys, one freelance designer survey, and founders' accounts.
**Confidence:** Medium for doubt about pricing. Low for everything about extra requests.
**Unknown:** how often extras go unpaid; what size of request is worth pricing; whether they would open a tool in place of replying in chat.

## 3. Persona B: the client who has to decide (Provisional, secondary)

| | Description | Label |
| --- | --- | --- |
| **Context** | Hired a designer, asked for something more, and received a link | Confirmed (PRD) as the target situation |
| **Goals** | Get the change they want without a surprise in cost or date | Assumption |
| **Jobs** | Understand why it is extra, what it costs and when the work will arrive, then answer | Inferred (PRD) |
| **Behaviors** | May not know that a request is extra when they make it | Assumption (simulated) |
| **Workarounds** | Ask in chat, or raise it when the invoice arrives | Assumption (simulated) |
| **Needs** | Old and new cost and date together, in plain words | Assumption (PRD, simulated) |
| **Frustrations** | Learning about the cost late; formal steps for small changes | Assumption (simulated) |
| **Environment** | Opens a link on a phone, perhaps between other tasks | Phone: Confirmed as a design target (PRD). The rest: Assumption |
| **Accessibility needs** | No information about this group. The app must meet WCAG 2.2 AA with 44 px touch targets | Needs: Unknown. Requirement: Confirmed (PRD) |
| **First visit** | Lands on the request with no explanation of ScopeGuard, and must trust the page quickly | Inferred |
| **Return visits** | Opens the same link and sees that it is already answered | Confirmed (PRD) |
| **Permissions** | Sees one request. Can approve by typing a name, or decline with an optional comment. Cannot see the hourly rate or other internal data | Confirmed (PRD) |

**Evidence:** almost none. R1 found no research on how clients decide. One HoneyBook user reports a dispute over an unapproved change.
**Confidence:** Low.
**Unknown:** what they need before saying yes; whether they can approve alone; whether they trust a link; what they do when unsure.

## 4. What the personas mean for the design

These are directions to test, not findings.

1. **The two users want different things from one request.** The designer needs speed; the client needs clarity. The live preview is where they meet.
2. **Doing it free is the designer's easiest option,** so logging a request must feel light.
3. **The client arrives without context.** The approval page should say who is asking, for which project, and why the request is extra.
4. **A client who is unsure has only two choices,** approve or decline. The optional decline comment is the only place to ask a question.

## 5. Questions

1. Freelancers or small agencies first? I put freelancers first because the PRD has no team roles. *Your decision is still open.*
2. Is the audience worldwide? The evidence is mostly from the US, UK and Australia.
3. Can you speak to even one real client? This is the weakest part of the evidence. Guide B in `research-questions.md` is ready.

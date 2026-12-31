# D4. Feature priorities: ScopeGuard

Written 29 December 2026.

- **Main problem** (`define-problem.md`): designers need a way to settle an extra request with their client before the work starts, because few feel very confident pricing their work and many are sometimes afraid to ask for more money.
- **Desired outcome:** every extra request ends in a clear, recorded answer; budget and deadline reflect approved changes; the reviewer finishes the flow without logging in.
- **Limits:** one designer with AI agents, no backend, submit on 4 January 2027.

All ratings are my judgement (*Inferred*). **User value** is untested. **Confidence** means how sure I am that the feature helps with the problem.

## 1. Ratings

"Business value" means value for the assessment. For **Effort** and **Risk**, Low is better.

| # | Feature | User value | Business value | Confidence | Effort | Depends on | Risk |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Calculations, saved data and sample data | High | High | High | Medium | None | Medium: wrong totals break trust |
| 2 | Review request: details, scope beside the request, in or out with reason | High | High | Medium | High | 1 | Medium: too slow, and doing it free wins |
| 3 | Hours, cost and extra days, with live preview | High | High | Medium | Medium | 1, 2 | Medium |
| 4 | Send for approval: copy link and open client view | High | High | Medium | Low | 1, 3 | Medium: new links work only in the same browser |
| 5 | Client approval: summary, old and new values, approve or decline | High | High | Medium | Medium | 1, 4 | Medium: least evidence about this user |
| 6 | Project page: scope, exclusions, original and current totals, history | High | High | Medium | Medium | 1 | Low |
| 7 | Request details panel with copy link and withdraw | Medium | High | Medium | Medium | 4, 6 | Medium: added after the PRD |
| 8 | Extra work sent at $0 | Medium | Low | Low | Low | 3, 5 | Low |
| 9 | Dashboard: project list | Medium | High | Medium | Low | 1 | Low |
| 10 | Demo banner, reset, and back to designer view | Low | High | High | Low | 1 | Low |
| 11 | Listed states: not found, already answered, withdrawn, field errors, empty | Medium | High | High | Medium | Each screen | Medium: easy to leave until too late |
| 12 | Dashboard: three summary figures | Low | Medium | Low | Low | 1, 9 | Low |
| 13 | Revisions used, and the limit warning | Medium | Medium | Low | Low | 1, 2 | Low |
| 14 | Warning before leaving with unsaved changes | Medium | Low | Medium | Low | 2 | Low |
| 15 | Save draft, then reopen or delete it | Low | Low | Low | Medium | 2, 6, 7 | Medium: the PRD does not say how to reopen one |
| 16 | Create project | Medium | Medium | Medium | Medium | 1, 9 | Medium: its form has no field for exclusions |
| 17 | Filter history by status | Low | Low | High | Low | 6 | Low |

WCAG 2.2 AA and the 390 and 1440 px layouts are not on this list. They are requirements for every screen, not features to trade away.

## 2. Must, Should, Could, Won't

| Group | Features |
| --- | --- |
| **Must** | 1 to 11 |
| **Should** | 12 Summary figures, 13 Revisions used and warning, 14 Unsaved-changes warning |
| **Could** | Tap the agreement to start the reason, and copy a short message with the link (both added with Concept A on 29 December, P1 in the PRD); then 16 Create project, 17 Filter history, 15 Save draft, in that order |
| **Won't, this version** | Accounts, real email, payments and invoices, contract upload, AI scope detection, team roles, charts, settings, dark mode, syncing between devices (all excluded by the PRD) |

**Where this differs from the PRD**

- **12 and 13 are now optional (decided 29 December 2026).** They were P0 in the first PRD and are P1 in `ScopeGuard PRD v2.pdf`. Build them after the Musts if time allows.
- **If 13 is not built,** leave the revision counts and the limit warning off the screens. The "Swap the hero photo" sample request still works as a normal Included request, and no budget or deadline changes.
- **14 is P1 in the PRD.** I place it above the other P1 items, because losing typed work adds effort to the step that must stay quick.
- **7 is new.** Without it nobody can withdraw a request, so the "Withdrawn" state could not be reached through the app.

## 3. Why each Must is a Must

Problem codes P1 to P5 come from `define-brief.md`. Persona A is the designer; Persona B is the client.

| Must | Problem | User |
| --- | --- | --- |
| 1 Calculations and data | P4 What changes for me? P5 What did we decide? | A and B |
| 2 Review request | P1 Is it extra? | A |
| 3 Cost, days and preview | P2 What is it worth? | A |
| 4 Send for approval | P3 How do I say it? | A |
| 5 Client approval | P4 What changes for me? P5 What did we decide? | B |
| 6 Project page | P1 Is it extra? P5 What did we decide? | A |
| 7 Details panel | P5 What did we decide? | A |
| 8 Extra work at $0 | P3 How do I say it? You decided this in B2, and it needs little more than clear wording | A and B |
| 9 Project list | Supports P1 and P5: the way to reach a project | A |
| 10 Demo controls | **No user problem.** Needed so the reviewer can finish and restart the flow | Reviewer |
| 11 Listed states | P5: a wrong or missing state makes the record unclear | A and B |

## 4. Top five, in build order

| Order | Build | Why now |
| --- | --- | --- |
| 1 | **Calculations, saved data and sample data** (1) | Every screen depends on it. The PRD gives exact totals to test against: $3,480 on load, then $4,280 after approval |
| 2 | **Review request, with cost and preview** (2, 3, 8) | The key screen, and the most effort. It must be quick enough to beat doing the work free |
| 3 | **Send and Client approval** (4, 5) | Completes the promise: a recorded answer. It also has the least evidence, so test it early |
| 4 | **Project page with details panel** (6, 7) | Shows that approval changed the totals, and gives a place to withdraw |
| 5 | **Project list and demo controls** (9, 10) | Lets a reviewer enter, finish and restart the flow |

- Build each screen's states (11) with that screen, not at the end.
- This is also the design order in the PRD: Review, Approval, Project, Dashboard.
- Put a first version online as soon as steps 1 to 3 work, so that link problems show up early.

**If time runs short,** drop in this order: 15, 17, 16, the two Concept A additions, 14, 12, 13. None of these stops the main flow.

## 5. Questions

**Needs your decision**

None. The three decisions are now in the PRD.

**Can wait**

1. If Create project is built, will its form include exclusions? *Suggested: yes, or the designer has less to compare a request with.*

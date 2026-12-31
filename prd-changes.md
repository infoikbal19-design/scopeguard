# PRD changes (applied)

**Applied on 29 December 2026** to the live PRD in Claude Docs, and exported as `ScopeGuard PRD v2.pdf`. Kept as a record of the eight edits. The first PDF is unchanged.

They cover the first three decisions. Later the same day, two P1 rows were added to Review request for Concept A: tapping the agreement starts the reason, and copying the link also copies a short message. The approved sample deliverables and exclusions were then added to Sample data. Finally, three decisions from I2 were added: the "Sent" view, keeping the totals the client saw, and confirming a withdrawal. After I3, the accepted color tokens and a pointer to `ideate-design-guide.md` were added. After I5, three rules were added: the "answer not saved" state on the client's page, no future dates in Date received, and limits of 80 characters for the client's name and 500 for the comment.

## Decision 1: request details panel

**Edit 1. Page 3, "2. Project", requirements table.** Add this row after "Request history with status badges and a "New request" button":

> | Requirement | Priority |
> | --- | --- |
> | Request details panel, opened from the request history: title, client's words, date received, scope and reason, cost, extra days, status, and the client's answer (name, date and comment). While a request is pending, it also has "Copy link" and "Withdraw" | P0 |

**Edit 2. Page 3, "2. Project", States line.**

- Find: `States: no requests yet; project not found.`
- Replace with:

> States: no requests yet; project not found; details panel open for each request status. Only a pending request shows "Copy link" and "Withdraw".

**Edit 3. Page 5, "Validation".**

- Find: `A sent request cannot be edited. Withdraw it and create a new one.`
- Replace with:

> A sent request cannot be edited. Withdraw it from the request details panel and create a new one.

## Decision 2: free extra work is sent at $0

**Edit 4. Page 4, "Business rules and data".** Add this bullet under "Calculations":

> Extra work done for free is still out of scope. The designer sets the cost to $0 and sends it for approval. It has no separate status. If the client approves, the budget stays the same and any extra days move the deadline.

**Edit 5. Page 4, "4. Client approval", requirements table.** Add this row after "Cost, extra days, new total and new deadline, each beside the old value":

> | Requirement | Priority |
> | --- | --- |
> | When the cost is $0, say plainly that the work is extra and that there is no charge | P0 |

## Decision 3: summary figures and revision count are optional

**Edit 6. Page 3, "1. Dashboard", requirements table.** On the row "Three summary figures: active projects, pending approvals with value, approved extra value", change `P0` to:

> P1

**Edit 7. Page 3, "2. Project", requirements table.** On the row "Revisions used out of the limit", change `P0` to:

> P1

**Edit 8. Page 4, "3. Review request", States line.**

- Find: `If the revision limit is used up, show a warning.`
- Replace with:

> P1, with the revision count: if the revision limit is used up, show a warning.

The revision fields, rule and sample data can stay as they are. They are simply not shown if the count is not built.

## Not included, because you have not decided

These are my suggestions from `define-brief.md`. Add them only if you agree:

- Ask for confirmation before withdrawing a request.
- Keep the old and new totals the client saw when they answered.
- Add a Withdrawn request to the sample data. The PRD says every main state is visible on first visit, but that one is not.
- Tell a client who opens a new link on another device that it works only in the browser that created it.

---

# Second update: the market launch

**Applied on 29 December 2026** to the live PRD in Claude Docs, after you said ScopeGuard is no longer a demo. Exported as `ScopeGuard PRD v3.pdf`. The first two PDFs are unchanged.

**Which one to use:** `ScopeGuard PRD v2.pdf` for the demo and the assessment. The live PRD, or v3, for the launch.

| Section | What changed |
| --- | --- |
| Overview | The product is for launch, and the requirements are marked as proposed |
| Users and goals | New goal for first-time use, what to measure, and a new list of what is left out |
| Core flow | The six parts of the journey, and Active and Closed projects |
| Screen requirements | From 4 screens to 11, plus emails. P0 now means "required to launch" |
| Business rules and data | Rules for links, answers, plans and accounts. New Account and Message records. One currency per account |
| Sample data | Now "Test data". Customers never see it |
| Technical requirements | Server, database, login, email and payments replace saving in the browser |
| Launch plan | New: stages without dates, a launch checklist, open decisions and risks |
| Assessment submission | The old plan, checklist and risks, unchanged, in their own section |

**Added beyond `ideate-user-flow-v3.md`:** a client-page preview that cannot be answered, replacing "Open client view"; a designer cannot answer their own request; reopening a closed project (P1); a logo for clients (P1); security, backup and testing rules.

**Not changed:** `scopeguard-app/CLAUDE.md` still has the demo rules. The PRD holds the new version of its text. Replace it when work on the launch version starts, not while you are finishing the demo.

---

# Third update: client portal, improvements and deleting a project

**Applied on 29 December 2026** to the live PRD in Claude Docs, to match `ideate-user-flow-v4.md`. Exported as `ScopeGuard PRD v4.pdf`. The first three PDFs are unchanged.

**Which one to use:** `ScopeGuard PRD v2.pdf` still covers the demo and the assessment. For the launch, use the live PRD, or v4.

| Section | What changed |
| --- | --- |
| Overview | Points to flow v4. Says that the new parts are not in the screens or the app yet |
| Users and goals | What each user does; a goal for finding the history. "A client portal" is no longer left out; client accounts still are |
| Core flow | From six parts to eight. Statuses for improvements |
| Screen requirements | From 11 screens to 12. New: 8. Client portal. Changed: Dashboard, Create project, Project, Review request, Client approval, Close project, Account and Emails. Screens after 8 have new numbers |
| Business rules and data | One portal link for each project, in place of one for each request. New rules for improvements and deleting. New Improvement and AgreementChange records |
| Design system, technical requirements | Three new components; deleting is all or nothing |
| Launch plan | Checklist, risks and three new open decisions: access to the portal, restoring a deleted project, and deleting a project with approvals |

**Addresses changed:** `/approve/[token]` is now `/portal/[token]/requests/[id]`, inside the new `/portal/[token]`.

**Not changed:** the assessment section, the test data, the screens in Paper, and `scopeguard-launch`. Its `CLAUDE.md` still points to PRD v3, which is what the app was built from. Change that line when the work on version 4 starts.

---

# Fourth update: no login for the portal, and 30 days to restore a project

**Applied on 29 December 2026** to the live PRD in Claude Docs, after your two decisions. Exported as `ScopeGuard PRD v4.1.pdf`. The first four PDFs are unchanged.

**Which one to use:** `ScopeGuard PRD v2.pdf` still covers the demo and the assessment. For the launch, use the live PRD, or v4.1.

| Section | What changed |
| --- | --- |
| Overview | The version 4 screens are drawn in Paper, on the page 04 Launch screens v4. The launch app does not have them yet |
| Core flow | Part 7 is now "Delete or restore a project" |
| Dashboard | A list of deleted projects that can be restored, and the states for restoring |
| Project | The delete dialog shows the last day to restore. The project's name is no longer typed to confirm |
| Client portal | No login. The page says that anyone with the link can see the prices and answer |
| Emails | New: "Project restored: your answer is needed again" |
| Business rules and data | Rules for the 30 days, restoring, the free plan and closing the account. The name on an answer is typed, not checked. New `deletedOn` field |
| Technical requirements | A deleted project's records are removed automatically after 30 days |
| Launch plan | Checklist and risks updated. Portal access and restoring are no longer open decisions |

**Still open:** deleting projects with approved requests, and the lawyer's answer about keeping clients' data for the 30 days.

**Not changed:** the assessment section, the test data and `scopeguard-launch`.

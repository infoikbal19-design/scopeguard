# User flow, version 4: client portal, and deleting or restoring a project

29 December 2026. The diagram is `ideate-user-flow-v4.svg`. It replaces version 3. Versions 1 to 3 are kept.

**What changed:** each project now has one client portal, and its link exists as soon as the project is created. Clients see the project's whole history there and can suggest improvements. Designers can delete projects, and restore them for 30 days.

**Status:** *Built* in `scopeguard-launch` on 30 December 2026. The live PRD (`ScopeGuard PRD v4.1.pdf`) covers it, with your two decisions: no login for the portal, and 30 days to restore a project. The new and changed screens are drawn (`ideate-screen-spec-v4.md`). I checked the flow against `ideate-user-flow-v3.md`, `ideate-screen-spec-v3.md` and the code in `scopeguard-launch`. No real users have tested it.

"Designer" means the freelancer or small agency, as in the earlier versions.

## 1. What you asked for, and where it is

| You asked for | In the flow | Part |
| --- | --- | --- |
| See and copy the portal link as soon as a project is created | Saving a project opens Project details, with the link and a copy button. The link stays there | 2 |
| Delete projects | "Delete project" works for open, closed and read-only projects. It can be undone for 30 days | 7 |
| Clients see all the history | The portal lists every request, price, answer, question and improvement, with names and dates | 3 |
| Clients add improvements as feedback | "Suggest an improvement" in the portal. The designer replies, or turns it into a request | 3 and 4 |

## 2. The eight parts

| Part | Who | From | To | Compared with version 3 |
| --- | --- | --- | --- | --- |
| 1. Discover and sign up | Designer | Finds ScopeGuard | Free plan starts | Same |
| 2. Set up a project and share its portal | Designer | Dashboard | Client has the portal link | Changed |
| 3. Client portal | Client, no account | Opens the link | Has read the history, or sent an improvement | New |
| 4. Review and send | Designer | An improvement, or a message outside the app | Client has the request, a reply, or "Included" | Changed |
| 5. Client answers | Client, no account | Opens a request in the portal | Approved, declined, or a question sent | Small changes |
| 6. Follow up and finish the project | Designer | Gets told by email | Project closed, client invoiced | Small changes |
| 7. Delete or restore a project | Designer | "Delete project" | Project deleted and portal off, or project back | New |
| 8. Plan and account | Designer | Plan limit, or Account | Paid plan, or account closed | Small changes |

## 3. Rules

### Portal link

- Made when the project is saved, with a long, random address that cannot be guessed.
- One link for the whole project. It replaces the separate link for each request. Emails about a request open the portal at that request.
- Creating a project sends nothing to the client. The designer decides when to share, and can start work without sharing.
- "See what your client sees" opens the portal without buttons to answer, so a designer cannot approve for a client by mistake.

### What the client sees

| Item | In the portal? |
| --- | --- |
| Agreement, original and current budget and deadline | Yes |
| Requests sent, with price, reason, answer, name and date | Yes |
| Questions and replies | Yes |
| Improvements, with their status and any reply | Yes |
| Requests marked as included, with the reason | Yes. **New:** version 3 hid these. The form must say that the client will read the reason |
| Changes to the agreement | Yes, as "Agreement changed" with the date. The client may already have read the earlier text |
| Withdrawn requests | Yes, without the price, as now |
| Project closed | Yes |
| Drafts, hourly rate and hours | **Never** |

Anything waiting for an answer comes first. The history is newest first.

### Improvements

- The client writes a name and up to 500 characters, the same limit as for a question.
- An improvement never changes the budget or deadline. The page says so before it is sent. Only an approved request changes them.
- The designer gets an email, and a mark on the dashboard and the project.
- "Review request" opens with the client's words filled in. The request stays linked to the improvement.

| Status the client sees | When |
| --- | --- |
| Sent | The designer has not opened it |
| Seen | The designer opened it |
| Replied | The designer answered without a request |
| Included | It is covered by the agreement, at no extra cost |
| Needs your answer | A priced request was sent |
| Approved, Declined or Withdrawn | The same as the linked request |

### Deleting

- **Closing and deleting are different.** Close a finished project to keep its record. Delete one that you do not want. Only deleting removes it for good, after 30 days.
- The dialog says until when the project can be restored, and warns if a request is still waiting. There is no name to type, because a mistake can be undone.
- The dialog offers the PDF record first. Today only closed projects have one, so it must also work for open ones.
- If the client answers or writes while the dialog is open, nothing is deleted until the designer has seen it.
- The project moves to "Deleted" on the dashboard for 30 days. It cannot be opened or changed there, only restored.
- After 30 days the project, requests, answers, questions, improvements and portal are gone for good. No one has to do anything.
- The portal link then shows "Link does not work". The client gets an email only if a request was waiting.
- A deleted project no longer counts toward the plan.

### Restoring

- "Restore project" is in the message right after deleting, and in "Deleted" on the dashboard.
- Everything comes back as it was: open, closed or read-only, with the same portal link.
- If the client was told by email that no answer was needed, a second email says that the request is waiting again. Otherwise the client is not told.
- On the free plan, an open project can be restored only if no other project is active. A closed one can always be restored.
- Closing the account deletes everything at once, including projects that could still be restored.

## 4. New and changed screens

All of these are drawn: 103 states at desktop and phone size. `ideate-screen-spec-v4.md` lists them, and `ideate-screens-v4.html` shows them without Paper. Drawing them also showed small text changes in WEB-01B, WEB-02A, WEB-17A and EML-01.

| Code | Screen or email | Change |
| --- | --- | --- |
| CLI-02 | Client portal: project and history | New |
| CLI-03 | Suggest an improvement | New |
| WEB-02C | Improvement details, with reply | New |
| WEB-18 | Delete project dialog | New |
| WEB-01 | Dashboard | Mark for new improvements; "Project deleted" message; the "Deleted" tab, with restore |
| WEB-02 | Project | Portal link and copy button; improvements; "Delete project"; "Project restored" message |
| WEB-03, WEB-03A | Review request; Send | Starts from an improvement; shares the portal link |
| WEB-15 | Close the project, and its record | The portal becomes read-only; the PDF works for open projects and lists improvements |
| WEB-16, WEB-17 | Plans; Account | Mention deleting; improvements are in the data download |
| CLI-01 | Approve or decline | Now inside the portal, with a way back to the project |
| EML-02, EML-03 | Not delivered; request to approve | Use the portal link |
| EML-04 | Emails to the client | Adds: reply to an improvement, improvement included, project deleted, or restored, while a request waited |
| EML-05 | News for the designer | Adds: new improvement |

## 5. Choices I made

| # | Choice | Why | Other option |
| --- | --- | --- | --- |
| 1 | **The portal needs no login.** *Decided by you, 29 December 2026* | Keeps version 3's rule that an account must not slow down an answer | A code sent to the client's email. Safer, one more step |
| 2 | **A deleted project can be restored for 30 days.** *Decided by you, 29 December 2026* | A mistake can be undone. The proof of what a client approved is not lost at once | Delete it for good at once. Simpler, but a mistake cannot be undone |
| 3 | **Projects with approved requests can be deleted** | You asked that users can delete projects | Only allow closing once something is approved, to protect the proof |
| 4 | **No improvements after a project is closed** | The final figures are settled. The client can email instead | Keep it open, for more work later |
| 5 | **Open improvements do not block closing** | A suggestion should not stop the invoice. The designer sees a reminder first | Every improvement needs a reply first |

## 6. Must be settled before building

1. **Who may approve. Decided: no login.** Anyone with the portal link can see all prices and approve. The portal says so at the bottom, and each approval saves a name. That name is typed, not checked. This makes "Make a new link" (section 7) more useful, for when a link reaches the wrong person.
2. **Proof after 30 days.** Approvals then disappear for both sides, except the client's emailed copy and any downloaded PDF. The portal is off from the first day. Ask the lawyer about choice 3, and about keeping clients' data for the 30 days. Someone may ask for it to be deleted sooner.
3. **The app.** Settled. The PRD is up to date and `scopeguard-launch` has the changes.

The open points in section 5 of version 3 (name, legal text, real users, price and currency) still stand.

## 7. Not in the diagram

- **Replacing the link.** *Suggested:* "Make a new link" on Project details, for when the link reaches the wrong person. The old one stops working.
- **A read-only project after a paid plan ends.** The client can still read, answer and suggest. The designer can delete it, but must make it active again to price an improvement.
- Loading, "Could not load", and too many tries. These work as in version 3.
- An improvement that the client wants to take back. *Suggested:* leave this out at launch. The client can send another.

## 8. In Paper

Version 4 is on the [02 User flow page](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pc7), to the right of version 3. The frame is called "User flow v4 / 2812 / Default". Its text can be edited. It uses fixed colors, not the file's tokens.

The new and changed screens are all on one page, [04 Launch screens v4](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/PaG). The version 3 pages, 04B to 04H, are in the archive at the bottom of the page list. They show the states that did not change, in the old look.

Every screen and state, in the new look, is on [04 Launch screens v5](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/PaJ). See `ideate-screen-spec-v5.md`. The flow is the same.

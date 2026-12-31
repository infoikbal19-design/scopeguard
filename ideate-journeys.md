# I2. Journeys and page structure: ScopeGuard

Written 29 December 2026 for Concept A, "One shared view". The required flows are drawn in `ideate-user-flow.svg`.

**Sources:** `ScopeGuard PRD v2.pdf`, `define-brief.md`, `define-personas.md`, `define-priorities.md`, `ideate-concepts.md` and `sample-scope-draft.md`.

**How to read this**

- Anything without a mark comes from the PRD or from a decision you have made (*Confirmed*). That does not mean users need it, because no real users have been interviewed.
- **(P)** means *Proposed*: my suggestion to fill a gap. It is not in the PRD.
- **P1** means optional, if time allows.

## 1. Surfaces and codes

| Code | Surface | Who |
| --- | --- | --- |
| **WEB** | Designer's web app, on desktop and phone | Designer (Persona A) |
| **CLI** | Client's approval page, opened from a link and designed for a phone | Client (Persona B) |

Both are parts of one web app. There is no website or mobile app. Steps are numbered by journey: W1.2 is journey W1, step 2.

## 2. Designer journeys (WEB)

### W1. Entry, onboarding and first use

There is no sign-up. The sample projects do the job of onboarding.

| ID | Trigger | User action | Decision | System response | Outcome | Next |
| --- | --- | --- | --- | --- | --- | --- |
| W1.1 | Opens the live link | None | None | Shows a loading skeleton, then loads sample data if nothing is saved | Dashboard with three projects and the demo banner | W1.2 |
| W1.2 | Sees the project list | Opens "Website redesign" | Which project? | Opens the Project page | Sees scope, exclusions, budget $3,000 → $3,480, deadline 29 January → 2 February, and three requests | W1.3 |
| W1.3 | Wants to act | Chooses "New request", or opens the pending request | New or existing? | Opens Review request, or the details panel | Starts the main flow | W2.1 or W5.2 |

### W2. Daily use: price an extra request and send it (main flow)

| ID | Trigger | User action | Decision | System response | Outcome | Next |
| --- | --- | --- | --- | --- | --- | --- |
| W2.1 | A client asks for something | Chooses "New request" on the Project page | None | Opens Review request, with the agreed scope beside the form | Ready to log | W2.2 |
| W2.2 | Has the client's message | Pastes the client's words, then adds a title and the date received | None | The client's card starts to fill in | Request described | W2.3 |
| W2.3 | Needs to judge it | Reads the scope. P1: taps the line it relates to, or "Not listed in the agreement" | Which line fits? | P1: starts the reason | Reason started | W2.4 |
| W2.4 | Has compared it | Chooses "In scope" or "Out of scope", and writes or edits the reason | In or out? | Out: shows hours, cost and days. In: hides them | Request classified | Out: W2.5. In: W3.1 |
| W2.5 | It is out of scope | Enters hours and extra days | Is the suggested cost right? | Fills in the cost from hours × rate | Request priced | W2.6 |
| W2.6 | Wants to check it | Changes the cost if needed, and reads the client's card | Does it read fairly? | Updates the new budget and deadline live. Current totals do not change | Ready to send | W2.7 |
| W2.7 | Is satisfied | Chooses "Send for approval" | None | Checks the fields, saves, sets the status to Pending client, and shows the "Sent" view | Request sent and locked | W2.8, or E1 |
| W2.8 | Request is sent | Copies the link. P1: a short message is copied with it. Then opens the client view | Share or preview? | Confirms "Copied" in text (P) | Client can be asked | C1.1 |

**Example:** "Online ordering page", 20 hours × $40 = $800 and 7 days. The card shows $3,480 → $4,280 and 2 February → 9 February.

### W3. Child flow: the request is in scope

| ID | Trigger | User action | Decision | System response | Outcome | Next |
| --- | --- | --- | --- | --- | --- | --- |
| W3.1 | Chose "In scope" | Completes the reason. P1: marks it as a revision | Does it use a revision? | Changes the button to "Mark as included". P1: warns if the revision limit is used up | Ready to record | W3.2 |
| W3.2 | Is satisfied | Chooses "Mark as included" | None | Saves it as Included. Budget and deadline stay the same. P1: revisions used goes up by one | Final; the client is not asked | W5.1 |

### W4. Child flow: extra work done free

| ID | Trigger | User action | Decision | System response | Outcome | Next |
| --- | --- | --- | --- | --- | --- | --- |
| W4.1 | Out of scope, but free | Enters hours, then changes the cost to $0 | Does it still need extra days? | The client's card says the work is extra and has no charge | Ready to send | W2.7 |

### W5. Return visit: check an answer

| ID | Trigger | User action | Decision | System response | Outcome | Next |
| --- | --- | --- | --- | --- | --- | --- |
| W5.1 | Wants to know if the client answered | Opens the dashboard, then the project | Which project? | Shows the pending count, then the request history with statuses | Finds the request | W5.2 |
| W5.2 | Sees a status | Opens the request | None | Opens the details panel: request, reason, cost, days, status and the client's answer | Knows what was decided | Pending: W5.3. Others: W5.4 |
| W5.3 | Still waiting | Copies the link again, or withdraws | Remind or cancel? | Copies the link, or starts W6 | Client reminded, or request cancelled | C1.1 or W6.1 |
| W5.4 | It is answered | Closes the panel | None | Returns to the history, with focus on the same request (P) | Approved: totals include it. Declined: nothing changed | W2.1 or end |

The app sends no notification, so the designer has to come back and look.

### W6. Child flow: withdraw a pending request

| ID | Trigger | User action | Decision | System response | Outcome | Next |
| --- | --- | --- | --- | --- | --- | --- |
| W6.1 | The request is wrong or no longer needed | Chooses "Withdraw" in the details panel | Sure? | Asks for confirmation | Confirms or keeps it | W6.2 or W5.2 |
| W6.2 | Confirms | Chooses "Withdraw request" | Replace it? | Sets the status to Withdrawn. The client's link now says so | Final; totals unchanged | W2.1 for a corrected request, or end |

### W7. Child flow: reset the demo

| ID | Trigger | User action | Decision | System response | Outcome | Next |
| --- | --- | --- | --- | --- | --- | --- |
| W7.1 | Wants a clean start | Chooses "Reset demo" in the banner | Lose all changes? | Asks for confirmation | Confirms or cancels | W7.2 or stays |
| W7.2 | Confirms | Confirms the reset | None | Restores the sample data | First-visit state | W1.2 |

### Optional flows (P1)

| ID | Flow | Steps |
| --- | --- | --- |
| W8 | Save a draft | On Review request, choose "Save draft" → it appears in the history as Draft → open it in the details panel → "Continue editing" or "Delete" (P) |
| W9 | Leave with unsaved changes | Try to leave → a warning offers "Stay" or "Leave without saving" |
| W10 | Create a project | On the dashboard, choose "Create project" → fill in the form → save → opens the new Project page, with no requests |
| W11 | Filter history | On the Project page, choose a status → the list changes → "No requests with this status" if empty (P) |

## 3. Client journeys (CLI)

### C1. Read and answer (main flow)

| ID | Trigger | User action | Decision | System response | Outcome | Next |
| --- | --- | --- | --- | --- | --- | --- |
| C1.1 | Receives a link | Opens it, often on a phone | Do I trust this? | Shows the project, the request and why it is extra. No login, no designer menu, no hourly rate | Knows what it is about | C1.2 |
| C1.2 | Wants to know what changes | Reads the cost, extra days, and new budget and deadline beside the old ones | Is it worth it? | For $0 work, says plainly that it is extra and that there is no charge | Understands the change | C1.3 or C1.4 |
| C1.3 | Agrees | Types their name and chooses "Approve" | None | Saves the name, date and the totals shown, and updates the budget and deadline | Approved; final | C1.5, or E3 |
| C1.4 | Does not agree | Chooses "Decline", and adds a comment if they wish | Explain why? | Saves the answer and the totals shown. Budget and deadline stay the same | Declined; final | C1.5 |
| C1.5 | Has answered | Reads the confirmation | None | Shows what was decided. In the demo, offers "Back to designer view" | Done | End, or W5.2 |

### C2. Return to a link

| ID | Trigger | User action | Decision | System response | Outcome | Next |
| --- | --- | --- | --- | --- | --- | --- |
| C2.1 | Opens an answered link | Reads the page | None | Says that it is already answered, and shows the answer. No buttons to answer again | Cannot answer twice | End |
| C2.2 | Opens a withdrawn link | Reads the page | None | Says that the designer withdrew it and nothing is needed | No action | End |

**A client who is unsure** has no third choice. They can leave the page and reply to the designer in their usual chat, or decline with a comment. *Assumption*

## 4. Errors and recovery

| ID | What goes wrong | System response | Recovery |
| --- | --- | --- | --- |
| E1 | Required fields are missing or wrong on Review request | Message beside each field; what was typed stays; focus moves to the first error (P) | Fix it and send again |
| E2 | Saving fails because browser storage is full or blocked | Says the request was not saved, and keeps the form open (P) | Try again, or copy the text elsewhere |
| E3 | Client approves without a name | Message beside the name field | Type a name |
| E4 | Copying the link fails | Shows the link as selectable text (P) | Copy it by hand |
| E5 | Project not found | Says so, with a way back to the dashboard (P) | Open the dashboard |
| E6 | Request not found | Says so. Also explains that a new demo link works only in the browser that created it (P) | Open it in the original browser |
| E7 | Saved data cannot be read | Loads the sample data, and says that it did (P) | Start again |
| E8 | "Send" or "Approve" is pressed twice | Only the first press counts (P) | None needed |
| E9 | The request was answered or withdrawn in another tab | Shows the current status and changes nothing (P) | Close the old tab |
| E10 | The client's answer cannot be saved | Says so, keeps the name or comment, and leaves the request pending | Answer again |
| E11 | A withdrawal cannot be saved | Says so. The request stays pending (P) | Withdraw again |
| E12 | The client answers before the withdrawal is confirmed | Does not withdraw. Shows the answer (P) | None needed |
| E13 | The budget or deadline changes while the client is reading | Records nothing when Approve is pressed, and shows the new figures | Check them, then answer |
| E14 | The address matches no page | Shows "Page not found", with a way back (P) | Go to the dashboard |

## 5. Page tree

```text
WEB-01  Dashboard                      /
├── WEB-01A  Reset demo (dialog)
├── WEB-01B  Create project (P1; dialog proposed)
└── WEB-02  Project                    /projects/[id]
    ├── WEB-02A  Request details (panel)
    │   └── WEB-02B  Withdraw (dialog)
    └── WEB-03  Review request         /projects/[id]/requests/new
        ├── WEB-03A  Sent (state)
        └── WEB-03B  Unsaved changes (dialog, P1)

CLI-01  Client approval                /approve/[requestId]

WEB-04  Page not found                 any other address
```

| ID | Parent | Purpose (user task) | Permission | Navigation | States |
| --- | --- | --- | --- | --- | --- |
| **WEB-01** Dashboard | None | Find the project that needs attention | Designer | Project rows; Reset demo | Loading, default, empty, saved data unreadable |
| **WEB-01A** Reset | WEB-01 | Start again safely | Designer | Confirm or cancel | Open |
| **WEB-01B** Create project (P1) | WEB-01 | Add a project | Designer | Save or cancel | Default, field errors |
| **WEB-02** Project | WEB-01 | Compare the agreement with where things stand now | Designer | Back to dashboard; New request; request rows | Default, after approval, marked as included, no requests, not found |
| **WEB-02A** Details | WEB-02 | See what was asked and decided | Designer | Close; Copy link and Withdraw if pending | Included, Pending, Approved, Declined, Withdrawn, link copied, copy failed, answered first, not withdrawn; Draft (P1) |
| **WEB-02B** Withdraw | WEB-02A | Cancel a request on purpose | Designer | Confirm or keep | Open |
| **WEB-03** Review request | WEB-02 | Judge, price and send a request | Designer | Back to project; Send, or Mark as included | Empty form, out of scope, in scope, $0, field errors, saving, save failed; revision warning (P1) |
| **WEB-03A** Sent | WEB-03 | Share the link | Designer | Copy link; Open client view; Back to project | Success, copied, copy failed |
| **WEB-03B** Unsaved (P1) | WEB-03 | Avoid losing work | Designer | Stay or leave | Open |
| **CLI-01** Client approval | None | Decide on one request | Anyone with the link | None, except "Back to designer view" in the demo | Waiting, no extra days, $0, name missing or too long, declining, comment too long, answer not saved, budget changed, approved, declined, already answered, withdrawn, not found |
| **WEB-04** Page not found | None | Get back to the app | Anyone | Go to dashboard | Default |

- **Search:** none. The demo has three projects and four requests.
- **Navigation:** no main menu is needed. A breadcrumb (Dashboard / Project / New request) is enough on the designer's pages. (P)
- **On a phone:** details open as a full-height sheet. (P) On Review request, the order is the client's words, scope, decision, price, then the client's card.
- **Demo banner:** the PRD places it on the dashboard. I suggest showing it on every designer page. (P)

## 6. What mapping this showed

1. **Sending had a conflict, now settled.** The PRD asked for a link to copy and for the client preview to open at once. The app now shows a "Sent" view first, with "Copy link" and "Open client view".
2. **Totals can shift under a pending request.** If two requests are pending and one is approved, the other card's "old" budget changes. A pending request shows the current totals, and the app checks them again when Approve is pressed (*decided*). An answered request keeps the totals the client saw (*decided*).
3. **An edited cost needs a rule.** If the designer changes the cost and then the hours, the app should keep their cost, and offer the new suggestion. (P)
4. **The revision mark has no control in the PRD.** The data has a revision field, but no screen shows a way to set it. It belongs in W3.1 with the optional revision count.

## 7. Questions

**Decided on 29 December 2026, and now in the PRD**

1. After sending, the app shows a "Sent" view with "Copy link" and "Open client view".
2. An answered request keeps the old and new budget and deadline that the client saw.
3. Withdrawing asks for confirmation.

For the two answered sample requests, the kept values work out as:

| Request | Budget | Deadline |
| --- | --- | --- |
| Second language version (Approved) | $3,000 → $3,480 | 29 January → 2 February |
| Merchandise mock-ups (Declined) | $1,800 → $2,080 | 12 February → 14 February |

**Can wait**

1. Are you happy with the other proposals marked (P)? *Suggested: accept them; most are messages or small behaviors.*
2. Should the sample data include a Withdrawn request? *Suggested: yes. The PRD says every main state is visible on first visit, and this one is not.*

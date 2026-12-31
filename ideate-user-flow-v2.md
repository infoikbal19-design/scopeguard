# User flow, version 2: ScopeGuard

29 December 2026. The diagram is `ideate-user-flow-v2.svg`. Version 1 (`ideate-user-flow.svg`) is unchanged.

**Checked against:** `ScopeGuard PRD v2.pdf`, `ideate-journeys.md`, `ideate-screen-spec.md`, `test-audit.md` and the code in `scopeguard-app`. I read the code; I did not click through the app. No real users have tested this flow.

**Scope:** required (P0) steps only, as in version 1.

## 1. What was missing in version 1

| # | Gap in version 1 | Version 2 |
| --- | --- | --- |
| 1 | It starts when the app opens. The client's message, which causes everything, is not shown | Starts with "Client asks for more", outside the app |
| 2 | It has no finish. Approved and Declined lead back to Request details and stop | Every answer leads to a finish: do it as agreed, start the extra work, or leave it out |
| 3 | "Opens the link" goes straight from the app to the client. The designer has to send the link, because the app does not | "Send the link" is its own step, outside the app |
| 4 | "Mark as included" has no check. It can have missing fields or fail to save | Has the same check and recovery as a priced request |
| 5 | The client's errors are only a line of text. "Budget changed" is missing | Name, budget changed, comment and saving problems each show a way back |
| 6 | A client who is unsure has no path | "Ask the designer" in the usual chat. The request stays pending |
| 7 | "Cannot be answered" mixes three cases | "Request not found" is separate from "Already closed" (answered or withdrawn) |
| 8 | Withdraw always works | Shows a failed save, and a client who answered first |
| 9 | Declined and Withdrawn are dead ends | "Offer something else?" leads to a new request |
| 10 | Reset has no next step. First visit, unreadable data and wrong addresses are missing | All lead to the Dashboard |

## 2. The flow in short

**Main path**

| Step | Who | What happens | Where |
| --- | --- | --- | --- |
| 1 | Client | Asks for something new | Outside the app |
| 2 | Designer | Opens the project and chooses "New request" | WEB-01, WEB-02 |
| 3 | Designer | Adds the client's words and compares them with the agreement | WEB-03 |
| 4 | Designer | Prices the extra work and sends it for approval | WEB-03 |
| 5 | Designer | Copies the link and sends it to the client | WEB-03A, then outside the app |
| 6 | Client | Opens the link and sees what changes | CLI-01 |
| 7 | Client | Types a name and approves | CLI-01 |
| 8 | Designer | Comes back and sees the answer and the new totals | WEB-01, WEB-02, WEB-02A |
| 9 | Designer | Starts the extra work | Outside the app |

**Every way it can end**

| Ending | Budget and deadline | What happens next |
| --- | --- | --- |
| Included | No change | The designer does it as part of the agreement |
| Approved | Updated | The extra work starts |
| Approved at $0 | Budget the same; extra days are added | The extra work starts |
| Declined | No change | A new offer, or leave it out |
| Withdrawn | No change | A new offer, or leave it out |
| Never answered | No change | Stays pending until the designer reminds the client or withdraws |

**What is my reading, not the PRD's:** the steps outside the app at the end (tell the client, start the work, leave it out) and "Ask the designer". They follow from the PRD's promise, but nobody has confirmed them with users.

## 3. Weak points the full flow shows

The diagram shows how the app works now. These are problems in the product, not in the drawing. I changed no screens or code.

| # | Weak point | Effect | Suggestion |
| --- | --- | --- | --- |
| 1 | **A new request cannot be answered on another device.** Data stays in one browser (PRD) | A reviewer who sends a new link to their phone sees "Request not found" | Say on "Ready to share" that a new demo link works only in this browser. Today the top bar says only "Changes stay in this browser", and the client's page explains it after the link has failed |
| 2 | **Nothing tells the designer that an answer arrived** (the PRD excludes email) | The flow can stop between step 7 and step 8 | Say in the write-up that this is a limit of the demo |
| 3 | **A new offer starts from an empty form**, after Declined or Withdrawn | The designer types everything again | Add "Create a copy" to Request details. This is new, so it needs your approval |
| 4 | **Leaving Review request loses the text without a warning** | Lost work on the longest form | Build the unsaved-changes warning, already in the PRD as P1 |

## 4. Left out of the diagram

- **P1 features:** drafts, unsaved-changes warning, create project, status filter, summary figures, revision count, and the message copied with the link.
- **"No projects yet":** normal use cannot reach it.
- **An answer from an old tab:** if a request was answered or withdrawn while the client's page was open, pressing a button records nothing and the page shows the current status. It ends at "Already closed".

## 5. In Paper

Version 2 is on the [02 User flow page](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pc7), to the right of version 1. The text can be edited. Like version 1, it uses fixed colors, not the file's tokens.

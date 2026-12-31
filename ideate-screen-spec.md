# ScopeGuard: screen specification (I5)

29 December 2026. Built in the [ScopeGuard Paper file](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK), pages "04 Screens" and "03 Components".

**Status:** 100 P0 frames are drawn (50 states at 1440 and 390). This is the first 68, 30 from the missing-screens audit, and 2 from the design audit. No known P0 state is left to draw. I looked at every one and found nothing clipped or overlapping. The user flow is on its own page, "02 User flow".

**Labels:** items from the PRD are Confirmed. Wording, layout and behavior marked Proposed are design choices. Nothing here has been tested with users, and both personas are Provisional.

## 1. Frames

Every frame has a note below it: when it shows, what it does, what comes next and who sees it. "Checked" means I looked at the frame and found nothing clipped or overlapping. Each "Checked" links to its frame.

| Code | Screen | State | 1440 | 390 |
| --- | --- | --- | --- | --- |
| WEB-03 | Review request | Default | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aAV) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aBO) |
| WEB-03 | Review request | Empty | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aHE) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aNN) |
| WEB-03 | Review request | In scope | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aI0) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aO7) |
| WEB-03 | Review request | No charge | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aIV) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aP0) |
| WEB-03 | Review request | Field errors | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aJQ) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aPT) |
| WEB-03 | Review request | No scope chosen | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/d2BF) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/c2CH) |
| WEB-03 | Review request | Wrong cost or days | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/d2D3) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/c2EC) |
| WEB-03 | Review request | Saving | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aKL) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aQM) |
| WEB-03 | Review request | Save failed | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aLH) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aRG) |
| WEB-03A | Sent | Default | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aLZ) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aRY) |
| WEB-03A | Sent | Copied | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aMI) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aSH) |
| WEB-03A | Sent | Copy failed | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aN1) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aT0) |
| CLI-01 | Client approval | Default | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aC1) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aEI) |
| CLI-01 | Client approval | No extra days | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/c2GM) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/c2J0) |
| CLI-01 | Client approval | No charge | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aCE) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aEX) |
| CLI-01 | Client approval | Name missing | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aCR) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aFC) |
| CLI-01 | Client approval | Name too long | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/d2FV) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/c2IL) |
| CLI-01 | Client approval | Declining | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aD3) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aFQ) |
| CLI-01 | Client approval | Comment too long | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/c2F5) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/c2I7) |
| CLI-01 | Client approval | Approved | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aDB) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aFY) |
| CLI-01 | Client approval | Approved, no charge | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/e2HD) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/c2HZ) |
| CLI-01 | Client approval | Declined | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aDJ) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aG6) |
| CLI-01 | Client approval | Already answered | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aDR) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aGE) |
| CLI-01 | Client approval | Already declined | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/h29E) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/i2A0) |
| CLI-01 | Client approval | Answer not saved | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/d20J) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/f20Y) |
| CLI-01 | Client approval | Decline not saved | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/c2A8) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/d2AY) |
| CLI-01 | Client approval | Budget changed | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/c2SI) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/g2T3) |
| CLI-01 | Client approval | Withdrawn | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aDX) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aGK) |
| CLI-01 | Client approval | Not found | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aE3) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aGQ) |
| WEB-02 | Project | Default | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aTK) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/a13D) |
| WEB-02 | Project | After approval | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/c21Z) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/d22Q) |
| WEB-02 | Project | Marked as included | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/f2PE) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/g2QC) |
| WEB-02 | Project | No requests | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aU1) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/a13W) |
| WEB-02 | Project | Not found | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aU6) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/a141) |
| WEB-02A | Request details | Pending | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aVO) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/a150) |
| WEB-02A | Request details | Link copied | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/e23I) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/d27D) |
| WEB-02A | Request details | Copy failed | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/e257) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/d28C) |
| WEB-02A | Request details | Approved | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aX3) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/a15U) |
| WEB-02A | Request details | Declined | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aYG) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/a16O) |
| WEB-02A | Request details | Included | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aZU) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/a17H) |
| WEB-02A | Request details | Withdrawn | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/a118) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/a18A) |
| WEB-02A | Request details | Answered first | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/c2LD) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/e2OD) |
| WEB-02A | Request details | Not withdrawn | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/d2JF) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/e2NB) |
| WEB-02B | Withdraw dialog | Open | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/a12S) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/a19B) |
| WEB-01 | Dashboard | Default | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/a19M) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/a1BN) |
| WEB-01 | Dashboard | Loading | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/a1AF) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/a1CG) |
| WEB-01 | Dashboard | Empty | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/a1AN) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/a1CO) |
| WEB-01 | Dashboard | Saved data unreadable | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/a1AZ) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/a1D0) |
| WEB-01A | Reset dialog | Open | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/a1BC) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/a1DD) |
| WEB-04 | Page not found | Default | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/d2R0) | [Checked](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/c2RJ) |

### Skipped, and why

| Skipped | Reason |
| --- | --- |
| 768 px | You asked for 1440 and 390 only |
| Restricted roles, sign-in | The PRD has no accounts or team roles. The client's page is the only limited view |
| Loading on other screens | Data is read from the browser. The PRD asks for a skeleton on the dashboard only |
| Disabled buttons | "Send for approval" stays active and explains what is missing. "Saving" is the only state that blocks a press |
| Error for a title that is too long | It uses the title error already drawn. The message is in ideate-design-guide.md |
| P1: summary figures, status filter, create project, revision count and warning, drafts, choosable scope items, copied message | P1 waits until P0 is finished and checked |

## 2. Rules for every screen

- **Page layout:** at 1440, content is 1120 px wide and centered, except the client's page, which is 560 px. At 390, side margins are 16 px. Two columns from 1024 px up, shrinking in proportion with side margins of 32 px when 1120 px does not fit. Below 1024 px everything is one column, in the phone order. From 768 px up the main button is in the page, not in a fixed bar (decided 29 December, not drawn). No sideways scrolling at 360 px.
- **Main action:** beside the content on desktop. On a phone, Review request, Client approval, Project and a pending request's details have a fixed bar at the bottom. Leave enough space under the content that the bar never hides a field or the focused item.
- **Tokens:** colors, text sizes, spacing and radius come from the Paper tokens. Shadow, focus ring and motion are defined in the code (ideate-design-guide.md, section 5).
- **Accessibility:** aim for WCAG 2.2 AA. Targets at least 44 px high. Focus is a 2 px `ring` outline with a 2 px gap, including on the segmented control and on request and project rows, where it is not drawn. Status always has an icon and a word. Each page has one `h1` and a page title. Everything works by keyboard.
- **Dates and money:** USD. Costs can have cents, shown only when they are not zero ($800, but $52.50). "2 Feb 2027" on designer pages and in comparisons; "2 February 2027" in sentences for the client. Extra days are calendar days.
- **Demo banner:** the designer sees "Reset demo". The client's page shows "Back to designer view", marked as demo only. That link opens the request's details, or the Dashboard if the request does not exist (Proposed). An open request has the address `/projects/[id]?request=[requestId]`.
- **Old and new values:** use "Now" and "If approved" while a request is waiting, "Before" and "After approval" once it is approved, and "Asked for" and "Stayed at" once it is declined. Never label a saved value "Now", because it can become out of date.

**Page titles** (Proposed). Screen readers announce these. Update the title when the state changes.

| Page | Title |
| --- | --- |
| Dashboard | Projects - ScopeGuard |
| Project | [Project name] - ScopeGuard |
| Project not found | Project not found - ScopeGuard |
| Review request | New request, [project name] - ScopeGuard |
| Sent | Ready to share, [request title] - ScopeGuard |
| Client approval, waiting | Extra work for [project name] - ScopeGuard |
| Client approval, answered | Approved, or Declined: [request title] - ScopeGuard |
| Client approval, withdrawn | Request withdrawn - ScopeGuard |
| Client approval, not found | Request not found - ScopeGuard |
| Page not found | Page not found - ScopeGuard |

Panels and dialogs do not change the page title.

## 3. Review request (WEB-03, WEB-03A)

Address: `/projects/[id]/requests/new`

| Item | Specification |
| --- | --- |
| **User goal** | Compare a request with the agreement, decide, price it and send it. The PRD's target is under 2 minutes, not tested |
| **Access** | Designer |
| **Layout** | 1440: form (480 px) on the left; "What you agreed" and "What your client will see" (576 px) on the right. 390: request, agreement, decision, price, client's card, then the fixed button |
| **Components** | Demo banner, top bar, field, segmented control, scope list, client card, inline message, button. Sent also uses toast |
| **Main tokens** | `background`, `card`, `input`, `primary`, `primary-subtle` for the chosen option, `destructive` for errors, `text-display` for new totals |
| **Links** | From Project. Sending opens Sent. "Mark as included" returns to Project, which confirms it |

**Interactions**
- Date received starts with today. Neither scope option is chosen at first.
- "Out of scope" shows hours, extra days and cost. "In scope" hides them, sets the cost to $0 and changes the button to "Mark as included".
- Cost is filled in as hours × the project's rate until the designer changes it. After that, show the suggested cost below the field instead of replacing their number (Proposed).
- The client's card updates as the designer types. Hours and rate never appear in it.
- A $0 cost still goes to the client. The card says "This is extra work, and there is no charge."
- Send saves once. The button reads "Sending…" and ignores more presses.
- "Mark as included" can also fail to save. It uses the same message as "Save failed", so it has no frame of its own.
- Sent shows the link with "Copy link", "Open client view" and "Back to project". ScopeGuard does not send the link itself. Sent has no address of its own: after a refresh, the empty form shows, and the request is in the project's list. "Link copied" stays for 4 seconds.

**Validation**

| Field | Rule |
| --- | --- |
| Title | Required, 3 to 80 characters |
| Client's words, reason | Required before sending or marking as included |
| Scope | One must be chosen |
| Hours | More than 0 |
| Cost | 0 or more |
| Extra days | Whole number, 0 or more |
| Date received | Required (Proposed). Today or earlier |

Check on pressing the button, then check each corrected field when the user leaves it. Keep all typed text.

**Accessibility**
- Move focus to the first error. Link each message to its field with `aria-describedby` and set `aria-invalid`.
- The scope choice is one labelled radio group with arrow keys.
- Do not announce the preview on every keystroke. Announce "Sending", the save error and "Link copied".
- After sending, move focus to "Ready to share". If copying fails, focus and select the link.

**Acceptance criteria**
1. 20 hours at $40 suggests $800. With 7 extra days, the card shows $3,480 to $4,280 and 2 Feb to 9 Feb 2027.
2. Setting the cost to $0 keeps the budget at $3,480 and still moves the deadline to 9 Feb 2027.
3. Choosing "In scope" removes hours, days, cost and the client's card.
4. Sending with missing values shows a message at each field and loses no text.
5. Pressing Send twice creates one request.
6. If saving fails, the form keeps its text and a second try works.
7. The project's current totals do not change while the request is pending.
8. If copying fails, the link is selected and can be copied by hand.

## 4. Client approval (CLI-01)

Address: `/approve/[requestId]`

| Item | Specification |
| --- | --- |
| **User goal** | Understand what changes, then approve or decline |
| **Access** | Anyone with the link, but only in the same browser for new requests. Sample requests open anywhere |
| **Layout** | One 560 px column at 1440. At 390, full width with "Decline" and "Approve" in the fixed bar |
| **Components** | Demo banner (client), client card, comparison panel, field, inline message, button |
| **Main tokens** | `card`, `muted-foreground` for old values, `text-display` for new values, `success-subtle` after approval |
| **Links** | From Sent, or a copied link. Demo only: "Back to designer view" |

**Interactions**
- "Approve" needs a name. It records the name, date, and the old and new totals.
- "Decline" opens an optional comment first. "Decline request" confirms and "Go back" returns. Keep any typed name and comment. "Decline" moves focus to the comment, and "Go back" returns it to "Decline".
- After an answer the page is read-only and keeps the totals the client saw, even if other requests are approved later.
- While a request is waiting, work out its old and new totals from the project's current totals each time the page opens (approved on 29 December).
- When "Approve" is pressed, check the current totals again. If they are not the ones on screen, record nothing, keep the typed name, show the new figures, and show "The budget or deadline has changed since you opened this page. Check the new figures, then approve or decline." It appears above the buttons, in the warning style. This state is drawn as "Budget changed". To see it in the app: open the client's link in one tab, approve another request for the same project in a second tab, then press Approve in the first.
- If the answer cannot be saved, show "We could not save your answer" with "Your name is still here. Try again." above the buttons. When declining, say "Your comment is still here" if one was typed (Proposed). Keep the name or comment, and leave the request pending.
- If the request was already declined, say when, and show the client's comment if there is one. A declined answer has no name (Proposed).
- If there are no extra days, keep the deadline row, mark it "No change", and say "The deadline stays 2 February 2027." Do the same for the budget when the cost is $0 (Proposed).
- Withdrawn and Not found show no price, project or other request data.

**Validation:** the name is required to approve and must not be only spaces. Names can have up to 80 characters. The comment is optional, up to 500 characters. If either is too long, keep all the text and show the limit under the field. Do not cut it off (Proposed).

**Accessibility**
- If the name is missing, move focus to it and announce the message.
- After an answer, move focus to the result message. If the totals changed, move focus to that message instead.
- The change is also written as a sentence, so it does not depend on reading two columns.
- Approve and Decline are both clear buttons of the same height. Decline is not hidden or colored as a danger.

**Acceptance criteria**
1. The page never shows the hourly rate, hours or designer navigation.
2. Approving the sample request changes the project to $4,280 and 9 Feb 2027.
3. Declining leaves $3,480 and 2 Feb 2027.
4. Approving without a name records nothing.
5. An answered or withdrawn request cannot be answered, even from a tab that was already open. Check the saved status again before recording.
6. If saving fails, the request stays pending, the typed text stays, and a second try works.
7. Old and new values can be read on a 390 px phone without sideways scrolling.
8. With two waiting requests, approving one changes the old and new totals on the other the next time it opens.
9. If the totals change while the page is open, pressing Approve records nothing and shows the new figures. Pressing it again approves them.

## 5. Project and request details (WEB-02, WEB-02A, WEB-02B)

Address: `/projects/[id]`

| Item | Specification |
| --- | --- |
| **User goal** | See where the budget and deadline stand, and why |
| **Access** | Designer |
| **Layout** | 1440: totals across the top, requests (640 px) and agreement (416 px) below. 390: totals, requests, agreement, then the fixed "New request" button. Details: a 480 px panel from the right; a full-screen sheet on a phone |
| **Components** | Comparison panel, request row, status badge, scope list, empty state, inline message, confirm dialog, button |
| **Main tokens** | `overlay`, `card`, badge colors from the design guide, `container-panel` |
| **Links** | From Dashboard. To Review request. Pending details give the client link |

**Interactions**
- The whole request row opens the details panel.
- **List order:** new requests go to the top, whether sent or marked as included. The sample requests keep the PRD's order. An answer or a withdrawal does not move a row.
- Only a pending request has "Copy link" and "Withdraw". All others are read-only.
- Withdraw asks for confirmation. "Keep request" is focused first. The totals do not change.
- If the client answered before the withdrawal was confirmed, do not withdraw. Close the dialog and show the answer and the new totals, with "Your client answered first, so this request was not withdrawn." (Proposed)
- If the withdrawal cannot be saved, close the dialog and show "We could not withdraw this request" in the panel. The request stays pending and both buttons still work (Proposed).
- After "Mark as included", Project shows "Marked as included" above the totals, and the new request is first in the list. The message goes away when the designer leaves the page (Proposed).
- A pending request uses the project's current totals. Answered requests show the totals that applied at the time.
- An approved request says what the budget and deadline went to. There is no comment line, because approving has no comment field.
- If the project has no requests, use one "New request" button: in the empty state at 1440 and in the fixed bar at 390.
- "Copy link" gives the same success and failure messages as Sent. They appear inside the panel: under the buttons at 1440, and above the fixed bar at 390 (Proposed).
- If copying fails, the panel also shows the link in a field, focused and selected (Proposed). The link is hidden otherwise.

**Validation:** none. Before withdrawing, check that the request is still pending.

**Accessibility**
- The panel is a labelled dialog. Focus moves in, stays in and returns to the row. Escape closes it, and so does pressing outside it. Pressing outside does not close the withdraw or reset dialog.
- In the withdraw dialog, Escape means "Keep request".
- Requests are a real list. Each row's name includes the title, cost, days and status.

**Acceptance criteria**
1. Website redesign loads with $3,000 to $3,480 and 29 Jan to 2 Feb 2027.
2. The pending $800 is not in the current budget.
3. Each status opens the right details, and only pending has actions.
4. Withdrawing changes the badge and closes the client's link to answers.
5. Mobile app UI shows the empty state.
6. A wrong project address shows "Project not found" and a way back. Any other wrong address shows "Page not found" and the same button.
7. Withdrawing a request that was already answered in another tab changes nothing and shows the answer.
8. If withdrawing fails, the request stays pending and a second try works.
9. After "Mark as included", the confirmation shows, and the budget and deadline are unchanged.

## 6. Dashboard (WEB-01, WEB-01A)

Address: `/`

| Item | Specification |
| --- | --- |
| **User goal** | See which projects need attention and open one |
| **Access** | Designer |
| **Layout** | One full-width row per project at 1440; stacked cards at 390 |
| **Components** | Project row, empty state, skeleton, inline message, confirm dialog, demo banner |
| **Main tokens** | `card`, `border`, `radius-card`, `warning` for waiting requests |
| **Links** | To Project. "Reset demo" is on every designer page |

**Interactions**
- The whole row opens the project.
- "Reset demo" asks for confirmation. "Keep my changes" is focused first. After a reset, the Dashboard opens.
- If saved data is unreadable, load the sample projects and explain it.
- Show the skeleton only when loading takes longer than 200 ms, so it does not flash.

**Validation:** none.

**Accessibility:** announce "Loading your projects" once and hide the skeleton shapes from screen readers. Each row has one link that covers it.

**Acceptance criteria**
1. The three sample projects load with $3,480, $1,800 and $5,000, and only Website redesign has one waiting request.
2. Approving the pending request changes that row to $4,280, 9 Feb 2027 and "Nothing waiting".
3. Reset restores all sample data, and "Keep my changes" changes nothing.
4. Changes survive a refresh.

**How a reviewer can see the two states that do not appear in normal use** (approved on 29 December; put these steps in the write-up, and confirm them in T6 once the app exists)

| State | Steps |
| --- | --- |
| No projects yet | Open the browser's developer tools. In local storage, find `scopeguard:v1` and replace the list of projects with an empty list, `[]`. Refresh the page. "Restore sample data" brings everything back |
| Loading | In the developer tools' Network tab, turn on a slow connection. Refresh the Dashboard |

**For the build:** saved data with an empty project list must show "No projects yet". Missing or damaged data must load the samples. The storage name is `scopeguard:v1`.

## 7. Sample text I wrote

The PRD gives the projects, requests, costs, days and scope lists. It does not give the texts below. They are **invented sample data**, not research or real quotes. Approved for use on 29 December 2026, except the long comment and long name, and the Budget changed figures. I added those later that day.

| Text | Used in |
| --- | --- |
| "Could customers order and pay for their cakes on the new site?" | Online ordering page |
| "Can we have the site in Spanish as well?" | Second language version |
| "Can we use the photo of the shop front at the top instead?" | Swap the hero photo |
| "Could you show the logo on T-shirts and water bottles?" | Merchandise mock-ups |
| The long version of that comment (over 500 characters) | Comment too long |
| "Nadia Cole, owner of Harbor Bakery, answering for the shop team and the kitchen team" (84 characters) | Name too long |
| Another approved request of $200 and 2 days, which moves the totals to $3,680 and 4 Feb 2027. It is not one of the sample requests in the app | Budget changed |
| Client contact: Nadia Cole | Harbor Bakery approvals |
| "We would like to look at this again after the launch." | Decline comment |
| "Not this year, thank you." | Merchandise mock-ups, declined |
| Received 8, 14, 18 and 29 Dec 2026; answered 11, 16 and 29 Dec 2026 | Request details and answers |
| `scopeguard.example/approve/online-ordering` | Placeholder link. Replace with the live address |
| "Go back", "Decline request", "Go to dashboard", "Restore sample data" | Button labels |

**Wording changed from the design guide:** the help under "Your name" now reads "Your name is saved with your approval." The earlier text said that typing it records the approval, which is not true until Approve is pressed. I updated the guide to match.

## 8. Paper status

The P0 states the PRD lists by name are finished, and so are all the P0 states from the audit. After Paper's daily agent limit was reached on 29 December, the last frames, notes and checks were done in the browser editor.

- **User flow page:** the shapes and text can be edited, but they use fixed colors, not the file's tokens. A later token change will not reach that page.
- **Still open:** test the Paper link while logged out, so reviewers can open it.
- **P1:** add only if time allows.

## 9. Questions

**Decided on 29 December 2026:**
- The sample text in section 7 is approved.
- If the client's answer cannot be saved, show an error and keep what they typed. This adds one state, "Answer not saved".
- Date received cannot be in the future.
- Names can have up to 80 characters and comments up to 500.
- Draw the first six missing states from the audit. The remaining field errors needed two states, because the cost and days fields only appear after a scope is chosen.
- Draw the other eight states from the audit, including the three that were new: "Not withdrawn", "Marked as included" and "Page not found".

- From the design audit (test-audit.md): new labels on answered pages, two rules for budgets that change, the list order, page titles, and written steps for two states that are hard to reach.

- Draw the "Budget changed" state.
- The 11 questions from the developer handoff. The answers are in test-handoff.md, section 11, and in the sections above.

No open questions.

# T4. Developer handoff: ScopeGuard

29 December 2026. For the build in T5.

**Status: Complete for P0.** All 50 P0 states are drawn at 1440 and 390 (100 frames). No P0 screen is missing. The 11 open questions were decided on 29 December 2026 (section 11).

**Journey:** log an extra request, price it, send it, get an answer, and see the updated budget and deadline.

**How to use this file.** It adds exact values to the other documents and does not repeat them.

| Short name | File | Holds |
| --- | --- | --- |
| Spec | [ideate-screen-spec.md](ideate-screen-spec.md) | All frame links, behavior, validation, acceptance criteria |
| Guide | [ideate-design-guide.md](ideate-design-guide.md) | Tokens, components, all wording and error messages |
| Journeys | [ideate-journeys.md](ideate-journeys.md) | Error paths E1 to E14, page tree |
| PRD | ScopeGuard PRD v2.pdf | Rules, data, sample data |
| Audit | [test-audit.md](test-audit.md) | What was checked in the design, and what was fixed |

**Labels**
- **Confirmed:** in the PRD, decided by you, or measured in the Paper file on 29 December. Sizes and positions here are measured unless marked otherwise.
- **Proposed:** a design choice already in the spec or guide.
- **Inferred:** follows from those documents, but is not written in them.
- **Not tested:** no part of the design has been tested with users.

All sizes are in px. Positions are measured from the top left of the frame.

---

## 1. Rules for every screen

Read first: Spec section 2 (layout, focus, dates, value labels, page titles) and Guide section 5 (token names and hex values).

### Frame of the page

| Part | 1440 | 390 |
| --- | --- | --- |
| Demo banner | Full width, 53 high with its border. Padding 4 / 32. `muted` background, `border` below | 53 high. Padding 4 / 16. Text wraps to two lines |
| Top bar (designer only) | 60 high. Side padding 160. `card` background, `border` below | 60 high. Side padding 16 |
| Page content | 1120 wide, starting at 160. Padding 48 above, 48 below (32 on the Dashboard) | 358 wide, starting at 16. Padding 24 above, 32 below |
| Gap between page sections | 32 | 32 (24 on the Dashboard and Client approval) |
| Client approval content | 560 wide, starting at 440. Padding 48 above and below. No top bar | 358 wide |
| Fixed bar | None | 77 high with its border. Padding 16. Buttons 12 apart |

- **Fixed bar:** `card` background, `border` on top, shadow `0 -8px 24px` #18181B at 12%. The shadow points up, unlike `shadow-overlay`, so it needs its own token.
- **Space under the content on a phone:** at least 77 for the bar, plus the 32 bottom padding. Set `scroll-padding-bottom` to match, so that the bar never covers the focused field.
- **Page heading block:** title 28/36/600, then subtitle 16/24/400 in `muted-foreground`, 4 apart.

### Banner and top bar

| | 1440 | 390 |
| --- | --- | --- |
| Designer banner text | This is a demo with sample data. Changes stay in this browser. | Demo with sample data. Changes stay in this browser. |
| Client banner text | Demo only. A real client would not see this bar. | Demo only. Clients do not see this bar. |
| Banner action | `rotate-ccw` "Reset demo", or `chevron-left` "Back to designer view". Icon 16, text 14/20/500 in `primary`, 44 high | Same |
| Top bar | "ScopeGuard" 16/24/600, then the breadcrumb after a 24 gap. Dashboard › Project › page. `chevron-right` 16 between items, 8 apart | Back link to the parent on the left (`chevron-left` 20, text 14/20/500 in `primary`). "ScopeGuard" on the right |

- The Dashboard shows only "ScopeGuard", with no breadcrumb or back link.
- The last breadcrumb item is plain text in `muted-foreground`, with `aria-current="page"`.

### Component values

| Component | Exact values |
| --- | --- |
| **Button** | 44 high, side padding 16, radius 8, icon 20, gap 8, label 16/24/500. Primary: `primary` with white text; `primary-hover` on hover and while saving. Outline: `card`, 1 px `input` border; `muted` on hover. Quiet: no fill, `primary` text. Danger: `destructive`; `destructive-hover` on hover |
| **Text field** | Label 14/20/500, then 8, then the control, then 8, then help or error 14/20/400. Control at least 44 high, padding 8 / 12, radius 8, 1 px `input` border |
| **Field with an error** | 2 px `destructive` border. `circle-alert` 16 and the message in `destructive`. The message replaces the help text |
| **Text area** | As above, at least 96 high (3 lines) |
| **Unit or $** | Inside the control in `muted-foreground`, 8 from the value |
| **Segmented control** | Two equal options, 44 high, 8 apart. Not chosen: `card`, 1 px `input`. Chosen: `primary-subtle`, 2 px `primary` border, `check` 20, `primary` text. Error: 2 px `destructive` border on both |
| **Card** | `card` background, 1 px `border`, radius 12, no shadow. Padding 24 (16 on a phone) |
| **Comparison panel** | Each item: 1 px `border` on top, 16 padding above. Row 1: name 14/20/500 on the left, difference 14/20/400 on the right. Row 2, 8 lower: old value in a 112 wide column, 16 gap, then the new value. Old: 16/36/400 `muted-foreground`. New: 28/36/600 `foreground`. Small labels above both: 14/20/400 `muted-foreground` |
| **Scope list** | Group title 14/20/500 `muted-foreground`. Items 8 apart, `check` 20 (Included) or `x` 20 (Not included), both `muted-foreground`. Text 16/24/400. Groups 24 apart |
| **Status badge** | Padding 4 / 8, fully round, icon 16, gap 4, text 12/16/500. Colors and icons: Guide section 3 |
| **Inline message** | Padding 16, radius 8, icon 20, gap 12. Title 16/24/500, text 16/24/400, 4 apart. No border |
| **Dialog** | 480 wide (358 on a phone), centered, padding 24, radius 12, `shadow-overlay`. Title 20/28/600. Text 16/24/400 `muted-foreground`, 8 below. Buttons 24 below that |
| **Dialog buttons** | 1440: right-aligned, 12 apart, safe choice first. 390: stacked, full width, 12 apart, safe choice on top |
| **Toast** | 50 high, padding 12 / 16, radius 8, 1 px `border`, `shadow-overlay`, `circle-check` 20 in `success`, text 16/24/400 |
| **Empty state** | No card. Padding 24 above and below. Title 20/28/600, text 16/24/400 `muted-foreground`, button 16 below |

**Inline message tones**

| Tone | Icon | Icon color | Background |
| --- | --- | --- | --- |
| Information | `info` | `muted-foreground` | `muted` |
| Success | `circle-check` | `success` | `success-subtle` |
| Warning | `clock` | `warning` | `warning-subtle` |
| Error | `circle-alert` | `destructive` | `destructive-subtle` |

### Values with no token

The PRD says "no hard-coded colours or spacing", but the drawings use some sizes that are not tokens. Give each one a name once, in the theme: `Inferred`

| Value | Used for |
| --- | --- |
| 64 | Gap between the two columns at 1440. It is not in the PRD's spacing scale |
| 640 / 416 | Project columns |
| 480 / 576 | Review request and Sent columns (480 matches `panel-width`) |
| 112 | Old-value column in the comparison panel |
| 96 | Least height of a text area |
| 168 / 176 / 128 | Project row figures / waiting column / request row status column |
| 60 | Top bar height |
| 2 | Alignment of icons with the first line of text |
| 0 -8px 24px | Fixed bar shadow |

### Interaction and timing

| Item | Value |
| --- | --- |
| Hover and focus | `duration-fast`, 150 ms, `ease-standard` |
| Dialog, panel and sheet | `duration-base`, 200 ms, `ease-standard`. The panel slides in from the right |
| Totals | Change at once. No counting animation |
| Reduced motion | No movement |
| Toast | "Link copied" stays for 4 seconds (Q6). It is announced politely and does not take focus |

### Keyboard and screen readers

- Focus order follows what is on screen: banner, then top bar, then content, then the fixed bar.
- **Watch the button order.** On a phone the main button is on the right, and on desktop it is on the left. Put them in the page in the order they are seen at each size. Do not only flip them with CSS, because the keyboard order would then run backwards.
- One `h1` on each page. Section titles ("What you agreed", "Requests") are `h2`. The request's title on the client's card is `h2`. On "Page not found" and "Project not found" the 20/28 title is the `h1`. `Inferred`
- Icons beside words are hidden from screen readers. The panel's Close button is the only icon without words. Its spoken label is "Close".
- Use figures of equal width (`tabular-nums`) for money and dates.

### Permissions

No accounts and no roles. The only limited view is the client's page. It must never show the hourly rate, hours or designer navigation. `Confirmed, PRD`

This is a rule for the screen only. All data is in the visitor's browser, so someone with developer tools can read it. `Inferred`

### Assets

| Asset | Detail |
| --- | --- |
| Font | Geist, weights 400, 500 and 600, with the system font as backup |
| Icons | Lucide, 2 px line: `rotate-ccw`, `chevron-left`, `chevron-right`, `check`, `x`, `plus`, `clock`, `circle-check`, `circle-x`, `undo-2`, `copy`, `external-link`, `info`, `circle-alert`. `pencil` is for P1 only |
| Images, logo | None. "ScopeGuard" is plain text |
| Browser tab icon | A simple "S" in `primary` (Q11). It is not drawn in Paper |

---

## 2. Rules, data and sample totals

All of this section is `Confirmed, PRD` unless marked.

### Calculations

Keep these in one tested module.

| Result | Rule |
| --- | --- |
| Current budget | Agreed budget + the cost of every **approved** request |
| Current deadline | Agreed deadline + the extra days of every **approved** request, in calendar days |
| Suggested cost | Hours × the project's hourly rate |
| Preview, "If approved" | Current budget + this cost. Current deadline + these days |
| Waiting count | Number of requests with the status Pending client |

- A pending request is only in previews, never in current totals.
- Free extra work is out of scope with a cost of $0. It still goes to the client. It has no status of its own.
- An included request marked as a revision adds one to revisions used. Showing that count is P1.
- When a request is answered, save `budgetBefore`, `budgetAfter`, `deadlineBefore` and `deadlineAfter` as the client saw them. Later approvals never change them.

### Statuses

| From | To |
| --- | --- |
| New request form | Included, or Pending client |
| Pending client | Approved, Declined or Withdrawn |
| Included, Approved, Declined, Withdrawn | Nothing. These are final |
| Draft | P1. Do not build |

### Data fields

The names are Confirmed. The types are `Inferred`.

**Project**

| Field | Type | Field | Type |
| --- | --- | --- | --- |
| `id` | text | `revisionLimit` | whole number |
| `name` | text | `revisionsUsed` | whole number |
| `client` | text | `hourlyRate` | number, USD |
| `agreedBudget` | number, USD | `deliverables` | list of text |
| `agreedDeadline` | date, `YYYY-MM-DD` | `exclusions` | list of text |

**ChangeRequest**

| Field | Type | Empty when |
| --- | --- | --- |
| `id`, `projectId`, `title`, `clientMessage`, `reason` | text | Never |
| `receivedOn` | date | Never |
| `scope` | `in` or `out` | Never |
| `isRevision` | yes or no | Never. No P0 screen sets it, so new requests save "no" |
| `hours` | number | In scope |
| `cost`, `extraDays` | number | Never. Both are 0 when in scope |
| `status` | one of the statuses above | Never |
| `sentOn` | date | In scope |
| `answeredOn` | date | Not answered |
| `answeredBy` | text | Not approved. A declined answer has no name |
| `clientComment` | text | Not declined, or no comment was written |
| `budgetBefore`, `budgetAfter`, `deadlineBefore`, `deadlineAfter` | number, date | Not answered |

### Sample projects

| Project | Client | Agreed budget | Agreed deadline | Revisions | Rate |
| --- | --- | --- | --- | --- | --- |
| Website redesign | Harbor Bakery | $3,000 | 29 Jan 2027 | 1 of 2 | $40 |
| Brand identity | Loop Fitness | $1,800 | 12 Feb 2027 | 0 of 3 | $35 |
| Mobile app UI | Greenleaf Grocers | $5,000 | 5 Mar 2027 | 0 of 2 | $45 |

| Project | Included | Not included |
| --- | --- | --- |
| Website redesign | Home, Menu, About and Contact page designs · Desktop and mobile layouts · Photos chosen from the client's own library · 2 rounds of revisions | Online ordering or payments · Extra languages · Writing the page text · New photography |
| Brand identity | Logo with one alternate version · Color palette and typefaces · Short brand guide (PDF) · 3 rounds of revisions | Merchandise designs or mock-ups · Website or app design · Printing costs |
| Mobile app UI | Designs for 12 app screens · Clickable prototype · Icon set for those screens · 2 rounds of revisions | App development · Marketing pages · User research |

### Sample requests

Hours, cost, days and status are from the PRD. The client's words, reasons, dates and names are invented sample text that you approved (Spec section 7).

| | Online ordering page | Second language version | Swap the hero photo | Merchandise mock-ups |
| --- | --- | --- | --- | --- |
| Project | Website redesign | Website redesign | Website redesign | Brand identity |
| Client's words | Could customers order and pay for their cakes on the new site? | Can we have the site in Spanish as well? | Can we use the photo of the shop front at the top instead? | Could you show the logo on T-shirts and water bottles? |
| Reason | Online ordering was not part of the original agreement. | Extra languages are listed as not included. | Photos chosen from your library are part of the agreement. | Merchandise designs are listed as not included. |
| Received | 29 Dec 2026 | 14 Dec 2026 | 18 Dec 2026 | 8 Dec 2026 |
| Scope | Out | Out | In, revision | Out |
| Hours / cost / days | 20 / $800 / 7 | 12 / $480 / 4 | None / $0 / 0 | 8 / $280 / 2 |
| Status | Pending client | Approved | Included | Declined |
| Answered | None | 16 Dec 2026, Nadia Cole | None | 11 Dec 2026, "Not this year, thank you." |
| Budget kept | None | $3,000 → $3,480 | None | $1,800 → $2,080 |
| Deadline kept | None | 29 Jan → 2 Feb 2027 | None | 12 Feb → 14 Feb 2027 |

- **Order on Website redesign:** Online ordering page, Second language version, Swap the hero photo.
- `sentOn` for the samples is the same day as received (Assumption). No screen shows it.

### Totals the tests must match

| Check | Budget | Deadline |
| --- | --- | --- |
| Website redesign on load | $3,480 | 2 Feb 2027 |
| Website redesign after approving Online ordering page | $4,280 | 9 Feb 2027 |
| Website redesign after declining or withdrawing it | $3,480 | 2 Feb 2027 |
| Same request at $0 and 7 days, approved | $3,480 | 9 Feb 2027 |
| Same request at $800 and 0 days, approved | $4,280 | 2 Feb 2027 |
| Brand identity on load | $1,800 | 12 Feb 2027 |
| Mobile app UI on load | $5,000 | 5 Mar 2027 |
| Suggested cost, 20 hours at $40 | $800 | |

---

## 3. Dashboard

**Frames:** [1440](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/a19M) · [390](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/a1BN) · Reset dialog [1440](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/a1BC), [390](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/a1DD)

**States (5):** Default, Loading, Empty, Saved data unreadable, Reset dialog. All links: Spec section 1.

**Behavior, validation and acceptance criteria:** Spec section 6. It also has the steps for reaching Empty and Loading.

| Part | 1440 | 390 |
| --- | --- | --- |
| Row | 1120 × 98, padding 24, radius 12, 16 apart | 358 × 170, padding 16, 16 apart |
| Project and client | Takes the space left. Name 20/28/600, client 14/20/400 | On top |
| Current budget, current deadline | Two columns, 168 each, 16 apart. Label 14/20/400, value 16/24/500 | Side by side, 24 apart |
| Waiting | 176 wide. `clock` 16 and "1 waiting for client", 14/20/500 in `warning`. Or "Nothing waiting", 14/20/400 in `muted-foreground` | Below the figures. Parts are 12 apart |
| Arrow | `chevron-right` 20 at the right edge | Right edge, centered |
| Loading | Three cards of the same size. `border`-colored bars: 200 × 24 and 120 × 16 on the left, two of 120 × 40 on the right. Subtitle reads "Loading your projects" | Same idea, stacked |
| Unreadable data | Information message above the rows, then a gap of 32 | Above the rows |

**Content:** title "Projects". Subtitle "Current budgets and deadlines include approved extra work."

**Focus order:** Reset demo, then each project row. With no projects: Reset demo, Restore sample data.

**Reset dialog:** focus starts on "Keep my changes". Tab moves to "Reset demo" and stays in the dialog. Escape keeps the changes. Focus returns to the banner's "Reset demo".

---

## 4. Project

**Frames:** [1440](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aTK) · [390](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/a13D)

**States (5):** Default, After approval, Marked as included, No requests, Not found. All links: Spec section 1.

**Behavior and acceptance criteria:** Spec section 5. **Validation:** none.

| Part | 1440 | 390 |
| --- | --- | --- |
| Heading | Project name and client on the left. "New request" (`plus` 20) on the right, on the same line | Heading only. "New request" is full width in the fixed bar |
| Totals | Budget and Deadline side by side, 544 each, 32 apart. Labels "Original" and "Current" | Budget above Deadline, 16 apart |
| Lower part | Requests 640, gap 64, agreement 416 | Requests, then agreement, 32 apart |
| Request row | 72 high, padding 12 above and below, 1 px `border` below. Title 16/24/500, then "$800, 7 extra days" 14/20/400. Badge in a 128 column. `chevron-right` 20 | 109 high. Title, price, badge stacked, 8 apart |
| "Requests" title | 20/28/600 with 8 below | Same |
| Marked as included | Success message between the heading and the totals, 32 from each | Same |

**Short texts**

| Case | Text |
| --- | --- |
| Difference beside Budget | "$480 added", or "No change" |
| Difference beside Deadline | "4 days added", or "No change" |
| Row price, no charge and no days | "$0, no extra days" |
| One day | "1 extra day" (Guide section 4) |

**Focus order, 1440:** Reset demo, Dashboard link, New request, each request row. **390:** Reset demo, Dashboard link, each request row, New request.

**Screen readers:** the requests are a list. A row's name is, for example, "Online ordering page, $800, 7 extra days, Pending client".

---

## 5. Request details

**Frames:** Pending [1440](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aVO), [390](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/a150) · Withdraw dialog [1440](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/a12S), [390](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/a19B)

**States (10):** Pending, Link copied, Copy failed, Approved, Declined, Included, Withdrawn, Answered first, Not withdrawn, Withdraw dialog. All links: Spec section 1.

**Behavior and acceptance criteria:** Spec section 5.

| Part | 1440 | 390 |
| --- | --- | --- |
| Panel | 480 wide, full height, right edge. `card`, over `overlay`. Padding 24, parts 24 apart. No rounded corners | Full screen. Padding 16, parts 24 apart |
| Top | Title 20/28/600, then the badge 8 below. `x` 20 at the top right | Same |
| Status message | Inline message, full width | Same |
| Words and reason | Label 14/20/500 in `muted-foreground`, text 16/24/400 directly below | Same |
| Date and decision; cost and days | Two rows of two columns, 208 each, 16 apart | 171 each, 16 apart |
| Totals | Budget above Deadline, 16 apart | Same |
| Actions | At the end of the panel, left-aligned. "Copy link" primary with `copy`, then "Withdraw" outline with `undo-2`, 12 apart | Fixed bar, two equal buttons. "Withdraw" left with no icon, "Copy link" right |
| Link copied | Toast 24 below the buttons | Toast 24 above the bar |
| Copy failed | Error message, then the link field, then the buttons, 24 apart | Error message, then the link field, above the bar |

**What each status shows**

| Status | Message tone and title | Totals labels | Actions |
| --- | --- | --- | --- |
| Pending | Warning. "Waiting for the client" | Now / If approved | Copy link, Withdraw |
| Approved | Success. "Approved by [name] on [date]" | Before / After approval | None |
| Declined | Information. "Declined on [date]", with the comment in quotes | Asked for / Stayed at | None |
| Included | Information. "Included in the agreement" | None | None |
| Withdrawn | Information. "You withdrew this request" | None | None |

- **Decision** reads "Out of scope" or "In scope". **Cost** reads "$800 for 20 hours", or "$0" when included.
- Take the exact message texts from the frames and from Guide section 4.

**Focus order, 1440:** Close, Copy link, Withdraw. On opening, focus goes to the panel. **390:** Close, Withdraw, Copy link.

**Closing:** Escape or Close. Focus returns to the row. In the withdraw dialog, Escape means "Keep request", and only the dialog closes.

**Pressing the dark area outside the panel** closes the panel. It does not close the withdraw or reset dialog (Q7).

---

## 6. Review request and Sent

**Frames:** Default [1440](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aAV), [390](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aBO) · Sent [1440](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aLZ), [390](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aRY)

**States (12):** Default, Empty, In scope, No charge, Field errors, No scope chosen, Wrong cost or days, Saving, Save failed. Sent: Default, Copied, Copy failed. All links: Spec section 1.

**Behavior, validation and acceptance criteria:** Spec section 3. **Error messages:** Guide section 4.

### Review request layout

| Part | 1440 | 390 |
| --- | --- | --- |
| Columns | Form 480, gap 64, right side 576 | One |
| Order | Left: words, title, date · decision, reason · hours, extra days, cost · button. Right: "What you agreed", then "What your client will see" | Words, title, date · agreement · decision, reason · hours, extra days, cost · client's card · fixed button |
| Spacing | 32 between groups, 16 between fields | Same |
| Hours and extra days | Side by side, 232 each, 16 apart | 171 each, 16 apart |
| "What you agreed" | Two columns, 276 each, 24 apart. Not in a card | Stacked, 24 apart |
| Client's card | 576 wide, padding 24, parts 16 apart | 358 wide, padding 16 |
| Send button | As wide as its label (169), 32 below the last field | Full width in the fixed bar |
| Save failed | Error message between the fields and the button, 32 from each | At the end of the content, above the bar |
| In scope | No hours, days, cost or client's card. An information message takes the card's place | Same |

### Texts that change

| Case | Text |
| --- | --- |
| Help under the client's words | Paste their words as they wrote them. |
| Help under the reason, out of scope | Your client will see this. |
| Help under the reason, in scope | Kept in the history. Your client is not asked. |
| Help under the cost, not edited | 20 hours × $40 an hour. You can change it. |
| Help under the cost, edited | Suggested: $800, from 20 hours × $40 an hour. |
| Information message, in scope | Your client will not be asked. This is recorded as included. The budget and deadline stay the same. |
| Card not filled in | Request title · Your client's words will appear here. · Your reason will appear here. · Add hours and extra days to see the new budget and deadline. |
| Client's words on the card | Shown in curly quotes: "…" |

If the hours, cost or days are wrong, the card shows the "Add hours and extra days…" hint instead of totals (drawn in "Wrong cost or days").

**Fields:** hours, cost and days open a number keypad. Date received uses the browser's own date picker and does not accept a future date.

**Focus order, both sizes:** Reset demo, top bar links, client's words, title, date, scope, reason, hours, extra days, cost, Send. The agreement and the client's card have nothing to focus.

### Sent layout

| Part | 1440 | 390 |
| --- | --- | --- |
| Columns | Link and actions 480, gap 64, client's card 576 | One. Actions first, then the card |
| Link | Read-only field, "Link for your client" | Same. The address wraps to two lines, 66 high |
| Copy link, Open client view | Side by side, 12 apart. Primary with `copy`, outline with `external-link` | Stacked, full width, 12 apart |
| Back to project | Quiet, `chevron-left` 20, 16 below | Full width, quiet |
| Copied | Toast 16 below "Back to project" | Same |
| Copy failed | Error message above the link, 16 apart | Same |

- **Sent has no fixed bar on a phone.** The buttons are in the page.
- **Focus order:** heading (focus is moved there), link, Copy link, Open client view, Back to project.

---

## 7. Client approval

**Frames:** [1440](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aC1) · [390](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aEI) · Approved [1440](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aDB), [390](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aFY) · Budget changed [1440](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/c2SI), [390](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/g2T3)

**States (17):** Default, No extra days, No charge, Name missing, Name too long, Declining, Comment too long, Approved, Approved with no charge, Declined, Already answered, Already declined, Answer not saved, Decline not saved, Budget changed, Withdrawn, Not found. All links: Spec section 1.

**Behavior, validation and acceptance criteria:** Spec section 4. **Permissions:** section 1 above.

| Part | 1440 | 390 |
| --- | --- | --- |
| Heading | "Extra work for Website redesign", then "From your designer, for Harbor Bakery" | Same. The title wraps to two lines |
| Client's card | 560 wide, padding 24. Same component as the preview | 358 wide, padding 16 |
| Inside the card | Title · "What was asked" · "Why it is extra" · Budget · Deadline · the change in a sentence. 16 apart. The sentence has a `border` line above it | Same |
| Result message | Between the heading and the card, 24 from each | Same |
| Answer area | 24 below the card, parts 16 apart: "Work on this request starts only if you approve it.", then the name, then the buttons | Same, with the buttons in the fixed bar |
| Buttons | "Approve" primary, then "Decline" outline, 12 apart, as wide as their labels | "Decline" left, "Approve" right, 173 each |
| Declining | The comment replaces the sentence and the name. "Decline request" primary, then "Go back" outline | "Go back" left, "Decline request" right |
| Not saved, Budget changed | Message between the field and the buttons | Same, above the bar |

**Message tones:** Approved is Success. Declined, Already answered and Already declined are Information. Budget changed is Warning. Not saved is Error. Withdrawn and Not found replace the page's heading and text, and show no card.

**Labels on the card**

| State | Labels | Difference text |
| --- | --- | --- |
| Waiting | Now / If approved | "$800 more", "7 extra days" |
| No charge / no extra days | Now / If approved | "No charge" / "No change" |
| Approved | Before / After approval | As when waiting |
| Declined | Asked for / Stayed at | "No change" for both |

**Focus order, 1440:** Back to designer view, name, Approve, Decline. **390:** Back to designer view, name, Decline, Approve. **Declining:** comment, then the buttons in the order seen.

**When declining** (Q8): "Decline" moves focus to the comment. "Go back" returns focus to "Decline".

---

## 8. Page not found

**Frames:** [1440](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/d2R0) · [390](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/c2RJ)

**States (1):** Default. It covers every address that matches no page (Journeys, E14).

- Uses the empty state. Title "Page not found", text "We could not find this page. Check the address, or go to the dashboard.", button "Go to dashboard" (159 wide at both sizes, no fixed bar).
- Breadcrumb at 1440: Dashboard › Not found. At 390: back link to Dashboard.
- **Validation and permissions:** none.
- **Focus order:** Reset demo, Dashboard link, Go to dashboard.

**Acceptance criteria**
1. A wrong address such as `/abc` shows this page, with the title "Page not found - ScopeGuard".
2. A wrong project address shows "Project not found" instead.
3. A wrong request on `/approve/` shows "Request not found", with no designer top bar.
4. "Go to dashboard" opens the Dashboard.

---

## 9. Hard to build

| # | What | Why it is hard | Suggested approach |
| --- | --- | --- | --- |
| 1 | **Saved data and the first load** | The server cannot read `localStorage`. If the first page has sample totals and the saved ones differ, the screen flickers or React reports an error | Render a neutral first view, then read saved data in the browser. On the Dashboard that view is the skeleton |
| 2 | **Two tabs open at once** | "Budget changed", "Answered first" and "Already answered" only appear if an open page keeps old data. If tabs update each other live, those states can never be seen | Do not sync tabs live. Read the saved data again right before every save |
| 3 | **"Sending…" is almost never visible** | Saving to the browser takes almost no time | No added delay (Q4). Build the state, show it from a test, and say so in the write-up |
| 4 | **Different order at each size** | On a phone the agreement sits between two parts of the form. On desktop it is in the other column | Keep one form in the page. Place the parts with a CSS grid, and let the right side span all the form's rows so that it does not stretch them. Nothing in the moved parts takes focus |
| 5 | **Right side stays in view** (Guide section 2) | The right side is 853 high. On a 900 high screen, its lower part would be out of reach until the form ends | Make only the client's card stay in view, or turn it off when the column is taller than the window. Check it in a real browser |
| 6 | **Fixed bar and large text** | At a large text size the bar can cover fields. The guide says it returns to the page when it takes about a quarter of the height | Measure the bar, or place it with `position: sticky` at the end of the form. Test at 200% text size and with a phone keyboard open |
| 7 | **Dialog on top of a panel** | Focus must stay in the withdraw dialog, then return to the panel, and later to the row. Escape must close only the top layer | Use the shadcn Sheet and Alert Dialog. Test with the keyboard |
| 8 | **Dates** | A date such as 2027-02-02 can become 1 February in some time zones | Store `YYYY-MM-DD` text. Add days in UTC. Take "today" from the visitor's own clock |
| 9 | **Page titles that change with the state** | Next.js sets titles on the server, but these depend on saved data | Set the title in the browser once the data is read, and again after an answer |
| 10 | **Cost that keeps the designer's number** | The form must remember whether the cost was typed or suggested | Keep one "cost was edited" flag. A cost of $0 counts as edited |
| 11 | **Focus rings not drawn** | The segmented control and rows have no focus frame | Follow the rule: 2 px `ring`, 2 px gap |

### How to reach states that need a failure

`Inferred`. Confirm each one once the app exists. A refresh undoes both commands.

| State | Steps |
| --- | --- |
| Save failed, Answer not saved, Decline not saved, Not withdrawn | On the page, open the browser console and run `Storage.prototype.setItem = () => { throw new Error("test") }`. Then press the button |
| Copy failed | In the console, run `navigator.clipboard.writeText = () => Promise.reject()`. Then press "Copy link" |
| Budget changed | Steps in Spec section 4. The project needs a second pending request, so create one first |
| Answered first | Open the request's withdraw dialog. Approve the request in a second tab. Then press "Withdraw request" in the first |
| Saved data unreadable | In developer tools, replace the saved data with `x`, then refresh |
| Empty, Loading | Spec section 6 |

---

## 10. Where the documents differ

For the build, T5 says to follow the spec and list the differences. The PRD's agent instructions say "If they disagree, ask." The newer rule, T5, is used here.

| # | Difference | Follow |
| --- | --- | --- |
| 1 | The guide puts toasts at the bottom of the screen. The frames put "Link copied" near the buttons, and Spec section 5 says so for the details panel | The frames |
| 2 | Settled. The spec said "USD without cents", and the guide says "no cents unless needed". 1.5 hours at $35 is $52.50 | The guide: show cents only when they are not zero (Q2) |
| 3 | The guide gives one shadow, pointing down. The fixed bar's shadow points up | The frames |
| 4 | The guide says buttons are full width on a phone. "Go to dashboard" and "Restore sample data" are as wide as their label | The frames |
| 5 | The PRD puts the demo banner on the Dashboard. The spec shows it on every page | The spec |
| 6 | Version 1 of the user flow in Paper lacks the newest paths, such as "Budget changed". Use version 2, on the same page | The spec |

---

## 11. Decisions

All 11 were decided on 29 December 2026. No open questions remain.

| # | Question | Decision |
| --- | --- | --- |
| Q1 | Sizes between 768 and 1440 | Two columns from 1024 up. They shrink in proportion when 1120 does not fit, with side margins of 32. Below 1024, one column in the phone order. From 768 up the button is in the page; below 768 it is in the fixed bar. The PRD only asks for one column below 768, so this goes further than the PRD. Not drawn in Paper |
| Q2 | Cents in a cost | Allowed, up to two decimals. Shown only when they are not zero: $800, but $52.50 |
| Q3 | Addresses | Open request: `/projects/[id]?request=[requestId]`. Sent has no address of its own. After a refresh, the empty form shows, and the request is in the project's list |
| Q4 | "Sending…" | No added delay |
| Q5 | Storage name | `scopeguard:v1` |
| Q6 | "Link copied" | Stays for 4 seconds |
| Q7 | Pressing outside | Closes the details panel. Does not close the two dialogs |
| Q8 | Focus when declining | To the comment. "Go back" returns it to "Decline" |
| Q9 | After "Reset demo" on another page | Opens the Dashboard |
| Q10 | Skeleton | Appears after 200 ms |
| Q11 | Browser tab icon | A simple "S" in the primary color |

**Not known yet**

- **Paper link while logged out:** Unknown. Please test it before the build, because reviewers need it.
- **Live address:** `scopeguard.example` in the frames is a placeholder. The app should build the link from its own address.
- **shadcn/ui names:** from memory. Check them against the installed version.
- **Real use:** nothing here has been tested with users, or on a real phone. The audit also noted that the client's name field sits below the first view on a phone.

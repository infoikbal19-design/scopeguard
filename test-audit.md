# T3. Design audit: ScopeGuard

Audited 29 December 2026. P0 only, at 1440 and 390. Nothing in the design was changed.

**Verdict: Requires Review. Score: 85 out of 100.** There is nothing Critical. Three Major findings should be settled before the handoff (T4). All three can be fixed with small text changes or a written rule.

**Read this with care:** the same AI drew these screens and audited them. The score is my judgement, not a measurement. No real users have seen the design.

## Fixes applied (29 December 2026)

You approved the suggested fixes. The findings and score below are kept as they were when I audited. I have not scored the design again.

| ID | Status | What changed |
| --- | --- | --- |
| M1 | **Fixed** | Six approved frames now say "Before" and "After approval". Four declined client frames, and the two declined request details, say "Stayed at". The sentence on the client frames is in the past tense |
| M2 | **Fixed** | Both rules and two acceptance criteria are in the spec. The message is drawn as "Budget changed" ([1440](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/c2SI), [390](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/g2T3)) |
| M3 | **Steps written** | In the spec, section 6. They need checking in the real app (T6) |
| m1 | Fixed | List order is in the spec |
| m2 | Fixed | Two frames now say "The budget went to $3,480 and the deadline to 2 February 2027." |
| m3 | Fixed | "Back to designer view" has a destination in the spec |
| m4 | Rule written | Focus is in the spec for both parts. Not drawn |
| m5 | Fixed | Page titles are in the spec |
| m6 | Open | Watch for this in T1 |
| m7, m8 | Fixed | The design guide now matches the frames |
| m9 | Partly fixed | The page tree, states and errors are updated. The user flow in Paper is not |
| m10 | Fixed | Stated in the spec |

After the changes, I checked all 98 frames again by script: no old labels are left, and there is no cut-off or overlapping text. I looked closely at three of the changed frames.

I then added the two Budget changed frames, which makes 100 frames and 50 states. I looked closely at both, and the same check passed on all 100.

## 1. Findings

Critical blocks a task or exposes data to the wrong role. Major causes serious difficulty or breaks a stated requirement, but has a workaround. Minor is polish or a small gap.

### Major

| ID | Problem | Evidence | Suggested fix |
| --- | --- | --- | --- |
| **M1** | **The client's page can show an old budget as the current one.** After approval, the new values are labelled "Now". The page keeps those values forever, so "Now" becomes wrong when another request is approved. | This happens in the demo's main flow. The approved Second language version keeps $3,480. After Online ordering is approved, the budget is $4,280, but the first link would still say "Now $3,480". Frames: [Approved](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aDB), [Approved, no charge](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/e2HD), [Already answered](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aDR), and their 390 versions. "Now" also means the old value on the page before approval. | Use "Before" and "After approval", as the [designer's details panel](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aX3) already does. Six frames. Declined pages have a milder version of this: change "Stays at" to "Stayed at", and put the sentence below it in the past tense. |
| **M2** | **No rule says what happens when the budget changes while a request is waiting.** A client could approve $3,480 to $4,280 when the budget has already moved. | `ideate-journeys.md` (section 6) proposes that a waiting request shows the current totals. `ideate-screen-spec.md` leaves this out. It checks the saved status again before recording an answer, but not the totals. The PRD says an answered request keeps the values the client saw. | Add two rules to the spec: work out the totals each time the page opens, and check them again when Approve is pressed. If they changed, record nothing, show the new totals and ask the client to check them. The second rule needs one new message. |
| **M3** | **"No projects yet" cannot be reached in the app.** The PRD's "Done when" list says every listed state can be reached. | P0 has no way to delete a project, and missing or damaged data loads the samples. Frame: [Dashboard, empty](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/a1AN). The loading state has a similar problem, because it shows only when loading is slow. | Keep both states, and give the reviewer written steps to see them. A demo-only link for each would be easier, but that is new behavior and needs your approval. |

### Minor

| ID | Problem | Evidence | Suggested fix |
| --- | --- | --- | --- |
| **m1** | The order of the request list is not defined | The spec says a newly included request goes first. The [default list](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aTK) is not in date order: received 29, 14, then 18 December | Say: "New requests go to the top. The sample requests keep the PRD's order." No frame changes |
| **m2** | "No comment was added." appears on an approved request | [Request details, approved](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aX3). Approving has no comment field, so this line can never say anything else | Remove the line, or replace it with the new totals |
| **m3** | "Back to designer view" has no stated destination | The journeys give one only for after an answer. Not found and Withdrawn have none | Request details if the request exists, otherwise the Dashboard |
| **m4** | Focus is not drawn for two parts | The component sheet has no focus state for the segmented control or project row. The rule itself is in the design guide | State it in the handoff. Draw it only if there is time |
| **m5** | Page titles are required but not written | Spec, section 2, asks for a page title on each page. No list exists. Screen readers announce these | Add a list to the handoff |
| **m6** | On a phone, the name field can be below the visible area while Approve is in view | [Client approval, 390](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aEI) is 1,051 px tall, and a common phone shows about 844. The old and new values fit; the name field does not | Keep it. Focus moves to the name if it is missing. Watch for this in T1 |
| **m7** | Request rows have no date, but the design guide says they do | Design guide, section 3, "Request row" | Correct the guide. The date is in the details panel |
| **m8** | Some approved wording differs from the frames | The guide's client heading includes the request title, but the frame puts it in the card. The $0 and declined texts also differ | Follow the frames, and update the guide's "Key texts" |
| **m9** | The page tree and user flow are behind the screens | Neither shows Page not found, a failed withdrawal, or a client who answers first. The flow also shows no save check for "Mark as included" | Update `ideate-journeys.md`. Update the flow if there is time |
| **m10** | Save failed is drawn only for an out-of-scope request | [Save failed](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aLH) | Say in the handoff that "Mark as included" uses the same message. No new frame |

## 2. Score

| Area | Score | Why |
| --- | --- | --- |
| Requirement coverage | 14 / 15 | All 17 P0 requirement rows and every state the PRD names are drawn. One cannot be reached (M3) |
| User and task clarity | 13 / 15 | Each screen has one clear job. "Now" changes meaning (M1) |
| Workflows | 12 / 15 | The main flow is complete. Changing totals, list order and one destination are not settled (M2, m1, m3) |
| Interaction and states | 13 / 15 | 49 states, including failures. Small gaps (m2, m10) |
| Visual consistency | 14 / 15 | One set of colors, type sizes and components. Labels for old and new values vary |
| Accessibility | 8 / 10 | Contrast and target size pass in the frames. Focus and page titles are incomplete (m4, m5), and nothing has been tested in code |
| Responsive | 4 / 5 | Both sizes match. 360 px, in-between widths and large text are written rules only |
| Design system | 4 / 5 | Tokens and 16 shared components are used. The sheets miss some states, and the user flow page uses fixed colors |
| Handoff readiness | 3 / 5 | The spec is detailed, but M2, m1, m3 and m5 need answers |
| **Total** | **85 / 100** | |

## 3. Traceability

Problems P1 to P5 are from `define-brief.md`. Must numbers are from `define-priorities.md`.

| Problem | User | Must-have feature | Journey step | Page | Screen | Result |
| --- | --- | --- | --- | --- | --- | --- |
| P4 What changes for me? P5 What did we decide? | Both | 1 Calculations and data | W1.1, C1.2, C1.3 | WEB-01, WEB-02, CLI-01 | [Project](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aTK), [After approval](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/c21Z) | **Broken** in one place: M1, M2 |
| P1 Is it extra? | Designer | 2 Review request | W2.1 to W2.4, W3 | WEB-03 | [Review request](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aAV), [In scope](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aI0) | Traced |
| P2 What is it worth? | Designer | 3 Cost, days and preview | W2.5, W2.6 | WEB-03 | [Review request](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aAV) | Traced |
| P3 How do I say it? | Designer | 4 Send for approval | W2.7, W2.8 | WEB-03A | [Sent](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aLZ) | Traced |
| P4, P5 | Client | 5 Client approval | C1.1 to C1.5, C2 | CLI-01 | [Client approval](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aC1) | **Broken** after an answer: M1 |
| P1, P5 | Designer | 6 Project page | W1.2, W5.1 | WEB-02 | [Project](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aTK) | Traced |
| P5 | Designer | 7 Request details | W5.2 to W5.4, W6 | WEB-02A, WEB-02B | [Pending](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aVO), [Withdraw](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/a12S) | Traced |
| P3 | Both | 8 Extra work at $0 | W4.1, C1.2 | WEB-03, CLI-01 | [Review, no charge](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aIV), [Client, no charge](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/aCE) | Traced |
| Supports P1 and P5 | Designer | 9 Project list | W1.2, W5.1 | WEB-01 | [Dashboard](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/a19M) | Traced |
| None: needed by the reviewer | Reviewer | 10 Demo controls | W7, C1.5 | All | [Reset](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/a1BC) | Traced, with a gap: m3 |
| P5 | Both | 11 Listed states | E1 to E9 | All | 49 states, listed in the spec | **Broken** for one state: M3 |

Page not found has no journey step or page-tree entry (m9).

## 4. What passed

| Check | Result | How |
| --- | --- | --- |
| Links | All 98 frame links in the spec open an existing frame showing the state named. The 30 in the screen audit are among them | Read from the file |
| Sizes | All 49 states exist at both sizes. Text matches, apart from shorter demo bars, breadcrumbs and the project behind the panel | Script compared each pair |
| Clipping and overlap | No cut-off or overlapping text in 98 frames | Script measured text positions |
| Notes | 98 frames, 98 notes | Script |
| Text contrast | Lowest is 4.79:1, on the Approved badge. The minimum is 4.5:1. Text dimmed behind open panels is not counted, because it is not in use | Calculated for all text |
| Text size | The five PRD sizes only. 12 px is used only in badges | Read from the file |
| Button height | At least 44 px | Measured |
| Colors | Tokens in the selections I inspected. The only fixed values found were the shadow and full transparency | Paper's color list, which may not be complete |
| Numbers | $3,480 and 2 February on load; $4,280 and 9 February after approval. Cost, days and totals agree across screens | Read in full |
| Client privacy | No hourly rate, hours or designer menu on any client frame. Not found and Withdrawn show no request data | Read in full |
| Tone | No "unfortunately", "urgent" or exclamation marks in the frames | Read in full |

I read the text of all 98 frames, but looked closely at only seven in this audit: Review request and Marked as included at 1440, Client approval at 390, Approved and Request details at 1440, and Review request and Project at 390. I also looked at the user flow and component pages.

## 5. Not checked

- **WCAG conformance.** This audit does not claim it. Keyboard use, focus order, screen readers and zoom need the working app (T6).
- **Hover, motion and real error handling.** These also need the app.
- **Whether people understand it.** That includes the PRD's 2-minute target. Only T1 and T2 can show this.
- **Whether the Paper file opens without a login.** This is yours to test.

## 6. P1 features not drawn

No points were taken off for these: summary figures; create project; revision count and limit warning; filter by status; save draft and the unsaved-changes warning; tapping the agreement to start the reason; a message copied with the link.

## 7. Questions for you

**All four were answered yes on 29 December 2026.**

1. **M1:** change the labels to "Before" and "After approval"? *Suggested: yes.*
2. **M2:** add both rules? *Suggested: yes. The first is simple. The second needs one new message, for example: "The budget or deadline has changed since you opened this page. Check the new figures, then approve or decline."*
3. **M3:** written steps, or demo-only links? *Suggested: written steps, because they add nothing to the app.*
4. May I apply the Minor fixes that change only documents (m1, m3, m5, m7, m8, m10, and the page tree in m9), and remove the line in m2?

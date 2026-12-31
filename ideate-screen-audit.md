# ScopeGuard: missing screens audit

29 December 2026. I compared the [Paper file](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK) with `ScopeGuard PRD v2.pdf`, `ideate-journeys.md`, `ideate-design-guide.md` and `ideate-screen-spec.md`.

**Update, 29 December 2026:** the six "Draw first" states are drawn at both sizes. Number 4 needed two states, so this added 7 states (14 frames). The eight "Draw next" states followed (16 frames). The file now has 98 P0 frames, 49 states. The design audit later added one more state, "Budget changed", which makes 100 frames.

## Result

- **No P0 screen is missing.** Every P0 state the PRD lists by name is drawn at 1440 and 390.
- **No known P0 state is missing.** The audit found 14, and all are now drawn. They follow from the rules, messages or journeys, but the PRD does not list them as states.
- **21 P1 states are missing,** including two new surfaces: Create project and Unsaved changes. All P1 work is still undrawn.

One state means two frames, 1440 and 390. The priority order is my judgement. Items marked **New** were not in any project document. You approved them on 29 December 2026.

## 1. P0 states found missing (14: all drawn)

### Draw first (6): done

| # | Screen | State | What it shows | Frames |
| --- | --- | --- | --- | --- |
| 1 | Project | After approval | $3,000 to $4,280, 29 Jan to 9 Feb 2027, and Online ordering page as Approved | [1440](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/c21Z), [390](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/d22Q) |
| 2 | Client approval | Already declined | The date it was declined and the comment | [1440](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/h29E), [390](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/i2A0) |
| 3 | Client approval | Decline not saved | Error above the buttons; the comment stays | [1440](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/c2A8), [390](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/d2AY) |
| 4 | Review request | Remaining field errors, as two states | **No scope chosen:** client's words missing, future date, no scope. **Wrong cost or days:** -50 and 1.5. Two states, because cost and days only appear after a scope is chosen | No scope: [1440](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/d2BF), [390](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/c2CH)<br>Cost or days: [1440](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/d2D3), [390](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/c2EC) |
| 5 | Request details | Link copied | Confirmation inside the panel: under the buttons at 1440, above the fixed bar at 390 | [1440](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/e23I), [390](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/d27D) |
| 6 | Request details | Copy failed | Error and the link in a selected field | [1440](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/e257), [390](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/d28C) |

### Draw next (8): done

| # | Screen | State | What it shows | Frames |
| --- | --- | --- | --- | --- |
| 7 | Client approval | No extra days | New budget; deadline marked "No change" | [1440](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/c2GM), [390](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/c2J0) |
| 8 | Client approval | Approved, no charge | Budget stays at $3,480; deadline moves | [1440](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/e2HD), [390](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/c2HZ) |
| 9 | Request details | Answered first | The client's approval, the new totals, and that nothing was withdrawn | [1440](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/c2LD), [390](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/e2OD) |
| 10 | Request details | Not withdrawn | **New.** The request is still pending; try again | [1440](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/d2JF), [390](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/e2NB) |
| 11 | Project | Marked as included | **New.** Confirmation above the totals, and the request first in the list | [1440](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/f2PE), [390](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/g2QC) |
| 12 | Client approval | Name too long | 84-character name and the limit of 80 | [1440](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/d2FV), [390](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/c2IL) |
| 13 | Client approval | Comment too long | Comment over 500 characters and the limit, in the decline step | [1440](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/c2F5), [390](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/c2I7) |
| 14 | Whole app | Page not found | **New.** Message and a button to the dashboard | [1440](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/d2R0), [390](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pa4/c2RJ) |

## 2. Missing P1 states (21 states, 42 frames)

| # | Screen | Missing states | Count |
| --- | --- | --- | --- |
| 15–16 | Dashboard: summary figures | Default; all zero | 2 |
| 17–19 | **Create project (new surface)** | Empty form; field errors; save failed. The dashboard also needs a "Create project" button | 3 |
| 20–21 | Project: revisions | Used count, such as "1 of 2"; limit used up | 2 |
| 22–23 | Project: status filter | Filter chosen; no requests with this status | 2 |
| 24–26 | Request details | Draft, with "Continue editing" and "Delete"; delete draft dialog; message copied with the link | 3 |
| 27–28 | Review request: choosable agreement | Line chosen, with the reason started; "Not listed in the agreement" chosen | 2 |
| 29–30 | Review request: revisions | Marked as a revision; limit warning | 2 |
| 31–33 | Review request: drafts | Draft saved; draft not saved; editing a saved draft | 3 |
| 34 | **Unsaved changes dialog (new surface)** | Open, with "Stay" and "Leave without saving" | 1 |
| 35 | Sent | Message copied with the link | 1 |

**If there is time,** follow the order already in `define-priorities.md`: 15–16, 20–21 with 29–30, 34, 27–28, 26 and 35, 17–19, 22–23, then drafts.

**Three gaps to settle before drawing P1**

1. Create project has no exclusions field in the PRD. *Suggested: add one, or there is less to compare a request with.*
2. The PRD gives no address for editing a draft.
3. The PRD has no control for marking a request as a revision. *Suggested: a checkbox shown after "In scope" is chosen.*

## 3. Missing from the component sheets

| Component | Missing |
| --- | --- |
| Segmented control | Focus. The error version works and is used in "No scope chosen", but the sheet does not show it |
| Field | Textarea, date and read-only versions |
| Toast | Problem version |
| Project row | Focus |
| Skeleton | Not on the sheets; only in the Dashboard frame |
| Summary figure | Not drawn (P1) |
| Scope list | Choosable version (P1) |

## 4. Checked, and no frame needed

| Case | Reason |
| --- | --- |
| Dashboard after approval | Same layout with new numbers |
| Brand identity project | Same layout; it already appears behind the Declined details |
| New request for a wrong project address | Reuse Project not found |
| Approving a request that was withdrawn in another tab | Reuse Withdrawn |
| Saving and save failed for "In scope" | Reuse the drawn states. The button needs its own label, such as "Saving…" |
| Loading on other screens | The PRD asks for it on the dashboard only |
| 768 px and 360 px | You chose 1440 and 390. Check 360 in the build |
| Sign-in, settings, payments, email, team roles, dark mode | The PRD excludes them |

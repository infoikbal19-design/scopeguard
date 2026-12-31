# I3. Design guide, copy and tokens: ScopeGuard

Written 29 December 2026 for Concept A, "One shared view".

**Sources:** `ScopeGuard PRD v2.pdf`, `define-personas.md` and `ideate-journeys.md`.

**Labels:** values marked **PRD** come from your PRD. Everything marked **Proposed** was my suggestion. **The tokens in section 5 were accepted on 29 December 2026**, and the new colors are in the PRD. Nothing here has been tested with users.

## 1. Style references

None were given, so there is nothing to summarize. The look below follows from the PRD's colors and font: plain, light and calm, with one blue for actions. *Inferred*

**Three principles (Proposed)**

1. **The change is the loudest thing.** New budget and deadline get the most weight; everything else stays quiet.
2. **Both sides see the same card.** The designer's preview and the client's page share one component.
3. **Money is stated, not dramatized.** No red for costs, no warning icons beside a price.

## 2. Foundations

### Layout

| | Phone (390 px) | Desktop (1440 px) | Source |
| --- | --- | --- | --- |
| Columns | One, below 768 px | Two on Review request: scope and card on one side, form on the other | PRD; the exact split is Proposed |
| Page width | Full, with 16 px side margins | 1120 px at most, centered | Proposed |
| Client approval | Full width | One column, 560 px at most | Proposed |
| Main action | Fixed bar at the bottom | At the end of the form | PRD for phone; desktop Proposed |
| Narrowest width | No sideways scrolling at 360 px | | PRD |

- **Review request on desktop:** the form is on the left. The agreed scope, then the client's card, are on the right and stay in view while scrolling. *Proposed*
- **Review request on a phone:** client's words, title and date, agreed scope, decision and reason, price, then the client's card. *From I2*
- **Large text:** when the fixed bar would take up more than about a quarter of the screen height, it goes back into the page so that it covers nothing. *Proposed*

### Type

Geist, in the PRD's five sizes. Weights and line heights are Proposed.

| Style | Size / line | Weight | Use |
| --- | --- | --- | --- |
| Display | 28 / 36 | 600 | Page title; new total on the client's page |
| Heading | 20 / 28 | 600 | Section and card titles |
| Body | 16 / 24 | 400 | Main text; all form fields |
| Small | 14 / 20 | 400 or 500 | Labels, table text, help text |
| Caption | 12 / 16 | 500 | Badges and dates only |

- Never set the reason, cost or date below 14 px.
- Use figures of equal width for money and dates, so that they line up.
- Set sizes in rem in code, so that text grows with the user's settings.

### Color

I calculated each contrast ratio. Text needs 4.5:1. Borders of controls, and focus outlines, need 3:1.

| Pair | Ratio | Result |
| --- | --- | --- |
| Text on background | 16.97 | Pass |
| Muted text on surface / on background | 7.73 / 7.41 | Pass |
| White on primary | 6.70 | Pass |
| Success on surface / on its tint | 5.02 / 4.79 | Pass |
| Warning on surface / on its tint | 5.02 / 4.84 | Pass |
| Danger on surface / on its tint | 6.47 / 5.91 | Pass |
| Primary on its tint | 6.16 | Pass |
| **PRD border #E4E4E7 on surface** | **1.27** | **Fails as the edge of an input or button** |
| Proposed control border #71717A on surface | 4.83 | Pass |

**Fix, accepted and in the PRD:** keep #E4E4E7 for cards and dividers, and use **#71717A** for the edges of inputs, outlined buttons and other controls.

### Spacing, radius, elevation, icons and motion

| | Rule | Source |
| --- | --- | --- |
| **Spacing** | 4, 8, 12, 16, 24, 32, 48. Use 8 inside a group, 16 between fields, 24 inside cards on desktop (16 on a phone), 32 between sections | Scale: PRD. Use: Proposed |
| **Radius** | 8 for controls, 12 for cards. Badges are fully round | PRD; badges Proposed |
| **Elevation** | Cards use a border and no shadow. Only dialogs, sheets, toasts and the fixed bar have a shadow | Proposed |
| **Icons** | Lucide, 16 px in badges and 20 px in buttons, 2 px line. Always beside words, except Close, which needs a spoken label | Lucide: PRD. Rest: Proposed |
| **Motion** | 150 ms for hover and focus, 200 ms for dialogs and sheets. Totals change at once, without counting up. No movement if the user asks for reduced motion | Proposed |

## 3. Components

**Rules for all of them**

- Touch targets are at least 44 px. *PRD*
- Focus shows a 2 px blue outline with a 2 px gap. *Proposed*
- Everything works by keyboard. *PRD*
- Disabled buttons are avoided. Let people press, then explain what is missing. *Proposed*

shadcn/ui names are from memory. Check them against the installed version.

### Controls

| Component | Purpose | Variants | States | Behavior and responsive rules | Accessibility | shadcn/ui |
| --- | --- | --- | --- | --- | --- | --- |
| **Button** | Start an action | Primary, outline, quiet, danger | Default, hover, focus, pressed, saving | One primary per view. Full width on a phone. While saving, the label changes to "Sending…" and a second press does nothing | Real button; the saving label is announced | Button |
| **Text input** | Title, name, hours, cost, days | Plain, with $ before, with unit after | Default, focus, filled, error, read-only | Hours, cost and days open a number keypad. Cost shows the sum below: "20 hours × $40" | Visible label; error linked to the field | Input, Label |
| **Date input** | Date received | None | As above | Starts with today. Uses the browser's own picker | Can be typed | Input (date) |
| **Textarea** | Client's words, reason, comment | None | As above | Grows with the text, from 3 lines | Visible label and help text | Textarea |
| **Segmented control** | In scope or Out of scope | Two choices | Neither chosen, chosen, focus, error | Starts with neither chosen. Stacks if the words do not fit | One group with a label; arrow keys move; the chosen one has a check mark | Radio Group, styled |
| **Scope list** | Shows deliverables and exclusions | Read-only (P0), choosable (P1) | Default, chosen, focus | Two headed groups, "Included" and "Not included". P1 adds "Not listed in the agreement" | Real list, or a labelled choice group when choosable | Radio Group, or plain list |

### Content

| Component | Purpose | Variants | States | Behavior and responsive rules | Accessibility | shadcn/ui |
| --- | --- | --- | --- | --- | --- | --- |
| **Card** | Groups related content | Plain, clickable | Default, hover, focus | 24 px inside on desktop, 16 px on a phone | A clickable card has one link that covers it | Card |
| **Client's card** | Shows the client what changes. The same part is used in the preview and on the approval page | Preview, live, answered | Partly filled, priced, $0, answered | The preview has the heading "What your client will see" and no buttons. Unfilled parts show a short hint | In the preview, changes are not announced on every keystroke | Card |
| **Comparison panel** | Old and new budget and deadline | Side by side, stacked | Changed, no change | Waiting: "Now" and "If approved". Approved: "Before" and "After approval". Declined: "Asked for" and "Stayed at". Stacks with large text or narrow space | Also written as a sentence. Never only an arrow | None; custom |
| **Status badge** | Shows a request's status | Six statuses, listed below | None | Never cut off | Icon and word, not only color | Badge |
| **Request row** | One request in the history | None | Default, hover, focus | Desktop: title, cost, days, status. The date is in the details. Phone: title and status first, the rest below | The whole row opens details; the title is the link or button name | None; custom |
| **Project row** | One project on the dashboard | None | Default, hover, focus | Client, project, current budget, deadline, pending count | Same as above | Card |
| **Summary figure** (P1) | One total on the dashboard | None | Default, zero | Three in a row; stacked on a phone | Label is read before the number | Card |
| **Empty state** | Says what is missing and what to do | No projects, no requests | None | One line of text and one button | Normal text and a real button | None; custom |
| **Skeleton** | Holds the space while loading | Dashboard | Loading | Same size as the real content | Hidden from screen readers; "Loading" is announced | Skeleton |

**Status badges.** The PRD gives the statuses and colors, but does not pair them. The pairs and icons are Proposed.

| Status | Color | Lucide icon |
| --- | --- | --- |
| Draft (P1) | Neutral | `pencil` |
| Included | Primary | `check` |
| Pending client | Warning | `clock` |
| Approved | Success | `circle-check` |
| Declined | Danger | `circle-x` |
| Withdrawn | Neutral | `undo-2` |

### Layers and page parts

| Component | Purpose | Variants | States | Behavior and responsive rules | Accessibility | shadcn/ui |
| --- | --- | --- | --- | --- | --- | --- |
| **Request details panel** | Shows one request and its answer | By status | Included, pending, approved, declined, withdrawn, draft (P1) | Slides in from the right on desktop, 480 px wide. Full-height sheet on a phone. Only pending shows "Copy link" and "Withdraw" | Focus moves in, stays in, and returns to the row. Escape closes it | Sheet |
| **Dialog** | Confirms something that cannot be undone | Reset, withdraw, unsaved changes (P1) | Open | The safe choice is focused first. Buttons stack on a phone | Title and text are announced. Escape means the safe choice | Alert Dialog |
| **Sent view** | Lets the designer share the link | None | Ready, copied, copy failed | Replaces the form after sending. Shows the link, "Copy link", "Open client view" and "Back to project" | Focus moves to its heading | Card |
| **Toast** | Confirms a small action | Success, problem | Shown | Bottom of the screen, above the fixed bar. Problems stay until closed. Never the only place for important news | Announced without moving focus | Sonner |
| **Inline message** | Explains a problem or a rule | Information, warning, error | Shown | Sits beside what it is about | Icon and words | Alert |
| **Demo banner** | Says that this is a demo | Designer, client | Default | Designer: "Reset demo". Client: "Back to designer view", marked "Demo only" | Comes early in the reading order | None; custom |
| **Breadcrumb** | Shows where the designer is | None | Default | On a phone, only a back link to the parent | Labelled navigation | Breadcrumb |

## 4. Copy rules

All wording is Proposed.

### Tone

- **Plain, calm and fair to both sides.** Say what was asked, why it is extra, and what changes.
- **Describe the request, never the client.** Write "This was not part of the agreement", not "You asked for more than we agreed".
- **Do not apologize for a price, and do not push.** Avoid "unfortunately", "just", "only" and "urgent".
- Use sentence case and short sentences. No exclamation marks.

### Terms

| Use | Do not use |
| --- | --- |
| Request | Change order, ticket |
| Extra work, out of scope | Scope creep, violation |
| The agreement, agreed scope | Contract (the app stores no contract) |
| Extra days | Delay |
| Approve / Decline | Accept / Reject |
| Included | Free (that word is for $0 extra work) |
| Withdraw | Cancel, delete |

On the client's page, write "extra work" and not "out of scope". On the designer's pages, both are fine.

**Formats:** $4,280, with no cents unless needed. "9 February 2027" on the client's page, "9 Feb 2027" in lists. "1 extra day", "7 extra days".

### Button labels

| Place | Labels |
| --- | --- |
| Project | New request |
| Review request | Send for approval · Mark as included · Save draft (P1) |
| Sent view | Copy link · Open client view · Back to project |
| Details panel | Copy link · Withdraw |
| Withdraw dialog | Withdraw request · Keep request |
| Client's page | Approve · Decline · Back to designer view |
| Reset dialog | Reset demo · Keep my changes |

### Key texts

| Place | Text |
| --- | --- |
| Client's page, heading | Extra work for Website redesign. The request title, Online ordering page, is the heading of the card |
| Why it is extra | Online ordering was not part of the original agreement. |
| The change, in a sentence | If you approve, the budget goes from $3,480 to $4,280, and the deadline moves from 2 February to 9 February 2027. |
| $0 work | This is extra work, and there is no charge. The budget stays at $3,480, and the deadline moves from 2 February to 9 February 2027. |
| Above the buttons | Work on this request starts only if you approve it. |
| Name field | Your name. Your name is saved with your approval. |
| After approval | Approved by [name] on [date]. The new budget is $4,280 and the new deadline is 9 February 2027. |
| After approving $0 work | Approved by [name] on [date]. There is no charge. The budget stays at $3,480 and the new deadline is 9 February 2027. |
| After declining | Declined on [date]. The budget and deadline stay the same. |
| Declined, in a sentence | The $800 and 7 extra days were declined. The budget stayed at $3,480, and the deadline stayed at 2 February 2027. |
| Request details, approved | Approved by [name] on [date]. The budget went to $3,480 and the deadline to 2 February 2027. |
| Sent view | Ready to share. Your client can answer from this link. |
| Message copied with the link (P1) | Hi, here is the extra request we discussed: Online ordering page. You can see the cost and the new date, then approve or decline: [link] |
| No requests yet | No requests yet. When your client asks for something new, add it here. |
| Demo banner | This is a demo with sample data. Changes stay in this browser. |

**One to check:** "Work on this request starts only if you approve it" is a promise made for the designer. It matches the PRD's promise of approval before work, but a real designer may work differently.

### Error messages

Each says what happened, what to do, and whether the data is safe.

| When | Message |
| --- | --- |
| Title is missing or too short | Add a title of at least 3 characters. |
| Title is too long | Shorten the title to 80 characters or fewer. |
| Client's words are missing | Add what your client asked for. |
| No scope chosen | Choose whether this is in scope or out of scope. |
| Reason is missing | Add a short reason. Your client will see it if you send this. |
| Hours are 0 or empty | Enter more than 0 hours. |
| Cost is not valid | Enter 0 or more. Use 0 if there is no charge. |
| Days are not valid | Enter a whole number, 0 or more. |
| Name is missing | Type your name to approve. |
| Saving failed | We could not save this request. Your text is still here. Try again, or copy it somewhere safe. |
| Client's answer not saved | We could not save your answer. Your name is still here. Try again. (When declining, say "Your comment is still here" if one was typed.) |
| Budget or deadline changed while the client was reading | The budget or deadline has changed since you opened this page. Check the new figures, then approve or decline. |
| Date is in the future | Choose today or an earlier date. |
| Name is too long | Shorten the name to 80 characters or fewer. |
| Comment is too long | Shorten the comment to 500 characters or fewer. |
| Copying failed | We could not copy the link. Select it and copy it yourself. Your request is saved. |
| Saved data cannot be read | We could not read your saved data, so we loaded the sample projects. Earlier changes are not shown. |
| Could not withdraw | We could not withdraw this request. It is still waiting for the client. Try again. |
| Client answered first | Your client answered first, so this request was not withdrawn. |
| Marked as included | “Swap the hero photo” is in the list below. The budget and deadline stay the same. |
| Page not found | We could not find this page. Check the address, or go to the dashboard. |
| Project not found | We could not find this project. Go to the dashboard to see all projects. |
| Request not found | We could not find this request. New requests in this demo open only in the browser that created them. |
| Withdrawn | The designer withdrew this request. You do not need to do anything. |
| Already answered | This request was already answered. [Name] approved it on [date], so it cannot be changed. (Or: It was declined on [date], so it cannot be changed.) |
| Reset | Reset the demo? Your changes will be removed and the sample projects restored. This cannot be undone. |
| Withdraw | Withdraw this request? Your client will no longer be able to answer it. This cannot be undone. |

## 5. Tokens

Names follow shadcn/ui, so each token maps to one Tailwind variable. **Define these exact hex values** and do not rely on Tailwind's built-in palette, whose values can differ between versions.

### Base colors

| Token | Value | Source | Token | Value | Source |
| --- | --- | --- | --- | --- | --- |
| `white` | #FFFFFF | PRD | `blue-700` | #1D4ED8 | PRD |
| `zinc-50` | #FAFAFA | PRD | `blue-800` | #1E40AF | Proposed |
| `zinc-100` | #F4F4F5 | Proposed | `blue-50` | #EFF6FF | Proposed |
| `zinc-200` | #E4E4E7 | PRD | `green-700` | #15803D | PRD |
| `zinc-500` | #71717A | Proposed | `green-50` | #F0FDF4 | Proposed |
| `zinc-600` | #52525B | PRD | `amber-700` | #B45309 | PRD |
| `zinc-900` | #18181B | PRD | `amber-50` | #FFFBEB | Proposed |
| `red-700` | #B91C1C | PRD | `red-50` | #FEF2F2 | Proposed |
| `red-800` | #991B1B | Proposed | | | |

### Semantic colors

| Token | Base | Use | Source |
| --- | --- | --- | --- |
| `background` | zinc-50 | Page | PRD |
| `card` | white | Cards, dialogs, sheets | PRD ("surface") |
| `foreground` | zinc-900 | Main text | PRD |
| `muted-foreground` | zinc-600 | Help text, labels | PRD |
| `muted` | zinc-100 | Neutral badges, skeleton | Proposed |
| `border` | zinc-200 | Cards and dividers only | PRD |
| `input` | zinc-500 | Edges of controls | **Proposed fix** |
| `primary` | blue-700 | Main button, links | PRD |
| `primary-foreground` | white | Text on primary and danger buttons | PRD |
| `primary-hover` | blue-800 | Main button, hover | Proposed |
| `primary-subtle` | blue-50 | Chosen item, Included badge | Proposed |
| `ring` | blue-700 | Focus outline | Proposed |
| `success` / `success-subtle` | green-700 / green-50 | Approved | PRD / Proposed |
| `warning` / `warning-subtle` | amber-700 / amber-50 | Pending, warnings | PRD / Proposed |
| `destructive` / `destructive-subtle` | red-700 / red-50 | Errors, Withdraw, Declined | PRD / Proposed |
| `destructive-hover` | red-800 | Danger button, hover | Proposed |

### Text, shape, effect and motion

| Group | Tokens | Source |
| --- | --- | --- |
| Font | `font-sans`: Geist, with the system font as backup | PRD; backup Proposed |
| Text | `text-display` 28/36/600 · `text-heading` 20/28/600 · `text-body` 16/24/400 · `text-small` 14/20/400 · `text-caption` 12/16/500 | Sizes PRD; rest Proposed |
| Spacing | `space-1` 4 · `space-2` 8 · `space-3` 12 · `space-4` 16 · `space-6` 24 · `space-8` 32 · `space-12` 48 | Values PRD |
| Radius | `radius-control` 8 · `radius-card` 12 · `radius-full` 9999 | PRD; last Proposed |
| Size | `target-min` 44 · `page-max` 1120 · `approval-max` 560 · `panel-width` 480 | First PRD; rest Proposed |
| Effect | `shadow-overlay` 0 8px 24px, #18181B at 12% · `overlay` #18181B at 50% · `focus-ring` 2 px `ring` with a 2 px gap | Proposed |
| Motion | `duration-fast` 150 ms · `duration-base` 200 ms · `ease-standard` cubic-bezier(0.2, 0, 0, 1) | Proposed |

### Names in Paper

Created on 29 December 2026 in the [ScopeGuard Paper file](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK). Values match this guide. Names carry the Tailwind prefix, so they work as variables in code.

| In this guide | In Paper and Tailwind |
| --- | --- |
| Colors, such as `primary` or `blue-700` | `--color-primary`, `--color-blue-700` |
| `text-body` and the other text styles | `--text-body` for size, `--leading-body` for line height, plus `--font-weight-regular`, `-medium` or `-semibold` |
| `space-4` | `--spacing-4` |
| `target-min` | `--spacing-target-min` |
| `panel-width`, `approval-max`, `page-max` | `--container-panel`, `--container-approval`, `--container-page` |
| `radius-card` | `--radius-card` |
| `shadow-overlay`, `focus-ring`, motion | Shown on 01 Foundations only. Paper has no token type for them, so define them in the code |

### Version 5 look

Added on 29 December 2026. Version 5 has its own colors, corners and larger text sizes. **The tables above describe version 4.** In Paper, the version 4 look variables now start with `v4-`, for example `--color-v4-primary`. The plain names, such as `--color-primary`, hold the version 5 values.

| Group | Version 5 values |
| --- | --- |
| Surfaces and text | `background` #F4F7F4 · `card` #FFFFFF · `muted` #E9EFEB · `border` #D8E2DC · `input` #7B8E87 · `foreground` #12231F · `muted-foreground` #4A5D57 · `overlay` #0C1F1A at 65% |
| Brand and actions | `brand` #0F3B32 · `brand-line` #33594F · `brand-soft` #B9D3C8 · `primary` #0F5C49 · `primary-hover` #0B4537 · `primary-foreground` #FFFFFF · `primary-subtle` #DDF0E6 · `ring` #0F5C49 |
| Status | `success` #17653A, `-subtle` #DCF3E3 · `warning` #6F4500, `-subtle` #FFF0C2 · `destructive` #A52A2A, `-subtle` #FCE5E1 |
| Accents | `butter` #FFD66B · `mint` #9FDCBE · `blush` #F9C6CF · `blush-subtle` #FDEBEE · `berry` #862743 · `sky` #A9D3F0 · `sky-subtle` #E2F0FA · `ocean` #1D567D · `coral` #F08C72 |
| Font | Geist for all text. `font-heading` is for headings and figures, and is also Geist |
| Text, added | `text-title` 24/32 · `text-page-phone` 32/40 · `text-page` 44/52 · `text-hero` 56/64 |
| Radius | `small` 8 · `control` 12 · `button` 14 · `message` 18 · `card` 24 · `dialog` 28 · `full` |
| Spacing, added | `spacing-5` 20 · `spacing-7` 28 · `spacing-10` 40 |
| Width, added | `container-dialog` 520 · `container-client` 600 |
| Shadow, no variable | Card 0 10px 28px at 6% · client card 0 14px 36px at 9% · fixed bar 0 -10px 28px at 12% · toast 0 12px 28px at 24% (all #0F3B32) · dialog 0 24px 64px, #0C1F1A at 32% |

## 6. Questions

**Decided on 29 December 2026:** the stronger control border and the other Proposed tokens are accepted. The PRD lists the new colors and points to this guide for the rest.

**Can wait**

1. Should Declined be red? *Suggested: yes, for quick scanning. If it feels harsh when you see it on screen, use the neutral color.*
2. Do you have a style reference? None has shaped this guide, so the look is safe and not very distinctive.

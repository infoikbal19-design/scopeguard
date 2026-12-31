# ScopeGuard launch screens (version 5)

29 December 2026. A new look for every ScopeGuard screen and every state. What the screens do has not changed.

- **30 screens, emails and documents. 271 states, 540 frames.** Screens are drawn at 1440 and 390, emails at 640 and 390, and the PDF as one A4 page.
- **In Paper:** [04 Launch screens v5](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/PaJ), in five columns: start, projects, client portal, requests, and account and emails. Text, shapes and characters can all be edited.
- **Without Paper:** open `ideate-screens-v5.html` in a browser.
- **This is the full set.** It joins the version 4 page with the 134 states that were only in version 3. `ideate-screen-spec-v4.md` still explains how the screens behave.

## The new look

| Part | What it is |
|---|---|
| Characters | Four small ones: a block, a dot, an arch and a tall one. They react to the screen: waiting, cheering, sleeping, or holding a broken link. They appear in page headers, some messages and dialogs, empty pages, plans and emails |
| People | Drawn portraits of the designer and the client |
| Logo | A mint block with a small yellow piece added to it |
| Agreement bar | The dark part is what was agreed. The small part with eyes is the extra work: yellow while waiting, mint when approved, dashed when declined |
| Two sides | The designer's pages have a deep green header. The client's pages have a pink one |
| Type | Geist for all text. It replaced Besley in headings and figures on 30 December 2026 |

### Colors

| Use | Color |
|---|---|
| Page background | #F4F7F4 |
| Text | #12231F, lighter text #4A5D57 |
| Header | #0F3B32 |
| Buttons | #0F5C49, and #FFD66B on dark green |
| Client pages | #F9C6CF, light #FDEBEE |
| Accents | Sky #A9D3F0, mint #9FDCBE, yellow #FFD66B |
| Success, warning, error | #17653A, #6F4500, #A52A2A |

## Variables and components

- **Variables:** the version 5 colors, corners, text sizes, spacing and widths are in the Paper file. All values are on the Foundations v5 board, on the page 01 Foundations.
- **Components:** 159, on three boards on the page 03 Components: controls and status, product patterns, and more variants. They use the variables.
- **Version 4 is kept.** Its 16 components and its look variables now start with `v4`, so the older pages look the same.
- **One component per variant.** For example, Button / Primary and Button / Danger are separate. They have no settings, and larger components do not contain the smaller ones.
- **The screens use the components.** All 30 boards hold linked copies: about 6,300 buttons, badges, links, fields, top bars, messages, tiles, bars and characters. Each copy keeps its own text and size.
- **Text comes from the variables.** On all 30 boards, the three component boards and the Foundations v5 board, the font, size, line height and weight of every text use them. Headings and figures use `font-heading`, which is set to Geist. Odd sizes moved to the nearest step on the text scale.
- **Still to do:** in the before and after amounts, the small label sits 8 to 12 px lower than the large one. This affects 292 places on the screens and 5 components. Give both amounts the same line height.
- **Not a variable:** the shadows. Paper has no shadow variables, so the values are on the Foundations v5 board.

## Good to know

- I compared all the text with the older versions. The version 4 states keep their wording. Only the logo text and client initials differ.
- **The 134 older states got small wording changes,** so they match version 4:
  - Links in emails go to the client portal, not to a separate approval page.
  - Account, close account and close project also mention improvements and client portals.
  - The new project form says that saving makes a private portal.
  - The free plan email says you can close or delete projects.
- The old project record from version 3 is not drawn again. The closed project record replaced it.
- Text contrast is at least 4.9 to 1 in the color pairs I checked. The usual minimum is 4.5 to 1.
- **The screens use the variables.** Changing a version 5 color, corner, text size, spacing or width changes every screen that uses it. Shadows, see-through overlays, and white and skin colors in the illustrations are still fixed.
- **Some parts are still drawn by hand.** Large blocks (cards, dialogs, panels, plans, page headers, and project and request rows) are plain layers with linked parts inside. So are about 170 small parts with no matching component: 79 messages, 52 fields, 35 top bars and 8 others.
- **A copy's own changes win.** Where a screen has its own text, size or color, a component change does not replace it.
- **The Paper page is large.** It can take up to a minute to open, and it uses a lot of memory. If Paper says the file is almost full, remove pages you no longer need, then use its Clean up button.
- "[Price]" and "[Number]" on the paid plan are still to be decided.
- Nobody has tested these screens with users. The app in `scopeguard-launch` has this look since 30 December 2026.
- All names, emails, prices and dates are made up.

## All states

### Start

- **WEB-10 Website** (2): Default, Already logged in
- **WEB-11 Sign up** (7): Default, Field errors, Email already used, Creating the account, Not created, Google stopped, Too many tries
- **WEB-11A Confirm email** (6): Default, New link sent, Not sent, Link too old, Change address, Address not accepted
- **WEB-12 Log in** (7): Default, Field errors, Wrong details, Too many tries, Logged out, Checking, Not available
- **WEB-13 Reset password** (7): Ask for the link, Email missing, Link sent, New password, Field errors, Link too old, Password changed
- **WEB-14 Business setup** (5): Default, Filled in, Field errors, Saving, Not saved

### Projects

- **WEB-01 Dashboard** (20): First visit, Default, New improvement, Several new things, Project deleted, Last project deleted, Deleted projects, Restoring, Not restored, No room to restore, Nothing new, Loading, Could not load, Closed projects, No closed projects, All projects closed, Plan limit, Renewal failed, Choose the active project, Read-only projects
- **WEB-01B Create project** (8): Empty, Filled in, Field errors, Saving, Not saved, Leave without saving, Edit project, Editing is locked
- **WEB-02 Project** (16): Saved, Link copied, Copy failed, Default, New improvement, New question, Email not delivered, After approval, Marked as included, Withdrawn, Restored, Closed, Read-only, Loading, Could not load, Not found
- **WEB-02C Improvement details** (11): New, Reply missing, Sending the reply, Reply not sent, Replied, Request started, Marked as included, Waiting for the client, Approved, Declined, Project is read-only
- **WEB-18 Delete project dialog** (8): Open, Request still waiting, Nothing recorded yet, Making the PDF, PDF failed, Deleting, Not deleted, Client just wrote

### Client portal

- **CLI-02 Client portal** (14): Request waiting, Nothing waiting, First visit, Improvement sent, Improvement seen, Improvement answered, Improvement has a price, Every kind of answer, Project closed, Designer is viewing, Loading, Could not load, Link does not work, Too many tries
- **CLI-03 Suggest an improvement** (7): Empty, Filled in, Fields missing, Text too long, Sending, Not sent, Project just closed
- **CLI-01 Approve or decline** (33): Default, From an improvement, No extra days, No charge, Name missing, Name too long, Sending the answer, Answer not saved, Budget changed, Ask a question, Question missing, Question too long, Sending the question, Question not sent, Question sent, Reply received, Decline, Comment too long, Sending the decline, Decline not saved, Approved, Approved, no charge, Declined, Included, Already approved, Already declined, Withdrawn, Project deleted while answering, Link does not work, Designer is viewing, Loading, Could not load, Too many tries

### Requests

- **WEB-03 Review request** (17): Empty, From an improvement, Out of scope, In scope, From an improvement, in scope, No charge, No extra days, Field errors, Wrong numbers, Title too long, Saving, Not saved, Draft not saved, Draft opened, Start from a copy, Preview page, Delete draft
- **WEB-03A Send request** (7): Default, Field errors, Sending, Not sent, Sent, Link copied, Copy failed
- **WEB-02A Request details** (20): Pending, From an improvement, Link shared by hand, New question, Reply missing, Reply not sent, Reply sent, Email not delivered, No answer in 3 days, Sent again, Not sent again, Link copied, Copy failed, Approved, Approved after a question, Declined, Included, Withdrawn, Answered first, Not withdrawn
- **WEB-02B Withdraw dialog** (2): Open, Link shared by hand
- **WEB-15 Close project** (9): Check the figures, Improvement not answered, Request still waiting, No requests, Confirm, Not closed, Closed, Making the PDF, PDF failed
- **DOC-01 Project record (PDF)** (2): Closed project, Open project

### Account and emails

- **WEB-16 Plans and billing** (14): Free plan, At the limit, Opening payment, Payment page not opened, Payment not finished, Payment failed, Confirming payment, Paid plan started, Paid plan, Cancel, Not cancelled, Cancelled, still running, Renewal failed, Back on the free plan
- **WEB-17 Account** (11): Default, Saved, Field errors, Not saved, Change email, New email not confirmed, Change password, Current password wrong, Preparing the data, Data ready, Data failed
- **WEB-17A Close account** (5): Default, Requests still waiting, Email does not match, Not closed, Account closed
- **WEB-04 Error pages** (4): Page not found, Page not found, logged out, Something went wrong, Offline
- **EML-01 Account emails** (7): Confirm your email, Reset your password, Confirm a new address, Email was changed, Password was changed, Your data is ready, Account closed
- **EML-02 Email not delivered** (1): Default
- **EML-03 Request to approve** (4): Request, For your improvement, No charge, Sent again
- **EML-04 Emails to the client** (8): You approved, Reply to your improvement, Your improvement is included, Project deleted, Project restored, You declined, Reply to your question, Request withdrawn
- **EML-05 News from a client** (5): Approved, New improvement, Declined, New question, No answer in 3 days
- **EML-06 Payment emails** (4): Receipt, Payment failed, Plan cancelled, Back on the free plan

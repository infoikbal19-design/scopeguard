# ScopeGuard launch screens (version 4)

29 December 2026. These are the new and changed screens for `ideate-user-flow-v4.md` and `ScopeGuard PRD v4.1.pdf`.

**There is a newer look.** Version 5 shows every screen and state in a new design, also the ones that were only in version 3: `ideate-screen-spec-v5.md`. This file still explains how they behave.

- **21 screens, emails and documents. 103 states, 204 frames.** Four screens are new, the others are changed. Screens are drawn at 1440 and 390, emails at 640 and 390, and the PDF as one A4 page.
- **In Paper:** all on one page, [04 Launch screens v4](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/PaG). It has three columns: projects, client portal, and requests, account and emails. The text and layout can be edited, and colors and text sizes use the file's tokens. They are plain layers, not linked to the file's components.
- **Without Paper:** open `ideate-screens-v4.html` in a browser.
- **Version 3 is still needed.** Its pages are now in the archive, at the bottom of the page list ("Archive v3 - 04B" to "04H"). The screens on them did not change. Where the same state is in both, use this version. States that are only in version 3 still apply, with the changes below. Version 5 has them all with those changes made.

## Changes that also apply to version 3 screens

- Every CLI-01 state gets "Back to project" at the top.
- "Link for your client" and the old `/approve/` address become the client portal link, everywhere.
- "Client links" becomes "client portals".
- Behind the panels and dialogs, the project page is the new one, with the portal link and improvements.
- "Already approved" and "Already declined" keep their text, inside the portal.

## Details I chose while drawing

The flow and the PRD did not settle these. Change any that do not suit you:

| What | Shown as |
|---|---|
| Portal link on the project page | A card at the top, above the budget. "Copy link" is the main button only after saving. Later it is "New request" |
| Delete project | At the bottom of the page, away from "Close project". No name to type, because a mistake can be undone |
| Deleted projects | A third tab on the Dashboard, shown only while something can be restored |
| Restoring on the free plan | Only if no other project is active. A project that was closed before can always be restored |
| Restoring when a request was waiting | The client gets an email, because the last one said no answer was needed |
| Improvement the designer has opened, but not answered | "Not answered" for the designer, "Seen" for the client |
| Main action on an improvement | "Review as a request". Replying is the second choice |
| Improvement marked as included | The client gets an email, because they asked for it |
| Several new things in one project | One line on the Dashboard: "2 new updates" |
| Client's name on an improvement | Up to 80 characters, as for approving |

## Good to know

- All names, emails, prices and dates are made up. "Today" in the screens is 29 December 2026.
- Nobody has tested these screens with users.
- The app in `scopeguard-launch` has these changes since 30 December 2026, with the version 5 look.
- You decided two things on 29 December 2026: the portal has no login, and a deleted project can be restored for 30 days. The screens show both.
- Projects with approved requests can be deleted too. That is still my suggestion. See sections 5 and 6 of `ideate-user-flow-v4.md`.
- Not drawn: "Make a new link", because it is only a suggestion for later. A withdrawn improvement looks like a declined one, with the "Withdrawn" label.
- "Focus starts on" says where the keyboard begins. Errors always have an icon and words, never color alone.

## All states

### Client portal (middle column)

**CLI-02 Client portal** (new, client, 14)

| State | Note |
|---|---|
| Request waiting | From the portal link. No account. What needs an answer comes first. The history is newest first, and never shows drafts, the hourly rate or hours. |
| Nothing waiting | Every request has an answer. “Suggest an improvement” becomes the main action. |
| First visit | The designer shared the link straight after saving the project. |
| Improvement sent | After “Send improvement” in CLI-03. It is first in the history. “Sent” means the designer has not opened it. |
| Improvement seen | The designer opened it, but has not answered. |
| Improvement answered | The designer replied without a request. The email in EML-04 leads here. |
| Improvement has a price | The designer turned the improvement into a request. Both show as one entry, with the client’s words. |
| Every kind of answer | Approved, declined and withdrawn requests together. A withdrawn request keeps its place, without its price. |
| Project closed | History only. New improvements are not possible, but the client can email the designer. |
| Designer is viewing | From “See what your client sees”. There is nothing to press by mistake, so the designer cannot answer for the client. |
| Loading | Only when loading takes longer than 200 ms. |
| Could not load | The server did not answer. |
| Link does not work | The same message for a wrong link, a deleted project and a closed account. It never says which. |
| Too many tries | Protects links from being guessed. |

**CLI-03 Suggest an improvement** (new, client, 7)

| State | Note |
|---|---|
| Empty | From “Suggest an improvement” in the portal. |
| Filled in | Sending returns to the portal, with “Your improvement was sent”. |
| Fields missing | After pressing “Send improvement”. Focus moves to the first error. |
| Text too long | More than 500 characters. Nothing is cut off. |
| Sending | A second press does nothing. |
| Not sent | The server did not answer. The text stays. |
| Project just closed | The designer closed the project while the client was writing. The text stays, so it can be copied. |

**CLI-01 Approve or decline** (changed, client, 7)

| State | Note |
|---|---|
| Default | From the link in the email, or from the portal. New: “Back to project”. |
| From an improvement | The request answers something the client suggested, so the page says so. |
| Approved | The answer is final. The next step is the whole project. |
| Declined | The same, after a decline. |
| Included | New: a request that is part of the agreement. There is nothing to answer. |
| Withdrawn | The price is not shown, because it no longer applies. |
| Project deleted while answering | The designer deleted the project while this page was open. The answer is not saved. |

### Projects (left column)

**WEB-01 Dashboard** (changed, designer, 10)

| State | Note |
|---|---|
| New improvement | Projects with a new improvement come first, like new answers and questions. The mark goes away once it is opened. |
| Several new things | One line counts everything new. The project page shows what it is. |
| Project deleted | After WEB-18. The “Deleted” tab shows only while something in it can be restored. |
| Last project deleted | No open projects are left. |
| Deleted projects | Third tab. A deleted project cannot be opened or changed, only restored. After its last day it leaves the list by itself. |
| Restoring | A second press does nothing. Then the project opens (WEB-02, “Restored”). |
| Not restored | The server did not answer. |
| No room to restore | The free plan already has another active project. A project that was closed before it was deleted can always be restored, because it does not count. |
| Plan limit | Deleting also makes room for a new project. |
| Choose the active project | Once, after a paid plan ends. The text now mentions deleting. |

**WEB-01B Create project** (changed, designer, 2)

| State | Note |
|---|---|
| Filled in | New: the page says that saving makes the portal link, and that nothing is sent. |
| Edit project | Until the first request is sent or marked as included. The portal shows the date of each change. |

**WEB-02 Project** (changed, designer, 14)

| State | Note |
|---|---|
| Saved | Straight after saving a new project. The portal link is ready, and “Copy link” is the main action. |
| Link copied | The message stays for 4 seconds. |
| Copy failed | The browser blocked copying. The link is selected. |
| Default | The link stays here for the whole project. Improvements are below the requests. “Delete project” is at the bottom, away from “Close project”. |
| New improvement | The client suggested something. The mark goes away once it is opened. |
| New question | The row keeps the mark until it is opened. |
| Email not delivered | The client’s address did not work. |
| After approval | Totals now include the extra work. |
| Marked as included | After “Mark as included” in WEB-03. The client can read it in the portal. |
| Withdrawn | After withdrawing in WEB-02B. |
| Restored | From the Dashboard. Everything is back as it was, with the same portal link. The client gets an email only if a request was waiting. |
| Closed | Read-only. The portal still opens, but takes no new improvements. A closed project can still be deleted. |
| Read-only | The paid plan ended and another project stayed active. The client can still answer and suggest improvements. |
| Loading | Only when loading takes longer than 200 ms. |

**WEB-02C Improvement details** (new, designer, 11)

| State | Note |
|---|---|
| New | From an improvement on the project page. On a phone it is a full page. Opening it changes the client’s status from “Sent” to “Seen”. |
| Reply missing | “Send reply” with an empty field. |
| Sending the reply | A second press does nothing. |
| Reply not sent | The server did not answer. The text stays. |
| Replied | The client gets an email. The designer can still review it as a request later. |
| Request started | A draft exists, so the button opens it and does not start a second one. |
| Marked as included | After “Mark as included” in WEB-03. |
| Waiting for the client | The priced request was sent. Its answer decides the improvement’s status. |
| Approved | The request was approved. |
| Declined | The request was declined. |
| Project is read-only | After a paid plan ends. The designer can reply, but not price it. |

**WEB-18 Delete project dialog** (new, designer, 8)

| State | Note |
|---|---|
| Open | From “Delete project”. Focus starts on “Keep project”. Escape means the same. There is nothing to type, because a mistake can be undone for 30 days. |
| Request still waiting | Deleting is allowed, but the client is told. |
| Nothing recorded yet | A new project that has no requests. There is no record to download. |
| Making the PDF | After “Download record first”. The dialog stays open. |
| PDF failed | Nothing is deleted. |
| Deleting | A second press does nothing. Then the Dashboard opens. |
| Not deleted | The server did not answer. |
| Client just wrote | The client answered or wrote while the dialog was open. Nothing is deleted until the designer has seen it. |

### Requests, account, emails (right column)

**WEB-03 Review request** (changed, designer, 3)

| State | Note |
|---|---|
| From an improvement | From “Review as a request”. The client’s words and the date are filled in. The designer adds a title, reason and price. |
| In scope | New: the page says that the client can read the reason. Before, included requests were hidden from clients. |
| From an improvement, in scope | The client also gets an email, because they asked for it. |

**WEB-03A Send request** (changed, designer, 3)

| State | Note |
|---|---|
| Default | The email opens the portal at this request. |
| Link copied | After “Copy link instead”. The link is the same for the whole project. |
| Copy failed | The browser blocked copying. The link is shown and selected. |

**WEB-02A Request details** (changed, designer, 4)

| State | Note |
|---|---|
| From an improvement | The request and the improvement stay linked. |
| Copy failed | The link is the project’s portal link. |
| Included | New: the client can read this in the portal. |
| Withdrawn | It stays in the client’s history, without the price. |

**WEB-15 Close project** (changed, designer, 4)

| State | Note |
|---|---|
| Check the figures | New: the list of improvements. |
| Improvement not answered | A reminder only. The project can still be closed. |
| Confirm | The text now explains what the client can still do. |
| Closed | The portal shows the final figures. |

**DOC-01 Project record (PDF)** (changed, designer and client, 2)

| State | Note |
|---|---|
| Closed project | New: the improvements. It never shows the hourly rate or hours. |
| Open project | New: the record can be made before a project is closed, for example before deleting it. |

**WEB-16 Plans and billing** (changed, designer, 2)

| State | Note |
|---|---|
| At the limit | Deleting is now a third way to make room. |
| Back on the free plan | The same change in the text. |

**WEB-17 Account** (changed, designer, 1)

| State | Note |
|---|---|
| Default | New: improvements in “Emails to you” and in the data download. |

**WEB-17A Close account** (changed, designer, 1)

| State | Note |
|---|---|
| Default | The text now names portals and improvements. |

**EML-01 Account emails** (changed, designer, 2)

| State | Note |
|---|---|
| Your data is ready | Names improvements. |
| Account closed | Names improvements and portals. |

**EML-02 Email not delivered** (changed, designer, 1)

| State | Note |
|---|---|
| Default | The other way to reach the client is the portal link. |

**EML-03 Request to approve** (changed, client, 2)

| State | Note |
|---|---|
| Request | The button opens the portal at this request. |
| For your improvement | The request answers an improvement that the client sent. |

**EML-04 Emails to the client** (changed, client, 4)

| State | Note |
|---|---|
| Reply to your improvement | The full reply is in the email. The button opens the portal. |
| Your improvement is included | No answer is needed. |
| Project deleted | Only when a request was still waiting. It says what the client no longer needs to do. |
| Project restored | Only when “Project deleted” was sent to this client. It corrects that email. |

**EML-05 News from a client** (changed, designer, 1)

| State | Note |
|---|---|
| New improvement | Sent at once. It can be turned off in Account. |

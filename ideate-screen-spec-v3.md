# ScopeGuard launch screens (version 3)

29 December 2026. These are the screens for `ideate-user-flow-v3.md` and the launch PRD.

- **25 screens and emails, plus the PDF record. 205 states, 409 frames.** Every screen is drawn at 1440 and 390, every email at 640 and 390, and the PDF as one A4 page.
- **In Paper:** seven pages, 04B to 04H, now in the archive at the bottom of the page list ("Archive v3 - 04B" and so on). The links below still work. Everything is editable, and colors and text sizes use the file's tokens.
- **Without Paper:** open `ideate-screens-v3.html` in a browser.
- **The demo's screens did not change.** They are still on "04 Screens" and in `ideate-screen-spec.md`. Where a code appears in both, this version is the one for launch.

## Decide or confirm

Not decided, so shown in brackets:

- The price of the paid plan: "[Price] a month".
- How many active projects it has: "[Number] active projects".
- The name. The screens still say ScopeGuard.

These are my suggestions, chosen so the screens could be drawn. Change any that do not suit you:

| What | Shown as |
|---|---|
| Free plan | 1 active project |
| Password | At least 10 characters |
| Confirm-email link | Works for 24 hours |
| Password-reset link | Works for 1 hour |
| Too many login or sign-up tries | Wait 15 minutes |
| Too many tries to open a client link | Wait 10 minutes |
| "No answer" email to the designer | After 3 days, sent once |
| Client reminders | Never automatic. The designer presses "Send again" |
| Messages, questions, replies and comments | Up to 500 characters |
| Request title and client's name | Up to 80 characters |
| Time to fix a failed payment | 14 days |
| Data download | Works for 7 days |
| Closing a project | Not possible while a request is waiting |

## Good to know

- All names, emails, prices and dates are made up. "Today" in the screens is 29 December 2026.
- Nobody has tested these screens. The need for them is still an assumption, as the PRD says.
- The terms, the privacy policy and the help page are linked, but not designed. They need real text first.
- The payment provider's own page and Google's sign-in page are not drawn, because you do not control how they look.
- Not drawn, because they are not needed for launch: summary figures on the Dashboard, a warning when revisions run out, a status filter, opening a closed project again, and adding a logo.
- "Focus starts on" in the notes says where the keyboard begins. Errors always have an icon and words, never color alone.

## All states

### [04B Launch - Start](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pc8)

**WEB-10 Website** (anyone, 2)

| State | Note |
|---|---|
| Default | Public home page. “Sign up” opens WEB-11, “Log in” opens WEB-12. The price and the paid limit are not decided yet, so they show in brackets. |
| Already logged in | The same page when the visitor has a session. The two account links become “Go to dashboard”. |

**WEB-11 Sign up** (designer, 7)

| State | Note |
|---|---|
| Default | From the website. “Sign up” leads to WEB-11A. “Continue with Google” skips the email check and opens WEB-14. |
| Field errors | After pressing “Sign up”. Each field says what to fix. Focus moves to the first error. Typed text stays, except the password if it was too short. |
| Email already used | The email has an account. “Log in” opens WEB-12 with the email filled in. |
| Creating the account | After pressing “Sign up”. A second press does nothing. |
| Not created | The server did not answer. Nothing was saved, and the email stays in the field. |
| Google stopped | The person closed the Google window, or Google did not answer. The same message shows on WEB-12. |
| Too many tries | Limit on repeated tries. The button works again after the wait. |

**WEB-11A Confirm email** (designer, 6)

| State | Note |
|---|---|
| Default | After signing up with an email. The page moves on by itself once the link is opened, even on another device. |
| New link sent | After “Send a new link”. The old link stops working. Another link can be sent after 1 minute. |
| Not sent | The email service did not answer. |
| Link too old | Opened from an email after 24 hours, or after a newer link was sent. |
| Change address | The first address was typed wrong. Saving sends a new link and returns to the default state. |
| Address not accepted | The new address is not valid or already has an account. |

**WEB-12 Log in** (designer, 7)

| State | Note |
|---|---|
| Default | Success opens the Dashboard. If the email is not confirmed yet, WEB-11A opens instead. |
| Field errors | A field was left empty. |
| Wrong details | The message does not say which one is wrong, so nobody can test which emails have accounts. |
| Too many tries | After several wrong passwords. Resetting the password still works. |
| Logged out | The session ended after a long time. Logging in returns to the page the designer was on. |
| Checking | After pressing “Log in”. |
| Not available | The server did not answer. |

**WEB-13 Reset password** (designer, 7)

| State | Note |
|---|---|
| Ask for the link | From Log in. The email is filled in if it was typed there. |
| Email missing | The field is empty or is not an email address. |
| Link sent | Shown for every address, with or without an account, so nobody can test which emails have accounts. |
| New password | Opened from the email. |
| Field errors | The password is too short, or the two do not match. |
| Link too old | After 1 hour, or if the link was used already. |
| Password changed | All other devices are logged out. |

**WEB-14 Business setup** (designer, 5)

| State | Note |
|---|---|
| Default | Once, after the first login. It cannot be skipped, because clients must see who is asking. Next: the empty Dashboard. |
| Filled in | All three fields are filled in. |
| Field errors | The name is missing and the rate is 0. |
| Saving | After pressing the button. |
| Not saved | The server did not answer. The text stays. |

### [04C Launch - Projects](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pc9)

**WEB-01 Dashboard** (designer, 12)

| State | Note |
|---|---|
| First visit | After business setup. “New project” opens WEB-01B. On a phone the button is in the fixed bar only. |
| Default | Projects with a new answer or question come first, then the ones that wait for a client. The mark goes away after the request is opened. |
| Nothing new | No unread answers. |
| Loading | Only when loading takes longer than 200 ms. Screen readers hear “Loading your projects” once. |
| Could not load | The server did not answer. |
| Closed projects | Second tab. Closed projects are read-only and do not count toward the plan limit. |
| No closed projects | Second tab, before any project is closed. |
| All projects closed | The Open tab when every project is closed. |
| Plan limit | “New project” when the free plan already has one active project. “See plans” opens WEB-16. |
| Renewal failed | Until the payment works or the plan ends. Projects keep working in the meantime. |
| Choose the active project | Once, after a paid plan ends with more than one active project. Nothing is deleted, and links already sent still work. |
| Read-only projects | After that choice. Read-only projects open, but nothing in them can be changed. |

**WEB-01B Create project** (designer, 8)

| State | Note |
|---|---|
| Empty | From “New project”. The hourly rate is filled in from the business setup. Saving opens the project. |
| Filled in | The sample project before saving. |
| Field errors | After pressing “Save project”. At least one included item is needed. All text stays. |
| Saving | A second press does nothing. |
| Not saved | The server did not answer. |
| Leave without saving | On Cancel, Back or closing the page, if something was typed. Focus starts on “Keep editing”. |
| Edit project | From the project page, until the first request is sent or marked as included. |
| Editing is locked | After the first sent or included request. From then on, changes go through a request. |

**WEB-02 Project** (designer, 12)

| State | Note |
|---|---|
| Saved | Straight after saving a new project. The message goes away when the designer leaves the page. |
| Default | Drafts are first in the list, then newest first. “Close project” opens WEB-15. |
| New question | The client asked something. The row keeps the mark until it is opened. |
| Email not delivered | The client’s address did not work. |
| After approval | The client approved. Totals now include the extra work. |
| Marked as included | After “Mark as included” in WEB-03. |
| Withdrawn | After withdrawing in WEB-02B. |
| Closed | Read-only. The record can be downloaded at any time. |
| Read-only | The paid plan ended and another project stayed active. The client can still answer the link that was sent. |
| Loading | Only when loading takes longer than 200 ms. |
| Could not load | The server did not answer. |
| Not found | Wrong address, or a project in another account. The message is the same for both, so it gives nothing away. |

### [04D Launch - New request](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/PcA)

**WEB-03 Review request** (designer, 15)

| State | Note |
|---|---|
| Empty | From “New request”. Today is filled in. Neither scope option is chosen. |
| Out of scope | The main case. The client’s card changes as the designer types. A draft is saved after each pause in typing. |
| In scope | Pricing is hidden. The button marks the request as included, and the project confirms it. |
| No charge | The designer sets the cost to $0. It still goes to the client, because the deadline moves. |
| No extra days | The deadline row stays and says “No change”. |
| Field errors | After pressing the button with nothing filled in. Focus moves to the first error. |
| Wrong numbers | Out of scope is chosen, but the numbers cannot be used. The card waits for valid numbers. |
| Title too long | More than 80 characters. Nothing is cut off. |
| Saving | After pressing the button. A second press does nothing. |
| Not saved | The server did not answer when the button was pressed. |
| Draft not saved | No connection while typing. The page keeps trying, and the message goes away when it works. |
| Draft opened | From the draft in the project’s list. Everything is as it was left. |
| Start from a copy | From “Start from a copy” on a declined or withdrawn request. The old request does not change. |
| Preview page | The client’s page before sending. The buttons are shown, but do nothing here. |
| Delete draft | From “Delete draft”. Focus starts on “Keep draft”. |

**WEB-03A Send request** (designer, 7)

| State | Note |
|---|---|
| Default | After “Continue to send”. The email and a polite message are filled in. Nothing goes to the client until “Send email” or “Copy link instead”. |
| Field errors | The address is not valid and the message is too long. |
| Sending | A second press does nothing. |
| Not sent | The email service did not answer. The request is still a draft. |
| Sent | The request is now “Pending client”. Focus moves to the heading. |
| Link copied | After “Copy link instead”. The request is now “Pending client”, and no email is sent. |
| Copy failed | The browser blocked copying. The link is shown and selected. |

### [04E Launch - Request details](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/PcB)

**WEB-02A Request details** (designer, 19)

| State | Note |
|---|---|
| Pending | Opens from a request row. On a phone it is a full page. |
| Link shared by hand | The designer copied the link and sent no email, so there is no delivery status. |
| New question | The client asked something. Opening the panel removes the “New question” mark. |
| Reply missing | “Send reply” with an empty field. A reply can have up to 500 characters. |
| Reply not sent | The server did not answer. The text stays. |
| Reply sent | The client gets an email. Both see the same thread. The request still waits. |
| Email not delivered | The client’s address did not work. The designer also gets EML-02. |
| No answer in 3 days | The designer also gets one email about it. The client is not reminded automatically. |
| Sent again | After “Send again”. The link is the same as before. |
| Not sent again | The email service did not answer. |
| Link copied | The message stays for 4 seconds. |
| Copy failed | The browser blocked copying. The link is shown and selected. |
| Approved | Final. The figures are the ones the client saw. |
| Approved after a question | The thread stays with the request. |
| Declined | “Start from a copy” opens WEB-03 with the same text. |
| Included | No client link, because the client was not asked. |
| Withdrawn | The client gets an email only if the request was emailed. |
| Answered first | The client answered while the designer was confirming. Nothing is withdrawn. |
| Not withdrawn | The server did not answer. |

**WEB-02B Withdraw dialog** (designer, 2)

| State | Note |
|---|---|
| Open | From “Withdraw”. Focus starts on “Keep request”. Escape means the same. |
| Link shared by hand | The same dialog when no email was sent, so nobody is told automatically. |

### [04F Launch - Close, plans, account](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/PcC)

**WEB-15 Close project** (designer, 8)

| State | Note |
|---|---|
| Check the figures | From “Close project” on the project page. |
| Request still waiting | A project cannot be closed while a request waits. “See request” opens its details. |
| No requests | The client never asked for anything extra. |
| Confirm | Focus starts on “Keep open”. |
| Not closed | The server did not answer. |
| Closed | The project moves to the Closed tab. |
| Making the PDF | After “Download record”. The download starts by itself. |
| PDF failed | The PDF can also be downloaded later from the closed project. |

**DOC-01 Project record (PDF)** (designer and client, 1)

| State | Note |
|---|---|
| Default | The file from “Download record”. One A4 page here; more requests add pages. It never shows the hourly rate or hours. |

**WEB-16 Plans and billing** (designer, 14)

| State | Note |
|---|---|
| Free plan | From Account. The price and the paid limit are not decided yet, so they show in brackets. |
| At the limit | From the plan-limit dialog on the Dashboard. |
| Opening payment | The payment provider’s own page opens next. Its look is not ours to design. |
| Payment page not opened | The provider did not answer. |
| Payment not finished | The designer came back without paying. |
| Payment failed | The card was refused. |
| Confirming payment | The designer is back, but the provider has not confirmed yet. The page updates by itself. |
| Paid plan started | Straight after the payment is confirmed. |
| Paid plan | From Account. |
| Cancel | From “Cancel plan”. Focus starts on “Keep plan”. |
| Not cancelled | The provider did not answer. |
| Cancelled, still running | Until the end of the paid period. |
| Renewal failed | The designer also gets EML-06. The plan runs while the provider tries again. |
| Back on the free plan | The paid plan ended. Links already sent to clients still work. |

**WEB-17 Account** (designer, 11)

| State | Note |
|---|---|
| Default | From “Account” in the top bar. On a phone, that link is on the Dashboard. |
| Saved | After “Save changes”. The new name shows on new emails and on open links. |
| Field errors | The name is missing and the rate is 0. |
| Not saved | The server did not answer. |
| Change email | The old email stays in use until the new one is confirmed. |
| New email not confirmed | Until the link in the new inbox is opened. |
| Change password | Other devices are logged out after saving. |
| Current password wrong | Nothing is changed. |
| Preparing the data | Large accounts can take a few minutes. The designer can leave the page. |
| Data ready | The link also comes by email, and works for 7 days. |
| Data failed | Nothing is lost. |

**WEB-17A Close account** (designer, 5)

| State | Note |
|---|---|
| Default | From Account. The download is offered before anything else. |
| Requests still waiting | Closing is allowed, but those clients can no longer answer. |
| Email does not match | Nothing is closed. |
| Not closed | The server did not answer. |
| Account closed | The person is logged out. A last email confirms it. |

**WEB-04 Error pages** (everyone, 4)

| State | Note |
|---|---|
| Page not found | A wrong address, when logged in. |
| Page not found, logged out | The same, for a visitor without an account. |
| Something went wrong | Any page that breaks. The code helps support find the problem. |
| Offline | No connection when opening a page. |

### [04G Launch - Client page](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/PcD)

**CLI-01 Approve or decline** (client, 30)

| State | Note |
|---|---|
| Default | From the link in the email. No account and no ScopeGuard page around it. The budget comes before the name, so nobody approves without seeing it. |
| No extra days | The deadline row stays and says “No change”. |
| No charge | Extra work for $0. The client still answers, because the deadline moves. |
| Name missing | “Approve” with no name. Declining does not need a name. |
| Name too long | More than 80 characters. |
| Sending the answer | A second press does nothing. |
| Answer not saved | The server did not answer. The name stays. |
| Budget changed | Another request was approved after this page was opened. The client sees new figures and must answer again. |
| Ask a question | From “Ask Alder Studio a question”. |
| Question missing | “Send question” with an empty field. |
| Question too long | More than 500 characters. Nothing is cut off. |
| Sending the question | A second press does nothing. |
| Question not sent | The text stays. |
| Question sent | The client can still approve or decline without waiting. |
| Reply received | From the link in EML-04, or by opening the page again. |
| Decline | From “Decline”. A comment is optional. |
| Comment too long | More than 500 characters. |
| Sending the decline | A second press does nothing. |
| Decline not saved | The comment stays. |
| Approved | The answer is final. The buttons are gone, and a copy goes to the client by email. |
| Approved, no charge | The same, for work that costs nothing. |
| Declined | The answer is final. The comment is shown back. |
| Already approved | The link is opened again, or by another person at the client’s business. |
| Already declined | The same, after a decline. |
| Withdrawn | The designer withdrew the request. Costs are not shown, because they no longer apply. |
| Link does not work | A wrong link, or a closed account. It never says which project it was. |
| Designer is viewing | The designer opens their own client link while logged in, so they cannot approve for the client by mistake. |
| Loading | Only when loading takes longer than 200 ms. |
| Could not load | The server did not answer. |
| Too many tries | Protects links from being guessed. |

### [04H Launch - Emails](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/PcE)

**EML-01 Account emails** (designer, 7)

| State | Note |
|---|---|
| Confirm your email | After signing up. The link works for 24 hours. |
| Reset your password | After “Forgot password”. Sent only if the account exists. |
| Confirm a new address | Sent to the new address after changing the email in Account. |
| Email was changed | Sent to the old address, so nobody can change it in secret. |
| Password was changed | Sent after every password change. |
| Your data is ready | After “Download my data”. |
| Account closed | The last email. No reply is needed. |

**EML-02 Email not delivered** (designer, 1)

| State | Note |
|---|---|
| Default | When the client’s address does not accept the email. |

**EML-03 Request to approve** (client, 3)

| State | Note |
|---|---|
| Request | Sent from WEB-03A. It carries the designer’s message, the cost and the new date, so nothing is a surprise. |
| No charge | The same, for work that costs nothing. |
| Sent again | Only when the designer presses “Send again”. The link is the same. |

**EML-04 Emails to the client** (client, 4)

| State | Note |
|---|---|
| You approved | The client’s own copy of what was agreed. |
| You declined | Confirms that nothing changes. |
| Reply to your question | The full reply is in the email. The button leads back to the request. |
| Request withdrawn | Only if the request was sent by email. |

**EML-05 News about a request** (designer, 4)

| State | Note |
|---|---|
| Approved | Sent within a minute of the answer. |
| Declined | Shows the comment, if there is one. |
| New question | The reply is written in ScopeGuard, so both people see it on the request. |
| No answer in 3 days | Sent once. It can be turned off in Account. |

**EML-06 Payment emails** (designer, 4)

| State | Note |
|---|---|
| Receipt | After each payment. The price is not decided yet. |
| Payment failed | When a renewal is refused. |
| Plan cancelled | After “Cancel plan”. |
| Back on the free plan | On the day the paid plan ends. |

# User flow, version 3: ScopeGuard at launch

29 December 2026. The diagram is `ideate-user-flow-v3.svg`. It replaces version 2, which described the demo. Versions 1 and 2 are kept.

**What changed:** ScopeGuard is no longer a demo. It will go on the market once it is built.

**Status:** everything marked NEW or CHANGES is *Proposed*. The live PRD (`ScopeGuard PRD v3.pdf`) now covers it. No real users have been interviewed.

## 1. The six parts

| Part | Who | From | To |
| --- | --- | --- | --- |
| 1. Discover and sign up | Designer | Finds ScopeGuard | Free plan starts |
| 2. Set up a project | Designer | Empty dashboard | Agreement saved, work starts |
| 3. Review and send | Designer | Client asks for more | Client has the link, or the request is included |
| 4. Client answers | Client, no account | Opens the link | Approved, declined, or a question sent |
| 5. Follow up and finish the project | Designer | Gets told by email | Project closed, record downloaded, client invoiced |
| 6. Plan and account | Designer | Reaches the plan's limit, or opens Account | Paid plan, or account closed |

**The three finishes that matter:** the project is closed and invoiced; the client has given an answer and has a copy; the designer leaves with their data.

## 2. What the demo had that must go

| Demo part | At launch |
| --- | --- |
| Sample projects on first visit | An empty dashboard that leads to the first project |
| Demo banner, "Reset demo" and "Back to designer view" | Removed |
| Data in one browser | Saved to the designer's account and available on any device |
| Client links that open only in the same browser | Private links that open anywhere |
| The designer has to come back and look | An email for each answer or question |
| No login | Sign up, log in, reset the password |

One change is about safety. Today a link is made from the request's title plus four random characters, and sample links have none. Real links need long, random addresses that cannot be guessed, because anyone with the link can see the price and answer.

## 3. New screens and emails

| Code | Screen or email | Why it is needed |
| --- | --- | --- |
| WEB-10 | Website with prices | People need to find it and understand it |
| WEB-11, 11A | Sign up; email not confirmed | Create an account |
| WEB-12, WEB-13 | Log in; reset the password | Come back safely |
| WEB-14 | Set up the business | Clients must see who is asking |
| WEB-01B | Create a project, with its agreement | Was optional; now nothing works without it |
| WEB-15 | Close the project, and its record | The real end of a project |
| WEB-16 | Plans and billing | Earn money |
| WEB-17, 17A | Account; close the account | Change details, download data, leave |
| EML-01 | Confirm your email | Sign up |
| EML-02 | Your email to the client was not delivered | The designer would wait for nothing |
| EML-03 | A request to approve, sent to the client | Replaces copying by hand, which stays as a choice |
| EML-04 | A copy of the answer, sent to the client | Both sides keep the record |
| EML-05 | An answer, a question, or no answer yet | Brings the designer back |
| EML-06 | A renewal failed | Avoid losing the plan by surprise |

The client also gets an email if a request is withdrawn. Password reset, receipts and account closing need emails too, but these are standard.

**Screens that change:** Dashboard, Project, Review request (saved drafts, start from a copy), Sent (now sends the email), Request details (questions, reminders) and Client approval (questions, business name).

## 4. Choices I made in the diagram

| # | Choice | Why | Other option |
| --- | --- | --- | --- |
| 1 | **Free plan with one active project, then a paid plan** | The closest competitor, ScopePilot, offers the same limit for free (`research-competitors.md`) | A free trial with an end date |
| 2 | **Clients never need an account** | An account would slow down the one answer that matters | A client portal |
| 3 | **A typed name, date and time record the approval** | Keeps the client's side to one screen | A code sent to the client's email. Stronger proof, one more step |
| 4 | **The client can ask a question in the page** | In version 2 an unsure client had to leave the app | Reply by chat, as now |
| 5 | **A reminder prompt after three days**, sent to the designer | The designer decides whether to chase | Remind the client automatically |
| 6 | **ScopeGuard does not take the client's payment** | The PRD excludes payments and invoices, and they add a lot of work | Add invoicing after launch |
| 7 | **One person per account** | The PRD excludes team roles | Teams after launch, for agencies |

If a paid plan ends, I suggest that extra projects become read-only and nothing is deleted. Links already sent to clients should keep working.

## 5. Must be settled before launch

1. **The name.** The PRD says other products already use "ScopeGuard", and the research found ScopeGuard Pro. That was fine for a demo. Before launch, check trademarks and be ready to choose another name.
2. **Legal text.** You will hold clients' names, emails and prices. You need terms, a privacy policy, and rules for how long data is kept. Ask a lawyer whether a typed name is enough proof of approval in the countries you sell in.
3. **Real users.** Every need so far is an assumption. Talk to a few designers and clients before building the new parts.
4. **Price.** Not decided. ScopePilot charged €4.99 a month when I looked on 29 December 2026.
5. **Currency.** The PRD uses USD only. The flow lets each business choose one.

## 6. The launch app

The app for this flow is in `scopeguard-launch`. It has its own rules in `scopeguard-launch/CLAUDE.md`. The demo in `scopeguard-app` has not been changed, and keeps its own rules.

## 7. Not in the diagram

- Page not found, and being logged out after a long time.
- Editing a project's agreement after it is saved. *Suggested: allow it until the first request is sent. After that, changes go through a request.*
- Help and support, and tools for you to manage customers.
- Unsubscribing from emails that are not essential.

## 8. In Paper

Version 3 is on the [02 User flow page](https://app.paper.design/file/01MB0BDGS3Z1GREV456N6NKTDK/Pc7), to the right of version 2. The frame is called "User flow v3 / 2812 / Default". It uses fixed colors, not the file's tokens.

The screens for this flow are on pages 04B to 04H, now in the archive in Paper ("Archive v3 - 04B" and so on): 205 states at desktop and phone size. `ideate-screen-spec-v3.md` lists them all, and `ideate-screens-v3.html` shows them without Paper.

# I1. Concepts: ScopeGuard

Written 29 December 2026.

**Chosen on 29 December 2026: Concept A, "One shared view", with the client's words first and a short message copied with the link.** The designer fills in the request while seeing exactly what the client will see.

**Problem** (agreed in `define-problem.md`): designers need a way to settle an extra request with their client before the work starts, because few feel very confident pricing their work and many are sometimes afraid to ask for more money.

**Evidence:** no real users have been interviewed. Every benefit below is an **Assumption** unless labelled otherwise. Effort and risk are my judgement (*Inferred*).

## 1. Fourteen ideas

"Fits" means it works inside `ScopeGuard PRD v2.pdf`. "Small addition" means the PRD does not mention it, but it needs no new screen or status.

| # | Idea | Helps with | Size | PRD |
| --- | --- | --- | --- | --- |
| 1 | **Point to the agreement.** Tap the deliverable or exclusion that the request relates to, and it starts the reason for you | Is it extra? | Small | Small addition |
| 2 | **Client's words first.** Paste the message before anything else, then give it a title | Speed | Small | Fits |
| 3 | **Quick hours.** Buttons for common amounts, such as 1, 2, 4 and 8 hours, beside the hours field | Price doubt | Small | Small addition |
| 4 | **Show the sum.** "20 hours × $40 = $800" appears beside the cost, for the designer only | Price doubt | Small | Fits |
| 5 | **Neutral wording.** A few ready-made reasons to choose and edit | Fear of asking | Small | Small addition |
| 6 | **The preview is the client's card.** The live preview looks the same as the client's page | Fear of asking | Medium | Fits |
| 7 | **Before and after card.** Old and new budget and deadline as one clear comparison | Client's surprise | Small | Fits |
| 8 | **"No charge this time" shortcut.** One tap sets the cost to $0 and adjusts the wording | Fear of asking | Small | Small addition |
| 9 | **One question at a time.** The form becomes a short series of steps | Price doubt | Medium | Changes the side-by-side layout |
| 10 | **Message to go with the link.** Copies a short, polite note as well as the link | Fear of asking | Small | Small addition |
| 11 | **Ask a question.** The client gets a third answer beside approve and decline | Client unsure | Medium | Outside the PRD: new status |
| 12 | **Choose an option.** The client picks the full version, a smaller one, or later | Fear of asking | Large | Outside the PRD |
| 13 | **Bundle small requests.** Several small extras go to the client as one | Small extras done free | Large | Outside the PRD |
| 14 | **Goodwill allowance.** Both sides agree on a few free hours at the start, and the app counts them down | Small extras done free | Large | Outside the PRD |

Ideas 11 to 14 are not recommended for this version. Ideas 13 and 14 are worth remembering, because doing small extras free may be the hardest habit to compete with (*Inferred*, `research-market.md`).

## 2. The best three

### Concept A: One shared view (ideas 1, 4, 6, 7)

**How it works.** The agreed scope and the request sit side by side. The designer taps the line of the agreement that the request relates to, which starts the reason. The live preview is the client's own card, and it changes as they type. When it reads fairly, they send it.

**Main flow**

1. Add the title, the client's words and the date.
2. Tap a deliverable or exclusion, or "Not listed in the agreement".
3. Choose In scope or Out of scope, and edit the reason.
4. If it is out of scope, add hours and extra days. The cost is filled in and can be changed.
5. Check the client's card, then send.
6. The client opens the same card, now with approve and decline.

**Example with the PRD's sample data:** "Online ordering page", 20 hours × $40 = $800. The client's card shows budget $3,480 → $4,280 and deadline 2 February → 9 February. The hours and rate stay hidden from the client.

| | |
| --- | --- |
| **Benefit** | The designer knows what the client will read before sending, which may ease the fear of asking. One card serves both sides |
| **Risk** | The screen could feel crowded, above all on a phone. A vague agreement gives the designer little to tap |
| **Effort** | Medium. The card is built once and used on two screens |
| **Accessibility** | Scope lines work as a labelled choice list by keyboard. The preview updates without moving focus, and changes are not announced on every keystroke. On a phone the preview comes after the form |

### Concept B: One question at a time (ideas 3, 5, 9)

**How it works.** The form becomes five short steps, each with one question.

**Main flow**

1. What did they ask for?
2. Is it in the agreement? The scope is shown here.
3. How long will it take? Quick hours help.
4. What will you charge, and does the deadline move?
5. Read it as the client will, then send.

| | |
| --- | --- |
| **Benefit** | Easy for a first-time or unsure designer. Works well on a phone |
| **Risk** | Slower for repeat use. The scope is not visible at every step, so it weakens the PRD's key screen |
| **Effort** | Medium to high: more states, plus back and next |
| **Accessibility** | Little to take in at once. Needs clear step numbers, and focus must move to each new question |

### Concept C: Paste and reply (ideas 2, 8, 10)

**How it works.** The screen is built around the client's message. Paste it, make a quick decision, and leave with a polite reply and a link.

**Main flow**

1. Paste the client's message, then add a title and check the date.
2. Choose Included, No charge this time, or Priced extra.
3. Add the reason, hours, cost and days if needed. "No charge" sets the cost to $0.
4. Copy the reply and link, and paste them into the chat.

| | |
| --- | --- |
| **Benefit** | Closest to how requests may arrive, and it could be the quickest |
| **Risk** | Gives less attention to the agreement, so judging scope may be weaker. "No charge" could be confused with Included |
| **Effort** | Low to medium |
| **Accessibility** | Few controls. "Copied" must be shown as text and announced to screen readers |

## 3. Comparison

| | A. One shared view | B. One question at a time | C. Paste and reply |
| --- | --- | --- | --- |
| Eases fear of asking | High | Medium | Medium |
| Eases price doubt | Medium | High | Low |
| Quick for repeat use | Medium | Low | High |
| Clear for the client | High | Medium | Medium |
| Fits the PRD | High | Low | Medium |
| Effort (Low is better) | Medium | Medium to high | Low to medium |

## 4. Inclusive option: a client with low vision, on a phone with large text

This is a version of the Client approval page. Build it into the page for everyone, not as a separate mode.

- **Changes are written as sentences:** "The budget goes from $3,480 to $4,280." Nothing depends on reading across two columns.
- **At large text sizes, old and new values stack,** with the words "Now" and "If you approve" beside them.
- **Nothing is cut off or scrolls sideways** when text is doubled in size.
- **The approve and decline buttons stop being fixed at the bottom** when text is large, so they do not cover the content. The PRD asks for the main action to be reachable at the bottom, so this needs a rule in the design guide.
- **Approve and decline differ by words and shape,** not only by color.
- **The order is:** who is asking, what for, why it is extra, cost, date, then the buttons. Screen readers follow the same order.

## 5. Recommendation

**Choose Concept A, and add two small parts from Concept C:**

- **The client's words come first,** above the title (idea 2).
- **A short message is copied with the link** (idea 10).

Also use the inclusive version of the approval page.

**Why A**

1. It addresses the agreed problem most directly. Seeing the client's card may make sending feel safer.
2. It is closest to the PRD, which already asks for scope beside the request and a live preview.
3. It puts the effort into the two screens where ScopeGuard may differ from its rivals (*Inferred*, `research-competitors.md`).
4. One shared card saves design and build time.

**Why not B or C alone:** B hides the comparison that the key screen is built on. C is quick, but does the least to help with scope and price.

**What A does not solve:** it helps the designer calculate a price, but not decide whether the price is right. It also does not beat doing a tiny task for free.

### Small additions, now in the PRD as P1

1. Tapping a line of the agreement starts the reason.
2. Copying the link also copies a short message.

If time runs short, drop both. The concept still works with a typed reason and a plain link.

## 6. What we must test

| Question | How | Sign that it works |
| --- | --- | --- |
| Is it quick enough? | Give a designer one sample message, and time them | Under 2 minutes (PRD target) |
| Does seeing the client's card make sending feel easier? | Ask them to think aloud, then ask what they felt before sending | They mention the card without being prompted |
| Can they connect a request to the agreement? | Use one clear request and one vague one | They choose a line, or "Not listed", without help |
| Does the client understand the change? | Show the card on a phone, hide it, then ask what changes | They repeat the new cost and date correctly |
| Does it hold up with large text? | Set phone text to a very large size | Nothing is cut off or covered |

Three people can reveal problems, but cannot prove that the concept works. A rough sketch shown to one designer on 30 December would help more than a finished test on 3 January, because the design could still change.

## 7. Needs Input

None. The sample deliverables and exclusions are approved and in the PRD.

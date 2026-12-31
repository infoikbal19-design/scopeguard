# R1. Market and audience: ScopeGuard

Researched 29 December 2026. All web pages were opened on that date unless marked "search summary only".

**How to read the labels**

- **Confirmed**: I read it on the source page. It means the source says so, not that the source is neutral.
- **Strongly Supported**: more than one source points the same way.
- **Inferred**: my reading of the evidence.
- **Assumption**: believed, not evidenced.
- **Unknown**: I looked and could not establish it.

## Short answer

- Unbilled extra work is a real, reported problem for **agencies**. The best figures come from Ignition, which sells software to fix it.
- For **freelance designers**, I found no survey that measures unpaid extra requests. The nearest evidence covers unpaid hours and low pricing confidence.
- No market-size figure covers scope or change-request tools. The published figures describe neighbouring markets and should not be used as ScopeGuard's market.
- The hardest rival may be doing the work for free, because that takes no extra steps.

## 1. Trends, size, forecasts and key players

### Trends

| Trend | Evidence | Label |
| --- | --- | --- |
| Independent skilled work is large in the US | 28% of US skilled knowledge workers freelance, more than 20 million people, earning $1.5 trillion in 2024. Survey of 3,000 people; earnings are extrapolated [1] | Confirmed (Upwork sells freelance services) |
| Agencies lose money to unbilled work | 57% of US agencies lose $1,000 to $5,000 a month; a further 30% say more than $5,000. Survey of 273 agency leaders [2] | Confirmed (Ignition sells billing software) |
| Charging for extras is inconsistent | 78% of US agencies rarely or only sometimes charge for out-of-scope work [2]. In a separate Australian survey of over 150 agencies, 7% capture all out-of-scope revenue [3] | Strongly Supported, but both surveys are Ignition's |
| Client budgets are tight | 50.2% of 1,060 creative freelancers surveyed say reduced client budgets are raising their stress [4] | Confirmed |
| Hourly pricing is only one model among several | 28% of US agencies bill hourly, 28% use packages or subscriptions, 25% price by project and 10% use retainers [2] | Confirmed |

### Size and forecasts

**Size of the scope and change-request market: Unknown.** I found no report on it. These are neighbouring markets only:

| Neighbouring market | Estimate | Source | Label |
| --- | --- | --- | --- |
| Freelance platforms (marketplaces such as Upwork) | $8.91 billion in 2026 to $18.97 billion by 2031, 16.32% a year | Mordor Intelligence [5] | Confirmed |
| Freelance platforms | $24.16 billion by 2033, 18.6% a year from 2026 | Grand View Research [6] | Confirmed |
| Freelance management software (mostly for companies managing freelancers) | 2026 estimates in search results run from about $7 billion to $17 billion | Several report sellers; search summary only | Unknown: the figures disagree and I did not verify them |

### Key players

| Type | Players |
| --- | --- |
| All-in-one client tools | HoneyBook, Bonsai |
| Proposal and billing tools | Ignition |
| Small scope-change tools | ScopePilot, StayInScope (waitlist), StopScopeCreep, Wesorder, ScopeGuard Pro |

`research-competitors.md` covers these in detail.

## 2. Target audience

### Primary: freelance designers

- **Experienced.** In a 2026 Fast Company and AIGA survey, 42% had 5 to 15 years in the industry and 35% had more than 20. It had 1,273 freelance designer responses. [7] *Confirmed*
- **Likely to stay freelance.** 64% are not looking for a salaried job. [7] *Confirmed*
- **Unsure about pricing.** Only 12% are "very confident" pricing their work, and 49% are sometimes afraid to ask for a higher rate. [7] *Confirmed*
- **Use AI but distrust it.** 62% use it often or sometimes, and nearly two-thirds worry about its effect on their business. [7] *Confirmed*

The sample came from AIGA members and Fast Company readers, so it may lean towards established US designers. *Inferred*

### Primary: small agencies

- Ignition's respondents were managers and executives at branding, creative, digital, marketing, PR, social and web agencies. [2] *Confirmed*
- How the results differ for very small agencies: *Unknown*. The release gives no breakdown by size.

### Secondary: clients

- I found no research on how clients ask for, understand or approve extra work. *Unknown*
- One HoneyBook user reports that a client paid a changed amount without approving the change, then disputed it. [8] This is a single account told by the supplier. *Confirmed as a report only*

### What they prefer

- **Low effort.** Commenters on one founder's post argue that a change-order tool must take less effort than doing the work for free. [9] These are opinions from a founder forum, not user research. *Inferred*
- **Protecting the relationship.** An anonymous freelance creative describes allowing some scope creep early in a client relationship, and says it can then get out of hand (2021). [10] *Confirmed as one account*

## 3. Pain points and where a solution could help

| Pain point | Evidence | Label | Where ScopeGuard could help |
| --- | --- | --- | --- |
| Extra work goes unbilled | Ignition's US and Australian surveys [2][3] | Strongly Supported for agencies; **Assumption** for freelance designers | A price and a decision before work starts |
| Unpaid hours | 80% of 1,060 creative freelancers regularly work unpaid hours; 24.7% report more than 10 a week [4] | Confirmed, but **not proof of unpaid client extras**: the article does not say what the hours were spent on | Only the share caused by client requests |
| Raising money feels awkward | 49% sometimes fear asking for a higher rate [7]; one interview [10]; several founders describe it [9][11][12] | Strongly Supported for pricing talks in general; Inferred for extra requests | A neutral page that states the request, cost and dates |
| Uncertainty about price | 12% very confident [7] | Confirmed | Hours × rate as a starting figure |
| No clear record of what was agreed | HoneyBook user's dispute [8]; founders' accounts [11] | Inferred | One recorded answer per request |

**The counter-argument:** absorbing small extras can be a deliberate choice to keep a client. If interviews show that, the product may matter only above a certain size of request. *Inferred*

## 4. Emerging technologies

| Technology | Evidence today | Likely impact (all Inferred) |
| --- | --- | --- |
| AI that compares a request with the scope | ScopePilot sells it now, with 10 free analyses a month [13] | High. Classifying a request may become a standard feature. ScopeGuard leaves this out, so the designer's judgement and the client's decision must carry its value |
| Drafting a change order from a forwarded message | Discussed as a plan in the Wesorder thread [9] | High, because it reduces typing, the main effort in logging a request |
| AI inside client tools | HoneyBook includes AI email drafts and advertises use in ChatGPT [14] | Medium. Large tools could add scope checks to data they already hold |
| AI price suggestions | Ignition sells price insights as an add-on [15] | Medium. Could reduce doubt about pricing |
| Agents that watch email and Slack for extra requests | Marketed by Enterprise DNA; search summary only | Uncertain. It needs access to private client messages |

## What this means for the PRD

1. The problem is reasonable to design for, but describe it as "reported by agencies" and "assumed for freelance designers".
2. The under-2-minutes goal addresses the strongest objection found: doing it free is quicker. It is still untested.
3. Do not quote a market size for ScopeGuard.

## Needs Input: questions for you

1. Is the audience worldwide? The evidence is mostly from the US, UK and Australia. I found nothing specific to other regions.
2. Are freelancers or small agencies the first focus? The evidence is stronger for agencies.
3. Can you interview a few designers and clients? The biggest gaps are how often extras go unpaid for freelance designers, and what clients need before they approve.

## Limits

- Ignition's full report was not read, only its release and a partner article. The Australian article is labelled partner content.
- The charts in the Fast Company report were not readable as text, so it may hold relevant data I missed.
- Some market-report sites blocked or failed to load.

## Sources

1. Upwork, [Future Workforce Index release](https://investors.upwork.com/news-releases/news-release-details/upwork-study-finds-1-4-us-skilled-knowledge-workers-now-work), 23 April 2025
2. Ignition, [US agency study release](https://www.ignitionapp.com/news/2025-agency-pricing-cashflow-report), 22 May 2025
3. B&T (partner content), [Australian agency results](https://www.bandt.com.au/93-of-agencies-are-raising-prices-but-why-are-so-many-still-leaking-profit/), 8 October 2025
4. Prolific North, [The Accountancy Partnership survey](https://www.prolificnorth.co.uk/news/more-than-half-of-creative-freelancers-report-rising-stress-as-budgets-tighten-and-unpaid-work-grows/), 11 June 2026
5. Mordor Intelligence, [Freelance platforms market](https://www.mordorintelligence.com/industry-reports/freelance-platforms-market), 2026 forecast, page date not seen
6. Grand View Research, [Freelance platforms release](https://www.grandviewresearch.com/press-release/global-freelance-platforms-market), 2026 forecast, page date not seen
7. Fast Company and AIGA, [Freelance design in 2026](https://www.fastcompany.com/91571502/freelance-design-pricing-transparency-project-report), survey run 25 February to 12 April 2026
8. HoneyBook Community, [Client paying on an updated file without approving](https://community.honeybook.com/honeybook-product-talk-7/client-is-paying-on-an-updated-smart-file-without-approving-the-changes-5714), shown as "1 year ago"
9. Indie Hackers, [Wesorder (then ScopeDash) founder post and comments](https://www.indiehackers.com/post/im-building-a-tool-for-the-1-problem-freelancers-face-getting-paid-for-scope-changes-pojtuPdhsMEb6w9wd2n7), from 17 July 2026
10. Digiday, [Confessions of a freelance creative](https://digiday.com/marketing/it-can-easily-spin-out-of-control-confessions-of-a-freelance-creative-on-the-rise-of-scope-creep/), 10 June 2021
11. Product Hunt, [StopScopeCreep](https://www.producthunt.com/products/stopscopecreep), shown as "10mo ago"
12. [StayInScope](https://stayinscope.com/), founder's note, undated
13. [ScopePilot](https://scopepilot.io/), undated
14. HoneyBook, [home](https://www.honeybook.com/) and [pricing](https://www.honeybook.com/pricing), undated
15. Ignition, [pricing](https://www.ignitionapp.com/pricing), undated

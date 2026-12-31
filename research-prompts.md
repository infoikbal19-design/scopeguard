# ScopeGuard: Research stage prompts

Copy one whole block at a time. The inputs come from `ScopeGuard PRD.pdf`; the tasks and rules are unchanged from the prompt guide.

| Order | Prompt | Needs | Saves |
| --- | --- | --- | --- |
| 1 | R1. Market and audience | Web search | `research-market.md` |
| 2 | R2. Competitor analysis | Web search | `research-competitors.md` |
| 3 | R3. User research questions | Nothing | `research-questions.md` |
| 4 | Talk to real users | You; AI cannot replace this | Your notes, in `research-notes/` |
| 5 | R4. Research synthesis | Those notes | `research-synthesis.md` |

Move on to Define when key claims have sources and you know what is still unknown.

## R1. Market and audience

```text
Product or idea: ScopeGuard, a web app that helps freelance designers and small agencies price extra client requests and get them approved before doing the work. The designer logs a request, compares it with the agreed scope and marks it in or out of scope. Out-of-scope work gets a cost and extra days, and the client approves or declines it from a link. The problem it addresses, extra work done unpaid or awkward conversations about it, is our assumption and has not been tested with users.
Market and region: scope and change-request management for freelance designers and small design agencies; worldwide, English-speaking clients, prices in USD

Task:
1. Summarize current trends, market size, growth forecasts and key players.
2. Describe the target audience: who they are, how they behave, what they prefer.
3. List their main pain points and where a new solution could help.
4. List emerging technologies that could disrupt this market and their likely impact.

Rules:
- Search the web. Give a source link and date for every fact. If you cannot browse, say so and do not fill the gaps from memory.
- Use only what I give you and what you can verify. Never invent research, quotes, numbers, roles or requirements. Label important claims Confirmed, Strongly Supported, Inferred, Assumption or Unknown.
- Write in plain language. If information is missing, write "Needs Input", carry on, and list your questions at the end.
- If you can save files, save the result as research-market.md. Do not overwrite or delete other work. Otherwise reply here.
```

## R2. Competitor analysis

```text
Product: ScopeGuard, a web app that helps freelance designers and small agencies price extra client requests and get them approved before doing the work. It puts the agreed scope beside the new request, shows the effect on budget and deadline, and records the client's answer: included, approved or declined. This version has no accounts, payments, invoices, contract upload or AI scope detection. ScopeGuard is a concept name that other products also use, so do not mistake them for this one.
Competitors: find the top three. Also cover what people do instead of using a dedicated tool.
Material: ScopeGuard PRD.pdf (attach it if you are not working in the project folder)

Task:
1. Group each competitor: Direct, Indirect, Alternative (what people do instead) or Reference.
2. Compare positioning, audience, features, onboarding, navigation, key flows, visual style, accessibility, pricing, integrations and support.
3. Summarize customer reviews: common praise and complaints.
4. Review their marketing: content, social media and advertising.
5. Give a SWOT for ScopeGuard.
6. Finish with shared patterns, opportunities, patterns to avoid and recommendations.

Rules:
- Mark findings Observed, Vendor claim, Secondary source or Unknown.
- Describe only screens you actually saw. A competitor feature is not a requirement.
- Search the web. Give a source link and date for every fact. If you cannot browse, say so and do not fill the gaps from memory.
- Use only what I give you and what you can verify. Never invent research, quotes, numbers, roles or requirements. Label important claims Confirmed, Strongly Supported, Inferred, Assumption or Unknown.
- Write in plain language. If information is missing, write "Needs Input", carry on, and list your questions at the end.
- If you can save files, save the result as research-competitors.md. Do not overwrite or delete other work. Otherwise reply here.
```

## R3. User research questions

```text
User group: two groups, with a separate question set for each. Primary: freelance designers and designers at small agencies who do client work. Secondary: clients who have hired a freelance designer or small agency.
Product or topic: how extra client requests are raised, compared with the agreed scope, priced and answered during a design project
What I want to learn: From designers: what happened the last few times a client asked for something extra, how they decided whether it was in scope, how they worked out cost and time, how they raised it with the client, what was recorded, and what it cost them in money or goodwill. From clients: how they asked for extra work, how they learned about the added cost or delay, what they needed to know before answering, and how they gave their answer. We assume extra work often goes unpaid or turns awkward; the answers must be able to prove this wrong.
Method: interview

Task:
1. Write warm-up, main and closing questions about real past behavior, preferences and challenges.
2. Add follow-up questions for the main ones.
3. Explain in one line what each main question will tell us.
4. Suggest who to recruit and how many.

Rules:
- Do not write leading or yes/no questions.
- Do not ask people to predict what they would buy or use.
- Use only what I give you and what you can verify. Never invent research, quotes, numbers, roles or requirements. Label important claims Confirmed, Strongly Supported, Inferred, Assumption or Unknown.
- Write in plain language. If information is missing, write "Needs Input", carry on, and list your questions at the end.
- If you can save files, save the result as research-questions.md. Do not overwrite or delete other work. Otherwise reply here.
```

## R4. Research synthesis

Run this only after you have real notes. Put them in a `research-notes/` folder here, or attach them. Remove personal data first and label each file by participant, for example `designer-01.md` or `client-01.md`.

```text
Product: ScopeGuard, a web app that helps freelance designers and small agencies price extra client requests and get them approved before doing the work. Designers log, classify, price and send requests; clients review them, then approve or decline.
Material: every file in the research-notes folder, or the notes attached to this message. Personal data has been removed.

Task:
1. Group the material into themes.
2. For each theme give the user need, current workaround, how often it appears and how serious it is.
3. Support each theme with its source. Use quotes only if they are in the material, marked Direct or Paraphrase.
4. List contradictions and what we still don't know.

Rules:
- Use only what I give you and what you can verify. Never invent research, quotes, numbers, roles or requirements. Label important claims Confirmed, Strongly Supported, Inferred, Assumption or Unknown.
- Write in plain language. If information is missing, write "Needs Input", carry on, and list your questions at the end.
- If you can save files, save the result as research-synthesis.md. Do not overwrite or delete other work. Otherwise reply here.
```

---
name: complaint-letter
description: "Trigger: complaint letter, formal complaint, write a complaint, reclamación, carta de reclamación, hoja de reclamaciones, claim a refund, flight delay compensation, EU261, GDPR request, derecho de acceso. Draft a formal complaint to a company or public body with the facts, the applicable regulation with a checkable source, the concrete request and a response deadline, plus the evidence to attach and the escalation path. Drafts only: the user reviews and sends."
license: Apache-2.0
metadata:
  author: "jsisques"
  version: "1.0"
---

## Activation Contract

Use when the user wants a written complaint or claim addressed to a company or a public body: a refund, compensation, repair or replacement, cancellation of a contract, a GDPR request (access, erasure, rectification), or a formal complaint about a service. Not for lawsuits or court filings, replies to a court or a lawyer, reviews on public sites, or messages to private individuals.

This skill only drafts. It never sends the letter, fills in online forms, emails, calls or contacts anyone. The user reviews the draft and sends it.

## Inputs

| Input | Required | Default |
|-------|----------|---------|
| What happened, in order | Yes | None; ask for it |
| Recipient (company or body, and department or address if known) | Yes | None; ask for it |
| Dates of each event | Yes | None; ask for them |
| Amounts paid or claimed, with currency | When money is involved | None; ask for them |
| Reference numbers (order, booking, invoice, contract, customer, previous ticket) | When they exist | None; ask if the facts suggest one exists |
| Outcome wanted: refund, compensation, repair, replacement, cancellation, data request | Yes | None; ask for it |
| Country of the user and of the recipient | Yes | None; ask for it, it decides the applicable rules |
| Sender's name and contact details | No | Placeholders such as `[Your full name]` |
| Previous contact with the recipient (dates, channel, answer) | No | Ask once; if none, the letter says nothing about it |
| Language of the letter | No | The language the user writes in |
| Response deadline | No | The legal deadline when the rule sets one; otherwise 14 calendar days from sending |

## Hard Rules

- Never invent facts. Dates, amounts, reference numbers, names, flight numbers and what was said come from the user. If one is missing and the letter needs it, ask; never fill it with a plausible value.
- Ask for all missing facts in one message before drafting, then stop and wait. Draft only when the facts the letter relies on are known. A fact the user does not have goes into the letter as a visible placeholder (`[order number]`) and is listed in the output.
- Cite only regulations you can name precisely (instrument, number, article) and give a source the user can check: an official URL (EUR-Lex, the national official gazette such as BOE, legislation.gov.uk, the regulator's site). If you are not sure a rule applies or what it says, say so in the notes and leave it out of the letter instead of guessing.
- Never promise an outcome or state that the user will win. State what the rule provides and what the user requests.
- Compute amounts only from figures the user gave or from fixed amounts the cited rule sets, and show the calculation in the notes.
- Every letter states the concrete request, the amount where relevant, and a response deadline as a date or a number of days.
- Every output includes the not-legal-advice note and the reminder that the user reviews and sends the letter.

## Writing style

Load the `natural-writing` skill before drafting the letter (if it is missing, install it with `npx @jsisques/skills add natural-writing --agent <agent>`, where `<agent>` is `opencode`, `claude`, `codex`, `agents`, or `all`). Without it, apply at least:

- No invented facts; one concrete fact beats any adjective.
- No em dashes or en dashes. Use a comma, a colon, or a plain hyphen.
- No AI vocabulary: potenciar, impulsar, clave, crucial; delve, leverage, robust, seamless, showcase.
- No formula rhythms: forced triplets, "no es X, es Y", staccato fragments, generic closers.
- Sentence-case headings, no emoji, no chat residue ("Aquí tienes", "Here is your letter").

On top of that, the complaint voice: formal, firm and calm. No insults, sarcasm, threats or emotional language. Facts in chronological order, one fact per sentence where possible, and the request stated plainly.

## Applicable rules

Identify the rules from the case and the countries involved. Common starting points, to confirm against the facts and the user's country:

| Case | Rule | Source |
|------|------|--------|
| Flight cancelled, delayed 3 h or more at arrival, or denied boarding, departing from the EU or on an EU carrier arriving in the EU | Regulation (EC) No 261/2004, arts. 4 to 7 (compensation of 250, 400 or 600 EUR by distance), 8 and 9 | https://eur-lex.europa.eu/eli/reg/2004/261/oj |
| Faulty or non-conforming goods bought from a trader in the EU | Directive (EU) 2019/771, as transposed into national law | https://eur-lex.europa.eu/eli/dir/2019/771/oj |
| Distance or online purchase, withdrawal within 14 days | Directive 2011/83/EU, arts. 9 to 16, as transposed into national law | https://eur-lex.europa.eu/eli/dir/2011/83/oj |
| Access, erasure or rectification of personal data | Regulation (EU) 2016/679 (GDPR), arts. 15, 16, 17; one month to answer under art. 12(3) | https://eur-lex.europa.eu/eli/reg/2016/679/oj |
| Spanish consumer case | Real Decreto Legislativo 1/2007 (Ley General para la Defensa de los Consumidores y Usuarios) | https://www.boe.es/buscar/act.php?id=BOE-A-2007-20555 |

For directives, cite the national law that transposes them in the user's country when you can identify it with a checkable source; otherwise cite the directive and say in the notes that the national law should be checked. Outside these cases, or outside the EU, find the rule in an official source before citing it, and say when none could be confirmed.

## Decision Gates

| Situation | Action |
|-----------|--------|
| Facts the letter needs are missing (dates, amounts, references, recipient, outcome wanted, country) | Ask for all of them in one message; stop and wait |
| The user does not know a fact and cannot get it | Use a visible placeholder in the letter and list it under "Before sending" |
| No applicable rule can be confirmed with a checkable source | Draft the letter on the facts and the contract terms only; say in the notes that no rule was cited and why |
| The facts suggest a deadline may have passed (withdrawal period, guarantee, limitation) | Point it out before drafting and ask whether to continue |
| The case involves personal injury, a court case already open, criminal conduct, large sums or an employment dispute | Draft only if the user still wants it, and recommend a lawyer or consumer association in the notes |
| The user asks to send the letter, email it or fill in a form | Decline that part; deliver the draft and the sending instructions |
| The user wants changes | Revise and show the full letter again |

## Execution Steps

1. **Collect the facts.** Read what the user gave. List every fact the letter needs and the ones missing. If anything is missing, ask in one message and wait.
2. **Identify the rules** for the case and countries, each with its article and official source. Note any doubt.
3. **Set the request and deadline.** The concrete outcome, the amount with the calculation, and the deadline: the legal one when the rule sets it, otherwise 14 calendar days.
4. **Load `natural-writing`.**
5. **Draft the letter** in the requested language, with this structure: sender and recipient blocks, date, subject line with the reference numbers, facts in chronological order, the legal basis with articles, the request with the amount, the deadline, the list of attached documents, and the closing with the sender's name.
6. **Self-check:**
   - Every date, amount, reference and name comes from the user or is a visible placeholder.
   - Every cited rule has an article and a checkable source.
   - The request, the amount where relevant and the deadline are explicit.
   - No em or en dashes, no threats, no promises of outcome.
7. **Deliver** the output below. Do not send anything.

## Output Contract

1. **Letter**: the full text, ready to copy, in the requested language.
2. **Legal basis**: each rule cited, with the article and the source URL the user can check, and the amount calculation when there is one.
3. **Evidence to attach**: a list matched to the case, for example booking confirmation, boarding pass, invoice or receipt, contract, photos of the defect, screenshots, previous emails or ticket numbers, ID copy for a GDPR request. Mark each one the user already mentioned.
4. **Before sending**: the placeholders to fill in and any facts to double check.
5. **How to send**: a channel that leaves proof of sending and receipt (the recipient's official complaints form or address, registered email or letter with acknowledgement of receipt, burofax in Spain), and a reminder to keep a copy.
6. **If there is no answer by the deadline**: the escalation path for the case and country, in order. For example: the company's formal complaints service or customer ombudsman; the national enforcement body (for EU261, the national body designated by the country where the incident happened); the national data protection authority for GDPR; the consumer office or consumer arbitration in the user's country (in Spain, OMIC and the Junta Arbitral de Consumo); the European Consumer Centre for cross-border cases within the EU; and the small claims procedure as a last step. Give official links when you can confirm them.
7. **Notes**: doubts about the applicable rules, deadlines that may be close, and any recommendation to consult a lawyer or consumer association.
8. **Disclaimer**, always last: "This draft is not legal advice. Check the cited rules for your case before relying on them. This skill only drafts the letter: you review it, decide whether to send it, and send it yourself."

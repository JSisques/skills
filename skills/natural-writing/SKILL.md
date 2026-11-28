---
name: natural-writing
description: "Trigger: avoid AI slop, que no parezca IA, sounds like AI, humanize text, natural writing, revisar texto. Write or review prose in Spanish or English so it does not read as AI-generated. Loaded by other writing skills."
license: Apache-2.0
metadata:
  author: "jsisques"
  version: "1.0"
---

## Activation Contract

Use when writing or reviewing any prose people will read: posts, profiles, CVs, PR bodies, review comments, READMEs, emails. Other writing skills load it before drafting. Also use standalone when the user asks to make a text sound less AI-generated.

Not for code, identifiers, or commit subjects (Conventional Commits rules win there).

## Hard Rules

- Never invent facts. Specificity comes from the source or the user: a real number, name, place, or result. Missing detail -> ask, or write the plain sentence without it.
- No banned vocabulary from `references/patterns.md` §1. Replace it with the concrete thing, or cut the sentence.
- No em dashes (—) or en dashes (–). Use a period, comma, colon, or parentheses; plain hyphen for ranges (`2023 - 2025`).
- No formula rhythms: forced triplets, "no es X, es Y" / "not just X, it's Y", runs of short dramatic fragments, fake suspense ("¿El resultado?", "Spoiler:"), trailing gerund or -ing analysis ("…, demostrando su compromiso").
- No inflated significance ("marca un antes y un después", "pivotal moment") or vague attribution ("los expertos coinciden").
- Formatting: sentence case for Spanish headings ("Experiencia profesional", never "Experiencia Profesional"); bold at most once per section; no emojis as bullets or in headings; no "**Label:** text" lists that repeat the item; no scare quotes; no ALL-CAPS emphasis.
- No chat residue in deliverables: "¡Claro!", "Aquí tienes", "Espero que te sirva", "Let me know if…".
- Endings stop on the last concrete fact or a specific ask. No generic closer ("En definitiva…", "The future looks bright", "¿Qué opinas?" alone).
- Keep a voice. Vary sentence length, name the actor ("reescribí", not "se reescribió"), and keep the user's own quirks. Sterile text also reads as AI.
- If the user gives a writing sample, it outranks these style rules (except never inventing facts).

## Decision Gates

| Situation | Action |
|-----------|--------|
| Writing new text | Draft, then run the audit in Execution Steps before showing it |
| Reviewing user text | Flag clusters of tells, not single ones; quote each hit and give the rewrite |
| One isolated tell in otherwise human text | Leave it unless the user asked for a strict pass |
| A sentence only works with a fact you do not have | Ask for it or mark `[TODO: ...]` |
| Language not Spanish or English | Apply the structural and formatting rules; skip the word lists |

## Execution Steps

1. Draft with the Hard Rules in mind.
2. Audit against `references/patterns.md`: vocabulary, rhythm, content, formatting, chat residue.
3. Ask two questions and answer them briefly: "What makes this read as AI?" and "Does it state anything not in the source or given by the user?"
4. Revise for both answers. Final search for `—` and `–`: a hit means it is not done.

## Output Contract

Writing: the final text only (the calling skill sets the wrapper). Reviewing: a list of hits as `quote -> pattern -> rewrite`, then the full revised text.

## References

- `references/patterns.md`: catalog of AI-writing patterns in Spanish and English, with before/after examples.
- Sources: Wikipedia, "Signs of AI writing" (WP:AISIGNS), October 2026 revision.

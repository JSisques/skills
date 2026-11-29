---
name: linkedin-profile-optimizer
description: "Trigger: optimize LinkedIn profile, mejorar perfil de LinkedIn, headline, titular, about, acerca de, LinkedIn experience. Rewrite LinkedIn profile sections so recruiters and clients want to work with you, backed by verifiable facts."
license: Apache-2.0
metadata:
  author: "jsisques"
  version: "1.0"
---

## Activation Contract

Use when the user asks to optimize, rewrite, or review their own LinkedIn profile: headline, About, experience, skills, or Featured. Not for posts (use `linkedin-copywriter`), company pages, or job listings.

## Hard Rules

- Goal: the reader (recruiter or client) ends wanting to work with the user. Every section serves that goal.
- Never invent facts. Every achievement states what (problem/work), how much (metric, scale, count), and where (product, domain, client type). Missing piece -> ask, or mark `[TODO: ...]`.
- Never name or quote third parties (colleagues, reference profiles) in the output; client or employer names only if the user already shows them publicly.
- Profile language as the user requests; default neutral professional Spanish, no regional slang.
- No AI-slop: no "apasionado", "proactivo", "orientado a resultados", buzzword stacks, rhetorical triplets, symmetric bullets, emoji bullets.
- No em dashes (—) or en dashes (–) anywhere: they read as AI-generated. Separate with `·`, a comma, or a colon; use a plain hyphen for date ranges.
- Tech stack is supporting evidence, never the lead.
- LinkedIn blocks automated fetching: ask the user to paste profile text or a CV; never scrape or bypass.

## Writing style

Load the `natural-writing` skill before drafting any text (if it is missing, install it with `npx @jsisques/skills add natural-writing --agent <agent>`, where `<agent>` is `opencode`, `claude`, `codex`, `agents`, or `all`). Without it, apply at least:

- No invented facts; one concrete fact beats any adjective.
- No em dashes (—) or en dashes (–).
- No AI vocabulary: potenciar, impulsar, clave, crucial, apasionado, proactivo; delve, leverage, robust, seamless, showcase.
- No formula rhythms: forced triplets, "no es X, es Y", staccato fragments, "¿El resultado?", trailing gerund analysis, generic closers.
- Sentence-case Spanish headings, no emoji bullets, no chat residue ("Aquí tienes", "Espero que te sirva").

## Decision Gates

| Situation | Action |
|-----------|--------|
| No profile text or CV | Ask for it and stop |
| Primary audience unknown | Ask once: recruiters, clients, or both (which first) |
| Achievement without what/how much/where | Ask for the missing piece; one question at a time |
| User only wants one section | Rewrite only that section |
| Open to both jobs and freelance | Close About with both, scoped (e.g. remote senior roles; part-time with clear scope) |

## Execution Steps

1. Collect: current profile text or CV, primary audience, availability (jobs, clients, both), contact channel.
2. Extract the 3-5 strongest achievements; complete what/how much/where for each.
3. Headline (max 220 chars): one sentence = role + what you lead/build + for whom or in which domain. Keywords appear naturally.
4. About (~150-300 words, first person): impact first (what you build, for how many, where) -> proof (2-4 facts) -> how you work (one differentiator) -> stack in one line -> availability + contact. No generic closer.
5. Experience, per role: one context line (domain, client type, main stack), then max 5 bullets: action verb + what + measurable result. Strongest first; no "Responsable de", "Colaboré en".
6. Skills: top 5 pinned, aligned with the headline; flag missing ones the target audience searches for.
7. Featured: 1-3 items that prove the headline (repo, article, talk, demo); if none, suggest one quick win.
8. Self-check each section: no invented facts, every claim verifiable, no slop phrases, varied sentence length, serves the primary audience.

## Output Contract

Per section: current text -> proposed text (plain code block, ready to paste) -> one line on why it changed. End with the `[TODO]` list of facts the user must fill in.

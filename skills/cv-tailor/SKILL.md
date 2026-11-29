---
name: cv-tailor
description: "Trigger: tailor CV to job offer, adapt resume to job description, adaptar CV a una oferta, optimizar CV para un puesto, job description, oferta de empleo. Adapt the master CV to one specific offer without inventing anything, plus a requirements match report."
license: Apache-2.0
metadata:
  author: "jsisques"
  version: "1.0"
---

## Activation Contract

Use when the user wants their CV adapted to a specific job offer or client brief. Requires the master CV from `cv-builder` (`cv/cv.es.md` or `cv/cv.en.md`). Not for building the general CV (use `cv-builder`) or writing a cover letter.

## Hard Rules

- The master CV is the only source of facts. Reorder, prioritize, cut, and reword what is there; never add a skill, tool, metric, role, or achievement that is not in it or confirmed by the user in this conversation.
- A requirement the master CV does not cover is a gap: list it in `match.md` and ask the user whether they have real experience with it. Add it only with a concrete fact (what, how much, where); then also suggest adding it to the master CV.
- Never edit the master CV; write the tailored version under `cv/offers/<company>-<role>/`.
- Use the offer's exact term only when it names the same thing the CV already proves ("Node.js" for "Node", "PostgreSQL" for "Postgres"). No keyword stuffing, no hidden text.
- Write in the offer's language, starting from the master CV in that language. If it does not exist, adapt from the other one following `cv-builder` rules.
- Keep the `cv-builder` format and length rules: single column, ATS-friendly, 1 page up to ~10 years of relevant experience.
- Never copy the offer's sentences into the CV.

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
| No master CV in `cv/` | Stop; offer to build it first with `cv-builder` |
| Offer given as a URL that cannot be fetched (LinkedIn and many portals block it) | Ask the user to paste the offer text; never bypass the block |
| Offer has no clear requirements | Infer them from responsibilities, mark them as inferred in `match.md` |
| Must-have requirement not covered | Ask about it before writing; if still uncovered, keep it as a gap and say so in the output |
| More than half the must-haves are gaps | Say the fit is weak before tailoring; tailor only if the user still wants it |
| Same company and role already in `cv/offers/` | Update it in place and show what changed |

## Execution Steps

1. Read the offer and the master CV. Extract requirements as must-have and nice-to-have, keeping the offer's wording.
2. Map each requirement to evidence in the master CV: covered (quote the line), partial, or gap.
3. Resolve gaps with the user, one question at a time, only for must-haves.
4. Write `cv/offers/<company>-<role>/cv.md` (kebab-case folder): headline and summary aimed at the role; per role, the most relevant achievements first; skills reordered by the offer; cut what does not help the role to keep the page limit.
5. Render `cv.html` with `cv/print.css` and export `cv.pdf` with the `cv-builder` command (`msedge --headless --no-pdf-header-footer --print-to-pdf=...`).
6. Write `match.md` from `assets/match-template.md`.
7. Self-check: every line traceable to the master CV or a user answer, offer terms used only where proven, page count, `natural-writing` audit.

## Output Contract

Paths written, page count, the requirements table from `match.md` (covered / partial / gap counts), and the list of gaps the user still needs to answer or accept.

## References

- `assets/match-template.md`: requirements match report.
- `cv-builder`: master CV, format rules, `print.css`, PDF export.

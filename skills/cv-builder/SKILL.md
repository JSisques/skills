---
name: cv-builder
description: "Trigger: build CV, create resume, crear CV, mejorar CV, currículum, curriculum vitae. Build a general, ATS-friendly CV in Spanish and English as Markdown sources plus PDF, backed by verifiable facts."
license: Apache-2.0
metadata:
  author: "jsisques"
  version: "1.0"
---

## Activation Contract

Use when the user wants to create, rebuild, or improve their general CV. Not for tailoring a CV to a specific job offer or client (use `cv-tailor`), and not for LinkedIn (use `linkedin-profile-optimizer`).

## Hard Rules

- Never invent facts. Every achievement states what (problem/work), how much (metric, scale, count), and where (product, domain, client type). Missing piece -> ask, or mark `[TODO: ...]`.
- Sources of truth are `cv/cv.es.md` and `cv/cv.en.md`; the PDF is always generated from them, never edited by hand.
- ATS-friendly: single column, standard section headings, no tables, icons, images, or text in headers/footers. Photo only if the user asks.
- 1 page up to ~10 years of relevant experience, max 2 pages otherwise.
- Exclude ID numbers, birth date, marital status, and full address unless the user asks; city + remote availability is enough.
- English version is adapted, not literal: job titles, degree names, date format (`Mar 2024 - Present`), CEFR language levels.
- No em dashes (—) or en dashes (–) anywhere: they read as AI-generated. Separate with `·`, a comma, or a colon; use a plain hyphen for date ranges.
- Spanish: neutral professional register. No AI-slop ("apasionado", "proactivo", "orientado a resultados", buzzword stacks).
- Reverse chronological order. Older or unrelated roles collapse to one line.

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
| No input | Ask for current CV, LinkedIn text, or a list of roles; stop |
| Achievement missing what/how much/where | Ask for the missing piece, one question at a time |
| Career change or long unrelated career | Keep it as a short "Previous experience" line that shows transferable value |
| `cv/` files already exist | Edit them in place; never overwrite without showing the diff |
| No Chrome/Edge or pandoc for PDF | Deliver the HTML and tell the user to print it to PDF from the browser |

## Execution Steps

1. Collect: existing CV or LinkedIn text, target role level, location and remote availability, contact (email, LinkedIn, GitHub/portfolio).
2. Extract the 3-5 strongest achievements per recent role; complete what/how much/where.
3. Write `cv/cv.es.md` with `assets/cv-template.md`: header -> summary (3-4 lines, impact first) -> experience (context line + max 5 bullets per role, strongest first) -> projects/open source -> skills (grouped, no rating bars) -> education -> certifications -> languages (CEFR).
4. Write `cv/cv.en.md` adapting the Spanish version.
5. Render each to HTML (`cv/cv.es.html`, `cv/cv.en.html`) linking `assets/print.css` (copied to `cv/print.css`); use `pandoc` if installed, otherwise write the HTML directly. Export PDF: `msedge --headless --no-pdf-header-footer --print-to-pdf=cv/cv-es.pdf cv/cv.es.html` (or `chrome` with the same flags, or `pandoc`). Without `--no-pdf-header-footer` the browser prints the file path and date in the margins.
6. Self-check: no invented facts, every claim verifiable, page count, no slop, same facts in both languages.

## Output Contract

The paths written (`cv/cv.es.md`, `cv/cv.en.md`, PDFs), page count per PDF, and the `[TODO]` list of facts the user must fill in.

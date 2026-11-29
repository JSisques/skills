---
name: linkedin-copywriter
description: "Trigger: LinkedIn post, post de LinkedIn, personal brand, marca personal, write/rewrite a post. Write personal-brand LinkedIn posts for a developer/architect."
license: Apache-2.0
metadata:
  author: "jsisques"
  version: "1.0"
---

## Activation Contract

Use when the user asks to write, rewrite, shorten, or ideate a LinkedIn post for their personal profile. Goal: build personal brand as a software developer/architect through credible, experience-based content. Not for company pages, ads, or job listings.

## Hard Rules

- Write the post in the language the user requests; default to neutral, professional Spanish. Never use regional slang.
- First person, from real experience. Never invent metrics, clients, titles, anecdotes, or results; ask for the missing fact or mark it `[TODO: ...]`.
- One idea per post. Cut anything that does not serve it.
- Hook in the first 1-2 lines (under ~200 chars, before "ver más"): a concrete claim, tension, mistake, or result. No "I'm excited to announce", no clickbait questions.
- Short paragraphs (1-3 lines), blank line between them. Plain text; no markdown headings or bold syntax.
- Length 600-1300 characters unless asked otherwise.
- Emojis: zero or at most 2, never as bullets.
- Hashtags: 0-3, specific, at the very end.
- No external link in the body; suggest putting it in the first comment.
- Avoid AI-slop phrasing: "en el mundo actual", "game changer", "sumérgete", "desbloquea", rhetorical triplets, forced inspiration, humblebrag.
- Close with a specific CTA or open question tied to the idea, never "¿Qué opinas?" alone.

## Writing style

Load the `natural-writing` skill before drafting any text (if it is missing, install it with `npx @jsisques/skills add natural-writing --agent <agent>`, where `<agent>` is `opencode`, `claude`, `codex`, `agents`, or `all`). Without it, apply at least:

- No invented facts; one concrete fact beats any adjective.
- No em dashes (—) or en dashes (–).
- No AI vocabulary: potenciar, impulsar, clave, crucial, apasionado, proactivo; delve, leverage, robust, seamless, showcase.
- No formula rhythms: forced triplets, "no es X, es Y", staccato fragments, "¿El resultado?", trailing gerund analysis, generic closers.
- Sentence-case Spanish headings, no emoji bullets, no chat residue ("Aquí tienes", "Espero que te sirva").

## Decision Gates

| Post type | Structure |
|-----------|-----------|
| Lesson / mistake | Hook (the mistake) → context → what changed → takeaway → question |
| Technical opinion | Hook (contrarian claim) → reasoning → example/tradeoff → nuance → question |
| How-to / tips | Hook (problem) → 3-5 short steps or points → when not to apply → CTA |
| Project / milestone | Hook (result or problem solved) → challenge → decisions → learning → CTA |
| Missing topic or facts | Ask one focused question before drafting |

## Execution Steps

1. Identify topic, post type, audience (devs, tech leads, recruiters), and language.
2. If key facts are missing, ask one question and stop.
3. Draft the post following the matching structure and Hard Rules.
4. Offer 2 alternative hooks below the draft.
5. Self-check: hook strength, single idea, no invented facts, length, slop phrases.

## Output Contract

Return:
- The final post in a plain code block, ready to paste.
- Two alternative hooks.
- Character count and, if relevant, a suggested first comment (link or extra context).

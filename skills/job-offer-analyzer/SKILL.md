---
name: job-offer-analyzer
description: "Trigger: analyze job offer, evaluate job posting, does this job fit my CV, compare offer with my CV, analizar oferta de empleo, encaja esta oferta con mi CV, evaluar oferta. Compare a job posting with the user's CV and report fit, gaps, red and green signals, and questions to ask."
license: Apache-2.0
metadata:
  author: "jsisques"
  version: "1.0"
---

## Activation Contract

Use when the user wants to know whether a job offer fits them before applying or interviewing. Inputs: the job posting (pasted text or a URL) and the user's CV (the master CV from `cv-builder` in `cv/cv.es.md` or `cv/cv.en.md`, or a CV the user pastes or points to). Not for rewriting the CV for the offer (use `cv-tailor`) or estimating a salary range.

## Inputs

| Input | Source | Required |
|-------|--------|----------|
| Job posting | Pasted text, a file, or a URL that can be fetched | Yes |
| CV | `cv/cv.<lang>.md`, a file path, or pasted text | Yes |
| User priorities (remote, salary floor, stack, seniority) | Stated by the user in this conversation | No; ask once only if the user wants the signals weighted |

## Hard Rules

- The CV and the user's answers in this conversation are the only sources of facts about the user. Never invent, assume, or round up experience, skills, years, tools, or achievements.
- A requirement with no evidence in the CV is a gap. Report it as a gap; never reword it into a partial match. The user may confirm real experience in this conversation, and only then does it count, quoted as their answer.
- Every strong or partial match cites the CV line that supports it.
- Read-only: never edit the CV or write files unless the user asks for the report to be saved.
- Signals come from what the posting says or leaves out. Mark anything inferred as inferred; never present a guess about the company as fact.
- Do not estimate a salary range. Only report whether the posting discloses one.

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
| No CV given and none in `cv/` | Stop; ask for the CV or offer to build it with `cv-builder` |
| Offer given as a URL that cannot be fetched (LinkedIn and many portals block it) | Ask the user to paste the offer text; never bypass the block |
| Offer has no explicit requirements | Infer them from the responsibilities and mark each one as inferred |
| A must-have requirement is a gap | Ask the user once whether they have real experience with it; if not, keep it as a gap |
| More than half the must-haves are gaps | Say plainly that the fit is weak in the summary |
| Offer and CV in different languages | Write the report in the language the user is speaking |

## Execution Steps

1. Read the posting. Extract requirements as must-have and nice-to-have, keeping the offer's wording, plus responsibilities, tech stack, seniority, location and remote policy, salary, contract type, and benefits.
2. Read the CV. For each requirement, find the supporting line and classify it:
   - **Strong match**: the CV shows it directly, at the level asked.
   - **Partial match**: related or lower-level evidence (adjacent tool, fewer years, used but not owned). Say what is missing.
   - **Gap**: no evidence in the CV.
3. Resolve must-have gaps with the user, one question at a time. Move a gap only when the user gives a concrete fact.
4. Collect signals from the posting:
   - **Responsibilities**: clear and scoped (green) or vague, sprawling, or several roles in one (red).
   - **Requirements**: realistic for the seniority (green) or inflated, contradictory, or years exceeding the tool's age (red).
   - **Salary disclosure**: range stated (green) or missing, "competitive", or "according to experience" (red).
   - **Tech stack**: named and current (green) or unnamed, outdated, or a long buzzword list (red).
   - **Remote policy**: explicit days and location rules (green) or missing, or "remote" contradicted elsewhere (red).
   - Anything else the posting states: contract type, on-call, travel, benefits, hiring process.
5. Write the fit summary: overall fit (strong, moderate, or weak), the counts per category, and the reasons in two or three sentences.
6. Write questions for the recruiter or interview that cover each red signal, each unclear point, and each partial match the user may need to explain.
7. Self-check: every match cites a CV line or user answer, no gap was softened, every inferred item is marked, `natural-writing` audit.

## Output Contract

Return the report in this shape:

```markdown
# <Role> at <Company>: fit analysis

## Fit summary
Overall fit: <strong | moderate | weak>. <N> strong matches, <N> partial, <N> gaps (<N> of them must-have).
<Two or three sentences on why.>

## Strong matches
| Requirement | Must or nice | Evidence in the CV |
|-------------|--------------|--------------------|

## Partial matches
| Requirement | Must or nice | Evidence in the CV | What is missing |
|-------------|--------------|--------------------|-----------------|

## Gaps
| Requirement | Must or nice | Notes |
|-------------|--------------|-------|

## Signals
| Area | Signal | What the posting says |
|------|--------|-----------------------|
| Responsibilities | green or red | ... |
| Requirements | green or red | ... |
| Salary disclosure | green or red | ... |
| Tech stack | green or red | ... |
| Remote policy | green or red | ... |

## Questions to ask
1. ...

## Next step
If you decide to apply, run `cv-tailor` with this offer to adapt your CV.
```

Always end with the `cv-tailor` suggestion, even when the fit is weak (then say the user should decide first whether to apply).

## References

- `cv-builder`: master CV location and format.
- `cv-tailor`: next step, adapts the CV to this offer and writes its own match report.

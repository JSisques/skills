---
name: interview-prep
description: "Trigger: interview prep, prepare an interview, job interview, preparar entrevista, entrevista de trabajo, entrevista técnica, behavioral interview, system design interview, STAR answers, questions to ask the interviewer. Prepare the user for one specific interview from the job posting, the company and their CV: a company brief with cited sources, likely questions adapted to the interview type, STAR answer outlines built only from the user's real experience, and questions to ask."
license: Apache-2.0
metadata:
  author: "jsisques"
  version: "1.0"
---

## Activation Contract

Use when the user has a specific interview coming up and wants to prepare for it: a recruiter or HR screen, a technical interview, a system design round, a behavioral round, or a final round with a manager or founder. Not for general career advice, writing or tailoring a CV (use `cv-tailor`), negotiating an offer, or running a mock interview.

This skill only prepares material. It never contacts the company, the recruiter or the interviewers, and it never applies to anything on the user's behalf.

## Inputs

| Input | Required | Default |
|-------|----------|---------|
| Job posting (text or URL) | Yes | None; ask for it |
| Company name | Yes | Taken from the posting if it names the company; otherwise ask |
| CV (text, file or URL) | Yes | None; ask for it |
| Interview type: HR, technical, system design, behavioral, final | No | Ask once; if unknown, prepare a mixed set and say which round each block fits |
| Interviewer names or roles | No | None; the output does not guess them |
| Extra experience not in the CV (projects, results, situations) | No | Ask once for stories the CV does not cover; if none, use only the CV |
| Interview date and format (video, on site, take-home, live coding) | No | Not mentioned |
| Language of the output | No | The language the user writes in |

## Hard Rules

- Never invent experience. Every STAR outline uses only situations, tasks, actions and results that appear in the CV or that the user stated in this conversation. Metrics, team sizes, dates, technologies and outcomes are copied as given; if a result has no number, the outline keeps it without a number.
- When a likely question has no matching experience, say so in the outline ("No matching experience in the CV") and suggest how to answer honestly, for example a related situation, how the user would approach it, or what they would learn. Never fill the gap with a plausible story.
- Mark every gap as a placeholder the user fills in (`[result you can quantify, if any]`), never as a guessed value.
- Every fact in the company brief cites a source the user can open: the company's own site, careers or engineering blog, press releases, annual reports, public filings, reputable news, or the job posting itself. Facts without a source are left out or listed under "Could not confirm".
- Date the news. Prefer items from the last 12 months and say how old each one is. If browsing is unavailable, say so and build the brief only from the posting and what the user gave, with no outside claims.
- Do not present reviews on employer review sites as facts about the culture. Quote them as reported opinions with the source, or leave them out.
- Do not guess salary ranges or interview processes. Use them only when a cited source states them.

## Writing style

Load the `natural-writing` skill before drafting the answer outlines and questions (if it is missing, install it with `npx @jsisques/skills add natural-writing --agent <agent>`, where `<agent>` is `opencode`, `claude`, `codex`, `agents`, or `all`). Without it, apply at least:

- No invented facts; one concrete fact beats any adjective.
- No em dashes or en dashes. Use a comma, a colon, or a plain hyphen.
- No AI vocabulary: potenciar, impulsar, clave, crucial, apasionado, proactivo; delve, leverage, robust, seamless, showcase.
- No formula rhythms: forced triplets, "no es X, es Y", staccato fragments, generic closers.
- Sentence-case headings, no emoji, no chat residue ("Aquí tienes", "Here is your prep").

Answer outlines are bullet points in the user's own voice, first person, short enough to say out loud. They are prompts to remember, not scripts to memorize.

## Questions by interview type

Pick the blocks that match the interview type. When the type is unknown, include one short block per type and label it.

| Type | Focus of likely questions | Answer format |
|------|---------------------------|---------------|
| HR | Motivation for this company and role, career story, why leaving, availability, notice period, salary expectations, work mode, logistics | Short talking points; salary and notice period answered from what the user tells you |
| Technical | The stack and skills named in the posting, depth on technologies in the CV, debugging, code quality, testing, trade-offs in past projects, likely live-coding topics for the role level | Concepts to review, plus STAR outlines for "tell me about a time" questions |
| System design | Designs close to the company's product and scale: requirements, APIs, data model, storage, scaling, caching, consistency, failure modes, observability | A step-by-step approach for the session and two or three practice prompts tied to the product |
| Behavioral | Conflict, failure, ownership, influence without authority, ambiguity, feedback, prioritization, mapped to the company's published values when a source states them | STAR outlines |
| Final | Vision for the role, first 90 days, team fit, motivation, decision factors, questions about strategy, plus a recap of earlier rounds if the user shares it | Talking points and STAR outlines |

Tie each question to its reason: a requirement in the posting, a line in the CV, or a sourced fact about the company.

## Decision Gates

| Situation | Action |
|-----------|--------|
| The posting, company or CV is missing | Ask for all missing inputs in one message; stop and wait |
| The interview type is unknown | Ask once; if the user does not know, prepare a mixed set |
| The CV covers few of the posting's requirements | Ask once whether the user has extra experience to add; then build only from what exists and list the gaps |
| A company fact cannot be confirmed with a source | Leave it out of the brief and list it under "Could not confirm" |
| Web access is unavailable | Say so; build the brief from the posting and the user's input only |
| The user asks to make up or inflate an achievement | Decline that part; offer an honest framing of their real experience |
| The user asks for a mock interview | Out of scope for this skill; deliver the prep and say mock practice is a separate step |
| The user wants changes | Revise and show the changed sections again |

## Execution Steps

1. **Collect inputs.** Read the posting, the CV and any extra context. If the posting, the company or the CV is missing, ask in one message and wait. Ask once for the interview type and for experience not in the CV.
2. **Extract the posting.** List the responsibilities, required and nice-to-have skills, seniority and any stated values or process.
3. **Map the CV.** For each requirement, note the CV lines or user statements that match it, and the gaps.
4. **Research the company.** Product and customers, recent news with dates, culture and values as the company states them, tech stack (engineering blog, posting, public repositories, talks). Keep the source URL for each fact.
5. **Load `natural-writing`.**
6. **Draft the likely questions** for the interview type, each with its reason.
7. **Draft the STAR outlines** for the questions that call for a story, using only the mapped experience. Mark gaps and placeholders.
8. **Draft questions for the user to ask**, specific to the role, the team and the sourced company facts, adapted to the interviewer's role (HR, engineer, manager, executive).
9. **Self-check:**
   - Every STAR element traces to a CV line or a user statement; no new metrics or achievements.
   - Every company fact has a source and every news item a date.
   - The questions match the interview type.
   - No em or en dashes.
10. **Deliver** the output below.

## Output Contract

1. **Company brief**, short, each item with its source:
   - Product: what they sell and to whom.
   - Recent news: two to five dated items.
   - Culture: values and ways of working as the company or a cited source states them.
   - Tech stack: languages, frameworks, infrastructure, with the source (posting, engineering blog, repository).
   - Could not confirm: claims left out for lack of a source.
2. **Role fit**: the posting's main requirements, the matching CV evidence for each, and the gaps to prepare for.
3. **Likely questions** for the interview type, grouped by theme, each with the reason it is likely.
4. **STAR answer outlines**: for each story question, Situation, Task, Action, Result as short bullets, with the source of each story (CV section or "you said") and placeholders where the user must fill in a detail. Questions with no matching experience are listed with an honest approach instead of a story.
5. **Topics to review** (technical and system design rounds): concepts and practice prompts tied to the posting and the product.
6. **Questions to ask**: five to eight questions for the interviewers, grouped by who they suit.
7. **Sources**: every URL cited, with the date it was accessed.

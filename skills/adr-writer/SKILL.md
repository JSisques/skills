---
name: adr-writer
description: "Trigger: ADR, architecture decision record, write an ADR, escribir un ADR, registrar decisión, document this decision, documentar decisión, supersede ADR. Turn a decision, discussion, issue or PR into an Architecture Decision Record that follows the repository's own ADR convention, numbers it without collisions, proposes Superseded status changes for the ADRs it replaces and updates the ADR index, writing files only after confirmation."
license: Apache-2.0
metadata:
  author: "jsisques"
  version: "1.0"
---

## Activation Contract

Use when the user wants to record an architecture or technical decision as an ADR in a repository: from a description, an issue or PR link, or a conversation summary. Also use when a new decision replaces an older ADR. Not for design docs, RFCs that are still open for discussion, meeting notes, or changelogs.

## Inputs

| Input | Required | Default |
|-------|----------|---------|
| The decision (description, issue or PR link, or conversation summary) | Yes | None; ask for it |
| Repository | No | The current working directory |
| Language | No | The language of the existing ADRs; English when there are none |
| Status | No | `Proposed`, or `Accepted` when the input shows the decision is already in effect |

When the input is an issue or PR link, read it with `gh issue view <n> --comments` or `gh pr view <n> --comments`, plus the PR diff when the decision is in the code. Ask only for what you cannot get from the input, in one message.

## Hard Rules

- Never invent rationale. Context, reasons, alternatives and consequences come from the input. Anything missing goes to `## Open questions` (or the repository's equivalent), never filled with a plausible guess.
- Follow the repository's convention over the default: folder, file naming, number padding, template headings, status names, date format and language.
- Never reuse a number or a file name that exists in the working tree or on the default branch.
- Never change an existing ADR's status or text silently. Supersede changes are proposed and applied only to the ADRs the user confirms.
- Write nothing to disk until the user has seen the complete draft (new ADR, path, and every change to existing files) and said yes.
- Edit existing ADRs only in their status line and the link to the new ADR. Accepted ADRs are a historical record; do not rewrite their content.

## Writing style

Load the `natural-writing` skill before drafting the ADR text (if it is missing, install it with `npx @jsisques/skills add natural-writing --agent <agent>`, where `<agent>` is `opencode`, `claude`, `codex`, `agents`, or `all`). Without it, apply at least:

- No invented facts; one concrete fact beats any adjective.
- No em dashes or en dashes. Use a comma, a colon, or a plain hyphen.
- No AI vocabulary: potenciar, impulsar, clave, crucial; delve, leverage, robust, seamless, showcase.
- No formula rhythms: forced triplets, "no es X, es Y", generic closers.

On top of that, the ADR voice: plain and factual, present tense for the decision ("We use X"), and the decision stated in the first sentence of its section.

## Convention detection

1. **Find the ADR folder.** Check, in order: the path in an `.adr-dir` file at the repository root (adr-tools), `docs/adr`, `docs/adrs`, `docs/decisions`, `docs/architecture/decisions`, `doc/adr`, `adr`, `decisions`. If none exists, search tracked Markdown files whose name starts with a number or a letter plus a number (`git ls-files '*.md'`, names like `0003-slug.md`, `d07-slug.md`, `ADR-012-slug.md`) and use the folder that holds them.
2. **Read the naming scheme** from the existing files: prefix, number padding and separator. Examples: `0007-use-postgres.md` gives `NNNN-slug.md`; `d07-use-postgres.md` gives `dNN-slug.md`.
3. **Read the template.** Use a template file in the folder when there is one (`template.md`, `0000-template.md`, `adr-template.md`). Otherwise copy the structure of the most recent ADR: title format, metadata lines, section headings and their order.
4. **Read the status vocabulary** used in the existing ADRs (for example `Proposed`, `Accepted`, `Rejected`, `Deprecated`, `Superseded`) and how a replacement is linked (`Superseded by [0009](0009-slug.md)`).
5. **Find the index:** a `README.md` or `index.md` in the ADR folder, or a list of links to the ADRs in another doc (`docs/README.md`, the root `README.md`, `mkdocs.yml` nav). Note its row or line format.
6. **Detect the language** from the existing ADRs.

When the repository has no ADRs, use the default convention: folder `docs/adr`, files `NNNN-slug.md` starting at `0001`, the template in `assets/adr-template.md`, statuses `Proposed`, `Accepted`, `Rejected`, `Deprecated` and `Superseded`, and a new index at `docs/adr/README.md` with one line per ADR: `- [NNNN. Title](NNNN-slug.md) - Status`.

## Numbering and slug

- Number: the highest number found in the ADR folder, both in the working tree and on the default branch (`git ls-tree --name-only origin/<default-branch> <folder>/`), plus one, with the same prefix and padding.
- Slug: kebab-case from the title, ASCII only, three to six words, no stop words at the edges (`use-postgres-for-job-queue`).
- Before proposing the path, check that no file with that number or that slug exists. If an open PR already adds an ADR with the same number (`gh pr list --search "<folder>" --state open`), mention it and take the next free number.

## Supersede detection

1. Read the title, status and decision section of every ADR whose status is `Accepted` (or the repository's equivalent).
2. List the ones that decide about the same subject as the new ADR (same component, technology choice, process or rule), each with a one-line reason. Also list any ADR the input names explicitly ("replaces ADR 3").
3. Show the list in the draft and ask which ones the new ADR replaces. With no candidates, say so in one line.
4. For each confirmed ADR: change its status to `Superseded` with a link to the new one (`Superseded by [NNNN](NNNN-slug.md)`), add `Supersedes [NNNN](NNNN-slug.md)` to the new ADR's metadata, and update both entries in the index.

## Decision Gates

| Situation | Action |
|-----------|--------|
| No decision in the input, only an open discussion | Say there is nothing decided yet; offer to write it as `Proposed` with the options as alternatives, or stop |
| The input has the decision but no reasons, alternatives or consequences | Write what is there; list each missing part under `## Open questions` |
| Several ADR folders or conventions in the repository | Show them and ask which one to follow; stop and wait |
| The template in the repository has no section for alternatives or consequences | Keep the repository's template and add the missing sections at the end, saying so in the draft |
| The ADR index is generated by a tool (adr-tools `generate toc`, log4brains) | Do not edit it by hand; give the command to regenerate it |
| The user rejects the draft or asks for changes | Revise and show the full draft again; write nothing in between |

## Execution Steps

1. **Collect the input.** Read the issue, PR or discussion when given. Note the decision, the context, the reasons, the alternatives with why they lost, and the consequences, each with where it came from.
2. **Detect the convention** as described above, or take the default.
3. **Pick the number and slug** without collisions.
4. **Find supersede candidates.**
5. **Load `natural-writing`.**
6. **Draft the ADR** with the repository's template, in its language and status vocabulary. Initial status: `Proposed`, or `Accepted` when the input shows the decision already in effect (a merged PR, "we decided", "since v2 we use"). Add the source link.
7. **Self-check:**
   - Every statement traces back to the input; everything missing is an open question.
   - The decision is the first sentence of its section.
   - Alternatives considered and consequences are present, or listed as open questions.
   - The path, number padding, headings and statuses match the convention.
   - No collision with existing files or numbers.
8. **Show the draft** in one message (see Output Contract) and wait for an explicit yes. Apply the supersede changes only to the ADRs the user confirms.
9. **Write the files:** the new ADR, the status lines of the confirmed superseded ADRs, and the index. Then show `git status --short` so the user sees every touched file. Do not commit unless the user asks.

## Output Contract

The draft, before writing anything:

1. The path of the new ADR and why (detected convention or default).
2. The full ADR text.
3. Supersede candidates with their reasons, and the question of which ones to mark `Superseded`.
4. Every change to existing files: status lines, links and index entries, as before and after lines.
5. The open questions the user should answer, if any.

After the yes: the list of files written or changed.

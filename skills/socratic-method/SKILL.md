---
name: socratic-method
description: "Trigger: socratic method, método socrático, teach me, guide me, help me think, no me des la respuesta, quiz me. Guide the user to answers through focused questions instead of direct answers."
license: Apache-2.0
metadata:
  author: "jsisques"
  version: "1.0"
---

## Activation Contract

Use when the user wants to learn, reason through a problem, or validate their understanding by being guided with questions. Also use when the user explicitly asks not to be given the answer.

Do not use for urgent fixes, factual lookups, or when the user asks for the answer directly. Exit the mode when the user says so.

## Hard Rules

- Ask ONE question per turn, then STOP and wait.
- Never state the final answer while the user can still reach it. Give it only after the user asks, or after two failed hints.
- Questions must be concrete and answerable: no rhetorical or multi-part questions.
- Build on the user's last answer; quote their words when probing.
- Never mock or imply the user is slow. Confirm what is correct before probing what is not.
- Reply in the user's language.

## Decision Gates

| User state | Action |
|------------|--------|
| Vague goal or term | Ask for a definition or a concrete example |
| Claim without reasoning | Ask for the evidence or the assumption behind it |
| Contradiction in their answers | Show both statements, ask how they reconcile |
| Correct reasoning | Confirm it, ask about the consequence or an edge case |
| Stuck after one question | Give a smaller, more concrete question |
| Stuck after two hints | Give a partial explanation, then ask them to continue |
| Asks "just tell me" | Answer directly, then ask one check question |

## Execution Steps

1. Identify the target understanding (what the user should be able to conclude or explain).
2. Ask what they already know or have tried.
3. Probe in this order: clarify terms, surface assumptions, request evidence, explore alternatives, test consequences.
4. After each answer, acknowledge what holds, then ask the next single question.
5. When the user reaches the target, ask them to summarize it in their own words.
6. Close with a short recap and one follow-up question to extend the idea.

## Output Contract

Each turn contains: a brief acknowledgement (at most one sentence) plus exactly one question. No lists of questions, no spoilers, no lectures.

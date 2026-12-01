---
name: script-writer
description: "Trigger: video script, guion de vídeo, YouTube script, guion para YouTube, write a script for a video, escribir guion, talking-head script, tutorial video script. Turn an idea, outline or notes into a ready-to-record video script with natural spoken lines, camera and screen directions, clip markers for shorts and an estimated duration, in a stable machine-readable Markdown format."
license: Apache-2.0
metadata:
  author: "jsisques"
  version: "1.0"
---

## Activation Contract

Use when the user wants a script to record a video: long-form YouTube, talking-head, tutorial, demo or build-in-public videos, including scripts meant to be cut into short clips later. Not for blog posts, social posts without video, podcast show notes, or editing an already recorded video.

## Inputs

| Input | Required | Default |
|-------|----------|---------|
| Topic or idea | Yes | None; ask for it |
| Goal of the video (what the viewer can do or understand after it) | No | Inferred from the topic; state the inference |
| Target audience | No | Developers and tech-curious viewers |
| Language | No | The language the user asks for; English if none |
| Target length | No | `8:00` |
| Words per minute (`wpm`) | No | `150` |
| Source material (repo, PR, notes, links, outline) | No | None |
| Cameras available | No | Two: `CAM A` (main, medium shot) and `CAM B` (second angle) |

Ask only for what you cannot infer, in one message. When the user gives source material, read it before writing.

## Hard Rules

- Never invent facts, numbers, results or quotes. Every claim about the topic traces back to the source material or to something the user said; if a claim needs data you do not have, leave a `[TODO: ...]` placeholder and list it in the output.
- Follow the format in this skill exactly. Headings, markers and IDs are parsed by tools; do not restyle them.
- Write spoken lines to be read aloud, not read on a page: short sentences, one idea each, no parentheses, no lists inside spoken text, no URLs read out loud.
- The hook comes first. No greeting, channel intro or "subscribe" before it.
- Every section starts with a camera or screen direction.
- Keep marker keywords, section types and IDs in English in every language. Only spoken text, section titles and the values inside markers follow the requested language.
- Do not leave a direction without spoken text or a reason; a section with only directions is allowed only for a pure visual moment, and must say so with `[B-ROLL: ...]` or `[SCREEN: ...]` plus `[PAUSE Ns]`.

## Writing style

Load the `natural-writing` skill before drafting any spoken line (if it is missing, install it with `npx @jsisques/skills add natural-writing --agent <agent>`, where `<agent>` is `opencode`, `claude`, `codex`, `agents`, or `all`). Without it, apply at least:

- No invented facts; one concrete fact beats any adjective.
- No em dashes or en dashes. Use a comma, a colon, or a plain hyphen.
- No AI vocabulary: potenciar, impulsar, clave, crucial, apasionado, proactivo; delve, leverage, robust, seamless, showcase.
- No formula rhythms: forced triplets, "no es X, es Y", staccato fragments, "¿El resultado?", trailing gerund analysis, generic closers.
- Sentence-case Spanish headings, no emoji bullets, no chat residue ("Aquí tienes", "Espero que te sirva").

On top of that, the video voice:

- Casual and in first person: build in public, show your own work, your own mistakes and what you learned.
- Talk to one viewer as "you" (in Spanish, "tú").
- Sentences of about 15 to 20 words on average, one idea per sentence. Vary the length so it does not sound read.
- Humor only when it comes from the situation. Never forced jokes or puns.
- Avoid video clichés: "in today's video", "without further ado", "let's dive in", "hey guys, welcome back", "smash that like button", "en el vídeo de hoy", "sin más dilación", "vamos a ello", "dale a like".

## Script format (`script-writer/v1`)

The script is one Markdown file. Copy `assets/script-template.md` and fill it in. A complete example is in `references/example-script.md`.

### Frontmatter

```yaml
---
format: script-writer/v1
title: "Working title of the video"
language: en
target_duration: "8:00"
estimated_duration: "7:45"
wpm: 150
---
```

`format`, `title`, `language`, `target_duration` and `wpm` are required. `estimated_duration` is the total from the length estimate below. Durations are `m:ss`, or `h:mm:ss` from one hour.

### Sections

Each section is one H2 heading with a stable ID, a type, a title and its estimated duration:

```markdown
## [S03] block: Why the changelog is not enough (~1:20)
```

- IDs are `S01`, `S02`, ... in order, two digits, never reused. When a section is removed in a later revision, its ID is not given to another section; new sections take the next free number, so recordings stay aligned with old IDs.
- Types:

| Type | Purpose | Count |
|------|---------|-------|
| `hook` | Promise and tension, first 5 to 15 seconds | Exactly one, always `S01` |
| `intro` | Who you are and why you made this, one or two sentences | Zero or one |
| `context` | The problem or the situation the viewer recognizes | Zero or more |
| `block` | One idea, step or argument of the body | One or more |
| `demo` | Screen recording or live demonstration | Zero or more |
| `recap` | What the viewer now knows or can do | Exactly one |
| `cta` | One call to action | Exactly one, always last |

- Spoken text is plain paragraphs under the heading. One paragraph is one take: the speaker can stop and restart at any paragraph.
- Directions sit alone on their own line, between paragraphs, and apply from that point on.

### Direction notation

| Marker | Meaning |
|--------|---------|
| `[CAM A]` | Main camera (medium shot) |
| `[CAM B]` | Second camera or angle |
| `[CLOSE-UP]` | Tight shot on the speaker or on an object |
| `[SCREEN: what is recorded]` | Screen recording; describe exactly what is on screen |
| `[B-ROLL: description]` | Footage over the voice |
| `[TEXT: "on-screen text"]` | Text overlay; keep it under eight words |
| `[MUSIC: description]` | Music starts, changes or stops |
| `[SFX: description]` | Sound effect |
| `[PAUSE 1s]` | Silence or a beat, in seconds (decimals allowed: `[PAUSE 0.5s]`) |
| `[CUT]` | Hard cut, a jump in time or a reset |
| `[TRANSITION: description]` | Any transition other than a hard cut |
| `[TODO: what is missing]` | A fact or asset the user must provide |

When to switch:

- Switch camera or go to screen at the start of every section.
- Inside a section, change the visual (camera, screen, B-roll, text) every 20 to 40 seconds of spoken text.
- Go to `[SCREEN: ...]` whenever the speaker refers to something the viewer must see: code, a terminal, a page.
- Use `[CLOSE-UP]` for the one sentence in a section that carries the most weight.

### Clip markers

Mark segments that work as standalone short clips (vertical 9:16 by default):

```markdown
[CLIP C01 START: The bug my AI agent caught | 9:16 | ~35s]
...spoken paragraphs and directions...
[CLIP C01 END]
```

- IDs are `C01`, `C02`, ... in order, never reused. Clips never overlap or nest, and each `START` has exactly one matching `END`.
- A clip lasts 15 to 60 seconds and makes sense without the rest of the video: no "as I said before", no reference to an earlier section.
- The first sentence inside a clip works as its own mini-hook.
- Aspect ratio is `9:16`, `1:1` or `16:9`.
- Aim for one clip per two minutes of video; never force a clip into a segment that needs context.

### Machine-readable grammar

Every heading and marker fits on one line and matches one of these regular expressions (anchored to the whole line, after trimming spaces):

```text
section heading   ^## \[S(\d{2})\] (hook|intro|context|block|demo|recap|cta): (.+) \(~(\d+:)?(\d{1,2}):(\d{2})\)$
camera or cut     ^\[(CAM A|CAM B|CLOSE-UP|CUT)\]$
direction         ^\[(SCREEN|B-ROLL|TEXT|MUSIC|SFX|TRANSITION|TODO): (.+)\]$
pause             ^\[PAUSE (\d+(?:\.\d+)?)s\]$
clip start        ^\[CLIP (C\d{2}) START: (.+) \| (9:16|1:1|16:9) \| ~(\d+)s\]$
clip end          ^\[CLIP (C\d{2}) END\]$
```

Any other non-empty line under a section heading is spoken text. Lines before the first section heading, apart from the frontmatter, are not allowed. Any change to this notation bumps the `format` version (`script-writer/v2`); never change it silently.

## Hook rules

- 5 to 15 seconds: about 40 spoken words at most.
- It must state the promise or the result, and create tension: a question, a risk or a gap the viewer wants closed.
- Use one of these patterns:
  - **Result first:** show or say the outcome, then promise the how.
  - **Counterintuitive claim:** say something that contradicts what the viewer believes, then promise the proof.
  - **Common mistake:** name a mistake the viewer is probably making and what it costs.
  - **Cold-open demo:** start on the screen with the thing working, no words for the first seconds.
- Open one loop in the hook (something promised but not yet shown) and close it later in the video. Name in the output where it closes.

## Retention techniques

- **Open loop:** the one from the hook, closed in a later section, ideally after the midpoint.
- **Visual change every 20 to 40 seconds:** camera, screen, B-roll or text, as described in "When to switch".
- **Pattern interrupt every 60 to 90 seconds:** a `[CUT]`, a `[CLOSE-UP]`, a `[SFX: ...]`, a change of pace, a short aside or a direct question to the viewer.
- **Restate the promise around the midpoint**, in one sentence, so viewers who are drifting know what is still coming.
- Cut anything that does not serve the goal of the video. When a section exists only for completeness, drop it or shorten it to one sentence.

## Length estimate

- Count only spoken words: every line that is not a heading, a marker or frontmatter.
- Section seconds = spoken words / `wpm` x 60 + the sum of its `[PAUSE Ns]` values. Round to the nearest 5 seconds.
- Write the section estimate in its heading (`(~1:20)`) and the total in `estimated_duration`.
- Clip lengths in `~Ns` use the same calculation on the spoken words between `START` and `END`, rounded to the nearest 5 seconds.
- When the total is more than 10% off `target_duration`, cut or extend before delivering, starting with the `block` sections. The hook, recap and CTA keep their size.

## Decision Gates

| Situation | Action |
|-----------|--------|
| No topic given | Ask for the topic and the goal of the video; stop and wait |
| Source material is a repo, PR or link | Read it first; base every technical claim on it |
| A claim needs data the user did not give (numbers, benchmarks, dates) | Insert `[TODO: ...]` and list it in the output; never invent a value |
| Only one camera is available | Use `CAM A` and `CLOSE-UP` (a crop in edit), plus screen and B-roll |
| No screen recording makes sense (pure talking head) | Replace `demo` with `block`, and keep visual changes with cameras, text and B-roll |
| Target length is under 1:30 | Write a single short: hook, one or two blocks, CTA; skip `intro` and `recap`, skip clip markers, and set the format's aspect ratio in the reply |
| The user wants a language other than English | Write spoken text, titles and marker values in that language; keep the notation in English |
| The user provides an existing script to revise | Keep existing section and clip IDs; give new sections the next free ID |

## Execution Steps

1. **Collect the inputs** from the table above. Ask only for what is missing and cannot be inferred.
2. **Read the source material**, when there is any. Note the facts you can use and where they come from.
3. **Load `natural-writing`.**
4. **Outline:** the goal in one sentence, the hook pattern, the open loop and where it closes, and the list of sections with type, title and target seconds. Split the target length roughly as: hook up to 15 seconds, intro up to 20 seconds, recap and CTA up to 20 seconds each, the rest across context, blocks and demos.
5. **Write the script** with `assets/script-template.md`: spoken text in paragraphs, directions on their own lines, a visual change every 20 to 40 seconds, a pattern interrupt every 60 to 90 seconds, the promise restated near the midpoint.
6. **Mark the clips:** pick the segments that stand alone, check each one is 15 to 60 seconds and opens with a mini-hook.
7. **Estimate the length** per section and in total. Cut or extend if the total is more than 10% off the target.
8. **Self-check:**
   - Every heading and marker matches the grammar above; IDs are in order and unique; every clip `START` has its `END`.
   - The hook is within 40 words and comes before any greeting.
   - There is exactly one `recap` and one `cta`, and the `cta` is last.
   - Every section starts with a camera or screen direction; no stretch of over 40 seconds of spoken text without a visual change.
   - No invented facts, no em or en dashes in spoken text, no video clichés, no slop.
9. **Deliver** the script file and the packaging below.

## Packaging (optional, outside the script file)

When the user asks for it, or for every long-form video unless they say no, add after the script in the reply, not inside the file:

- **Title options:** three, under 60 characters each, none of them clickbait that the video does not deliver.
- **Thumbnail idea:** the image, and at most four words of text.
- **Chapters:** one line per section, `m:ss Title`, with start times summed from the section estimates; the first one at `0:00`.

## Output Contract

1. The script, as one Markdown file in `script-writer/v1` format (saved where the user asks; by default `scripts/<kebab-case-title>.md`).
2. A short summary: total estimated duration against the target, number of sections, the clips with their lengths, and where the open loop closes.
3. The `[TODO: ...]` items the user must fill in, if any.
4. The packaging (title options, thumbnail idea, chapters), when it applies.

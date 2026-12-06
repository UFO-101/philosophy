# Handoff summary: views of consciousness project

Written on 6 December 2026 for a new Claude session picking this work up.

## What the user is doing

The user is working out their own taxonomy of positions on consciousness, in a Google Doc and a set of decision-tree diagrams. They began with their own labels and moved step by step to standard philosophical terms. They want opinionated content, not neutral surveys, and they push back when something is vague or "overly balanced".

## Where things live

**Google Doc "Philosophy attempt N"** (ID `1Ko9j2NL05hQmpTGFpCAVuNgKOhvBqbYT_QsxC2-cj5I`)

- **Tab 6** (`t.ntbrxwy9slvx`): the user's original, untouched.
- **Tab 6 (cleaned up)** (`t.ewucz9emff15`): a restructured copy made by Claude. It is behind the diagrams (see "Open items").
- The diagram image in that tab was rendered through mermaid.ink, a public service, because Docs only accepts images from public URLs.

**This repo** (https://github.com/UFO-101/philosophy)

- `diagrams/data.js`: all text for the questions, views and leaves. This is the authoritative record of every diagram's current wording.
- `diagrams/style.css`: all colours and fonts, shared by every diagram.
- `diagrams/render.js`: layout.
- `diagrams/build.js`: exports to `diagrams/svg/` (`node diagrams/build.js`).
- `diagrams/index.html`: shows all six.

## The decision tree (shared by all diagrams)

1. **Does the physical world exist, independent of my experience?** Boltzmann brains count as yes. No → **Idealism** (e.g. solipsism).
2. **Is experience fundamental, not just physical processes?** No → **Physicalism / materialism** (e.g. illusionism, identity theory).
3. **Is experience separate, a second kind of thing?** No → **Russellian monism** (e.g. panpsychism).
4. **Does it affect physics?** No → **Epiphenomenal consciousness**. Yes → **Interactionism** (e.g. Descartes, souls, quantum collapse).

## The six diagrams

1. Five views of consciousness (definitions and examples).
2. What is consciousness?
3. Why do people say "I am conscious"? (cause, and whether it is true)
4. How does each view explain our ability to say true things about consciousness? (arguments in green, objections in red)
5. Can AI be conscious, and how would we know?
6. When is a mind me, and is brain uploading death?

The "Test" lines in diagram 5 and all of diagram 6 are Claude's wording, not the user's, and are the least settled.

## Terminology decisions

- "Standard physical view" became **Physicalism**. The user's own answers under it are illusionist ("people have mistaken beliefs").
- The user's original "Panpsychism" was defined as consciousness having causal effects. That turned out to cover two different views, so it was split into **Interactionism** (separate, acts on physics, so physics is not causally closed) and **Russellian monism** (experience is the intrinsic nature of matter; panpsychism is one version).
- "Solipsism" was generalised to **Idealism** in the diagrams.
- Chalmers' types: A, B, C are kinds of materialism (no explanatory gap; gap in concepts only; gap closable in principle), D is interactionism, E is epiphenomenalism, F is Russellian monism.
- "Experience realism" in the doc means every view except physicalism.

## Main philosophical points reached

- **The meta-problem:** asking "why do people say 'I am conscious'?" separates what causes the statement from whether it is true. Physicalism, Russellian monism and epiphenomenalism give the same cause (brain mechanisms), so no behaviour can distinguish them.
- **Thin and thick meaning:** whether "I am conscious" is true depends on what the word claims, not on the speaker's theory. Thin: "there is something it is like to be me". Thick: "I have a non-physical inner something". Illusionists read it thick.
- **Russellian monism:** its claim is that brain state and experience are one thing under two descriptions, so experience causes the report. Objections: it is untestable, since it predicts what physicalism predicts; and it may only relabel "what matter is in itself" as "experience". It is supported by elimination, not evidence.
- **The shared premise:** all four non-physicalist views rest on "experience is known directly". Whether direct acquaintance counts as knowledge is what divides them from physicalism.
- **Epiphenomenalism:** it undermines itself, because experience cannot be why anyone believes it. Chalmers accepts the causal point but denies it makes the belief a coincidence, appealing to acquaintance.
- **Interactionism:** coherent, but it requires a gap in physics and none has been found.
- **Idealism:** logic survives on most versions; the "reasoning left ungrounded" objection bites hardest on solipsism.
- **Penrose:** he straddles physicalism and Russellian monism. His distinctive claim, non-computability via a Gödel argument, is a separate axis. The user had him removed from the diagram.
- **Functionalism versus substrate views:** this split inside physicalism decides the AI question and also cuts across the tree. Claude raised it; it has not been added anywhere.

## The user's own leanings

- **Does not like Russellian monism.** They found it hard to grasp, suspect it is wordplay, and consider its untestability an important objection.
- Thinks epiphenomenalism and interactionism are weak.
- Wanted physicalism's objection ("denies experience") kept short, and prefers "physics explains all we observe; Occam's razor" as its argument.
- Rejected a symmetric plus-and-minus format as treating the views as equally plausible.

## Open items

- **The cleaned-up tab is out of date:**
  - It still says "Solipsism" where the diagrams say Idealism.
  - It still has "Why do some people believe in experience realism?" where the diagrams use the "I am conscious" question.
  - It contains an older diagram image.
  - It has no sections for diagrams 4 and 6.
- The functionalism point is not yet in the AI section or diagram 5.
- A footnote fixing the thin meaning of "I am conscious" was offered for diagram 3 and not added.
- Only three of the six exported SVGs were viewed as images (1, 4 and 6), and `index.html` was not opened in a browser.

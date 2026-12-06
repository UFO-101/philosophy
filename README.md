# Philosophy

Notes and diagrams on views of consciousness.

## Diagrams

Six decision trees that share one structure: four yes/no questions leading to five views (idealism, physicalism, Russellian monism, epiphenomenal consciousness, interactionism). Each diagram asks a different question of the five views.

Open `diagrams/index.html` in a browser to see all six, or view the exported files in `diagrams/svg/`.

| File | What it controls |
|---|---|
| `diagrams/data.js` | All text: the questions, the views, and what each leaf says in each diagram |
| `diagrams/style.css` | All colours and fonts, for every diagram at once (light and dark mode) |
| `diagrams/render.js` | Layout: box sizes, spacing, arrows |
| `diagrams/build.js` | Exports standalone SVGs to `diagrams/svg/` |

`index.html` reads the three source files directly, so edits show up on reload. The files in `svg/` are snapshots: run `node diagrams/build.js` after any edit to refresh them (Node only, no dependencies).

To add a diagram, add an entry to `DIAGRAMS` in `data.js` with a `slug`, a `title` and one list of lines per view.

### 1. Five views of consciousness
![Five views of consciousness](diagrams/svg/1-five-views.svg)

### 2. What is consciousness?
![What is consciousness?](diagrams/svg/2-what-is-consciousness.svg)

### 3. Why do people say "I am conscious"?
![Why do people say "I am conscious"?](diagrams/svg/3-why-say-i-am-conscious.svg)

### 4. How does each view explain our ability to say true things about consciousness?
![Arguments and objections](diagrams/svg/4-saying-true-things.svg)

### 5. Can AI be conscious, and how would we know?
![Can AI be conscious?](diagrams/svg/5-can-ai-be-conscious.svg)

### 6. When is a mind me, and is brain uploading death?
![When is a mind me?](diagrams/svg/6-when-is-a-mind-me.svg)

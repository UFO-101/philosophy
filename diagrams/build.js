// Writes one standalone SVG per diagram into svg/, with style.css embedded.
// Usage: node build.js
const fs = require("fs");
const path = require("path");
const data = require("./data.js");
const { render } = require("./render.js");

const css = fs.readFileSync(path.join(__dirname, "style.css"), "utf8");
const out = path.join(__dirname, "svg");
fs.mkdirSync(out, { recursive: true });
for (const diagram of data.DIAGRAMS) {
  const { svg, warnings } = render(diagram, data, css);
  fs.writeFileSync(path.join(out, diagram.slug + ".svg"), svg + "\n");
  console.log("wrote svg/" + diagram.slug + ".svg");
  for (const w of warnings) console.warn("  warning: " + w);
}

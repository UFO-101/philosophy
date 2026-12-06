// Turns one entry of DIAGRAMS into an SVG string. Geometry lives here; colours and fonts live in style.css.
(function (root) {
  const G = {
    width: 780,          // overall width
    margin: 30,          // left/right margin
    gutter: 30,          // gap between the two columns
    rowGap: 58,          // vertical gap between rows
    lineH: 19,           // height of one text line inside a box
    boxPad: 11,          // padding above and below the text in a box
    titleSize: 22,       // diagram title font size (also set in style.css)
    titleLineH: 30,
    titleWrap: 52,       // wrap the diagram title after this many characters
    radius: 8,
    charW: 6.6,          // rough width of one character, used only for the overflow warning
  };
  const colW = (G.width - 2 * G.margin - G.gutter) / 2;
  const LX = G.margin, RX = G.margin + colW + G.gutter;
  const leftCx = LX + colW / 2, rightCx = RX + colW / 2, midCx = G.width / 2;

  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const norm = (line) => (typeof line === "string" ? { text: line } : line);
  const boxH = (nLines) => 2 * G.boxPad + G.lineH * (1 + nLines);

  function wrap(text, max) {
    const out = [];
    let cur = "";
    for (const word of text.split(" ")) {
      if (cur && (cur + " " + word).length > max) { out.push(cur); cur = word; }
      else cur = cur ? cur + " " + word : word;
    }
    if (cur) out.push(cur);
    return out;
  }

  function box(kind, x, y, w, h, title, lines, warnings) {
    const cx = x + w / 2;
    const top = y + (h - G.lineH * (1 + lines.length)) / 2; // centre the text block vertically
    let s = `<g class="${kind}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${G.radius}"/>`;
    s += `<text class="box-title" x="${cx}" y="${top + G.lineH / 2}">${esc(title)}</text>`;
    lines.map(norm).forEach((line, i) => {
      const ty = top + G.lineH * (i + 1.5);
      const tone = line.tone ? ` tone-${line.tone}` : "";
      const label = line.label ? `<tspan class="label">${esc(line.label)}</tspan> ` : "";
      s += `<text class="box-line${tone}" x="${cx}" y="${ty}">${label}${esc(line.text)}</text>`;
      const len = (line.label ? line.label.length + 1 : 0) + line.text.length;
      if (len * G.charW > w - 20) warnings.push(`"${title}": line may overflow: ${line.label || ""} ${line.text}`);
    });
    return s + "</g>";
  }

  function render(diagram, data, css) {
    const { QUESTIONS, VIEWS } = data;
    const warnings = [];
    const titleLines = wrap(diagram.title, G.titleWrap);
    let y = 24 + titleLines.length * G.titleLineH + 18;
    const leafLines = VIEWS.map((v) => diagram.leaves[v.id] || []);
    const leafH = boxH(Math.max(...leafLines.map((l) => l.length))); // all leaves share one height
    const qH = QUESTIONS.map((q) => boxH(q.lines.length));
    let body = "";
    const edge = (d) => `<path class="edge" d="${d}" marker-end="url(#arrowhead)"/>`;
    const label = (x, yy, t, anchor = "middle") => `<text class="edge-label" x="${x}" y="${yy}" text-anchor="${anchor}">${t}</text>`;

    // Row 0: the first question, centred.
    body += box("question", midCx - colW / 2, y, colW, qH[0], QUESTIONS[0].title, QUESTIONS[0].lines, warnings);
    let prevBottom = y + qH[0], prevNoX = midCx - 80, prevYesX = midCx + 80, first = true;
    y = prevBottom + G.rowGap;

    for (let r = 0; r < VIEWS.length - 1; r++) {
      const isLast = r === VIEWS.length - 2;
      const elbow = y - 26;
      // "No" branch: down, across to the left column, down into the leaf.
      body += edge(`M${prevNoX} ${prevBottom} V${elbow} H${leftCx} V${y - 6}`);
      body += label(first ? (prevNoX + leftCx) / 2 : LX + colW + G.gutter / 2, elbow - 7, "No");
      body += box("leaf", LX, y, colW, leafH, VIEWS[r].title, leafLines[r], warnings);
      // "Yes" branch: into the next question, or the final leaf.
      if (first) {
        body += edge(`M${prevYesX} ${prevBottom} V${elbow} H${rightCx} V${y - 6}`);
        body += label((prevYesX + rightCx) / 2, elbow - 7, "Yes");
      } else {
        body += edge(`M${prevYesX} ${prevBottom} V${y - 6}`);
        body += label(prevYesX + 12, (prevBottom + y) / 2 + 4, "Yes", "start");
      }
      let rightH;
      if (isLast) {
        rightH = leafH;
        body += box("leaf", RX, y, colW, leafH, VIEWS[r + 1].title, leafLines[r + 1], warnings);
      } else {
        rightH = qH[r + 1];
        body += box("question", RX, y, colW, rightH, QUESTIONS[r + 1].title, QUESTIONS[r + 1].lines, warnings);
      }
      prevBottom = y + rightH; prevNoX = RX + 60; prevYesX = rightCx + 90; first = false;
      y += Math.max(leafH, rightH) + G.rowGap;
    }
    const height = y - G.rowGap + 28;

    let svg = `<svg xmlns="http://www.w3.org/2000/svg" class="philosophy-diagram" viewBox="0 0 ${G.width} ${height}" width="${G.width}" role="img" aria-label="${esc(diagram.title)}">`;
    svg += `<title>${esc(diagram.title)}</title>`;
    if (css) svg += `<style>${css}</style>`;
    svg += `<defs><marker id="arrowhead" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="arrowhead" d="M2 1L8 5L2 9"/></marker></defs>`;
    svg += `<rect class="background" x="0" y="0" width="${G.width}" height="${height}" rx="12"/>`;
    titleLines.forEach((t, i) => { svg += `<text class="diagram-title" x="${midCx}" y="${24 + G.titleLineH * (i + 0.5)}">${esc(t)}</text>`; });
    svg += body + "</svg>";
    return { svg, warnings };
  }

  const api = { render, geometry: G };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.PhilosophyRender = api;
})(typeof globalThis !== "undefined" ? globalThis : this);

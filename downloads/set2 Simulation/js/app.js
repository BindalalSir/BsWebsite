// Builds the page from data/. You normally don't need to edit this to add questions.
const UI = {
  en: { next: "Next step", all: "Show all", again: "Start again" },
  np: { next: "अर्को चरण", all: "सबै देखाउनुहोस्", again: "फेरि सुरु गर्नुहोस्" }
};

// Create an element:  el("div", "class-name", "inner html")
function el(tag, cls = "", html = "") {
  const node = document.createElement(tag);
  node.className = cls;
  node.innerHTML = html;
  return node;
}

// Turn one content item (text, table or diagram) into HTML
function content(item, lang) {
  if (typeof item === "string") return item;
  if (item.diagram) return DIAGRAMS[item.diagram];
  if (item.table) {
    const rows = item.table.map((row, i) =>
      "<tr>" + row.map(c => i ? `<td>${c}</td>` : `<th>${c}</th>`).join("") + "</tr>");
    return `<div class="scroll"><table>${rows.join("")}</table></div>`;
  }
  return item[lang];
}

function drawMath(node) {
  if (window.renderMathInElement) {
    renderMathInElement(node, { delimiters: [{ left: "$", right: "$", display: false }], throwOnError: false });
  }
}

function badges(title, topic) {
  return `<div class="badges"><span>${title}</span><span>${topic}</span></div>`;
}

function questionCard(q, number) {
  const card = el("section", "card", badges("Question " + number, q.topic));
  const marks = q.parts.reduce((sum, p) => sum + p.marks, 0);
  card.append(el("span", "marks", marks + " marks"));
  card.append(el("p", "", q.intro.np), el("p", "", q.intro.en));
  (q.extra || []).forEach(x => card.append(el("div", "", content(x))));

  q.parts.forEach((p, i) => {
    const body = el("div", "", `<p>${p.np}</p><p>${p.en}</p>` +
      (p.diagram ? DIAGRAMS[p.diagram] : "") +
      `<div class="tag">[${p.marks}] <b>${p.level}</b></div>`);
    const row = el("div", "part", `<span class="label">(${"abcdefgh"[i]})</span>`);
    row.append(body);
    card.append(row);
  });
  return card;
}

function solutionCard(q, number, parts) {
  const card = el("section", "card solution", badges("Solution " + number, q.topic));
  const total = parts.reduce((sum, steps) => sum + steps.length, 0);
  let lang = "en";
  let shown = 1; // number of steps visible

  const tabs = el("div", "lang");
  const body = el("div", "body");
  const footer = el("div", "footer");
  card.append(tabs, body, footer);

  function button(parent, text, onClick, cls = "") {
    const b = el("button", cls, text);
    b.type = "button";
    b.onclick = onClick;
    parent.append(b);
  }

  function render() {
    tabs.innerHTML = body.innerHTML = footer.innerHTML = "";
    [["en", "English"], ["np", "नेपाली"]].forEach(([code, name]) =>
      button(tabs, name, () => { lang = code; render(); }, code === lang ? "on" : ""));

    let count = 0;
    parts.forEach((steps, i) => {
      if (count >= shown) return;
      const column = el("div");
      steps.forEach(step => {
        if (count++ < shown) column.append(el("div", "step", content(step, lang)));
      });
      const row = el("div", "part", `<span class="label">(${"abcdefgh"[i]})</span>`);
      row.append(column);
      body.append(row);
    });

    if (shown < total) {
      button(footer, UI[lang].next, () => { shown++; render(); });
      button(footer, UI[lang].all, () => { shown = total; render(); });
    } else {
      button(footer, UI[lang].again, () => { shown = 1; render(); });
    }
    footer.append(el("span", "count", `${shown} / ${total}`));
    drawMath(body);
  }

  render();
  return card;
}

QUESTIONS.forEach((q, index) => {
  const list = document.getElementById("list");
  const question = questionCard(q, index + 1);
  list.append(question);
  drawMath(question);

  if (!ANSWERS[q.id]) return; // no answer written yet

  const toggle = el("button", "toggle", "▸ Show solution");
  const solution = solutionCard(q, index + 1, ANSWERS[q.id]);
  solution.hidden = true;
  toggle.onclick = () => {
    solution.hidden = !solution.hidden;
    toggle.textContent = solution.hidden ? "▸ Show solution" : "▾ Hide solution";
  };
  list.append(toggle, solution);
});

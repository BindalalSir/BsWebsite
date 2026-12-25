// SVG drawings. Use one by its name: { diagram: "venn" }
const svg = (w, h, inner) => `<svg viewBox="0 0 ${w} ${h}" width="${w}">${inner}</svg>`;
const text = (x, y, t) => `<text x="${x}" y="${y}">${t}</text>`;
const line = d => `<path d="${d}"/>`;
const circle = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}"/>`;

// 4 rows x 6 columns of plots
let plots = "";
for (let i = 0; i < 24; i++) {
  const x = 42 + (i % 6) * 41, y = 126 - Math.floor(i / 6) * 41;
  plots += `<rect x="${x}" y="${y}" width="41" height="41"/>` + text(x + 20, y + 25, i + 1);
}

// Circle with a central angle and an inscribed angle
const angle = (top, a, b) => svg(150, 140,
  circle(75, 70, 46) + line(`M40 100L75 24L110 100L75 70Z`) +
  text(75, 17, top) + text(32, 112, a) + text(118, 112, b) + text(82, 68, "O"));

const DIAGRAMS = {
  venn: svg(230, 135, `<rect x="5" y="5" width="220" height="125"/>` +
    circle(90, 68, 46) + circle(140, 68, 46) +
    text(15, 20, "U") + text(50, 25, "M") + text(182, 25, "S") +
    text(66, 72, "300") + text(115, 72, "240") + text(164, 72, "480") + text(202, 122, "180")),

  solid: svg(180, 230, line("M70 80L95 10L120 80V205 M70 80V205 M95 10V80 M95 205H120") +
    `<ellipse cx="95" cy="80" rx="25" ry="7"/><ellipse cx="95" cy="205" rx="25" ry="7"/>` +
    text(112, 56, "24 cm") + text(40, 145, "30 cm") + text(108, 196, "7 cm")),

  parallelogram: svg(180, 125, line("M25 105H108L158 22H36Z M25 105L75 22 M36 22L108 105") +
    text(18, 118, "A") + text(112, 118, "B") + text(33, 16, "C") + text(75, 16, "E") + text(163, 16, "D")),

  triangles: svg(180, 140, line("M45 15H160L140 117H25Z M25 117L86 15L140 117 M36 60L160 15 M36 60L140 117") +
    text(40, 10, "P") + text(86, 10, "M") + text(165, 10, "S") + text(25, 63, "N") +
    text(20, 132, "Q") + text(145, 132, "R")),

  plots: svg(310, 190, `<rect x="42" y="3" width="262" height="164"/>` + plots +
    text(20, 90, "20 m") + text(175, 184, "32 m")),

  circle1: angle("R", "P", "Q"),
  circle2: angle("N", "L", "M"),

  // Q13: quadrilateral PQRS and triangle PQT
  quadrilateral: svg(210, 340, line("M30 320H180L157 22L30 320L33 170L167 156L180 320") +
    `<path d="M30 320L167 156 M33 170L157 22" stroke-dasharray="8 5"/><path d="M33 170L180 320" stroke-dasharray="2 4"/>` +
    text(22, 335, "P") + text(188, 335, "Q") + text(182, 158, "R") + text(20, 170, "S") + text(160, 16, "T")),

  // Q14: monkey and boy
  monkey: svg(200, 135, line("M45 10V120H146V111L45 10") +
    `<path d="M45 10H146 M45 111H146" stroke-dasharray="4 3"/>` +
    text(38, 14, "A") + text(153, 14, "E") + text(68, 23, "45°") + text(20, 64, "21.6 m") +
    text(38, 115, "P") + text(38, 126, "B") + text(152, 112, "D") + text(152, 126, "C") + text(175, 119, "1.6 m")),

  // Q16: probability tree
  tree: svg(330, 170, line("M15 86L90 39 M15 86L90 133 M100 39L170 16 M100 39L170 63 M100 133L170 110 M100 133L170 157") +
    text(95, 43, "W") + text(95, 137, "B") + text(50, 60, "6/10") + text(50, 107, "4/10") +
    [["5/9", 24, "4/9", 47], ["6/9", 118, "3/9", 141]].map(a => text(135, a[1], a[0]) + text(135, a[3], a[2])).join("") +
    [["W", "WW = 1/3", 20], ["B", "WB = 4/15", 67], ["W", "BW = 4/15", 114], ["B", "BB = 2/15", 161]]
      .map(a => text(179, a[2], a[0]) + text(233, a[2], a[1])).join(""))
};

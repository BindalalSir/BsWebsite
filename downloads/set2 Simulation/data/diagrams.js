// SVG drawings. Use one by its name: { diagram: "venn" }
const svg = (w, h, inner) => `<svg viewBox="0 0 ${w} ${h}" width="${w}">${inner}</svg>`;
const text = (x, y, t) => `<text x="${x}" y="${y}">${t}</text>`;
const line = d => `<path d="${d}"/>`;
const circle = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}"/>`;

// 4 rows x 7 columns of plots for the rectangular field
let plots = "";
for (let i = 0; i < 28; i++) {
  const x = 42 + (i % 7) * 37, y = 131 - Math.floor(i / 7) * 37;
  plots += `<rect x="${x}" y="${y}" width="37" height="37"/>` + text(x + 18, y + 23, i + 1);
}

// Circle with a central angle and an inscribed angle
const angle = (top, a, b) => svg(150, 140,
  circle(75, 70, 46) + line(`M40 100L75 24L110 100L75 70Z`) +
  text(75, 17, top) + text(32, 112, a) + text(118, 112, b) + text(82, 68, "O"));

const DIAGRAMS = {
  venn: svg(230, 135, `<rect x="5" y="5" width="220" height="125"/>` +
    circle(90, 68, 46) + circle(140, 68, 46) +
    text(15, 20, "U") + text(50, 25, "M") + text(182, 25, "S") +
    text(66, 72, "400") + text(115, 72, "200") + text(164, 72, "700") + text(202, 122, "200")),

  solid: svg(180, 230, line("M70 80L95 10L120 80V205 M70 80V205 M95 10V80 M95 205H120") +
    `<ellipse cx="95" cy="80" rx="25" ry="7"/><ellipse cx="95" cy="205" rx="25" ry="7"/>` +
    text(112, 56, "21 cm") + text(40, 145, "35 cm") + text(108, 196, "7 cm")),

  parallelogram: svg(180, 125, line("M25 105H108L158 22H36Z M25 105L75 22 M36 22L108 105") +
    text(18, 118, "P") + text(112, 118, "Q") + text(33, 16, "R") + text(75, 16, "T") + text(163, 16, "S")),

  triangles: svg(180, 140, line("M45 15H160L140 117H25Z M25 117L86 15L140 117 M36 60L160 15 M36 60L140 117") +
    text(40, 10, "A") + text(86, 10, "E") + text(165, 10, "D") + text(25, 63, "F") +
    text(20, 132, "B") + text(145, 132, "C")),

  plots: svg(310, 190, `<rect x="42" y="3" width="265" height="165"/>` + plots +
    text(20, 90, "18 m") + text(175, 184, "30 m")),

  circle1: angle("X", "A", "B"),
  circle2: angle("Y", "C", "D"),

  // Q13: quadrilateral ABCD and triangle ABE
  quadrilateral: svg(200, 340, line("M27 308H135L164 19L27 308L22 185L149 165L135 308") +
    `<path d="M27 308L149 165 M22 185L164 19" stroke-dasharray="8 5"/><path d="M22 185L135 308" stroke-dasharray="2 4"/>` +
    text(20, 322, "A") + text(140, 323, "B") + text(160, 170, "C") + text(12, 183, "D") + text(169, 15, "E")),

  // Q14: monkey and boy
  monkey: svg(200, 135, line("M45 10V120H146V111L45 10") +
    `<path d="M45 10H146 M45 111H146" stroke-dasharray="4 3"/>` +
    text(38, 14, "A") + text(153, 14, "E") + text(68, 23, "45°") + text(20, 64, "18.5 m") +
    text(38, 115, "P") + text(38, 126, "B") + text(152, 112, "D") + text(152, 126, "C") + text(175, 119, "1.5 m")),

  // Q16: probability tree
  tree: svg(330, 170, line("M15 86L90 39 M15 86L90 133 M100 39L170 16 M100 39L170 63 M100 133L170 110 M100 133L170 157") +
    text(95, 43, "B") + text(95, 137, "R") + text(50, 60, "5/12") + text(50, 107, "7/12") +
    [["4/11", 24, "7/11", 47], ["5/11", 118, "6/11", 141]].map(a => text(135, a[1], a[0]) + text(135, a[3], a[2])).join("") +
    [["B", "BB = 5/33", 20], ["R", "BR = 35/132", 67], ["B", "RB = 35/132", 114], ["R", "RR = 7/22", 161]]
      .map(a => text(179, a[2], a[0]) + text(233, a[2], a[1])).join(""))
};

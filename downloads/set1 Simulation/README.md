# Class 10 Maths Q&A

Open this folder in VS Code and double-click `index.html` (or use the Live Server extension).
Internet is needed for the maths symbols and Nepali font.

| File | What to edit there |
|---|---|
| data/questions.js | Questions |
| data/answers.js | Solutions, step by step |
| data/diagrams.js | Figures (SVG) |
| css/style.css | Colours and layout |
| js/app.js | Page behaviour |
| index.html | Page title and heading |

## Add a question
1. In `data/questions.js`, add this before the closing `];` (put a comma after the previous block):

       {
         id: "s2q17", topic: "Statistics",
         intro: { np: "नेपाली प्रश्न", en: "English question" },
         parts: [
           { marks: 1, level: "K", np: "...", en: "..." }
         ]
       }

2. In `data/answers.js`, add this before the closing `};` (comma after the previous one):

       s2q17: [
         [ r`$x = 5$` ]
       ]

Numbering, total marks and the step counter update automatically.
If the page goes blank, press F12 and read the Console: it is usually a missing comma or quote.

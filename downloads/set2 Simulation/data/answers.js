// ANSWERS, matched to questions by id.
// Each question = list of parts (a, b, c...). Each part = list of steps.
// A step is: "same in both languages"  OR  { en: "...", np: "..." }
//        OR  { diagram: "name" }       OR  { table: [[...header], [...row]] }
const ANSWERS = {
q1: [
  [r`$n(\overline{M\cup S}) = 200$`],
  [{ en: "Values are found in part (c): M only = 400, S only = 700.", np: "(c) बाट : गणित मात्र = 400, विज्ञान मात्र = 700 ।" }, { diagram: "venn" }],
  [r`$n(M)=2x,\quad n(S)=3x,\quad n(M\cap S)=200$`, r`$n(M\cup S)=1500-200=1300$`, r`$1300=2x+3x-200 \Rightarrow x=300$`, r`$n(M)=600,\quad n(S)=900,\quad 900-600=300$`, { en: "300 fewer students passed mathematics.", np: "गणित पास गर्ने 300 जना कम छन् ।" }],
  [r`$n_o(M)=600-200=400$`, r`$\dfrac{400}{1500}\times 100\% = 26.67\%$`]
],
q2: [
  [{ en: "4 times.", np: "4 पटक ।" }],
  [r`$CI = P\left[\left(1+\dfrac{R}{200}\right)^{2T}-1\right]$`, r`$= 50000\left[(1.025)^4-1\right]$`, r`$= \text{Rs } 5190.64$`],
  [r`$CI_{half}=50000[(1.025)^2-1]=\text{Rs }2531.25$`, r`$CI_{quarter}=50000[(1.0125)^4-1]=\text{Rs }2547.27$`, r`$2547.27-2531.25=\text{Rs }16.02$`]
],
q3: [
  [{ en: "R is the annual rate of depreciation.", np: "R ले वार्षिक मिश्र ह्रास दर जनाउँछ ।" }],
  [r`$79420=88000\left(1-\dfrac{R}{100}\right)^2$`, r`$\left(1-\dfrac{R}{100}\right)^2=0.9025=(0.95)^2$`, r`$\therefore R=5\%$`],
  [r`$P_3=88000\times(0.95)^3=\text{Rs }75449$`]
],
q4: [
  [{ en: "The selling rate, NRs 147.88 (the bank is selling).", np: "बिक्री दर रु. 147.88 (बैंकले डलर बेच्ने भएकाले) ।" }],
  [r`$12000\times147.88=\text{NRs }1774560$`],
  [{ en: "Revaluation: fewer rupees are now needed for 1 dollar, so the rupee is stronger.", np: "पुनर्मूल्यन भएको हो : 1 डलर किन्न अब कम रुपैयाँ लाग्छ, त्यसैले रुपैयाँ बलियो भयो ।" }, r`$\dfrac{147.88-147.17}{147.88}\times100\%\approx0.48\%$`]
],
q5: [
  [r`$LSA = 2al$`],
  [r`$h=\sqrt{l^2-(a/2)^2}=\sqrt{15^2-12^2}=9\,cm$`, r`$V=\dfrac13a^2h=\dfrac13\times576\times9=1728\,cm^3$`],
  [r`$a^2:2al=576:720=4:5$`]
],
q6: [
  [r`$TSA=\pi r(r+l)$`],
  [r`$V_{cyl}=\dfrac{22}{7}\times7^2\times35=5390\,cm^3$`, r`$V_{cone}=\dfrac13\times\dfrac{22}{7}\times7^2\times21=1078\,cm^3$`, r`$V=5390+1078=6468\,cm^3$`],
  [r`$\dfrac{5390}{1078}=5\text{ times}$`]
],
q7: [
  [r`$\text{Base area}=\dfrac{192}{3}=64\,m^2\Rightarrow a=8\,m$`, r`$\text{4 walls}=4ah=4\times8\times3=96\,m^2$`, r`$\text{Plaster area}=96-8=88\,m^2$`, r`$\text{Cost}=88\times210=\text{Rs }18480$`],
  [r`$\text{New rate}=210+70=\text{Rs }280$`, r`$\text{Increment}=88\times70=\text{Rs }6160$`]
],
q8: [
  [{ en: r`Geometric, since the common ratio $r=\frac{20}{10}=\frac{40}{20}=2$.`, np: r`गुणोत्तर अनुक्रम, किनकि समान अनुपात $r=\frac{20}{10}=\frac{40}{20}=2$ ।` }],
  [r`$S_{10}=\dfrac{a(r^{10}-1)}{r-1}=10(1024-1)=\text{Rs }10230$`],
  [r`$S_{12}=10(2^{12}-1)=\text{Rs }40950$`, { en: "Yes, because $40950>40000$.", np: "पुग्छ, किनकि $40950>40000$ ।" }]
],
q9: [
  [r`$x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$`],
  [r`$x(x-12)=540\Rightarrow x^2-12x-540=0$`, r`$(x-30)(x+18)=0\Rightarrow x=30\ (x>0)$`, { en: "Length = 30 m, breadth = 18 m.", np: "लम्बाइ = 30 मि., चौडाइ = 18 मि. ।" }],
  [{ en: "Along the length: 7 plots (2 m left). Along the breadth: 4 plots (2 m left).", np: "लम्बाइतिर 7 प्लट (2 मि. बाँकी), चौडाइतिर 4 प्लट (2 मि. बाँकी) ।" }, r`$7\times4=28\text{ plots}$`, { diagram: "plots" }]
],
q10: [
  [r`$=\dfrac{a(a-b)-b(a+b)}{(a+b)(a-b)}$`, r`$=\dfrac{a^2-2ab-b^2}{a^2-b^2}$`],
  [r`Let $3^x=y:\quad y^2-12y+27=0$`, r`$(y-9)(y-3)=0\Rightarrow y=9,\ 3$`, r`$3^x=3^2$ or $3^x=3^1$`, r`$\therefore x=2,\ 1$`]
],
q11: [
  [r`$\triangle PQR=\dfrac12 PQST$`],
  [{ en: "Construction: through Q draw QU ∥ PR, meeting line RS at U. Then PQUR is a parallelogram.", np: "रचना : Q बाट QU ∥ PR खिच्ने, जसले रेखा RS लाई U मा काट्छ । PQUR समानान्तर चतुर्भुज बन्छ ।" },
   { en: "1. △PQR = ½ PQUR (diagonal RQ bisects it).", np: "१. △PQR = ½ PQUR (विकर्ण RQ ले आधा गर्छ) ।" },
   { en: "2. PQUR = PQST (same base, same parallels).", np: "२. PQUR = PQST (एउटै आधार र एउटै समानान्तर रेखाबीच) ।" },
   r`$\therefore \triangle PQR=\dfrac12 PQST$`],
  [{ en: "1. △CDF = ½ ABCD (base CD, F on AB ∥ CD).", np: "१. △CDF = ½ ABCD (आधार CD, F, AB ∥ CD मा) ।" },
   { en: "2. △BCE = ½ ABCD (base BC, E on AD ∥ BC).", np: "२. △BCE = ½ ABCD (आधार BC, E, AD ∥ BC मा) ।" },
   { en: "3. So △ABE + △CDE = ABCD − △BCE = ½ ABCD.", np: "३. △ABE + △CDE = ABCD − △BCE = ½ ABCD ।" },
   r`$\therefore \triangle CDF=\triangle ABE+\triangle CDE$`]
],
q12: [
  [{ en: "An angle whose vertex is on the circle and whose arms are chords of the circle.", np: "शीर्षबिन्दु परिधिमा र भुजाहरू जीवा भएको कोणलाई परिधि कोण भनिन्छ ।" }],
  [r`$5x+10=2(2x+30)\Rightarrow x=50$`, { en: "So ∠AOB = 260° (reflex angle) and ∠AXB = 130°.", np: "∠AOB = 260° (बृहत् कोण) र ∠AXB = 130° हुन्छ ।" }],
  [{ en: "Draw two circles and measure both angles with a protractor.", np: "दुई वृत्त खिची प्रोट्याक्टरले दुवै कोण नाप्ने ।" }, { diagram: "circle1" }, { diagram: "circle2" },
   { table: [["Circle", "∠AOB", "∠AXB", "Result"], ["I (r = 3 cm)", "100°", "50°", "∠AOB = 2∠AXB"], ["II (r = 4 cm)", "120°", "60°", "∠COD = 2∠CYD"]] },
   { en: "Conclusion: the central angle is twice the inscribed angle on the same arc.", np: "निष्कर्ष : एउटै चापमा आधारित केन्द्रीय कोण परिधि कोणको दोब्बर हुन्छ ।" }]
],
q13: [
  [{ en: "1. Draw AB = 4.2 cm. Arcs of 4.8 cm from A and 6.5 cm from B meet at D.", np: "१. AB = 4.2 से.मि. खिच्ने । A बाट 4.8 र B बाट 6.5 से.मि. का चाप D मा काटिन्छन् ।" },
   { en: "2. Arcs of 5.6 cm from B and 5 cm from D meet at C. Join BC, CD, DA.", np: "२. B बाट 5.6 र D बाट 5 से.मि. का चाप C मा काटिन्छन् । BC, CD, DA जोड्ने ।" },
   { en: "3. Join AC. Through D draw DE ∥ AC, meeting BC produced at E.", np: "३. AC जोड्ने । D बाट DE ∥ AC खिच्ने, जसले BC को लम्ब्याइएको भागलाई E मा काट्छ ।" },
   { en: "4. Join AE. △ABE is the required triangle.", np: "४. AE जोड्ने । △ABE आवश्यक त्रिभुज भयो ।" },
   { diagram: "quadrilateral" }],
  [{ en: "△ACD = △ACE (same base AC, between AC ∥ DE). Adding △ABC to both gives ABCD = △ABE.", np: "△ACD = △ACE (एउटै आधार AC, AC ∥ DE बीच) । दुवैतिर △ABC जोड्दा ABCD = △ABE हुन्छ ।" }]
],
q14: [
  [r`$45^\circ$ (alternate angles)`],
  [r`$AP=18.5-1.5=17\,m$`],
  [r`$\tan45^\circ=\dfrac{17}{BC}\Rightarrow BC=17\,m$`],
  [r`$h=17\tan30^\circ=\dfrac{17}{\sqrt3}\approx9.81\,m$`, r`$17-9.81=7.19\,m$`, { en: "The monkey should go down about 7.19 m.", np: "बाँदर करिब 7.19 मि. तल जानुपर्छ ।" }]
],
q15: [
  [r`$30\text{-}45\quad(f=10)$`],
  [r`$L=30,\ f_1=10,\ f_0=6,\ f_2=7,\ h=15$`, r`$\text{Mode}=L+\dfrac{f_1-f_0}{2f_1-f_0-f_2}\times h$`, r`$=30+\dfrac47\times15\approx38.57$`],
  [{ table: [["Class", "m", "f", "fm"], ["0-15", "7.5", "2", "15"], ["15-30", "22.5", "6", "135"], ["30-45", "37.5", "10", "375"], ["45-60", "52.5", "7", "367.5"], ["60-75", "67.5", "5", "337.5"], ["Total", "", "30", "1230"]] },
   r`$\bar{x}=\dfrac{\sum fm}{N}=\dfrac{1230}{30}=41$`],
  [r`$\dfrac{2+6}{30}\times100\%=26.67\%$`]
],
q16: [
  [r`$P(A\cap B)=P(A)\times P(B)$`],
  [{ en: "B = black, R = red", np: "B = कालो, R = रातो" }, { diagram: "tree" }],
  [r`$P(BB)=\dfrac{5}{12}\times\dfrac{4}{11}=\dfrac{5}{33}$`],
  [r`$P(RR)=\dfrac{7}{12}\times\dfrac{6}{11}=\dfrac{7}{22}$`, r`$\dfrac{7}{22}-\dfrac{5}{33}=\dfrac16$`, { en: "P(both red) is more by 1/6.", np: "दुवै रातो पर्ने सम्भाव्यता 1/6 ले बढी छ ।" }]
]
};

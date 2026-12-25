// SET 2 ANSWERS, matched to questions by id.
const ANSWERS = {
s2q1: [
  [r`$n(\overline{M\cup S})=180$`],
  [{ en: "From part (c): M only = 300, S only = 480.", np: "(c) बाट : गणित मात्र = 300, विज्ञान मात्र = 480 ।" }, { diagram: "venn" }],
  [r`$n(M)=3x,\quad n(S)=4x,\quad n(M\cap S)=240$`, r`$n(M\cup S)=1200-180=1020$`, r`$1020=3x+4x-240\Rightarrow x=180$`, r`$n(M)=540,\quad n(S)=720,\quad 720-540=180$`, { en: "180 fewer students passed mathematics.", np: "गणित पास गर्ने 180 जना कम छन् ।" }],
  [r`$n_o(M)=540-240=300$`, r`$\dfrac{300}{1200}\times100\%=25\%$`]
],
s2q2: [
  [{ en: "8 times.", np: "8 पटक ।" }],
  [r`$CI=P\left[\left(1+\dfrac{R}{200}\right)^{2T}-1\right]$`, r`$=80000[(1.05)^4-1]$`, r`$=\text{Rs }17240.50$`],
  [r`$CI_{half}=80000[(1.05)^2-1]=\text{Rs }8200$`, r`$CI_{quarter}=80000[(1.025)^4-1]=\text{Rs }8305.03$`, r`$8305.03-8200=\text{Rs }105.03$`]
],
s2q3: [
  [{ en: "P is the original price.", np: "P ले सुरुको मूल्य जनाउँछ ।" }],
  [r`$202500=250000\left(1-\dfrac{R}{100}\right)^2$`, r`$\left(1-\dfrac{R}{100}\right)^2=0.81=(0.9)^2$`, r`$\therefore R=10\%$`],
  [r`$P_3=250000\times(0.9)^3=\text{Rs }182250$`]
],
s2q4: [
  [{ en: "The selling rate, NRs 145.80.", np: "बिक्री दर रु. 145.80 ।" }],
  [r`$5000\times145.80=\text{NRs }729000$`],
  [{ en: "Devaluation: more rupees are now needed for 1 dollar, so the rupee is weaker.", np: "अवमूल्यन भएको हो : 1 डलर किन्न अब बढी रुपैयाँ लाग्छ, त्यसैले रुपैयाँ कमजोर भयो ।" }, r`$\dfrac{147.26-145.80}{145.80}\times100\%\approx1.00\%$`]
],
s2q5: [
  [r`$LSA=2al$`],
  [r`$h=\sqrt{13^2-5^2}=12\,cm$`, r`$V=\dfrac13\times10^2\times12=400\,cm^3$`],
  [r`$a^2:2al=100:260=5:13$`]
],
s2q6: [
  [r`$CSA=\pi rl$`],
  [r`$V_{cyl}=\dfrac{22}{7}\times7^2\times30=4620\,cm^3$`, r`$V_{cone}=\dfrac13\times\dfrac{22}{7}\times7^2\times24=1232\,cm^3$`, r`$V=4620+1232=5852\,cm^3$`],
  [r`$\dfrac{4620}{1232}=3.75\text{ times}$`]
],
s2q7: [
  [r`$\text{Base area}=\dfrac{300}{3}=100\,m^2\Rightarrow a=10\,m$`, r`$\text{4 walls}=4\times10\times3=120\,m^2$`, r`$\text{Plaster area}=120-10=110\,m^2$`, r`$\text{Cost}=110\times240=\text{Rs }26400$`],
  [r`$\text{New rate}=240+60=\text{Rs }300$`, r`$\text{Increment}=110\times60=\text{Rs }6600$`]
],
s2q8: [
  [{ en: "Geometric, since the common ratio is 3.", np: "गुणोत्तर अनुक्रम, किनकि समान अनुपात 3 छ ।" }],
  [r`$S_8=\dfrac{5(3^8-1)}{3-1}=\text{Rs }16400$`],
  [r`$S_{10}=\dfrac{5(3^{10}-1)}{2}=\text{Rs }147620$`, { en: "Yes, because $147620>100000$.", np: "पुग्छ, किनकि $147620>100000$ ।" }]
],
s2q9: [
  [r`$x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$`],
  [r`$x(x-12)=640\Rightarrow x^2-12x-640=0$`, r`$(x-32)(x+20)=0\Rightarrow x=32\ (x>0)$`, { en: "Length = 32 m, breadth = 20 m.", np: "लम्बाइ = 32 मि., चौडाइ = 20 मि. ।" }],
  [{ en: "Along the length: 6 pieces (2 m left). Along the breadth: 4 pieces.", np: "लम्बाइतिर 6 टुक्रा (2 मि. बाँकी), चौडाइतिर 4 टुक्रा ।" }, r`$6\times4=24$`, { diagram: "plots" }]
],
s2q10: [
  [r`$=\dfrac{x(x+y)-y(x-y)}{(x-y)(x+y)}$`, r`$=\dfrac{x^2+y^2}{x^2-y^2}$`],
  [r`Let $2^x=a:\quad a^2-10a+16=0$`, r`$(a-8)(a-2)=0\Rightarrow a=8,\ 2$`, r`$2^x=2^3$ or $2^x=2^1$`, r`$\therefore x=3,\ 1$`]
],
s2q11: [
  [r`$\triangle ABC=\dfrac12 ABDE$`],
  [{ en: "Construction: through B draw BF ∥ AC, meeting line CD at F. Then ABFC is a parallelogram.", np: "रचना : B बाट BF ∥ AC खिच्ने, जसले रेखा CD लाई F मा काट्छ । ABFC समानान्तर चतुर्भुज बन्छ ।" },
   { en: "1. △ABC = ½ ABFC (diagonal BC bisects it).", np: "१. △ABC = ½ ABFC (विकर्ण BC ले आधा गर्छ) ।" },
   { en: "2. ABFC = ABDE (same base, same parallels).", np: "२. ABFC = ABDE (एउटै आधार र एउटै समानान्तर रेखाबीच) ।" },
   r`$\therefore\triangle ABC=\dfrac12 ABDE$`],
  [{ en: "1. △RSN = ½ PQRS (base RS, N on PQ ∥ RS).", np: "१. △RSN = ½ PQRS (आधार RS, N, PQ ∥ RS मा) ।" },
   { en: "2. △QRM = ½ PQRS (base QR, M on PS ∥ QR).", np: "२. △QRM = ½ PQRS (आधार QR, M, PS ∥ QR मा) ।" },
   { en: "3. So △PQM + △RSM = PQRS − △QRM = ½ PQRS.", np: "३. △PQM + △RSM = PQRS − △QRM = ½ PQRS ।" },
   r`$\therefore\triangle RSN=\triangle PQM+\triangle RSM$`]
],
s2q12: [
  [{ en: "An angle whose vertex is at the centre and whose arms are radii.", np: "शीर्षबिन्दु केन्द्रमा र भुजाहरू अर्धव्यास भएको कोणलाई केन्द्रीय कोण भनिन्छ ।" }],
  [r`$6x+20=2(2x+30)\Rightarrow x=20$`, { en: "So ∠POQ = 140° and ∠PRQ = 70°.", np: "∠POQ = 140° र ∠PRQ = 70° हुन्छ ।" }],
  [{ en: "Draw two circles and measure both angles with a protractor.", np: "दुई वृत्त खिची प्रोट्याक्टरले दुवै कोण नाप्ने ।" }, { diagram: "circle1" }, { diagram: "circle2" },
   { table: [["Circle", "Central", "Inscribed", "Result"], ["I (r = 3.5 cm)", "∠POQ = 90°", "∠PRQ = 45°", "∠POQ = 2∠PRQ"], ["II (r = 4 cm)", "∠LOM = 130°", "∠LNM = 65°", "∠LOM = 2∠LNM"]] },
   { en: "Conclusion: the central angle is twice the inscribed angle on the same arc.", np: "निष्कर्ष : एउटै चापमा आधारित केन्द्रीय कोण परिधि कोणको दोब्बर हुन्छ ।" }]
],
s2q13: [
  [{ en: "1. Draw PQ = 5 cm. Arcs of 5 cm from P and 7 cm from Q meet at S.", np: "१. PQ = 5 से.मि. खिच्ने । P बाट 5 र Q बाट 7 से.मि. का चाप S मा काटिन्छन् ।" },
   { en: "2. Arcs of 5.5 cm from Q and 4.5 cm from S meet at R. Join QR, RS, SP.", np: "२. Q बाट 5.5 र S बाट 4.5 से.मि. का चाप R मा काटिन्छन् । QR, RS, SP जोड्ने ।" },
   { en: "3. Join PR. Through S draw ST ∥ PR, meeting QR produced at T.", np: "३. PR जोड्ने । S बाट ST ∥ PR खिच्ने, जसले QR को लम्ब्याइएको भागलाई T मा काट्छ ।" },
   { en: "4. Join PT. △PQT is the required triangle.", np: "४. PT जोड्ने । △PQT आवश्यक त्रिभुज भयो ।" },
   { diagram: "quadrilateral" }],
  [{ en: "△PRS = △PRT (same base PR, between PR ∥ ST). Adding △PQR to both gives PQRS = △PQT.", np: "△PRS = △PRT (एउटै आधार PR, PR ∥ ST बीच) । दुवैतिर △PQR जोड्दा PQRS = △PQT हुन्छ ।" }]
],
s2q14: [
  [r`$45^\circ$ (alternate angles)`],
  [r`$AP=21.6-1.6=20\,m$`],
  [r`$\tan45^\circ=\dfrac{20}{BC}\Rightarrow BC=20\,m$`],
  [r`$h=20\tan60^\circ=20\sqrt3\approx34.64\,m$`, r`$34.64-20=14.64\,m$`, { en: "The bird should go up about 14.64 m.", np: "चरा करिब 14.64 मि. माथि जानुपर्छ ।" }]
],
s2q15: [
  [r`$40\text{-}60\quad(f=14)$`],
  [r`$L=40,\ f_1=14,\ f_0=8,\ f_2=9,\ h=20$`, r`$\text{Mode}=L+\dfrac{f_1-f_0}{2f_1-f_0-f_2}\times h$`, r`$=40+\dfrac{6}{11}\times20\approx50.91$`],
  [{ table: [["Class", "m", "f", "fm"], ["0-20", "10", "4", "40"], ["20-40", "30", "8", "240"], ["40-60", "50", "14", "700"], ["60-80", "70", "9", "630"], ["80-100", "90", "5", "450"], ["Total", "", "40", "2060"]] },
   r`$\bar{x}=\dfrac{\sum fm}{N}=\dfrac{2060}{40}=51.5$`],
  [r`$\dfrac{4+8}{40}\times100\%=30\%$`]
],
s2q16: [
  [r`$P(A\cap B)=P(A)\times P(B)$`],
  [{ en: "W = white, B = blue", np: "W = सेतो, B = निलो" }, { diagram: "tree" }],
  [r`$P(WW)=\dfrac{6}{10}\times\dfrac{5}{9}=\dfrac13$`],
  [r`$P(BB)=\dfrac{4}{10}\times\dfrac{3}{9}=\dfrac{2}{15}$`, r`$\dfrac13-\dfrac{2}{15}=\dfrac15$`, { en: "P(both blue) is less by 1/5.", np: "दुवै निलो पर्ने सम्भाव्यता 1/5 ले कम छ ।" }]
]
};

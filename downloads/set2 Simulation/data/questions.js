// QUESTIONS. Copy one { ... } block to add a new one, and give it a new id.
// Maths goes between $ signs. r`...` lets you type \frac with a single backslash.
// level: K, U, A or H.  Total marks are added up automatically.
const r = String.raw; // also used by answers.js

const QUESTIONS = [
{
  id: "q1", topic: "Set",
  intro: {
    np: "एसईईमा सहभागी 1500 जना विद्यार्थीमा सर्वेक्षण गरियो । गणितमा पास हुने र विज्ञानमा पास हुने विद्यार्थीको अनुपात 2:3 छ । 200 जना विद्यार्थीले दुवै विषय पास गरेका छन् । 200 जना विद्यार्थीले कुनै पनि विषय पास गरेका छैनन् ।",
    en: "In a survey of 1500 students appearing in SEE, the ratio of students who passed mathematics and science is 2:3. 200 students passed both subjects and 200 students passed none of these subjects."
  },
  parts: [
    { marks: 1, level: "K", np: "दुवै विषय पास नगर्ने विद्यार्थीको सङ्ख्यालाई समूह सङ्केतमा लेख्नुहोस् ।", en: "Write the cardinality notation of the set of students who passed neither subject." },
    { marks: 1, level: "U", np: "माथिको जानकारीलाई भेनचित्रमा देखाउनुहोस् ।", en: "Represent the above information in a Venn diagram." },
    { marks: 3, level: "A", np: "विज्ञान विषय पास गर्ने विद्यार्थीभन्दा गणित विषय पास गर्ने विद्यार्थी कति कम वा बढी छन् ?", en: "How many more or fewer students passed mathematics than science?" },
    { marks: 1, level: "H", np: "गणित विषय मात्र पास गर्ने विद्यार्थीको प्रतिशत पत्ता लगाउनुहोस् ।", en: "Find the percentage of students who passed mathematics only." }
  ]
},
{
  id: "q2", topic: "Arithmetic",
  intro: {
    np: "संगीतले एउटा सहकारी संस्थामा दुई वर्षका लागि रु 50,000 जम्मा गरे । उक्त संस्थाले वार्षिक 5% को दरमा अर्धवार्षिक चक्रीय ब्याज दिन्छ ।",
    en: "Sangeet deposited Rs 50,000 in a cooperative for 2 years, which gives semi-annual compound interest at 5% per annum."
  },
  parts: [
    { marks: 1, level: "K", np: "त्रैमासिक चक्रीय ब्याज अनुसार एक वर्षमा कति पटक ब्याज हिसाब गरिन्छ ?", en: "How many times is quarterly compound interest calculated in one year?" },
    { marks: 2, level: "U", np: "सङ्गीतले दुई वर्षको अन्त्यमा जम्मा कति अर्धवार्षिक ब्याज पाउँछन् ?", en: "How much semi-annual compound interest will Sangeet receive at the end of 2 years?" },
    { marks: 2, level: "A", np: "पहिलो वर्षको अर्धवार्षिक चक्रीय ब्याजभन्दा त्रैमासिक चक्रीय ब्याज कतिले बढी हुन्छ ?", en: "By how much is the quarterly compound interest more than the semi-annual compound interest of the first year?" }
  ]
},
{
  id: "q3", topic: "Arithmetic",
  intro: {
    np: "एक जना मानिसले रु. 88,000 मा कम्प्युटर किने । दुई वर्षपछि उनले त्यो कम्प्युटर रु. 79,420 मा बिक्री गरे ।",
    en: "A man bought a computer for Rs 88,000 and after using it for 2 years sold it for Rs 79,420."
  },
  parts: [
    { marks: 1, level: "K", np: r`$P_T = P\left(1-\frac{R}{100}\right)^T$ मा R ले के जनाउँछ ?`, en: r`In $P_T = P\left(1-\frac{R}{100}\right)^T$, what does R denote?` },
    { marks: 2, level: "U", np: "कम्प्युटरको मूल्य कति दरले घटेको रहेछ ?", en: "At what rate did the value of the computer depreciate?" },
    { marks: 1, level: "A", np: "उक्त कम्प्युटरको तीन वर्षपछिको मूल्य कति होला ?", en: "What will be the price of the computer after three years?" }
  ]
},
{
  id: "q4", topic: "Arithmetic",
  intro: {
    np: "नेपाल राष्ट्र बैंकले कुनै दिनमा अमेरिकी डलरको खरिद दर रु. 147.28 र बिक्री दर 147.88 कायम गरेको थियो । गगनशिलालाई विदेश भ्रमणका लागि 12,000 अमेरिकी डलर आवश्यक छ ।",
    en: "On a day, Nepal Rastra Bank fixed the buying rate of US dollar at NRs 147.28 and the selling rate at NRs 147.88. Gaganshila needs US $12,000 for foreign travel."
  },
  parts: [
    { marks: 1, level: "K", np: "गगनशिलाले बैंकबाट अमेरिकी डलर खरिद गर्दा कुन विनिमय दर प्रयोग हुन्छ ?", en: "Which exchange rate applies when Gaganshila buys US dollars from the bank?" },
    { marks: 2, level: "U", np: "12,000 अमेरिकी डलर खरिद गर्न कति नेपाली रुपैयाँ आवश्यक पर्छ ?", en: "How many Nepali rupees are needed to buy US $12,000?" },
    { marks: 1, level: "H", np: "यदि डलरको बिक्री दर रु. 147.88 बाट घटेर रु. 147.17 पुग्यो भने नेपाली रुपैयाँको पुनर्मूल्यन वा अवमूल्यन के भएको हो ? कारणसहित लेख्नुहोस् ।", en: "If the selling rate decreases from NRs 147.88 to NRs 147.17, has the Nepali rupee been revalued or devalued? Give reason." }
  ]
},
{
  id: "q5", topic: "Mensuration",
  intro: {
    np: "एउटा वर्ग आधार भएको पिरामिडमा छड्के उचाइ 15 से.मि. र आधार भुजा 24 से.मि. दिइएका छन् ।",
    en: "In a square based pyramid, the slant height is 15 cm and the side of the base is 24 cm."
  },
  parts: [
    { marks: 1, level: "K", np: "पिरामिडको त्रिभुजाकार सतहको जम्मा क्षेत्रफल पत्ता लगाउने सूत्र लेख्नुहोस् ।", en: "Write the formula for the total area of the triangular surfaces." },
    { marks: 2, level: "U", np: "पिरामिडको आयतन पत्ता लगाउनुहोस् ।", en: "Find the volume of the pyramid." },
    { marks: 1, level: "A", np: "आधारको क्षेत्रफल र त्रिभुजाकार सतहहरूको क्षेत्रफललाई अनुपातमा तुलना गर्नुहोस् ।", en: "Compare the area of the base and of the triangular surfaces in ratio." }
  ]
},
{
  id: "q6", topic: "Mensuration",
  intro: {
    np: "चित्रमा सोली र बेलना मिली बनेको धातुको ठोस वस्तु दिइएको छ । बेलना र सोलीको आधारको अर्धव्यास बराबर छन् । बेलनाको उचाइ 35 से.मि., सोलीको उचाइ 21 से.मि. र सोलीको आधारको अर्धव्यास 7 से.मि. छन् ।",
    en: "A metallic solid made of a cone and a cylinder of equal base radii is given. The cylinder is 35 cm high, the cone is 21 cm high and the base radius of the cone is 7 cm."
  },
  extra: [{ diagram: "solid" }],
  parts: [
    { marks: 1, level: "K", np: "सोलीको आधारको अर्धव्यास र छड्के उचाइ दिइएको छ । यसको पूरा सतहको क्षेत्रफल पत्ता लगाउने सूत्र लेख्नुहोस् ।", en: "Given the base radius and slant height of a cone, write the formula for its total surface area." },
    { marks: 2, level: "U", np: "उक्त ठोस वस्तुको आयतन पत्ता लगाउनुहोस् ।", en: "Find the volume of the solid." },
    { marks: 1, level: "A", np: "बेलनाकार भागको आयतन सोली भागको आयतनभन्दा कति गुणा बढी छ ?", en: "How many times is the volume of the cylindrical part that of the conical part?" }
  ]
},
{
  id: "q7", topic: "Mensuration",
  intro: {
    np: "एउटा वर्गाकार आधार भएको कोठाको आयतन र उचाइ क्रमशः 192 घन मि. र 3 मि. छन् । उक्त कोठामा एउटा ढोका र दुईओटा झ्यालले ओगटेको क्षेत्रफल 8 वर्ग मि. छ ।",
    en: r`The volume and height of a square-based room are $192\,m^3$ and 3 m. A door and two windows occupy $8\,m^2$.`
  },
  parts: [
    { marks: 3, level: "A", np: "प्रति वर्ग मिटर रु. 210 का दरले चार भित्तामा प्लास्टर गर्दा जम्मा कति खर्च लाग्छ ?", en: "What is the total cost of plastering the four walls at Rs 210 per square metre?" },
    { marks: 2, level: "H", np: "प्रति वर्ग मिटर प्लास्टर गर्ने दर एक तिहाइले बढ्यो भने जम्मा खर्च कतिले बढ्छ ?", en: "If the rate is increased by one-third, what is the increment in the total cost?" }
  ]
},
{
  id: "q8", topic: "Algebra",
  intro: {
    np: "शिशिरले छोराहरूको खुत्रुकेमा अघिल्लो दिनको दोब्बर हुने गरी रकम जम्मा गर्छन् । पहिलो पाँच दिनमा जम्मा गरेको रकम तालिकामा देखाइएको छ ।",
    en: "Shishir deposits money in his sons' piggy bank, each day double the previous day. The table shows the first five days."
  },
  extra: [{ table: [["Day (दिन)", "1st", "2nd", "3rd", "4th", "5th"], ["Deposit (रकम)", "Rs 10", "Rs 20", "Rs 40", "Rs 80", "Rs 160"]] }],
  parts: [
    { marks: 1, level: "K", np: "जम्मा गरेको रकमबाट बनेको अनुक्रम समानान्तरीय वा गुणोत्तर कुन हो ?", en: "Is the sequence formed arithmetic or geometric?" },
    { marks: 2, level: "U", np: "यही क्रममा रकम जम्मा गर्दै जाँदा 10 औँ दिनसम्म खुत्रुकेमा कति रकम जम्मा हुन्छ ?", en: "How much money will be deposited by the 10th day?" },
    { marks: 2, level: "H", np: "रु. 40,000 पुर्‍याउन 10 औँ दिनपछि थप 2 दिन पुग्ला ? कारणसहित लेख्नुहोस् ।", en: "Would 2 extra days after the 10th day be enough to collect Rs 40,000? Give reason." }
  ]
},
{
  id: "q9", topic: "Algebra",
  intro: {
    np: "एउटा आयताकार खेतको क्षेत्रफल 540 वर्ग मि. छ । यसको चौडाइ लम्बाइभन्दा 12 मि. कम छ ।",
    en: r`The area of a rectangular field is $540\,m^2$ and its breadth is 12 m less than its length.`
  },
  parts: [
    { marks: 1, level: "K", np: r`वर्ग समीकरण $ax^2+bx+c=0, (a \ne 0)$ मा x का मूल लेख्नुहोस् ।`, en: r`State the roots of $ax^2+bx+c=0, a \ne 0$.` },
    { marks: 2, level: "U", np: "खेतको लम्बाइ र चौडाइ पत्ता लगाउनुहोस् ।", en: "Find the length and breadth of the field." },
    { marks: 2, level: "A", np: "उक्त खेतमा 4 मि. × 4 मि. नापका बढीमा कतिओटा वर्गाकार प्लट बनाउन सकिन्छ ? चित्रमा देखाउनुहोस् ।", en: "What is the maximum number of 4 m × 4 m square plots that can be made? Present it in a diagram." }
  ]
},
{
  id: "q10", topic: "Algebra",
  intro: { np: "तलका प्रश्नहरू हल गर्नुहोस् ।", en: "Solve the following." },
  parts: [
    { marks: 2, level: "U", np: r`सरल गर्नुहोस् : $\dfrac{a}{a+b}-\dfrac{b}{a-b}$`, en: r`Simplify: $\dfrac{a}{a+b}-\dfrac{b}{a-b}$` },
    { marks: 3, level: "A", np: r`हल गर्नुहोस् : $9^x-12\times 3^x+27=0$`, en: r`Solve: $9^x-12\times 3^x+27=0$` }
  ]
},
{
  id: "q11", topic: "Geometry",
  intro: { np: "तलका प्रश्नहरूको उत्तर दिनुहोस् ।", en: "Answer the following." },
  parts: [
    { marks: 1, level: "K", diagram: "parallelogram", np: "△PQR र समानान्तर चतुर्भुज PQST को क्षेत्रफलबीचको सम्बन्ध लेख्नुहोस् ।", en: "△PQR and parallelogram PQST stand on base PQ between parallels PQ and RS. Write the relation between their areas." },
    { marks: 2, level: "H", np: "त्रिभुज PQR र समानान्तर चतुर्भुज PQST बीचको सम्बन्धलाई सैद्धान्तिक रूपमा प्रमाणित गर्नुहोस् ।", en: "Prove theoretically the relationship between triangle PQR and parallelogram PQST." },
    { marks: 2, level: "A", diagram: "triangles", np: "ABCD एउटा समानान्तर चतुर्भुज हो । E र F क्रमशः भुजा AD र AB मा पर्ने बिन्दु हुन् । △CDF = △ABE + △CDE हुन्छ भनी प्रमाणित गर्नुहोस् ।", en: "ABCD is a parallelogram and E, F are points on AD and AB. Prove that △CDF = △ABE + △CDE." }
  ]
},
{
  id: "q12", topic: "Geometry",
  intro: {
    np: "केन्द्रबिन्दु O भएको वृत्तमा केन्द्रीय कोण ∠AOB र परिधि कोण ∠AXB एउटै चाप AB मा आधारित छन् ।",
    en: "In a circle with centre O, central angle ∠AOB and inscribed angle ∠AXB stand on the same arc AB."
  },
  parts: [
    { marks: 1, level: "K", np: "परिधि कोणलाई परिभाषित गर्नुहोस् ।", en: "Define an inscribed angle." },
    { marks: 1, level: "U", np: "यदि ∠AOB = (5x+10)° र ∠AXB = (2x+30)° भए x को मान पत्ता लगाउनुहोस् ।", en: "If ∠AOB = (5x+10)° and ∠AXB = (2x+30)°, find x." },
    { marks: 2, level: "A", np: "∠AOB र ∠AXB बीचको सम्बन्ध प्रयोगात्मक रूपमा परीक्षण गर्नुहोस् । कम्तीमा 3 से.मि. अर्धव्यास भएका दुई वृत्त आवश्यक छन् ।", en: "Verify experimentally the relation between ∠AOB and ∠AXB using two circles of radius at least 3 cm." }
  ]
},
{
  id: "q13", topic: "Geometry",
  intro: {
    np: "चतुर्भुज ABCD मा AB = 4.2 से.मि., BC = 5.6 से.मि., CD = 5 से.मि., DA = 4.8 से.मि. र BD = 6.5 से.मि. छन् ।",
    en: "In quadrilateral ABCD, AB = 4.2 cm, BC = 5.6 cm, CD = 5 cm, DA = 4.8 cm and BD = 6.5 cm."
  },
  parts: [
    { marks: 3, level: "A", np: "चतुर्भुज ABCD को रचना गर्नुहोस् । त्यसपछि उक्त चतुर्भुजको क्षेत्रफलसँग बराबर हुने गरी एउटा त्रिभुजको पनि रचना गर्नुहोस् ।", en: "Construct quadrilateral ABCD, then construct a triangle equal to it in area." },
    { marks: 1, level: "H", np: "यसरी बनेका त्रिभुज र चतुर्भुजको क्षेत्रफल किन बराबर हुन्छ ?", en: "Why are the areas of the triangle and quadrilateral equal?" }
  ]
},
{
  id: "q14", topic: "Trigonometry",
  intro: {
    np: "चित्रमा देखाइएअनुसार AB = 18.5 मि. उचाइमा रहेको बाँदरले CD = 1.5 मि. उचाइ भएको केटालाई हेर्दा अवनति कोण 45° बनेको छ ।",
    en: "A monkey at height AB = 18.5 m observes a boy of height CD = 1.5 m at an angle of depression of 45°."
  },
  extra: [{ diagram: "monkey" }],
  parts: [
    { marks: 1, level: "K", np: "केटाले बाँदरको दृष्टिबिन्दुमा हेर्दा उन्नतांश कोण कति पाउँछ ?", en: "What angle of elevation does the boy get looking at the monkey's point of sight?" },
    { marks: 1, level: "U", np: "बाँदरको दृष्टिबिन्दु केटाको उचाइभन्दा कति मिटर माथि छ ?", en: "How many metres above the boy's height is the monkey's point of sight?" },
    { marks: 1, level: "A", np: "रुखदेखि केटासम्मको दूरी पत्ता लगाउनुहोस् ।", en: "Find the distance between the boy and the tree." },
    { marks: 1, level: "H", np: "अवनति कोण 30° बनाउन बाँदर अहिलेको स्थानबाट कति मिटर तल वा माथि जानुपर्छ ?", en: "To make the angle of depression 30°, by how many metres should the monkey go up or down?" }
  ]
},
{
  id: "q15", topic: "Statistics",
  intro: {
    np: "75 पूर्णाङ्कको गणित परीक्षामा 30 जना विद्यार्थीले प्राप्त गरेको अङ्क तालिकामा दिइएको छ ।",
    en: "The marks obtained by 30 students in a mathematics exam of 75 full marks are given in the table."
  },
  extra: [{ table: [["Marks (प्राप्ताङ्क)", "0-15", "15-30", "30-45", "45-60", "60-75"], ["No. of students", "2", "6", "10", "7", "5"]] }],
  parts: [
    { marks: 1, level: "K", np: "तथ्याङ्कको बहुलक वा रीत श्रेणी लेख्नुहोस् ।", en: "Write the modal class." },
    { marks: 2, level: "U", np: "बहुलक वा रीत पत्ता लगाउनुहोस् ।", en: "Find the mode." },
    { marks: 2, level: "A", np: "मध्यक पत्ता लगाउनुहोस् ।", en: "Find the mean." },
    { marks: 1, level: "H", np: "कति प्रतिशत विद्यार्थीले बहुलक श्रेणीभन्दा कम अङ्क प्राप्त गरे ?", en: "What percentage of students obtained marks below the modal class?" }
  ]
},
{
  id: "q16", topic: "Probability",
  intro: {
    np: "एउटा झोलामा उस्तै आकार र नापका 5 ओटा कालो र 7 ओटा रातो बलहरू छन् । पुनः नराखेर एकपछि अर्को गरी दुईओटा बल निकालिन्छ ।",
    en: "A bag contains 5 black and 7 red balls of the same shape and size. Two balls are drawn one after another without replacement."
  },
  parts: [
    { marks: 1, level: "K", np: "स्वतन्त्र घटनाको सम्भाव्यताको गुणन नियम लेख्नुहोस् ।", en: "Write the multiplication law of probability of independent events." },
    { marks: 2, level: "U", np: "सबै सम्भावित परिणामको सम्भाव्यतालाई वृक्षचित्रमा देखाउनुहोस् ।", en: "Show the probabilities of all possible outcomes in a tree diagram." },
    { marks: 1, level: "A", np: "दुवै कालो बल पर्ने सम्भाव्यता पत्ता लगाउनुहोस् ।", en: "Find the probability of getting both black balls." },
    { marks: 1, level: "H", np: "दुवै रातो बल पर्ने सम्भाव्यता दुवै कालो बल पर्ने सम्भाव्यताभन्दा कतिले कम वा बढी छ ?", en: "By how much is P(both red) more or less than P(both black)?" }
  ]
}
];

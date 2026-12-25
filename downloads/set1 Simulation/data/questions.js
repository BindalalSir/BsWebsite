// SET 2 QUESTIONS. Maths goes between $ signs; inside these quotes type a double backslash (\\frac).
const r = String.raw; // used by answers.js

const QUESTIONS = [
  {
    "id": "s2q1",
    "topic": "Set",
    "intro": {
      "np": "1200 जना विद्यार्थीमा गरिएको सर्वेक्षणमा गणित र विज्ञानमा पास हुने विद्यार्थीको अनुपात 3:4 पाइयो । 240 जनाले दुवै विषय पास गरे र 180 जनाले कुनै पनि विषय पास गरेनन् ।",
      "en": "In a survey of 1200 students, the ratio of students who passed mathematics and science is 3:4. 240 students passed both subjects and 180 passed neither."
    },
    "parts": [
      {
        "marks": 1,
        "level": "K",
        "np": "दुवै विषय पास नगर्ने विद्यार्थीको सङ्ख्यालाई समूह सङ्केतमा लेख्नुहोस् ।",
        "en": "Write the cardinality notation of the set of students who passed neither subject."
      },
      {
        "marks": 1,
        "level": "U",
        "np": "माथिको जानकारीलाई भेनचित्रमा देखाउनुहोस् ।",
        "en": "Represent the above information in a Venn diagram."
      },
      {
        "marks": 3,
        "level": "A",
        "np": "विज्ञानभन्दा गणित पास गर्ने विद्यार्थी कति कम वा बढी छन् ?",
        "en": "How many more or fewer students passed mathematics than science?"
      },
      {
        "marks": 1,
        "level": "H",
        "np": "गणित मात्र पास गर्ने विद्यार्थीको प्रतिशत पत्ता लगाउनुहोस् ।",
        "en": "Find the percentage of students who passed mathematics only."
      }
    ]
  },
  {
    "id": "s2q2",
    "topic": "Arithmetic",
    "intro": {
      "np": "अनिताले एउटा बैंकमा दुई वर्षका लागि रु. 80,000 जम्मा गरिन् । बैंकले वार्षिक 10% का दरले अर्धवार्षिक चक्रीय ब्याज दिन्छ ।",
      "en": "Anita deposited Rs 80,000 in a bank for 2 years, which gives semi-annual compound interest at 10% per annum."
    },
    "parts": [
      {
        "marks": 1,
        "level": "K",
        "np": "त्रैमासिक चक्रीय ब्याजमा दुई वर्षमा कति पटक ब्याज हिसाब गरिन्छ ?",
        "en": "How many times is quarterly compound interest calculated in two years?"
      },
      {
        "marks": 2,
        "level": "U",
        "np": "अनिताले दुई वर्षको अन्त्यमा कति अर्धवार्षिक चक्रीय ब्याज पाउँछिन् ?",
        "en": "How much semi-annual compound interest will Anita receive at the end of 2 years?"
      },
      {
        "marks": 2,
        "level": "A",
        "np": "पहिलो वर्षको त्रैमासिक चक्रीय ब्याज अर्धवार्षिक चक्रीय ब्याजभन्दा कतिले बढी हुन्छ ?",
        "en": "By how much is the quarterly compound interest more than the semi-annual compound interest of the first year?"
      }
    ]
  },
  {
    "id": "s2q3",
    "topic": "Arithmetic",
    "intro": {
      "np": "विकासले रु. 2,50,000 मा मोटरसाइकल किने । दुई वर्षपछि उनले त्यसलाई रु. 2,02,500 मा बेचे ।",
      "en": "Bikash bought a motorcycle for Rs 2,50,000 and sold it after 2 years for Rs 2,02,500."
    },
    "parts": [
      {
        "marks": 1,
        "level": "K",
        "np": "$P_T = P(1-R/100)^T$ मा P ले के जनाउँछ ?",
        "en": "In $P_T = P(1-R/100)^T$, what does P denote?"
      },
      {
        "marks": 2,
        "level": "U",
        "np": "मोटरसाइकलको मूल्य कति दरले घटेको रहेछ ?",
        "en": "At what annual rate did the value of the motorcycle depreciate?"
      },
      {
        "marks": 1,
        "level": "A",
        "np": "तीन वर्षपछि मोटरसाइकलको मूल्य कति होला ?",
        "en": "What will be the price of the motorcycle after three years?"
      }
    ]
  },
  {
    "id": "s2q4",
    "topic": "Arithmetic",
    "intro": {
      "np": "कुनै दिन अमेरिकी डलरको खरिद दर रु. 145.20 र बिक्री दर रु. 145.80 थियो । प्रकृतिलाई 5,000 अमेरिकी डलर आवश्यक छ ।",
      "en": "On a day, the buying rate of the US dollar was NRs 145.20 and the selling rate was NRs 145.80. Prakriti needs US $5,000."
    },
    "parts": [
      {
        "marks": 1,
        "level": "K",
        "np": "प्रकृतिले बैंकबाट डलर किन्दा कुन विनिमय दर प्रयोग हुन्छ ?",
        "en": "Which exchange rate applies when Prakriti buys dollars from the bank?"
      },
      {
        "marks": 2,
        "level": "U",
        "np": "5,000 डलर किन्न कति नेपाली रुपैयाँ चाहिन्छ ?",
        "en": "How many Nepali rupees are needed to buy US $5,000?"
      },
      {
        "marks": 1,
        "level": "H",
        "np": "बिक्री दर रु. 145.80 बाट बढेर रु. 147.26 पुग्यो भने नेपाली रुपैयाँको पुनर्मूल्यन वा अवमूल्यन के भएको हो ? कारण दिनुहोस् ।",
        "en": "If the selling rate increases from NRs 145.80 to NRs 147.26, has the Nepali rupee been revalued or devalued? Give reason."
      }
    ]
  },
  {
    "id": "s2q5",
    "topic": "Mensuration",
    "intro": {
      "np": "एउटा वर्ग आधार भएको पिरामिडको छड्के उचाइ 13 से.मि. र आधार भुजा 10 से.मि. छन् ।",
      "en": "In a square based pyramid, the slant height is 13 cm and the side of the base is 10 cm."
    },
    "parts": [
      {
        "marks": 1,
        "level": "K",
        "np": "त्रिभुजाकार सतहहरूको जम्मा क्षेत्रफलको सूत्र लेख्नुहोस् ।",
        "en": "Write the formula for the total area of the triangular surfaces."
      },
      {
        "marks": 2,
        "level": "U",
        "np": "पिरामिडको आयतन पत्ता लगाउनुहोस् ।",
        "en": "Find the volume of the pyramid."
      },
      {
        "marks": 1,
        "level": "A",
        "np": "आधार र त्रिभुजाकार सतहहरूको क्षेत्रफललाई अनुपातमा तुलना गर्नुहोस् ।",
        "en": "Compare the area of the base and of the triangular surfaces in ratio."
      }
    ]
  },
  {
    "id": "s2q6",
    "topic": "Mensuration",
    "intro": {
      "np": "सोली र बेलना मिली बनेको ठोस वस्तुमा बेलनाको उचाइ 30 से.मि., सोलीको उचाइ 24 से.मि. र दुवैको अर्धव्यास 7 से.मि. छ ।",
      "en": "A solid is made of a cone and a cylinder of equal base radius 7 cm. The cylinder is 30 cm high and the cone is 24 cm high."
    },
    "extra": [
      {
        "diagram": "solid"
      }
    ],
    "parts": [
      {
        "marks": 1,
        "level": "K",
        "np": "सोलीको वक्र सतहको क्षेत्रफल पत्ता लगाउने सूत्र लेख्नुहोस् ।",
        "en": "Write the formula for the curved surface area of a cone."
      },
      {
        "marks": 2,
        "level": "U",
        "np": "ठोस वस्तुको आयतन पत्ता लगाउनुहोस् ।",
        "en": "Find the volume of the solid."
      },
      {
        "marks": 1,
        "level": "A",
        "np": "बेलनाकार भागको आयतन सोली भागको आयतनको कति गुणा छ ?",
        "en": "How many times is the volume of the cylindrical part that of the conical part?"
      }
    ]
  },
  {
    "id": "s2q7",
    "topic": "Mensuration",
    "intro": {
      "np": "एउटा वर्गाकार आधार भएको कोठाको आयतन 300 घन मि. र उचाइ 3 मि. छ । ढोका र झ्यालहरूले 10 वर्ग मि. ओगटेका छन् ।",
      "en": "The volume and height of a square-based room are 300 m³ and 3 m. The doors and windows occupy 10 m²."
    },
    "parts": [
      {
        "marks": 3,
        "level": "A",
        "np": "प्रति वर्ग मिटर रु. 240 का दरले चार भित्तामा प्लास्टर गर्दा कति खर्च लाग्छ ?",
        "en": "What is the cost of plastering the four walls at Rs 240 per square metre?"
      },
      {
        "marks": 2,
        "level": "H",
        "np": "दर एक चौथाइले बढ्यो भने जम्मा खर्च कतिले बढ्छ ?",
        "en": "If the rate is increased by one-fourth, what is the increment in the total cost?"
      }
    ]
  },
  {
    "id": "s2q8",
    "topic": "Algebra",
    "intro": {
      "np": "सुनिताले खुत्रुकेमा हरेक दिन अघिल्लो दिनको तेब्बर रकम जम्मा गर्छिन् । पहिलो पाँच दिनको रकम तालिकामा छ ।",
      "en": "Sunita deposits money in a piggy bank, each day three times the previous day. The table shows the first five days."
    },
    "extra": [
      {
        "table": [
          [
            "Day (दिन)",
            "1st",
            "2nd",
            "3rd",
            "4th",
            "5th"
          ],
          [
            "Deposit (रकम)",
            "Rs 5",
            "Rs 15",
            "Rs 45",
            "Rs 135",
            "Rs 405"
          ]
        ]
      }
    ],
    "parts": [
      {
        "marks": 1,
        "level": "K",
        "np": "बनेको अनुक्रम समानान्तरीय वा गुणोत्तर कुन हो ?",
        "en": "Is the sequence formed arithmetic or geometric?"
      },
      {
        "marks": 2,
        "level": "U",
        "np": "8 औँ दिनसम्म कति रकम जम्मा हुन्छ ?",
        "en": "How much money will be deposited by the 8th day?"
      },
      {
        "marks": 2,
        "level": "H",
        "np": "रु. 1,00,000 पुर्‍याउन 8 औँ दिनपछि थप 2 दिन पुग्ला ? कारण दिनुहोस् ।",
        "en": "Would 2 extra days after the 8th day be enough to collect Rs 1,00,000? Give reason."
      }
    ]
  },
  {
    "id": "s2q9",
    "topic": "Algebra",
    "intro": {
      "np": "एउटा आयताकार जग्गाको क्षेत्रफल 640 वर्ग मि. छ । यसको चौडाइ लम्बाइभन्दा 12 मि. कम छ ।",
      "en": "The area of a rectangular plot of land is 640 m² and its breadth is 12 m less than its length."
    },
    "parts": [
      {
        "marks": 1,
        "level": "K",
        "np": "$ax^2+bx+c=0, a \\ne 0$ का मूलहरू लेख्नुहोस् ।",
        "en": "State the roots of $ax^2+bx+c=0, a \\ne 0$."
      },
      {
        "marks": 2,
        "level": "U",
        "np": "जग्गाको लम्बाइ र चौडाइ पत्ता लगाउनुहोस् ।",
        "en": "Find the length and breadth of the land."
      },
      {
        "marks": 2,
        "level": "A",
        "np": "5 मि. × 5 मि. का बढीमा कतिओटा वर्गाकार टुक्रा बनाउन सकिन्छ ? चित्रमा देखाउनुहोस् ।",
        "en": "What is the maximum number of 5 m × 5 m square pieces that can be made? Show it in a diagram."
      }
    ]
  },
  {
    "id": "s2q10",
    "topic": "Algebra",
    "intro": {
      "np": "तलका प्रश्नहरू हल गर्नुहोस् ।",
      "en": "Solve the following."
    },
    "parts": [
      {
        "marks": 2,
        "level": "U",
        "np": "सरल गर्नुहोस् : $\\dfrac{x}{x-y}-\\dfrac{y}{x+y}$",
        "en": "Simplify: $\\dfrac{x}{x-y}-\\dfrac{y}{x+y}$"
      },
      {
        "marks": 3,
        "level": "A",
        "np": "हल गर्नुहोस् : $4^x-10\\times 2^x+16=0$",
        "en": "Solve: $4^x-10\\times 2^x+16=0$"
      }
    ]
  },
  {
    "id": "s2q11",
    "topic": "Geometry",
    "intro": {
      "np": "तलका प्रश्नहरूको उत्तर दिनुहोस् ।",
      "en": "Answer the following."
    },
    "parts": [
      {
        "marks": 1,
        "level": "K",
        "np": "△ABC र समानान्तर चतुर्भुज ABDE को क्षेत्रफलको सम्बन्ध लेख्नुहोस् ।",
        "en": "△ABC and parallelogram ABDE stand on base AB between parallels AB and CD. Write the relation between their areas.",
        "diagram": "parallelogram"
      },
      {
        "marks": 2,
        "level": "H",
        "np": "उक्त सम्बन्धलाई सैद्धान्तिक रूपमा प्रमाणित गर्नुहोस् ।",
        "en": "Prove this relationship theoretically."
      },
      {
        "marks": 2,
        "level": "A",
        "np": "PQRS एउटा समानान्तर चतुर्भुज हो । M र N क्रमशः PS र PQ मा पर्ने बिन्दु हुन् । △RSN = △PQM + △RSM हुन्छ भनी प्रमाणित गर्नुहोस् ।",
        "en": "PQRS is a parallelogram and M, N are points on PS and PQ. Prove that △RSN = △PQM + △RSM.",
        "diagram": "triangles"
      }
    ]
  },
  {
    "id": "s2q12",
    "topic": "Geometry",
    "intro": {
      "np": "केन्द्रबिन्दु O भएको वृत्तमा ∠POQ र ∠PRQ एउटै चाप PQ मा आधारित छन् ।",
      "en": "In a circle with centre O, central angle ∠POQ and inscribed angle ∠PRQ stand on the same arc PQ."
    },
    "parts": [
      {
        "marks": 1,
        "level": "K",
        "np": "केन्द्रीय कोणलाई परिभाषित गर्नुहोस् ।",
        "en": "Define a central angle."
      },
      {
        "marks": 1,
        "level": "U",
        "np": "∠POQ = (6x+20)° र ∠PRQ = (2x+30)° भए x को मान पत्ता लगाउनुहोस् ।",
        "en": "If ∠POQ = (6x+20)° and ∠PRQ = (2x+30)°, find x."
      },
      {
        "marks": 2,
        "level": "A",
        "np": "∠POQ र ∠PRQ को सम्बन्ध कम्तीमा 3 से.मि. अर्धव्यासका दुई वृत्त खिची प्रयोगात्मक रूपमा परीक्षण गर्नुहोस् ।",
        "en": "Verify experimentally the relation between ∠POQ and ∠PRQ using two circles of radius at least 3 cm."
      }
    ]
  },
  {
    "id": "s2q13",
    "topic": "Geometry",
    "intro": {
      "np": "चतुर्भुज PQRS मा PQ = 5 से.मि., QR = 5.5 से.मि., RS = 4.5 से.मि., SP = 5 से.मि. र QS = 7 से.मि. छन् ।",
      "en": "In quadrilateral PQRS, PQ = 5 cm, QR = 5.5 cm, RS = 4.5 cm, SP = 5 cm and QS = 7 cm."
    },
    "parts": [
      {
        "marks": 3,
        "level": "A",
        "np": "चतुर्भुज PQRS र त्यसको क्षेत्रफलसँग बराबर हुने त्रिभुजको रचना गर्नुहोस् ।",
        "en": "Construct quadrilateral PQRS, then construct a triangle equal to it in area."
      },
      {
        "marks": 1,
        "level": "H",
        "np": "त्रिभुज र चतुर्भुजको क्षेत्रफल किन बराबर हुन्छ ?",
        "en": "Why are the areas of the triangle and quadrilateral equal?"
      }
    ]
  },
  {
    "id": "s2q14",
    "topic": "Trigonometry",
    "intro": {
      "np": "AB = 21.6 मि. उचाइमा रहेको चराले CD = 1.6 मि. अग्ली केटीलाई हेर्दा अवनति कोण 45° बन्छ ।",
      "en": "A bird at height AB = 21.6 m observes a girl of height CD = 1.6 m at an angle of depression of 45°."
    },
    "extra": [
      {
        "diagram": "monkey"
      }
    ],
    "parts": [
      {
        "marks": 1,
        "level": "K",
        "np": "केटीले चरालाई हेर्दा उन्नतांश कोण कति हुन्छ ?",
        "en": "What is the angle of elevation when the girl looks at the bird?"
      },
      {
        "marks": 1,
        "level": "U",
        "np": "चरा केटीको उचाइभन्दा कति मिटर माथि छ ?",
        "en": "How many metres above the girl's height is the bird?"
      },
      {
        "marks": 1,
        "level": "A",
        "np": "रुख र केटीबीचको दूरी पत्ता लगाउनुहोस् ।",
        "en": "Find the distance between the tree and the girl."
      },
      {
        "marks": 1,
        "level": "H",
        "np": "अवनति कोण 60° बनाउन चरा कति मिटर तल वा माथि जानुपर्छ ?",
        "en": "To make the angle of depression 60°, by how many metres should the bird go up or down?"
      }
    ]
  },
  {
    "id": "s2q15",
    "topic": "Statistics",
    "intro": {
      "np": "100 पूर्णाङ्कको परीक्षामा 40 जना विद्यार्थीको प्राप्ताङ्क तालिकामा दिइएको छ ।",
      "en": "The marks obtained by 40 students in an exam of 100 full marks are given in the table."
    },
    "extra": [
      {
        "table": [
          [
            "Marks (प्राप्ताङ्क)",
            "0-20",
            "20-40",
            "40-60",
            "60-80",
            "80-100"
          ],
          [
            "No. of students",
            "4",
            "8",
            "14",
            "9",
            "5"
          ]
        ]
      }
    ],
    "parts": [
      {
        "marks": 1,
        "level": "K",
        "np": "बहुलक श्रेणी लेख्नुहोस् ।",
        "en": "Write the modal class."
      },
      {
        "marks": 2,
        "level": "U",
        "np": "बहुलक पत्ता लगाउनुहोस् ।",
        "en": "Find the mode."
      },
      {
        "marks": 2,
        "level": "A",
        "np": "मध्यक पत्ता लगाउनुहोस् ।",
        "en": "Find the mean."
      },
      {
        "marks": 1,
        "level": "H",
        "np": "कति प्रतिशत विद्यार्थीले बहुलक श्रेणीभन्दा कम अङ्क प्राप्त गरे ?",
        "en": "What percentage of students obtained marks below the modal class?"
      }
    ]
  },
  {
    "id": "s2q16",
    "topic": "Probability",
    "intro": {
      "np": "एउटा झोलामा 6 ओटा सेता र 4 ओटा निला उस्तै बल छन् । पुनः नराखी एकपछि अर्को गरी दुई बल निकालिन्छ ।",
      "en": "A bag contains 6 white and 4 blue identical balls. Two balls are drawn one after another without replacement."
    },
    "parts": [
      {
        "marks": 1,
        "level": "K",
        "np": "स्वतन्त्र घटनाको सम्भाव्यताको गुणन नियम लेख्नुहोस् ।",
        "en": "Write the multiplication law of probability of independent events."
      },
      {
        "marks": 2,
        "level": "U",
        "np": "सबै सम्भावित परिणामको सम्भाव्यता वृक्षचित्रमा देखाउनुहोस् ।",
        "en": "Show the probabilities of all possible outcomes in a tree diagram."
      },
      {
        "marks": 1,
        "level": "A",
        "np": "दुवै सेता बल पर्ने सम्भाव्यता पत्ता लगाउनुहोस् ।",
        "en": "Find the probability of getting both white balls."
      },
      {
        "marks": 1,
        "level": "H",
        "np": "दुवै निलो पर्ने सम्भाव्यता दुवै सेतो पर्ने सम्भाव्यताभन्दा कतिले कम वा बढी छ ?",
        "en": "By how much is P(both blue) more or less than P(both white)?"
      }
    ]
  }
];

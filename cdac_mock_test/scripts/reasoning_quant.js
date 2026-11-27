// Logical Reasoning & Numerical Ability with English + Malayalam questions and explanations
// Tuple format: [topic, difficulty, question, options[4], answerIndex, explanation, explanation_ml, question_ml]

function makeNumOpts(correct, offsets, prefix = '', suffix = '') {
  const set = new Set([`${prefix}${correct}${suffix}`]);
  const opts = [`${prefix}${correct}${suffix}`];
  for (const off of offsets) {
    const val = correct + off;
    const str = `${prefix}${val}${suffix}`;
    if (!set.has(str) && val >= 0) {
      set.add(str);
      opts.push(str);
    }
    if (opts.length === 4) break;
  }
  let bump = 1;
  while (opts.length < 4) {
    const str = `${prefix}${correct + bump}${suffix}`;
    if (!set.has(str)) {
      set.add(str);
      opts.push(str);
    }
    bump++;
  }
  return opts;
}

function makeStrOpts(correct, candidates) {
  const set = new Set([correct]);
  const opts = [correct];
  for (const c of candidates) {
    if (!set.has(c)) {
      set.add(c);
      opts.push(c);
    }
    if (opts.length === 4) break;
  }
  return opts;
}

function shiftWord(word, k) {
  return word.split('').map((ch) => {
    const code = ch.charCodeAt(0) - 65;
    return String.fromCharCode(65 + ((code + k + 26) % 26));
  }).join('');
}

function reverseWordCode(word) {
  return word.split('').map((ch) => String.fromCharCode(90 - (ch.charCodeAt(0) - 65))).join('');
}

function wordSum(word) {
  return word.split('').reduce((s, ch) => s + (ch.charCodeAt(0) - 64), 0);
}

// ==================== LOGICAL REASONING ====================
const logical = [
  [
    "Blood Relations", "Easy",
    "Pointing to a photograph, Arun said, 'He is the only son of my grandfather's only son.' How is the boy in the photograph related to Arun?",
    ["Brother", "Arun himself", "Cousin", "Uncle"], 1,
    "Grandfather's only son = Arun's father. His only son = Arun himself.",
    "മുത്തച്ഛന്റെ ഏക മകൻ = അരുണിന്റെ അച്ഛൻ. അദ്ദേഹത്തിന്റെ ഏക മകൻ = അരുൺ തന്നെ.",
    "ഒരു ഫോട്ടോ ചൂണ്ടിക്കാട്ടി അരുൺ പറഞ്ഞു: 'അവൻ എന്റെ മുത്തച്ഛന്റെ ഏക മകന്റെ ഏക മകനാണ്.' ഫോട്ടോയിലെ ആൺകുട്ടി അരുണിന്റെ ആരാണ്?"
  ],
  [
    "Blood Relations", "Medium",
    "A is the brother of B. B is the sister of C. C is the father of D. How is D related to A?",
    ["Nephew or Niece", "Son", "Brother", "Uncle"], 0,
    "A and C are siblings, and D is C's child. Since D's gender isn't specified, D is A's nephew or niece.",
    "A-യും C-യും സഹോദരങ്ങളാണ്; D എന്നത് C-യുടെ കുട്ടിയായതിനാൽ A-യുടെ Nephew അല്ലെങ്കിൽ Niece ആണ്.",
    "A എന്നത് B-യുടെ സഹോദരനാണ്. B എന്നത് C-യുടെ സഹോദരിയാണ്. C എന്നത് D-യുടെ അച്ഛനാണ്. D, A-യുമായി എങ്ങനെ ബന്ധപ്പെട്ടിരിക്കുന്നു?"
  ],
  [
    "Blood Relations", "Medium",
    "Pointing to a woman, Ravi said, 'Her mother is the only daughter of my mother.' How is Ravi related to that woman?",
    ["Father", "Brother", "Maternal Uncle", "Grandfather"], 2,
    "The only daughter of Ravi's mother is Ravi's sister. Since she is the woman's mother, Ravi is the woman's maternal uncle.",
    "രവിയുടെ അമ്മയുടെ ഏക മകൾ രവിയുടെ സഹോദരിയാണ്; ആ സഹോദരിയുടെ മകളുടെ അമ്മാവൻ (Maternal Uncle) ആണ് രവി.",
    "ഒരു സ്ത്രീയെ ചൂണ്ടിക്കാട്ടി രവി പറഞ്ഞു: 'അവരുടെ അമ്മ എന്റെ അമ്മയുടെ ഏക മകളാണ്.' രവി ആ സ്ത്രീയുടെ ആരാണ്?"
  ],
  [
    "Blood Relations", "Medium",
    "If P + Q means P is the father of Q, P - Q means P is the sister of Q, and P × Q means P is the brother of Q, then in 'A + B - C', how is A related to C?",
    ["Uncle", "Father", "Brother", "Grandfather"], 1,
    "A is father of B, and B is sister of C, so B and C are siblings; hence A is C's father.",
    "A എന്നത് B-യുടെ അച്ഛനും, B എന്നത് C-യുടെ സഹോദരിയുമായതിനാൽ A എന്നത് C-യുടെ അച്ഛനാണ്.",
    "P + Q എന്നാൽ P, Q-വിന്റെ അച്ഛൻ; P - Q എന്നാൽ P, Q-വിന്റെ സഹോദരി. 'A + B - C' എന്നതിൽ A, C-യുടെ ആരാണ്?"
  ],
  [
    "Blood Relations", "Easy",
    "Meera's mother is the sister of Kiran's father. How is Kiran related to Meera?",
    ["Brother", "Cousin", "Uncle", "Nephew"], 1,
    "Their parents are siblings, so Meera and Kiran are cousins.",
    "മീരയുടെ അമ്മയും കിരണിന്റെ അച്ഛനും സഹോദരങ്ങളായതിനാൽ മീരയും കിരണും Cousins ആണ്.",
    "മീരയുടെ അമ്മ കിരണിന്റെ അച്ഛന്റെ സഹോദരിയാണ്. കിരൺ മീരയുടെ ആരാണ്?"
  ],
  [
    "Blood Relations", "Medium",
    "A man introduces a lady as the daughter of the only son of his father's wife. How is the lady related to the man?",
    ["Sister", "Daughter", "Niece", "Mother"], 1,
    "Father's wife = mother; her only son = the man himself; his daughter = the man's daughter.",
    "അച്ഛന്റെ ഭാര്യ = അമ്മ; അമ്മയുടെ ഏക മകൻ = ആ പുരുഷൻ തന്നെ; അയാളുടെ മകൾ = Daughter.",
    "ഒരു പുരുഷൻ ഒരു സ്ത്രീയെ തന്റെ അച്ഛന്റെ ഭാര്യയുടെ ഏക മകന്റെ മകളായി പരിചയപ്പെടുത്തി. ആ സ്ത്രീ അയാളുടെ ആരാണ്?"
  ],
  [
    "Syllogisms", "Easy",
    "Statements: All engineers are graduates. All graduates are literate.\nConclusion: All engineers are literate.",
    ["Follows definitely", "Does not follow", "Partially follows", "Cannot be determined"], 0,
    "By transitive inclusion (Engineers ⊂ Graduates ⊂ Literate), all engineers must be literate.",
    "എല്ലാ എഞ്ചിനീയർമാരും ബിരുദധാരികളും, എല്ലാ ബിരുദധാരികളും സാക്ഷരരുമായതിനാൽ നിഗമനം കൃത്യമായി ശരിയാണ്.",
    "പ്രസ്താവനകൾ: എല്ലാ എഞ്ചിനീയർമാരും ബിരുദധാരികളാണ്. എല്ലാ ബിരുദധാരികളും സാക്ഷരരാണ്. നിഗമനം: എല്ലാ എഞ്ചിനീയർമാരും സാക്ഷരരാണ്."
  ],
  [
    "Syllogisms", "Medium",
    "Statements: Some computers are servers. All servers are fast.\nWhich conclusion definitely follows?",
    ["All computers are fast", "Some computers are fast", "No computer is fast", "All fast things are servers"], 1,
    "The computers that are servers must also be fast, so 'Some computers are fast' definitely follows.",
    "ചില കമ്പ്യൂട്ടറുകൾ സെർവറുകളും എല്ലാ സെർവറുകളും വേഗതയുള്ളവയുമായതിനാൽ 'ചില കമ്പ്യൂട്ടറുകൾ വേഗതയുള്ളവയാണ്' എന്ന് ഉറപ്പിച്ചു പറയാം.",
    "പ്രസ്താവനകൾ: ചില കമ്പ്യൂട്ടറുകൾ സെർവറുകളാണ്. എല്ലാ സെർവറുകളും വേഗതയുള്ളവയാണ്. ഏത് നിഗമനം ഉറപ്പായും ശരിയാണ്?"
  ],
  [
    "Syllogisms", "Medium",
    "Statements: No cat is a dog. All dogs are animals.\nWhich conclusion definitely follows?",
    ["No cat is an animal", "Some animals are not cats", "All animals are dogs", "Some cats are dogs"], 1,
    "All dogs are animals and no dog is a cat, so those animals that are dogs are definitely not cats.",
    "എല്ലാ നായ്ക്കളും മൃഗങ്ങളാണെന്നും ഒരു പൂച്ചയും നായയല്ലെന്നും ഉള്ളതിനാൽ 'ചില മൃഗങ്ങൾ പൂച്ചകളല്ല' എന്ന് ഉറപ്പാണ്.",
    "പ്രസ്താവനകൾ: ഒരു പൂച്ചയും നായയല്ല. എല്ലാ നായ്ക്കളും മൃഗങ്ങളാണ്. ഏത് നിഗമനം ഉറപ്പായും ശരിയാണ്?"
  ],
  [
    "Syllogisms", "Medium",
    "Statements: All routers are devices. Some devices are wireless.\nDoes the conclusion 'Some routers are wireless' definitely follow?",
    ["Yes, definitely", "No, it is only a possibility (does not definitely follow)", "Yes, because all devices are routers", "None of these"], 1,
    "The wireless devices might be outside the router subset, so it does not necessarily follow.",
    "വയർലെസ് ഉപകരണങ്ങൾ റൂട്ടറുകൾ അല്ലാത്ത മറ്റ് ഉപകരണങ്ങളാകാൻ സാധ്യതയുള്ളതിനാൽ ഈ നിഗമനം ഉറപ്പിച്ചു പറയാനാവില്ല.",
    "പ്രസ്താവനകൾ: എല്ലാ റൂട്ടറുകളും ഉപകരണങ്ങളാണ്. ചില ഉപകരണങ്ങൾ വയർലെസ് ആണ്. 'ചില റൂട്ടറുകൾ വയർലെസ് ആണ്' എന്ന നിഗമനം ഉറപ്പായും ശരിയാണോ?"
  ],
  [
    "Syllogisms", "Easy",
    "Statements: All apples are fruits. No fruit is a vegetable.\nWhich conclusion definitely follows?",
    ["Some apples are vegetables", "No apple is a vegetable", "All vegetables are apples", "Some vegetables are fruits"], 1,
    "Since apples are a subset of fruits and fruits are disjoint from vegetables, no apple can be a vegetable.",
    "എല്ലാ ആപ്പിളുകളും പഴങ്ങളും, ഒരു പഴവും പച്ചക്കറിയല്ലെന്നുമുള്ളതിനാൽ 'ഒരു ആപ്പിളും പച്ചക്കറിയല്ല'.",
    "പ്രസ്താവനകൾ: എല്ലാ ആപ്പിളുകളും പഴങ്ങളാണ്. ഒരു പഴവും പച്ചക്കറിയല്ല. ഏത് നിഗമനം ഉറപ്പായും ശരിയാണ്?"
  ],
  [
    "Seating Arrangement", "Medium",
    "Five friends A, B, C, D, E sit in a row facing North. C sits in the middle. A is to the immediate left of C, and E is at the extreme right. B is not next to E. Who sits at the extreme left?",
    ["A", "B", "D", "C"], 1,
    "Positions 1..5: C=3, A=2, E=5. Since B is not next to E (pos 4), B must be at pos 1 (extreme left), and D=4.",
    "ക്രമം: B - A - C - D - E. അതിനാൽ ഇടത്തേയറ്റത്ത് ഇരിക്കുന്നത് B ആണ്.",
    "A, B, C, D, E എന്നീ അഞ്ച് സുഹൃത്തുക്കൾ വടക്കോട്ട് തിരിഞ്ഞ് ഒരു വരിയിലിരിക്കുന്നു. C നടുവിൽ, A എന്നത് C-യുടെ തൊട്ടിടത്ത്, E വലത്തേയറ്റത്ത്, B എന്നത് E-യുടെ അടുത്തല്ല. ഇടത്തേയറ്റത്ത് ആരാണ്?"
  ],
  [
    "Seating Arrangement", "Medium",
    "Six people P, Q, R, S, T, U sit around a circular table facing the center. P is opposite S. Q is to the immediate right of P, and R is to the immediate left of S. Who is opposite Q?",
    ["R", "T", "U", "S"], 0,
    "Facing center, the immediate right of P and the immediate left of S (who is opposite P) are directly opposite each other, so R is opposite Q.",
    "കേന്ദ്രത്തിലേക്ക് തിരിഞ്ഞിരിക്കുമ്പോൾ P-യ്ക്ക് എതിർവശം S ആണെങ്കിൽ, P-യുടെ വലതുവശത്തുള്ള Q-വിന് നേരെ എതിർവശം S-ന്റെ ഇടതുവശത്തുള്ള R ആയിരിക്കും.",
    "P, Q, R, S, T, U എന്നിവർ വട്ടമേശയ്ക്ക് ചുറ്റും കേന്ദ്രത്തിലേക്ക് തിരിഞ്ഞിരിക്കുന്നു. P-യ്ക്ക് എതിർവശം S. Q എന്നത് P-യുടെ തൊട്ടുവലത്തും R എന്നത് S-ന്റെ തൊട്ടിടത്തുമാണ്. Q-വിന് എതിർവശം ആരാണ്?"
  ],
  [
    "Order & Ranking", "Easy",
    "In a row of students, Anu is 12th from the left and 18th from the right. How many students are in the row?",
    ["30", "29", "31", "28"], 1,
    "Total = Left rank + Right rank - 1 = 12 + 18 - 1 = 29.",
    "ആകെ വിദ്യാർത്ഥികൾ = 12 + 18 - 1 = 29.",
    "ഒരു വരിയിൽ അനു ഇടത്തുനിന്ന് 12-ാമതും വലത്തുനിന്ന് 18-ാമതുമാണ്. ആകെ എത്ര വിദ്യാർത്ഥികളുണ്ട്?"
  ],
  [
    "Order & Ranking", "Medium",
    "In a class of 45 students, Rahul ranks 14th from the top. What is his rank from the bottom?",
    ["31st", "32nd", "30th", "33rd"], 1,
    "Rank from bottom = Total - Rank from top + 1 = 45 - 14 + 1 = 32nd.",
    "താഴെ നിന്നുള്ള റാങ്ക് = 45 - 14 + 1 = 32.",
    "45 വിദ്യാർത്ഥികളുള്ള ക്ലാസിൽ രാഹുൽ മുകളിൽ നിന്ന് 14-ാമതാണ്. താഴെ നിന്ന് എത്രാമതാണ്?"
  ],
  [
    "Order & Ranking", "Easy",
    "Among five friends, P is taller than Q, R is shorter than Q, S is taller than P, and T is taller than S. Who is the shortest?",
    ["P", "Q", "R", "S"], 2,
    "Order from tallest to shortest: T > S > P > Q > R. Thus R is the shortest.",
    "ഉയരക്രമം: T > S > P > Q > R. ഏറ്റവും ഉയരം കുറഞ്ഞയാൾ R ആണ്.",
    "അഞ്ച് സുഹൃത്തുക്കളിൽ P എന്നത് Q-വിനേക്കാൾ ഉയരമുള്ളവനും, R എന്നത് Q-വിനേക്കാൾ ഉയരം കുറഞ്ഞവനും, S എന്നത് P-യേക്കാൾ ഉയരമുള്ളവനും, T എന്നത് S-നേക്കാൾ ഉയരമുള്ളവനുമാണ്. ഏറ്റവും ഉയരം കുറഞ്ഞത് ആരാണ്?"
  ],
  [
    "Analogy", "Easy",
    "Compiler : Source Code :: Interpreter : ?",
    ["Hardware", "Source Code", "Monitor", "Router"], 1,
    "Both a compiler and an interpreter take Source Code as their input.",
    "കമ്പൈലറും ഇന്റർപ്രെട്ടറും സോഴ്സ് കോഡാണ് ഇൻപുട്ടായി സ്വീകരിക്കുന്നത്.",
    "ബന്ധം കണ്ടെത്തുക: Compiler : Source Code :: Interpreter : ?"
  ],
  [
    "Analogy", "Easy",
    "Doctor : Hospital :: Teacher : ?",
    ["Court", "School", "Factory", "Bank"], 1,
    "A doctor works at a hospital; a teacher works at a school.",
    "ഡോക്ടർ ആശുപത്രിയിൽ ജോലി ചെയ്യുന്നു; അധ്യാപകൻ സ്കൂളിൽ ജോലി ചെയ്യുന്നു.",
    "ബന്ധം കണ്ടെത്തുക: ഡോക്ടർ : ആശുപത്രി :: അധ്യാപകൻ : ?"
  ],
  [
    "Analogy", "Easy",
    "Kilometer : Distance :: Kilogram : ?",
    ["Time", "Mass", "Speed", "Temperature"], 1,
    "Kilometer measures distance; Kilogram measures mass.",
    "കിലോമീറ്റർ ദൂരവും, കിലോഗ്രാം പിണ്ഡവും (Mass) അളക്കുന്നു.",
    "ബന്ധം കണ്ടെത്തുക: കിലോമീറ്റർ : ദൂരം :: കിലോഗ്രാം : ?"
  ],
  [
    "Analogy", "Medium",
    "8 : 64 :: 12 : ?",
    ["120", "144", "132", "96"], 1,
    "The relation is n : n^2. Since 8^2 = 64, 12^2 = 144.",
    "ബന്ധം n : n^2 ആണ്. 8^2 = 64, അതിനാൽ 12^2 = 144.",
    "ബന്ധം കണ്ടെത്തുക: 8 : 64 :: 12 : ?"
  ],
  [
    "Analogy", "Medium",
    "3 : 27 :: 5 : ?",
    ["25", "75", "125", "150"], 2,
    "The relation is n : n^3. 3^3 = 27, so 5^3 = 125.",
    "ബന്ധം n : n^3 ആണ്. 3^3 = 27, അതിനാൽ 5^3 = 125.",
    "ബന്ധം കണ്ടെത്തുക: 3 : 27 :: 5 : ?"
  ],
  [
    "Odd One Out", "Easy",
    "Find the odd one out: Python, Java, C++, Linux",
    ["Python", "Java", "C++", "Linux"], 3,
    "Python, Java, and C++ are programming languages; Linux is an Operating System.",
    "Python, Java, C++ എന്നിവ പ്രോഗ്രാമിംഗ് ഭാഷകളാണ്; Linux ഒരു ഓപ്പറേറ്റിംഗ് സിസ്റ്റമാണ്.",
    "ഒറ്റപ്പെട്ടത് കണ്ടെത്തുക: Python, Java, C++, Linux"
  ],
  [
    "Odd One Out", "Easy",
    "Find the odd one out: 16, 25, 36, 48",
    ["16", "25", "36", "48"], 3,
    "16 (4^2), 25 (5^2), and 36 (6^2) are perfect squares; 48 is not.",
    "16, 25, 36 എന്നിവ പൂർണ്ണ വർഗ്ഗങ്ങളാണ് (perfect squares); 48 അല്ല.",
    "ഒറ്റപ്പെട്ടത് കണ്ടെത്തുക: 16, 25, 36, 48"
  ],
  [
    "Odd One Out", "Medium",
    "Find the odd one out: 17, 23, 29, 33",
    ["17", "23", "29", "33"], 3,
    "17, 23, and 29 are prime numbers; 33 = 3 × 11 is composite.",
    "17, 23, 29 എന്നിവ അഭാജ്യ സംഖ്യകളാണ് (prime); 33 = 3 × 11 ഭാജ്യ സംഖ്യയാണ്.",
    "ഒറ്റപ്പെട്ടത് കണ്ടെത്തുക: 17, 23, 29, 33"
  ],
  [
    "Odd One Out", "Easy",
    "Find the odd one out: TCP, UDP, HTTP, RAM",
    ["TCP", "UDP", "HTTP", "RAM"], 3,
    "TCP, UDP, and HTTP are network protocols; RAM is computer memory hardware.",
    "TCP, UDP, HTTP എന്നിവ നെറ്റ്‌വർക്ക് പ്രോട്ടോക്കോളുകളാണ്; RAM മെമ്മറി ഹാർഡ്‌വെയറാണ്.",
    "ഒറ്റപ്പെട്ടത് കണ്ടെത്തുക: TCP, UDP, HTTP, RAM"
  ],
  [
    "Calendar & Clocks", "Medium",
    "If 1st January of a non-leap year is a Monday, what day of the week is 1st January of the next year?",
    ["Monday", "Tuesday", "Wednesday", "Sunday"], 1,
    "A non-leap year has 365 days = 52 weeks + 1 odd day, so the day advances by 1 (Monday → Tuesday).",
    "സാധാരണ വർഷത്തിൽ 365 ദിവസം = 52 ആഴ്ച + 1 അധിക ദിവസം; അതിനാൽ തിങ്കൾ → ചൊവ്വ ആകും.",
    "ഒരു സാധാരണ വർഷത്തിലെ ജനുവരി 1 തിങ്കളാഴ്ചയാണെങ്കിൽ, അടുത്ത വർഷത്തെ ജനുവരി 1 ഏത് ദിവസമായിരിക്കും?"
  ],
  [
    "Calendar & Clocks", "Medium",
    "How many times do the hour hand and minute hand of a clock coincide (overlap) in 24 hours?",
    ["24", "22", "23", "12"], 1,
    "Clock hands coincide 11 times every 12 hours (they miss between 11 and 1), so 22 times in 24 hours.",
    "12 മണിക്കൂറിൽ 11 തവണയും, 24 മണിക്കൂറിൽ 22 തവണയുമാണ് ക്ലോക്കിലെ സൂചികൾ ഒത്തുചേരുന്നത്.",
    "24 മണിക്കൂറിനുള്ളിൽ ഒരു ക്ലോക്കിലെ മണിക്കൂർ സൂചിയും മിനിറ്റ് സൂചിയും എത്ര തവണ ഒത്തുചേരും?"
  ]
];

// Programmatic Family 1: Difference-of-Differences Series
for (let i = 0; i < 20; i++) {
  const start = 2 + i * 2;
  const d0 = 3 + (i % 5);
  const step = 2 + (i % 3);
  const seq = [start];
  let d = d0;
  for (let k = 0; k < 5; k++) { seq.push(seq[seq.length - 1] + d); d += step; }
  const ans = seq[5];
  const sTxt = seq.slice(0, 5).join(', ');
  logical.push([
    "Number Series", "Medium",
    `Find the next number in the series: ${sTxt}, ?`,
    makeNumOpts(ans, [step, -step, 2 * step, -2]), 0,
    `Differences increase by +${step} each time (${d0}, ${d0 + step}, ${d0 + 2 * step}, ${d0 + 3 * step}, ${d0 + 4 * step}). Next = ${seq[4]} + ${d0 + 4 * step} = ${ans}.`,
    `വ്യത്യാസങ്ങൾ ഓരോ തവണയും +${step} വീതം കൂടുന്നു. അടുത്ത സംഖ്യ = ${seq[4]} + ${d0 + 4 * step} = ${ans}.`,
    `ഈ ശ്രേണിയിലെ അടുത്ത സംഖ്യ കണ്ടെത്തുക: ${sTxt}, ?`
  ]);
}

// Programmatic Family 2: Multiplicative + Offset Series
for (let i = 0; i < 20; i++) {
  const a0 = 2 + (i % 6);
  const mult = 2 + (i % 2);
  const add = (i % 5) - 1;
  const seq = [a0];
  for (let k = 0; k < 4; k++) seq.push(seq[seq.length - 1] * mult + add);
  const ans = seq[4];
  const signStr = add === 0 ? '' : (add > 0 ? ` + ${add}` : ` - ${Math.abs(add)}`);
  const sTxt = seq.slice(0, 4).join(', ');
  logical.push([
    "Number Series", "Medium",
    `Find the next number in the series: ${sTxt}, ?`,
    makeNumOpts(ans, [mult, -mult, 4, -3]), 0,
    `Each term follows (previous × ${mult}${signStr}). Next = ${seq[3]} × ${mult}${signStr} = ${ans}.`,
    `ഓരോ പദവും (മുമ്പത്തെ സംഖ്യ × ${mult}${signStr}) എന്ന നിയമം പിന്തുടരുന്നു. ഉത്തരം = ${ans}.`,
    `ഈ ശ്രേണിയിലെ അടുത്ത സംഖ്യ ഏതാണ്: ${sTxt}, ?`
  ]);
}

// Programmatic Family 3: Squares & Cubes ± Offset Series
for (let i = 0; i < 18; i++) {
  const base = 2 + (i % 7);
  const offset = (i % 3) - 1;
  const isCube = i >= 12;
  const seq = [];
  for (let k = 0; k < 5; k++) {
    const n = base + k;
    seq.push((isCube ? n * n * n : n * n) + offset);
  }
  const ans = seq[4];
  const powerWord = isCube ? 'n³' : 'n²';
  const offStr = offset === 0 ? '' : (offset > 0 ? ` + ${offset}` : ` - ${Math.abs(offset)}`);
  const sTxt = seq.slice(0, 4).join(', ');
  logical.push([
    "Number Series", "Medium",
    `Find the missing term in the series: ${sTxt}, ?`,
    makeNumOpts(ans, [2, -2, 5, -4]), 0,
    `Pattern is ${powerWord}${offStr} starting at n = ${base}. For n = ${base + 4}: ${ans}.`,
    `ഇത് ${powerWord}${offStr} (n = ${base} മുതൽ) എന്ന ക്രമമാണ്. n = ${base + 4} ആകുമ്പോൾ ഉത്തരം = ${ans}.`,
    `ഈ ശ്രേണിയിൽ വിട്ടുപോയ സംഖ്യ കണ്ടെത്തുക: ${sTxt}, ?`
  ]);
}

// Programmatic Family 4: Alternating Series
for (let i = 0; i < 15; i++) {
  const a0 = 5 + i * 2, da = 3 + (i % 4);
  const b0 = 40 + i * 3, db = -(2 + (i % 3));
  const seq = [a0, b0, a0 + da, b0 + db, a0 + 2 * da, b0 + 2 * db, a0 + 3 * da];
  const ans = seq[6];
  const sTxt = seq.slice(0, 6).join(', ');
  logical.push([
    "Number Series", "Medium",
    `Find the next term in the alternating series: ${sTxt}, ?`,
    makeNumOpts(ans, [da, -da, 2, -2]), 0,
    `Odd positions increase by +${da} (${a0}, ${a0 + da}, ${a0 + 2 * da}, ${ans}); even positions change by ${db}.`,
    `ഒറ്റ സ്ഥാനങ്ങളിലെ സംഖ്യകൾ +${da} വീതം കൂടുന്നു: ${a0 + 2 * da} + ${da} = ${ans}.`,
    `ഈ ഒന്നിടവിട്ട ശ്രേണിയിലെ അടുത്ത സംഖ്യ കണ്ടെത്തുക: ${sTxt}, ?`
  ]);
}

// Programmatic Family 5: Coding-Decoding (Caesar Shift)
const words = [
  "COMPUTER", "NETWORK", "PYTHON", "SYSTEM", "SERVER", "KERNEL",
  "MEMORY", "BINARY", "ROUTER", "PACKET", "CLIENT", "CODING",
  "MATRIX", "VECTOR", "SIGNAL", "DRIVER", "THREAD", "MODULE",
  "SYNTAX", "STRING", "BUFFER", "SOCKET", "SCRIPT", "CIPHER"
];
const sampleWords = [
  "LOGIC", "DEBUG", "STACK", "QUEUE", "ARRAY", "CACHE",
  "LINUX", "QUERY", "INDEX", "TOKEN", "FRAME", "PORTS"
];
for (let i = 0; i < 24; i++) {
  const shift = 1 + (i % 4);
  const w1 = words[i];
  const w2 = sampleWords[i % sampleWords.length];
  const c1 = shiftWord(w1, shift);
  const ans = shiftWord(w2, shift);
  logical.push([
    "Coding-Decoding", "Easy",
    `In a certain code language, '${w1}' is written as '${c1}'. How is '${w2}' written in that same code?`,
    makeStrOpts(ans, [shiftWord(w2, shift + 1), shiftWord(w2, shift - 1 || 5), shiftWord(w2, -shift)]), 0,
    `Each letter is shifted forward by +${shift} positions in the alphabet. Applying +${shift} to ${w2} gives ${ans}.`,
    `ഓരോ അക്ഷരവും അക്ഷരമാലയിൽ +${shift} സ്ഥാനം മുന്നോട്ട് നീക്കിയിരിക്കുന്നു. ${w2} → ${ans}.`,
    `ഒരു പ്രത്യേക കോഡ് ഭാഷയിൽ '${w1}' എന്നത് '${c1}' എന്ന് എഴുതിയാൽ, '${w2}' എങ്ങനെ എഴുതും?`
  ]);
}

// Programmatic Family 6: Coding-Decoding (Alphabet Sum)
const sumWords = [
  ["CAT", "DOG"], ["PEN", "BOX"], ["SUN", "MAP"], ["RAM", "CPU"], ["BIT", "NET"],
  ["WEB", "APP"], ["KEY", "LOG"], ["BUS", "HUB"], ["RUN", "SET"], ["TOP", "MAX"],
  ["BIN", "HEX"], ["GET", "PUT"], ["SQL", "XML"], ["API", "DNS"], ["TCP", "UDP"]
];
for (let i = 0; i < sumWords.length; i++) {
  const [w1, w2] = sumWords[i];
  const s1 = wordSum(w1);
  const ans = wordSum(w2);
  logical.push([
    "Coding-Decoding", "Easy",
    `If A = 1, B = 2, ..., Z = 26, and '${w1}' is coded as ${s1}, what is the code for '${w2}'?`,
    makeNumOpts(ans, [2, -2, 4, -1]), 0,
    `Sum the alphabet positions of ${w2}: ${w2.split('').map(c => `${c}(${c.charCodeAt(0) - 64})`).join(' + ')} = ${ans}.`,
    `അക്ഷരങ്ങളുടെ സ്ഥാനമൂല്യങ്ങൾ കൂട്ടുക: ${w2} = ${ans}.`,
    `A = 1, B = 2, ..., Z = 26 ആകുമ്പോൾ '${w1}' = ${s1} ആണെങ്കിൽ '${w2}' എത്രയായിരിക്കും?`
  ]);
}

// Programmatic Family 7: Reverse Alphabet Coding
const revPairs = [
  ["CODE", "DATA"], ["JAVA", "NODE"], ["BYTE", "WORD"], ["DISK", "FILE"], ["HOST", "PORT"],
  ["PING", "LINK"], ["LOCK", "SYNC"], ["TREE", "HEAP"], ["LOOP", "EXIT"], ["USER", "ROOT"]
];
for (const [w1, w2] of revPairs) {
  const c1 = reverseWordCode(w1);
  const ans = reverseWordCode(w2);
  logical.push([
    "Coding-Decoding", "Medium",
    `In a secret code, '${w1}' is coded as '${c1}'. How is '${w2}' coded?`,
    makeStrOpts(ans, [shiftWord(ans, 1), shiftWord(ans, -1), w2.split('').reverse().join('')]), 0,
    `Each letter is replaced by its reverse alphabet pair (A↔Z, B↔Y, ..., M↔N). Thus ${w2} → ${ans}.`,
    `ഓരോ അക്ഷരത്തിനും വിപരീത അക്ഷരമാലാ ജോഡി (A↔Z, B↔Y...) നൽകിയിരിക്കുന്നു. ${w2} → ${ans}.`,
    `ഒരു രഹസ്യ കോഡിൽ '${w1}' എന്നത് '${c1}' ആണെങ്കിൽ '${w2}' എങ്ങനെ കോഡ് ചെയ്യും?`
  ]);
}

// Programmatic Family 8: Direction Sense
const pythTriples = [
  [3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25],
  [12, 16, 20], [10, 24, 26], [15, 20, 25], [9, 40, 41], [12, 35, 37], [16, 30, 34],
  [18, 24, 30], [20, 21, 29], [21, 28, 35], [15, 36, 39], [24, 32, 40], [14, 48, 50]
];
const dirCombos = [
  ["North", "right (East)", "വടക്കോട്ട്", "വലത്തോട്ട് (കിഴക്കോട്ട്)"],
  ["East", "right (South)", "കിഴക്കോട്ട്", "വലത്തോട്ട് (തെക്കോട്ട്)"],
  ["South", "right (West)", "തെക്കോട്ട്", "വലത്തോട്ട് (പടിഞ്ഞാറോട്ട്)"],
  ["West", "right (North)", "പടിഞ്ഞാറോട്ട്", "വലത്തോട്ട് (വടക്കോട്ട്)"],
  ["North", "left (West)", "വടക്കോട്ട്", "ഇടത്തോട്ട് (പടിഞ്ഞാറോട്ട്)"],
  ["South", "left (East)", "തെക്കോട്ട്", "ഇടത്തോട്ട് (കിഴക്കോട്ട്)"]
];
for (let i = 0; i < pythTriples.length; i++) {
  const [a, b, c] = pythTriples[i];
  const [d1, d2, d1ml, d2ml] = dirCombos[i % dirCombos.length];
  logical.push([
    "Direction Sense", "Easy",
    `A person walks ${a} km ${d1}, then turns ${d2} and walks ${b} km. What is the shortest distance from the starting point?`,
    makeNumOpts(c, [2, -2, a + b - c, 4], '', ' km'), 0,
    `The path forms a right triangle: √(${a}² + ${b}²) = √(${a * a + b * b}) = ${c} km.`,
    `പൈതഗോറസ് സിദ്ധാന്തം അനുസരിച്ച് കുറഞ്ഞ ദൂരം = √(${a}² + ${b}²) = ${c} km.`,
    `ഒരാൾ ${a} കി.മീ ${d1ml} നടന്ന് ശേഷം ${d2ml} തിരിഞ്ഞ് ${b} കി.മീ നടന്നു. തുടങ്ങിയ സ്ഥലത്തുനിന്നുള്ള ഏറ്റവും കുറഞ്ഞ ദൂരം എത്ര?`
  ]);
}

// Programmatic Family 9: Clock Angle Problems
const clockTimes = [
  [3, 30], [4, 20], [5, 10], [6, 30], [7, 20], [8, 40],
  [9, 30], [10, 10], [2, 30], [1, 30], [4, 40], [5, 40],
  [8, 20], [10, 20], [11, 10], [2, 20], [7, 30], [3, 40]
];
for (const [h, m] of clockTimes) {
  const raw = Math.abs(30 * h - 5.5 * m);
  const ans = Math.min(raw, 360 - raw);
  const hh = String(h).padStart(2, '0');
  const mm = String(m).padStart(2, '0');
  logical.push([
    "Calendar & Clocks", "Medium",
    `What is the acute/smaller angle between the hour hand and minute hand of a clock at ${hh}:${mm}?`,
    makeNumOpts(ans, [5, -5, 10, 15], '', '°'), 0,
    `Angle = |30H - 5.5M| = |30(${h}) - 5.5(${m})| = |${30 * h} - ${5.5 * m}| = ${raw}°. Smaller angle = ${ans}°.`,
    `സൂത്രവാക്യം |30H - 5.5M| = |${30 * h} - ${5.5 * m}| = ${ans}°.`,
    `സമയം ${hh}:${mm} ആകുമ്പോൾ ക്ലോക്കിലെ മണിക്കൂർ സൂചിയും മിനിറ്റ് സൂചിയും തമ്മിലുള്ള ചെറിയ കോൺ എത്ര ഡിഗ്രി ആയിരിക്കും?`
  ]);
}

// Programmatic Family 10: Math Symbol Substitution
for (let i = 0; i < 16; i++) {
  const a = 12 + i * 2;
  const b = 3 + (i % 4);
  const c = 2 + (i % 5);
  const d = 4 + (i % 6);
  const prod = b * c;
  const ans = a + prod - d;
  logical.push([
    "Mathematical Operations", "Easy",
    `If 'P' means '+', 'Q' means '×', and 'R' means '-', what is the value of: ${a} P ${b} Q ${c} R ${d}?`,
    makeNumOpts(ans, [2, -2, 5, -4]), 0,
    `Substitute symbols: ${a} + ${b} × ${c} - ${d}. By BODMAS: ${a} + ${prod} - ${d} = ${ans}.`,
    `ചിഹ്നങ്ങൾ നൽകിയാൽ ${a} + ${b} × ${c} - ${d}. BODMAS പ്രകാരം = ${a} + ${prod} - ${d} = ${ans}.`,
    `'P' എന്നാൽ '+', 'Q' എന്നാൽ '×', 'R' എന്നാൽ '-' ആണെങ്കിൽ, ${a} P ${b} Q ${c} R ${d} എത്ര?`
  ]);
}

// Programmatic Family 11: Letter Series
for (let i = 0; i < 15; i++) {
  const start = i % 10;
  const gap = 2 + (i % 3);
  const seq = [];
  for (let k = 0; k < 5; k++) {
    const ch1 = String.fromCharCode(65 + ((start + k * gap) % 26));
    const ch2 = String.fromCharCode(65 + ((start + k * gap + 1) % 26));
    seq.push(ch1 + ch2);
  }
  const ans = seq[4];
  const sTxt = seq.slice(0, 4).join(', ');
  logical.push([
    "Letter Series", "Easy",
    `Find the next term in the letter series: ${sTxt}, ?`,
    makeStrOpts(ans, [shiftWord(ans, 1), shiftWord(ans, 2), shiftWord(ans, -1)]), 0,
    `Each pair advances by +${gap} letters in the alphabet. Next pair after ${seq[3]} is ${ans}.`,
    `ഓരോ ജോഡിയും അക്ഷരമാലയിൽ +${gap} വീതം മുന്നോട്ട് പോകുന്നു. അടുത്ത പദം ${ans} ആണ്.`,
    `ഈ അക്ഷരശ്രേണിയിലെ അടുത്ത പദം കണ്ടെത്തുക: ${sTxt}, ?`
  ]);
}

// ==================== NUMERICAL ABILITY ====================
const numerical = [];

const pctPairs = [
  [12, 250], [15, 420], [18, 350], [24, 450], [35, 280],
  [22, 500], [16, 625], [28, 350], [45, 240], [14, 550]
];
for (const [p, n] of pctPairs) {
  const ans = (p * n) / 100;
  numerical.push([
    "Percentages", "Easy",
    `What is ${p}% of ${n}?`,
    makeNumOpts(ans, [3, -3, 6, -5]), 0,
    `${p}% of ${n} = (${p} / 100) × ${n} = ${ans}.`,
    `${n}-ന്റെ ${p}% = (${p} × ${n}) / 100 = ${ans}.`,
    `${n}-ന്റെ ${p}% എത്രയാണ്?`
  ]);
}

const succPairs = [
  [10, 20], [20, 10], [15, 20], [25, 20], [10, 30],
  [20, 20], [30, 10], [20, 25], [10, 10], [40, 10]
];
for (const [x, y] of succPairs) {
  const ans = x - y - (x * y) / 100;
  const label = ans > 0 ? `${ans}% increase` : (ans < 0 ? `${Math.abs(ans)}% decrease` : 'No change (0%)');
  const distractors = [
    `${Math.abs(x - y) + 2}% increase`,
    `${Math.abs(x - y) + 4}% decrease`,
    `${x + y}% increase`,
    `No change (0%)`
  ].filter((d) => d !== label);
  numerical.push([
    "Percentages", "Medium",
    `A price is first increased by ${x}% and then decreased by ${y}%. What is the net percentage change?`,
    makeStrOpts(label, distractors), 0,
    `Net change = +${x} - ${y} - (${x}×${y})/100 = ${ans}% (${label}).`,
    `ആകെ മാറ്റം = ${x} - ${y} - (${x}×${y})/100 = ${ans}% (${label}).`,
    `ഒരു സാധനത്തിന്റെ വില ആദ്യം ${x}% കൂട്ടുകയും പിന്നീട് ${y}% കുറയ്ക്കുകയും ചെയ്താൽ ആകെ എത്ര ശതമാനം മാറ്റമുണ്ടാകും?`
  ]);
}

const plCases = [
  [400, 20], [500, 15], [600, 25], [800, 12], [750, 20],
  [900, 10], [1200, 15], [1500, 20], [650, 10], [1000, 18]
];
for (const [cp, p] of plCases) {
  const sp = cp + (cp * p) / 100;
  numerical.push([
    "Profit & Loss", "Easy",
    `An item bought for ₹${cp} is sold at a ${p}% profit. What is the selling price?`,
    makeNumOpts(sp, [20, -20, 40, -15], '₹'), 0,
    `SP = CP × (1 + ${p}/100) = ${cp} × ${1 + p / 100} = ₹${sp}.`,
    `വിൽപ്പന വില = ${cp} + (${cp} × ${p}/100) = ₹${sp}.`,
    `₹${cp}-ന് വാങ്ങിയ ഒരു സാധനം ${p}% ലാഭത്തിന് വിറ്റാൽ വിൽപ്പന വില എത്ര?`
  ]);
}

const discCases = [
  [500, 10], [800, 15], [1200, 25], [1500, 20], [2000, 12],
  [600, 20], [1000, 15], [2500, 10], [900, 20], [1600, 25]
];
for (const [mp, d] of discCases) {
  const sp = mp - (mp * d) / 100;
  numerical.push([
    "Profit & Loss", "Easy",
    `A laptop accessory has a marked price of ₹${mp} and is offered at a ${d}% discount. What is the final selling price?`,
    makeNumOpts(sp, [25, -25, 50, -30], '₹'), 0,
    `Discount = ${d}% of ${mp} = ₹${(mp * d) / 100}. Selling Price = ${mp} - ${(mp * d) / 100} = ₹${sp}.`,
    `ഡിസ്കൗണ്ട് = ₹${(mp * d) / 100}. വിൽപ്പന വില = ${mp} - ${(mp * d) / 100} = ₹${sp}.`,
    `₹${mp} പരസ്യവിലയുള്ള സാധനത്തിന് ${d}% ഡിസ്കൗണ്ട് നൽകിയാൽ വിൽപ്പന വില എത്ര?`
  ]);
}

const siCases = [
  [2000, 5, 3], [4000, 8, 2], [5000, 6, 4], [3000, 10, 3], [6000, 7, 2],
  [8000, 5, 4], [2500, 8, 3], [10000, 9, 2], [4500, 6, 2], [7500, 4, 3]
];
for (const [P, R, T] of siCases) {
  const si = (P * R * T) / 100;
  numerical.push([
    "Simple & Compound Interest", "Easy",
    `Find the Simple Interest on ₹${P} at ${R}% per annum for ${T} years.`,
    makeNumOpts(si, [40, -40, 80, -60], '₹'), 0,
    `SI = (P × R × T) / 100 = (${P} × ${R} × ${T}) / 100 = ₹${si}.`,
    `സാധാരണ പലിശ = (${P} × ${R} × ${T}) / 100 = ₹${si}.`,
    `₹${P}-ന് ${R}% വാർഷിക നിരക്കിൽ ${T} വർഷത്തെ സാധാരണ പലിശ (Simple Interest) എത്ര?`
  ]);
}

const ciCases = [
  [1000, 10, 2], [2000, 10, 2], [4000, 5, 2], [5000, 10, 2], [8000, 5, 2],
  [10000, 10, 2], [10000, 20, 2], [5000, 20, 2], [2500, 10, 2], [1000, 10, 3]
];
for (const [P, R, T] of ciCases) {
  const amt = Math.round(P * Math.pow(1 + R / 100, T));
  const ci = amt - P;
  numerical.push([
    "Simple & Compound Interest", "Medium",
    `Find the Compound Interest on ₹${P} at ${R}% per annum compounded annually for ${T} years.`,
    makeNumOpts(ci, [20, -20, 50, -10], '₹'), 0,
    `Amount = ${P} × (1 + ${R}/100)^${T} = ₹${amt}. CI = ${amt} - ${P} = ₹${ci}.`,
    `ആകെ തുക = ${P} × (1 + ${R}/100)^${T} = ₹${amt}. കൂട്ടുപലിശ = ${amt} - ${P} = ₹${ci}.`,
    `₹${P}-ന് ${R}% നിരക്കിൽ ${T} വർഷത്തെ കൂട്ടുപലിശ (Compound Interest) എത്ര?`
  ]);
}

const cleanTW = [
  [10, 15, 6], [12, 24, 8], [6, 12, 4], [20, 30, 12], [15, 30, 10], [10, 40, 8],
  [12, 36, 9], [8, 24, 6], [18, 36, 12], [24, 48, 16], [12, 4, 3], [20, 5, 4],
  [30, 15, 10], [18, 9, 6], [40, 10, 8], [15, 60, 12], [21, 28, 12], [14, 35, 10]
];
for (const [a, b, ans] of cleanTW) {
  numerical.push([
    "Time & Work", "Medium",
    `A can complete a job in ${a} days and B can complete the same job in ${b} days. In how many days can they complete it working together?`,
    makeNumOpts(ans, [1, -1, 2, 3], '', ' days'), 0,
    `Combined rate = 1/${a} + 1/${b} = (${a + b})/(${a * b}) = 1/${ans} job/day → ${ans} days.`,
    `ഒരുമിച്ച് എടുക്കുന്ന സമയം = (${a} × ${b}) / (${a} + ${b}) = ${ans} ദിവസം.`,
    `A-യ്ക്ക് ഒരു ജോലി ${a} ദിവസവും B-യ്ക്ക് ${b} ദിവസവും കൊണ്ട് തീർക്കാം. ഇരുവരും ഒരുമിച്ച് എത്ര ദിവസം കൊണ്ട് ആ ജോലി പൂർത്തിയാക്കും?`
  ]);
}

const pipeCases = [
  [10, 15, 30], [12, 20, 30], [6, 10, 15], [8, 12, 24], [15, 20, 60], [10, 12, 60],
  [4, 6, 12], [6, 12, 12], [12, 18, 36], [9, 18, 18], [5, 10, 10], [8, 24, 12]
];
for (const [fill, empty, ans] of pipeCases) {
  numerical.push([
    "Pipes & Cisterns", "Medium",
    `Pipe A can fill a tank in ${fill} hours while Pipe B can empty the full tank in ${empty} hours. If both are opened together, how many hours will it take to fill the tank?`,
    makeNumOpts(ans, [2, -2, 4, -3], '', ' hours'), 0,
    `Net fill rate = 1/${fill} - 1/${empty} = 1/${ans} tank/hour → ${ans} hours.`,
    `ആകെ നിരക്ക് = 1/${fill} - 1/${empty} = 1/${ans}. അതിനാൽ ടാങ്ക് നിറയാൻ ${ans} മണിക്കൂർ വേണം.`,
    `പൈപ്പ് A-യ്ക്ക് ഒരു ടാങ്ക് ${fill} മണിക്കൂറിൽ നിറയ്ക്കാനും, പൈപ്പ് B-യ്ക്ക് ${empty} മണിക്കൂറിൽ കാലിയാക്കാനും കഴിയും. രണ്ടും ഒരുമിച്ച് തുറന്നാൽ ടാങ്ക് നിറയാൻ എത്ര മണിക്കൂർ എടുക്കും?`
  ]);
}

const speedCases = [
  [36, 10], [54, 15], [72, 20], [90, 25], [108, 30], [126, 35], [144, 40], [18, 5]
];
for (const [kmh, ms] of speedCases) {
  numerical.push([
    "Time, Speed & Distance", "Easy",
    `A train travels at ${kmh} km/h. What is its speed in m/s?`,
    makeNumOpts(ms, [2, -2, 5, 4], '', ' m/s'), 0,
    `To convert km/h to m/s, multiply by 5/18: ${kmh} × 5/18 = ${ms} m/s.`,
    `km/h-നെ m/s ആക്കാൻ 5/18 കൊണ്ട് ഗുണിക്കുക: ${kmh} × 5/18 = ${ms} m/s.`,
    `${kmh} km/h വേഗതയിൽ ഓടുന്ന ട്രെയിനിന്റെ വേഗത m/s-ൽ എത്രയാണ്?`
  ]);
}

const trainCases = [
  [150, 54, 10], [200, 72, 10], [250, 90, 10], [300, 54, 20], [180, 36, 18],
  [240, 72, 12], [300, 108, 10], [400, 72, 20], [120, 36, 12], [360, 72, 18]
];
for (const [len, kmh, sec] of trainCases) {
  const ms = (kmh * 5) / 18;
  numerical.push([
    "Time, Speed & Distance", "Medium",
    `A train ${len} m long runs at ${kmh} km/h. How many seconds does it take to pass a stationary electric pole?`,
    makeNumOpts(sec, [2, -2, 4, -3], '', ' seconds'), 0,
    `Speed = ${kmh} × 5/18 = ${ms} m/s. Time = Distance / Speed = ${len} / ${ms} = ${sec} seconds.`,
    `വേഗത = ${ms} m/s. സമയം = ${len} / ${ms} = ${sec} സെക്കൻഡ്.`,
    `${len} മീറ്റർ നീളമുള്ള ട്രെയിൻ ${kmh} km/h വേഗതയിൽ ഓടുമ്പോൾ ഒരു ഇലക്ട്രിക് പോസ്റ്റ് കടന്നുപോകാൻ എത്ര സെക്കൻഡ് എടുക്കും?`
  ]);
}

const avgSpeedCases = [
  [30, 60, 40], [40, 60, 48], [20, 30, 24], [60, 90, 72], [20, 60, 30], [30, 45, 36]
];
for (const [u, v, ans] of avgSpeedCases) {
  numerical.push([
    "Time, Speed & Distance", "Medium",
    `A car travels from City A to City B at ${u} km/h and returns along the same route at ${v} km/h. What is its average speed for the round trip?`,
    makeNumOpts(ans, [2, -2, Math.round((u + v) / 2) - ans || 4, 5], '', ' km/h'), 0,
    `For equal distances, Average Speed = 2uv/(u + v) = (2 × ${u} × ${v}) / (${u + v}) = ${ans} km/h.`,
    `തുല്യ ദൂരത്തിന് ശരാശരി വേഗത = 2uv/(u+v) = (2×${u}×${v})/(${u + v}) = ${ans} km/h.`,
    `ഒരു കാർ A-യിൽ നിന്ന് B-യിലേക്ക് ${u} km/h വേഗതയിൽ പോയി ${v} km/h വേഗതയിൽ തിരികെ വന്നു. ആകെ യാത്രയുടെ ശരാശരി വേഗത എത്ര?`
  ]);
}

const boatCases = [
  [12, 4], [15, 3], [18, 6], [10, 2], [20, 5],
  [14, 2], [16, 4], [22, 6], [9, 3], [25, 5]
];
for (const [b, s] of boatCases) {
  const down = b + s, up = b - s;
  const dist = down * 3;
  numerical.push([
    "Boats & Streams", "Medium",
    `A boat's speed in still water is ${b} km/h and the stream speed is ${s} km/h. How far does it travel downstream in 3 hours?`,
    makeNumOpts(dist, [6, -6, 12, -3], '', ' km'), 0,
    `Downstream speed = ${b} + ${s} = ${down} km/h (upstream = ${up} km/h). Distance in 3 hours = ${down} × 3 = ${dist} km.`,
    `ഒഴുക്കിനനുസരിച്ചുള്ള വേഗത = ${b} + ${s} = ${down} km/h. 3 മണിക്കൂറിൽ ദൂരം = ${down} × 3 = ${dist} km.`,
    `നിശ്ചലജലത്തിൽ ബോട്ടിന്റെ വേഗത ${b} km/h ഉം ഒഴുക്കിന്റെ വേഗത ${s} km/h ഉം ആണ്. ഒഴുക്കിനനുസരിച്ച് 3 മണിക്കൂറിൽ ബോട്ട് എത്ര ദൂരം സഞ്ചരിക്കും?`
  ]);
}

const ratioCases = [
  [2, 3, 500], [3, 5, 800], [4, 5, 900], [2, 5, 700], [3, 4, 1400], [5, 7, 1200],
  [3, 7, 1000], [4, 7, 1100], [5, 6, 1100], [2, 7, 900], [3, 8, 1100], [5, 9, 1400],
  [1, 4, 1500], [3, 2, 1250], [7, 3, 2000], [5, 3, 1600]
];
for (const [r1, r2, total] of ratioCases) {
  const share1 = (total * r1) / (r1 + r2);
  const share2 = (total * r2) / (r1 + r2);
  const larger = Math.max(share1, share2);
  numerical.push([
    "Ratio & Proportion", "Easy",
    `₹${total} is divided between A and B in the ratio ${r1} : ${r2}. What is the LARGER share?`,
    makeNumOpts(larger, [50, -50, 100, -25], '₹'), 0,
    `Total parts = ${r1 + r2}. Larger share = (${Math.max(r1, r2)}/${r1 + r2}) × ${total} = ₹${larger}.`,
    `ആകെ ഭാഗങ്ങൾ = ${r1 + r2}. വലിയ വിഹിതം = (${Math.max(r1, r2)}/${r1 + r2}) × ${total} = ₹${larger}.`,
    `₹${total} എന്ന തുക A, B എന്നിവർക്ക് ${r1} : ${r2} അംശബന്ധത്തിൽ വീതിച്ചാൽ വലിയ വിഹിതം എത്ര?`
  ]);
}

const avgCases = [
  [5, 24, 30], [6, 18, 25], [4, 35, 45], [5, 40, 52], [8, 22, 31],
  [9, 30, 40], [7, 25, 33], [4, 50, 60], [6, 32, 39], [5, 16, 22]
];
for (const [n, oldAvg, added] of avgCases) {
  const newAvg = (n * oldAvg + added) / (n + 1);
  if (Number.isInteger(newAvg)) {
    numerical.push([
      "Averages", "Easy",
      `The average of ${n} numbers is ${oldAvg}. If a new number ${added} is included, what is the new average?`,
      makeNumOpts(newAvg, [1, -1, 2, 3]), 0,
      `Old sum = ${n} × ${oldAvg} = ${n * oldAvg}. New sum = ${n * oldAvg + added}. New average = ${n * oldAvg + added} / ${n + 1} = ${newAvg}.`,
      `പുതിയ ആകെ തുക = ${n * oldAvg} + ${added} = ${n * oldAvg + added}. പുതിയ ശരാശരി = ${n * oldAvg + added} / ${n + 1} = ${newAvg}.`,
      `${n} സംഖ്യകളുടെ ശരാശരി ${oldAvg} ആണ്. ${added} എന്ന പുതിയ സംഖ്യ കൂടി ചേർത്താൽ പുതിയ ശരാശരി എത്ര?`
    ]);
  }
}

const ageCases = [
  [3, 10, 2, 10], [4, 5, 3, 10], [3, 12, 2, 12], [5, 6, 3, 6],
  [4, 8, 2, 4], [3, 15, 2, 15], [5, 10, 3, 10], [4, 6, 3, 12]
];
for (const [m1, yrs, m2, sonAge] of ageCases) {
  const fatherAge = m1 * sonAge;
  numerical.push([
    "Problems on Ages", "Medium",
    `A father is currently ${m1} times as old as his son. After ${yrs} years, he will be ${m2} times as old as his son. What is the father's present age?`,
    makeNumOpts(fatherAge, [4, -4, 6, -6], '', ' years'), 0,
    `Let son = x, father = ${m1}x. Then ${m1}x + ${yrs} = ${m2}(x + ${yrs}) → x = ${sonAge}. Father = ${m1} × ${sonAge} = ${fatherAge} years.`,
    `മകന്റെ വയസ്സ് x ആയാൽ ${m1}x + ${yrs} = ${m2}(x + ${yrs}) → x = ${sonAge}. അച്ഛന്റെ വയസ്സ് = ${fatherAge}.`,
    `അച്ഛന്റെ ഇപ്പോഴത്തെ പ്രായം മകന്റെ പ്രായത്തിന്റെ ${m1} മടങ്ങാണ്. ${yrs} വർഷത്തിന് ശേഷം ${m2} മടങ്ങാകും. അച്ഛന്റെ ഇപ്പോഴത്തെ പ്രായം എത്ര?`
  ]);
}

function gcd(a, b) { return b === 0 ? a : gcd(b, a % b); }
const lcmPairs = [
  [12, 18], [15, 20], [18, 24], [14, 21], [16, 24],
  [20, 30], [24, 36], [12, 15], [25, 35], [28, 42]
];
for (const [a, b] of lcmPairs) {
  const g = gcd(a, b);
  const l = (a * b) / g;
  numerical.push([
    "Number System (HCF & LCM)", "Easy",
    `Find the LCM (Least Common Multiple) of ${a} and ${b}.`,
    makeNumOpts(l, [g, -g, 2 * g, 6]), 0,
    `HCF(${a}, ${b}) = ${g}. LCM = (${a} × ${b}) / ${g} = ${l}.`,
    `${a}, ${b} എന്നിവയുടെ ഉ.സാ.ഘ = ${g}. ല.സാ.ഗു (LCM) = (${a} × ${b}) / ${g} = ${l}.`,
    `${a}, ${b} എന്നീ സംഖ്യകളുടെ ല.സാ.ഗു (LCM) എത്രയാണ്?`
  ]);
}

const unitCases = [
  [7, 25, 7], [3, 42, 9], [2, 33, 2], [8, 21, 8], [4, 51, 4],
  [9, 36, 1], [7, 44, 1], [3, 35, 7], [2, 50, 4], [6, 99, 6]
];
for (const [base, exp, ans] of unitCases) {
  numerical.push([
    "Number System (HCF & LCM)", "Medium",
    `What is the unit digit (last digit) of ${base}^${exp}?`,
    makeNumOpts(ans, [2, -2, 3, 1].map((d) => ((ans + d + 10) % 10) - ans)), 0,
    `Unit digits of powers repeat in cycles of at most 4. Reducing exponent ${exp} mod 4 gives unit digit ${ans}.`,
    `ഘാതങ്ങളുടെ ഒറ്റയുടെ സ്ഥാനത്തെ അക്കം 4-ന്റെ ചക്രത്തിൽ ആവർത്തിക്കുന്നു. ${base}^${exp}-ന്റെ അവസാന അക്കം ${ans} ആണ്.`,
    `${base}^${exp} എന്നതിന്റെ ഒറ്റയുടെ സ്ഥാനത്തെ അക്കം (unit digit) എത്ര?`
  ]);
}

function fact(n) { let f = 1; for (let i = 2; i <= n; i++) f *= i; return f; }
function nCr(n, r) { return fact(n) / (fact(r) * fact(n - r)); }
function nPr(n, r) { return fact(n) / fact(n - r); }
const combCases = [[6, 2], [7, 2], [8, 2], [6, 3], [7, 3], [8, 3], [9, 2], [10, 2]];
for (const [n, r] of combCases) {
  const ans = nCr(n, r);
  numerical.push([
    "Permutations & Combinations", "Medium",
    `In how many ways can a committee of ${r} engineers be chosen from ${n} candidates?`,
    makeNumOpts(ans, [4, -4, 6, nPr(n, r) - ans]), 0,
    `Number of combinations C(${n}, ${r}) = ${n}! / (${r}! × ${n - r}!) = ${ans}.`,
    `തിരഞ്ഞെടുക്കാവുന്ന രീതികൾ = C(${n}, ${r}) = ${ans}.`,
    `${n} ഉദ്യോഗാർത്ഥികളിൽ നിന്ന് ${r} എഞ്ചിനീയർമാരുടെ ഒരു കമ്മിറ്റി എത്ര രീതിയിൽ തിരഞ്ഞെടുക്കാം?`
  ]);
}

const probCases = [
  ["A fair six-sided die is rolled once. What is the probability of getting an even number?", ["1/2", "1/3", "2/3", "1/6"], 0, "Even outcomes are {2, 4, 6} out of 6 → 3/6 = 1/2.", "ഇരട്ട സംഖ്യകൾ {2, 4, 6}: സാധ്യത = 3/6 = 1/2.", "ഒരു പകിട ഉരുട്ടുമ്പോൾ ഇരട്ട സംഖ്യ ലഭിക്കാനുള്ള സാധ്യത എത്ര?"],
  ["Two fair coins are tossed simultaneously. What is the probability of getting at least one Head?", ["1/4", "1/2", "3/4", "1"], 2, "Outcomes: {HH, HT, TH, TT}. Three have at least one Head → 3/4.", "ആകെ ഫലങ്ങൾ 4 (HH, HT, TH, TT); കുറഞ്ഞത് ഒരു Head ഉള്ളത് 3 → 3/4.", "രണ്ട് നാണയങ്ങൾ ഒരുമിച്ച് ടോസ് ചെയ്യുമ്പോൾ കുറഞ്ഞത് ഒരു Head ലഭിക്കാനുള്ള സാധ്യത എത്ര?"],
  ["A bag has 4 red and 6 blue balls. One ball is drawn at random. What is the probability that it is red?", ["2/5", "3/5", "1/2", "1/4"], 0, "Total balls = 10; red = 4 → 4/10 = 2/5.", "ആകെ 10 പന്തുകളിൽ 4 ചുവപ്പ് → 4/10 = 2/5.", "ഒരു ബാഗിൽ 4 ചുവപ്പും 6 നീലയും പന്തുകളുണ്ട്. ഒരെണ്ണം എടുത്താൽ അത് ചുവപ്പാകാനുള്ള സാധ്യത എത്ര?"],
  ["Two dice are rolled simultaneously. What is the probability of getting a sum of 7?", ["1/6", "1/9", "1/12", "5/36"], 0, "Pairs summing to 7: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) → 6/36 = 1/6.", "തുക 7 വരുന്ന ജോഡികൾ 6 എണ്ണം (ആകെ 36): 6/36 = 1/6.", "രണ്ട് പകിടകൾ ഒരുമിച്ച് ഉരുട്ടുമ്പോൾ തുക 7 ലഭിക്കാനുള്ള സാധ്യത എത്ര?"],
  ["A card is drawn at random from a standard 52-card deck. What is the probability of drawing a King?", ["1/13", "1/26", "1/52", "1/4"], 0, "There are 4 Kings in 52 cards → 4/52 = 1/13.", "52 കാർഡുകളിൽ 4 കിംഗ് ഉണ്ട് → 4/52 = 1/13.", "52 ചീട്ടുകളുള്ള ഒരു കട്ടയിൽ നിന്ന് ഒരെണ്ണം എടുത്താൽ അത് 'കിംഗ്' ആകാനുള്ള സാധ്യത എത്ര?"],
  ["In how many distinct ways can the letters of the word 'CODE' be arranged?", ["12", "16", "24", "6"], 2, "4 distinct letters can be arranged in 4! = 24 ways.", "വ്യത്യസ്തമായ 4 അക്ഷരങ്ങൾ 4! = 24 രീതിയിൽ ക്രമീകരിക്കാം.", "'CODE' എന്ന വാക്കിലെ അക്ഷരങ്ങൾ എത്ര വ്യത്യസ്ത രീതികളിൽ ക്രമീകരിക്കാം?"],
  ["In how many distinct ways can the letters of the word 'DATA' be arranged?", ["24", "12", "6", "16"], 1, "4 letters with 'A' repeated twice: 4! / 2! = 24 / 2 = 12.", "'A' രണ്ട് തവണ ആവർത്തിക്കുന്നതിനാൽ 4! / 2! = 12 രീതികൾ.", "'DATA' എന്ന വാക്കിലെ അക്ഷരങ്ങൾ എത്ര വ്യത്യസ്ത രീതികളിൽ ക്രമീകരിക്കാം?"],
  ["A fair die is rolled once. What is the probability of getting a prime number?", ["1/2", "1/3", "2/3", "1/6"], 0, "Primes on a die are {2, 3, 5} (1 is not prime) → 3/6 = 1/2.", "അഭാജ്യ സംഖ്യകൾ {2, 3, 5}: സാധ്യത = 3/6 = 1/2.", "ഒരു പകിട ഉരുട്ടുമ്പോൾ അഭാജ്യ സംഖ്യ (prime number) ലഭിക്കാനുള്ള സാധ്യത എത്ര?"]
];
for (const [q, opts, a, exp, expMl, qMl] of probCases) {
  numerical.push(["Probability & Combinatorics", "Easy", q, opts, a, exp, expMl, qMl]);
}

const rectCases = [[12, 8], [15, 10], [20, 14], [18, 12], [25, 16], [14, 9], [30, 12]];
for (const [l, w] of rectCases) {
  const area = l * w;
  const perim = 2 * (l + w);
  numerical.push([
    "Mensuration", "Easy",
    `A rectangular hall is ${l} m long and ${w} m wide. What is its area and perimeter respectively?`,
    makeStrOpts(`${area} m², ${perim} m`, [`${perim} m², ${area} m`, `${area + 10} m², ${perim} m`, `${area} m², ${perim + 4} m`]), 0,
    `Area = l × w = ${l} × ${w} = ${area} m². Perimeter = 2(l + w) = 2(${l + w}) = ${perim} m.`,
    `വിസ്തീർണ്ണം = ${l} × ${w} = ${area} m²; ചുറ്റളവ് = 2(${l} + ${w}) = ${perim} m.`,
    `${l} മീറ്റർ നീളവും ${w} മീറ്റർ വീതിയുമുള്ള ചതുരാകൃതിയിലുള്ള ഹാളിന്റെ വിസ്തീർണ്ണവും ചുറ്റളവും യഥാക്രമം എത്ര?`
  ]);
}

const circleCases = [[7, 154, 44], [14, 616, 88], [21, 1386, 132], [28, 2464, 176], [35, 3850, 220]];
for (const [r, area, circ] of circleCases) {
  numerical.push([
    "Mensuration", "Easy",
    `Find the area of a circle of radius ${r} cm (use π = 22/7).`,
    makeNumOpts(area, [22, -22, 44, circ - area || 14], '', ' cm²'), 0,
    `Area = πr² = (22/7) × ${r} × ${r} = ${area} cm².`,
    `വൃത്തത്തിന്റെ വിസ്തീർണ്ണം = (22/7) × ${r}² = ${area} cm².`,
    `${r} സെ.മീ ആരമുള്ള വൃത്തത്തിന്റെ വിസ്തീർണ്ണം എത്ര (π = 22/7)?`
  ]);
}
numerical.push(
  [
    "Mensuration", "Medium",
    "What is the volume of a cube whose side length is 6 cm?",
    ["36 cm³", "216 cm³", "108 cm³", "144 cm³"], 1,
    "Volume of a cube = a³ = 6³ = 216 cm³.",
    "ക്യൂബിന്റെ വ്യാപ്തം = a³ = 6³ = 216 cm³.",
    "6 സെ.മീ വശമുള്ള ഒരു സമചതുരക്കട്ടയുടെ (cube) വ്യാപ്തം എത്ര?"
  ],
  [
    "Mensuration", "Medium",
    "What is the total surface area of a cube whose edge is 5 cm?",
    ["125 cm²", "150 cm²", "100 cm²", "75 cm²"], 1,
    "Total surface area of a cube = 6a² = 6 × 25 = 150 cm².",
    "ക്യൂബിന്റെ ആകെ ഉപരിതല വിസ്തീർണ്ണം = 6a² = 6 × 25 = 150 cm².",
    "5 സെ.മീ വശമുള്ള ഒരു ക്യൂബിന്റെ ആകെ ഉപരിതല വിസ്തീർണ്ണം എത്ര?"
  ]
);

module.exports = { logical, numerical };

// General Knowledge (~100 unique curated questions: C-DAC, Indian IT, ISRO/Science, Polity, Geography/Kerala, History, Economy, Static GK)
// English (~100 unique curated questions: Synonyms, Antonyms, Grammar/Error Spotting, Prepositions, Idioms, One-Word, Voice/Speech, Spelling)
// Format: [topic, difficulty, question, options[4], answerIndex, explanation, explanation_ml]

const gk = [
  // ==================== C-DAC & INDIAN IT / DIGITAL INDIA ====================
  [
    "C-DAC & Indian IT", "Easy",
    "Where is the corporate headquarters of C-DAC (Centre for Development of Advanced Computing) located?",
    ["New Delhi", "Pune", "Bengaluru", "Hyderabad"], 1,
    "C-DAC was established in 1988 with its headquarters in Pune, Maharashtra.",
    "C-DAC-ന്റെ ആസ്ഥാനം മഹാരാഷ്ട്രയിലെ പൂനെയിലാണ് (1988-ൽ സ്ഥാപിതമായി)."
  ],
  [
    "C-DAC & Indian IT", "Easy",
    "Which was India's first indigenous supercomputer built by C-DAC in 1991?",
    ["PARAM 8000", "AIRAWAT", "Pratyush", "Mihir"], 0,
    "PARAM 8000, developed by C-DAC under Dr. Vijay Bhatkar in 1991, was India's first indigenous supercomputer.",
    "1991-ൽ ഡോ. വിജയ് ഭട്കറുടെ നേതൃത്വത്തിൽ C-DAC നിർമ്മിച്ച ഇന്ത്യയിലെ ആദ്യ സൂപ്പർകമ്പ്യൂട്ടറാണ് PARAM 8000."
  ],
  [
    "C-DAC & Indian IT", "Easy",
    "Who is widely regarded as the architect of India's PARAM supercomputer series and founding director of C-DAC?",
    ["Dr. A.P.J. Abdul Kalam", "Dr. Vijay P. Bhatkar", "N. R. Narayana Murthy", "Sam Pitroda"], 1,
    "Dr. Vijay P. Bhatkar led C-DAC's national initiative to build PARAM supercomputers.",
    "ഇന്ത്യയുടെ PARAM സൂപ്പർകമ്പ്യൂട്ടർ പരമ്പരയുടെ ശില്പി ഡോ. വിജയ് പി. ഭട്കർ ആണ്."
  ],
  [
    "C-DAC & Indian IT", "Easy",
    "C-DAC operates as an autonomous scientific society under which Union Ministry of India?",
    ["Ministry of Science and Technology", "Ministry of Electronics and Information Technology (MeitY)", "Ministry of Defence", "Ministry of Education"], 1,
    "C-DAC functions under the Ministry of Electronics and Information Technology (MeitY), Government of India.",
    "ഇന്ത്യൻ സർക്കാരിന്റെ MeitY (Ministry of Electronics and Information Technology) യുടെ കീഴിലാണ് C-DAC പ്രവർത്തിക്കുന്നത്."
  ],
  [
    "C-DAC & Indian IT", "Easy",
    "Which Linux-based Indian operating system was developed by C-DAC to promote Open Source Software in e-Governance?",
    ["Ubuntu India", "BOSS (Bharat Operating System Solutions)", "IndiOS", "GarudaOS"], 1,
    "BOSS (Bharat Operating System Solutions) is a GNU/Linux distribution developed by C-DAC with Indian language support.",
    "ഇ-ഗവേണൻസിനായി C-DAC വികസിപ്പിച്ച ഇന്ത്യൻ ലിനക്സ് ഓപ്പറേറ്റിംഗ് സിസ്റ്റമാണ് BOSS (Bharat Operating System Solutions)."
  ],
  [
    "C-DAC & Indian IT", "Medium",
    "What is the name of the AI supercomputer installed at C-DAC Pune under India's National Program on AI?",
    ["AIRAWAT", "ANUPAM", "EKA", "SAGA-220"], 0,
    "AIRAWAT (AI Research, Analytics and Knowledge Assimilation Platform) is India's flagship AI supercomputer hosted at C-DAC Pune.",
    "C-DAC പൂനെയിൽ സ്ഥാപിച്ച ഇന്ത്യയുടെ പ്രധാന AI സൂപ്പർകമ്പ്യൂട്ടറാണ് AIRAWAT."
  ],
  [
    "C-DAC & Indian IT", "Medium",
    "Which pioneering C-DAC technology enabled computing in Indian scripts (including Malayalam, Devanagari, Tamil)?",
    ["GIST (Graphics and Intelligence based Script Technology)", "ASCII-IN", "BHARAT-CODE", "INDIC-BIOS"], 0,
    "C-DAC's GIST division pioneered multilingual Indian script computing, ISCII standards, and Indian language fonts.",
    "മലയാളം ഉൾപ്പെടെയുള്ള ഇന്ത്യൻ ഭാഷകളിൽ കമ്പ്യൂട്ടിംഗ് സാധ്യമാക്കിയ C-DAC സാങ്കേതികവിദ്യയാണ് GIST."
  ],
  [
    "C-DAC & Indian IT", "Easy",
    "Which organization developed and operates UPI (Unified Payments Interface) in India?",
    ["RBI directly", "NPCI (National Payments Corporation of India)", "SEBI", "NITI Aayog"], 1,
    "NPCI (National Payments Corporation of India) developed and manages UPI, RuPay, IMPS, and FASTag.",
    "UPI വികസിപ്പിക്കുകയും നിയന്ത്രിക്കുകയും ചെയ്യുന്നത് NPCI (National Payments Corporation of India) ആണ്."
  ],
  [
    "C-DAC & Indian IT", "Easy",
    "Which nodal agency in India is responsible for responding to cybersecurity incidents and issuing security advisories?",
    ["TRAI", "CERT-In", "ISRO", "DRDO"], 1,
    "CERT-In (Indian Computer Emergency Response Team) under MeitY is India's national cybersecurity nodal agency.",
    "ഇന്ത്യയിലെ സൈബർ സുരക്ഷാ ഭീഷണികൾ കൈകാര്യം ചെയ്യുന്ന ദേശീയ ഏജൻസിയാണ് CERT-In."
  ],
  [
    "C-DAC & Indian IT", "Easy",
    "Which statutory authority issues the 12-digit Aadhaar unique identification number in India?",
    ["NIC", "UIDAI", "NSDL", "C-DAC"], 1,
    "UIDAI (Unique Identification Authority of India) issues and manages Aadhaar numbers.",
    "12 അക്ക ആധാർ നമ്പർ നൽകുന്ന ഏജൻസി UIDAI ആണ്."
  ],
  [
    "C-DAC & Indian IT", "Medium",
    "Which C-DAC center in Kerala is famous for its work in Power Electronics, Broadcast & Communications, Cyber Forensics, and Hardware Design?",
    ["C-DAC Kochi", "C-DAC Thiruvananthapuram", "C-DAC Kozhikode", "C-DAC Thrissur"], 1,
    "C-DAC Thiruvananthapuram (formerly ER&DC, established 1974) is a major R&D center in electronics, cyber forensics, and systems.",
    "പവർ ഇലക്ട്രോണിക്സ്, സൈബർ ഫോറൻസിക്സ്, ഹാർഡ്‌വെയർ മേഖലകളിൽ പ്രശസ്തമായ കേരളത്തിലെ കേന്ദ്രമാണ് C-DAC തിരുവനന്തപുരം."
  ],
  [
    "C-DAC & Indian IT", "Easy",
    "What does 'NIC' stand for in Indian e-Governance (the organization hosting most .gov.in websites)?",
    ["National Internet Council", "National Informatics Centre", "National Information Commission", "Network Integration Center"], 1,
    "NIC (National Informatics Centre) provides IT infrastructure and e-Governance services across India.",
    "ഇന്ത്യൻ ഇ-ഗവേണൻസിൽ NIC എന്നാൽ National Informatics Centre എന്നാണ്."
  ],

  // ==================== SCIENCE & SPACE (ISRO) ====================
  [
    "Science & Space", "Easy",
    "What name was given to the landing site of India's Chandrayaan-3 Vikram lander near the lunar south pole?",
    ["Tiranga Point", "Shiv Shakti Point", "Vikram Point", "Jawahar Point"], 1,
    "Chandrayaan-3 landed softly on 23 August 2023 (celebrated as National Space Day) at Shiv Shakti Point.",
    "ചന്ദ്രയാൻ-3 വിക്രം ലാൻഡർ ഇറങ്ങിയ സ്ഥലത്തിന് 'ശിവശക്തി പോയിന്റ്' എന്ന് പേരിട്ടു."
  ],
  [
    "Science & Space", "Easy",
    "What is the name of India's first space-based solar observatory mission launched by ISRO?",
    ["Chandrayaan-3", "Aditya-L1", "Mangalyaan", "AstroSat"], 1,
    "Aditya-L1 studies the Sun from the Sun-Earth Lagrange Point L1 (~1.5 million km from Earth).",
    "സൂര്യനെ പഠിക്കാനായി ISRO വിക്ഷേപിച്ച ഇന്ത്യയുടെ ആദ്യ സൗരദൗത്യമാണ് ആദിത്യ-L1."
  ],
  [
    "Science & Space", "Easy",
    "Where is the headquarters of ISRO (Indian Space Research Organisation) located?",
    ["Sriharikota", "Thiruvananthapuram", "Bengaluru", "Ahmedabad"], 2,
    "ISRO is headquartered in Bengaluru; VSSC is in Thiruvananthapuram and SDSC launchpad is in Sriharikota.",
    "ISRO-യുടെ ആസ്ഥാനം ബെംഗളൂരുവിലാണ് (VSSC തിരുവനന്തപുരത്തും വിക്ഷേപണ കേന്ദ്രം ശ്രീഹരിക്കോട്ടയിലുമാണ്)."
  ],
  [
    "Science & Space", "Easy",
    "Which date is celebrated annually as 'National Space Day' in India?",
    ["15 August", "23 August", "28 February", "11 May"], 1,
    "23 August marks Chandrayaan-3's historic soft landing on the Moon in 2023.",
    "ചന്ദ്രയാൻ-3 വിജയകരമായി ചന്ദ്രനിൽ ഇറങ്ങിയ ഓഗസ്റ്റ് 23 ഇന്ത്യയിൽ ദേശീയ ബഹിരാകാശ ദിനമായി ആചരിക്കുന്നു."
  ],
  [
    "Science & Space", "Easy",
    "Which date is celebrated as National Science Day in India to commemorate C.V. Raman's discovery of the Raman Effect?",
    ["28 February", "14 November", "15 September", "11 May"], 0,
    "Sir C.V. Raman announced the discovery of the Raman Effect on 28 February 1928 (Nobel Prize in Physics, 1930).",
    "സി.വി. രാമൻ രാമൻ പ്രഭാവം കണ്ടെത്തിയ ഫെബ്രുവരി 28 ദേശീയ ശാസ്ത്ര ദിനമായി ആചരിക്കുന്നു."
  ],
  [
    "Science & Space", "Easy",
    "Which planet in our Solar System is known as the 'Red Planet' due to iron oxide on its surface?",
    ["Venus", "Mars", "Jupiter", "Mercury"], 1,
    "Mars gets its reddish appearance from iron oxide (rust) dust covering its surface.",
    "ഉപരിതലത്തിലെ അയൺ ഓക്സൈഡ് കാരണം ചൊവ്വയെ (Mars) ചുവന്ന ഗ്രഹം എന്ന് വിളിക്കുന്നു."
  ],
  [
    "Science & Space", "Easy",
    "What is the SI unit of electrical resistance?",
    ["Volt", "Ampere", "Ohm", "Watt"], 2,
    "Electrical resistance is measured in Ohms (Ω). Potential = Volt, Current = Ampere, Power = Watt.",
    "വൈദ്യുത പ്രതിരോധത്തിന്റെ (resistance) SI യൂണിറ്റ് ഓം (Ohm) ആണ്."
  ],
  [
    "Science & Space", "Easy",
    "Which gas makes up approximately 78% of Earth's atmosphere?",
    ["Oxygen", "Nitrogen", "Carbon Dioxide", "Argon"], 1,
    "Earth's atmosphere is ~78% Nitrogen, ~21% Oxygen, ~0.93% Argon, and ~0.04% CO2.",
    "ഭൂമിയുടെ അന്തരീക്ഷത്തിൽ ഏകദേശം 78% നൈട്രജൻ വാതകമാണ്."
  ],
  [
    "Science & Space", "Easy",
    "Which organelle is called the 'Powerhouse of the Cell' because it generates ATP?",
    ["Ribosome", "Nucleus", "Mitochondria", "Golgi apparatus"], 2,
    "Mitochondria generate most of the cell's ATP energy through cellular respiration.",
    "കോശത്തിന് ആവശ്യമായ ATP ഊർജ്ജം ഉൽപ്പാദിപ്പിക്കുന്നതിനാൽ മൈറ്റോകോൺഡ്രിയയെ കോശത്തിന്റെ പവർഹൗസ് എന്ന് വിളിക്കുന്നു."
  ],
  [
    "Science & Space", "Easy",
    "Which vitamin deficiency causes Scurvy (bleeding gums)?",
    ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"], 2,
    "Vitamin C (ascorbic acid) deficiency causes scurvy; Vitamin A causes night blindness; Vitamin D causes rickets.",
    "വിറ്റാമിൻ C-യുടെ കുറവാണ് സ്കർവി (Scurvy) രോഗത്തിന് കാരണം."
  ],
  [
    "Science & Space", "Medium",
    "Optical fibers transmit data at high speed using which physical principle of light?",
    ["Diffraction", "Total Internal Reflection", "Polarization", "Interference"], 1,
    "Light travels inside optical fiber cores by undergoing repeated Total Internal Reflection at the core-cladding boundary.",
    "ഒപ്റ്റിക്കൽ ഫൈബറുകളിൽ പ്രകാശം സഞ്ചരിക്കുന്നത് പൂർണ്ണ ആന്തരിക പ്രതിഫലനം (Total Internal Reflection) എന്ന തത്വം വഴിയാണ്."
  ],
  [
    "Science & Space", "Easy",
    "What is the chemical formula of Baking Soda?",
    ["Na2CO3", "NaHCO3", "NaOH", "NaCl"], 1,
    "Baking soda is Sodium Bicarbonate (NaHCO3); Washing soda is Sodium Carbonate (Na2CO3).",
    "ബേക്കിംഗ് സോഡയുടെ രാസസൂത്രം NaHCO3 (സോഡിയം ബൈകാർബണേറ്റ്) ആണ്."
  ],
  [
    "Science & Space", "Easy",
    "Which blood group is known as the 'Universal Donor' for red blood cells?",
    ["AB+", "O-", "A+", "B-"], 1,
    "O-negative red blood cells lack A, B, and Rh antigens, minimizing transfusion reactions.",
    "A, B, Rh ആന്റിജനുകൾ ഇല്ലാത്തതിനാൽ O- രക്തഗ്രൂപ്പിനെ Universal Donor എന്ന് വിളിക്കുന്നു."
  ],
  [
    "Science & Space", "Medium",
    "At what temperature are the Celsius and Fahrenheit scales numerically equal?",
    ["0°", "-32°", "-40°", "-273°"], 2,
    "Solving C = (5/9)(C - 32) yields C = F = -40°.",
    "-40° താപനിലയിലാണ് സെൽഷ്യസും ഫാരൻഹീറ്റും തുല്യമാകുന്നത്."
  ],
  [
    "Science & Space", "Easy",
    "Which metal is liquid at standard room temperature?",
    ["Sodium", "Mercury", "Aluminum", "Lead"], 1,
    "Mercury (Hg) has a melting point of -38.8°C, making it liquid at room temperature.",
    "സാധാരണ മുറിയിലെ താപനിലയിൽ ദ്രാവകാവസ്ഥയിലുള്ള ലോഹം മെർക്കുറി (രസം) ആണ്."
  ],

  // ==================== INDIAN POLITY & CONSTITUTION ====================
  [
    "Indian Polity", "Easy",
    "Who was the Chairman of the Drafting Committee of the Constitution of India?",
    ["Dr. Rajendra Prasad", "Dr. B. R. Ambedkar", "Jawaharlal Nehru", "Sardar Vallabhbhai Patel"], 1,
    "Dr. B. R. Ambedkar chaired the Drafting Committee; Dr. Rajendra Prasad was the President of the Constituent Assembly.",
    "ഇന്ത്യൻ ഭരണഘടനയുടെ ഡ്രാഫ്റ്റിംഗ് കമ്മിറ്റി ചെയർമാൻ ഡോ. ബി. ആർ. അംബേദ്കർ ആയിരുന്നു."
  ],
  [
    "Indian Polity", "Easy",
    "Which Article of the Indian Constitution abolishes 'Untouchability'?",
    ["Article 14", "Article 17", "Article 21", "Article 32"], 1,
    "Article 17 abolishes untouchability; Article 14 guarantees equality before law; Article 21 protects life and personal liberty.",
    "അയിത്തം നിരോധിക്കുന്ന ഇന്ത്യൻ ഭരണഘടനാ അനുച്ഛേദം ആർട്ടിക്കിൾ 17 ആണ്."
  ],
  [
    "Indian Polity", "Medium",
    "Which Article did Dr. B. R. Ambedkar call the 'Heart and Soul of the Indian Constitution'?",
    ["Article 19", "Article 21", "Article 32 (Right to Constitutional Remedies)", "Article 44"], 2,
    "Article 32 empowers citizens to directly approach the Supreme Court via writs to enforce Fundamental Rights.",
    "മൗലികാവകാശ സംരക്ഷണത്തിനുള്ള ആർട്ടിക്കിൾ 32-നെയാണ് ഡോ. അംബേദ്കർ ഭരണഘടനയുടെ ഹൃദയവും ആത്മാവും എന്ന് വിശേഷിപ്പിച്ചത്."
  ],
  [
    "Indian Polity", "Easy",
    "How many Fundamental Rights are currently guaranteed by the Constitution of India?",
    ["5", "6", "7", "8"], 1,
    "There are 6 Fundamental Rights (Right to Property was moved from Fundamental Rights to Article 300A by the 44th Amendment, 1978).",
    "നിലവിൽ ഇന്ത്യൻ ഭരണഘടന 6 മൗലികാവകാശങ്ങൾ (Fundamental Rights) ഉറപ്പുനൽകുന്നു."
  ],
  [
    "Indian Polity", "Medium",
    "Which Constitutional Amendment added the words 'Socialist', 'Secular', and 'Integrity' to the Preamble?",
    ["42nd Amendment (1976)", "44th Amendment (1978)", "73rd Amendment (1992)", "86th Amendment (2002)"], 0,
    "The 42nd Amendment Act of 1976 (also called the 'Mini-Constitution') inserted these three words into the Preamble.",
    "1976-ലെ 42-ാം ഭേദഗതിയിലൂടെയാണ് ആമുഖത്തിൽ സോഷ്യലിസ്റ്റ്, സെക്കുലർ, ഇന്റഗ്രിറ്റി എന്നീ വാക്കുകൾ ചേർത്തത്."
  ],
  [
    "Indian Polity", "Easy",
    "What is the minimum age required to become the President of India?",
    ["25 years", "30 years", "35 years", "40 years"], 2,
    "Minimum ages: Lok Sabha = 25, Rajya Sabha = 30, President/Vice-President/Governor = 35.",
    "ഇന്ത്യൻ രാഷ്ട്രപതിയാകാനുള്ള കുറഞ്ഞ പ്രായം 35 വയസ്സാണ് (ലോക്സഭ 25, രാജ്യസഭ 30)."
  ],
  [
    "Indian Polity", "Medium",
    "Which Article of the Indian Constitution deals with the procedure for amending the Constitution?",
    ["Article 352", "Article 356", "Article 360", "Article 368"], 3,
    "Article 368 details constitutional amendments; 352 = National Emergency, 356 = President's Rule, 360 = Financial Emergency.",
    "ഭരണഘടനാ ഭേദഗതി നടപടിക്രമങ്ങൾ പ്രതിപാദിക്കുന്നത് ആർട്ടിക്കിൾ 368-ലാണ്."
  ],
  [
    "Indian Polity", "Medium",
    "Which body conducts elections to the Parliament, State Legislatures, and the offices of President and Vice-President of India?",
    ["Supreme Court", "Election Commission of India (Article 324)", "UPSC", "NITI Aayog"], 1,
    "The Election Commission of India (established under Article 324) supervises federal and state elections.",
    "ആർട്ടിക്കിൾ 324 പ്രകാരം ഇന്ത്യൻ തിരഞ്ഞെടുപ്പ് കമ്മീഷനാണ് പാർലമെന്റ്, നിയമസഭാ, രാഷ്ട്രപതി തിരഞ്ഞെടുപ്പുകൾ നടത്തുന്നത്."
  ],
  [
    "Indian Polity", "Medium",
    "Who is the ex-officio Chairman of the Rajya Sabha (Upper House of Indian Parliament)?",
    ["President of India", "Vice-President of India", "Prime Minister", "Speaker of Lok Sabha"], 1,
    "Under Article 64, the Vice-President of India serves as the ex-officio Chairman of the Rajya Sabha.",
    "ഇന്ത്യയുടെ ഉപരാഷ്ട്രപതിയാണ് രാജ്യസഭയുടെ ex-officio ചെയർമാൻ."
  ],
  [
    "Indian Polity", "Easy",
    "On which date was the Constitution of India adopted by the Constituent Assembly (celebrated as Constitution Day)?",
    ["15 August 1947", "26 November 1949", "26 January 1950", "2 October 1949"], 1,
    "The Constitution was adopted on 26 November 1949 and came into full effect on 26 January 1950.",
    "1949 നവംബർ 26-നാണ് ഭരണഘടന അംഗീകരിച്ചത് (നവംബർ 26 ഭരണഘടനാ ദിനം); 1950 ജനുവരി 26-ന് നിലവിൽ വന്നു."
  ],
  [
    "Indian Polity", "Medium",
    "Which Constitutional Amendment granted constitutional status to Panchayati Raj institutions?",
    ["42nd Amendment", "73rd Amendment (1992)", "86th Amendment", "101st Amendment"], 1,
    "The 73rd Amendment added Part IX and the 11th Schedule for Panchayats; the 74th covered Municipalities.",
    "1992-ലെ 73-ാം ഭരണഘടനാ ഭേദഗതിയിലൂടെയാണ് പഞ്ചായത്തീരാജ് സംവിധാനത്തിന് ഭരണഘടനാ പദവി ലഭിച്ചത്."
  ],

  // ==================== GEOGRAPHY & KERALA GK ====================
  [
    "Geography & Kerala GK", "Easy",
    "Which is the longest river in Kerala?",
    ["Bharathappuzha", "Periyar", "Pamba", "Chaliyar"], 1,
    "Periyar (244 km) is the longest river in Kerala; Bharathappuzha (209 km) is the second longest.",
    "244 കിലോമീറ്റർ നീളമുള്ള പെരിയാറാണ് കേരളത്തിലെ ഏറ്റവും നീളം കൂടിയ നദി."
  ],
  [
    "Geography & Kerala GK", "Easy",
    "Silent Valley National Park, known for the endangered Lion-tailed Macaque, is located in which district of Kerala?",
    ["Wayanad", "Idukki", "Palakkad", "Pathanamthitta"], 2,
    "Silent Valley National Park lies in the Nilgiri Hills of Palakkad district, Kerala.",
    "സൈലന്റ് വാലി നാഷണൽ പാർക്ക് കേരളത്തിലെ പാലക്കാട് ജില്ലയിലാണ് സ്ഥിതി ചെയ്യുന്നത്."
  ],
  [
    "Geography & Kerala GK", "Easy",
    "Which is the highest mountain peak in South India (and in Kerala)?",
    ["Doddabetta", "Anamudi", "Agasthyamala", "Chembra Peak"], 1,
    "Anamudi (2,695 m) in Eravikulam National Park, Idukki, is the highest peak in the Western Ghats and South India.",
    "ഇടുക്കി ജില്ലയിലെ ആനമുടി (2,695 മീറ്റർ) ആണ് ദക്ഷിണേന്ത്യയിലെയും കേരളത്തിലെയും ഏറ്റവും ഉയരം കൂടിയ കൊടുമുടി."
  ],
  [
    "Geography & Kerala GK", "Easy",
    "Which is the largest freshwater lake in Kerala?",
    ["Vembanad Lake", "Sasthamkotta Lake", "Ashtamudi Lake", "Pookode Lake"], 1,
    "Sasthamkotta Lake (Kollam) is Kerala's largest freshwater lake; Vembanad is the longest/largest backwater (brackish) lake.",
    "കൊല്ലം ജില്ലയിലെ ശാസ്താംകോട്ട തടാകമാണ് കേരളത്തിലെ ഏറ്റവും വലിയ ശുദ്ധജല തടാകം."
  ],
  [
    "Geography & Kerala GK", "Easy",
    "Which river is known as the 'Dakshin Ganga' (Ganga of the South) and is the longest river of Peninsular India?",
    ["Krishna", "Kaveri", "Godavari", "Narmada"], 2,
    "The Godavari (1,465 km) is India's second-longest river overall and the longest in Peninsular India.",
    "ദക്ഷിണ ഗംഗ എന്നറിയപ്പെടുന്നതും ഉപദ്വീപീയ ഇന്ത്യയിലെ ഏറ്റവും നീളം കൂടിയതുമായ നദിയാണ് ഗോദാവരി."
  ],
  [
    "Geography & Kerala GK", "Easy",
    "Which is the largest ocean on Earth by both area and volume?",
    ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"], 2,
    "The Pacific Ocean covers roughly 30% of Earth's surface and contains the Mariana Trench.",
    "വിസ്തൃതിയിലും വ്യാപ്തിയിലും ഭൂമിയിലെ ഏറ്റവും വലിയ സമുദ്രം പസഫിക് സമുദ്രമാണ്."
  ],
  [
    "Geography & Kerala GK", "Medium",
    "The Tropic of Cancer (23.5° N) passes through how many Indian states?",
    ["6", "7", "8", "9"], 2,
    "It passes through 8 states: Gujarat, Rajasthan, Madhya Pradesh, Chhattisgarh, Jharkhand, West Bengal, Tripura, and Mizoram.",
    "ഉത്തരായന രേഖ (Tropic of Cancer) ഇന്ത്യയിലെ 8 സംസ്ഥാനങ്ങളിലൂടെ കടന്നുപോകുന്നു."
  ],
  [
    "Geography & Kerala GK", "Easy",
    "Kaziranga National Park, famous for the Great Indian One-Horned Rhinoceros, is in which state?",
    ["West Bengal", "Assam", "Uttarakhand", "Madhya Pradesh"], 1,
    "Kaziranga National Park in Assam is a UNESCO World Heritage Site housing the majority of the world's one-horned rhinos.",
    "ഒറ്റക്കൊമ്പൻ കാണ്ടാമൃഗങ്ങൾക്ക് പ്രശസ്തമായ കാസിരംഗ നാഷണൽ പാർക്ക് അസമിലാണ്."
  ],
  [
    "Geography & Kerala GK", "Medium",
    "Which Indian state has the longest coastline?",
    ["Tamil Nadu", "Maharashtra", "Gujarat", "Andhra Pradesh"], 2,
    "Gujarat has the longest coastline among Indian states (~1,600 km), followed by Andhra Pradesh and Tamil Nadu.",
    "ഇന്ത്യയിൽ ഏറ്റവും നീളം കൂടിയ കടൽത്തീരമുള്ള സംസ്ഥാനം ഗുജറാത്താണ്."
  ],
  [
    "Geography & Kerala GK", "Easy",
    "When was the state of Kerala officially formed?",
    ["15 August 1947", "26 January 1950", "1 November 1956", "1 November 1957"], 2,
    "Kerala was formed on 1 November 1956 under the States Reorganisation Act (celebrated as Kerala Piravi).",
    "സംസ്ഥാന പുനഃസംഘടനാ നിയമപ്രകാരം 1956 നവംബർ 1-നാണ് കേരള സംസ്ഥാനം രൂപീകൃതമായത്."
  ],

  // ==================== INDIAN HISTORY, ECONOMY & STATIC GK ====================
  [
    "History & Economy", "Easy",
    "Which institution serves as the Central Bank of India, regulating monetary policy and issuing currency notes?",
    ["SBI", "RBI (Reserve Bank of India)", "SEBI", "NABARD"], 1,
    "The Reserve Bank of India (established 1 April 1935, nationalized 1949) is India's central bank.",
    "ഇന്ത്യയുടെ കേന്ദ്ര ബാങ്കും നാണയനയം നിയന്ത്രിക്കുന്ന സ്ഥാപനവുമാണ് റിസർവ് ബാങ്ക് ഓഫ് ഇന്ത്യ (RBI)."
  ],
  [
    "History & Economy", "Easy",
    "Which policy think-tank replaced the Planning Commission of India on 1 January 2015?",
    ["Finance Commission", "NITI Aayog", "SEBI", "GST Council"], 1,
    "NITI Aayog (National Institution for Transforming India) is chaired ex-officio by the Prime Minister.",
    "2015 ജനുവരി 1-ന് ആസൂത്രണ കമ്മീഷന് പകരമായി നിലവിൽ വന്ന സ്ഥാപനമാണ് നീതി ആയോഗ് (NITI Aayog)."
  ],
  [
    "History & Economy", "Easy",
    "GST (Goods and Services Tax) was implemented across India on:",
    ["1 April 2016", "1 July 2017", "1 January 2018", "8 November 2016"], 1,
    "GST came into effect on 1 July 2017 via the 101st Constitutional Amendment Act.",
    "101-ാം ഭരണഘടനാ ഭേദഗതിയിലൂടെ 2017 ജൂലൈ 1-നാണ് ഇന്ത്യയിൽ GST നിലവിൽ വന്നത്."
  ],
  [
    "History & Economy", "Easy",
    "Who gave the famous slogan 'Do or Die' during the Quit India Movement of 1942?",
    ["Subhas Chandra Bose", "Mahatma Gandhi", "Bal Gangadhar Tilak", "Bhagat Singh"], 1,
    "Mahatma Gandhi delivered the 'Do or Die' speech at Gowalia Tank Maidan, Bombay, on 8 August 1942.",
    "1942-ലെ ക്വിറ്റ് ഇന്ത്യ സമരത്തിൽ 'പ്രവർത്തിക്കുക അല്ലെങ്കിൽ മരിക്കുക' (Do or Die) എന്ന മുദ്രാവാക്യം നൽകിയത് മഹാത്മാഗാന്ധിയാണ്."
  ],
  [
    "History & Economy", "Easy",
    "Who was the first Indian to win a Nobel Prize?",
    ["C. V. Raman", "Rabindranath Tagore", "Mother Teresa", "Amartya Sen"], 1,
    "Rabindranath Tagore won the Nobel Prize in Literature in 1913 for 'Gitanjali'.",
    "1913-ൽ ഗീതാഞ്ജലിക്ക് സാഹിത്യത്തിനുള്ള നോബൽ സമ്മാനം നേടിയ രവീന്ദ്രനാഥ ടാഗോറാണ് ആദ്യ ഇന്ത്യൻ നോബൽ ജേതാവ്."
  ],
  [
    "History & Economy", "Medium",
    "What does 'Repo Rate' mean in RBI's monetary policy?",
    ["Rate at which RBI borrows from commercial banks", "Rate at which RBI lends short-term funds to commercial banks against government securities", "Income tax rate on banks", "Foreign exchange rate"], 1,
    "Repo (Repurchase) rate is the rate at which commercial banks borrow from RBI; Reverse Repo is the rate at which RBI absorbs liquidity.",
    "വാണിജ്യ ബാങ്കുകൾക്ക് റിസർവ് ബാങ്ക് ഹ്രസ്വകാല വായ്പ നൽകുന്ന പലിശ നിരക്കാണ് റിപ്പോ നിരക്ക് (Repo Rate)."
  ],
  [
    "Static & International GK", "Easy",
    "Where is the headquarters of the World Health Organization (WHO) located?",
    ["New York", "Paris", "Geneva", "Vienna"], 2,
    "WHO (along with WTO, ILO, WIPO) is headquartered in Geneva, Switzerland.",
    "ലോകാരോഗ്യ സംഘടനയുടെ (WHO) ആസ്ഥാനം സ്വിറ്റ്സർലൻഡിലെ ജനീവയിലാണ്."
  ],
  [
    "Static & International GK", "Easy",
    "Where is the headquarters of UNESCO located?",
    ["Geneva", "Paris", "Rome", "London"], 1,
    "UNESCO (UN Educational, Scientific and Cultural Organization) is headquartered in Paris, France.",
    "യുനെസ്കോയുടെ (UNESCO) ആസ്ഥാനം ഫ്രാൻസിലെ പാരീസിലാണ്."
  ],
  [
    "Static & International GK", "Easy",
    "Where is the International Court of Justice (ICJ) headquartered?",
    ["Geneva", "The Hague", "New York", "Brussels"], 1,
    "The ICJ sits at the Peace Palace in The Hague, Netherlands.",
    "അന്താരാഷ്ട്ര നീതിന്യായ കോടതിയുടെ (ICJ) ആസ്ഥാനം നെതർലൻഡ്സിലെ ദി ഹേഗ് ആണ്."
  ],
  [
    "Static & International GK", "Easy",
    "Which Indian classical dance form originated in Kerala and is famous for elaborate makeup and facial expressions?",
    ["Bharatanatyam", "Kathakali", "Kuchipudi", "Odissi"], 1,
    "Kathakali and Mohiniyattam are the two classical dance forms originating from Kerala.",
    "കേരളത്തിൽ ഉത്ഭവിച്ച പ്രശസ്തമായ ശാസ്ത്രീയ നൃത്തരൂപമാണ് കഥകളി (മോഹിനിയാട്ടവും കേരളത്തിന്റേതാണ്)."
  ],
  [
    "Static & International GK", "Easy",
    "World Environment Day is observed globally every year on:",
    ["22 April", "5 June", "16 September", "11 July"], 1,
    "5 June is World Environment Day (22 April = Earth Day, 16 September = Ozone Day).",
    "എല്ലാ വർഷവും ജൂൺ 5 ലോക പരിസ്ഥിതി ദിനമായി ആചരിക്കുന്നു."
  ],
  [
    "Static & International GK", "Medium",
    "Which country hosted the G20 Leaders' Summit in September 2023 under the theme 'Vasudhaiva Kutumbakam'?",
    ["Indonesia", "India", "Brazil", "South Africa"], 1,
    "India held the G20 Presidency in 2023 with the theme 'Vasudhaiva Kutumbakam — One Earth, One Family, One Future'.",
    "'വസുധൈവ കുടുംബകം' എന്ന പ്രമേയത്തിൽ 2023-ലെ G20 ഉച്ചകോടിക്ക് ആതിഥേയത്വം വഹിച്ചത് ഇന്ത്യയാണ്."
  ],
  [
    "Static & International GK", "Easy",
    "Who invented the World Wide Web (WWW) in 1989 at CERN?",
    ["Vint Cerf", "Tim Berners-Lee", "Alan Turing", "Dennis Ritchie"], 1,
    "Sir Tim Berners-Lee invented the World Wide Web, HTTP, and HTML in 1989; Dennis Ritchie created the C language.",
    "1989-ൽ CERN-ൽ വെച്ച് വേൾഡ് വൈഡ് വെബ് (WWW) കണ്ടുപിടിച്ചത് ടിം ബെർണേഴ്സ്-ലീ ആണ്."
  ],
  [
    "Static & International GK", "Easy",
    "Who is credited with creating the C programming language at Bell Labs?",
    ["Bjarne Stroustrup", "James Gosling", "Dennis Ritchie", "Guido van Rossum"], 2,
    "Dennis Ritchie created C (1972); Stroustrup created C++; Gosling created Java; Guido van Rossum created Python.",
    "ബെൽ ലാബ്സിൽ വെച്ച് C പ്രോഗ്രാമിംഗ് ഭാഷ നിർമ്മിച്ചത് ഡെന്നിസ് റിച്ചി ആണ്."
  ],
  [
    "Static & International GK", "Medium",
    "What is the full form of 'ONDC', a Government of India digital public infrastructure initiative?",
    ["Open Network for Digital Commerce", "Online National Data Center", "Official Network for Digital Currency", "Open Node for Digital Computing"], 0,
    "ONDC (Open Network for Digital Commerce) promotes open, interoperable e-commerce networks across India.",
    "ONDC എന്നാൽ Open Network for Digital Commerce എന്നാണ്."
  ],
  [
    "Static & International GK", "Easy",
    "What is the highest civilian award of the Republic of India?",
    ["Padma Vibhushan", "Bharat Ratna", "Param Vir Chakra", "Padma Bhushan"], 1,
    "Bharat Ratna is India's highest civilian honor; Param Vir Chakra is the highest wartime military decoration.",
    "ഇന്ത്യയിലെ പരമോന്നത സിവിലിയൻ ബഹുമതി ഭാരതരത്നമാണ്."
  ],
  [
    "Static & International GK", "Medium",
    "Which regulator oversees the securities and stock markets in India?",
    ["RBI", "SEBI", "IRDAI", "TRAI"], 1,
    "SEBI (Securities and Exchange Board of India) regulates capital markets; IRDAI regulates insurance; TRAI regulates telecom.",
    "ഇന്ത്യയിലെ ഓഹരി വിപണിയെ നിയന്ത്രിക്കുന്ന സ്ഥാപനമാണ് SEBI."
  ],
  [
    "Static & International GK", "Easy",
    "Which layer of Earth's atmosphere contains the Ozone Layer that absorbs harmful UV radiation?",
    ["Troposphere", "Stratosphere", "Mesosphere", "Thermosphere"], 1,
    "The ozone layer resides in the Stratosphere (~15–35 km altitude), shielding life from solar UV-B radiation.",
    "അൾട്രാവയലറ്റ് രശ്മികളെ തടയുന്ന ഓസോൺ പാളി സ്ഥിതി ചെയ്യുന്നത് സ്ട്രാറ്റോസ്ഫിയറിലാണ് (Stratosphere)."
  ],
  [
    "Static & International GK", "Easy",
    "Which Indian city is popularly known as the 'Silicon Valley of India'?",
    ["Hyderabad", "Pune", "Bengaluru", "Chennai"], 2,
    "Bengaluru is India's leading IT and startup hub, widely called the Silicon Valley of India.",
    "ഇന്ത്യയുടെ സിലിക്കൺ വാലി എന്നറിയപ്പെടുന്ന നഗരം ബെംഗളൂരുവാണ്."
  ],
  [
    "Static & International GK", "Medium",
    "What does 'CPU' stand for, and who proposed the Stored-Program Computer architecture (von Neumann architecture)?",
    ["Central Processing Unit; John von Neumann", "Core Program Unit; Charles Babbage", "Central Program Unit; Alan Turing", "Control Processing Unit; Ada Lovelace"], 0,
    "John von Neumann described the stored-program architecture where instructions and data share memory.",
    "CPU എന്നാൽ Central Processing Unit; Stored-Program ആർക്കിടെക്ചർ മുന്നോട്ടുവെച്ചത് ജോൺ വോൺ ന്യൂമാനാണ്."
  ],
  [
    "Science & Space", "Easy",
    "What is the approximate speed of light in vacuum?",
    ["3 × 10^6 m/s", "3 × 10^8 m/s", "3 × 10^5 m/s", "1.5 × 10^8 m/s"], 1,
    "Light travels at approximately 299,792,458 m/s ≈ 3 × 10^8 m/s in vacuum.",
    "ശൂന്യതയിൽ പ്രകാശത്തിന്റെ വേഗത ഏകദേശം 3 × 10^8 m/s ആണ്."
  ],
  [
    "History & Economy", "Easy",
    "Who was the first Prime Minister of independent India?",
    ["Mahatma Gandhi", "Jawaharlal Nehru", "Sardar Vallabhbhai Patel", "Dr. Rajendra Prasad"], 1,
    "Pandit Jawaharlal Nehru served as India's first Prime Minister (1947–1964); Dr. Rajendra Prasad was the first President.",
    "സ്വതന്ത്ര ഇന്ത്യയുടെ ആദ്യ പ്രധാനമന്ത്രി ജവഹർലാൽ നെഹ്റു ആയിരുന്നു."
  ],
  [
    "Indian Polity", "Easy",
    "In India, the Right to Information (RTI) Act was enacted in which year?",
    ["2000", "2005", "2010", "2014"], 1,
    "The Right to Information Act, 2005 empowers citizens to request information from public authorities.",
    "വിവരാവകാശ നിയമം (RTI Act) 2005-ലാണ് ഇന്ത്യയിൽ നിലവിൽ വന്നത്."
  ],
  [
    "Geography & Kerala GK", "Easy",
    "Which strait separates India from Sri Lanka?",
    ["Malacca Strait", "Palk Strait", "Bering Strait", "Hormuz Strait"], 1,
    "The Palk Strait lies between Tamil Nadu (India) and northern Sri Lanka.",
    "ഇന്ത്യയെയും ശ്രീലങ്കയെയും വേർതിരിക്കുന്ന കടലിടുക്കാണ് പാക് കടലിടുക്ക് (Palk Strait)."
  ],
  [
    "Science & Space", "Easy",
    "Which instrument is used to measure atmospheric pressure?",
    ["Thermometer", "Barometer", "Hygrometer", "Anemometer"], 1,
    "Barometer measures atmospheric pressure; Hygrometer measures humidity; Anemometer measures wind speed.",
    "അന്തരീക്ഷ മർദ്ദം അളക്കാൻ ഉപയോഗിക്കുന്ന ഉപകരണമാണ് ബാരോമീറ്റർ (Barometer)."
  ],
  [
    "C-DAC & Indian IT", "Easy",
    "What does 'HTTP' stand for?",
    ["HyperText Transfer Protocol", "High Transmission Text Process", "Hyperlink Tracking Transport Protocol", "Host Transfer Text Protocol"], 0,
    "HTTP stands for HyperText Transfer Protocol, the foundation of web data communication.",
    "HTTP-യുടെ പൂർണ്ണരൂപം HyperText Transfer Protocol എന്നാണ്."
  ],
  [
    "C-DAC & Indian IT", "Easy",
    "Which initiative provides Indian citizens with a cloud-based digital wallet for authentic government documents like Driving Licence and Aadhaar?",
    ["DigiLocker", "e-NAM", "SWAYAM", "UMANG Pay"], 0,
    "DigiLocker (by MeitY) stores legally valid electronic versions of official documents.",
    "ആധാർ, ഡ്രൈവിംഗ് ലൈസൻസ് തുടങ്ങിയ ഔദ്യോഗിക രേഖകൾ ഡിജിറ്റലായി സൂക്ഷിക്കാനുള്ള കേന്ദ്ര സർക്കാർ പ്ലാറ്റ്‌ഫോമാണ് DigiLocker."
  ],
  [
    "History & Economy", "Medium",
    "Who founded the Indian National Army (Azad Hind Fauj) leadership in 1943 and gave the slogan 'Give me blood, and I shall give you freedom'?",
    ["Bhagat Singh", "Subhas Chandra Bose", "Lala Lajpat Rai", "Chandrashekhar Azad"], 1,
    "Netaji Subhas Chandra Bose reorganized the INA in 1943 and inspired Indians with 'Jai Hind' and 'Delhi Chalo'.",
    "'എനിക്ക് രക്തം തരൂ, ഞാൻ നിങ്ങൾക്ക് സ്വാതന്ത്ര്യം തരാം' എന്ന് ആഹ്വാനം ചെയ്തത് നേതാജി സുഭാഷ് ചന്ദ്രബോസാണ്."
  ],
  [
    "Geography & Kerala GK", "Easy",
    "Which city is the capital of Kerala?",
    ["Kochi", "Kozhikode", "Thiruvananthapuram", "Thrissur"], 2,
    "Thiruvananthapuram is the state capital of Kerala (and home to Technopark and C-DAC TVM).",
    "കേരളത്തിന്റെ തലസ്ഥാനം തിരുവനന്തപുരമാണ്."
  ],
  [
    "Science & Space", "Easy",
    "What is the normal pH value of pure neutral water at 25°C?",
    ["0", "5", "7", "14"], 2,
    "pH 7 is neutral; values below 7 are acidic and above 7 are basic/alkaline.",
    "ശുദ്ധജലത്തിന്റെ pH മൂല്യം 7 (ന്യൂട്രൽ) ആണ്."
  ]
];

const english = [
  // ==================== SYNONYMS ====================
  [
    "Synonyms", "Easy",
    "Choose the word closest in meaning to 'ABUNDANT':",
    ["Scarce", "Plentiful", "Fragile", "Hidden"], 1,
    "Abundant means existing in large quantities; plentiful is its synonym.",
    "Abundant എന്നാൽ ധാരാളമായ; അതിന്റെ പര്യായപദം Plentiful ആണ്."
  ],
  [
    "Synonyms", "Medium",
    "Choose the closest synonym of 'METICULOUS':",
    ["Careless", "Thorough and precise", "Hasty", "Vague"], 1,
    "Meticulous means showing great attention to detail — thorough and precise.",
    "Meticulous എന്നാൽ അതീവ സൂക്ഷ്മതയുള്ള (Thorough and precise)."
  ],
  [
    "Synonyms", "Medium",
    "Choose the closest synonym of 'EPHEMERAL':",
    ["Permanent", "Short-lived", "Ancient", "Massive"], 1,
    "Ephemeral means lasting for a very short time (transitory/short-lived).",
    "Ephemeral എന്നാൽ ക്ഷണികമായ / കുറച്ചു കാലം മാത്രം നിലനിൽക്കുന്ന (Short-lived)."
  ],
  [
    "Synonyms", "Easy",
    "Choose the closest synonym of 'CANDID':",
    ["Secretive", "Frank and honest", "Bitter", "Doubtful"], 1,
    "Candid means truthful and straightforward (frank and honest).",
    "Candid എന്നാൽ തുറന്നതും സത്യസന്ധവുമായ (Frank and honest)."
  ],
  [
    "Synonyms", "Medium",
    "Choose the closest synonym of 'MITIGATE':",
    ["Worsen", "Alleviate / Lessen", "Ignore", "Provoke"], 1,
    "Mitigate means to make something less severe or painful (alleviate).",
    "Mitigate എന്നാൽ തീവ്രത കുറയ്ക്കുക (Alleviate / Lessen)."
  ],
  [
    "Synonyms", "Medium",
    "Choose the closest synonym of 'PRAGMATIC':",
    ["Impractical", "Practical and realistic", "Emotional", "Stubborn"], 1,
    "Pragmatic means dealing with problems sensibly and realistically.",
    "Pragmatic എന്നാൽ പ്രായോഗികവും യാഥാർത്ഥ്യബോധമുള്ളതുമായ (Practical and realistic)."
  ],
  [
    "Synonyms", "Easy",
    "Choose the closest synonym of 'DILIGENT':",
    ["Lazy", "Hardworking and careful", "Arrogant", "Noisy"], 1,
    "Diligent describes someone who shows persistent, careful effort.",
    "Diligent എന്നാൽ സ്ഥിരോത്സാഹമുള്ളതും കഠിനാധ്വാനിയുമായ (Hardworking)."
  ],
  [
    "Synonyms", "Medium",
    "Choose the closest synonym of 'UBIQUITOUS':",
    ["Rare", "Present everywhere", "Obsolete", "Unclear"], 1,
    "Ubiquitous means seeming to be everywhere at once (omnipresent).",
    "Ubiquitous എന്നാൽ എല്ലായിടത്തും കാണപ്പെടുന്ന (Present everywhere)."
  ],
  [
    "Synonyms", "Medium",
    "Choose the closest synonym of 'RESILIENT':",
    ["Brittle", "Able to recover quickly", "Rigid", "Fearful"], 1,
    "Resilient means able to bounce back quickly from difficult conditions.",
    "Resilient എന്നാൽ പ്രതിസന്ധികളിൽ നിന്ന് വേഗം തിരിച്ചുവരാൻ കഴിവുള്ള."
  ],
  [
    "Synonyms", "Easy",
    "Choose the closest synonym of 'CONCISE':",
    ["Lengthy", "Brief and clear", "Confusing", "Repetitive"], 1,
    "Concise means giving a lot of information clearly in a few words.",
    "Concise എന്നാൽ ചുരുങ്ങിയതും വ്യക്തവുമായ (Brief and clear)."
  ],
  [
    "Synonyms", "Medium",
    "Choose the closest synonym of 'AMBIGUOUS':",
    ["Crystal clear", "Open to more than one interpretation", "Certain", "Brief"], 1,
    "Ambiguous means unclear or having multiple possible meanings.",
    "Ambiguous എന്നാൽ ഒന്നിലധികം അർത്ഥങ്ങൾ വരാവുന്ന / അവ്യക്തമായ."
  ],
  [
    "Synonyms", "Medium",
    "Choose the closest synonym of 'PROLIFIC':",
    ["Unproductive", "Highly productive", "Careless", "Timid"], 1,
    "Prolific means producing many works, results, or ideas abundantly.",
    "Prolific എന്നാൽ വളരെയധികം ഉൽപ്പാദനക്ഷമമായ (Highly productive)."
  ],

  // ==================== ANTONYMS ====================
  [
    "Antonyms", "Easy",
    "Choose the word OPPOSITE in meaning to 'OPTIMISTIC':",
    ["Hopeful", "Pessimistic", "Cheerful", "Confident"], 1,
    "Optimistic means expecting good outcomes; its antonym is Pessimistic.",
    "Optimistic (ശുഭാപ്തിവിശ്വാസമുള്ള) എന്നതിന്റെ വിപരീതപദം Pessimistic ആണ്."
  ],
  [
    "Antonyms", "Medium",
    "Choose the antonym of 'BENEVOLENT':",
    ["Kind", "Generous", "Malevolent", "Helpful"], 2,
    "Benevolent means well-meaning and kind; Malevolent means wishing evil or harm.",
    "Benevolent (ദയാലുവായ) എന്നതിന്റെ വിപരീതപദം Malevolent (ദുഷ്ടതയുള്ള) ആണ്."
  ],
  [
    "Antonyms", "Easy",
    "Choose the antonym of 'TRANSPARENT':",
    ["Clear", "Opaque", "Bright", "Visible"], 1,
    "Transparent lets light pass through clearly; Opaque blocks light completely.",
    "Transparent (സുതാര്യമായ) എന്നതിന്റെ വിപരീതപദം Opaque (അതാര്യമായ) ആണ്."
  ],
  [
    "Antonyms", "Medium",
    "Choose the antonym of 'OBSOLETE':",
    ["Outdated", "Modern / Up-to-date", "Broken", "Ancient"], 1,
    "Obsolete means no longer used because it is outdated; its opposite is Modern / Up-to-date.",
    "Obsolete (കാലഹരണപ്പെട്ട) എന്നതിന്റെ വിപരീതപദം Modern / Up-to-date ആണ്."
  ],
  [
    "Antonyms", "Medium",
    "Choose the antonym of 'FRUGAL':",
    ["Thrifty", "Extravagant", "Economical", "Careful"], 1,
    "Frugal means careful with money; Extravagant means spending excessively.",
    "Frugal (മിതവ്യയമുള്ള) എന്നതിന്റെ വിപരീതപദം Extravagant (ധൂർത്തുള്ള) ആണ്."
  ],
  [
    "Antonyms", "Easy",
    "Choose the antonym of 'ARTIFICIAL':",
    ["Synthetic", "Natural", "Man-made", "Plastic"], 1,
    "Artificial means made by humans rather than occurring naturally; opposite is Natural.",
    "Artificial (കൃത്രിമമായ) എന്നതിന്റെ വിപരീതപദം Natural (പ്രകൃതിദത്തമായ) ആണ്."
  ],
  [
    "Antonyms", "Medium",
    "Choose the antonym of 'VERBOSE':",
    ["Wordy", "Succinct", "Talkative", "Detailed"], 1,
    "Verbose means using more words than needed; Succinct means brief and clearly expressed.",
    "Verbose (വാക്കുകൾ അധികമുള്ള) എന്നതിന്റെ വിപരീതപദം Succinct (ചുരുങ്ങിയതും വ്യക്തവുമായ) ആണ്."
  ],
  [
    "Antonyms", "Medium",
    "Choose the antonym of 'HOSTILE':",
    ["Aggressive", "Amicable", "Bitter", "Fierce"], 1,
    "Hostile means unfriendly/antagonistic; Amicable means friendly and peaceful.",
    "Hostile (ശത്രുതാപരമായ) എന്നതിന്റെ വിപരീതപദം Amicable (സൗഹൃദപരമായ) ആണ്."
  ],
  [
    "Antonyms", "Easy",
    "Choose the antonym of 'EXPAND':",
    ["Grow", "Contract", "Enlarge", "Extend"], 1,
    "Expand means increase in size; Contract means shrink or decrease in size.",
    "Expand (വികസിക്കുക) എന്നതിന്റെ വിപരീതപദം Contract (ചുരുങ്ങുക) ആണ്."
  ],
  [
    "Antonyms", "Medium",
    "Choose the antonym of 'RELUCTANT':",
    ["Hesitant", "Eager", "Unwilling", "Doubtful"], 1,
    "Reluctant means unwilling or hesitant; Eager means enthusiastic and willing.",
    "Reluctant (മടിയുള്ള) എന്നതിന്റെ വിപരീതപദം Eager (ആകാംക്ഷയുള്ള) ആണ്."
  ],

  // ==================== GRAMMAR & ERROR SPOTTING ====================
  [
    "Grammar & Error Spotting", "Easy",
    "Choose the grammatically CORRECT sentence:",
    ["Each of the students have submitted the form.", "Each of the students has submitted the form.", "Each of the student have submitted the form.", "Each of the students are submitting the form."], 1,
    "'Each' is singular and takes a singular verb ('has') followed by a plural noun ('of the students').",
    "'Each of the students' ഏകവചനമായതിനാൽ 'has' എന്ന ഏകവചന ക്രിയ ഉപയോഗിക്കണം."
  ],
  [
    "Grammar & Error Spotting", "Medium",
    "Choose the grammatically CORRECT sentence:",
    ["Neither the manager nor the engineers was present.", "Neither the manager nor the engineers were present.", "Neither the manager or the engineers were present.", "Neither the manager nor the engineers is present."], 1,
    "With 'neither...nor', the verb agrees with the nearer subject ('engineers' → plural → 'were').",
    "'Neither...nor' ഉപയോഗിക്കുമ്പോൾ ക്രിയയോട് അടുത്തുള്ള subject ('engineers' - ബഹുവചനം) അനുസരിച്ച് 'were' ഉപയോഗിക്കണം."
  ],
  [
    "Grammar & Error Spotting", "Medium",
    "Identify the error in the sentence: 'She is senior than me by two years.'",
    ["'She is'", "'senior than' (should be 'senior to')", "'me by'", "'two years'"], 1,
    "Latin comparatives (senior, junior, superior, inferior, prior) take 'to', never 'than'.",
    "senior, junior, superior, inferior എന്നിവയ്ക്ക് ശേഷം 'than' അല്ല 'to' ആണ് ഉപയോഗിക്കേണ്ടത് ('senior to me')."
  ],
  [
    "Grammar & Error Spotting", "Medium",
    "Fill in the blank: 'If I _____ you, I would revise Data Structures first.'",
    ["am", "was", "were", "will be"], 2,
    "Second conditional (hypothetical/subjunctive mood) uses 'were' for all subjects: 'If I were you...'.",
    "സാങ്കൽപ്പിക വാക്യങ്ങളിൽ (second conditional) എപ്പോഴും 'If I were you' എന്നാണ് ഉപയോഗിക്കുക."
  ],
  [
    "Grammar & Error Spotting", "Easy",
    "Fill in the blank: 'He has been working at C-DAC _____ 2022.'",
    ["for", "since", "from", "by"], 1,
    "'Since' is used for a specific starting point in time (since 2022); 'for' is used for a duration (for 4 years).",
    "കൃത്യമായ തുടക്ക സമയം (2022) സൂചിപ്പിക്കാൻ 'since' ഉപയോഗിക്കുന്നു; കാലയളവിന് 'for' ഉപയോഗിക്കുന്നു."
  ],
  [
    "Grammar & Error Spotting", "Medium",
    "Fill in the blank: 'No sooner had the exam started _____ the power went out.'",
    ["when", "than", "then", "that"], 1,
    "'No sooner...than' is a fixed correlative pair ('Hardly/Scarcely...when').",
    "'No sooner' എന്നതിനൊപ്പം എപ്പോഴും 'than' ആണ് ഉപയോഗിക്കുന്നത്."
  ],
  [
    "Grammar & Error Spotting", "Medium",
    "Choose the grammatically CORRECT sentence:",
    ["One of my friend lives in Kochi.", "One of my friends lives in Kochi.", "One of my friends live in Kochi.", "One of my friend live in Kochi."], 1,
    "'One of + plural noun' takes a singular verb: 'One of my friends lives...'.",
    "'One of' കഴിഞ്ഞാൽ ബഹുവചന നാമവും ('friends') ഏകവചന ക്രിയയും ('lives') വരണം."
  ],
  [
    "Grammar & Error Spotting", "Easy",
    "Fill in the blank: 'She is _____ honest engineer.'",
    ["a", "an", "the", "no article"], 1,
    "The 'h' in 'honest' is silent, so it starts with a vowel sound and takes 'an'.",
    "'honest'-ലെ 'h' നിശ്ശബ്ദമായതിനാൽ സ്വരാക്ഷര ശബ്ദത്തിന് മുമ്പ് 'an' ഉപയോഗിക്കുന്നു."
  ],
  [
    "Grammar & Error Spotting", "Medium",
    "Identify the error: 'The furnitures in the office were recently replaced.'",
    ["'The furnitures' (uncountable: should be 'The furniture... was')", "'in the office'", "'recently'", "'replaced'"], 0,
    "'Furniture' (like information, luggage, advice, equipment) is uncountable and has no plural 'furnitures'.",
    "Furniture ഒരു uncountable നാമമായതിനാൽ 'furnitures' എന്ന് ബഹുവചനമാക്കരുത്; 'The furniture was...' ആണ് ശരി."
  ],
  [
    "Grammar & Error Spotting", "Medium",
    "Fill in the blank: 'The train had already left before we _____ the station.'",
    ["reach", "reached", "had reached", "were reaching"], 1,
    "When two past actions occur in sequence, the earlier action uses Past Perfect ('had left') and the later uses Simple Past ('reached').",
    "ഭൂതകാലത്തെ രണ്ട് സംഭവങ്ങളിൽ ആദ്യത്തേത് Past Perfect-ലും (had left) രണ്ടാമത്തേത് Simple Past-ലും (reached) എഴുതണം."
  ],
  [
    "Grammar & Error Spotting", "Medium",
    "Fill in the blank: 'Scarcely had he reached the hall _____ the bell rang.'",
    ["than", "when", "then", "so"], 1,
    "'Hardly/Scarcely' pairs with 'when', whereas 'No sooner' pairs with 'than'.",
    "'Hardly' / 'Scarcely' എന്നിവയ്ക്കൊപ്പം എപ്പോഴും 'when' ആണ് ഉപയോഗിക്കുക."
  ],
  [
    "Grammar & Error Spotting", "Easy",
    "Fill in the blank: 'The team, along with its captain, _____ arriving tomorrow.'",
    ["is", "are", "were", "have"], 0,
    "Phrases introduced by 'along with', 'as well as', or 'together with' do not make a singular subject plural.",
    "'along with' ചേർക്കുമ്പോൾ ആദ്യത്തെ ഏകവചന subject ('The team') അനുസരിച്ച് 'is' ഉപയോഗിക്കുന്നു."
  ],

  // ==================== PREPOSITIONS & FILL IN THE BLANKS ====================
  [
    "Prepositions & Vocabulary", "Easy",
    "Fill in the blank: 'She is very proficient _____ C and Python programming.'",
    ["at", "in", "on", "to"], 1,
    "'Proficient in' is the standard collocation (e.g., proficient in Java).",
    "'Proficient' എന്നതിനൊപ്പം 'in' എന്ന preposition ആണ് ഉപയോഗിക്കുക."
  ],
  [
    "Prepositions & Vocabulary", "Easy",
    "Fill in the blank: 'The candidate was congratulated _____ his success.'",
    ["for", "on", "with", "at"], 1,
    "Standard English usage is 'congratulate someone ON something'.",
    "'Congratulate' എന്നതിനൊപ്പം ശരിയായ preposition 'on' ആണ്."
  ],
  [
    "Prepositions & Vocabulary", "Medium",
    "Fill in the blank: 'We must abide _____ the rules of the examination hall.'",
    ["with", "by", "to", "for"], 1,
    "'Abide by' means to obey or follow a rule/decision.",
    "നിയമങ്ങൾ പാലിക്കുക എന്ന അർത്ഥത്തിൽ 'abide by' ഉപയോഗിക്കുന്നു."
  ],
  [
    "Prepositions & Vocabulary", "Medium",
    "Fill in the blank: 'He was accused _____ leaking confidential data.'",
    ["for", "with", "of", "by"], 2,
    "The verb 'accuse' always takes the preposition 'of' (accused of).",
    "'Accused' എന്നതിനൊപ്പം എപ്പോഴും 'of' ആണ് ഉപയോഗിക്കുന്നത്."
  ],
  [
    "Prepositions & Vocabulary", "Easy",
    "Fill in the blank: 'The meeting was called _____ due to heavy rain.'",
    ["out", "off", "in", "on"], 1,
    "'Call off' is a phrasal verb meaning to cancel.",
    "'Call off' എന്നാൽ റദ്ദാക്കുക (cancel) എന്നർത്ഥം."
  ],
  [
    "Prepositions & Vocabulary", "Medium",
    "Fill in the blank: 'Despite facing initial setbacks, the engineer refused to give _____.'",
    ["in", "up", "away", "out"], 1,
    "'Give up' means to quit or stop trying.",
    "'Give up' എന്നാൽ ശ്രമം ഉപേക്ഷിക്കുക / തോൽവി സമ്മതിക്കുക എന്നർത്ഥം."
  ],
  [
    "Prepositions & Vocabulary", "Medium",
    "Fill in the blank: 'Divide the sweets equally _____ the four children.'",
    ["between", "among", "within", "along"], 1,
    "'Between' is used for two items/people; 'among' is used for three or more.",
    "രണ്ടിൽ കൂടുതൽ പേർക്കിടയിൽ പങ്കിടുമ്പോൾ 'among' ഉപയോഗിക്കുന്നു (രണ്ട് പേർക്കാണ് 'between')."
  ],
  [
    "Prepositions & Vocabulary", "Medium",
    "Fill in the blank: 'She prefers coffee _____ tea.'",
    ["than", "over", "to", "from"], 2,
    "Standard usage is 'prefer X to Y' (never 'prefer X than Y').",
    "'Prefer' എന്നതിനൊപ്പം 'than' അല്ല 'to' ആണ് ഉപയോഗിക്കുക (prefers coffee to tea)."
  ],

  // ==================== IDIOMS & PHRASES ====================
  [
    "Idioms & Phrases", "Easy",
    "What does the idiom 'Once in a blue moon' mean?",
    ["Every night", "Very rarely", "Regularly", "At midnight"], 1,
    "'Once in a blue moon' refers to something that happens very rarely.",
    "'Once in a blue moon' എന്നാൽ വളരെ അപൂർവ്വമായി സംഭവിക്കുന്നത്."
  ],
  [
    "Idioms & Phrases", "Easy",
    "What does the idiom 'Burn the midnight oil' mean?",
    ["Waste electricity", "Work or study late into the night", "Start a fire", "Sleep early"], 1,
    "'Burn the midnight oil' means studying or working diligently late at night.",
    "'Burn the midnight oil' എന്നാൽ രാത്രി വൈകിയും കഠിനമായി പഠിക്കുകയോ ജോലി ചെയ്യുകയോ ചെയ്യുക."
  ],
  [
    "Idioms & Phrases", "Medium",
    "What does the idiom 'A blessing in disguise' mean?",
    ["A hidden curse", "Something that seems bad at first but turns out to be good", "A secret gift", "An easy task"], 1,
    "A misfortune that unexpectedly produces a positive outcome is a 'blessing in disguise'.",
    "തുടക്കത്തിൽ ദോഷമായി തോന്നിയാലും പിന്നീട് ഗുണമായി മാറുന്ന കാര്യമാണ് 'A blessing in disguise'."
  ],
  [
    "Idioms & Phrases", "Easy",
    "What does the idiom 'Hit the nail on the head' mean?",
    ["Make a mistake", "Describe or identify something with complete accuracy", "Hurt oneself", "Work with tools"], 1,
    "To hit the nail on the head means to be exactly right about a point or cause.",
    "കൃത്യമായ കാര്യം പറയുകയോ കണ്ടെത്തുകയോ ചെയ്യുക എന്നാണ് 'Hit the nail on the head' എന്നതിന്റെ അർത്ഥം."
  ],
  [
    "Idioms & Phrases", "Medium",
    "What does the idiom 'Bite the bullet' mean?",
    ["Avoid a problem", "Face a difficult or unpleasant situation bravely", "Eat quickly", "Argue loudly"], 1,
    "'Bite the bullet' means to endure an unavoidable hardship with courage.",
    "കഠിനമായ ഒരു സാഹചര്യത്തെ ധൈര്യപൂർവ്വം നേരിടുക എന്നാണ് 'Bite the bullet' അർത്ഥമാക്കുന്നത്."
  ],
  [
    "Idioms & Phrases", "Medium",
    "What does the idiom 'Break the ice' mean?",
    ["Start a fight", "Relieve tension and initiate conversation in an awkward setting", "Cool a drink", "Cancel a plan"], 1,
    "'Break the ice' means saying or doing something to make people feel relaxed and start talking.",
    "അപരിചിതത്വം മാറ്റി സംഭാഷണം ആരംഭിക്കുന്നതിനെ 'Break the ice' എന്ന് പറയുന്നു."
  ],
  [
    "Idioms & Phrases", "Easy",
    "What does 'A piece of cake' mean?",
    ["A sweet dessert", "Something very easy to do", "A small share", "A celebration"], 1,
    "Describing a task as 'a piece of cake' means it is effortless or very easy.",
    "'A piece of cake' എന്നാൽ വളരെ എളുപ്പമുള്ള കാര്യം."
  ],
  [
    "Idioms & Phrases", "Medium",
    "What does 'Spill the beans' mean?",
    ["Make a mess", "Reveal a secret unintentionally or prematurely", "Cook dinner", "Waste money"], 1,
    "'Spill the beans' means to disclose secret or confidential information.",
    "രഹസ്യം വെളിപ്പെടുത്തുക എന്നാണ് 'Spill the beans' എന്ന പ്രയോഗത്തിന്റെ അർത്ഥം."
  ],

  // ==================== ONE-WORD SUBSTITUTION ====================
  [
    "One-Word Substitution", "Easy",
    "One word for 'A person who speaks many languages':",
    ["Monoglot", "Polyglot", "Biographer", "Philanthropist"], 1,
    "A polyglot is fluent in multiple languages.",
    "പല ഭാഷകൾ സംസാരിക്കുന്ന വ്യക്തിയെ Polyglot എന്ന് വിളിക്കുന്നു."
  ],
  [
    "One-Word Substitution", "Easy",
    "One word for 'A life history of a person written by himself/herself':",
    ["Biography", "Autobiography", "Bibliography", "Calligraphy"], 1,
    "An autobiography is self-written; a biography is written by someone else.",
    "സ്വയം എഴുതുന്ന ജീവചരിത്രമാണ് Autobiography."
  ],
  [
    "One-Word Substitution", "Medium",
    "One word for 'One who loves mankind and works for human welfare':",
    ["Misanthrope", "Philanthropist", "Optimist", "Altruism"], 1,
    "A philanthropist actively promotes human welfare; a misanthrope dislikes humankind.",
    "മനുഷ്യസ്നേഹിയും ജീവകാരുണ്യ പ്രവർത്തകനുമായ വ്യക്തിയാണ് Philanthropist."
  ],
  [
    "One-Word Substitution", "Medium",
    "One word for 'Incapable of making mistakes or being wrong':",
    ["Inevitable", "Infallible", "Invincible", "Illegible"], 1,
    "Infallible means incapable of error; Inevitable = unavoidable; Invincible = unconquerable; Illegible = unreadable.",
    "തെറ്റുകൾ സംഭവിക്കാത്ത / പിഴവില്ലാത്ത എന്ന അർത്ഥമുള്ള വാക്കാണ് Infallible."
  ],
  [
    "One-Word Substitution", "Easy",
    "One word for 'Handwriting that cannot be read':",
    ["Indelible", "Illegible", "Ineligible", "Illiterate"], 1,
    "Illegible means unreadable handwriting; Ineligible means not qualified.",
    "വായിക്കാൻ കഴിയാത്ത കൈയക്ഷരത്തെ Illegible എന്ന് പറയുന്നു."
  ],
  [
    "One-Word Substitution", "Medium",
    "One word for 'Something that is certain to happen and cannot be avoided':",
    ["Optional", "Inevitable", "Improbable", "Ambiguous"], 1,
    "Inevitable means unavoidable or certain to occur.",
    "ഒഴിവാക്കാനാവാത്തത് എന്ന അർത്ഥമുള്ള പദമാണ് Inevitable."
  ],
  [
    "One-Word Substitution", "Medium",
    "One word for 'A remedy believed to cure all diseases or solve all difficulties':",
    ["Antidote", "Panacea", "Placebo", "Antibiotic"], 1,
    "Panacea means a universal cure-all for all problems or illnesses.",
    "എല്ലാ രോഗങ്ങൾക്കും/പ്രശ്നങ്ങൾക്കുമുള്ള സർവ്വരോഗ സംഹാരിയെ Panacea എന്ന് വിളിക്കുന്നു."
  ],

  // ==================== VOICE, SPEECH & SPELLING ====================
  [
    "Active & Passive Voice", "Easy",
    "Convert to Passive Voice: 'The engineer fixed the bug.'",
    ["The bug is fixed by the engineer.", "The bug was fixed by the engineer.", "The bug has been fixed by the engineer.", "The bug had been fixed by the engineer."], 1,
    "Simple Past ('fixed') converts to 'was/were + past participle' ('was fixed').",
    "Simple Past ('fixed') Passive Voice-ലേക്ക് മാറ്റുമ്പോൾ 'was fixed' എന്നാകും."
  ],
  [
    "Active & Passive Voice", "Medium",
    "Convert to Passive Voice: 'Someone has stolen my laptop.'",
    ["My laptop was stolen.", "My laptop has been stolen.", "My laptop is stolen.", "My laptop had been stolen."], 1,
    "Present Perfect ('has stolen') converts to 'has/have been + V3' ('has been stolen').",
    "Present Perfect ('has stolen') Passive Voice-ൽ 'has been stolen' ആകുന്നു."
  ],
  [
    "Direct & Indirect Speech", "Medium",
    "Convert to Indirect Speech: He said, \"I am preparing for the C-DAC exam.\"",
    ["He said that I am preparing for the C-DAC exam.", "He said that he was preparing for the C-DAC exam.", "He said that he is preparing for the C-DAC exam.", "He said that he had prepared for the C-DAC exam."], 1,
    "With a past reporting verb ('said'), 'I' changes to 'he' and Present Continuous ('am preparing') backshifts to Past Continuous ('was preparing').",
    "Reporting verb ഭൂതകാലത്തിലായതിനാൽ 'I am preparing' എന്നത് 'he was preparing' ആയി മാറുന്നു."
  ],
  [
    "Direct & Indirect Speech", "Medium",
    "Convert to Indirect Speech: The teacher said, \"The Earth revolves around the Sun.\"",
    ["The teacher said that the Earth revolved around the Sun.", "The teacher said that the Earth revolves around the Sun.", "The teacher said that the Earth was revolving around the Sun.", "The teacher asked if the Earth revolves around the Sun."], 1,
    "Universal truths do NOT change tense in indirect speech ('revolves' stays present simple).",
    "സാർവത്രിക സത്യങ്ങളുടെ (universal truths) tense indirect speech-ൽ മാറുന്നില്ല."
  ],
  [
    "Spelling", "Easy",
    "Identify the CORRECTLY spelled word:",
    ["Accomodate", "Acommodate", "Accommodate", "Accommodatte"], 2,
    "'Accommodate' has double 'c' and double 'm'.",
    "ശരിയായ സ്പെല്ലിംഗ് Accommodate ആണ് (രണ്ട് c, രണ്ട് m)."
  ],
  [
    "Spelling", "Easy",
    "Identify the CORRECTLY spelled word:",
    ["Occurence", "Occurrence", "Ocurrence", "Occurrance"], 1,
    "'Occurrence' has double 'c', double 'r', and ends in '-ence'.",
    "ശരിയായ സ്പെല്ലിംഗ് Occurrence ആണ് (രണ്ട് c, രണ്ട് r, -ence)."
  ],
  [
    "Spelling", "Easy",
    "Identify the CORRECTLY spelled word:",
    ["Seperate", "Separate", "Seperete", "Saperate"], 1,
    "Remember: there is 'a rat' inside 'sep-a-rat-e'.",
    "ശരിയായ സ്പെല്ലിംഗ് Separate ആണ്."
  ],
  [
    "Spelling", "Medium",
    "Identify the CORRECTLY spelled word:",
    ["Definately", "Definitely", "Definitly", "Definetely"], 1,
    "'Definitely' is derived from 'finite' → de-finite-ly.",
    "ശരിയായ സ്പെല്ലിംഗ് Definitely ആണ് ('finite' എന്ന വാക്കിൽ നിന്ന്)."
  ],
  [
    "Spelling", "Medium",
    "Identify the CORRECTLY spelled word:",
    ["Maintanance", "Maintainance", "Maintenance", "Maintenence"], 2,
    "'Maintenance' is spelled m-a-i-n-t-e-n-a-n-c-e (note 'ten', not 'tain').",
    "ശരിയായ സ്പെല്ലിംഗ് Maintenance ആണ്."
  ],
  [
    "Spelling", "Medium",
    "Identify the CORRECTLY spelled word:",
    ["Recieve", "Receive", "Receeve", "Recive"], 1,
    "Rule: 'i before e except after c' → re-c-e-i-ve.",
    "'c' കഴിഞ്ഞാൽ 'ei' വരും: Receive ആണ് ശരിയായ സ്പെല്ലിംഗ്."
  ],
  [
    "Grammar & Error Spotting", "Medium",
    "Choose the correct sentence:",
    ["He is good in Mathematics.", "He is good at Mathematics.", "He is good on Mathematics.", "He is good with Mathematics."], 1,
    "The correct collocation is 'good at' a subject or skill.",
    "ഒരു വിഷയത്തിലോ കഴിവിലോ മിടുക്കൻ എന്ന് പറയാൻ 'good at' ഉപയോഗിക്കുന്നു."
  ],
  [
    "Grammar & Error Spotting", "Medium",
    "Fill in the blank: 'Hardly had the class begun _____ the fire alarm went off.'",
    ["than", "when", "that", "while"], 1,
    "'Hardly' is always followed by 'when' (or 'before'), never 'than'.",
    "'Hardly' എന്നതിനൊപ്പം 'when' ആണ് ശരിയായ പ്രയോഗം."
  ],
  [
    "Synonyms", "Easy",
    "Choose the closest synonym of 'RAPID':",
    ["Sluggish", "Swift", "Steady", "Fragile"], 1,
    "Rapid means very fast; Swift is its synonym.",
    "Rapid (വേഗതയേറിയ) എന്നതിന്റെ പര്യായപദം Swift ആണ്."
  ],
  [
    "Antonyms", "Easy",
    "Choose the antonym of 'SCARCE':",
    ["Rare", "Plentiful", "Limited", "Tiny"], 1,
    "Scarce means in short supply; Plentiful means abundant.",
    "Scarce (ദുർലഭമായ) എന്നതിന്റെ വിപരീതപദം Plentiful (ധാരാളമായ) ആണ്."
  ],
  [
    "Prepositions & Vocabulary", "Medium",
    "Fill in the blank: 'The new software is compatible _____ both Linux and Windows.'",
    ["to", "with", "for", "at"], 1,
    "'Compatible with' is the standard English collocation.",
    "'Compatible' എന്നതിനൊപ്പം 'with' ആണ് ഉപയോഗിക്കേണ്ടത്."
  ]
];

module.exports = { gk, english };

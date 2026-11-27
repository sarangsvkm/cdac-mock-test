// Domain Knowledge Part 3: High-yield C-DAC previous-year style numericals, output snippets, Linux, SQL, AI/ML & Cloud
// Format: [topic, difficulty, question, options[4], answerIndex, explanation, explanation_ml]

module.exports = [
  // ==================== C / C++ / JAVA OUTPUT & CONCEPTS ====================
  [
    "C & C++ Programming", "Medium",
    "What is the output of the following C code?\nint a = 10, b = 20;\nprintf(\"%d\", a > b ? a : b);",
    ["10", "20", "1", "0"], 1,
    "The ternary operator evaluates a > b (10 > 20, false), so it returns b which is 20.",
    "10 > 20 തെറ്റായതിനാൽ ternary ഓപ്പറേറ്റർ b യുടെ വിലയായ 20 നൽകുന്നു."
  ],
  [
    "C & C++ Programming", "Medium",
    "What is the output of this C code?\nint x = 1;\nif (x = 0) printf(\"Yes\"); else printf(\"No\");",
    ["Yes", "No", "0", "Compilation error"], 1,
    "x = 0 is an assignment (not ==) that assigns 0 to x and evaluates to 0 (false), so the else branch prints 'No'.",
    "x = 0 എന്നത് assignment ആണ്; അതിന്റെ വില 0 (false) ആയതിനാൽ else ഭാഗം പ്രവർത്തിച്ച് 'No' പ്രിന്റ് ചെയ്യുന്നു."
  ],
  [
    "C & C++ Programming", "Medium",
    "What is the output of this C snippet?\nstatic int count = 0;\nvoid inc() { count++; }\n// inc() is called 3 times, then printf(\"%d\", count);",
    ["0", "1", "3", "Garbage"], 2,
    "A static variable retains its value across function calls, so calling inc() 3 times yields 3.",
    "static വേരിയബിൾ ഫംഗ്ഷൻ കോളുകൾക്കിടയിൽ വില നിലനിർത്തുന്നതിനാൽ 3 തവണ വിളിക്കുമ്പോൾ 3 ലഭിക്കുന്നു."
  ],
  [
    "C & C++ Programming", "Medium",
    "In C, what does strlen(\"Hello\\0World\") return?",
    ["11", "10", "5", "6"], 2,
    "strlen() stops counting at the first null character '\\0', so it counts only 'H','e','l','l','o' = 5.",
    "strlen() ആദ്യത്തെ '\\0' കാണുമ്പോൾ എണ്ണൽ നിർത്തും; അതിനാൽ 'Hello' യുടെ നീളമായ 5 നൽകുന്നു."
  ],
  [
    "C & C++ Programming", "Medium",
    "What is the output of:\nint a = 7, b = 2;\nfloat c = a / b;\nprintf(\"%.1f\", c);",
    ["3.5", "3.0", "4.0", "3.2"], 1,
    "Both a and b are integers, so a / b performs integer division yielding 3, which is then stored in float c as 3.0.",
    "a ഉം b ഉം int ആയതിനാൽ integer division നടന്ന് 3 ലഭിക്കുന്നു; float-ൽ അത് 3.0 ആയി പ്രിന്റ് ചെയ്യും."
  ],
  [
    "C & C++ Programming", "Easy",
    "Which operator in C++ allocates memory on the heap AND invokes the object's constructor?",
    ["malloc", "calloc", "new", "alloc"], 2,
    "Unlike malloc(), C++'s new operator both allocates memory and calls the class constructor.",
    "മെമ്മറി അലോക്കേറ്റ് ചെയ്യുന്നതിനോടൊപ്പം കൺസ്ട്രക്റ്റർ കൂടി വിളിക്കുന്ന C++ ഓപ്പറേറ്ററാണ് new."
  ],
  [
    "C & C++ Programming", "Medium",
    "In C++, what happens if you allocate an array with 'new int[10]' and free it using 'delete ptr;' instead of 'delete[] ptr;'?",
    ["Completely safe in all cases", "Undefined behavior (memory/destructor leak)", "Deletes only the last element", "Compilation error"], 1,
    "Arrays allocated with new[] must always be deallocated with delete[]; mismatched delete causes undefined behavior.",
    "new[] ഉപയോഗിച്ച് നിർമ്മിച്ച അറേ delete[] ഉപയോഗിച്ചുതന്നെ free ചെയ്യണം; അല്ലെങ്കിൽ undefined behavior ഉണ്ടാകും."
  ],
  [
    "C & C++ Programming", "Medium",
    "In C, what is the value of: 15 & 9?",
    ["15", "9", "7", "6"], 1,
    "15 in binary is 1111, 9 is 1001. Bitwise AND: 1111 & 1001 = 1001 = 9.",
    "15 = 1111, 9 = 1001. Bitwise AND = 1001 = 9."
  ],
  [
    "C & C++ Programming", "Medium",
    "Which C function is used to resize an already dynamically allocated memory block?",
    ["malloc()", "calloc()", "realloc()", "resize()"], 2,
    "realloc(ptr, new_size) resizes a previously allocated heap block while preserving existing content up to the smaller size.",
    "നേരത്തെ അലോക്കേറ്റ് ചെയ്ത മെമ്മറി ബ്ലോക്കിന്റെ വലുപ്പം മാറ്റാൻ realloc() ഉപയോഗിക്കുന്നു."
  ],
  [
    "Java & OOP", "Medium",
    "In Java, what is the output of: System.out.println(10 + 20 + \"CDAC\");?",
    ["1020CDAC", "30CDAC", "CDAC30", "Compilation error"], 1,
    "Operators evaluate left to right: 10 + 20 = 30 (integer addition), then 30 + \"CDAC\" = \"30CDAC\".",
    "ഇടത്തുനിന്ന് വലത്തോട്ട് 10 + 20 = 30 ആയശേഷം \"CDAC\" കൂട്ടിച്ചേർത്ത് 30CDAC നൽകുന്നു."
  ],
  [
    "Java & OOP", "Medium",
    "In Java, what is the output of: System.out.println(\"CDAC\" + 10 + 20);?",
    ["CDAC30", "CDAC1020", "30CDAC", "Compilation error"], 1,
    "Starting with a String turns subsequent '+' operations into string concatenation: \"CDAC10\" + 20 = \"CDAC1020\".",
    "ആദ്യം സ്ട്രിംഗ് ആയതിനാൽ തുടർന്നുള്ള '+' എല്ലാം string concatenation ആയി പ്രവർത്തിച്ച് CDAC1020 നൽകുന്നു."
  ],
  [
    "Java & OOP", "Medium",
    "Which interface must a Java class implement to define a natural ordering for Collections.sort()?",
    ["Serializable", "Comparable", "Cloneable", "Iterable"], 1,
    "Implementing Comparable<T> (with compareTo) defines a class's natural ordering; Comparator defines external custom orderings.",
    "ക്ലാസിന്റെ സ്വാഭാവിക ക്രമീകരണം (natural ordering) നിർവചിക്കാൻ Comparable ഇന്റർഫേസ് implement ചെയ്യണം."
  ],
  [
    "Java & OOP", "Easy",
    "Which access modifier in Java allows access within the same package AND in subclasses outside the package?",
    ["private", "default (package-private)", "protected", "public"], 2,
    "protected grants visibility to the same package plus subclasses in other packages.",
    "ഒരേ പാക്കേജിലും മറ്റ് പാക്കേജുകളിലെ സബ്ക്ലാസുകളിലും ആക്‌സസ് നൽകുന്ന മോഡിഫയറാണ് protected."
  ],
  [
    "Java & OOP", "Medium",
    "Which statement about Java Garbage Collection is TRUE?",
    ["Programmers must call free() manually", "System.gc() only suggests GC; the JVM decides when to actually run it", "Garbage collection frees stack local variables", "Objects with circular references can never be garbage collected in Java"], 1,
    "Java uses tracing/reachability GC (which handles circular references cleanly), and System.gc() is only a hint to the JVM.",
    "System.gc() വെറുമൊരു നിർദ്ദേശം മാത്രമാണ്; എപ്പോൾ Garbage Collection നടത്തണമെന്ന് JVM ആണ് തീരുമാനിക്കുന്നത്."
  ],

  // ==================== DATA STRUCTURES & ALGORITHMS NUMERICALS ====================
  [
    "Data Structures", "Medium",
    "What is the evaluation result of the postfix expression: 6 2 3 + - 3 8 2 / + *?",
    ["7", "14", "21", "11"], 0,
    "2+3=5; 6-5=1; 8/2=4; 3+4=7; 1*7=7.",
    "2+3=5 → 6-5=1; 8/2=4 → 3+4=7; അവസാനം 1×7 = 7."
  ],
  [
    "Data Structures", "Medium",
    "A strictly (full) binary tree has 15 leaf nodes. How many total nodes does it have?",
    ["29", "30", "31", "16"], 0,
    "In a full/strict binary tree (every internal node has 2 children), internal nodes = L - 1 = 14, so total nodes = 2L - 1 = 29.",
    "Full binary tree-യിൽ L ഇലകൾ ഉണ്ടെങ്കിൽ ആകെ നോഡുകൾ 2L - 1 = 2(15) - 1 = 29 ആണ്."
  ],
  [
    "Data Structures", "Medium",
    "How many null pointers exist in a binary tree with n nodes (using standard left/right child pointers)?",
    ["n", "n - 1", "n + 1", "2n"], 2,
    "Total pointer fields = 2n; edges used = n - 1; remaining NULL pointers = 2n - (n - 1) = n + 1.",
    "n നോഡുകളുള്ള ബൈനറി ട്രീയിൽ ആകെ 2n പോയിന്ററുകളിൽ n-1 എണ്ണം ഉപയോഗിക്കപ്പെടും; ബാക്കി n + 1 എണ്ണം NULL ആയിരിക്കും."
  ],
  [
    "Algorithms", "Medium",
    "In a hash table of size 10 using h(k) = k mod 10 and linear probing, where is key 23 inserted if keys 13, 3, 24 are already inserted in that order?",
    ["Slot 3", "Slot 4", "Slot 5", "Slot 6"], 3,
    "13→slot 3, 3→collision at 3 so slot 4, 24→collision at 4 so slot 5, 23→3,4,5 occupied so placed at slot 6.",
    "13→3, 3→4, 24→5 എന്നിങ്ങനെ നിറയുന്നതിനാൽ 23 അടുത്ത ഒഴിവുള്ള സ്ലോട്ട് 6-ൽ ഇൻസെർട്ട് ചെയ്യപ്പെടും."
  ],
  [
    "Algorithms", "Medium",
    "What is the maximum number of comparisons required by Binary Search to search a sorted array of 1,024 elements?",
    ["10", "11", "32", "512"], 1,
    "Worst-case comparisons in binary search is floor(log2(n)) + 1 = 10 + 1 = 11.",
    "1024 = 2^10 ആയതിനാൽ Binary Search-ൽ പരമാവധി floor(log2(1024)) + 1 = 11 താരതമ്യങ്ങൾ മതി."
  ],
  [
    "Algorithms", "Medium",
    "What is the time complexity of Breadth-First Search (BFS) and Depth-First Search (DFS) on a graph represented with an Adjacency List?",
    ["O(V^2)", "O(V + E)", "O(V * E)", "O(E log V)"], 1,
    "Each vertex is visited once and each edge is inspected once (or twice if undirected), yielding O(V + E).",
    "Adjacency List ഉപയോഗിക്കുമ്പോൾ BFS-ന്റെയും DFS-ന്റെയും സമയ സങ്കീർണ്ണത O(V + E) ആണ്."
  ],
  [
    "Algorithms", "Medium",
    "Which sorting algorithm performs the minimum number of memory writes (at most n - 1 swaps)?",
    ["Bubble Sort", "Selection Sort", "Insertion Sort", "Merge Sort"], 1,
    "Selection Sort makes at most O(n) swaps (one per pass), making it useful when writes to EEPROM/Flash are expensive.",
    "ഏറ്റവും കുറവ് സ്വാപ്പുകൾ (പരമാവധി n - 1) നടത്തുന്ന സോർട്ടിംഗ് അൽഗോരിതം Selection Sort ആണ്."
  ],
  [
    "Data Structures", "Medium",
    "Which traversal of a Binary Tree visits nodes in the order: Left Subtree → Right Subtree → Root?",
    ["Preorder", "Inorder", "Postorder", "Level-order"], 2,
    "Postorder traversal visits Left, Right, then Root — useful for deleting/freeing a tree bottom-up.",
    "Left → Right → Root ക്രമത്തിൽ സഞ്ചരിക്കുന്നതാണ് Postorder traversal."
  ],

  // ==================== OPERATING SYSTEMS NUMERICALS & LINUX ====================
  [
    "Operating Systems", "Medium",
    "Three processes P1, P2, P3 arrive at t = 0 with burst times 24, 3, and 3 ms. What is the average waiting time under FCFS (order P1, P2, P3)?",
    ["3 ms", "17 ms", "10 ms", "27 ms"], 1,
    "Waiting times: P1 = 0, P2 = 24, P3 = 27. Average = (0 + 24 + 27) / 3 = 51 / 3 = 17 ms.",
    "കാത്തിരിപ്പ് സമയം: P1=0, P2=24, P3=27. ശരാശരി = (0+24+27)/3 = 17 ms."
  ],
  [
    "Operating Systems", "Medium",
    "Using the same processes (burst times 24, 3, 3 ms arriving at t = 0), what is the average waiting time under SJF?",
    ["3 ms", "17 ms", "6 ms", "9 ms"], 0,
    "SJF executes order 3, 3, 24. Waiting times: 0, 3, 6. Average = (0 + 3 + 6) / 3 = 3 ms.",
    "SJF ക്രമം 3, 3, 24: കാത്തിരിപ്പ് സമയം 0, 3, 6 → ശരാശരി = 9/3 = 3 ms."
  ],
  [
    "Operating Systems", "Medium",
    "A system has 3 processes, each needing at most 4 instances of a resource R. What is the MINIMUM number of instances of R required to guarantee deadlock freedom?",
    ["9", "10", "11", "12"], 1,
    "Worst case without completing: each holds (4 - 1) = 3 instances → 3 × 3 = 9. Adding 1 more instance (10) guarantees at least one process finishes.",
    "ഓരോ പ്രോസസും 3 വീതം (ആകെ 9) കൈവശം വെച്ചാലും ഒരു അധിക യൂണിറ്റ് (9 + 1 = 10) ഉണ്ടെങ്കിൽ Deadlock ഒഴിവാക്കാം."
  ],
  [
    "Operating Systems", "Medium",
    "For the page reference string 1, 2, 3, 4, 1, 2 with 3 empty frames, how many page faults occur under FIFO?",
    ["4", "5", "6", "3"], 2,
    "1(F), 2(F), 3(F), 4 replaces 1(F), 1 replaces 2(F), 2 replaces 3(F) → all 6 references fault.",
    "3 ഫ്രെയിമുകളിൽ FIFO ഉപയോഗിക്കുമ്പോൾ 1, 2, 3, 4, 1, 2 എന്നീ 6 റഫറൻസുകളിലും page fault സംഭവിക്കുന്നു (ആകെ 6)."
  ],
  [
    "Operating Systems", "Easy",
    "Which Linux command searches for a text pattern inside files?",
    ["find", "grep", "ls", "awk"], 1,
    "grep (Global Regular Expression Print) searches file contents for matching lines; find locates files by name/attributes.",
    "ഫയലുകൾക്കുള്ളിൽ ടെക്സ്റ്റ് പാറ്റേൺ തിരയാൻ Linux-ൽ grep കമാൻഡ് ഉപയോഗിക്കുന്നു."
  ],
  [
    "Operating Systems", "Easy",
    "Which Linux command displays currently running processes in real time (interactive monitor)?",
    ["ps -s", "top", "pwd", "df"], 1,
    "top (and htop) displays a real-time view of running processes, CPU, and memory usage; df shows disk space.",
    "പ്രവർത്തിച്ചുകൊണ്ടിരിക്കുന്ന പ്രോസസുകളും CPU/മെമ്മറി ഉപയോഗവും തത്സമയം കാണാൻ top കമാൻഡ് ഉപയോഗിക്കുന്നു."
  ],
  [
    "Operating Systems", "Medium",
    "In Linux file permissions, what does 'chmod 755 file.sh' grant?",
    ["rwx for everyone", "rwx for owner, r-x for group and others", "rw- for owner, r-- for others", "r-x for owner, rwx for others"], 1,
    "7 = 4+2+1 (rwx) for owner, 5 = 4+0+1 (r-x) for group, and 5 = r-x for others.",
    "7 = rwx (owner), 5 = r-x (group), 5 = r-x (others)."
  ],
  [
    "Operating Systems", "Medium",
    "What is a Context Switch in an Operating System?",
    ["Changing user passwords", "Saving the state (PCB/registers) of the current process and restoring the state of the next scheduled process", "Switching from Wi-Fi to Ethernet", "Rebooting the kernel"], 1,
    "A context switch saves the running process's CPU state into its PCB and loads the next process's PCB; it is pure overhead.",
    "നിലവിലെ പ്രോസസിന്റെ സ്റ്റേറ്റ് (PCB) സേവ് ചെയ്ത് അടുത്ത പ്രോസസിന്റെ സ്റ്റേറ്റ് ലോഡ് ചെയ്യുന്ന പ്രക്രിയയാണ് Context Switch."
  ],
  [
    "Operating Systems", "Medium",
    "Which state transition is NOT possible in a standard 5-state process lifecycle?",
    ["Running → Ready", "Running → Blocked/Waiting", "Blocked/Waiting → Running directly", "Ready → Running"], 2,
    "When an I/O event finishes, a Blocked process moves to Ready first, never directly to Running.",
    "Blocked അവസ്ഥയിലുള്ള പ്രോസസ് I/O പൂർത്തിയാക്കിയാൽ ആദ്യം Ready അവസ്ഥയിലേക്കാണ് പോകുക; നേരിട്ട് Running-ലേക്ക് പോകില്ല."
  ],

  // ==================== DBMS & SQL QUERIES ====================
  [
    "DBMS & SQL", "Medium",
    "What does the SQL query return?\nSELECT MAX(salary) FROM emp WHERE salary < (SELECT MAX(salary) FROM emp);",
    ["Highest salary", "Second highest salary", "Lowest salary", "Average salary"], 1,
    "The subquery finds the maximum salary, and the outer query finds the highest salary strictly less than that — the second highest salary.",
    "ഏറ്റവും ഉയർന്ന ശമ്പളത്തേക്കാൾ കുറവുള്ളവയിൽ ഏറ്റവും വലിയത് (രണ്ടാമത്തെ ഉയർന്ന ശമ്പളം) ഈ ക്വറി നൽകുന്നു."
  ],
  [
    "DBMS & SQL", "Medium",
    "What is the logical execution order of SQL clauses in a SELECT query?",
    ["SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY", "FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY", "WHERE → FROM → SELECT → ORDER BY", "FROM → SELECT → WHERE → GROUP BY"], 1,
    "SQL evaluates FROM/JOIN first, then WHERE, GROUP BY, HAVING, SELECT, DISTINCT, and finally ORDER BY/LIMIT.",
    "SQL ക്വറി പ്രവർത്തിക്കുന്ന യഥാർത്ഥ ക്രമം: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY."
  ],
  [
    "DBMS & SQL", "Medium",
    "Which isolation level in SQL is the strictest and prevents Dirty Reads, Non-Repeatable Reads, AND Phantom Reads?",
    ["READ UNCOMMITTED", "READ COMMITTED", "REPEATABLE READ", "SERIALIZABLE"], 3,
    "SERIALIZABLE ensures concurrent transactions produce results equivalent to some serial execution, preventing all three anomalies.",
    "Dirty read, Non-repeatable read, Phantom read എന്നിവയെല്ലാം തടയുന്ന ഏറ്റവും കർശനമായ isolation level ആണ് SERIALIZABLE."
  ],
  [
    "DBMS & SQL", "Easy",
    "In an ER diagram, a weak entity set is represented by a:",
    ["Single rectangle", "Double rectangle", "Diamond", "Dashed oval"], 1,
    "Weak entities (which lack their own primary key and depend on an identifying owner entity) are drawn as double rectangles.",
    "ER ഡയഗ്രത്തിൽ Weak entity-യെ ഇരട്ട ചതുരം (Double rectangle) കൊണ്ടാണ് സൂചിപ്പിക്കുന്നത്."
  ],
  [
    "DBMS & SQL", "Medium",
    "A table has 4 rows and another table has 5 rows. How many rows does a CROSS JOIN (Cartesian product) of these two tables return?",
    ["9", "20", "4", "5"], 1,
    "A CROSS JOIN pairs every row of table A with every row of table B: 4 × 5 = 20 rows.",
    "CROSS JOIN രണ്ട് ടേബിളുകളിലെയും വരികളുടെ എണ്ണം ഗുണിക്കുന്നു: 4 × 5 = 20 വരികൾ."
  ],
  [
    "DBMS & SQL", "Easy",
    "Which type of NoSQL database is MongoDB?",
    ["Key-Value store", "Document-oriented database", "Graph database", "Column-family store"], 1,
    "MongoDB stores JSON-like BSON documents in collections (Document database). Neo4j is Graph; Redis is Key-Value.",
    "MongoDB ഒരു Document-oriented (BSON/JSON) NoSQL ഡാറ്റാബേസ് ആണ്."
  ],
  [
    "DBMS & SQL", "Medium",
    "What is the difference between DELETE and TRUNCATE regarding triggers and rollback?",
    ["TRUNCATE fires row-level DELETE triggers", "DELETE is DML (supports WHERE, logs each row, fires triggers); TRUNCATE is DDL (removes all rows without WHERE)", "DELETE removes the table schema", "TRUNCATE cannot remove all rows"], 1,
    "DELETE is a DML statement supporting WHERE clauses and row triggers, whereas TRUNCATE is a fast DDL operation clearing the whole table.",
    "DELETE ഒരു DML കമാൻഡാണ് (WHERE ഉപയോഗിക്കാം, triggers പ്രവർത്തിക്കും); TRUNCATE ഒരു DDL കമാൻഡാണ്."
  ],

  // ==================== COMPUTER NETWORKS NUMERICALS & PROTOCOLS ====================
  [
    "Computer Networks", "Medium",
    "How many subnets and usable hosts per subnet do you get by borrowing 2 host bits from a Class C (/24) network (making it /26)?",
    ["2 subnets, 126 hosts each", "4 subnets, 62 hosts each", "4 subnets, 64 hosts each", "8 subnets, 30 hosts each"], 1,
    "2 borrowed bits → 2^2 = 4 subnets; 6 remaining host bits → 2^6 - 2 = 62 usable hosts per subnet.",
    "2 ബിറ്റ് കടമെടുത്താൽ 2^2 = 4 സബ്‌നെറ്റുകളും, ബാക്കി 6 ബിറ്റിൽ 2^6 - 2 = 62 ഹോസ്റ്റുകളും ലഭിക്കും."
  ],
  [
    "Computer Networks", "Easy",
    "Which well-known port numbers are used by DNS and SMTP respectively?",
    ["53 and 25", "80 and 21", "22 and 443", "110 and 143"], 0,
    "DNS runs on port 53 (UDP/TCP) and SMTP runs on port 25 (or 587 for submission).",
    "DNS പോർട്ട് 53 ഉം SMTP പോർട്ട് 25 ഉം ഉപയോഗിക്കുന്നു."
  ],
  [
    "Computer Networks", "Medium",
    "Which TCP mechanism prevents a fast sender from overwhelming a slow receiver's buffer?",
    ["DNS caching", "Flow Control (Sliding Window / rwnd)", "ARP spoofing", "NAT"], 1,
    "TCP Flow Control uses the receiver's advertised window (rwnd); Congestion Control uses cwnd to protect the network.",
    "സ്ലോ റിസീവറിന്റെ ബഫർ നിറയുന്നത് തടയാൻ TCP ഉപയോഗിക്കുന്നത് Flow Control (Sliding Window) ആണ്."
  ],
  [
    "Computer Networks", "Medium",
    "What is the purpose of NAT (Network Address Translation) in home/office routers?",
    ["Encrypt web pages", "Map private local IP addresses to a public IP address for Internet access", "Resolve domain names", "Detect viruses"], 1,
    "NAT allows multiple devices using private IPv4 addresses (e.g., 192.168.x.x) to share a public IPv4 address.",
    "പ്രൈവറ്റ് IP അഡ്രസുകളെ ഇന്റർനെറ്റ് ആക്‌സസിനായി പബ്ലിക് IP അഡ്രസിലേക്ക് മാറ്റാൻ NAT ഉപയോഗിക്കുന്നു."
  ],
  [
    "Computer Networks", "Medium",
    "Which HTTP status code means 'Forbidden' (server understood the request but refuses to authorize it)?",
    ["400", "401", "403", "404"], 2,
    "403 Forbidden means the client lacks permission even if authenticated; 401 means authentication is missing/invalid.",
    "HTTP 403 എന്നത് Forbidden (അനുമതിയില്ല) എന്നതിനെ സൂചിപ്പിക്കുന്നു."
  ],
  [
    "Computer Networks", "Medium",
    "What is the maximum payload + header size of an IPv4 packet (determined by the 16-bit Total Length field)?",
    ["1,500 bytes", "65,535 bytes", "4,096 bytes", "32,768 bytes"], 1,
    "The IPv4 Total Length field is 16 bits, allowing a theoretical maximum of 2^16 - 1 = 65,535 bytes (Ethernet MTU is 1,500 bytes).",
    "IPv4 ഹെഡറിലെ 16-ബിറ്റ് Total Length ഫീൽഡ് പ്രകാരം പരമാവധി പാക്കറ്റ് വലുപ്പം 65,535 ബൈറ്റാണ്."
  ],
  [
    "Computer Networks", "Easy",
    "Which protocol is used for inter-domain routing between different Autonomous Systems (ISPs) on the Internet?",
    ["RIP", "OSPF", "BGP (Border Gateway Protocol)", "ICMP"], 2,
    "BGP is the path-vector Exterior Gateway Protocol (EGP) that glues the global Internet together.",
    "വ്യത്യസ്ത Autonomous Systems (ISPs) തമ്മിലുള്ള ഇന്റർനെറ്റ് റൂട്ടിംഗിന് BGP ഉപയോഗിക്കുന്നു."
  ],
  [
    "Computer Networks", "Medium",
    "Which error-detection method used in Ethernet frames treats bit strings as polynomials over GF(2) and divides by a generator polynomial?",
    ["Single parity bit", "CRC (Cyclic Redundancy Check)", "Checksum only", "Hamming distance 1"], 1,
    "CRC detects burst errors reliably in Data Link layer frames using polynomial division.",
    "പോളിനോമിയൽ വിഭജനം വഴി ഡാറ്റാ ലിങ്ക് ലെയറിൽ എററുകൾ കണ്ടെത്തുന്ന രീതിയാണ് CRC (Cyclic Redundancy Check)."
  ],

  // ==================== AI/ML, CLOUD, WEB, SECURITY & COA ====================
  [
    "AI, ML & Cloud", "Easy",
    "Predicting house prices (a continuous numeric value) from features like area and location is an example of:",
    ["Classification", "Regression", "Clustering", "Reinforcement Learning"], 1,
    "Supervised learning with continuous numeric outputs is Regression; discrete class labels are Classification; unlabeled grouping is Clustering.",
    "വില പോലെയുള്ള continuous സംഖ്യാ മൂല്യം പ്രവചിക്കുന്നത് Regression (Supervised Learning) ആണ്."
  ],
  [
    "AI, ML & Cloud", "Easy",
    "K-Means is an example of which type of Machine Learning algorithm?",
    ["Supervised classification", "Unsupervised clustering", "Reinforcement learning", "Regression"], 1,
    "K-Means partitions unlabeled data points into K clusters based on distance to centroids.",
    "ലേബൽ ഇല്ലാത്ത ഡാറ്റയെ ഗ്രൂപ്പുകളാക്കുന്ന Unsupervised clustering അൽഗോരിതമാണ് K-Means."
  ],
  [
    "AI, ML & Cloud", "Medium",
    "In Machine Learning, 'Overfitting' occurs when a model:",
    ["Performs poorly on both training and test data", "Performs very well on training data (memorizing noise) but poorly on unseen test data", "Trains too slowly", "Has too few parameters"], 1,
    "Overfitting (high variance) fits training noise instead of general patterns; regularization, dropout, and more data reduce it.",
    "ട്രെയിനിംഗ് ഡാറ്റയിൽ ഉയർന്ന കൃത്യതയും പുതിയ ടെസ്റ്റ് ഡാറ്റയിൽ മോശം പ്രകടനവും കാണിക്കുന്ന അവസ്ഥയാണ് Overfitting."
  ],
  [
    "AI, ML & Cloud", "Easy",
    "In Cloud Computing, providing virtual servers, storage, and networking (e.g., AWS EC2) is known as:",
    ["SaaS", "PaaS", "IaaS (Infrastructure as a Service)", "FaaS"], 2,
    "IaaS provides virtualized compute/storage/network infrastructure; PaaS provides managed app runtime; SaaS delivers complete end-user software.",
    "വെർച്വൽ സെർവറുകളും സ്റ്റോറേജും നൽകുന്ന ക്ലൗഡ് മോഡൽ IaaS (Infrastructure as a Service) ആണ്."
  ],
  [
    "Cyber Security", "Medium",
    "What is the key property of a cryptographic hash function like SHA-256?",
    ["It can be easily reversed to recover the original message", "It is one-way (pre-image resistant) and produces a fixed 256-bit digest", "It requires a secret key to hash", "It compresses files losslessly"], 1,
    "SHA-256 maps arbitrary input to a fixed 256-bit digest, is one-way, and is collision-resistant.",
    "SHA-256 ഒരു one-way ഹാഷ് ഫംഗ്ഷനാണ്; ഇത് ഏത് ഇൻപുട്ടിനെയും 256-ബിറ്റ് ഫിക്സഡ് ഡൈജസ്റ്റ് ആക്കി മാറ്റുന്നു (തിരിച്ചാക്കാൻ കഴിയില്ല)."
  ],
  [
    "Cyber Security", "Medium",
    "Which attack tricks a user's authenticated browser into sending an unwanted state-changing request to a trusted website?",
    ["SQL Injection", "CSRF (Cross-Site Request Forgery)", "SYN Flood", "DNS Poisoning"], 1,
    "CSRF exploits the browser automatically attaching session cookies to cross-site requests; CSRF tokens and SameSite cookies mitigate it.",
    "ലോഗിൻ ചെയ്ത യൂസറുടെ ബ്രൗസറിലൂടെ അറിയാതെ അനധികൃത റിക്വസ്റ്റുകൾ അയപ്പിക്കുന്ന ആക്രമണമാണ് CSRF."
  ],
  [
    "Web & Python", "Easy",
    "Which JavaScript method parses a JSON string into a JavaScript object?",
    ["JSON.stringify()", "JSON.parse()", "JSON.toObject()", "JSON.decode()"], 1,
    "JSON.parse() converts a JSON string into an object; JSON.stringify() converts an object into a JSON string.",
    "JSON സ്ട്രിംഗിനെ JavaScript ഒബ്ജക്റ്റ് ആക്കാൻ JSON.parse() ഉപയോഗിക്കുന്നു."
  ],
  [
    "Web & Python", "Medium",
    "In Python, what is the output of: bool([]) and bool([0])?",
    ["True and True", "False and True", "True and False", "False and False"], 1,
    "An empty list [] is falsy (False), while a non-empty list [0] (even containing 0) is truthy (True).",
    "ശൂന്യമായ ലിസ്റ്റ് [] False ഉം, ഒരു ഘടകമെങ്കിലുമുള്ള [0] True ഉം ആണ്."
  ],
  [
    "Web & Python", "Medium",
    "In HTML/CSS, which CSS layout model is specifically designed for TWO-DIMENSIONAL (rows AND columns simultaneously) page layouts?",
    ["Flexbox", "CSS Grid", "Float", "Inline-block"], 1,
    "CSS Grid handles 2D layouts (rows and columns together), while Flexbox excels at 1D (row OR column) alignment.",
    "വരികളും നിരകളും (2D) ഒരേസമയം ക്രമീകരിക്കാൻ രൂപകൽപ്പന ചെയ്ത CSS മോഡലാണ് CSS Grid."
  ],
  [
    "Computer Architecture & Digital Logic", "Medium",
    "Convert the binary number 101101 to decimal:",
    ["43", "45", "47", "53"], 1,
    "1×32 + 0×16 + 1×8 + 1×4 + 0×2 + 1×1 = 32 + 8 + 4 + 1 = 45.",
    "101101 (ബൈനറി) = 32 + 8 + 4 + 1 = 45."
  ],
  [
    "Computer Architecture & Digital Logic", "Medium",
    "Which combinational circuit selects ONE of 2^n input lines and forwards it to a single output line using n select lines?",
    ["Decoder", "Multiplexer (MUX)", "Demultiplexer", "Encoder"], 1,
    "A Multiplexer (MUX) is a data selector with 2^n inputs, n select lines, and 1 output.",
    "2^n ഇൻപുട്ടുകളിൽ നിന്ന് ഒരെണ്ണം തിരഞ്ഞെടുത്ത് ഔട്ട്പുട്ടിലേക്ക് നൽകുന്ന സർക്യൂട്ടാണ് Multiplexer (MUX)."
  ],
  [
    "Computer Architecture & Digital Logic", "Medium",
    "What is the output of an XOR gate when BOTH inputs are 1?",
    ["0", "1", "Undefined", "High impedance"], 0,
    "XOR outputs 1 only when inputs differ (0^1=1, 1^0=1) and outputs 0 when inputs are equal (0^0=0, 1^1=0).",
    "രണ്ട് ഇൻപുട്ടുകളും തുല്യമാണെങ്കിൽ (1, 1) XOR ഗേറ്റിന്റെ ഔട്ട്പുട്ട് 0 ആയിരിക്കും."
  ],
  [
    "Software Engineering", "Medium",
    "Which SDLC model explicitly incorporates Risk Analysis in every iterative loop?",
    ["Waterfall Model", "Spiral Model", "Big Bang Model", "Code-and-Fix"], 1,
    "Barry Boehm's Spiral Model combines iterative prototyping with systematic risk assessment in each phase.",
    "ഓരോ ഘട്ടത്തിലും Risk Analysis ഉൾപ്പെടുത്തിയിട്ടുള്ള SDLC മോഡലാണ് Spiral Model."
  ],
  [
    "Theory of Computation & Compilers", "Medium",
    "Which phase of a compiler checks whether variables are declared before use and whether operand types match?",
    ["Lexical Analysis", "Syntax Analysis", "Semantic Analysis", "Code Optimization"], 2,
    "Semantic Analysis performs type checking and scope/declaration verification using the symbol table.",
    "ടൈപ്പ് ചെക്കിംഗും വേരിയബിൾ ഡിക്ലറേഷൻ പരിശോധനയും നടത്തുന്ന കമ്പൈലർ ഘട്ടമാണ് Semantic Analysis."
  ],
  [
    "Theory of Computation & Compilers", "Medium",
    "In Chomsky's hierarchy, which grammar type generates Context-Free Languages (Type 2)?",
    ["Regular Grammar (Type 3)", "Context-Free Grammar (Type 2)", "Context-Sensitive Grammar (Type 1)", "Unrestricted Grammar (Type 0)"], 1,
    "Type 3 = Regular, Type 2 = Context-Free, Type 1 = Context-Sensitive, Type 0 = Recursively Enumerable.",
    "Chomsky hierarchy-യിൽ Type 2 ഗ്രാമറാണ് Context-Free Languages സൃഷ്ടിക്കുന്നത്."
  ]
];

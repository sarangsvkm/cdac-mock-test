// Enriches every question with beginner-friendly, fast-to-understand tips & memory tricks (English + Malayalam)
// Matched first by high-specificity concept rules, then by topic-level study guides so 100% of 954 questions get helpful tips.

const KEYWORD_TIPS = [
  // C & C++
  {
    re: /\bcalloc\b|\bmalloc\b|\brealloc\b|\bfree\b/i,
    en: "Quick Memory: malloc = raw garbage memory (1 arg: bytes); calloc = 'C' for Clear/Zero (2 args: count, size); realloc = resize; free(NULL) is always safe. All live in <stdlib.h> and allocate on the HEAP.",
    ml: "എളുപ്പത്തിൽ ഓർക്കാൻ: malloc = മെമ്മറി നൽകും പക്ഷേ 0 ആക്കില്ല; calloc ('C' = Clear) = എല്ലാം 0 ആക്കി തരും; realloc = വലുപ്പം മാറ്റാൻ; free() = മെമ്മറി തിരിച്ചുനൽകാൻ. ഇവയെല്ലാം Heap-ലാണ് മെമ്മറി എടുക്കുന്നത് (<stdlib.h>)."
  },
  {
    re: /dangling|wild pointer|void pointer|const int \*p|function.*pointer|\*\(p \+ 2\)|\+\+\(\*p\)/i,
    en: "Pointer Cheat-Sheet: Wild = uninitialized (garbage address); Dangling = points to already freed memory; void* = generic pointer (must typecast before *p); Pointer arithmetic (p + k) jumps by k × sizeof(type).",
    ml: "പോയിന്റർ എളുപ്പവഴി: Wild = വില കൊടുക്കാത്ത പോയിന്റർ; Dangling = free() ചെയ്ത മെമ്മറിയെ നോക്കി നിൽക്കുന്നത്; void* = ഏത് അഡ്രസും വെക്കാം പക്ഷേ typecast ചെയ്യാതെ * ഉപയോഗിക്കരുത്; p+2 എന്നാൽ 2 എലമെന്റ് മുന്നോട്ട്."
  },
  {
    re: /\bvolatile\b|\bstatic\b|\bextern\b|\bstorage class\b/i,
    en: "Storage Class Trick: static local = keeps value across calls & defaults to 0; static global = visible only inside the same .c file; volatile = don't cache in CPU register (hardware/ISR can change it anytime).",
    ml: "ഓർക്കാൻ: static (ലോക്കൽ) = ഫംഗ്ഷൻ കഴിഞ്ഞാലും വില മായാതെ നിൽക്കും (തുടക്കത്തിൽ 0); static (ഗ്ലോബൽ) = ആ ഫയലിൽ മാത്രം; volatile = ഹാർഡ്‌വെയർ വില മാറ്റാൻ സാധ്യതയുള്ളതിനാൽ കാഷ് ചെയ്യരുത്."
  },
  {
    re: /\bstruct\b.*\bunion\b|\bunion\b.*\bstruct\b/i,
    en: "Simple Analogy: struct = separate rooms for every member (total size ≈ sum of all); union = ONE shared room used by one member at a time (size = largest member).",
    ml: "ലളിതമായ ഉദാഹരണം: struct എന്നാൽ ഓരോ അംഗത്തിനും വെവ്വേറെ മുറി (ആകെ വലുപ്പം = എല്ലാം കൂട്ടിയത്); union എന്നാൽ എല്ലാവരും ഒരേ മുറി പങ്കിടുന്നു (വലുപ്പം = ഏറ്റവും വലിയ അംഗത്തിന്റേത്)."
  },
  {
    re: /\bvirtual\b|pure virtual|abstract class|polymorphism|overload|diamond problem|copy constructor|friend/i,
    en: "C++ OOP Key: Compile-time polymorphism = Overloading; Runtime polymorphism = Virtual functions (vtable). Pure virtual (= 0) makes a class Abstract. Always make Base destructor virtual when deleting via base pointer!",
    ml: "C++ OOP ചുരുക്കത്തിൽ: Overloading = Compile-time; Virtual function = Runtime polymorphism. '= 0' ഉള്ളത് Abstract class. Base pointer വഴി delete ചെയ്യുമ്പോൾ memory leak ഒഴിവാക്കാൻ virtual destructor വേണം."
  },
  {
    re: /#define|macro|sizeof|strlen|switch|<<|&|\^|x = 0|ternary|a \/ b|a % b/i,
    en: "C Output Tip: Trace carefully! Macros paste raw text without brackets; sizeof(\"ABC\") counts '\\0' (+1) while strlen stops at '\\0'; int/int drops decimals; '=' assigns while '==' compares; x << k multiplies by 2^k.",
    ml: "C ഔട്ട്പുട്ട് ട്രിക്ക്: മാക്രോ ബ്രാക്കറ്റില്ലാതെ ടെക്സ്റ്റ് പേസ്റ്റ് ചെയ്യും; sizeof അവസാന '\\0' കൂടി എണ്ണും, strlen എണ്ണില്ല; int/int ചെയ്താൽ ദശാംശം പോകും; '=' വില നൽകാനും '==' താരതമ്യം ചെയ്യാനുമാണ്; << k എന്നാൽ 2^k കൊണ്ട് ഗുണിക്കുക."
  },

  // Java & OOP
  {
    re: /\bJVM\b|\bJDK\b|\bJRE\b|bytecode|java\.lang|Object|Garbage Collection/i,
    en: "Java Basics: javac compiles .java → .class bytecode, JVM runs bytecode. JDK = JRE + compiler/tools. java.lang is auto-imported, and java.lang.Object is the parent of every class.",
    ml: "Java അടിസ്ഥാനം: javac കോഡിനെ bytecode ആക്കുന്നു, JVM അത് റൺ ചെയ്യുന്നു. java.lang സ്വയം ഇംപോർട്ട് ആകും; എല്ലാ ക്ലാസുകളുടെയും അച്ഛൻ (superclass) java.lang.Object ആണ്."
  },
  {
    re: /String|StringBuilder|StringBuffer|\.equals\(\)|==/i,
    en: "Java String Rule: '==' checks memory address (same object?); '.equals()' checks actual text. String = immutable; StringBuilder = mutable & fast (not synchronized); StringBuffer = mutable & thread-safe (synchronized).",
    ml: "Java String നിയമം: '==' മെമ്മറി അഡ്രസ് നോക്കും, '.equals()' അക്ഷരങ്ങൾ നോക്കും. String മാറ്റാൻ കഴിയില്ല; StringBuilder വേഗതയേറിയത്; StringBuffer thread-safe ആണ്."
  },
  {
    re: /Exception|finally|HashSet|HashMap|TreeSet|synchronized|start\(\)|final|transient|Comparable|Lambda|Encapsulation|multiple inheritance/i,
    en: "Java Exam Gems: final class = no inheritance; checked exceptions (IOException) must be handled; finally always runs; HashSet = unique only; TreeSet = sorted; HashMap = 1 null key; start() spawns a new thread (not run()).",
    ml: "Java പരീക്ഷാ പോയിന്റുകൾ: final = മാറ്റാനോ inherit ചെയ്യാനോ കഴിയില്ല; finally എപ്പോഴും പ്രവർത്തിക്കും; HashSet-ൽ ഡ്യൂപ്ലിക്കേറ്റ് ഇല്ല; പുതിയ ത്രെഡ് തുടങ്ങാൻ start() വിളിക്കണം (run() അല്ല)."
  },

  // Data Structures
  {
    re: /\bLIFO\b|\bFIFO\b|Stack|Queue|Deque|parentheses|Undo|postfix/i,
    en: "Stack vs Queue: Stack = stack of plates (LIFO — Last In First Out → Undo, recursion, brackets, DFS). Queue = ticket line (FIFO — First In First Out → CPU/print queues, BFS). Deque = insert/delete at both ends.",
    ml: "എളുപ്പത്തിൽ ഓർക്കാൻ: Stack = പ്ലേറ്റുകൾ അടുക്കിവെച്ചതുപോലെ (അവസാനം വെച്ചത് ആദ്യം എടുക്കും - LIFO: Undo, ബ്രാക്കറ്റ് ചെക്കിംഗ്). Queue = ടിക്കറ്റ് വരി പോലെ (ആദ്യം വന്നയാൾ ആദ്യം പോകും - FIFO: BFS)."
  },
  {
    re: /BST|Inorder|Preorder|Postorder|Level-order|AVL|Red-Black|Heap|Priority Queue|Trie|null pointers|leaf nodes|V - 1/i,
    en: "Tree & Heap Cheat-Sheet: BST Inorder = ALWAYS Sorted! Tree with V nodes has V-1 edges and n+1 NULL pointers. AVL balance factor ∈ {-1,0,+1}. Binary Heap = best for Priority Queue (min/max at root, O(log n) insert/delete).",
    ml: "Tree & Heap ചുരുക്കത്തിൽ: BST-യിൽ Inorder traversal എപ്പോഴും sorted ആയിരിക്കും! V നോഡുള്ള ട്രീയിൽ V-1 എഡ്ജുകളും n+1 NULL പോയിന്ററുകളും. Priority Queue-ന് ഏറ്റവും നല്ലത് Binary Heap ആണ്."
  },
  {
    re: /BFS|DFS|Adjacency|Hash|Clustering|Linked List|array/i,
    en: "Graph & Lookup Tip: BFS uses Queue (shortest path in unweighted graph, O(V+E)); DFS uses Stack/Recursion (O(V+E)). Adjacency Matrix = O(V²) space; Adjacency List = O(V+E). Array index access = O(1).",
    ml: "Graph & Lookup ടിപ്പ്: BFS = Queue ഉപയോഗിക്കും (O(V+E)); DFS = Stack ഉപയോഗിക്കും. Adjacency Matrix-ന് O(V²) ഉം List-ന് O(V+E) ഉം സ്പേസ്. Array ഇൻഡക്സ് ആക്‌സസ് O(1) ആണ്."
  },

  // Algorithms
  {
    re: /QuickSort|Merge Sort|Insertion Sort|Heap Sort|Selection Sort|Counting Sort|STABLE|lower bound/i,
    en: "Sorting Complexities to Memorize: Merge Sort = O(n log n) always & STABLE (O(n) space); QuickSort = O(n log n) avg, O(n²) worst; Heap Sort = O(n log n) & O(1) space; Insertion Sort = O(n) best case; Comparison lower bound = Ω(n log n).",
    ml: "സോർട്ടിംഗ് കോംപ്ലക്സിറ്റി: Merge Sort എപ്പോഴും O(n log n) & Stable; QuickSort worst-case O(n²); Heap Sort O(n log n) & O(1) സ്പേസ്; Insertion Sort best-case O(n). എല്ലാം ഓർക്കാൻ വളരെ എളുപ്പമാണ്!"
  },
  {
    re: /Dijkstra|Bellman-Ford|Prim|Kruskal|Floyd-Warshall|Greedy|Dynamic Programming|Knapsack|Topological|Binary Search|Master Theorem|KMP|NP-Complete|Big-Theta|Backtracking/i,
    en: "Algo Cheat-Sheet: Shortest path (non-negative) = Dijkstra; negative weights = Bellman-Ford; all-pairs = Floyd-Warshall O(V³); MST = Prim & Kruskal (Greedy); DAG only = Topological Sort; DP = Optimal Substructure + Overlapping Subproblems.",
    ml: "അൽഗോരിതം ചുരുക്കത്തിൽ: പോസിറ്റീവ് Shortest path = Dijkstra; നെഗറ്റീവ് വെയിറ്റ് = Bellman-Ford; All-pairs = Floyd-Warshall O(V³); MST = Prim & Kruskal; 0/1 Knapsack = DP, Fractional = Greedy."
  },

  // Operating Systems
  {
    re: /FCFS|SJF|Round Robin|Convoy|Aging|Priority|scheduler|waiting time/i,
    en: "CPU Scheduling Cheat-Sheet: FCFS → Convoy effect; SJF/SRTF → minimum average waiting time; Round Robin → best for interactive time-sharing (fixed time quantum); Aging → stops starvation in Priority Scheduling.",
    ml: "CPU ഷെഡ്യൂളിംഗ്: FCFS-ൽ Convoy effect; കുറഞ്ഞ waiting time ലഭിക്കാൻ SJF; Time-sharing സിസ്റ്റത്തിന് Round Robin; Starvation മാറ്റാൻ Aging (പഴകുംതോറും മുൻഗണന കൂട്ടുക)."
  },
  {
    re: /Deadlock|Banker|Coffman|Starvation|Mutex|Semaphore|Synchronization/i,
    en: "Deadlock & Sync: 4 Coffman conditions = Mutual Exclusion, Hold & Wait, NO Preemption, Circular Wait. Banker's Algorithm = Deadlock AVOIDANCE (safe state). Mutex has thread ownership; Semaphore is a signal.",
    ml: "Deadlock 4 നിബന്ധനകൾ: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait. Deadlock ഒഴിവാക്കാൻ (Avoidance) Banker's Algorithm. Mutex ലോക്ക് ചെയ്ത ത്രെഡിനേ അൺലോക്ക് ചെയ്യാനാകൂ."
  },
  {
    re: /Belady|Thrashing|TLB|Paging|Fragmentation|page fault|page offset|Optimal|FIFO/i,
    en: "Memory & Paging: Paging eliminates external fragmentation (only internal in last page). TLB caches page-table lookups. FIFO suffers Belady's Anomaly; LRU & Optimal don't. Thrashing = continuous swapping with near-zero useful CPU work.",
    ml: "മെമ്മറി & പേജിംഗ്: Paging external fragmentation മാറ്റും. TLB അഡ്രസ് മാറ്റം വേഗത്തിലാക്കും. FIFO-ൽ Belady's Anomaly വരാം. Thrashing = CPU പണിയെടുക്കാതെ മുഴുവൻ സമയവും page swapping മാത്രം ചെയ്യുന്നത്."
  },
  {
    re: /fork\(\)|Zombie|Orphan|thread|chmod|grep|top|pwd|Pipe|PCB|Context Switch|Blocked|SCAN/i,
    en: "Unix/Linux & Processes: fork() returns 0 to child, child-PID to parent; n fork() calls create 2^n total processes. Threads share Heap/Code/Data but have their own Stack/Registers. chmod = permissions (7=rwx, 5=r-x); grep = search text inside files.",
    ml: "Linux & പ്രോസസുകൾ: fork() ചൈൽഡിന് 0 നൽകും (n fork = 2^n പ്രോസസുകൾ). ത്രെഡുകൾ Heap/Code പങ്കിടും, Stack സ്വന്തം. chmod 755 = owner rwx, മറ്റുള്ളവർക്ക് r-x. grep = ഫയലിനുള്ളിൽ ടെക്സ്റ്റ് തിരയാൻ."
  },

  // DBMS & SQL
  {
    re: /1NF|2NF|3NF|BCNF|4NF|normal form|partial dependency|transitive/i,
    en: "Normalization Ladder (Easy Memory): 1NF = atomic values; 2NF = no PARTIAL dependency; 3NF = no TRANSITIVE dependency; BCNF = every determinant X is a superkey; 4NF = no multi-valued dependency.",
    ml: "Normalization എളുപ്പത്തിൽ ഓർക്കാൻ: 1NF = ഒറ്റ മൂല്യം; 2NF = Partial dependency ഇല്ല; 3NF = Transitive dependency ഇല്ല; BCNF = ഇടതുവശം (X) superkey; 4NF = Multi-valued dependency ഇല്ല."
  },
  {
    re: /ACID|Dirty Read|2PL|serializ|isolation|COMMIT|ROLLBACK/i,
    en: "Transactions Key: ACID = Atomicity, Consistency, Isolation, Durability. Dirty Read = reading uncommitted data. 2PL (grow then shrink locks) ensures conflict serializability. SERIALIZABLE is the strictest isolation level.",
    ml: "Transactions: ACID = Atomicity, Consistency, Isolation, Durability. Commit ചെയ്യാത്ത ഡാറ്റ വായിച്ചാൽ Dirty Read. 2PL ലോക്കുകൾ വഴി serializability ഉറപ്പാക്കുന്നു. ഏറ്റവും കർശനമായത് SERIALIZABLE."
  },
  {
    re: /HAVING|WHERE|TRUNCATE|DELETE|DROP|GRANT|UNION|JOIN|COUNT|LIKE|DISTINCT|VIEW|B\+ Tree|Primary Key|Candidate Key|Foreign Key|Referential|SELECT|Trigger|Projection|MongoDB|ER diagram/i,
    en: "SQL Exam Must-Knows: WHERE filters rows BEFORE grouping, HAVING filters groups AFTER GROUP BY. TRUNCATE (DDL) wipes all rows fast; DELETE (DML) supports WHERE; DROP deletes table itself. Order: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY.",
    ml: "SQL പ്രധാന നിയമങ്ങൾ: വരികൾ ഫിൽട്ടർ ചെയ്യാൻ WHERE, GROUP BY ചെയ്ത ഗ്രൂപ്പുകൾക്ക് HAVING. TRUNCATE (DDL) എല്ലാ വരികളും കളയും, DROP ടേബിൾ തന്നെ കളയും. B+ Tree ആണ് ഡാറ്റാബേസ് ഇൻഡക്സിംഗിന് പ്രധാനം."
  },

  // Computer Networks
  {
    re: /OSI|Router|Switch|Hub|Presentation Layer|Transport Layer|Network Layer/i,
    en: "OSI 7 Layers (Bottom→Top: Please Do Not Throw Sausage Pizza Away): 1-Physical (Hub), 2-Data Link (Switch, MAC), 3-Network (Router, IP), 4-Transport (TCP/UDP, Ports), 5-Session, 6-Presentation (Encrypt/Compress), 7-Application (HTTP/DNS).",
    ml: "OSI 7 ലെയറുകൾ ഓർക്കാൻ (താഴെ നിന്ന് മുകളിലേക്ക്): Physical (Hub) → Data Link (Switch/MAC) → Network (Router/IP) → Transport (TCP/UDP/Ports) → Session → Presentation (Encryption) → Application (HTTP/DNS)."
  },
  {
    re: /port|HTTP|HTTPS|SSH|DNS|SMTP|DHCP|ARP|ICMP|ping|BGP|OSPF|RIP/i,
    en: "Key Protocols & Ports: FTP=21, SSH=22, Telnet=23, SMTP=25, DNS=53, HTTP=80, HTTPS=443. ARP = IP→MAC; DNS = Name→IP; DHCP = auto IP; ICMP = ping; OSPF = Link-State (Dijkstra); BGP = Internet ISP routing.",
    ml: "പ്രധാന പോർട്ടുകൾ & പ്രോട്ടോക്കോളുകൾ: SSH=22, SMTP=25, DNS=53, HTTP=80, HTTPS=443. ARP (IP→MAC), DNS (പേര്→IP), DHCP (ഓട്ടോ IP), ICMP (ping)."
  },
  {
    re: /TCP|UDP|handshake|Flow Control|Slow Start|subnet|CIDR|\/26|\/24|IPv4|IPv6|loopback|Class B|NAT|401|403|PUT|CSMA|CRC|MAC address|RFC 1918/i,
    en: "Networking Formulas: Usable hosts = 2^(32 - prefix) - 2 (so /26 → 2^6 - 2 = 62). IPv4 = 32-bit, MAC = 48-bit, IPv6 = 128-bit. TCP = reliable (SYN → SYN-ACK → ACK); UDP = fast & connectionless. 401 = Unauthorized, 403 = Forbidden.",
    ml: "നെറ്റ്‌വർക്കിംഗ് എളുപ്പവഴി: സബ്‌നെറ്റ് ഹോസ്റ്റുകൾ = 2^(32 - CIDR) - 2. IPv4=32 bit, MAC=48 bit, IPv6=128 bit. TCP വിശ്വസനീയവും (SYN→SYN-ACK→ACK), UDP വേഗതയേറിയതുമാണ്."
  },

  // COA, Digital Logic, Security, SE, Web, AI/ML, TOC
  {
    re: /Universal Gates|NAND|NOR|XOR|De Morgan|2's complement|hexadecimal|binary|flip-flop|Multiplexer|Nibble|Little-Endian/i,
    en: "Digital Logic Quick Key: NAND & NOR = Universal gates. 2's complement of -n = flip bits of +n then add 1. Mod-N counter needs log2(N) flip-flops. 1 Nibble = 4 bits, 1 Byte = 8 bits, 1 KiB = 1024 bytes.",
    ml: "ഡിജിറ്റൽ ലോജിക്: NAND, NOR = Universal gates. 2's complement കിട്ടാൻ ബിറ്റുകൾ തിരിച്ചിട്ട് +1 കൂട്ടുക. Mod-16 കൗണ്ടറിന് 4 flip-flop (2^4=16). 1 Byte = 8 ബിറ്റ്."
  },
  {
    re: /Cache|DMA|Program Counter|RISC|pipeline|SRAM|DRAM|volatile/i,
    en: "COA Memory & CPU: RAM is volatile (SRAM = fast latches for cache, DRAM = capacitors needing refresh). PC holds NEXT instruction address. DMA bypasses CPU for bulk transfers. Cache works due to Temporal & Spatial Locality.",
    ml: "COA ചുരുക്കത്തിൽ: RAM (SRAM/DRAM) വൈദ്യുതി പോയാൽ മായും. അടുത്ത ഇൻസ്ട്രക്ഷൻ അഡ്രസ് സൂക്ഷിക്കുന്നത് Program Counter (PC). CPU ഇല്ലാതെ ഡാറ്റ മാറ്റാൻ DMA."
  },
  {
    re: /CIA|RSA|AES|SQL Injection|XSS|CSRF|Digital Signature|SHA-256|Firewall|Phishing|Ransomware/i,
    en: "Cyber Security Essentials: CIA = Confidentiality, Integrity, Availability. Symmetric (1 key) = AES/DES; Asymmetric (public/private pair) = RSA. Digital Signature signs hash with SENDER'S private key. SQLi = DB attack, XSS = malicious JS in browser.",
    ml: "സൈബർ സുരക്ഷ: CIA = Confidentiality, Integrity, Availability. AES symmetric (ഒറ്റ കീ); RSA asymmetric (പബ്ലിക്/പ്രൈവറ്റ് കീ). സ്വന്തം പ്രൈവറ്റ് കീ വെച്ചാണ് Digital Signature ഇടുന്നത്."
  },
  {
    re: /Black-box|coupling|cohesion|Cyclomatic|Scrum|Git|Regression|Spiral|UML|Continuous Integration/i,
    en: "Software Engineering Tips: Always want LOW Coupling + HIGH Cohesion! Black-box = no code inspection; White-box = inspects code. V(G) = E - N + 2. git pull = fetch + merge. Regression testing checks old features still work.",
    ml: "സോഫ്റ്റ്‌വെയർ എഞ്ചിനീയറിംഗ്: എപ്പോഴും Low Coupling + High Cohesion ആണ് നല്ലത്! Black-box കോഡ് നോക്കില്ല; git pull = download + merge; പഴയ ഫീച്ചറുകൾ തകരാറിലായിട്ടില്ലെന്ന് നോക്കാൻ Regression testing."
  },
  {
    re: /Python|tuple|slicing|JSON|REST|stateless|Container|Docker|CSS Grid|localStorage|Regression|K-Means|Overfitting|IaaS|Precision/i,
    en: "Modern Tech Quick Recap: Python immutable = tuple/str/int; mutable = list/dict/set. JSON.parse() = string→object. REST is stateless. Containers share host OS kernel. Regression = numbers, Classification = labels, K-Means = unsupervised clustering.",
    ml: "ആധുനിക ടെക് പോയിന്റുകൾ: Python-ൽ tuple മാറ്റാൻ കഴിയില്ല (immutable), list മാറ്റാം. REST stateless ആണ്. Docker കണ്ടെയ്നർ ഹോസ്റ്റ് OS കേർണൽ പങ്കിടും. K-Means unsupervised clustering ആണ്."
  },
  {
    re: /DFA|Pushdown|PDA|Lexical|Semantic|Halting|Chomsky|Symbol Table/i,
    en: "TOC & Compiler Ladder: Type-3 Regular (DFA/NFA) → Type-2 Context-Free (PDA + Stack) → Type-0 Recursively Enumerable (Turing Machine; Halting Problem is undecidable). Compiler Phase 1 = Lexical Analysis (tokens); Symbol Table stores all declarations.",
    ml: "TOC & കമ്പൈലർ: Regular = DFA; Context-Free = PDA (സ്റ്റാക്ക് ഉണ്ട്). കമ്പൈലറിന്റെ ആദ്യ ഘട്ടം Lexical Analysis (ടോക്കണുകൾ ആക്കൽ); ടൈപ്പ് ചെക്ക് ചെയ്യുന്നത് Semantic Analysis."
  }
];

const TOPIC_TIPS = {
  // General Knowledge
  "C-DAC & Indian IT": {
    en: "C-DAC Exam Alert: Expect 1–2 direct questions on C-DAC (HQ Pune, 1988, MeitY, PARAM 8000, Dr. Vijay Bhatkar, BOSS Linux, GIST, AIRAWAT, C-DAC TVM) and Indian DPI (UPI/NPCI, Aadhaar/UIDAI, CERT-In, DigiLocker).",
    ml: "C-DAC പരീക്ഷാ ടിപ്പ്: C-DAC-നെക്കുറിച്ച് (ആസ്ഥാനം പൂനെ, MeitY, PARAM 8000, ഡോ. വിജയ് ഭട്കർ, BOSS Linux, GIST, AIRAWAT) കൂടാതെ UPI (NPCI), CERT-In എന്നിവയിൽ നിന്ന് ചോദ്യങ്ങൾ വരാൻ സാധ്യത വളരെ കൂടുതലാണ്!"
  },
  "Science & Space": {
    en: "Science & ISRO Quick Tip: Remember key ISRO milestones (Chandrayaan-3 = Shiv Shakti Point / Aug 23 National Space Day; Aditya-L1 = Sun; Gaganyaan = Human flight; ISRO HQ Bengaluru, VSSC TVM) and basic SI units/formulas.",
    ml: "സയൻസ് & ISRO ടിപ്പ്: ചന്ദ്രയാൻ-3 (ശിവശക്തി പോയിന്റ്, ഓഗസ്റ്റ് 23 ദേശീയ ബഹിരാകാശ ദിനം), ആദിത്യ-L1 (സൂര്യൻ), VSSC തിരുവനന്തപുരം, ISRO ആസ്ഥാനം ബെംഗളൂരു എന്നിവ ഉറപ്പായും ഓർത്തുവെക്കുക."
  },
  "Indian Polity": {
    en: "Polity Cheat-Sheet: Art 14 (Equality), Art 17 (Untouchability), Art 21 (Life & Liberty), Art 32 (Heart & Soul - Writs), Art 352/356/360 (Emergencies), Art 368 (Amendments). 42nd Amendment (1976) = Mini-Constitution.",
    ml: "ഭരണഘടന എളുപ്പത്തിൽ ഓർക്കാൻ: Art 14 സമത്വം, Art 17 അയിത്ത നിരോധനം, Art 21 ജീവിക്കാനുള്ള അവകാശം, Art 32 ഭരണഘടനയുടെ ഹൃദയം, Art 368 ഭേദഗതി."
  },
  "Geography & Kerala GK": {
    en: "Kerala & India Geography Key: Kerala formed Nov 1, 1956 (14 districts, longest river Periyar, highest peak Anamudi, largest freshwater lake Sasthamkotta, Silent Valley in Palakkad, largest district Palakkad).",
    ml: "കേരള GK പ്രധാന പോയിന്റുകൾ: രൂപീകരണം 1956 നവം 1, 14 ജില്ലകൾ, നീളം കൂടിയ നദി പെരിയാർ, ഉയരം കൂടിയ കൊടുമുടി ആനമുടി, വലിയ ജില്ല പാലക്കാട്."
  },
  "History & Economy": {
    en: "Economy & History Key: RBI = Central Bank (Repo rate = RBI lends to banks); NITI Aayog replaced Planning Commission (Jan 1, 2015); GST started July 1, 2017; Tagore = first Indian Nobel Laureate (1913).",
    ml: "ചരിത്രവും സാമ്പത്തിക ശാസ്ത്രവും: RBI കേന്ദ്ര ബാങ്ക്, നീതി ആയോഗ് (2015 ജനു 1), GST (2017 ജൂലൈ 1), ആദ്യ ഇന്ത്യൻ നോബൽ ടാഗോർ (1913)."
  },
  "Static & International GK": {
    en: "HQ Memory Trick: Most 'W' health/trade/labor orgs (WHO, WTO, ILO, WIPO) are in Geneva; UNESCO is in Paris; UN HQ is in New York; ICJ is in The Hague.",
    ml: "ആസ്ഥാനങ്ങൾ ഓർക്കാൻ എളുപ്പവഴി: WHO, WTO, ILO ജനീവയിലും, UNESCO പാരീസിലും, UN ന്യൂയോർക്കിലും, ICJ ദി ഹേഗിലുമാണ്."
  },

  // English
  "Synonyms": {
    en: "Vocab Tip: Break unfamiliar words into roots/prefixes (e.g., 'bene-' = good, 'mal-' = bad, 'omni/ubiq' = everywhere) and eliminate options with the opposite tone.",
    ml: "വോക്കാബുലറി ടിപ്പ്: വാക്കിന്റെ അർത്ഥം അറിയില്ലെങ്കിൽ അത് പോസിറ്റീവ് ആണോ നെഗറ്റീവ് ആണോ എന്ന് നോക്കി വിപരീത അർത്ഥമുള്ള ഓപ്ഷനുകൾ ആദ്യം ഒഴിവാക്കുക."
  },
  "Antonyms": {
    en: "Antonym Tip: Double-check the question asks for OPPOSITE (antonym), not similar! Often 2 options are synonyms of the word, leaving the contrasting word as the answer.",
    ml: "ശ്രദ്ധിക്കുക: ചോദ്യം വിപരീതപദം (Antonym) ആണോ എന്ന് ഉറപ്പാക്കുക! ഒരേ അർത്ഥമുള്ള ഓപ്ഷനുകൾ ഒഴിവാക്കിയാൽ ശരിയായ വിപരീതപദം എളുപ്പം കണ്ടെത്താം."
  },
  "Grammar & Error Spotting": {
    en: "Top Grammar Rules: 'Each/One of/News/Mathematics' → SINGULAR verb; 'Neither..nor / Either..or' → verb matches NEARER subject; 'No sooner..than' & 'Hardly/Scarcely..when'; 'senior/junior/prefer' take 'to'.",
    ml: "പ്രധാന ഗ്രാമർ നിയമങ്ങൾ: Each / One of / News / Mathematics എന്നിവയ്ക്ക് ഏകവചന ക്രിയ (is/has); No sooner...than, Hardly...when; senior/junior/prefer എന്നിവയ്ക്ക് ശേഷം 'to' മാത്രം!"
  },
  "Prepositions & Vocabulary": {
    en: "Preposition Quick Guide: 'at' = exact time/midnight; 'on' = days/dates; 'since' = start point, 'for' = duration; 'between' = 2, 'among' = 3+; 'proficient in', 'abide by', 'accused of', 'compatible with'.",
    ml: "Preposition എളുപ്പവഴി: കൃത്യസമയത്തിന് 'at', ദിവസത്തിന് 'on', തുടക്കത്തിന് 'since', കാലയളവിന് 'for', 2 പേർക്ക് 'between', അതിൽ കൂടുതൽ പേർക്ക് 'among'."
  },
  "Idioms & Phrases": {
    en: "Idiom Tip: Idioms NEVER mean their literal words — imagine the vivid picture behind the phrase to deduce the figurative meaning.",
    ml: "ശൈലികൾ (Idioms) ഒരിക്കലും നേർഅർത്ഥമല്ല നൽകുക — ആ പ്രയോഗം സൂചിപ്പിക്കുന്ന ഭാവനാത്മക അർത്ഥം ചിന്തിച്ചാൽ ഉത്തരം എളുപ്പം കിട്ടും."
  },
  "One-Word Substitution": {
    en: "Root Word Tip: 'auto' = self, 'bio' = life, 'poly' = many, 'phil' = love, 'mis' = hate, 'phobia' = fear, 'in-/il-' = not.",
    ml: "മൂലപദങ്ങൾ ഓർത്താൽ എളുപ്പം: auto = സ്വയം, poly = പലത്, phil = സ്നേഹം, phobia = ഭയം, a-/in-/il- = ഇല്ലാത്തത്."
  },
  "Active & Passive Voice": {
    en: "Voice Formula: Simple Past (V2) → was/were + V3; Present Continuous (is V-ing) → is being + V3; Present Perfect (has V3) → has been + V3. Tense NEVER shifts in Voice!",
    ml: "Voice മാറ്റാൻ: V2 → was/were + V3; is V-ing → is being + V3; has V3 → has been + V3. Voice-ൽ Tense ഒരിക്കലും മാറില്ല!"
  },
  "Direct & Indirect Speech": {
    en: "Speech Rule: Past reporting verb ('said') shifts present → past, EXCEPT for universal truths (which stay present). Reported questions use normal statement order ('where I lived', NOT 'where did I live').",
    ml: "Speech നിയമം: 'said' വന്നാൽ Present → Past ആകും; പക്ഷേ സാർവത്രിക സത്യങ്ങളുടെ tense മാറില്ല. ചോദ്യങ്ങൾ മാറ്റുമ്പോൾ സാധാരണ വാക്യക്രമം വരും."
  },
  "Spelling": {
    en: "Spelling Trick: Watch double letters! Ac-com-mo-date (2 c, 2 m), Oc-cur-rence (2 c, 2 r), Em-bar-rass (2 r, 2 s), Sep-a-rate ('a rat' inside), De-finite-ly ('finite' inside), Re-c-ei-ve ('ei' after c).",
    ml: "സ്പെല്ലിംഗ് ട്രിക്ക്: ഇരട്ട അക്ഷരങ്ങൾ ശ്രദ്ധിക്കുക — Accommodate (cc, mm), Occurrence (cc, rr), Embarrass (rr, ss), Separate (a-r-a-t), Definitely (finite)."
  },

  // Logical Reasoning
  "Number Series": {
    en: "Fast Series Method: Step 1 — Write the differences between consecutive numbers. If differences grow steadily (+2,+4,+6...), it's a difference series! If numbers jump fast, check ×2 ± k or n² / n³.",
    ml: "സീരീസ് എളുപ്പവഴി: ആദ്യം അടുത്തടുത്ത സംഖ്യകൾ തമ്മിലുള്ള വ്യത്യാസം എഴുതി നോക്കുക. സംഖ്യകൾ പെട്ടെന്ന് വളരുന്നുണ്ടെങ്കിൽ ×2 അല്ലെങ്കിൽ വർഗ്ഗം (n²)/ഘനം (n³) ആണോ എന്ന് പരിശോധിക്കുക."
  },
  "Letter Series": {
    en: "Alphabet Shortcut (EJOTY): E=5, J=10, O=15, T=20, Y=25! Convert letters to numbers and look for the constant step gap.",
    ml: "അക്ഷരശ്രേണി എളുപ്പവഴി (EJOTY): E=5, J=10, O=15, T=20, Y=25 എന്ന് ഓർത്താൽ ഏത് അക്ഷരത്തിന്റെയും നമ്പർ 1 സെക്കൻഡിൽ കിട്ടും!"
  },
  "Coding-Decoding": {
    en: "Coding Shortcut: Compare the first 2 letters of the word and code. Check: (1) Fixed shift +k, (2) Reverse pair (A↔Z sum = 27), or (3) Alphabet position sum (EJOTY: 5,10,15,20,25).",
    ml: "കോഡിംഗ് ട്രിക്ക്: ആദ്യ രണ്ട് അക്ഷരങ്ങൾ മാത്രം നോക്കിയാൽ പാറ്റേൺ മനസ്സിലാകും — മുന്നോട്ട് നീക്കൽ (+k), വിപരീത ജോഡി (A↔Z തുക 27), അല്ലെങ്കിൽ അക്ഷര നമ്പറുകളുടെ തുക."
  },
  "Blood Relations": {
    en: "Blood Relation Trick: Always solve 'my...' statements BACKWARDS starting from the speaker ('my grandfather's only son' = my father → 'his only son' = myself).",
    ml: "രക്തബന്ധം എളുപ്പവഴി: 'എന്റെ...' എന്ന് തുടങ്ങുന്ന ഭാഗം അവസാനത്തിൽ നിന്ന് പുറകിലേക്ക് വായിച്ച് സ്വന്തം കുടുംബവുമായി ബന്ധപ്പെടുത്തി നോക്കിയാൽ തെറ്റില്ല!"
  },
  "Direction Sense": {
    en: "Direction Tip: Draw a tiny N-E-S-W cross. Walking perpendicular legs a and b always gives shortest distance √(a² + b²). Memorize triples: (3,4,5), (5,12,13), (8,15,17), (7,24,25).",
    ml: "ദിശാ ചോദ്യം എളുപ്പവഴി: ലംബമായി a, b ദൂരം നടന്നാൽ കുറഞ്ഞ ദൂരം = √(a² + b²). പ്രധാന ജോഡികൾ: (3,4→5), (5,12→13), (6,8→10), (8,15→17)."
  },
  "Syllogisms": {
    en: "Syllogism Tip: Draw quick Venn circles! 'All A are B' = circle A inside B; 'No A is B' = separate circles. A conclusion follows ONLY if it is true in EVERY possible diagram.",
    ml: "Venn ഡയഗ്രം (വട്ടങ്ങൾ) മനസ്സിൽ വരച്ചു നോക്കുക. എല്ലാ സാധ്യതകളിലും ശരിയാകുന്ന നിഗമനം മാത്രമേ ഉറപ്പിച്ചു പറയാനാകൂ."
  },
  "Seating Arrangement": {
    en: "Seating Tip: Fix the definite anchor position first (e.g., middle or extreme end), then place neighbors around it. Facing North: Left is ←, Right is →.",
    ml: "സീറ്റിംഗ് ടിപ്പ്: ഉറപ്പായ സ്ഥാനം (നടുവിൽ അല്ലെങ്കിൽ അറ്റത്ത്) ആദ്യം വെച്ച ശേഷം ബാക്കിയുള്ളവരെ അടുത്തടുത്ത് ക്രമീകരിക്കുക."
  },
  "Order & Ranking": {
    en: "Ranking Formula: Total = Left + Right - 1. To find rank from the other end: Other Rank = Total - Given Rank + 1.",
    ml: "റാങ്കിംഗ് സൂത്രവാക്യം: ആകെ എണ്ണം = (ഇടത്തുനിന്ന് + വലത്തുനിന്ന്) - 1. മറുഭാഗത്തുനിന്നുള്ള റാങ്ക് = ആകെ - നൽകിയ റാങ്ക് + 1."
  },
  "Calendar & Clocks": {
    en: "Clock Formula: Angle = |30H - 5.5M| (if > 180°, subtract from 360°). Calendar: Normal year = +1 odd day, Leap year = +2 odd days.",
    ml: "ക്ലോക്ക് സൂത്രവാക്യം: കോൺ = |30H - 5.5M| (180°-ൽ കൂടുതലെങ്കിൽ 360-ൽ നിന്ന് കുറയ്ക്കുക). സാധാരണ വർഷത്തിൽ 1 അധിക ദിവസം, അധിവർഷത്തിൽ 2."
  },
  "Mathematical Operations": {
    en: "BODMAS Rule: Always substitute symbols first, then calculate strictly in order: Brackets → Orders → Division/Multiplication → Addition/Subtraction.",
    ml: "BODMAS നിയമം മറക്കരുത്: ആദ്യം ചിഹ്നങ്ങൾ മാറ്റി എഴുതുക, എന്നിട്ട് ഹരണം/ഗുണനം ആദ്യം ചെയ്ത ശേഷം മാത്രം കൂട്ടലും കുറയ്ക്കലും ചെയ്യുക."
  },
  "Analogy": {
    en: "Analogy Tip: State the exact relationship of the first pair in a short sentence, then apply the exact same relationship to the second pair.",
    ml: "ആദ്യ ജോഡി തമ്മിലുള്ള ബന്ധം ഒരു ചെറിയ വാക്യത്തിൽ കണ്ടെത്തി അതേ ബന്ധം രണ്ടാമത്തെ ജോഡിയിൽ പ്രയോഗിക്കുക."
  },
  "Odd One Out": {
    en: "Odd One Out Tip: Look for the common category shared by 3 items (e.g., all squares, all primes, all languages) — the 1 item breaking that rule is the answer.",
    ml: "നാല് ഓപ്ഷനുകളിൽ മൂന്നെണ്ണത്തിനുള്ള പൊതുവായ ഗുണം കണ്ടെത്തിയാൽ വ്യത്യസ്തമായ ഒരെണ്ണം ഉടൻ തിരിച്ചറിയാം."
  },

  // Numerical Ability
  "Percentages": {
    en: "Percentage Shortcuts: p% of n = (p × n)/100. For successive +x% then -y%, use net change = x - y - (x×y)/100 (works in 5 seconds!).",
    ml: "ശതമാനം എളുപ്പവഴി: x% കൂട്ടി y% കുറച്ചാൽ ആകെ മാറ്റം = x - y - (x×y)/100 എന്ന സൂത്രവാക്യം ഉപയോഗിച്ചാൽ 5 സെക്കൻഡിൽ ഉത്തരം കിട്ടും!"
  },
  "Profit & Loss": {
    en: "Profit & Discount Formula: Profit SP = CP × (1 + P/100); Discount SP = MP × (1 - D/100). Profit/Loss % is ALWAYS on CP; Discount % is ALWAYS on Marked Price.",
    ml: "ലാഭം എപ്പോഴും വാങ്ങിയ വിലയിലും (CP), ഡിസ്കൗണ്ട് എപ്പോഴും പരസ്യവിലയിലും (MP) ആണ് കണക്കാക്കുന്നത്."
  },
  "Simple & Compound Interest": {
    en: "Interest Formulas: SI = (P × R × T)/100. For 2-year CI, apply +R% twice: Amount = P × (1 + R/100)^T, then CI = Amount - P.",
    ml: "പലിശ സൂത്രവാക്യങ്ങൾ: സാധാരണ പലിശ SI = (P×R×T)/100. കൂട്ടുപലിശയിൽ ഓരോ വർഷവും പലിശയ്ക്കും പലിശ വരും: ആകെ തുക = P(1 + R/100)^T."
  },
  "Time & Work": {
    en: "Time & Work Shortcut: If A takes 'a' days and B takes 'b' days, working together they take (a × b) / (a + b) days!",
    ml: "സമയവും ജോലിയും എളുപ്പവഴി: A-യ്ക്ക് 'a' ദിവസവും B-യ്ക്ക് 'b' ദിവസവും ആയാൽ ഒരുമിച്ച് എടുക്കുന്ന സമയം = (a × b) / (a + b)!"
  },
  "Pipes & Cisterns": {
    en: "Pipes Shortcut: If inlet fills in 'a' hrs and outlet empties in 'b' hrs (b > a), net time to fill = (a × b) / (b - a) hours!",
    ml: "പൈപ്പ് എളുപ്പവഴി: 'a' മണിക്കൂറിൽ നിറയുകയും 'b' മണിക്കൂറിൽ ഒഴിയുകയും ചെയ്താൽ ടാങ്ക് നിറയാൻ = (a × b) / (b - a) മണിക്കൂർ!"
  },
  "Time, Speed & Distance": {
    en: "Speed Shortcuts: km/h → m/s multiply by 5/18 (e.g., 36→10, 54→15, 72→20). Round-trip equal-distance average speed = 2uv / (u + v) (NOT (u+v)/2!).",
    ml: "വേഗത എളുപ്പവഴി: km/h-നെ m/s ആക്കാൻ 5/18 കൊണ്ട് ഗുണിക്കുക (72 km/h = 20 m/s). പോയി തിരിച്ചുവരുന്നതിന്റെ ശരാശരി വേഗത = 2uv/(u+v)."
  },
  "Boats & Streams": {
    en: "Boat Formula: Downstream (with current) = Boat + Stream; Upstream (against current) = Boat - Stream; Distance = Speed × Time.",
    ml: "ബോട്ട് സൂത്രവാക്യം: ഒഴുക്കിനനുസരിച്ച് വേഗത = ബോട്ട് + ഒഴുക്ക്; ഒഴുക്കിനെതിരെ = ബോട്ട് - ഒഴുക്ക്. ദൂരം = വേഗത × സമയം."
  },
  "Ratio & Proportion": {
    en: "Ratio Shortcut: For ratio a : b of Total, first find 1 part = Total / (a + b), then multiply by the larger ratio number.",
    ml: "അംശബന്ധം എളുപ്പവഴി: ആദ്യം 1 ഭാഗം കണ്ടെത്തുക = ആകെ തുക / (a + b). പിന്നെ ആവശ്യമുള്ള ഭാഗം കൊണ്ട് ഗുണിക്കുക."
  },
  "Averages": {
    en: "Average Formula: Sum = Average × Count. When adding a new number, New Average = (Old Sum + New Number) / (Count + 1).",
    ml: "ശരാശരി സൂത്രവാക്യം: ആകെ തുക = ശരാശരി × എണ്ണം. പുതിയ സംഖ്യ കൂട്ടിച്ചേർത്ത് പുതിയ എണ്ണം കൊണ്ട് ഹരിച്ചാൽ പുതിയ ശരാശരി കിട്ടും."
  },
  "Problems on Ages": {
    en: "Age Tip: Set the younger person's present age = x, write the future equation after 't' years by adding +t to BOTH ages, and solve for x.",
    ml: "വയസ്സ് കണക്ക്: ചെറിയ ആളുടെ ഇപ്പോഴത്തെ വയസ്സ് x ആക്കുക. t വർഷം കഴിയുമ്പോൾ രണ്ടുപേരുടെയും വയസ്സിനോട് +t കൂട്ടാൻ മറക്കരുത്!"
  },
  "Number System (HCF & LCM)": {
    en: "Number Shortcuts: HCF × LCM = a × b. For Unit Digit of a^n, divide exponent n by 4 and use the remainder (if remainder 0, use 4).",
    ml: "സംഖ്യാ എളുപ്പവഴി: HCF × LCM = a × b. അവസാന അക്കം (unit digit) കാണാൻ ഘാതത്തെ 4 കൊണ്ട് ഹരിച്ച് ശിഷ്ടം നോക്കിയാൽ മതി (ശിഷ്ടം 0 ആയാൽ 4 എടുക്കുക)."
  },
  "Permutations & Combinations": {
    en: "P&C Shortcut: Selection (order doesn't matter) → C(n,r) = n! / (r!(n-r)!). Arrangement (order matters) → P(n,r) = n! / (n-r)!.",
    ml: "തിരഞ്ഞെടുക്കൽ (ക്രമം വേണ്ട) = Combination C(n,r); ക്രമീകരിക്കൽ (ക്രമം വേണം) = Permutation P(n,r)."
  },
  "Probability & Combinatorics": {
    en: "Probability Formula: P(Event) = Favorable outcomes / Total possible outcomes (always between 0 and 1). Repeated letters in word permutations: divide n! by factorial of repeats.",
    ml: "സാധ്യത (Probability) = അനുകൂല ഫലങ്ങൾ / ആകെ ഫലങ്ങൾ. ആവർത്തിക്കുന്ന അക്ഷരങ്ങൾ ഉണ്ടെങ്കിൽ അവയുടെ factorial കൊണ്ട് ഹരിക്കുക."
  },
  "Mensuration": {
    en: "Quick Formulas: Rectangle Area = l×w, Perimeter = 2(l+w); Circle Area = πr²; Cube Volume = a³, Total Surface Area = 6a².",
    ml: "പ്രധാന സൂത്രവാക്യങ്ങൾ: ചതുരം വിസ്തീർണ്ണം = l×w, ചുറ്റളവ് = 2(l+w); വൃത്തം = πr²; ക്യൂബ് വ്യാപ്തം = a³, ഉപരിതല വിസ്തീർണ്ണം = 6a²."
  }
};

function enrichQuestion(q) {
  const haystack = `${q.topic} ${q.question} ${q.explanation}`;
  let tipEn = '';
  let tipMl = '';

  // For Domain Knowledge, match specific technical concept first
  if (q.section === 'Domain Knowledge') {
    for (const rule of KEYWORD_TIPS) {
      if (rule.re.test(haystack)) {
        tipEn = rule.en;
        tipMl = rule.ml;
        break;
      }
    }
  }

  // Fallback or primary match by topic for GK, English, Reasoning, Quant, or unmatched CS
  if (!tipEn && TOPIC_TIPS[q.topic]) {
    tipEn = TOPIC_TIPS[q.topic].en;
    tipMl = TOPIC_TIPS[q.topic].ml;
  }

  // Final safety fallback
  if (!tipEn) {
    tipEn = "Read the core keyword in the question carefully, eliminate obviously wrong choices, and verify with the concept above.";
    tipMl = "ചോദ്യത്തിലെ പ്രധാന പദം ശ്രദ്ധിച്ച് വായിക്കുക; തെറ്റായ ഓപ്ഷനുകൾ ആദ്യം ഒഴിവാക്കി ശരിയുത്തരം ഉറപ്പാക്കുക.";
  }

  return {
    ...q,
    tip: tipEn,
    tip_ml: tipMl,
  };
}

module.exports = { enrichQuestion };

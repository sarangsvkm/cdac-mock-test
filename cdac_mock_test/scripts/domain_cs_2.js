// Domain Knowledge Part 2: OS, DBMS & SQL, Computer Networks, COA & Digital Logic, Security/SE/Web/Python/TOC
// Format: [topic, difficulty, question, options[4], answerIndex, explanation, explanation_ml]

module.exports = [
  // ==================== OPERATING SYSTEMS ====================
  [
    "Operating Systems", "Easy",
    "Which OS component selects the next ready process from memory and allocates the CPU to it?",
    ["Long-term scheduler", "Short-term scheduler (CPU scheduler)", "Linker", "Assembler"], 1,
    "The short-term scheduler picks a process from the ready queue to execute on the CPU next.",
    "Ready queue-ൽ നിന്ന് അടുത്ത പ്രോസസ് തിരഞ്ഞെടുത്ത് CPU നൽകുന്നത് Short-term scheduler ആണ്."
  ],
  [
    "Operating Systems", "Easy",
    "Which CPU scheduling algorithm suffers from the 'Convoy Effect', where short processes wait behind one long CPU-bound process?",
    ["Round Robin", "FCFS (First-Come, First-Served)", "SRTF", "Multilevel Feedback Queue"], 1,
    "In non-preemptive FCFS, a single long CPU-bound job blocks all shorter jobs arriving after it, causing the convoy effect.",
    "FCFS ഷെഡ്യൂളിംഗിൽ വലിയൊരു പ്രോസസിന് പിന്നിൽ ചെറിയ പ്രോസസുകൾ കാത്തിരിക്കേണ്ടി വരുന്നതിനെയാണ് Convoy Effect എന്ന് പറയുന്നത്."
  ],
  [
    "Operating Systems", "Medium",
    "Which scheduling algorithm gives the minimum possible average waiting time for a given set of processes?",
    ["FCFS", "SJF (Shortest Job First)", "Round Robin", "Priority Scheduling"], 1,
    "SJF (and its preemptive version SRTF) is provably optimal for minimizing average waiting time.",
    "ശരാശരി കാത്തിരിപ്പ് സമയം (average waiting time) ഏറ്റവും കുറയ്ക്കുന്ന അൽഗോരിതം SJF (Shortest Job First) ആണ്."
  ],
  [
    "Operating Systems", "Easy",
    "Which technique is used in Priority Scheduling to prevent indefinite starvation of low-priority processes?",
    ["Paging", "Aging", "Swapping", "Thrashing"], 1,
    "Aging gradually increases the priority of processes that wait in the system for a long time, preventing starvation.",
    "കുറഞ്ഞ മുൻഗണനയുള്ള പ്രോസസുകളുടെ starvation ഒഴിവാക്കാൻ കാലക്രമേണ അവയുടെ മുൻഗണന കൂട്ടുന്ന രീതിയാണ് Aging."
  ],
  [
    "Operating Systems", "Easy",
    "Banker's Algorithm in Operating Systems is used for:",
    ["Deadlock detection", "Deadlock avoidance", "CPU scheduling", "Page replacement"], 1,
    "Banker's algorithm checks whether granting a resource request leaves the system in a 'safe state' to avoid deadlocks.",
    "സിസ്റ്റം safe state-ൽ ആണോ എന്ന് പരിശോധിച്ച് Deadlock ഒഴിവാക്കാൻ (Deadlock avoidance) Banker's Algorithm ഉപയോഗിക്കുന്നു."
  ],
  [
    "Operating Systems", "Medium",
    "Which of the following is NOT one of the four Coffman necessary conditions for a Deadlock?",
    ["Mutual Exclusion", "Hold and Wait", "Preemption", "Circular Wait"], 2,
    "The four necessary conditions for deadlock are Mutual Exclusion, Hold and Wait, NO Preemption, and Circular Wait.",
    "Deadlock ഉണ്ടാകാനുള്ള നാല് നിബന്ധനകൾ: Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait (Preemption അല്ല)."
  ],
  [
    "Operating Systems", "Medium",
    "Belady's Anomaly (more page frames leading to MORE page faults) can occur in which page replacement algorithm?",
    ["LRU", "Optimal", "FIFO", "LFU"], 2,
    "FIFO is not a stack algorithm and can exhibit Belady's Anomaly; LRU and Optimal are stack algorithms and never suffer from it.",
    "കൂടുതൽ ഫ്രെയിമുകൾ നൽകുമ്പോൾ page fault കൂടുന്ന Belady's Anomaly കാണപ്പെടുന്നത് FIFO അൽഗോരിതത്തിലാണ്."
  ],
  [
    "Operating Systems", "Medium",
    "What is 'Thrashing' in Virtual Memory systems?",
    ["CPU overheating due to high clock speed", "Excessive paging activity where the system spends more time swapping pages than executing", "Disk sector corruption", "A deadlock between two threads"], 1,
    "When the working sets of active processes exceed available RAM frames, continuous page faults collapse CPU utilization (thrashing).",
    "പ്രോസസുകൾക്ക് ആവശ്യമായ മെമ്മറി ഇല്ലാത്തതിനാൽ സിസ്റ്റം മുഴുവൻ സമയവും page swapping-ൽ ചെലവഴിക്കുന്ന അവസ്ഥയാണ് Thrashing."
  ],
  [
    "Operating Systems", "Easy",
    "What is the primary purpose of a TLB (Translation Lookaside Buffer)?",
    ["Store user files", "Cache recent virtual-to-physical page translations to speed up address translation", "Schedule disk I/O", "Handle network interrupts"], 1,
    "The TLB is a fast associative hardware cache inside the MMU that caches page table entries.",
    "Virtual address-നെ physical address ആക്കി മാറ്റുന്നത് വേഗത്തിലാക്കാൻ ഉപയോഗിക്കുന്ന കാഷ് ആണ് TLB."
  ],
  [
    "Operating Systems", "Medium",
    "Which of the following is SHARED among threads belonging to the same process?",
    ["CPU Registers", "Thread Stack", "Heap and Code/Data sections", "Program Counter"], 2,
    "Threads in the same process share code, global data, heap, and open files, but each thread has its own stack, registers, and PC.",
    "ഒരേ പ്രോസസിലെ ത്രെഡുകൾ Heap, Code, Data എന്നിവ പങ്കിടുന്നു; എന്നാൽ Stack, Registers, PC എന്നിവ ഓരോ ത്രെഡിനും സ്വന്തമാണ്."
  ],
  [
    "Operating Systems", "Medium",
    "Which memory management scheme eliminates external fragmentation but may still have internal fragmentation?",
    ["Variable partitioning", "Paging", "Segmentation", "Contiguous allocation"], 1,
    "Paging divides memory into fixed-size frames, eliminating external fragmentation; the last page of a process may have internal fragmentation.",
    "Paging external fragmentation ഒഴിവാക്കുന്നു, എന്നാൽ അവസാന പേജിൽ internal fragmentation ഉണ്ടാകാം."
  ],
  [
    "Operating Systems", "Medium",
    "What is a critical difference between a Mutex and a Binary Semaphore?",
    ["Mutex has ownership (only the locking thread can unlock it); a semaphore can be signaled by any thread", "Semaphore is faster than registers", "Mutex allows multiple threads inside simultaneously", "They are completely identical"], 0,
    "A mutex is a locking mechanism with strict thread ownership, whereas a semaphore is a signaling mechanism any thread can signal (V/post).",
    "Mutex-ന് ഉടമസ്ഥാവകാശം ഉണ്ട് (ലോക്ക് ചെയ്ത ത്രെഡിന് മാത്രമേ അൺലോക്ക് ചെയ്യാനാകൂ); Semaphore ഏത് ത്രെഡിനും സിഗ്നൽ ചെയ്യാം."
  ],
  [
    "Operating Systems", "Easy",
    "What does the fork() system call return to the CHILD process in Unix/Linux?",
    ["-1", "0", "Child's PID", "Parent's PID"], 1,
    "fork() returns 0 to the newly created child process, the child's positive PID to the parent process, and -1 on error.",
    "Unix/Linux-ൽ fork() സിസ്റ്റം കോൾ child പ്രോസസിന് 0 ഉം parent പ്രോസസിന് child-ന്റെ PID ഉം റിട്ടേൺ ചെയ്യുന്നു."
  ],
  [
    "Operating Systems", "Medium",
    "A process that has completed execution but still has an entry in the process table because its parent hasn't read its exit status is called:",
    ["Orphan process", "Zombie process", "Daemon process", "Idle process"], 1,
    "A terminated process awaiting wait() from its parent is a Zombie process; a running child whose parent died is an Orphan process.",
    "പ്രവർത്തനം പൂർത്തിയായെങ്കിലും parent പ്രോസസ് exit status വായിക്കാത്തതിനാൽ process table-ൽ തുടരുന്ന പ്രോസസാണ് Zombie process."
  ],
  [
    "Operating Systems", "Easy",
    "Which Linux command changes file permissions (read, write, execute)?",
    ["chown", "chmod", "chgrp", "lsmod"], 1,
    "chmod (change mode) modifies file permissions (e.g., chmod 755 script.sh); chown changes ownership.",
    "Linux-ൽ ഫയൽ പെർമിഷനുകൾ മാറ്റാൻ chmod കമാൻഡ് ഉപയോഗിക്കുന്നു."
  ],
  [
    "Operating Systems", "Medium",
    "Which CPU scheduling algorithm is best suited for interactive time-sharing operating systems?",
    ["FCFS", "Non-preemptive SJF", "Round Robin", "Batch FIFO"], 2,
    "Round Robin gives each process a small fixed time quantum, ensuring fast response times for interactive users.",
    "Time-sharing സിസ്റ്റങ്ങൾക്ക് ഏറ്റവും അനുയോജ്യം നിശ്ചിത time quantum നൽകുന്ന Round Robin ഷെഡ്യൂളിംഗ് ആണ്."
  ],
  [
    "Operating Systems", "Medium",
    "Which disk scheduling algorithm moves the disk arm in one direction servicing requests until the end, then reverses direction?",
    ["FCFS", "SSTF", "SCAN (Elevator algorithm)", "Random"], 2,
    "SCAN sweeps back and forth across the disk like an elevator, avoiding starvation of outer tracks.",
    "ലിഫ്റ്റ് പോലെ ഒരു ദിശയിൽ അറ്റം വരെ പോയി തിരികെ വന്ന് റിക്വസ്റ്റുകൾ ചെയ്യുന്ന ഡിസ്ക് ഷെഡ്യൂളിംഗ് ആണ് SCAN."
  ],
  [
    "Operating Systems", "Medium",
    "Which OS concept ensures that when multiple processes access shared data concurrently, the final result does not depend on execution timing?",
    ["Spooling", "Process Synchronization", "Fragmentation", "Caching"], 1,
    "Process synchronization (using locks, semaphores, monitors) prevents race conditions on shared data.",
    "Race condition ഒഴിവാക്കി ഷെയർഡ് ഡാറ്റ കൃത്യമായി കൈകാര്യം ചെയ്യാൻ Process Synchronization ഉപയോഗിക്കുന്നു."
  ],

  // ==================== DBMS & SQL ====================
  [
    "DBMS & SQL", "Easy",
    "Which SQL clause is used to filter grouped rows AFTER an aggregate function (like COUNT or AVG) has been applied?",
    ["WHERE", "HAVING", "ORDER BY", "DISTINCT"], 1,
    "WHERE filters individual rows before grouping; HAVING filters groups created by GROUP BY.",
    "GROUP BY ചെയ്തതിനുശേഷം ഗ്രൂപ്പുകളെ ഫിൽട്ടർ ചെയ്യാൻ HAVING ക്ലോസ് ഉപയോഗിക്കുന്നു."
  ],
  [
    "DBMS & SQL", "Easy",
    "Which normal form eliminates partial dependency of non-prime attributes on a composite candidate key?",
    ["1NF", "2NF", "3NF", "BCNF"], 1,
    "Second Normal Form (2NF) requires the relation to be in 1NF and have no partial dependency on any proper subset of a candidate key.",
    "Composite key-യുടെ ഒരു ഭാഗത്തെ മാത്രം ആശ്രയിക്കുന്ന partial dependency ഒഴിവാക്കുന്നത് 2NF (Second Normal Form) ആണ്."
  ],
  [
    "DBMS & SQL", "Medium",
    "Which normal form eliminates transitive dependency of non-prime attributes on candidate keys?",
    ["1NF", "2NF", "3NF", "4NF"], 2,
    "Third Normal Form (3NF) removes transitive dependencies (A → B → C where B is not a superkey and C is non-prime).",
    "Transitive dependency ഒഴിവാക്കുന്നത് 3NF (Third Normal Form) ആണ്."
  ],
  [
    "DBMS & SQL", "Medium",
    "A relation is in Boyce-Codd Normal Form (BCNF) if and only if for every non-trivial functional dependency X → Y:",
    ["Y is a prime attribute", "X is a superkey", "X is a foreign key", "Y is atomic"], 1,
    "In BCNF, the determinant (left-hand side X) of every non-trivial functional dependency must be a superkey.",
    "ഓരോ non-trivial functional dependency X → Y യിലും X ഒരു superkey ആണെങ്കിൽ ആ റിലേഷൻ BCNF-ലാണ്."
  ],
  [
    "DBMS & SQL", "Medium",
    "Which normal form addresses multi-valued dependencies?",
    ["2NF", "3NF", "BCNF", "4NF"], 3,
    "Fourth Normal Form (4NF) eliminates non-trivial multi-valued dependencies.",
    "Multi-valued dependencies ഒഴിവാക്കുന്നത് 4NF (Fourth Normal Form) ആണ്."
  ],
  [
    "DBMS & SQL", "Easy",
    "In DBMS transactions, what does the 'ACID' acronym stand for?",
    ["Access, Control, Index, Data", "Atomicity, Consistency, Isolation, Durability", "Atomicity, Concurrency, Integrity, Dependency", "Allocation, Consistency, Isolation, Delivery"], 1,
    "ACID stands for Atomicity (all-or-nothing), Consistency, Isolation (concurrent independence), and Durability (persisted after commit).",
    "ACID എന്നത് Atomicity, Consistency, Isolation, Durability എന്നിവയെ സൂചിപ്പിക്കുന്നു."
  ],
  [
    "DBMS & SQL", "Easy",
    "Which SQL command removes all rows from a table quickly while keeping the table schema intact (DDL command)?",
    ["DELETE", "DROP", "TRUNCATE", "REMOVE"], 2,
    "TRUNCATE is a DDL command that deallocates all rows while keeping the table structure; DROP deletes the table itself.",
    "ടേബിൾ സ്ട്രക്ചർ നിലനിർത്തിക്കൊണ്ട് എല്ലാ വരികളും നീക്കം ചെയ്യുന്ന DDL കമാൻഡ് TRUNCATE ആണ്."
  ],
  [
    "DBMS & SQL", "Medium",
    "Which SQL command category do GRANT and REVOKE belong to?",
    ["DDL", "DML", "DCL (Data Control Language)", "TCL"], 2,
    "GRANT and REVOKE control access privileges and belong to Data Control Language (DCL). COMMIT/ROLLBACK are TCL.",
    "GRANT, REVOKE എന്നിവ DCL (Data Control Language) വിഭാഗത്തിൽ പെടുന്നു."
  ],
  [
    "DBMS & SQL", "Medium",
    "What is the difference between UNION and UNION ALL in SQL?",
    ["UNION keeps duplicates; UNION ALL removes duplicates", "UNION removes duplicate rows; UNION ALL keeps all rows including duplicates", "UNION requires JOIN", "There is no difference"], 1,
    "UNION eliminates duplicate rows (costing a sort/distinct step), while UNION ALL combines all result rows directly.",
    "UNION ഡ്യൂപ്ലിക്കേറ്റ് വരികൾ ഒഴിവാക്കുന്നു; UNION ALL ഡ്യൂപ്ലിക്കേറ്റുകൾ ഉൾപ്പെടെ എല്ലാ വരികളും നിലനിർത്തുന്നു."
  ],
  [
    "DBMS & SQL", "Medium",
    "Which SQL JOIN returns all rows from the left table and matched rows from the right table (with NULLs where unmatched)?",
    ["INNER JOIN", "LEFT OUTER JOIN", "RIGHT OUTER JOIN", "CROSS JOIN"], 1,
    "LEFT OUTER JOIN preserves every row from the left table and fills unmatched right-table columns with NULL.",
    "ഇടതുവശത്തെ ടേബിളിലെ എല്ലാ വരികളും വലതുവശത്തെ പൊരുത്തപ്പെടുന്ന വരികളും (ഇല്ലെങ്കിൽ NULL) നൽകുന്നത് LEFT OUTER JOIN ആണ്."
  ],
  [
    "DBMS & SQL", "Medium",
    "Which indexing data structure is most widely used by relational databases (MySQL InnoDB, PostgreSQL) for range queries?",
    ["AVL Tree", "B+ Tree", "Binary Heap", "Stack"], 1,
    "B+ Trees store all data pointers in linked leaf nodes, making both point lookups and sequential range scans extremely fast on disk.",
    "ഇല നോഡുകൾ തമ്മിൽ ലിങ്ക് ചെയ്തിരിക്കുന്നതിനാൽ range queries വേഗത്തിലാക്കാൻ ഡാറ്റാബേസുകൾ B+ Tree ഇൻഡക്സിംഗ് ഉപയോഗിക്കുന്നു."
  ],
  [
    "DBMS & SQL", "Medium",
    "Which integrity constraint ensures that a Foreign Key value either matches an existing Primary Key in the referenced table or is NULL?",
    ["Entity integrity", "Domain integrity", "Referential integrity", "Check integrity"], 2,
    "Referential integrity keeps relationships between tables consistent so foreign keys never point to non-existent rows.",
    "Foreign key വില മറ്റേ ടേബിളിലെ Primary key-യുമായി പൊരുത്തപ്പെടണം അല്ലെങ്കിൽ NULL ആയിരിക്കണം എന്ന് ഉറപ്പാക്കുന്നത് Referential integrity ആണ്."
  ],
  [
    "DBMS & SQL", "Medium",
    "In SQL, what does COUNT(*) return compared to COUNT(column_name)?",
    ["Both ignore NULLs", "COUNT(*) counts all rows including NULLs; COUNT(column_name) ignores NULL values in that column", "COUNT(*) excludes duplicate rows", "COUNT(column_name) counts columns"], 1,
    "COUNT(*) tallies every row in the result set, whereas COUNT(col) only counts rows where col IS NOT NULL.",
    "COUNT(*) NULL ഉള്ളവ ഉൾപ്പെടെ എല്ലാ വരികളും എണ്ണുന്നു; COUNT(column) NULL അല്ലാത്ത വിലകൾ മാത്രമേ എണ്ണൂ."
  ],
  [
    "DBMS & SQL", "Medium",
    "Which concurrency control protocol guarantees conflict serializability by acquiring all locks before releasing any lock?",
    ["Wait-Die", "Two-Phase Locking (2PL)", "Shadow Paging", "Checkpointing"], 1,
    "2PL has a growing phase (acquiring locks) and a shrinking phase (releasing locks), guaranteeing conflict serializability.",
    "ലോക്കുകൾ നേടുന്ന growing phase-ഉം വിട്ടുകൊടുക്കുന്ന shrinking phase-ഉം ഉള്ള 2PL (Two-Phase Locking) conflict serializability ഉറപ്പാക്കുന്നു."
  ],
  [
    "DBMS & SQL", "Easy",
    "A minimal superkey (no proper subset of it is a superkey) is called a:",
    ["Foreign Key", "Candidate Key", "Alternate Key", "Composite Key"], 1,
    "A Candidate Key is a minimal superkey; one candidate key is chosen as the Primary Key.",
    "ഏറ്റവും ചെറിയ (minimal) superkey യെ Candidate Key എന്ന് പറയുന്നു."
  ],
  [
    "DBMS & SQL", "Medium",
    "In DBMS, a 'Dirty Read' occurs when a transaction reads:",
    ["Corrupted disk blocks", "Data modified by another uncommitted transaction that may later roll back", "An empty table", "Outdated index statistics"], 1,
    "Reading uncommitted changes from another transaction is a dirty read; the READ COMMITTED isolation level prevents it.",
    "ഇതുവരെ commit ചെയ്യാത്ത മറ്റൊരു transaction മാറ്റിയ ഡാറ്റ വായിക്കുന്നതിനെ Dirty Read എന്ന് പറയുന്നു."
  ],
  [
    "DBMS & SQL", "Easy",
    "Which SQL keyword creates a virtual table based on the result-set of a SELECT query?",
    ["INDEX", "VIEW", "TRIGGER", "SCHEMA"], 1,
    "A VIEW is a saved virtual table whose rows are dynamically computed from its underlying SELECT query.",
    "ഒരു SELECT ക്വറിയുടെ ഫലത്തെ അടിസ്ഥാനമാക്കി സൃഷ്ടിക്കുന്ന virtual table ആണ് VIEW."
  ],
  [
    "DBMS & SQL", "Medium",
    "Which SQL operator is used for pattern matching with wildcards '%' (zero or more chars) and '_' (single char)?",
    ["IN", "BETWEEN", "LIKE", "MATCH"], 2,
    "LIKE performs pattern matching where '%' matches any sequence of characters and '_' matches exactly one character.",
    "'%', '_' എന്നീ വൈൽഡ്കാർഡുകൾ ഉപയോഗിച്ച് പാറ്റേൺ തിരയാൻ SQL-ൽ LIKE ഓപ്പറേറ്റർ ഉപയോഗിക്കുന്നു."
  ],

  // ==================== COMPUTER NETWORKS ====================
  [
    "Computer Networks", "Easy",
    "Which protocol maps an IPv4 address to a physical MAC address on a local Ethernet network?",
    ["DNS", "ARP", "ICMP", "DHCP"], 1,
    "ARP (Address Resolution Protocol) broadcasts an IPv4 address on the LAN to discover its corresponding 48-bit MAC address.",
    "ലോക്കൽ നെറ്റ്‌വർക്കിൽ IPv4 അഡ്രസിനെ MAC അഡ്രസിലേക്ക് മാറ്റുന്ന പ്രോട്ടോക്കോൾ ARP ആണ്."
  ],
  [
    "Computer Networks", "Easy",
    "How many layers are in the ISO-OSI reference model?",
    ["4", "5", "7", "8"], 2,
    "The OSI model has 7 layers: Physical, Data Link, Network, Transport, Session, Presentation, and Application.",
    "OSI മോഡലിൽ 7 ലെയറുകൾ ഉണ്ട് (Physical മുതൽ Application വരെ)."
  ],
  [
    "Computer Networks", "Easy",
    "At which OSI layer does a Router primarily operate?",
    ["Physical Layer (Layer 1)", "Data Link Layer (Layer 2)", "Network Layer (Layer 3)", "Transport Layer (Layer 4)"], 2,
    "Routers forward packets across networks using logical IP addresses at Layer 3 (Network Layer). Switches operate at Layer 2.",
    "IP അഡ്രസ് ഉപയോഗിച്ച് പാക്കറ്റുകൾ റൂട്ട് ചെയ്യുന്ന Router പ്രവർത്തിക്കുന്നത് OSI ലെയർ 3 (Network Layer) ലാണ്."
  ],
  [
    "Computer Networks", "Easy",
    "Which pair of well-known TCP port numbers corresponds to HTTP and HTTPS respectively?",
    ["21 and 22", "25 and 110", "80 and 443", "53 and 8080"], 2,
    "HTTP uses TCP port 80 and HTTPS (HTTP over TLS) uses TCP port 443.",
    "HTTP-യുടെ പോർട്ട് 80 ഉം HTTPS-ന്റെ പോർട്ട് 443 ഉം ആണ്."
  ],
  [
    "Computer Networks", "Easy",
    "Which port number is used by default for SSH (Secure Shell)?",
    ["21", "22", "23", "25"], 1,
    "SSH uses TCP port 22 (FTP=21, Telnet=23, SMTP=25, DNS=53).",
    "SSH (Secure Shell) ഉപയോഗിക്കുന്ന ഡിഫോൾട്ട് പോർട്ട് 22 ആണ്."
  ],
  [
    "Computer Networks", "Easy",
    "What is the primary difference between TCP and UDP?",
    ["UDP is reliable; TCP is unreliable", "TCP is connection-oriented and reliable; UDP is connectionless and faster with no delivery guarantee", "TCP works at Layer 3; UDP at Layer 4", "UDP uses a 3-way handshake"], 1,
    "TCP provides connection setup (3-way handshake), ordering, acknowledgments, and flow/congestion control; UDP sends lightweight datagrams without guarantees.",
    "TCP connection-oriented ഉം വിശ്വസനീയവുമാണ്; UDP connectionless ഉം വേഗതയേറിയതുമാണ്."
  ],
  [
    "Computer Networks", "Medium",
    "What is the sequence of flags exchanged during a TCP three-way handshake?",
    ["SYN → ACK → FIN", "SYN → SYN-ACK → ACK", "ACK → SYN → SYN-ACK", "FIN → ACK → RST"], 1,
    "Client sends SYN, server replies SYN-ACK, and client completes the connection with ACK.",
    "TCP three-way handshake-ന്റെ ക്രമം: SYN → SYN-ACK → ACK."
  ],
  [
    "Computer Networks", "Medium",
    "How many usable host IP addresses are available in a /26 IPv4 subnet?",
    ["64", "62", "30", "126"], 1,
    "A /26 subnet leaves 32 - 26 = 6 host bits → 2^6 = 64 addresses minus 2 (network and broadcast) = 62 usable hosts.",
    "/26 സബ്‌നെറ്റിൽ 6 ഹോസ്റ്റ് ബിറ്റുകൾ ഉണ്ട്: 2^6 - 2 = 62 ഉപയോഗിക്കാവുന്ന ഹോസ്റ്റ് അഡ്രസുകൾ."
  ],
  [
    "Computer Networks", "Medium",
    "What is the subnet mask for CIDR notation /24?",
    ["255.255.0.0", "255.255.255.0", "255.255.255.128", "255.255.255.192"], 1,
    "/24 means 24 leading 1-bits followed by 8 zero-bits: 255.255.255.0.",
    "/24 CIDR-ന്റെ സബ്‌നെറ്റ് മാസ്ക് 255.255.255.0 ആണ്."
  ],
  [
    "Computer Networks", "Easy",
    "What is the bit length of an IPv4 address and an IPv6 address respectively?",
    ["16 bits and 64 bits", "32 bits and 128 bits", "32 bits and 64 bits", "48 bits and 128 bits"], 1,
    "IPv4 uses 32-bit addresses, IPv6 uses 128-bit addresses, and Ethernet MAC addresses are 48 bits.",
    "IPv4-ന് 32 ബിറ്റും IPv6-ന് 128 ബിറ്റുമാണ് നീളം."
  ],
  [
    "Computer Networks", "Easy",
    "Which protocol is used by the 'ping' command to test host reachability?",
    ["ARP", "ICMP", "DHCP", "SNMP"], 1,
    "ping sends ICMP Echo Request messages and listens for ICMP Echo Reply messages.",
    "ping കമാൻഡ് ഹോസ്റ്റ് കണക്റ്റിവിറ്റി പരിശോധിക്കാൻ ICMP പ്രോട്ടോക്കോൾ ഉപയോഗിക്കുന്നു."
  ],
  [
    "Computer Networks", "Easy",
    "Which protocol translates human-readable domain names (like cdac.in) into IP addresses?",
    ["DHCP", "DNS", "FTP", "SMTP"], 1,
    "DNS (Domain Name System, port 53) resolves domain names to IP addresses.",
    "ഡൊമെയ്ൻ നാമങ്ങളെ IP അഡ്രസുകളാക്കി മാറ്റുന്നത് DNS (Domain Name System) ആണ്."
  ],
  [
    "Computer Networks", "Medium",
    "Which protocol automatically assigns IP addresses, subnet masks, and default gateways to hosts on a network?",
    ["DNS", "DHCP", "ARP", "BGP"], 1,
    "DHCP (Dynamic Host Configuration Protocol) dynamically leases IP configurations to clients (DORA: Discover, Offer, Request, Acknowledge).",
    "നെറ്റ്‌വർക്കിലെ ഉപകരണങ്ങൾക്ക് സ്വയം IP അഡ്രസ് നൽകുന്ന പ്രോട്ടോക്കോൾ DHCP ആണ്."
  ],
  [
    "Computer Networks", "Medium",
    "Which routing protocol uses Link-State routing (Dijkstra's shortest path) within an Autonomous System?",
    ["RIP", "OSPF", "BGP", "ARP"], 1,
    "OSPF (Open Shortest Path First) is a link-state protocol; RIP is distance-vector (Bellman-Ford); BGP is path-vector.",
    "Link-State റൂട്ടിംഗ് (Dijkstra) ഉപയോഗിക്കുന്ന പ്രോട്ടോക്കോൾ OSPF ആണ്; RIP distance-vector ആണ്."
  ],
  [
    "Computer Networks", "Medium",
    "Which IPv4 address is reserved as the standard loopback address for the local host?",
    ["0.0.0.0", "127.0.0.1", "192.168.1.1", "255.255.255.255"], 1,
    "127.0.0.0/8 (commonly 127.0.0.1) is reserved for loopback testing on the local machine.",
    "ലോക്കൽ ഹോസ്റ്റ് (loopback) അഡ്രസ് 127.0.0.1 ആണ്."
  ],
  [
    "Computer Networks", "Medium",
    "Which HTTP status code indicates 'Unauthorized' (authentication required or failed)?",
    ["200", "301", "401", "500"], 2,
    "401 = Unauthorized, 403 = Forbidden, 404 = Not Found, 200 = OK, 500 = Internal Server Error.",
    "HTTP സ്റ്റാറ്റസ് കോഡ് 401 എന്നത് Unauthorized നെ സൂചിപ്പിക്കുന്നു (403 = Forbidden, 404 = Not Found)."
  ],
  [
    "Computer Networks", "Medium",
    "Which HTTP method is used to completely replace an existing resource and is idempotent?",
    ["POST", "PUT", "CONNECT", "TRACE"], 1,
    "PUT is idempotent (repeating the same PUT produces the same state), whereas POST is generally non-idempotent.",
    "നിലവിലുള്ള റിസോഴ്സ് മാറ്റിസ്ഥാപിക്കാൻ ഉപയോഗിക്കുന്ന idempotent HTTP മെത്തേഡ് PUT ആണ്."
  ],
  [
    "Computer Networks", "Medium",
    "Which Media Access Control protocol is used in classic IEEE 802.3 wired Ethernet vs IEEE 802.11 Wi-Fi?",
    ["CSMA/CA for Ethernet, CSMA/CD for Wi-Fi", "CSMA/CD for Ethernet, CSMA/CA for Wi-Fi", "Token Ring for both", "ALOHA for both"], 1,
    "Wired Ethernet historically uses Collision Detection (CSMA/CD), while wireless Wi-Fi uses Collision Avoidance (CSMA/CA).",
    "വയർഡ് ഇഥർനെറ്റ് CSMA/CD ഉം, Wi-Fi (802.11) CSMA/CA ഉം ഉപയോഗിക്കുന്നു."
  ],

  // ==================== COA & DIGITAL LOGIC ====================
  [
    "Computer Architecture & Digital Logic", "Easy",
    "Which two logic gates are known as 'Universal Gates' because any Boolean function can be built using only one of them?",
    ["AND and OR", "NAND and NOR", "XOR and XNOR", "AND and NOT"], 1,
    "Both NAND and NOR are functionally complete (universal) gates.",
    "ഏത് ലോജിക് ഗേറ്റും നിർമ്മിക്കാൻ കഴിയുന്നതിനാൽ NAND, NOR എന്നിവയെ Universal Gates എന്ന് വിളിക്കുന്നു."
  ],
  [
    "Computer Architecture & Digital Logic", "Easy",
    "What is the 2's complement representation of -5 in 4-bit signed binary?",
    ["1010", "1011", "1101", "0101"], 1,
    "+5 = 0101; 1's complement = 1010; add 1 → 1011.",
    "+5 = 0101; 1's complement = 1010; +1 കൂട്ടിയാൽ 2's complement = 1011."
  ],
  [
    "Computer Architecture & Digital Logic", "Easy",
    "What is the decimal value of the hexadecimal number 2F?",
    ["31", "45", "47", "51"], 2,
    "2F in hex = 2 × 16 + 15 = 32 + 15 = 47.",
    "ഹെക്സാഡെസിമൽ 2F = (2 × 16) + 15 = 47."
  ],
  [
    "Computer Architecture & Digital Logic", "Easy",
    "Which type of memory is volatile and loses its stored contents when power is switched off?",
    ["ROM", "RAM", "Flash SSD", "EEPROM"], 1,
    "RAM (SRAM and DRAM) is volatile; ROM, EEPROM, and Flash are non-volatile.",
    "വൈദ്യുതി നിലച്ചാൽ ഡാറ്റ നഷ്ടപ്പെടുന്ന volatile മെമ്മറിയാണ് RAM."
  ],
  [
    "Computer Architecture & Digital Logic", "Medium",
    "Which feature allows a peripheral device to transfer data directly to/from main memory without continuous CPU intervention?",
    ["Polling", "DMA (Direct Memory Access)", "Pipelining", "Virtualization"], 1,
    "A DMA controller manages bulk memory transfers directly, interrupting the CPU only when the transfer completes.",
    "CPU-ന്റെ ഇടപെടലില്ലാതെ പെരിഫറലുകളും മെമ്മറിയും തമ്മിൽ നേരിട്ട് ഡാറ്റ കൈമാറാൻ DMA (Direct Memory Access) ഉപയോഗിക്കുന്നു."
  ],
  [
    "Computer Architecture & Digital Logic", "Medium",
    "Cache memory improves average memory access time primarily by exploiting:",
    ["Virtual memory paging", "Principle of Locality (Temporal and Spatial locality)", "Disk striping", "Interrupt vectors"], 1,
    "Programs repeatedly access recent addresses (temporal locality) and nearby addresses (spatial locality), yielding high cache hit rates.",
    "Temporal locality, Spatial locality എന്നീ തത്വങ്ങൾ പ്രയോജനപ്പെടുത്തിയാണ് Cache memory വേഗത കൂട്ടുന്നത്."
  ],
  [
    "Computer Architecture & Digital Logic", "Medium",
    "If a cache has a 90% hit ratio, cache access time = 10 ns, and main memory access time = 100 ns (hierarchical lookup), what is the average access time?",
    ["19 ns", "20 ns", "55 ns", "90 ns"], 1,
    "With sequential lookup: T_avg = T_cache + (1 - h) * T_mem = 10 + 0.1 * 100 = 20 ns. (Note: parallel formula gives 0.9*10 + 0.1*100 = 19 ns; standard sequential cache miss adds main memory latency = 20 ns.)",
    "Sequential കാഷ് ലുക്കപ്പിൽ: T_avg = 10 + (0.1 × 100) = 20 ns."
  ],
  [
    "Computer Architecture & Digital Logic", "Easy",
    "Which register holds the memory address of the NEXT instruction to be fetched by the CPU?",
    ["Accumulator (AC)", "Program Counter (PC)", "Instruction Register (IR)", "Memory Buffer Register (MBR)"], 1,
    "The Program Counter (PC) tracks the address of the next instruction; the IR holds the currently fetched instruction.",
    "അടുത്തതായി എടുക്കേണ്ട ഇൻസ്ട്രക്ഷന്റെ മെമ്മറി അഡ്രസ് സൂക്ഷിക്കുന്ന രജിസ്റ്ററാണ് Program Counter (PC)."
  ],
  [
    "Computer Architecture & Digital Logic", "Medium",
    "Which of the following is a characteristic of RISC (Reduced Instruction Set Computer) architectures?",
    ["Variable-length complex instructions", "Fixed-length instructions and load/store memory architecture", "Heavy microprogramming for every instruction", "Very few general-purpose registers"], 1,
    "RISC uses simple fixed-length instructions, large register files, and only Load/Store instructions access memory, aiding pipelining.",
    "RISC ആർക്കിടെക്ചറിൽ fixed-length ഇൻസ്ട്രക്ഷനുകളും load/store മെമ്മറി രീതിയും കൂടുതൽ രജിസ്റ്ററുകളും ഉപയോഗിക്കുന്നു."
  ],
  [
    "Computer Architecture & Digital Logic", "Medium",
    "According to De Morgan's Law, the Boolean expression ~(A + B) is equivalent to:",
    ["~A + ~B", "~A · ~B", "A · B", "A + ~B"], 1,
    "De Morgan's Laws state: ~(A + B) = ~A · ~B and ~(A · B) = ~A + ~B.",
    "ഡി മോർഗന്റെ നിയമപ്രകാരം ~(A + B) = ~A · ~B ആണ്."
  ],
  [
    "Computer Architecture & Digital Logic", "Medium",
    "How many flip-flops are required to build a Mod-16 binary counter?",
    ["3", "4", "8", "16"], 1,
    "A counter with n flip-flops can count up to 2^n states; for 16 states, log2(16) = 4 flip-flops.",
    "Mod-16 കൗണ്ടറിന് 2^4 = 16 ആയതിനാൽ 4 flip-flop-കൾ ആവശ്യമാണ്."
  ],
  [
    "Computer Architecture & Digital Logic", "Medium",
    "In an instruction pipeline, a hazard that occurs when an instruction depends on the result of a previous instruction still in the pipeline is a:",
    ["Structural hazard", "Data hazard", "Control hazard", "Thermal hazard"], 1,
    "Data hazards (RAW, WAR, WAW) happen due to data dependencies; Control hazards arise from branches; Structural hazards from resource conflicts.",
    "മുമ്പത്തെ ഇൻസ്ട്രക്ഷന്റെ ഫലത്തെ ആശ്രയിക്കുമ്പോൾ പൈപ്പ്‌ലൈനിൽ ഉണ്ടാകുന്ന തടസ്സമാണ് Data hazard."
  ],
  [
    "Computer Architecture & Digital Logic", "Easy",
    "SRAM is faster than DRAM and is used in CPU caches because SRAM stores each bit using:",
    ["A single capacitor that needs periodic refreshing", "Bistable flip-flop/transistor latches that need no refresh", "Magnetic domains", "Optical pits"], 1,
    "SRAM uses 6-transistor latches (no refresh needed, fast, expensive), while DRAM uses 1 transistor + 1 capacitor (needs periodic refresh).",
    "SRAM ഫ്ലിപ്പ്-ഫ്ലോപ്പ്/ട്രാൻസിസ്റ്ററുകൾ ഉപയോഗിക്കുന്നതിനാൽ refresh ആവശ്യമില്ല, അതിനാൽ വേഗത കൂടുതലാണ്."
  ],

  // ==================== CYBER SECURITY, SE, WEB, PYTHON & TOC ====================
  [
    "Cyber Security", "Easy",
    "What are the three core pillars of the Information Security 'CIA Triad'?",
    ["Control, Integrity, Access", "Confidentiality, Integrity, Availability", "Cryptography, Identity, Authentication", "Confidentiality, Inspection, Auditing"], 1,
    "The CIA triad stands for Confidentiality (secrecy), Integrity (unmodified accuracy), and Availability (accessible when needed).",
    "ഇൻഫർമേഷൻ സെക്യൂരിറ്റിയിലെ CIA Triad എന്നത് Confidentiality, Integrity, Availability എന്നിവയാണ്."
  ],
  [
    "Cyber Security", "Easy",
    "Which of the following is an ASYMMETRIC (public-key) cryptographic algorithm?",
    ["AES", "DES", "RSA", "Blowfish"], 2,
    "RSA uses a public/private key pair (asymmetric). AES, DES, and Blowfish are symmetric block ciphers.",
    "പബ്ലിക്-പ്രൈവറ്റ് കീ ജോഡി ഉപയോഗിക്കുന്ന asymmetric എൻക്രിപ്ഷൻ അൽഗോരിതം RSA ആണ്; AES, DES എന്നിവ symmetric ആണ്."
  ],
  [
    "Cyber Security", "Medium",
    "Which security attack injects malicious SQL statements into an application's input field to manipulate its database?",
    ["XSS (Cross-Site Scripting)", "SQL Injection", "DDoS", "ARP Spoofing"], 1,
    "SQL Injection exploits unsanitized input concatenated into SQL queries; parameterized queries (prepared statements) prevent it.",
    "ഇൻപുട്ട് ഫീൽഡിലൂടെ അപകടകരമായ SQL കോഡ് കടത്തിവിട്ട് ഡാറ്റാബേസ് ആക്രമിക്കുന്ന രീതിയാണ് SQL Injection."
  ],
  [
    "Cyber Security", "Medium",
    "In a Digital Signature, how does the sender sign a message hash so anyone can verify authenticity and non-repudiation?",
    ["Encrypt the hash with the sender's private key", "Encrypt the hash with the sender's public key", "Encrypt with a shared AES key", "Send the plain hash only"], 0,
    "Signing with the sender's private key allows anyone with the sender's public key to verify that only the sender could have signed it.",
    "അയയ്ക്കുന്നയാളുടെ private key ഉപയോഗിച്ച് ഹാഷ് എൻക്രിപ്റ്റ് ചെയ്താണ് Digital Signature സൃഷ്ടിക്കുന്നത്; public key ഉപയോഗിച്ച് ആർക്കും പരിശോധിക്കാം."
  ],
  [
    "Cyber Security", "Easy",
    "Which attack injects malicious client-side JavaScript into web pages viewed by other users?",
    ["SQL Injection", "Cross-Site Scripting (XSS)", "Brute Force", "Smurf Attack"], 1,
    "XSS executes attacker-supplied scripts in the victim's browser to steal session cookies or impersonate users.",
    "മറ്റുള്ളവരുടെ ബ്രൗസറിൽ അപകടകരമായ JavaScript പ്രവർത്തിപ്പിക്കുന്ന ആക്രമണമാണ് Cross-Site Scripting (XSS)."
  ],
  [
    "Software Engineering", "Easy",
    "Which software testing technique tests functionality based on specifications WITHOUT looking at the internal source code?",
    ["White-box testing", "Black-box testing", "Unit code coverage", "Mutation testing"], 1,
    "Black-box testing treats the system as an opaque box (inputs vs expected outputs); White-box testing inspects internal code paths.",
    "സോഴ്സ് കോഡ് നോക്കാതെ ഇൻപുട്ടും ഔട്ട്പുട്ടും മാത്രം പരിശോധിക്കുന്ന രീതിയാണ് Black-box testing."
  ],
  [
    "Software Engineering", "Medium",
    "Good modular software design aims for:",
    ["High coupling and low cohesion", "Low coupling and high cohesion", "High coupling and high cohesion", "Low coupling and low cohesion"], 1,
    "Low coupling (minimal inter-module dependency) and high cohesion (focused single responsibility within each module) make code maintainable.",
    "മികച്ച സോഫ്റ്റ്‌വെയർ ഡിസൈനിന് കുറഞ്ഞ coupling (Low coupling) ഉം ഉയർന്ന cohesion (High cohesion) ഉം വേണം."
  ],
  [
    "Software Engineering", "Medium",
    "In McCabe's Cyclomatic Complexity for a connected control flow graph with E edges and N nodes, V(G) equals:",
    ["E - N + 2", "N - E + 2", "E + N - 2", "E * N"], 0,
    "Cyclomatic complexity V(G) = E - N + 2P (where P = 1 for a single connected component), indicating the number of linearly independent paths.",
    "Cyclomatic complexity യുടെ സൂത്രവാക്യം V(G) = E - N + 2 ആണ്."
  ],
  [
    "Software Engineering", "Easy",
    "Which Agile framework organizes work into fixed-length iterations called 'Sprints' (typically 1–4 weeks)?",
    ["Waterfall", "Scrum", "V-Model", "COCOMO"], 1,
    "Scrum uses time-boxed Sprints, Daily Stand-ups, Sprint Reviews, and Retrospectives.",
    "Sprint എന്ന നിശ്ചിത സമയകാലയളവുകളായി ജോലി തിരിക്കുന്ന Agile രീതിയാണ് Scrum."
  ],
  [
    "Software Engineering", "Easy",
    "Which Git command downloads changes from a remote repository AND automatically merges them into your current branch?",
    ["git fetch", "git pull", "git push", "git clone"], 1,
    "git pull = git fetch + git merge (or rebase). git fetch downloads commits without merging.",
    "റിമോട്ട് മാറ്റങ്ങൾ ഡൗൺലോഡ് ചെയ്ത് നിലവിലെ ബ്രാഞ്ചുമായി merge ചെയ്യുന്ന Git കമാൻഡ് git pull ആണ്."
  ],
  [
    "Web & Python", "Easy",
    "Which of the following Python built-in data types is IMMUTABLE?",
    ["list", "dict", "set", "tuple"], 3,
    "Tuples (and strings, ints, floats, frozensets) are immutable in Python; lists, dicts, and sets are mutable.",
    "Python-ൽ tuple മാറ്റാൻ കഴിയാത്ത (immutable) ഡാറ്റാ ടൈപ്പാണ്; list, dict, set എന്നിവ mutable ആണ്."
  ],
  [
    "Web & Python", "Medium",
    "What is the output of the Python expression: [1, 2, 3, 4][1:3]?",
    ["[1, 2, 3]", "[2, 3]", "[2, 3, 4]", "[1, 2]"], 1,
    "Python slicing [start:stop] includes start (index 1 → 2) and excludes stop (index 3), returning [2, 3].",
    "Python slicing [1:3] ഇൻഡക്സ് 1 മുതൽ 2 വരെയുള്ള ഘടകങ്ങൾ എടുത്ത് [2, 3] നൽകുന്നു."
  ],
  [
    "Web & Python", "Easy",
    "What does JSON stand for in web APIs?",
    ["Java Standard Output Notation", "JavaScript Object Notation", "Joint System Object Network", "Java Serialized Object Node"], 1,
    "JSON stands for JavaScript Object Notation, a lightweight text-based data interchange format.",
    "JSON-ന്റെ പൂർണ്ണരൂപം JavaScript Object Notation എന്നാണ്."
  ],
  [
    "Web & Python", "Easy",
    "In RESTful web services, what does 'stateless' mean?",
    ["The server has no database", "Each client request must contain all information needed to process it; server stores no client session state between requests", "Only GET requests are allowed", "Responses cannot be cached"], 1,
    "REST requires every HTTP request to be self-contained (e.g., carrying an auth token), simplifying horizontal scaling.",
    "ഓരോ റിക്വസ്റ്റിലും ആവശ്യമായ എല്ലാ വിവരങ്ങളും ഉൾപ്പെടുത്തണമെന്നും സെർവർ ക്ലയന്റ് സെഷൻ സ്റ്റേറ്റ് സൂക്ഷിക്കരുതെന്നുമാണ് REST-ൽ stateless എന്നതിന്റെ അർത്ഥം."
  ],
  [
    "Theory of Computation & Compilers", "Medium",
    "Which class of formal languages is accepted by a Deterministic Finite Automaton (DFA)?",
    ["Context-Free Languages", "Regular Languages", "Context-Sensitive Languages", "Recursively Enumerable Languages"], 1,
    "DFAs, NFAs, and Regular Expressions all recognize the exact same class: Regular Languages.",
    "DFA (Deterministic Finite Automaton) സ്വീകരിക്കുന്നത് Regular Languages ആണ്."
  ],
  [
    "Theory of Computation & Compilers", "Medium",
    "Which automaton is required to recognize Context-Free Languages (such as balanced parentheses a^n b^n)?",
    ["Finite Automaton", "Pushdown Automaton (PDA)", "Combinational circuit", "Linear register"], 1,
    "A Pushdown Automaton adds an unbounded stack to a finite automaton, enabling recognition of Context-Free Languages.",
    "Context-Free Languages (ഉദാ: a^n b^n) തിരിച്ചറിയാൻ ഒരു സ്റ്റാക്ക് ഉള്ള Pushdown Automaton (PDA) ആവശ്യമാണ്."
  ],
  [
    "Theory of Computation & Compilers", "Easy",
    "Which is the VERY FIRST phase of a compiler that converts a stream of characters into tokens?",
    ["Syntax Analysis (Parsing)", "Lexical Analysis (Scanning)", "Semantic Analysis", "Code Generation"], 1,
    "The lexical analyzer (scanner) groups raw characters into meaningful tokens (keywords, identifiers, operators) for the parser.",
    "കമ്പൈലറിന്റെ ആദ്യ ഘട്ടമായ Lexical Analysis ക്യാരക്ടറുകളെ ടോക്കണുകളാക്കി മാറ്റുന്നു."
  ],
  [
    "Theory of Computation & Compilers", "Medium",
    "Which classic problem proved by Alan Turing is Undecidable (no algorithm can solve it for all inputs)?",
    ["Shortest path problem", "Halting Problem", "Sorting problem", "Matrix multiplication"], 1,
    "Turing proved that no general Turing Machine can decide whether an arbitrary program halts on an arbitrary input.",
    "ഏതൊരു പ്രോഗ്രാമും നിർത്തുമോ (halt) എന്ന് എല്ലാ ഇൻപുട്ടുകൾക്കും പ്രവചിക്കുന്ന Halting Problem undecidable ആണ്."
  ],
  [
    "Operating Systems", "Medium",
    "What is the total number of processes (including the original parent) created after executing 3 consecutive fork() calls?",
    ["3", "6", "8", "9"], 2,
    "Each fork() doubles the number of processes: after n consecutive fork() calls, there are 2^n = 2^3 = 8 total processes.",
    "n തവണ തുടർച്ചയായി fork() വിളിച്ചാൽ ആകെ 2^n പ്രോസസുകൾ ഉണ്ടാകും; 2^3 = 8."
  ],
  [
    "DBMS & SQL", "Medium",
    "Which SQL aggregate function ignores NULL values?",
    ["Only SUM()", "SUM(), AVG(), MIN(), MAX(), and COUNT(col) all ignore NULLs", "None of them", "Only MAX()"], 1,
    "All standard SQL aggregate functions (except COUNT(*)) ignore NULL values during computation.",
    "COUNT(*) ഒഴികെയുള്ള എല്ലാ SQL aggregate ഫംഗ്ഷനുകളും (SUM, AVG, MIN, MAX, COUNT(col)) NULL വിലകൾ അവഗണിക്കുന്നു."
  ],
  [
    "Computer Networks", "Medium",
    "Which layer of the OSI model handles data encryption, compression, and character encoding (e.g., ASCII/UTF-8)?",
    ["Session Layer (Layer 5)", "Presentation Layer (Layer 6)", "Application Layer (Layer 7)", "Transport Layer (Layer 4)"], 1,
    "Layer 6 (Presentation Layer) translates, encrypts, and compresses data between the application and the network.",
    "ഡാറ്റ എൻക്രിപ്ഷൻ, കംപ്രഷൻ, ഫോർമാറ്റിംഗ് എന്നിവ കൈകാര്യം ചെയ്യുന്നത് OSI ലെയർ 6 (Presentation Layer) ആണ്."
  ],
  [
    "Computer Networks", "Medium",
    "Which device breaks up BOTH collision domains AND broadcast domains?",
    ["Hub", "Repeater", "Layer-2 Switch", "Router"], 3,
    "A Hub shares one collision and broadcast domain; a Switch breaks collision domains per port; a Router breaks both collision and broadcast domains.",
    "Collision domain, broadcast domain എന്നിവ രണ്ടും വേർതിരിക്കുന്ന ഉപകരണം Router ആണ്."
  ],
  [
    "Computer Networks", "Medium",
    "In IPv4 addressing, which class does the IP address 172.16.5.10 belong to?",
    ["Class A", "Class B", "Class C", "Class D"], 1,
    "Class A: 0–127, Class B: 128–191, Class C: 192–223, Class D: 224–239. Since 172 is in 128–191, it is Class B (private range 172.16.0.0/12).",
    "128 മുതൽ 191 വരെയുള്ള ആദ്യ ഒക്റ്ററ്റ് Class B ആണ്; അതിനാൽ 172.16.5.10 Class B-ൽ പെടുന്നു."
  ],
  [
    "C & C++ Programming", "Medium",
    "What is the output of this C code?\nint x = 5;\nprintf(\"%d\", x << 2);",
    ["7", "10", "20", "1"], 2,
    "Left-shifting by k bits multiplies by 2^k: 5 << 2 = 5 × 4 = 20.",
    "ഇടത്തോട്ട് k ബിറ്റ് ഷിഫ്റ്റ് ചെയ്താൽ 2^k കൊണ്ട് ഗുണിക്കുന്നതിന് തുല്യമാണ്: 5 << 2 = 5 × 4 = 20."
  ],
  [
    "C & C++ Programming", "Medium",
    "In C, what does the 'const int *p' declaration mean?",
    ["p is a constant pointer to a mutable int", "p is a mutable pointer to a constant int (cannot modify *p through p)", "Both p and *p are constant", "Compilation error"], 1,
    "Read right-to-left: 'const int *p' is a pointer to a const int; 'int *const p' is a const pointer to an int.",
    "const int *p എന്നാൽ p മാറ്റാം, പക്ഷേ *p വഴി വില മാറ്റാൻ കഴിയില്ല (pointer to constant int)."
  ],
  [
    "Java & OOP", "Medium",
    "Can a 'static' method be overridden in a Java subclass?",
    ["Yes, using @Override", "No, static methods are hidden (method hiding), not dynamically overridden", "Only if it is final", "Only inside interfaces"], 1,
    "Static methods belong to the class, not instances, so defining the same signature in a subclass hides rather than overrides it.",
    "static മെത്തേഡുകൾ ക്ലാസിന്റേതായതിനാൽ override ചെയ്യാൻ കഴിയില്ല; അവ method hiding മാത്രമാണ് ചെയ്യുന്നത്."
  ],
  [
    "Data Structures", "Medium",
    "Which data structure allows insertion and deletion at BOTH ends in O(1) time?",
    ["Stack", "Simple Queue", "Deque (Double-Ended Queue)", "Priority Queue"], 2,
    "A Deque (double-ended queue) supports push/pop at both front and rear in O(1).",
    "രണ്ട് അറ്റത്തും O(1) സമയത്തിൽ ചേർക്കാനും നീക്കം ചെയ്യാനും കഴിയുന്നത് Deque (Double-Ended Queue) ൽ ആണ്."
  ],
  [
    "Operating Systems", "Medium",
    "In a 32-bit virtual address space with a 4 KB (2^12 bytes) page size, how many bits are used for the page offset and page number respectively?",
    ["12 bits offset, 20 bits page number", "20 bits offset, 12 bits page number", "16 bits offset, 16 bits page number", "10 bits offset, 22 bits page number"], 0,
    "4 KB = 2^12 bytes requires 12 offset bits; the remaining 32 - 12 = 20 bits identify the virtual page number.",
    "4 KB = 2^12 ആയതിനാൽ 12 ബിറ്റ് page offset-നും, ബാക്കി 32 - 12 = 20 ബിറ്റ് page number-നും ഉപയോഗിക്കുന്നു."
  ],
  [
    "DBMS & SQL", "Medium",
    "Which SQL keyword removes duplicate rows from a SELECT query output?",
    ["UNIQUE", "DISTINCT", "FILTER", "SINGLE"], 1,
    "SELECT DISTINCT col FROM table eliminates duplicate tuples from the result set.",
    "SELECT ക്വറിയിൽ നിന്ന് ഡ്യൂപ്ലിക്കേറ്റ് വരികൾ ഒഴിവാക്കാൻ DISTINCT ഉപയോഗിക്കുന്നു."
  ],
  [
    "Computer Networks", "Easy",
    "Which protocol is used for sending outgoing emails from a client/server to a mail server?",
    ["POP3", "IMAP", "SMTP", "FTP"], 2,
    "SMTP (Simple Mail Transfer Protocol, port 25/587) sends mail; POP3 and IMAP retrieve mail.",
    "ഇമെയിൽ അയയ്ക്കാൻ ഉപയോഗിക്കുന്ന പ്രോട്ടോക്കോൾ SMTP ആണ് (POP3, IMAP എന്നിവ ഇമെയിൽ സ്വീകരിക്കാൻ)."
  ],
  [
    "Web & Python", "Medium",
    "Which Linux / Docker concept packages an application and all its dependencies into an isolated user-space process sharing the host OS kernel?",
    ["Full Hardware Virtual Machine", "Container", "BIOS", "Hypervisor Type-1"], 1,
    "Containers (e.g., Docker) share the host kernel using namespaces and cgroups, making them much lighter than full VMs.",
    "ഹോസ്റ്റ് OS കേർണൽ പങ്കിട്ടുകൊണ്ട് ആപ്പും ഡിപൻഡൻസികളും പാക്കേജ് ചെയ്യുന്ന സാങ്കേതികവിദ്യയാണ് Container (ഉദാ: Docker)."
  ],
  [
    "Computer Architecture & Digital Logic", "Easy",
    "How many bytes are in 1 Kibibyte (KiB / traditional 1 KB in OS memory)?",
    ["1000", "1024", "512", "2048"], 1,
    "In binary memory measurement, 1 KiB = 2^10 = 1024 bytes.",
    "മെമ്മറി അളവിൽ 1 KiB = 2^10 = 1024 ബൈറ്റുകളാണ്."
  ],
  [
    "Cyber Security", "Easy",
    "What is the primary role of a Firewall in a computer network?",
    ["Boost Wi-Fi signal", "Filter incoming and outgoing network traffic based on security rules", "Assign IP addresses", "Compress HTTP images"], 1,
    "A firewall monitors and controls traffic between trusted and untrusted networks according to defined security policies.",
    "സുരക്ഷാ നിയമങ്ങൾ അനുസരിച്ച് നെറ്റ്‌വർക്കിലേക്ക് വരുന്നതും പോകുന്നതുമായ ട്രാഫിക് ഫിൽട്ടർ ചെയ്യുകയാണ് Firewall-ന്റെ ധർമ്മം."
  ],
  [
    "Software Engineering", "Easy",
    "Which software testing level verifies that already-working features did not break after new code changes?",
    ["Alpha testing", "Regression testing", "Load testing", "Usability testing"], 1,
    "Regression testing re-runs tests after code modifications to catch newly introduced defects in existing functionality.",
    "പുതിയ മാറ്റങ്ങൾക്ക് ശേഷം പഴയ ഫീച്ചറുകൾ തകരാറിലായിട്ടില്ലെന്ന് ഉറപ്പാക്കാൻ Regression testing നടത്തുന്നു."
  ]
];

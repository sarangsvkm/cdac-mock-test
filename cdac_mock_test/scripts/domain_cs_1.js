// Domain Knowledge Part 1: C/C++, Java & OOP, Data Structures, Algorithms
// Format: [topic, difficulty, question, options[4], answerIndex, explanation, explanation_ml]

module.exports = [
  // ==================== C & C++ PROGRAMMING ====================
  [
    "C & C++ Programming", "Easy",
    "Which function in C dynamically allocates memory and initializes all allocated bytes to zero?",
    ["malloc()", "calloc()", "realloc()", "alloc()"], 1,
    "calloc(n, size) allocates memory for n elements and initializes every byte to 0, whereas malloc() leaves memory uninitialized.",
    "calloc() മെമ്മറി അലോക്കേറ്റ് ചെയ്യുകയും എല്ലാ ബൈറ്റുകളും 0 ആയി ഇനിഷ്യലൈസ് ചെയ്യുകയും ചെയ്യുന്നു; malloc() ഇനിഷ്യലൈസ് ചെയ്യുന്നില്ല."
  ],
  [
    "C & C++ Programming", "Medium",
    "What is the output of the following C code?\nint a = 5, *p = &a;\nprintf(\"%d\", ++(*p));",
    ["5", "6", "Address of a", "Compilation error"], 1,
    "*p dereferences to a (5). Pre-increment ++(*p) increments a to 6 and prints 6.",
    "*p എന്നത് a (5) നെ സൂചിപ്പിക്കുന്നു. ++(*p) ആദ്യം വില 6 ആക്കി വർദ്ധിപ്പിച്ച് 6 പ്രിന്റ് ചെയ്യുന്നു."
  ],
  [
    "C & C++ Programming", "Easy",
    "A pointer that points to a memory location that has already been freed is called a:",
    ["Null pointer", "Wild pointer", "Dangling pointer", "Void pointer"], 2,
    "A dangling pointer references memory that has been deallocated with free() or delete; accessing it causes undefined behavior.",
    "free() ചെയ്ത മെമ്മറിയെ ഇപ്പോഴും സൂചിപ്പിക്കുന്ന പോയിന്ററിനെ Dangling pointer എന്ന് പറയുന്നു."
  ],
  [
    "C & C++ Programming", "Easy",
    "An uninitialized local pointer variable in C is commonly known as a:",
    ["Dangling pointer", "Wild pointer", "Void pointer", "Near pointer"], 1,
    "An uninitialized pointer holds a garbage address and is called a wild pointer.",
    "ഇനിഷ്യലൈസ് ചെയ്യാത്ത ലോക്കൽ പോയിന്ററിനെ Wild pointer എന്ന് വിളിക്കുന്നു."
  ],
  [
    "C & C++ Programming", "Medium",
    "Which C keyword tells the compiler that a variable's value may change unexpectedly (e.g., via hardware or ISR) and should not be cached in a register?",
    ["static", "extern", "volatile", "register"], 2,
    "volatile prevents compiler optimizations from caching a variable's value across reads, critical in embedded and systems programming.",
    "ഹാർഡ്‌വെയർ അല്ലെങ്കിൽ ISR വഴി വേരിയബിളിന്റെ വില മാറാൻ സാധ്യതയുള്ളതിനാൽ രജിസ്റ്ററിൽ കാഷ് ചെയ്യരുതെന്ന് കമ്പൈലറിനോട് പറയാൻ volatile ഉപയോഗിക്കുന്നു."
  ],
  [
    "C & C++ Programming", "Medium",
    "What is the default initial value of a static local variable in C?",
    ["Garbage value", "0", "-1", "NULL pointer error"], 1,
    "Static and global variables are stored in the BSS/data segment and automatically initialized to 0 if not explicitly initialized.",
    "C-യിൽ static ലോക്കൽ വേരിയബിളുകളുടെ ഡിഫോൾട്ട് പ്രാരംഭ വില 0 ആണ്."
  ],
  [
    "C & C++ Programming", "Medium",
    "In C, what is the key difference between a struct and a union?",
    ["Struct cannot hold pointers", "Union members share the same memory location", "Struct members share the same memory location", "Union size is the sum of all member sizes"], 1,
    "All members of a union share the same memory space (size equals at least the largest member), while struct members have separate memory.",
    "union-ലെ എല്ലാ അംഗങ്ങളും ഒരേ മെമ്മറി സ്ഥലം പങ്കിടുന്നു; struct-ൽ ഓരോ അംഗത്തിനും പ്രത്യേകം മെമ്മറി ഉണ്ട്."
  ],
  [
    "C & C++ Programming", "Medium",
    "What is the output of this C snippet?\nint arr[] = {10, 20, 30, 40};\nint *p = arr;\nprintf(\"%d\", *(p + 2));",
    ["10", "20", "30", "12"], 2,
    "Pointer arithmetic scales by sizeof(int), so p + 2 points to arr[2], which is 30.",
    "പോയിന്റർ അരിത്മെറ്റിക് sizeof(int) അനുസരിച്ച് മുന്നോട്ട് നീങ്ങുന്നതിനാൽ *(p + 2) എന്നത് arr[2] ആയ 30 നൽകുന്നു."
  ],
  [
    "C & C++ Programming", "Medium",
    "What does the C expression sizeof(\"CDAC\") evaluate to?",
    ["4", "5", "8", "Compilation error"], 1,
    "A string literal includes the hidden null terminator '\\0', so \"CDAC\" occupies 4 + 1 = 5 bytes.",
    "സ്ട്രിംഗ് ലിറ്ററലിന്റെ അവസാനം '\\0' (null character) ഉള്ളതിനാൽ \"CDAC\"-ന്റെ sizeof 5 ബൈറ്റാണ്."
  ],
  [
    "C & C++ Programming", "Medium",
    "What is the output of:\n#define SQ(x) x*x\nprintf(\"%d\", SQ(2+3));",
    ["25", "11", "10", "13"], 1,
    "Macros do textual substitution: SQ(2+3) expands to 2+3*2+3 = 2 + 6 + 3 = 11.",
    "മാക്രോ ടെക്സ്റ്റ് പകരമായി പ്രവർത്തിക്കുന്നതിനാൽ SQ(2+3) എന്നത് 2+3*2+3 = 11 ആയി മാറുന്നു."
  ],
  [
    "C & C++ Programming", "Easy",
    "Which operator in C cannot be overloaded in C++?",
    ["+", "==", "::", "[]"], 2,
    "In C++, the scope resolution (::), member access (.), pointer-to-member (.*), sizeof, and ternary (?:) operators cannot be overloaded.",
    "C++-ൽ scope resolution ഓപ്പറേറ്റർ (::), ., .*, sizeof, ?: എന്നിവ ഓവർലോഡ് ചെയ്യാൻ കഴിയില്ല."
  ],
  [
    "C & C++ Programming", "Medium",
    "In C++, runtime polymorphism is achieved using:",
    ["Function overloading", "Templates", "Virtual functions and base-class pointers/references", "Inline functions"], 2,
    "Virtual functions use a vtable/vptr mechanism to resolve calls dynamically at runtime through base pointers or references.",
    "C++-ൽ virtual functions ഉം base-class pointer/reference ഉം ഉപയോഗിച്ചാണ് runtime polymorphism നേടുന്നത്."
  ],
  [
    "C & C++ Programming", "Medium",
    "In C++, a class containing at least one pure virtual function (= 0) is called:",
    ["Concrete class", "Abstract class", "Friend class", "Static class"], 1,
    "A class with a pure virtual function cannot be instantiated directly and is called an abstract class.",
    "കുറഞ്ഞത് ഒരു pure virtual function (= 0) എങ്കിലും ഉള്ള ക്ലാസിനെ Abstract class എന്ന് പറയുന്നു."
  ],
  [
    "C & C++ Programming", "Medium",
    "Why should a base class destructor be declared virtual in C++?",
    ["To speed up object creation", "To ensure the derived class destructor is called when deleting via a base pointer", "To prevent inheritance", "To allow multiple constructors"], 1,
    "Deleting a derived object through a base pointer without a virtual destructor causes undefined behavior and leaks derived resources.",
    "ബേസ് പോയിന്റർ വഴി ഡെറൈവ്ഡ് ഒബ്ജക്റ്റ് delete ചെയ്യുമ്പോൾ ഡെറൈവ്ഡ് ക്ലാസിന്റെ ഡിസ്ട്രക്റ്ററും കൃത്യമായി വിളിക്കപ്പെടാൻ virtual destructor ആവശ്യമാണ്."
  ],
  [
    "C & C++ Programming", "Easy",
    "Which storage class in C makes a global variable visible only within the same source file?",
    ["auto", "extern", "static", "register"], 2,
    "Declaring a global variable or function static gives it internal linkage (file scope only).",
    "ഗ്ലോബൽ വേരിയബിളിന് static നൽകിയാൽ അത് അതേ ഫയലിൽ മാത്രമേ ഉപയോഗിക്കാൻ കഴിയൂ (internal linkage)."
  ],
  [
    "C & C++ Programming", "Medium",
    "What is the output of the C loop?\nint i = 0;\nfor(; i < 3; i++);\nprintf(\"%d\", i);",
    ["0", "2", "3", "Infinite loop"], 2,
    "The semicolon ends an empty loop body. The loop runs for i = 0, 1, 2 and terminates when i becomes 3, then prints 3.",
    "for-ന്റെ അവസാനം സെമികോളൻ ഉള്ളതിനാൽ ലൂപ്പ് ബോഡി ശൂന്യമാണ്; i = 3 ആകുമ്പോൾ ലൂപ്പ് അവസാനിച്ച് 3 പ്രിന്റ് ചെയ്യുന്നു."
  ],
  [
    "C & C++ Programming", "Medium",
    "In C, what is the correct declaration of a pointer to a function taking two ints and returning an int?",
    ["int *fp(int, int);", "int (*fp)(int, int);", "int *(fp)(int, int);", "(*int) fp(int, int);"], 1,
    "Parentheses around (*fp) bind * to fp, making fp a pointer to a function returning int.",
    "int (*fp)(int, int); എന്നതാണ് രണ്ട് int എടുത്ത് int റിട്ടേൺ ചെയ്യുന്ന ഫംഗ്ഷൻ പോയിന്ററിന്റെ ശരിയായ ഡിക്ലറേഷൻ."
  ],
  [
    "C & C++ Programming", "Easy",
    "Which memory segment stores dynamically allocated memory created via malloc() or new?",
    ["Stack", "Heap", "Text (Code) segment", "BSS segment"], 1,
    "Dynamic allocations from malloc/calloc/new reside on the Heap, while local function frames live on the Stack.",
    "malloc() അല്ലെങ്കിൽ new വഴി അലോക്കേറ്റ് ചെയ്യുന്ന മെമ്മറി Heap സെഗ്‌മെന്റിലാണ് സൂക്ഷിക്കുന്നത്."
  ],
  [
    "C & C++ Programming", "Medium",
    "What happens when you call free(NULL) in standard C?",
    ["Segmentation fault", "Compilation error", "No action is performed (safe no-op)", "Frees address 0"], 2,
    "By the C standard, passing a NULL pointer to free() is guaranteed to do nothing safely.",
    "സ്റ്റാൻഡേർഡ് C അനുസരിച്ച് free(NULL) വിളിക്കുന്നത് സുരക്ഷിതമാണ്; അത് ഒന്നും ചെയ്യുന്നില്ല."
  ],
  [
    "C & C++ Programming", "Medium",
    "Which C++ feature allows a non-member function to access private and protected members of a class?",
    ["inline", "virtual", "friend", "mutable"], 2,
    "Declaring a function or class as a friend inside a class grants it access to private and protected members.",
    "ഒരു ക്ലാസിലെ private, protected അംഗങ്ങൾ ആക്‌സസ് ചെയ്യാൻ friend കീവേഡ് അനുവദിക്കുന്നു."
  ],
  [
    "C & C++ Programming", "Medium",
    "What is the output of this C code?\nint x = 10;\nprintf(\"%d %d\", x++, x);",
    ["Always 10 11", "Always 11 11", "Unspecified / Undefined behavior due to unsequenced modification", "10 10"], 2,
    "Function arguments in C have an unspecified evaluation order; modifying and reading x without a sequence point is undefined behavior.",
    "C-യിൽ ഫംഗ്ഷൻ ആർഗ്യുമെന്റുകൾ വിലയിരുത്തുന്ന ക്രമം നിശ്ചിതമല്ല; ഒരേ സ്റ്റേറ്റ്‌മെന്റിൽ x++ ഉം x ഉം ഉപയോഗിക്കുന്നത് undefined behavior ആണ്."
  ],
  [
    "C & C++ Programming", "Easy",
    "In C, the bitwise XOR of any integer n with itself (n ^ n) always equals:",
    ["n", "1", "0", "~n"], 2,
    "XOR returns 1 only when bits differ; since every bit of n matches itself, n ^ n = 0.",
    "ഏതൊരു സംഖ്യയെയും തന്നോടുതന്നെ XOR ചെയ്താൽ (n ^ n) ഫലം എപ്പോഴും 0 ആയിരിക്കും."
  ],
  [
    "C & C++ Programming", "Medium",
    "In C++, what is the default access specifier for members of a class vs a struct?",
    ["public for class, private for struct", "private for class, public for struct", "protected for both", "public for both"], 1,
    "In C++, class members default to private, whereas struct members default to public.",
    "C++-ൽ class അംഗങ്ങൾ ഡിഫോൾട്ടായി private ഉം struct അംഗങ്ങൾ public ഉം ആണ്."
  ],
  [
    "C & C++ Programming", "Medium",
    "What does the C expression (n & (n - 1)) == 0 check for a positive integer n?",
    ["n is odd", "n is a power of 2", "n is prime", "n is divisible by 4"], 1,
    "Powers of 2 have exactly one set bit in binary; subtracting 1 flips that bit and all lower bits, so n & (n - 1) is 0.",
    "പോസിറ്റീവ് സംഖ്യ n ഒരു 2-ന്റെ ഘാതം (power of 2) ആണോ എന്ന് പരിശോധിക്കാൻ (n & (n - 1)) == 0 ഉപയോഗിക്കുന്നു."
  ],
  [
    "C & C++ Programming", "Easy",
    "Which header file in C declares malloc(), calloc(), and free()?",
    ["<stdio.h>", "<string.h>", "<stdlib.h>", "<memory.h>"], 2,
    "Dynamic memory management functions malloc, calloc, realloc, and free are declared in <stdlib.h>.",
    "malloc(), calloc(), free() എന്നിവ <stdlib.h> ഹെഡർ ഫയലിലാണ് ഡിക്ലയർ ചെയ്തിരിക്കുന്നത്."
  ],
  [
    "C & C++ Programming", "Medium",
    "In C++, a copy constructor must take its parameter by:",
    ["Value", "Reference (typically const T&)", "Double pointer", "Void pointer"], 1,
    "Passing by value to a copy constructor would call the copy constructor recursively forever; therefore it must accept a reference.",
    "Copy constructor-ൽ പാരാമീറ്റർ value ആയി നൽകിയാൽ അനന്തമായ recursion ഉണ്ടാകും; അതിനാൽ reference (const T&) ആയി നൽകണം."
  ],
  [
    "C & C++ Programming", "Medium",
    "What is the output of this C code?\nint a = 1;\nswitch(a) {\n  case 1: printf(\"A\");\n  case 2: printf(\"B\"); break;\n  default: printf(\"C\");\n}",
    ["A", "AB", "ABC", "B"], 1,
    "Because case 1 has no break statement, execution falls through into case 2, printing AB and then breaking.",
    "case 1-ൽ break ഇല്ലാത്തതിനാൽ case 2-ലേക്കും fall-through നടന്ന് AB പ്രിന്റ് ചെയ്യുന്നു."
  ],
  [
    "C & C++ Programming", "Medium",
    "What is the difference between a void pointer (void*) and other pointers in standard C?",
    ["It cannot store an address", "It cannot be directly dereferenced without typecasting", "It always takes 1 byte", "It can only point to integers"], 1,
    "A void* is a generic pointer that can hold any data address, but must be cast to a concrete pointer type before dereferencing.",
    "void* ഏത് ഡാറ്റാ ടൈപ്പിന്റെയും അഡ്രസ് സൂക്ഷിക്കാം, എന്നാൽ ടൈപ്പ്കാസ്റ്റ് ചെയ്യാതെ നേരിട്ട് dereference ചെയ്യാൻ കഴിയില്ല."
  ],

  // ==================== JAVA & OOP ====================
  [
    "Java & OOP", "Easy",
    "Which component of Java actually executes compiled bytecode (.class files)?",
    ["javac", "JVM (Java Virtual Machine)", "Javadoc", "JAR"], 1,
    "javac compiles .java source into .class bytecode; the JVM loads, verifies, and executes the bytecode.",
    "javac സോഴ്സ് കോഡിനെ bytecode ആക്കുന്നു; JVM ആണ് bytecode റൺ ചെയ്യുന്നത്."
  ],
  [
    "Java & OOP", "Easy",
    "Which Java keyword prevents a class from being subclassed (inherited)?",
    ["static", "abstract", "final", "private"], 2,
    "A final class cannot be extended, a final method cannot be overridden, and a final variable cannot be reassigned.",
    "ഒരു ക്ലാസ് inherit ചെയ്യുന്നത് തടയാൻ Java-യിൽ final കീവേഡ് ഉപയോഗിക്കുന്നു."
  ],
  [
    "Java & OOP", "Easy",
    "Does Java support multiple inheritance of classes directly using 'extends'?",
    ["Yes, up to 2 classes", "No, Java avoids the diamond problem by allowing multiple inheritance only via interfaces", "Yes, without restriction", "Only for abstract classes"], 1,
    "A Java class can extend only one superclass, but can implement multiple interfaces.",
    "Java-യിൽ ക്ലാസുകൾക്ക് ഒന്നിലധികം ക്ലാസുകളെ extends ചെയ്യാൻ കഴിയില്ല; പകരം ഒന്നിലധികം interfaces implement ചെയ്യാം."
  ],
  [
    "Java & OOP", "Medium",
    "What is the difference between '==' and '.equals()' for String objects in Java?",
    ["Both compare content", "'==' compares object references while '.equals()' compares character content", "'==' compares content while '.equals()' compares memory address", "There is no difference"], 1,
    "In Java, == checks reference equality (same object in memory), whereas String.equals() checks value equality.",
    "Java-യിൽ '==' മെമ്മറി റഫറൻസ് താരതമ്യം ചെയ്യുന്നു; '.equals()' സ്ട്രിംഗിന്റെ ഉള്ളടക്കം താരതമ്യം ചെയ്യുന്നു."
  ],
  [
    "Java & OOP", "Medium",
    "Why are String objects immutable in Java?",
    ["To make String concatenation slower", "For security, thread safety, hashcode caching, and String Pool sharing", "Because Java has no heap", "Because char arrays cannot be modified"], 1,
    "Immutability enables safe String Pool sharing, thread safety, reliable HashMap keys (cached hashCode), and security.",
    "String Pool പങ്കിടൽ, thread safety, സുരക്ഷ, hashCode കാഷിംഗ് എന്നിവയ്ക്കായാണ് Java-യിൽ String ഇമ്മ്യൂട്ടബിൾ ആക്കിയിരിക്കുന്നത്."
  ],
  [
    "Java & OOP", "Medium",
    "Which of the following is a checked exception in Java?",
    ["NullPointerException", "ArithmeticException", "IOException", "ArrayIndexOutOfBoundsException"], 2,
    "IOException is a checked exception (must be caught or declared with throws). The others are subclasses of RuntimeException (unchecked).",
    "IOException ഒരു checked exception ആണ്; മറ്റുള്ളവ RuntimeException-ന്റെ കീഴിൽ വരുന്ന unchecked exceptions ആണ്."
  ],
  [
    "Java & OOP", "Medium",
    "In Java, which block ALWAYS executes after try/catch (unless System.exit() is called or JVM crashes)?",
    ["throw", "throws", "finally", "finalize"], 2,
    "The finally block is designed for cleanup (closing files/connections) and runs whether an exception is thrown or not.",
    "Exception ഉണ്ടായാലും ഇല്ലെങ്കിലും (System.exit ഒഴികെ) finally ബ്ലോക്ക് എപ്പോഴും പ്രവർത്തിക്കുന്നു."
  ],
  [
    "Java & OOP", "Medium",
    "Which Java Collection does NOT allow duplicate elements and maintains no guaranteed iteration order?",
    ["ArrayList", "LinkedList", "HashSet", "Vector"], 2,
    "HashSet implements the Set interface (unique elements only) backed by a HashMap with no ordering guarantee.",
    "HashSet ഡ്യൂപ്ലിക്കേറ്റ് എലമെന്റുകൾ അനുവദിക്കില്ല, കൂടാതെ പ്രത്യേക ക്രമവും ഉറപ്പുനൽകുന്നില്ല."
  ],
  [
    "Java & OOP", "Easy",
    "Which keyword in Java is used to ensure only one thread executes a critical method or block on a given monitor at a time?",
    ["volatile", "synchronized", "transient", "native"], 1,
    "synchronized acquires the object's intrinsic lock (monitor) to provide mutual exclusion across threads.",
    "ഒരേ സമയം ഒരു ത്രെഡിന് മാത്രം ക്രിട്ടിക്കൽ സെക്ഷൻ ആക്‌സസ് ചെയ്യാൻ synchronized കീവേഡ് ഉപയോഗിക്കുന്നു."
  ],
  [
    "Java & OOP", "Medium",
    "What is the output of this Java code?\nString s1 = new String(\"CDAC\");\nString s2 = new String(\"CDAC\");\nSystem.out.println(s1 == s2);",
    ["true", "false", "CDAC", "Compilation error"], 1,
    "new String() always allocates a fresh object on the heap, so s1 and s2 point to different objects and s1 == s2 is false.",
    "new String() ഓരോ തവണയും പുതിയ ഒബ്ജക്റ്റ് സൃഷ്ടിക്കുന്നതിനാൽ s1 == s2 എന്നത് false നൽകുന്നു."
  ],
  [
    "Java & OOP", "Medium",
    "Method overloading is resolved at _____, whereas method overriding is resolved at _____.",
    ["runtime, compile time", "compile time, runtime", "link time, load time", "runtime, runtime"], 1,
    "Overloading (same name, different parameters) is static/compile-time polymorphism; overriding is dynamic/runtime polymorphism.",
    "Method overloading compile-time ലും, method overriding runtime ലും ആണ് നിർണ്ണയിക്കുന്നത്."
  ],
  [
    "Java & OOP", "Easy",
    "Which OOP pillar binds data and the methods operating on that data into a single unit while restricting direct access?",
    ["Inheritance", "Encapsulation", "Polymorphism", "Delegation"], 1,
    "Encapsulation bundles state and behavior inside a class and hides internal fields using access modifiers.",
    "ഡാറ്റയെയും അതിൽ പ്രവർത്തിക്കുന്ന മെത്തേഡുകളെയും ഒരു ക്ലാസിൽ ഒന്നിപ്പിച്ച് സുരക്ഷിതമാക്കുന്നതിനെ Encapsulation എന്ന് പറയുന്നു."
  ],
  [
    "Java & OOP", "Medium",
    "In Java, what is the difference between StringBuilder and StringBuffer?",
    ["StringBuilder is immutable", "StringBuffer is synchronized (thread-safe); StringBuilder is not synchronized (faster)", "StringBuilder is synchronized; StringBuffer is not", "Both are identical"], 1,
    "StringBuffer methods are synchronized for thread safety, while StringBuilder is unsynchronized and faster in single-threaded code.",
    "StringBuffer thread-safe (synchronized) ആണ്; StringBuilder synchronized അല്ല, പക്ഷേ വേഗത കൂടുതലാണ്."
  ],
  [
    "Java & OOP", "Medium",
    "Which Java Collection allows null keys (one) and is NOT synchronized?",
    ["Hashtable", "HashMap", "ConcurrentHashMap", "TreeMap"], 1,
    "HashMap allows one null key and multiple null values and is unsynchronized; Hashtable and ConcurrentHashMap forbid null keys.",
    "HashMap ഒരു null key അനുവദിക്കുകയും unsynchronized ആയിരിക്കുകയും ചെയ്യുന്നു."
  ],
  [
    "Java & OOP", "Easy",
    "Which package is automatically imported into every Java source file?",
    ["java.util", "java.io", "java.lang", "java.net"], 2,
    "java.lang (containing Object, String, System, Math, Thread, etc.) is implicitly imported in every Java file.",
    "എല്ലാ Java ഫയലുകളിലും java.lang പാക്കേജ് സ്വയം ഇംപോർട്ട് ചെയ്യപ്പെടുന്നു."
  ],
  [
    "Java & OOP", "Medium",
    "Which keyword in Java marks a field so it is skipped during object serialization?",
    ["volatile", "transient", "static", "abstract"], 1,
    "transient fields are excluded when an object is serialized via ObjectOutputStream.",
    "Serialization സമയത്ത് ഒഴിവാക്കേണ്ട ഫീൽഡുകൾക്ക് transient കീവേഡ് ഉപയോഗിക്കുന്നു."
  ],
  [
    "Java & OOP", "Easy",
    "What is the superclass of all classes in Java?",
    ["java.lang.Class", "java.lang.Object", "java.lang.System", "java.lang.Main"], 1,
    "Every class in Java directly or indirectly inherits from java.lang.Object.",
    "Java-യിലെ എല്ലാ ക്ലാസുകളുടെയും സൂപ്പർക്ലാസ് java.lang.Object ആണ്."
  ],
  [
    "Java & OOP", "Medium",
    "Which method starts a new thread of execution in Java?",
    ["run()", "start()", "execute()", "init()"], 1,
    "Calling start() creates a new OS/JVM thread and invokes run() on it; calling run() directly runs synchronously on the current thread.",
    "പുതിയ ത്രെഡ് തുടങ്ങാൻ start() വിളിക്കണം; run() നേരിട്ട് വിളിച്ചാൽ പുതിയ ത്രെഡ് ഉണ്ടാകില്ല."
  ],

  // ==================== DATA STRUCTURES ====================
  [
    "Data Structures", "Easy",
    "Which data structure follows the LIFO (Last In, First Out) principle?",
    ["Queue", "Stack", "Linked List", "Heap"], 1,
    "A Stack inserts (push) and removes (pop) elements from the same end (top), following LIFO.",
    "അവസാനം ചേർത്ത ഘടകം ആദ്യം പുറത്തെടുക്കുന്ന LIFO തത്വം പിന്തുടരുന്ന ഡാറ്റാ സ്ട്രക്ചർ Stack ആണ്."
  ],
  [
    "Data Structures", "Easy",
    "Which data structure follows the FIFO (First In, First Out) principle?",
    ["Stack", "Queue", "Binary Tree", "Graph"], 1,
    "A Queue inserts at the rear (enqueue) and removes from the front (dequeue), following FIFO.",
    "ആദ്യം ചേർത്ത ഘടകം ആദ്യം പുറത്തെടുക്കുന്ന FIFO തത്വം പിന്തുടരുന്നത് Queue ആണ്."
  ],
  [
    "Data Structures", "Easy",
    "Which data structure is most commonly used by compilers to check for balanced parentheses and manage function call frames?",
    ["Queue", "Stack", "Hash Table", "Graph"], 1,
    "Stacks naturally track nested scopes, balanced brackets, and function call/return activation records.",
    "പാരന്തസിസ് ബാലൻസ് പരിശോധിക്കാനും ഫംഗ്ഷൻ കോൾ ഫ്രെയിമുകൾ സൂക്ഷിക്കാനും Stack ഉപയോഗിക്കുന്നു."
  ],
  [
    "Data Structures", "Easy",
    "Which traversal of a Binary Search Tree (BST) outputs the keys in sorted ascending order?",
    ["Preorder", "Inorder", "Postorder", "Level-order"], 1,
    "Inorder traversal (Left → Root → Right) visits BST nodes in non-decreasing sorted order.",
    "Binary Search Tree-യിൽ Inorder traversal (Left-Root-Right) നടത്തിയാൽ ഡാറ്റ ആരോഹണ ക്രമത്തിൽ ലഭിക്കും."
  ],
  [
    "Data Structures", "Medium",
    "Which data structure is most efficient for implementing a Priority Queue?",
    ["Unsorted array", "Singly linked list", "Binary Heap", "Stack"], 2,
    "A Binary Heap supports insert and extract-min/max in O(log n) time and peek in O(1) time.",
    "Priority Queue നടപ്പിലാക്കാൻ ഏറ്റവും കാര്യക്ഷമം Binary Heap ആണ് (insert, extract O(log n))."
  ],
  [
    "Data Structures", "Medium",
    "What is the maximum number of nodes in a binary tree of height h (where a single-node tree has height 0)?",
    ["2^h", "2^(h+1) - 1", "2^h - 1", "h^2"], 1,
    "A full binary tree of height h has 1 + 2 + 4 + ... + 2^h = 2^(h+1) - 1 nodes.",
    "ഉയരം h ഉള്ള (ഒറ്റ നോഡിന് h=0) ബൈനറി ട്രീയിൽ പരമാവധി 2^(h+1) - 1 നോഡുകൾ ഉണ്ടാകും."
  ],
  [
    "Data Structures", "Medium",
    "In an AVL tree, the balance factor (height of left subtree minus height of right subtree) of every node must be:",
    ["0 only", "-1, 0, or +1", "-2 to +2", "Any non-negative integer"], 1,
    "AVL trees maintain strict height balance with balance factors in {-1, 0, +1} via single/double rotations.",
    "AVL ട്രീയിൽ ഓരോ നോഡിന്റെയും balance factor -1, 0, അല്ലെങ്കിൽ +1 ആയിരിക്കണം."
  ],
  [
    "Data Structures", "Medium",
    "What is the postfix (Reverse Polish) form of the infix expression: A + B * C?",
    ["AB+C*", "ABC*+", "+A*BC", "AB*C+"], 1,
    "Multiplication has higher precedence than addition: A + (B * C) → A + (BC*) → ABC*+.",
    "ഗുണനത്തിന് (+) നേക്കാൾ മുൻഗണന ഉള്ളതിനാൽ A + B * C യുടെ postfix രൂപം ABC*+ ആണ്."
  ],
  [
    "Data Structures", "Medium",
    "What is the worst-case time complexity of searching in an unbalanced Binary Search Tree with n nodes?",
    ["O(1)", "O(log n)", "O(n)", "O(n log n)"], 2,
    "If keys are inserted in sorted order, a BST degenerates into a skewed linked list of height n - 1, giving O(n) search.",
    "ബാലൻസ് ഇല്ലാത്ത BST (skewed tree) യിൽ തിരച്ചിലിന്റെ worst-case സമയ സങ്കീർണ്ണത O(n) ആണ്."
  ],
  [
    "Data Structures", "Easy",
    "What is the time complexity to access an element by index in an array?",
    ["O(1)", "O(log n)", "O(n)", "O(n^2)"], 0,
    "Arrays occupy contiguous memory, allowing direct address calculation base + index * element_size in O(1).",
    "അറേയിൽ ഇൻഡക്സ് ഉപയോഗിച്ച് ഘടകം ആക്‌സസ് ചെയ്യാൻ O(1) സമയം മതി."
  ],
  [
    "Data Structures", "Medium",
    "What is the time complexity to delete a node from the beginning of a singly linked list?",
    ["O(1)", "O(log n)", "O(n)", "O(n log n)"], 0,
    "Updating head = head->next and freeing the old head takes constant O(1) time.",
    "Singly linked list-ന്റെ തുടക്കത്തിൽ നിന്ന് ഒരു നോഡ് നീക്കം ചെയ്യാൻ O(1) സമയം മതി."
  ],
  [
    "Data Structures", "Medium",
    "In a circular queue of size N implemented with an array (leaving one slot empty to distinguish full from empty), the queue is full when:",
    ["rear == front", "(rear + 1) % N == front", "rear == N - 1", "front == -1"], 1,
    "In circular arithmetic, when the next position after rear wraps around to front, (rear + 1) % N == front indicates full.",
    "Circular queue-ൽ (rear + 1) % N == front ആകുമ്പോൾ ക്യൂ നിറഞ്ഞതായി കണക്കാക്കുന്നു."
  ],
  [
    "Data Structures", "Medium",
    "In a Hash Table using open addressing, the phenomenon where long runs of occupied slots build up and degrade performance is called:",
    ["Thrashing", "Clustering", "Fragmentation", "Deadlock"], 1,
    "Linear probing suffers from primary clustering, where contiguous blocks of occupied slots grow and lengthen probe sequences.",
    "Open addressing (പ്രത്യേകിച്ച് linear probing) വഴി അടുത്തടുത്ത സ്ലോട്ടുകൾ കൂട്ടമായി നിറയുന്നതിനെ Clustering എന്ന് പറയുന്നു."
  ],
  [
    "Data Structures", "Medium",
    "Which data structure is used internally by Breadth-First Search (BFS) on a graph?",
    ["Stack", "Queue", "Priority Queue", "Binary Search Tree"], 1,
    "BFS explores vertices level by level using a FIFO Queue.",
    "ഗ്രാഫിൽ Breadth-First Search (BFS) നടത്താൻ Queue ഉപയോഗിക്കുന്നു."
  ],
  [
    "Data Structures", "Medium",
    "Which data structure is used internally by Depth-First Search (DFS) on a graph?",
    ["Queue", "Stack (or recursion call stack)", "Min-Heap", "Hash Map only"], 1,
    "DFS explores as deep as possible along each branch using a Stack or function recursion.",
    "Depth-First Search (DFS) നടത്താൻ Stack (അല്ലെങ്കിൽ recursion) ഉപയോഗിക്കുന്നു."
  ],
  [
    "Data Structures", "Medium",
    "In a complete binary tree stored in a 0-indexed array, the left and right children of the node at index i are located at:",
    ["i+1 and i+2", "2i and 2i+1", "2i+1 and 2i+2", "i/2 and i/2+1"], 2,
    "For 0-based heap indexing, left child = 2i + 1, right child = 2i + 2, and parent = floor((i - 1) / 2).",
    "0-indexed അറേയിൽ സൂക്ഷിച്ച ബൈനറി ഹീപ്പിൽ i-ന്റെ കുട്ടികൾ 2i+1, 2i+2 എന്നീ സ്ഥാനങ്ങളിലായിരിക്കും."
  ],
  [
    "Data Structures", "Medium",
    "How many edges does a tree with V vertices always have?",
    ["V", "V - 1", "V + 1", "V(V - 1)/2"], 1,
    "A tree is a connected acyclic graph, and any tree with V vertices has exactly V - 1 edges.",
    "V വെർട്ടക്സുകൾ ഉള്ള ഒരു ട്രീയ്ക്ക് എപ്പോഴും കൃത്യം V - 1 എഡ്ജുകൾ ഉണ്ടായിരിക്കും."
  ],
  [
    "Data Structures", "Medium",
    "Which data structure is specifically designed for fast prefix-based string searching (e.g., autocomplete)?",
    ["Binary Heap", "Trie (Prefix Tree)", "Circular Queue", "Adjacency Matrix"], 1,
    "A Trie stores characters along edges so prefix lookups take O(L) time, where L is the prefix length.",
    "Autocomplete പോലുള്ള prefix തിരച്ചിലുകൾക്ക് ഏറ്റവും അനുയോജ്യമായ ഡാറ്റാ സ്ട്രക്ചർ Trie ആണ്."
  ],
  [
    "Data Structures", "Medium",
    "Which traversal uniquely reconstructs a binary tree when paired with Inorder traversal?",
    ["Only Preorder", "Only Postorder", "Either Preorder or Postorder", "Level-order cannot be used"], 2,
    "Inorder + Preorder OR Inorder + Postorder uniquely determines a binary tree (assuming distinct keys).",
    "Inorder traversal-നോടൊപ്പം Preorder അല്ലെങ്കിൽ Postorder ഉണ്ടെങ്കിൽ ബൈനറി ട്രീ കൃത്യമായി പുനർനിർമ്മിക്കാം."
  ],
  [
    "Data Structures", "Medium",
    "In a Min-Heap of n elements, where is the smallest element always located?",
    ["At the last leaf", "At the root", "At index n/2", "At the rightmost node"], 1,
    "By the min-heap property, every parent is <= its children, so the minimum is always at the root (index 0).",
    "Min-Heap-ൽ ഏറ്റവും ചെറിയ ഘടകം എപ്പോഴും root നോഡിലായിരിക്കും."
  ],
  [
    "Data Structures", "Medium",
    "What is the space complexity of representing a graph with V vertices and E edges using an Adjacency Matrix?",
    ["O(V + E)", "O(V^2)", "O(E^2)", "O(V log E)"], 1,
    "An adjacency matrix is a V × V 2D array regardless of how few edges exist, requiring O(V^2) space.",
    "Adjacency Matrix ഉപയോഗിച്ച് ഗ്രാഫ് സൂക്ഷിക്കാൻ O(V^2) സ്പേസ് ആവശ്യമാണ്."
  ],
  [
    "Data Structures", "Easy",
    "What is the space complexity of representing a graph with V vertices and E edges using an Adjacency List?",
    ["O(V^2)", "O(V + E)", "O(V * E)", "O(E log V)"], 1,
    "An adjacency list stores V lists with a total of E (directed) or 2E (undirected) entries, taking O(V + E) space.",
    "Adjacency List-ന് O(V + E) സ്പേസ് സങ്കീർണ്ണതയാണുള്ളത്."
  ],
  [
    "Data Structures", "Medium",
    "What is the minimum number of stacks required to implement a Queue?",
    ["1", "2", "3", "4"], 1,
    "Two stacks (an inbox stack for enqueue and an outbox stack for dequeue) implement a queue in amortized O(1) time.",
    "ഒരു Queue നിർമ്മിക്കാൻ കുറഞ്ഞത് 2 Stack-കൾ ആവശ്യമാണ്."
  ],
  [
    "Data Structures", "Medium",
    "What is the time complexity of building a binary heap from an unsorted array of n elements using Floyd's bottom-up heapify?",
    ["O(n log n)", "O(n)", "O(log n)", "O(n^2)"], 1,
    "Bottom-up Build-Heap runs in O(n) time because most nodes are near the leaves and sift down very few levels.",
    "Bottom-up രീതിയിൽ n ഘടകങ്ങളിൽ നിന്ന് ഹീപ്പ് നിർമ്മിക്കാൻ O(n) സമയം മതി."
  ],
  [
    "Data Structures", "Medium",
    "In a Red-Black Tree, every path from a node to its descendant NULL leaves contains:",
    ["The exact same number of red nodes", "The exact same number of black nodes", "Equal red and black nodes", "Only red nodes"], 1,
    "The black-height invariant guarantees that all root-to-NULL paths have the same count of black nodes, bounding height to O(log n).",
    "Red-Black Tree-യിൽ ഒരു നോഡിൽ നിന്ന് NULL ഇലകളിലേക്കുള്ള എല്ലാ പാതകളിലും ഒരേ എണ്ണം കറുത്ത നോഡുകൾ ഉണ്ടായിരിക്കും."
  ],

  // ==================== ALGORITHMS & COMPLEXITY ====================
  [
    "Algorithms", "Easy",
    "What is the worst-case time complexity of QuickSort?",
    ["O(n)", "O(n log n)", "O(n^2)", "O(log n)"], 2,
    "QuickSort degrades to O(n^2) when pivot choices consistently produce unbalanced partitions (e.g., already sorted input with first/last pivot).",
    "QuickSort-ന്റെ worst-case സമയ സങ്കീർണ്ണത O(n^2) ആണ് (പിവറ്റ് തെരഞ്ഞെടുപ്പ് മോശമാകുമ്പോൾ)."
  ],
  [
    "Algorithms", "Easy",
    "What is the worst-case time complexity of Merge Sort?",
    ["O(n)", "O(n log n)", "O(n^2)", "O(log n)"], 1,
    "Merge Sort always splits the array in half and merges in linear time, giving O(n log n) in best, average, and worst cases.",
    "Merge Sort-ന്റെ എല്ലാ കേസുകളിലെയും (best, average, worst) സമയ സങ്കീർണ്ണത O(n log n) ആണ്."
  ],
  [
    "Algorithms", "Easy",
    "What is the prerequisite for Binary Search to work correctly on an array?",
    ["Array size must be a power of 2", "Array must be sorted", "Elements must be positive", "No duplicate elements allowed"], 1,
    "Binary search halves the search range by comparing with the middle element, which requires the array to be sorted.",
    "Binary Search പ്രവർത്തിക്കാൻ അറേ sorted (ക്രമീകരിച്ചത്) ആയിരിക്കണം."
  ],
  [
    "Algorithms", "Medium",
    "Which of the following sorting algorithms is STABLE by default?",
    ["QuickSort", "Heap Sort", "Merge Sort", "Selection Sort"], 2,
    "Merge Sort preserves the relative order of equal keys (stable). Standard QuickSort, Heap Sort, and Selection Sort are unstable.",
    "Merge Sort ഒരു stable sorting അൽഗോരിതമാണ് (തുല്യ വിലയുള്ളവയുടെ ക്രമം മാറ്റില്ല)."
  ],
  [
    "Algorithms", "Medium",
    "What is the best-case time complexity of Insertion Sort (when the input array is already sorted)?",
    ["O(1)", "O(n)", "O(n log n)", "O(n^2)"], 1,
    "When the array is already sorted, Insertion Sort makes only n - 1 comparisons and zero shifts, taking O(n) time.",
    "അറേ ഇതിനകം sorted ആണെങ്കിൽ Insertion Sort-ന് O(n) സമയം മതി."
  ],
  [
    "Algorithms", "Medium",
    "Dijkstra's shortest-path algorithm fails to guarantee the correct shortest paths when the graph contains:",
    ["Cycles", "Undirected edges", "Negative edge weights", "Disconnected vertices"], 2,
    "Dijkstra's greedy choice assumes adding an edge never decreases path weight; negative weights break this assumption (use Bellman-Ford instead).",
    "ഗ്രാഫിൽ നെഗറ്റീവ് എഡ്ജ് വെയിറ്റുകൾ ഉണ്ടെങ്കിൽ Dijkstra's അൽഗോരിതം ശരിയായ ഉത്തരം ഉറപ്പുനൽകില്ല."
  ],
  [
    "Algorithms", "Medium",
    "Which shortest-path algorithm can handle negative edge weights and detect negative-weight cycles?",
    ["Dijkstra's algorithm", "Bellman-Ford algorithm", "Prim's algorithm", "Kruskal's algorithm"], 1,
    "Bellman-Ford relaxes all edges V - 1 times (O(VE)) and detects negative cycles on the V-th pass.",
    "നെഗറ്റീവ് എഡ്ജ് വെയിറ്റുകൾ കൈകാര്യം ചെയ്യാനും നെഗറ്റീവ് സൈക്കിളുകൾ കണ്ടെത്താനും Bellman-Ford അൽഗോരിതം ഉപയോഗിക്കുന്നു."
  ],
  [
    "Algorithms", "Easy",
    "Prim's and Kruskal's algorithms are used to find the:",
    ["Shortest path between all pairs", "Minimum Spanning Tree (MST)", "Strongly Connected Components", "Topological sort"], 1,
    "Both Prim's and Kruskal's are greedy algorithms that compute a Minimum Spanning Tree of a weighted undirected graph.",
    "Minimum Spanning Tree (MST) കണ്ടെത്താനാണ് Prim's, Kruskal's അൽഗോരിതങ്ങൾ ഉപയോഗിക്കുന്നത്."
  ],
  [
    "Algorithms", "Medium",
    "Which algorithmic paradigm is used by Kruskal's algorithm, Huffman coding, and Activity Selection?",
    ["Divide and Conquer", "Dynamic Programming", "Greedy Algorithm", "Backtracking"], 2,
    "All three make a locally optimal choice at each step that leads to a globally optimal solution (Greedy paradigm).",
    "Kruskal's, Huffman coding, Activity Selection എന്നിവ Greedy അൽഗോരിതം രീതിയാണ് ഉപയോഗിക്കുന്നത്."
  ],
  [
    "Algorithms", "Medium",
    "What are the two essential properties required for a problem to be solved using Dynamic Programming?",
    ["Greedy choice and sorting", "Optimal substructure and overlapping subproblems", "Randomization and hashing", "Recursion and backtracking"], 1,
    "Dynamic Programming caches results of overlapping subproblems and combines optimal solutions to subproblems (optimal substructure).",
    "Optimal substructure, overlapping subproblems എന്നിവയാണ് Dynamic Programming-ന് ആവശ്യമായ രണ്ട് ഗുണങ്ങൾ."
  ],
  [
    "Algorithms", "Medium",
    "What is the time complexity of the Floyd-Warshall all-pairs shortest path algorithm for V vertices?",
    ["O(V^2)", "O(V^3)", "O(V E log V)", "O(V + E)"], 1,
    "Floyd-Warshall uses three nested loops over V vertices, resulting in O(V^3) time complexity.",
    "Floyd-Warshall അൽഗോരിതത്തിന്റെ സമയ സങ്കീർണ്ണത O(V^3) ആണ്."
  ],
  [
    "Algorithms", "Medium",
    "What is the theoretical lower bound for comparison-based sorting of n elements in the worst case?",
    ["Ω(n)", "Ω(n log n)", "Ω(n^2)", "Ω(log n)"], 1,
    "A decision tree for n! permutations has height at least log2(n!) = Ω(n log n).",
    "Comparison-based sorting-ന്റെ ഏറ്റവും കുറഞ്ഞ സമയ സങ്കീർണ്ണത (lower bound) Ω(n log n) ആണ്."
  ],
  [
    "Algorithms", "Medium",
    "Topological sorting is possible ONLY for which type of graph?",
    ["Undirected graph", "Directed Acyclic Graph (DAG)", "Complete graph", "Weighted cyclic graph"], 1,
    "If a directed graph has a cycle, no linear ordering can place every edge's source before its destination; thus it must be a DAG.",
    "Directed Acyclic Graph (DAG) ൽ മാത്രമേ Topological sorting സാധ്യമാകൂ."
  ],
  [
    "Algorithms", "Medium",
    "Which recurrence relation represents the time complexity of Binary Search?",
    ["T(n) = 2T(n/2) + O(n)", "T(n) = T(n/2) + O(1)", "T(n) = T(n-1) + O(1)", "T(n) = 2T(n/2) + O(1)"], 1,
    "Binary search does O(1) comparison and recurses on one half of size n/2, giving T(n) = T(n/2) + O(1) = O(log n).",
    "Binary Search-ന്റെ recurrence relation T(n) = T(n/2) + O(1) ആണ്."
  ],
  [
    "Algorithms", "Medium",
    "By the Master Theorem, what is the solution to T(n) = 2T(n/2) + O(n)?",
    ["O(n)", "O(n log n)", "O(n^2)", "O(log n)"], 1,
    "Here a = 2, b = 2, so n^(log_b a) = n^1 = f(n); Case 2 of the Master Theorem yields Θ(n log n).",
    "Master Theorem പ്രകാരം T(n) = 2T(n/2) + O(n) എന്നതിന്റെ ഉത്തരം O(n log n) ആണ്."
  ],
  [
    "Algorithms", "Medium",
    "Which non-comparison sorting algorithm runs in O(n + k) time when keys are integers in the range 0 to k?",
    ["Heap Sort", "Counting Sort", "QuickSort", "Shell Sort"], 1,
    "Counting Sort tallies frequencies in an auxiliary array of size k + 1, achieving linear O(n + k) time.",
    "0 മുതൽ k വരെയുള്ള പൂർണ്ണസംഖ്യകൾ O(n + k) സമയത്തിൽ സോർട്ട് ചെയ്യാൻ Counting Sort ഉപയോഗിക്കുന്നു."
  ],
  [
    "Algorithms", "Medium",
    "Which string-matching algorithm preprocesses the pattern into an LPS (Longest Prefix Suffix) array to achieve O(n + m) time?",
    ["Naive search", "KMP (Knuth-Morris-Pratt)", "Dijkstra", "Floyd-Warshall"], 1,
    "KMP avoids re-checking already matched characters using the LPS (failure) table, running in O(n + m).",
    "LPS അറേ ഉപയോഗിച്ച് O(n + m) സമയത്തിൽ സ്ട്രിംഗ് തിരയുന്ന അൽഗോരിതം KMP (Knuth-Morris-Pratt) ആണ്."
  ],
  [
    "Algorithms", "Hard",
    "A problem is NP-Complete if it is:",
    ["Solvable in polynomial time", "In NP and NP-Hard", "Undecidable", "In P and PSPACE"], 1,
    "NP-Complete problems belong to NP (verifiable in polynomial time) and every problem in NP reduces to them in polynomial time (NP-Hard).",
    "NP-ൽ ഉൾപ്പെടുന്നതും NP-Hard ആയതുമായ പ്രശ്നങ്ങളെയാണ് NP-Complete എന്ന് പറയുന്നത്."
  ],
  [
    "Algorithms", "Medium",
    "Which data structure does Kruskal's algorithm use to efficiently detect cycles when adding edges?",
    ["Stack", "Disjoint Set Union (Union-Find)", "Trie", "Queue"], 1,
    "Union-Find with path compression and union by rank checks if two vertices are in the same component in near-O(1) amortized time.",
    "Kruskal's അൽഗോരിതത്തിൽ സൈക്കിൾ പരിശോധിക്കാൻ Disjoint Set Union (Union-Find) ഉപയോഗിക്കുന്നു."
  ],
  [
    "Algorithms", "Medium",
    "Which of the following asymptotic notations represents a tight bound (both upper and lower)?",
    ["Big-O (O)", "Big-Omega (Ω)", "Big-Theta (Θ)", "Little-o (o)"], 2,
    "Big-O is upper bound, Big-Omega is lower bound, and Big-Theta (Θ) denotes an asymptotically tight bound.",
    "Big-Theta (Θ) ആണ് upper bound ഉം lower bound ഉം ചേർന്ന tight bound സൂചിപ്പിക്കുന്നത്."
  ],
  [
    "Algorithms", "Medium",
    "Arrange the following complexities in increasing order of growth rate:",
    ["O(1) < O(n) < O(log n) < O(n^2)", "O(1) < O(log n) < O(n) < O(n log n) < O(n^2) < O(2^n)", "O(log n) < O(1) < O(n) < O(2^n)", "O(1) < O(n log n) < O(n) < O(n^2)"], 1,
    "Constant < Logarithmic < Linear < Linearithmic < Quadratic < Exponential is the standard growth hierarchy.",
    "വളർച്ചാ നിരക്കിന്റെ ആരോഹണ ക്രമം: O(1) < O(log n) < O(n) < O(n log n) < O(n^2) < O(2^n)."
  ],
  [
    "Algorithms", "Medium",
    "0/1 Knapsack is solved optimally using _____, while Fractional Knapsack is solved optimally using _____.",
    ["Greedy, Dynamic Programming", "Dynamic Programming, Greedy", "Backtracking, BFS", "Divide & Conquer, DFS"], 1,
    "Fractional Knapsack has the greedy choice property (pick highest value/weight ratio), whereas 0/1 Knapsack requires Dynamic Programming.",
    "0/1 Knapsack Dynamic Programming വഴിയും Fractional Knapsack Greedy രീതിയിലുമാണ് പരിഹരിക്കുന്നത്."
  ]
];

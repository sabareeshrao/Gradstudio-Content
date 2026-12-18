# C Programming — Syllabus

**AST-style hierarchical knowledge tree | Independent curriculum | Beginner to advanced**

**Status:** Complete — all four parts.

- Sections: 20
- Lessons: 100
- Sublessons: 500

| Part | Sections | Lessons |
|---|---|---:|
| 1 — C Programming Foundations | 01–05 | 25 |
| 2 — Functions, Arrays, Strings, Pointers and Memory | 06–10 | 25 |
| 3 — User-Defined Types, Data Structures and Compilation | 11–15 | 25 |
| 4 — Files, Systems Programming, Security and Production Engineering | 16–20 | 25 |
| Total | 20 | 100 |

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent lesson group, in tree order.
- Do not skip, merge, split or renumber lesson IDs.
- Treat C Programming as an independent curriculum.
- Distinguish platform-specific APIs, compiler extensions and version-dependent features from standard C.

## Part 1 — C Programming Foundations

```text
C Programming
├── 01. C and Programming Foundations
│   ├── Lesson 1.1 — Introduction to Programming
│   │   ├── 1.1.1 — Programs and Instructions
│   │   ├── 1.1.2 — Input, Processing and Output
│   │   ├── 1.1.3 — Algorithms and Problem Decomposition
│   │   ├── 1.1.4 — Sequential Program Execution
│   │   └── 1.1.5 — Source Code and Machine Instructions
│   ├── Lesson 1.2 — Introduction to C
│   │   ├── 1.2.1 — What Is C?
│   │   ├── 1.2.2 — Procedural Programming
│   │   ├── 1.2.3 — C Language Characteristics
│   │   ├── 1.2.4 — Systems and Embedded Applications
│   │   └── 1.2.5 — C Language Standards and Portability
│   ├── Lesson 1.3 — C Development Environment
│   │   ├── 1.3.1 — Compilers and Development Tools
│   │   ├── 1.3.2 — GCC, Clang and MSVC
│   │   ├── 1.3.3 — Installing a C Toolchain
│   │   ├── 1.3.4 — Code Editors and Terminal Environments
│   │   └── 1.3.5 — Compiler Configuration and Version Verification
│   ├── Lesson 1.4 — Compilation and Program Execution
│   │   ├── 1.4.1 — C Source Files
│   │   ├── 1.4.2 — Preprocessing
│   │   ├── 1.4.3 — Compilation and Assembly
│   │   ├── 1.4.4 — Object Files and Linking
│   │   └── 1.4.5 — Executable Files and Program Launch
│   └── Lesson 1.5 — C Program Structure and Syntax
│       ├── 1.5.1 — Header Inclusion
│       ├── 1.5.2 — The main Function
│       ├── 1.5.3 — Statements, Expressions and Blocks
│       ├── 1.5.4 — Keywords, Identifiers and Comments
│       └── 1.5.5 — Compilation Diagnostics and Code Formatting
│
├── 02. Variables, Data Types and Representation
│   ├── Lesson 2.1 — Variables and Declarations
│   │   ├── 2.1.1 — Variables and Named Storage
│   │   ├── 2.1.2 — Variable Declaration and Definition
│   │   ├── 2.1.3 — Initialization and Assignment
│   │   ├── 2.1.4 — Local and Global Variables
│   │   └── 2.1.5 — Uninitialized Variables and Their Risks
│   ├── Lesson 2.2 — Integer Data Types
│   │   ├── 2.2.1 — char, short, int and long
│   │   ├── 2.2.2 — The long long Type
│   │   ├── 2.2.3 — Signed and Unsigned Integers
│   │   ├── 2.2.4 — Integer Ranges and limits.h
│   │   └── 2.2.5 — Fixed-Width Integer Types
│   ├── Lesson 2.3 — Floating-Point and Other Fundamental Types
│   │   ├── 2.3.1 — float, double and long double
│   │   ├── 2.3.2 — Floating-Point Representation
│   │   ├── 2.3.3 — Precision, Rounding and float.h
│   │   ├── 2.3.4 — Boolean Types and Logical Values
│   │   └── 2.3.5 — The void Type
│   ├── Lesson 2.4 — Constants, Literals and Type Qualifiers
│   │   ├── 2.4.1 — Integer and Floating-Point Literals
│   │   ├── 2.4.2 — Character and String Literals
│   │   ├── 2.4.3 — Literal Suffixes and Numeric Bases
│   │   ├── 2.4.4 — Read-Only Access with const
│   │   └── 2.4.5 — Symbolic Constants and Constant Expressions
│   └── Lesson 2.5 — Type Conversion and Data Representation
│       ├── 2.5.1 — Implicit Type Conversion
│       ├── 2.5.2 — Explicit Type Casting
│       ├── 2.5.3 — Integer Promotions
│       ├── 2.5.4 — Usual Arithmetic Conversions
│       └── 2.5.5 — Type Sizes, sizeof and Conversion Risks
│
├── 03. Operators and Numeric Computation
│   ├── Lesson 3.1 — Arithmetic Operators
│   │   ├── 3.1.1 — Addition and Subtraction
│   │   ├── 3.1.2 — Multiplication and Division
│   │   ├── 3.1.3 — Integer and Floating-Point Division
│   │   ├── 3.1.4 — Remainder Operations
│   │   └── 3.1.5 — Arithmetic Expression Evaluation
│   ├── Lesson 3.2 — Assignment and Unary Operators
│   │   ├── 3.2.1 — Simple Assignment
│   │   ├── 3.2.2 — Compound Assignment
│   │   ├── 3.2.3 — Increment and Decrement
│   │   ├── 3.2.4 — Prefix and Postfix Operations
│   │   └── 3.2.5 — Unary Positive and Negative Operators
│   ├── Lesson 3.3 — Comparison and Logical Operators
│   │   ├── 3.3.1 — Equality and Inequality
│   │   ├── 3.3.2 — Relational Operators
│   │   ├── 3.3.3 — Logical AND, OR and NOT
│   │   ├── 3.3.4 — Short-Circuit Evaluation
│   │   └── 3.3.5 — Combining Conditional Expressions
│   ├── Lesson 3.4 — Bitwise Operations and Binary Manipulation
│   │   ├── 3.4.1 — Binary and Hexadecimal Representation
│   │   ├── 3.4.2 — Bitwise AND, OR, XOR and NOT
│   │   ├── 3.4.3 — Left and Right Shift Operations
│   │   ├── 3.4.4 — Setting, Clearing and Testing Bits
│   │   └── 3.4.5 — Bit Masks, Flags and Shift Safety
│   └── Lesson 3.5 — Expression Evaluation and Numeric Safety
│       ├── 3.5.1 — Operator Precedence and Associativity
│       ├── 3.5.2 — Evaluation Order and Sequencing
│       ├── 3.5.3 — Conditional and Comma Operators
│       ├── 3.5.4 — Signed Overflow and Unsigned Wraparound
│       └── 3.5.5 — Division Errors and Safe Arithmetic
│
├── 04. Console I/O and Conditional Programming
│   ├── Lesson 4.1 — Standard Input and Output
│   │   ├── 4.1.1 — Standard Input, Output and Error Streams
│   │   ├── 4.1.2 — Output with printf
│   │   ├── 4.1.3 — Format Specifiers and Argument Types
│   │   ├── 4.1.4 — Output Width, Precision and Alignment
│   │   └── 4.1.5 — Character Output with putchar and puts
│   ├── Lesson 4.2 — Reading and Validating Input
│   │   ├── 4.2.1 — Character Input with getchar
│   │   ├── 4.2.2 — Formatted Input with scanf
│   │   ├── 4.2.3 — Input Destination Addresses
│   │   ├── 4.2.4 — Return Values and Input Conversion Failures
│   │   └── 4.2.5 — Input Boundaries and Safer Reading Practices
│   ├── Lesson 4.3 — Conditional Statements
│   │   ├── 4.3.1 — The if Statement
│   │   ├── 4.3.2 — The else Clause
│   │   ├── 4.3.3 — The else-if Chain
│   │   ├── 4.3.4 — Nested Conditional Blocks
│   │   └── 4.3.5 — Zero and Nonzero Condition Semantics
│   ├── Lesson 4.4 — Switch-Based Decision Making
│   │   ├── 4.4.1 — Switch Statement Structure
│   │   ├── 4.4.2 — Integral Case Labels
│   │   ├── 4.4.3 — Break and Fall-Through
│   │   ├── 4.4.4 — Default Cases
│   │   └── 4.4.5 — Switch versus Conditional Chains
│   └── Lesson 4.5 — Decision-Based Program Design
│       ├── 4.5.1 — Decision Tables
│       ├── 4.5.2 — Input Validation Rules
│       ├── 4.5.3 — Boundary Conditions
│       ├── 4.5.4 — Simplifying Nested Conditions
│       └── 4.5.5 — Tracing and Testing Branch Behavior
│
└── 05. Loops and Iterative Problem Solving
    ├── Lesson 5.1 — While and Do-While Loops
    │   ├── 5.1.1 — Repetitive Program Execution
    │   ├── 5.1.2 — While Loop Conditions
    │   ├── 5.1.3 — Do-While Execution
    │   ├── 5.1.4 — Loop State Initialization and Updates
    │   └── 5.1.5 — Loop Termination and Infinite Loops
    ├── Lesson 5.2 — For Loop Fundamentals
    │   ├── 5.2.1 — Initialization, Condition and Update
    │   ├── 5.2.2 — Counter-Based Iteration
    │   ├── 5.2.3 — Forward and Reverse Iteration
    │   ├── 5.2.4 — Loop Variable Scope
    │   └── 5.2.5 — Flexible For Loop Expressions
    ├── Lesson 5.3 — Loop Control and Jump Statements
    │   ├── 5.3.1 — The break Statement
    │   ├── 5.3.2 — The continue Statement
    │   ├── 5.3.3 — Early Loop Termination
    │   ├── 5.3.4 — Labels and the goto Statement
    │   └── 5.3.5 — Structured Control Flow and Jump Safety
    ├── Lesson 5.4 — Nested Loops
    │   ├── 5.4.1 — Inner and Outer Iteration
    │   ├── 5.4.2 — Nested Loop Execution Order
    │   ├── 5.4.3 — Grid and Matrix Traversal
    │   ├── 5.4.4 — Pairwise Comparisons
    │   └── 5.4.5 — Nested Iteration Costs
    └── Lesson 5.5 — Iterative Problem-Solving Patterns
        ├── 5.5.1 — Counters and Accumulators
        ├── 5.5.2 — Minimum and Maximum Tracking
        ├── 5.5.3 — Searching and Early Exit
        ├── 5.5.4 — Sentinel-Controlled Iteration
        └── 5.5.5 — Loop Tracing and Off-by-One Errors
```

## Part 2 — Functions, Arrays, Strings, Pointers and Memory

```text
C Programming
├── 06. Functions and Modular Programming
│   ├── Lesson 6.1 — Function Fundamentals
│   │   ├── 6.1.1 — Reusable Blocks of Behavior
│   │   ├── 6.1.2 — Function Declarations and Prototypes
│   │   ├── 6.1.3 — Function Definitions
│   │   ├── 6.1.4 — Function Calls and Arguments
│   │   └── 6.1.5 — Return Values and Void Functions
│   ├── Lesson 6.2 — Parameter Passing and Function Interfaces
│   │   ├── 6.2.1 — Pass-by-Value Semantics
│   │   ├── 6.2.2 — Formal Parameters and Actual Arguments
│   │   ├── 6.2.3 — Parameter Type Compatibility
│   │   ├── 6.2.4 — Modifying Local Parameter Copies
│   │   └── 6.2.5 — Designing Clear Function Contracts
│   ├── Lesson 6.3 — Scope, Storage Duration and Linkage
│   │   ├── 6.3.1 — Block, Function, Prototype and File Scope
│   │   ├── 6.3.2 — Automatic and Static Storage Duration
│   │   ├── 6.3.3 — Static Local Variables
│   │   ├── 6.3.4 — Internal and External Linkage
│   │   └── 6.3.5 — static, extern, auto and register
│   ├── Lesson 6.4 — Recursion and Function Execution
│   │   ├── 6.4.1 — Recursive Function Calls
│   │   ├── 6.4.2 — Base Cases and Recursive Progress
│   │   ├── 6.4.3 — Call Stack and Activation Records
│   │   ├── 6.4.4 — Recursive versus Iterative Solutions
│   │   └── 6.4.5 — Stack Exhaustion and Recursion Costs
│   └── Lesson 6.5 — Advanced Function Interfaces
│       ├── 6.5.1 — Function Declaration Consistency
│       ├── 6.5.2 — Inline Functions
│       ├── 6.5.3 — Variadic Function Declarations
│       ├── 6.5.4 — Variable Arguments with stdarg.h
│       └── 6.5.5 — Argument Contracts and Variadic Type Safety
│
├── 07. Arrays and Array-Based Computation
│   ├── Lesson 7.1 — Array Fundamentals
│   │   ├── 7.1.1 — Contiguous Element Storage
│   │   ├── 7.1.2 — Declaring Arrays
│   │   ├── 7.1.3 — Array Initialization
│   │   ├── 7.1.4 — Element Indexing and Modification
│   │   └── 7.1.5 — Array Bounds and Element Count
│   ├── Lesson 7.2 — Array Traversal and Transformation
│   │   ├── 7.2.1 — Index-Based Traversal
│   │   ├── 7.2.2 — Summation and Aggregation
│   │   ├── 7.2.3 — Searching for Elements
│   │   ├── 7.2.4 — Reversing and Rotating Arrays
│   │   └── 7.2.5 — Insertion and Removal through Element Shifting
│   ├── Lesson 7.3 — Multidimensional Arrays
│   │   ├── 7.3.1 — Two-Dimensional Array Declarations
│   │   ├── 7.3.2 — Row-Major Memory Layout
│   │   ├── 7.3.3 — Nested Array Initialization
│   │   ├── 7.3.4 — Row and Column Traversal
│   │   └── 7.3.5 — Matrix Operations and Higher Dimensions
│   ├── Lesson 7.4 — Array Sizes and Initialization Techniques
│   │   ├── 7.4.1 — Compile-Time Array Bounds
│   │   ├── 7.4.2 — Partial and Zero Initialization
│   │   ├── 7.4.3 — Designated Array Initializers
│   │   ├── 7.4.4 — Variable-Length Arrays and Standard Support
│   │   └── 7.4.5 — Array Capacity and Logical Length
│   └── Lesson 7.5 — Array Algorithms and Efficiency
│       ├── 7.5.1 — Linear Search
│       ├── 7.5.2 — Binary Search and Sorted Data
│       ├── 7.5.3 — Elementary Sorting Algorithms
│       ├── 7.5.4 — Time and Space Complexity
│       └── 7.5.5 — Cache Locality and Contiguous Storage
│
├── 08. Characters, Strings and Text Processing
│   ├── Lesson 8.1 — Character Representation
│   │   ├── 8.1.1 — Character Values and Numeric Codes
│   │   ├── 8.1.2 — ASCII and Execution Character Sets
│   │   ├── 8.1.3 — Escape Sequences
│   │   ├── 8.1.4 — Character Classification with ctype.h
│   │   └── 8.1.5 — Character Conversion and Signedness Safety
│   ├── Lesson 8.2 — C String Fundamentals
│   │   ├── 8.2.1 — Null-Terminated Character Sequences
│   │   ├── 8.2.2 — String Literals and Character Arrays
│   │   ├── 8.2.3 — String Initialization
│   │   ├── 8.2.4 — String Length versus Buffer Capacity
│   │   └── 8.2.5 — Null Terminators and String Traversal
│   ├── Lesson 8.3 — Standard String Library Operations
│   │   ├── 8.3.1 — Measuring Strings with strlen
│   │   ├── 8.3.2 — String Copying Functions
│   │   ├── 8.3.3 — String Concatenation Functions
│   │   ├── 8.3.4 — String Comparison with strcmp
│   │   └── 8.3.5 — Buffer Capacity and String Function Preconditions
│   ├── Lesson 8.4 — String Searching, Parsing and Formatting
│   │   ├── 8.4.1 — Character and Substring Searching
│   │   ├── 8.4.2 — Tokenization with strtok
│   │   ├── 8.4.3 — Reading Lines with fgets
│   │   ├── 8.4.4 — Numeric Parsing with strtol and strtod
│   │   └── 8.4.5 — Bounded String Formatting with snprintf
│   └── Lesson 8.5 — Safe Text Processing and Encodings
│       ├── 8.5.1 — Buffer Overflows and Truncation
│       ├── 8.5.2 — Handling Newlines and Empty Input
│       ├── 8.5.3 — Multibyte Character Encodings
│       ├── 8.5.4 — UTF-8, Wide Characters and Locale Considerations
│       └── 8.5.5 — Designing Reliable Text Processing Functions
│
├── 09. Pointers and Address-Based Programming
│   ├── Lesson 9.1 — Memory Addresses and Pointer Fundamentals
│   │   ├── 9.1.1 — Objects and Memory Locations
│   │   ├── 9.1.2 — Address-of Operator
│   │   ├── 9.1.3 — Pointer Declarations and Initialization
│   │   ├── 9.1.4 — Pointer Dereferencing
│   │   └── 9.1.5 — Null, Uninitialized and Invalid Pointers
│   ├── Lesson 9.2 — Pointers and Function Parameters
│   │   ├── 9.2.1 — Passing Pointer Values
│   │   ├── 9.2.2 — Modifying Caller-Owned Objects
│   │   ├── 9.2.3 — Output Parameters
│   │   ├── 9.2.4 — Pointer-to-Pointer Parameters
│   │   └── 9.2.5 — Pointer Validity and Function Contracts
│   ├── Lesson 9.3 — Pointer Arithmetic and Arrays
│   │   ├── 9.3.1 — Pointer Addition and Subtraction
│   │   ├── 9.3.2 — Array-to-Pointer Conversion
│   │   ├── 9.3.3 — Pointer-Based Element Access
│   │   ├── 9.3.4 — One-Past-the-End Pointers
│   │   └── 9.3.5 — Array Boundaries and Valid Pointer Comparisons
│   ├── Lesson 9.4 — Advanced Pointer Declarations
│   │   ├── 9.4.1 — Pointers to Pointers
│   │   ├── 9.4.2 — Arrays of Pointers
│   │   ├── 9.4.3 — Pointers to Arrays
│   │   ├── 9.4.4 — Void Pointers and Object Pointer Conversion
│   │   └── 9.4.5 — Reading Complex C Declarations
│   └── Lesson 9.5 — Pointer Qualifiers, Aliasing and Callbacks
│       ├── 9.5.1 — Pointers to const Objects
│       ├── 9.5.2 — Constant Pointers
│       ├── 9.5.3 — Pointer Aliasing and restrict Contracts
│       ├── 9.5.4 — Function Pointers
│       └── 9.5.5 — Callback Functions and Dispatch Tables
│
└── 10. Memory Management and Dynamic Allocation
    ├── Lesson 10.1 — Program Memory and Object Lifetimes
    │   ├── 10.1.1 — Code and Static Data Regions
    │   ├── 10.1.2 — Automatic Storage and Typical Stack Allocation
    │   ├── 10.1.3 — Allocated Storage and the Heap
    │   ├── 10.1.4 — Thread Storage Duration
    │   └── 10.1.5 — Object Lifetime and Pointer Validity
    ├── Lesson 10.2 — Dynamic Memory Allocation
    │   ├── 10.2.1 — Allocating Memory with malloc
    │   ├── 10.2.2 — Zero-Initialized Allocation with calloc
    │   ├── 10.2.3 — Resizing Allocations with realloc
    │   ├── 10.2.4 — Releasing Memory with free
    │   └── 10.2.5 — Allocation Failure and Size Validation
    ├── Lesson 10.3 — Dynamic Arrays and Memory Ownership
    │   ├── 10.3.1 — Runtime-Sized Data Buffers
    │   ├── 10.3.2 — Capacity and Logical Element Count
    │   ├── 10.3.3 — Geometric Capacity Growth
    │   ├── 10.3.4 — Ownership Transfer and Borrowed Pointers
    │   └── 10.3.5 — Safe Resizing and Allocation Cleanup
    ├── Lesson 10.4 — Low-Level Memory Operations
    │   ├── 10.4.1 — Byte-Wise Memory Representation
    │   ├── 10.4.2 — Memory Copying with memcpy
    │   ├── 10.4.3 — Overlapping Regions and memmove
    │   ├── 10.4.4 — Memory Initialization with memset
    │   └── 10.4.5 — Memory Comparison and memcmp Limitations
    └── Lesson 10.5 — Memory Errors and Safe Resource Management
        ├── 10.5.1 — Memory Leaks
        ├── 10.5.2 — Dangling Pointers and Use-After-Free
        ├── 10.5.3 — Double Free and Invalid Free
        ├── 10.5.4 — Out-of-Bounds Access and Allocation Overflow
        └── 10.5.5 — Ownership Rules and Failure-Path Cleanup
```

## Part 3 — User-Defined Types, Data Structures and Compilation

```text
C Programming
├── 11. Structures, Unions and Enumerations
│   ├── Lesson 11.1 — Structure Fundamentals
│   │   ├── 11.1.1 — Grouping Related Data
│   │   ├── 11.1.2 — Declaring Structure Types
│   │   ├── 11.1.3 — Structure Initialization
│   │   ├── 11.1.4 — Member Access with the Dot Operator
│   │   └── 11.1.5 — Structure Assignment and Value Semantics
│   ├── Lesson 11.2 — Nested Structures and Structure Pointers
│   │   ├── 11.2.1 — Nested Structure Members
│   │   ├── 11.2.2 — Arrays of Structures
│   │   ├── 11.2.3 — Structure Pointers and the Arrow Operator
│   │   ├── 11.2.4 — Passing Structures to Functions
│   │   └── 11.2.5 — Self-Referential Structures
│   ├── Lesson 11.3 — Structure Layout and Advanced Members
│   │   ├── 11.3.1 — Member Alignment Requirements
│   │   ├── 11.3.2 — Structure Padding and Size
│   │   ├── 11.3.3 — Member Offsets with offsetof
│   │   ├── 11.3.4 — Flexible Array Members
│   │   └── 11.3.5 — Bit-Fields and Implementation-Defined Layout
│   ├── Lesson 11.4 — Unions and Shared Storage
│   │   ├── 11.4.1 — Union Declaration and Initialization
│   │   ├── 11.4.2 — Overlapping Member Storage
│   │   ├── 11.4.3 — Union Size and Alignment
│   │   ├── 11.4.4 — Reading Different Members and Representation Limits
│   │   └── 11.4.5 — Tagged Unions and Variant Data
│   └── Lesson 11.5 — Enumerations and Type Aliases
│       ├── 11.5.1 — Declaring Enumeration Types
│       ├── 11.5.2 — Enumerator Values and Explicit Assignments
│       ├── 11.5.3 — Modeling States and Named Constants
│       ├── 11.5.4 — Creating Type Aliases with typedef
│       └── 11.5.5 — Designing Readable Domain-Specific Types
│
├── 12. Linear Data Structures in C
│   ├── Lesson 12.1 — Dynamic Array Implementation
│   │   ├── 12.1.1 — Dynamic Array Structure and Invariants
│   │   ├── 12.1.2 — Initialization and Capacity Allocation
│   │   ├── 12.1.3 — Append, Insert and Remove Operations
│   │   ├── 12.1.4 — Capacity Growth and Amortized Complexity
│   │   └── 12.1.5 — Dynamic Array Destruction and Failure Handling
│   ├── Lesson 12.2 — Singly Linked Lists
│   │   ├── 12.2.1 — Nodes, Data and Next Pointers
│   │   ├── 12.2.2 — Head and Tail References
│   │   ├── 12.2.3 — Node Insertion and Removal
│   │   ├── 12.2.4 — Traversal, Search and Reversal
│   │   └── 12.2.5 — Node Ownership and List Cleanup
│   ├── Lesson 12.3 — Doubly Linked and Circular Lists
│   │   ├── 12.3.1 — Previous and Next Pointer Relationships
│   │   ├── 12.3.2 — Bidirectional Traversal
│   │   ├── 12.3.3 — Insertion and Removal Invariants
│   │   ├── 12.3.4 — Circular Linked List Structures
│   │   └── 12.3.5 — Sentinel Nodes and Boundary Handling
│   ├── Lesson 12.4 — Stack Implementations
│   │   ├── 12.4.1 — Last-In-First-Out Behavior
│   │   ├── 12.4.2 — Array-Based Stacks
│   │   ├── 12.4.3 — Linked List-Based Stacks
│   │   ├── 12.4.4 — Push, Pop and Peek Operations
│   │   └── 12.4.5 — Empty Stack and Capacity Error Handling
│   └── Lesson 12.5 — Queue and Ring Buffer Implementations
│       ├── 12.5.1 — First-In-First-Out Behavior
│       ├── 12.5.2 — Linked Queue Structures
│       ├── 12.5.3 — Circular Array Queues
│       ├── 12.5.4 — Double-Ended Queues
│       └── 12.5.5 — Ring Buffer Indexing and Capacity Management
│
├── 13. Nonlinear Data Structures and Generic Algorithms
│   ├── Lesson 13.1 — Binary Trees and Search Trees
│   │   ├── 13.1.1 — Tree Nodes and Parent-Child Relationships
│   │   ├── 13.1.2 — Recursive and Iterative Tree Traversal
│   │   ├── 13.1.3 — Binary Search Tree Ordering
│   │   ├── 13.1.4 — Tree Insertion, Search and Deletion
│   │   └── 13.1.5 — Tree Height, Balance and Node Cleanup
│   ├── Lesson 13.2 — Hash Tables
│   │   ├── 13.2.1 — Hash Functions and Bucket Indexing
│   │   ├── 13.2.2 — Separate Chaining
│   │   ├── 13.2.3 — Open Addressing
│   │   ├── 13.2.4 — Load Factor, Resizing and Rehashing
│   │   └── 13.2.5 — Key Equality and Memory Ownership
│   ├── Lesson 13.3 — Binary Heaps and Priority Queues
│   │   ├── 13.3.1 — Complete Binary Tree Representation
│   │   ├── 13.3.2 — Min-Heap and Max-Heap Properties
│   │   ├── 13.3.3 — Heap Insertion and Upward Adjustment
│   │   ├── 13.3.4 — Root Removal and Downward Adjustment
│   │   └── 13.3.5 — Heap Construction and Priority Queue Operations
│   ├── Lesson 13.4 — Graph Representation and Traversal
│   │   ├── 13.4.1 — Vertices and Edges
│   │   ├── 13.4.2 — Adjacency Matrix Representation
│   │   ├── 13.4.3 — Adjacency List Representation
│   │   ├── 13.4.4 — Breadth-First and Depth-First Traversal
│   │   └── 13.4.5 — Visited-State Management and Graph Cleanup
│   └── Lesson 13.5 — Generic Algorithms and Collection Interfaces
│       ├── 13.5.1 — Type-Erased Data with Void Pointers
│       ├── 13.5.2 — Comparison and Cleanup Callbacks
│       ├── 13.5.3 — Generic Sorting with qsort
│       ├── 13.5.4 — Generic Searching with bsearch
│       └── 13.5.5 — Generic Container Contracts and Type Safety
│
├── 14. Preprocessor, Headers and Modular Architecture
│   ├── Lesson 14.1 — C Preprocessor Fundamentals
│   │   ├── 14.1.1 — Preprocessing Translation Phases
│   │   ├── 14.1.2 — Header Inclusion with include
│   │   ├── 14.1.3 — Object-Like Macros
│   │   ├── 14.1.4 — Function-Like Macros
│   │   └── 14.1.5 — Macro Expansion and undef
│   ├── Lesson 14.2 — Advanced Macro Techniques
│   │   ├── 14.2.1 — Macro Parameter Substitution
│   │   ├── 14.2.2 — Stringification
│   │   ├── 14.2.3 — Token Pasting
│   │   ├── 14.2.4 — Variadic Macros
│   │   └── 14.2.5 — Parenthesization and Repeated Evaluation Pitfalls
│   ├── Lesson 14.3 — Conditional Compilation
│   │   ├── 14.3.1 — if, elif, else and endif Directives
│   │   ├── 14.3.2 — ifdef and ifndef Directives
│   │   ├── 14.3.3 — The defined Operator
│   │   ├── 14.3.4 — Predefined Macros and Feature Detection
│   │   └── 14.3.5 — Debug, Release and Platform-Specific Configuration
│   ├── Lesson 14.4 — Header Files and Translation Units
│   │   ├── 14.4.1 — Declaration and Definition Separation
│   │   ├── 14.4.2 — Header Guards and Repeated Inclusion
│   │   ├── 14.4.3 — Translation Unit Boundaries
│   │   ├── 14.4.4 — Forward Declarations and Incomplete Types
│   │   └── 14.4.5 — Resolving Multiple Definitions and Missing Symbols
│   └── Lesson 14.5 — Modular C Library Design
│       ├── 14.5.1 — Public Interfaces and Private Implementation
│       ├── 14.5.2 — Opaque Structure Types
│       ├── 14.5.3 — Context Objects and Lifecycle Functions
│       ├── 14.5.4 — Dependency Boundaries and Naming Conventions
│       └── 14.5.5 — API Documentation and Compatibility Contracts
│
└── 15. Compilation, Linking and Low-Level Language Semantics
    ├── Lesson 15.1 — Compilation and Object File Internals
    │   ├── 15.1.1 — Lexical Analysis and Parsing
    │   ├── 15.1.2 — Abstract Syntax Trees and Semantic Analysis
    │   ├── 15.1.3 — Intermediate Representation and Code Generation
    │   ├── 15.1.4 — Object File Sections and Symbol Tables
    │   └── 15.1.5 — Inspecting Assembly and Object Files
    ├── Lesson 15.2 — Linking and Library Management
    │   ├── 15.2.1 — Symbol Resolution
    │   ├── 15.2.2 — Relocation and Address Assignment
    │   ├── 15.2.3 — Static Libraries and Archives
    │   ├── 15.2.4 — Shared Libraries and Dynamic Loading
    │   └── 15.2.5 — Linker Errors and Library Search Paths
    ├── Lesson 15.3 — Application Binary Interfaces
    │   ├── 15.3.1 — Calling Conventions
    │   ├── 15.3.2 — Argument Passing and Return Value Representation
    │   ├── 15.3.3 — Register Usage and Stack Alignment
    │   ├── 15.3.4 — Structure Layout and Binary Compatibility
    │   └── 15.3.5 — Interoperability and ABI Boundaries
    ├── Lesson 15.4 — C Abstract Machine and Behavioral Guarantees
    │   ├── 15.4.1 — Observable Behavior and the As-If Rule
    │   ├── 15.4.2 — Defined and Undefined Behavior
    │   ├── 15.4.3 — Unspecified and Implementation-Defined Behavior
    │   ├── 15.4.4 — Effective Types and Strict Aliasing
    │   └── 15.4.5 — Object Representation and Alignment Requirements
    └── Lesson 15.5 — Modern C Features and Portable Programming
        ├── 15.5.1 — Generic Selection with _Generic
        ├── 15.5.2 — Compound Literals and Designated Initializers
        ├── 15.5.3 — Static Assertions and Alignment Facilities
        ├── 15.5.4 — C11, C17 and C23 Language Evolution
        └── 15.5.5 — Compiler Extensions and Standard Compatibility
```

## Part 4 — Files, Systems Programming, Security and Production Engineering

```text
C Programming
├── 16. File Handling, Streams and Persistent Data
│   ├── Lesson 16.1 — File and Stream Fundamentals
│   │   ├── 16.1.1 — Files and Persistent Storage
│   │   ├── 16.1.2 — The FILE Type and Stream Handles
│   │   ├── 16.1.3 — Opening Files with fopen
│   │   ├── 16.1.4 — File Access Modes
│   │   └── 16.1.5 — Closing Files and Checking Errors
│   ├── Lesson 16.2 — Text File Input and Output
│   │   ├── 16.2.1 — Reading and Writing Characters
│   │   ├── 16.2.2 — Reading and Writing Lines
│   │   ├── 16.2.3 — Formatted File Input and Output
│   │   ├── 16.2.4 — End-of-File and Read Error Detection
│   │   └── 16.2.5 — Processing Text Records Safely
│   ├── Lesson 16.3 — Binary Files and Random Access
│   │   ├── 16.3.1 — Text versus Binary Streams
│   │   ├── 16.3.2 — Reading Binary Data with fread
│   │   ├── 16.3.3 — Writing Binary Data with fwrite
│   │   ├── 16.3.4 — File Positioning with fseek and ftell
│   │   └── 16.3.5 — Partial Reads, Writes and Large File Considerations
│   ├── Lesson 16.4 — Buffering and File Lifecycle Management
│   │   ├── 16.4.1 — Fully Buffered and Line-Buffered Streams
│   │   ├── 16.4.2 — Unbuffered I/O
│   │   ├── 16.4.3 — Stream Configuration with setvbuf
│   │   ├── 16.4.4 — Flushing Output and Persistence Guarantees
│   │   └── 16.4.5 — Temporary Files, Renaming and Removal
│   └── Lesson 16.5 — Portable Data Serialization
│       ├── 16.5.1 — Converting In-Memory Objects to Stored Data
│       ├── 16.5.2 — Byte Order and Endianness
│       ├── 16.5.3 — Structure Padding and Raw Serialization Risks
│       ├── 16.5.4 — Explicit Binary Record Formats
│       └── 16.5.5 — Format Validation, Versioning and Error Recovery
│
├── 17. C Standard Library and General-Purpose Utilities
│   ├── Lesson 17.1 — Mathematical and Numeric Utilities
│   │   ├── 17.1.1 — Mathematical Functions with math.h
│   │   ├── 17.1.2 — Rounding and Absolute Value Functions
│   │   ├── 17.1.3 — Exponents, Logarithms and Trigonometry
│   │   ├── 17.1.4 — Floating-Point Classification and Math Errors
│   │   └── 17.1.5 — Complex Arithmetic and Implementation Support
│   ├── Lesson 17.2 — Random Numbers and Numeric Conversions
│   │   ├── 17.2.1 — Pseudorandom Number Generation
│   │   ├── 17.2.2 — Seeding and Reproducibility
│   │   ├── 17.2.3 — Range Mapping and Modulo Bias
│   │   ├── 17.2.4 — Randomness Limitations and Secure Alternatives
│   │   └── 17.2.5 — Checked Numeric Conversion Functions
│   ├── Lesson 17.3 — Date, Time and Localization
│   │   ├── 17.3.1 — Calendar Time and time_t
│   │   ├── 17.3.2 — Broken-Down Time with struct tm
│   │   ├── 17.3.3 — Local and UTC Time Conversion
│   │   ├── 17.3.4 — Time Formatting and Elapsed Time Measurement
│   │   └── 17.3.5 — Locales, Numeric Formatting and Thread Safety
│   ├── Lesson 17.4 — Program Arguments and Environment Utilities
│   │   ├── 17.4.1 — Command-Line Arguments with argc and argv
│   │   ├── 17.4.2 — Parsing Command-Line Options
│   │   ├── 17.4.3 — Reading Environment Variables
│   │   ├── 17.4.4 — Exit Status and Program Termination
│   │   └── 17.4.5 — Cleanup Registration with atexit
│   └── Lesson 17.5 — Error Reporting and Recovery Utilities
│       ├── 17.5.1 — Function Return Codes
│       ├── 17.5.2 — errno and Error Reporting Contracts
│       ├── 17.5.3 — Human-Readable Errors with perror and strerror
│       ├── 17.5.4 — Assertions and Runtime Validation
│       └── 17.5.5 — Nonlocal Jumps with setjmp and longjmp
│
├── 18. Systems Programming, Networking and Concurrency
│   ├── Lesson 18.1 — Operating System Interfaces
│   │   ├── 18.1.1 — User Space and Kernel Space
│   │   ├── 18.1.2 — System Calls and Library Wrappers
│   │   ├── 18.1.3 — POSIX File Descriptors
│   │   ├── 18.1.4 — Low-Level File Operations and Partial I/O
│   │   └── 18.1.5 — Standard C versus Platform-Specific APIs
│   ├── Lesson 18.2 — Processes and Interprocess Communication
│   │   ├── 18.2.1 — Process Address Spaces and Resource Isolation
│   │   ├── 18.2.2 — POSIX Process Creation and Execution
│   │   ├── 18.2.3 — Waiting for Child Processes
│   │   ├── 18.2.4 — Pipes and Shared Memory
│   │   └── 18.2.5 — Signals and Async-Signal-Safe Operations
│   ├── Lesson 18.3 — Network Programming with Sockets
│   │   ├── 18.3.1 — IP Addresses, Ports and Network Endpoints
│   │   ├── 18.3.2 — TCP and UDP Communication
│   │   ├── 18.3.3 — Client and Server Socket Operations
│   │   ├── 18.3.4 — Byte Streams, Message Framing and Network Byte Order
│   │   └── 18.3.5 — Socket Timeouts, Errors and Platform Differences
│   ├── Lesson 18.4 — Multithreading and Synchronization
│   │   ├── 18.4.1 — Processes, Threads and Shared Memory
│   │   ├── 18.4.2 — C Thread APIs and POSIX Threads
│   │   ├── 18.4.3 — Thread Creation, Joining and Lifecycle
│   │   ├── 18.4.4 — Mutexes and Condition Variables
│   │   └── 18.4.5 — Race Conditions, Deadlocks and Lock Ordering
│   └── Lesson 18.5 — C Memory Model and Atomic Operations
│       ├── 18.5.1 — Concurrent Access and Data Races
│       ├── 18.5.2 — Atomic Types and stdatomic.h
│       ├── 18.5.3 — Atomic Loads, Stores and Read-Modify-Write Operations
│       ├── 18.5.4 — Memory Ordering and Happens-Before Relationships
│       └── 18.5.5 — Lock-Free Guarantees and volatile Limitations
│
├── 19. Debugging, Testing and Secure C Programming
│   ├── Lesson 19.1 — Debugging C Programs
│   │   ├── 19.1.1 — Reproducing Program Defects
│   │   ├── 19.1.2 — Compiler Debug Symbols
│   │   ├── 19.1.3 — Debugging with GDB and LLDB
│   │   ├── 19.1.4 — Breakpoints, Watchpoints and Step Execution
│   │   └── 19.1.5 — Stack Traces, Memory Inspection and Crash Analysis
│   ├── Lesson 19.2 — Memory Diagnostics and Runtime Sanitizers
│   │   ├── 19.2.1 — AddressSanitizer
│   │   ├── 19.2.2 — UndefinedBehaviorSanitizer
│   │   ├── 19.2.3 — ThreadSanitizer
│   │   ├── 19.2.4 — MemorySanitizer and Valgrind
│   │   └── 19.2.5 — Interpreting Diagnostic Reports and Verifying Fixes
│   ├── Lesson 19.3 — Software Testing and Static Analysis
│   │   ├── 19.3.1 — Unit Tests and Assertion-Based Test Cases
│   │   ├── 19.3.2 — Testing Boundary Conditions and Error Paths
│   │   ├── 19.3.3 — Test Fixtures and Dependency Isolation
│   │   ├── 19.3.4 — Code Coverage and Fuzz Testing
│   │   └── 19.3.5 — Compiler Warnings and Static Analysis Tools
│   ├── Lesson 19.4 — Secure Memory and Input Handling
│   │   ├── 19.4.1 — Stack and Heap Buffer Overflow Prevention
│   │   ├── 19.4.2 — Integer Overflow and Allocation Size Validation
│   │   ├── 19.4.3 — Format String Safety
│   │   ├── 19.4.4 — Use-After-Free and Pointer Lifetime Protection
│   │   └── 19.4.5 — Validating Untrusted Data and Resource Limits
│   └── Lesson 19.5 — Secure Systems and Defensive Programming
│       ├── 19.5.1 — Trust Boundaries and Least Privilege
│       ├── 19.5.2 — Safe Filesystem and Temporary File Handling
│       ├── 19.5.3 — Preventing Command Injection
│       ├── 19.5.4 — Compiler and Operating System Hardening
│       └── 19.5.5 — CERT C Guidelines and Security Review
│
└── 20. Production C and Systems Engineering
    ├── Lesson 20.1 — Build Systems and Project Organization
    │   ├── 20.1.1 — Source, Header, Test and Build Directories
    │   ├── 20.1.2 — Compiler and Linker Flags
    │   ├── 20.1.3 — Makefiles, Targets and Dependencies
    │   ├── 20.1.4 — CMake and Cross-Platform Build Configuration
    │   └── 20.1.5 — Dependency Tracking and Reproducible Builds
    ├── Lesson 20.2 — Performance Measurement and Optimization
    │   ├── 20.2.1 — Benchmarking and Profiling Fundamentals
    │   ├── 20.2.2 — Algorithmic Bottlenecks and Memory Access Patterns
    │   ├── 20.2.3 — CPU Caches, Locality and Data Layout
    │   ├── 20.2.4 — Compiler Optimization Levels and Vectorization
    │   └── 20.2.5 — Custom Allocators, Memory Pools and Measured Trade-offs
    ├── Lesson 20.3 — Embedded and Hardware-Oriented C
    │   ├── 20.3.1 — Hosted and Freestanding C Environments
    │   ├── 20.3.2 — Cross-Compilation and Target Architectures
    │   ├── 20.3.3 — Memory-Mapped I/O and volatile Access
    │   ├── 20.3.4 — Interrupt Handling and Platform-Specific Constraints
    │   └── 20.3.5 — Resource-Constrained Design and MISRA C Principles
    ├── Lesson 20.4 — Library Engineering and Production Reliability
    │   ├── 20.4.1 — Public API and ABI Stability
    │   ├── 20.4.2 — Resource Ownership and Cleanup Architecture
    │   ├── 20.4.3 — Logging, Diagnostics and Error Propagation
    │   ├── 20.4.4 — Thread Safety, Reentrancy and Portability
    │   └── 20.4.5 — Library Versioning, Distribution and Release Validation
    └── Lesson 20.5 — End-to-End C Application Development
        ├── 20.5.1 — Requirements and Data Representation Design
        ├── 20.5.2 — Implementing Modular Functions and Data Structures
        ├── 20.5.3 — Integrating File, Memory and System Resources
        ├── 20.5.4 — Automated Testing, Profiling and Security Review
        └── 20.5.5 — Building, Packaging and Production Readiness
```

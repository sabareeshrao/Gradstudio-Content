# C++ — Syllabus

**AST-style hierarchical knowledge tree | Independent curriculum | Beginner to advanced**

**Status:** Complete — all six parts.

- Sections: 36
- Lessons: 180
- Sublessons: 900

| Part | Sections | Lessons |
|---|---|---:|
| 1 — C++ Programming Foundations | 01–06 | 30 |
| 2 — Pointers, Memory and Object-Oriented Programming | 07–12 | 30 |
| 3 — Advanced Object Semantics, Templates and Generic Programming | 13–18 | 30 |
| 4 — STL, Algorithms, Ranges and Standard Library | 19–24 | 30 |
| 5 — Modern C++, Concurrency and Systems Programming | 25–30 | 30 |
| 6 — Build Systems, Diagnostics, Security and Production Engineering | 31–36 | 30 |
| Total | 36 | 180 |

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent lesson group, in tree order.
- Do not skip, merge, split or renumber lesson IDs.
- Treat C++ as an independent curriculum.
- Distinguish version-dependent features, compiler-specific implementations and platform-specific APIs from portable standard C++.

## Part 1 — C++ Programming Foundations

```text
C++
├── 01. C++ and Programming Foundations
│   ├── Lesson 1.1 — Introduction to Programming
│   │   ├── 1.1.1 — Programs and Instructions
│   │   ├── 1.1.2 — Input, Processing and Output
│   │   ├── 1.1.3 — Algorithms and Problem Decomposition
│   │   ├── 1.1.4 — Sequential Program Execution
│   │   └── 1.1.5 — Source Code and Machine Instructions
│   ├── Lesson 1.2 — Introduction to C++
│   │   ├── 1.2.1 — What Is C++?
│   │   ├── 1.2.2 — C++ Language Characteristics
│   │   ├── 1.2.3 — Procedural, Object-Oriented and Generic Programming
│   │   ├── 1.2.4 — C++ Application Areas
│   │   └── 1.2.5 — Language Standards and the Standard Library
│   ├── Lesson 1.3 — C++ Development Environment
│   │   ├── 1.3.1 — Compilers and Development Toolchains
│   │   ├── 1.3.2 — GCC, Clang and MSVC
│   │   ├── 1.3.3 — Installing a C++ Development Environment
│   │   ├── 1.3.4 — Editors, IDEs and Terminal Environments
│   │   └── 1.3.5 — Compiler Versions and Language Standard Selection
│   ├── Lesson 1.4 — Compilation and Program Execution
│   │   ├── 1.4.1 — C++ Source and Header Files
│   │   ├── 1.4.2 — Preprocessing Source Code
│   │   ├── 1.4.3 — Compilation and Assembly
│   │   ├── 1.4.4 — Object Files and Linking
│   │   └── 1.4.5 — Executable Files and Program Launch
│   └── Lesson 1.5 — C++ Program Structure and Syntax
│       ├── 1.5.1 — Header Inclusion
│       ├── 1.5.2 — The main Function
│       ├── 1.5.3 — Statements, Expressions and Code Blocks
│       ├── 1.5.4 — Keywords, Identifiers and Comments
│       └── 1.5.5 — Compiler Diagnostics and Coding Conventions
│
├── 02. Variables, Data Types and Type Conversions
│   ├── Lesson 2.1 — Variables and Initialization
│   │   ├── 2.1.1 — Variables and Named Objects
│   │   ├── 2.1.2 — Declarations and Definitions
│   │   ├── 2.1.3 — Copy Initialization
│   │   ├── 2.1.4 — Direct and List Initialization
│   │   └── 2.1.5 — Default and Value Initialization
│   ├── Lesson 2.2 — Fundamental Data Types
│   │   ├── 2.2.1 — Integral Data Types
│   │   ├── 2.2.2 — Signed and Unsigned Integers
│   │   ├── 2.2.3 — Floating-Point Data Types
│   │   ├── 2.2.4 — Boolean and Character Types
│   │   └── 2.2.5 — void and std::nullptr_t
│   ├── Lesson 2.3 — Numeric Representation and Type Properties
│   │   ├── 2.3.1 — Binary and Hexadecimal Representation
│   │   ├── 2.3.2 — Object Sizes with sizeof
│   │   ├── 2.3.3 — Fixed-Width Integer Types
│   │   ├── 2.3.4 — Numeric Limits and Floating-Point Precision
│   │   └── 2.3.5 — Platform-Dependent Type Characteristics
│   ├── Lesson 2.4 — Constants, Literals and Type Deduction
│   │   ├── 2.4.1 — Numeric and Character Literals
│   │   ├── 2.4.2 — Literal Suffixes and Digit Separators
│   │   ├── 2.4.3 — Constants with const and constexpr
│   │   ├── 2.4.4 — Type Deduction with auto
│   │   └── 2.4.5 — Type Inspection with decltype
│   └── Lesson 2.5 — Type Conversions and Casting
│       ├── 2.5.1 — Implicit Type Conversions
│       ├── 2.5.2 — Integral Promotions
│       ├── 2.5.3 — Usual Arithmetic Conversions
│       ├── 2.5.4 — Explicit Numeric Conversion with static_cast
│       └── 2.5.5 — Narrowing Conversions and Data Loss
│
├── 03. Operators and Expression Evaluation
│   ├── Lesson 3.1 — Arithmetic Operators
│   │   ├── 3.1.1 — Addition and Subtraction
│   │   ├── 3.1.2 — Multiplication and Division
│   │   ├── 3.1.3 — Integer and Floating-Point Division
│   │   ├── 3.1.4 — Remainder Operations
│   │   └── 3.1.5 — Numeric Expression Evaluation
│   ├── Lesson 3.2 — Assignment and Unary Operators
│   │   ├── 3.2.1 — Simple Assignment
│   │   ├── 3.2.2 — Compound Assignment Operators
│   │   ├── 3.2.3 — Increment and Decrement
│   │   ├── 3.2.4 — Prefix and Postfix Evaluation
│   │   └── 3.2.5 — Unary Positive and Negative Operators
│   ├── Lesson 3.3 — Comparison and Logical Operators
│   │   ├── 3.3.1 — Equality and Inequality
│   │   ├── 3.3.2 — Relational Comparisons
│   │   ├── 3.3.3 — Logical AND, OR and NOT
│   │   ├── 3.3.4 — Short-Circuit Evaluation
│   │   └── 3.3.5 — Boolean Expression Construction
│   ├── Lesson 3.4 — Bitwise Operators
│   │   ├── 3.4.1 — Binary Number Representation
│   │   ├── 3.4.2 — Bitwise AND, OR, XOR and NOT
│   │   ├── 3.4.3 — Left and Right Shifts
│   │   ├── 3.4.4 — Setting, Clearing and Testing Bits
│   │   └── 3.4.5 — Bit Masks and Shift Safety
│   └── Lesson 3.5 — Expression Semantics and Numeric Safety
│       ├── 3.5.1 — Operator Precedence and Associativity
│       ├── 3.5.2 — Conditional and Comma Expressions
│       ├── 3.5.3 — Evaluation Order and Sequencing
│       ├── 3.5.4 — Signed Overflow and Unsigned Wraparound
│       └── 3.5.5 — Safe Numeric Computation
│
├── 04. Console I/O and Control Flow
│   ├── Lesson 4.1 — Console Output and Formatting
│   │   ├── 4.1.1 — Standard Output with std::cout
│   │   ├── 4.1.2 — Stream Insertion Operators
│   │   ├── 4.1.3 — Newlines and Stream Flushing
│   │   ├── 4.1.4 — Formatting with Stream Manipulators
│   │   └── 4.1.5 — Standard Error and Diagnostic Output
│   ├── Lesson 4.2 — Console Input and Validation
│   │   ├── 4.2.1 — Standard Input with std::cin
│   │   ├── 4.2.2 — Stream Extraction Operators
│   │   ├── 4.2.3 — Reading Complete Lines
│   │   ├── 4.2.4 — Stream Failure States and Recovery
│   │   └── 4.2.5 — Input Parsing and Validation
│   ├── Lesson 4.3 — Conditional Statements
│   │   ├── 4.3.1 — The if Statement
│   │   ├── 4.3.2 — The else Clause
│   │   ├── 4.3.3 — The else-if Chain
│   │   ├── 4.3.4 — Nested Conditional Statements
│   │   └── 4.3.5 — Conditional Initialization and Scope
│   ├── Lesson 4.4 — Switch Statements
│   │   ├── 4.4.1 — Switch Statement Structure
│   │   ├── 4.4.2 — Case Labels and Constant Expressions
│   │   ├── 4.4.3 — Break and Fall-Through
│   │   ├── 4.4.4 — Default Cases and fallthrough Attributes
│   │   └── 4.4.5 — Switch-Based Decision Design
│   └── Lesson 4.5 — Loop Statements and Iterative Patterns
│       ├── 4.5.1 — While and Do-While Loops
│       ├── 4.5.2 — Traditional For Loops
│       ├── 4.5.3 — Break, Continue and Nested Loops
│       ├── 4.5.4 — Counters, Accumulators and Sentinels
│       └── 4.5.5 — Loop Boundaries and Termination Errors
│
├── 05. Functions and Modular Programming
│   ├── Lesson 5.1 — Function Fundamentals
│   │   ├── 5.1.1 — Reusable Blocks of Behavior
│   │   ├── 5.1.2 — Function Declarations
│   │   ├── 5.1.3 — Function Definitions and Calls
│   │   ├── 5.1.4 — Parameters and Arguments
│   │   └── 5.1.5 — Return Types and void Functions
│   ├── Lesson 5.2 — Function Parameters and References
│   │   ├── 5.2.1 — Pass-by-Value Semantics
│   │   ├── 5.2.2 — Lvalue Reference Parameters
│   │   ├── 5.2.3 — Const Reference Parameters
│   │   ├── 5.2.4 — Output Parameters
│   │   └── 5.2.5 — Selecting Parameter-Passing Strategies
│   ├── Lesson 5.3 — Function Overloading and Default Arguments
│   │   ├── 5.3.1 — Function Signatures
│   │   ├── 5.3.2 — Overloading by Parameter Type
│   │   ├── 5.3.3 — Overloading by Parameter Count
│   │   ├── 5.3.4 — Default Function Arguments
│   │   └── 5.3.5 — Overload Resolution and Ambiguity
│   ├── Lesson 5.4 — Scope, Namespaces and Storage Duration
│   │   ├── 5.4.1 — Local and Global Scope
│   │   ├── 5.4.2 — Name Shadowing and Name Lookup
│   │   ├── 5.4.3 — Namespace Declarations and Qualified Names
│   │   ├── 5.4.4 — Automatic, Static and Thread Storage Duration
│   │   └── 5.4.5 — Static Local Variables and Linkage
│   └── Lesson 5.5 — Recursion and Function Design
│       ├── 5.5.1 — Recursive Function Calls
│       ├── 5.5.2 — Base Cases and Recursive Progress
│       ├── 5.5.3 — Call Stack and Function Execution
│       ├── 5.5.4 — Recursive versus Iterative Solutions
│       └── 5.5.5 — Function Contracts and Problem Decomposition
│
└── 06. Arrays, Strings and Sequence Foundations
    ├── Lesson 6.1 — Built-in Arrays
    │   ├── 6.1.1 — Array Declaration and Initialization
    │   ├── 6.1.2 — Contiguous Element Storage
    │   ├── 6.1.3 — Element Indexing and Modification
    │   ├── 6.1.4 — Array Traversal and Range-Based For Loops
    │   └── 6.1.5 — Array Bounds and Size Limitations
    ├── Lesson 6.2 — Multidimensional Arrays
    │   ├── 6.2.1 — Two-Dimensional Array Declarations
    │   ├── 6.2.2 — Nested Array Initialization
    │   ├── 6.2.3 — Row-Major Memory Layout
    │   ├── 6.2.4 — Row and Column Traversal
    │   └── 6.2.5 — Matrix-Based Computation
    ├── Lesson 6.3 — Character Arrays and C-Style Strings
    │   ├── 6.3.1 — Character Representation
    │   ├── 6.3.2 — Null-Terminated Character Sequences
    │   ├── 6.3.3 — Character Array Initialization
    │   ├── 6.3.4 — String Length versus Buffer Capacity
    │   └── 6.3.5 — C-Style String Interoperability and Safety
    ├── Lesson 6.4 — Standard String Fundamentals
    │   ├── 6.4.1 — Creating std::string Objects
    │   ├── 6.4.2 — String Length, Capacity and Indexing
    │   ├── 6.4.3 — String Concatenation and Comparison
    │   ├── 6.4.4 — Searching, Extracting and Replacing Text
    │   └── 6.4.5 — String Input and Text Transformation
    └── Lesson 6.5 — Standard Array and Vector Foundations
        ├── 6.5.1 — Fixed-Size Sequences with std::array
        ├── 6.5.2 — Dynamic Sequences with std::vector
        ├── 6.5.3 — Adding, Accessing and Removing Elements
        ├── 6.5.4 — Bounds-Checked versus Unchecked Access
        └── 6.5.5 — Choosing Appropriate Sequence Representations
```

## Part 2 — Pointers, Memory and Object-Oriented Programming

```text
C++
├── 07. Pointers, References and Object Lifetimes
│   ├── Lesson 7.1 — Pointer Fundamentals
│   │   ├── 7.1.1 — Objects and Memory Addresses
│   │   ├── 7.1.2 — The Address-of Operator
│   │   ├── 7.1.3 — Pointer Declaration and Initialization
│   │   ├── 7.1.4 — Pointer Dereferencing
│   │   └── 7.1.5 — Null Pointers and nullptr
│   ├── Lesson 7.2 — References and Aliasing
│   │   ├── 7.2.1 — Reference Declarations
│   │   ├── 7.2.2 — Reference Binding and Initialization
│   │   ├── 7.2.3 — Modifying Objects through References
│   │   ├── 7.2.4 — Const References and Temporary Objects
│   │   └── 7.2.5 — References versus Pointers
│   ├── Lesson 7.3 — Pointer Arithmetic and Array Relationships
│   │   ├── 7.3.1 — Pointer Addition and Subtraction
│   │   ├── 7.3.2 — Array-to-Pointer Conversion
│   │   ├── 7.3.3 — Pointer-Based Element Access
│   │   ├── 7.3.4 — One-Past-the-End Pointers
│   │   └── 7.3.5 — Valid Pointer Ranges and Comparisons
│   ├── Lesson 7.4 — Advanced Pointer Types and Qualifiers
│   │   ├── 7.4.1 — Pointers to Pointers
│   │   ├── 7.4.2 — Arrays of Pointers and Pointers to Arrays
│   │   ├── 7.4.3 — Pointers to const and Constant Pointers
│   │   ├── 7.4.4 — Void Pointers and Object Pointer Conversion
│   │   └── 7.4.5 — Function Pointers and Callbacks
│   └── Lesson 7.5 — Object Lifetime and Pointer Safety
│       ├── 7.5.1 — Object Creation and Destruction
│       ├── 7.5.2 — Storage Duration versus Object Lifetime
│       ├── 7.5.3 — Temporary Object Lifetime Extension
│       ├── 7.5.4 — Dangling Pointers and References
│       └── 7.5.5 — Ownership and Non-Owning Access
│
├── 08. Dynamic Memory Management and RAII
│   ├── Lesson 8.1 — Program Memory Organization
│   │   ├── 8.1.1 — Code and Static Data Regions
│   │   ├── 8.1.2 — Automatic Storage and Typical Stack Allocation
│   │   ├── 8.1.3 — Dynamic Storage and Heap Allocation
│   │   ├── 8.1.4 — Thread-Local Storage
│   │   └── 8.1.5 — Memory Allocation and Object Construction
│   ├── Lesson 8.2 — Dynamic Allocation with new and delete
│   │   ├── 8.2.1 — Allocating Individual Objects
│   │   ├── 8.2.2 — Allocating Dynamic Arrays
│   │   ├── 8.2.3 — Object Destruction and Memory Deallocation
│   │   ├── 8.2.4 — Matching Allocation and Deallocation Forms
│   │   └── 8.2.5 — Allocation Failure and std::bad_alloc
│   ├── Lesson 8.3 — Resource Acquisition Is Initialization
│   │   ├── 8.3.1 — Resource Ownership and Scope
│   │   ├── 8.3.2 — Acquiring Resources during Construction
│   │   ├── 8.3.3 — Releasing Resources during Destruction
│   │   ├── 8.3.4 — Automatic Cleanup during Stack Unwinding
│   │   └── 8.3.5 — Applying RAII to Memory, Files and Locks
│   ├── Lesson 8.4 — Smart Pointers and Ownership Models
│   │   ├── 8.4.1 — Exclusive Ownership with std::unique_ptr
│   │   ├── 8.4.2 — Shared Ownership with std::shared_ptr
│   │   ├── 8.4.3 — Non-Owning Observation with std::weak_ptr
│   │   ├── 8.4.4 — make_unique and make_shared
│   │   └── 8.4.5 — Custom Deleters and Ownership Selection
│   └── Lesson 8.5 — Memory Errors and Resource Safety
│       ├── 8.5.1 — Memory Leaks
│       ├── 8.5.2 — Use-After-Free and Double Deletion
│       ├── 8.5.3 — Out-of-Bounds Memory Access
│       ├── 8.5.4 — Shared Ownership Cycles
│       └── 8.5.5 — Resource-Safe Interface Design
│
├── 09. Classes, Objects and Constructors
│   ├── Lesson 9.1 — Object-Oriented Programming Foundations
│   │   ├── 9.1.1 — Object State and Behavior
│   │   ├── 9.1.2 — Class Declarations
│   │   ├── 9.1.3 — Creating Class Instances
│   │   ├── 9.1.4 — Data Members and Member Functions
│   │   └── 9.1.5 — Classes versus Structures
│   ├── Lesson 9.2 — Member Functions and Object Access
│   │   ├── 9.2.1 — Defining Member Functions
│   │   ├── 9.2.2 — Member Access with Dot and Arrow Operators
│   │   ├── 9.2.3 — The this Pointer
│   │   ├── 9.2.4 — Const-Qualified Member Functions
│   │   └── 9.2.5 — Member Function Overloading
│   ├── Lesson 9.3 — Constructors and Initialization
│   │   ├── 9.3.1 — Constructor Declaration and Invocation
│   │   ├── 9.3.2 — Default and Parameterized Constructors
│   │   ├── 9.3.3 — Member Initializer Lists
│   │   ├── 9.3.4 — Delegating Constructors
│   │   └── 9.3.5 — Member Initialization Order
│   ├── Lesson 9.4 — Destructors and Resource Cleanup
│   │   ├── 9.4.1 — Destructor Declaration
│   │   ├── 9.4.2 — Automatic Destructor Invocation
│   │   ├── 9.4.3 — Member Destruction Order
│   │   ├── 9.4.4 — Resource Release in Destructors
│   │   └── 9.4.5 — Destructor Exception Safety
│   └── Lesson 9.5 — Static Members and Class-Level Behavior
│       ├── 9.5.1 — Static Data Members
│       ├── 9.5.2 — Static Member Functions
│       ├── 9.5.3 — Inline Static Members
│       ├── 9.5.4 — Class-Level Constants
│       └── 9.5.5 — Shared State and Initialization Risks
│
├── 10. Encapsulation, Composition and User-Defined Types
│   ├── Lesson 10.1 — Access Control and Encapsulation
│   │   ├── 10.1.1 — Public Members
│   │   ├── 10.1.2 — Private Members
│   │   ├── 10.1.3 — Protected Members
│   │   ├── 10.1.4 — Friend Functions and Friend Classes
│   │   └── 10.1.5 — Maintaining Class Invariants
│   ├── Lesson 10.2 — Object Relationships and Composition
│   │   ├── 10.2.1 — Association between Objects
│   │   ├── 10.2.2 — Aggregation and Non-Owning Relationships
│   │   ├── 10.2.3 — Composition and Resource Ownership
│   │   ├── 10.2.4 — Delegating Behavior
│   │   └── 10.2.5 — Modeling Related Domain Objects
│   ├── Lesson 10.3 — Enumerations and Type Aliases
│   │   ├── 10.3.1 — Unscoped Enumerations
│   │   ├── 10.3.2 — Scoped Enumerations with enum class
│   │   ├── 10.3.3 — Enumeration Underlying Types
│   │   ├── 10.3.4 — Type Aliases with using and typedef
│   │   └── 10.3.5 — Strongly Typed State Representation
│   ├── Lesson 10.4 — Unions and Structured Data Representation
│   │   ├── 10.4.1 — Union Declarations and Shared Storage
│   │   ├── 10.4.2 — Active Union Member Lifetimes
│   │   ├── 10.4.3 — Tagged Union Design
│   │   ├── 10.4.4 — Aggregate Types and Aggregate Initialization
│   │   └── 10.4.5 — Designated Initialization and Representation Safety
│   └── Lesson 10.5 — Class Interface and Value Object Design
│       ├── 10.5.1 — Separating Interfaces from Implementations
│       ├── 10.5.2 — Immutable and Logically Const Objects
│       ├── 10.5.3 — State Validation and Controlled Mutation
│       ├── 10.5.4 — Entity and Value Object Semantics
│       └── 10.5.5 — Designing Small and Cohesive Classes
│
├── 11. Inheritance and Runtime Polymorphism
│   ├── Lesson 11.1 — Class Inheritance
│   │   ├── 11.1.1 — Base and Derived Classes
│   │   ├── 11.1.2 — Public, Protected and Private Inheritance
│   │   ├── 11.1.3 — Inherited Members and Access Rules
│   │   ├── 11.1.4 — Base Class Initialization
│   │   └── 11.1.5 — Construction and Destruction in Class Hierarchies
│   ├── Lesson 11.2 — Virtual Functions and Dynamic Dispatch
│   │   ├── 11.2.1 — Static versus Dynamic Binding
│   │   ├── 11.2.2 — Declaring Virtual Functions
│   │   ├── 11.2.3 — Overriding with override
│   │   ├── 11.2.4 — Preventing Overrides with final
│   │   └── 11.2.5 — Polymorphism through Pointers and References
│   ├── Lesson 11.3 — Abstract Classes and Interfaces
│   │   ├── 11.3.1 — Pure Virtual Functions
│   │   ├── 11.3.2 — Abstract Base Classes
│   │   ├── 11.3.3 — Interface-Oriented Class Design
│   │   ├── 11.3.4 — Virtual Destructors
│   │   └── 11.3.5 — Concrete Implementations and Substitutability
│   ├── Lesson 11.4 — Multiple and Virtual Inheritance
│   │   ├── 11.4.1 — Multiple Base Classes
│   │   ├── 11.4.2 — Member Name Ambiguity
│   │   ├── 11.4.3 — Diamond Inheritance
│   │   ├── 11.4.4 — Virtual Base Classes
│   │   └── 11.4.5 — Initialization and Layout of Complex Hierarchies
│   └── Lesson 11.5 — Runtime Type Information and Casting
│       ├── 11.5.1 — Object Slicing
│       ├── 11.5.2 — Upcasting and Downcasting
│       ├── 11.5.3 — Runtime-Checked Casting with dynamic_cast
│       ├── 11.5.4 — Runtime Type Inspection with typeid
│       └── 11.5.5 — Composition versus Runtime Polymorphism
│
└── 12. Copy Semantics and Operator Overloading
    ├── Lesson 12.1 — Object Copying and Value Semantics
    │   ├── 12.1.1 — Copying Class Instances
    │   ├── 12.1.2 — Implicit Copy Constructors
    │   ├── 12.1.3 — User-Defined Copy Constructors
    │   ├── 12.1.4 — Memberwise versus Deep Copying
    │   └── 12.1.5 — Copying Resource-Owning Objects
    ├── Lesson 12.2 — Copy Assignment and Exception Safety
    │   ├── 12.2.1 — Copy Construction versus Copy Assignment
    │   ├── 12.2.2 — Defining Copy Assignment Operators
    │   ├── 12.2.3 — Self-Assignment Considerations
    │   ├── 12.2.4 — Copy-and-Swap Idiom
    │   └── 12.2.5 — Preserving Object Invariants during Assignment
    ├── Lesson 12.3 — Operator Overloading Fundamentals
    │   ├── 12.3.1 — Operator Function Declarations
    │   ├── 12.3.2 — Member and Non-Member Operator Functions
    │   ├── 12.3.3 — Arithmetic Operator Overloading
    │   ├── 12.3.4 — Unary and Compound Assignment Operators
    │   └── 12.3.5 — Operator Overloading Rules and Restrictions
    ├── Lesson 12.4 — Comparison and Stream Operators
    │   ├── 12.4.1 — Logical Equality with operator==
    │   ├── 12.4.2 — Relational Operator Design
    │   ├── 12.4.3 — Three-Way Comparison with operator<=>
    │   ├── 12.4.4 — Stream Insertion and Extraction Overloading
    │   └── 12.4.5 — Consistent Equality and Ordering Contracts
    └── Lesson 12.5 — Advanced Operators and Conversion Functions
        ├── 12.5.1 — Subscript and Function Call Operators
        ├── 12.5.2 — Pointer-Like Operators
        ├── 12.5.3 — Conversion Constructors
        ├── 12.5.4 — User-Defined Conversion Functions and explicit
        └── 12.5.5 — Predictable Operator and Conversion Design
```

## Part 3 — Advanced Object Semantics, Templates and Generic Programming

```text
C++
├── 13. Value Categories, Move Semantics and Perfect Forwarding
│   ├── Lesson 13.1 — C++ Value Categories
│   │   ├── 13.1.1 — Expressions and Value Categories
│   │   ├── 13.1.2 — Lvalues and Prvalues
│   │   ├── 13.1.3 — Xvalues and Expiring Objects
│   │   ├── 13.1.4 — Glvalues and Rvalues
│   │   └── 13.1.5 — Value Categories and Overload Resolution
│   ├── Lesson 13.2 — Rvalue References and Move Semantics
│   │   ├── 13.2.1 — Rvalue Reference Declarations
│   │   ├── 13.2.2 — Rvalue Reference Binding
│   │   ├── 13.2.3 — Value Category Conversion with std::move
│   │   ├── 13.2.4 — Resource Transfer versus Resource Copying
│   │   └── 13.2.5 — Valid but Unspecified Moved-From States
│   ├── Lesson 13.3 — Move Constructors and Move Assignment
│   │   ├── 13.3.1 — Defining Move Constructors
│   │   ├── 13.3.2 — Defining Move Assignment Operators
│   │   ├── 13.3.3 — Memberwise Resource Transfer
│   │   ├── 13.3.4 — noexcept and Move Operation Selection
│   │   └── 13.3.5 — Rule of Three, Rule of Five and Rule of Zero
│   ├── Lesson 13.4 — Copy Elision and Return Value Optimization
│   │   ├── 13.4.1 — Temporary Object Materialization
│   │   ├── 13.4.2 — Return Value Optimization
│   │   ├── 13.4.3 — Named Return Value Optimization
│   │   ├── 13.4.4 — Guaranteed Copy Elision
│   │   └── 13.4.5 — Returning Objects Efficiently
│   └── Lesson 13.5 — Forwarding References and Perfect Forwarding
│       ├── 13.5.1 — Reference Collapsing Rules
│       ├── 13.5.2 — Forwarding Reference Deduction
│       ├── 13.5.3 — Preserving Value Categories with std::forward
│       ├── 13.5.4 — Generic Wrapper and Factory Functions
│       └── 13.5.5 — Forwarding Pitfalls and Lifetime Constraints
│
├── 14. Exception Handling and Resource Safety
│   ├── Lesson 14.1 — Error and Exception Foundations
│   │   ├── 14.1.1 — Compilation, Runtime and Logical Errors
│   │   ├── 14.1.2 — Error Codes versus Exceptions
│   │   ├── 14.1.3 — Exception Objects
│   │   ├── 14.1.4 — The std::exception Hierarchy
│   │   └── 14.1.5 — Recoverable and Unrecoverable Failures
│   ├── Lesson 14.2 — Throwing and Catching Exceptions
│   │   ├── 14.2.1 — The throw Expression
│   │   ├── 14.2.2 — The try Block
│   │   ├── 14.2.3 — Exception Handlers with catch
│   │   ├── 14.2.4 — Handler Matching and Catch Order
│   │   └── 14.2.5 — Catching Exceptions by Reference
│   ├── Lesson 14.3 — Exception Propagation and Custom Exceptions
│   │   ├── 14.3.1 — Stack Unwinding
│   │   ├── 14.3.2 — Exception Propagation across Function Calls
│   │   ├── 14.3.3 — Rethrowing Active Exceptions
│   │   ├── 14.3.4 — Custom Exception Classes
│   │   └── 14.3.5 — Nested Exceptions and Context Preservation
│   ├── Lesson 14.4 — Exception Safety Guarantees
│   │   ├── 14.4.1 — Basic Exception Safety Guarantee
│   │   ├── 14.4.2 — Strong Exception Safety Guarantee
│   │   ├── 14.4.3 — No-Throw Guarantee
│   │   ├── 14.4.4 — Partial Construction and Automatic Cleanup
│   │   └── 14.4.5 — Transactional State Changes and Rollback
│   └── Lesson 14.5 — Exception Specifications and Error Boundaries
│       ├── 14.5.1 — The noexcept Specifier
│       ├── 14.5.2 — Conditional noexcept
│       ├── 14.5.3 — std::terminate and Unhandled Exceptions
│       ├── 14.5.4 — Exception Boundaries and Error Translation
│       └── 14.5.5 — Selecting Exceptions or Explicit Error Results
│
├── 15. Function Templates and Class Templates
│   ├── Lesson 15.1 — Generic Programming Foundations
│   │   ├── 15.1.1 — Type-Independent Algorithms
│   │   ├── 15.1.2 — Template Parameters
│   │   ├── 15.1.3 — Template Instantiation
│   │   ├── 15.1.4 — Compile-Time Code Generation
│   │   └── 15.1.5 — Generic versus Runtime Polymorphism
│   ├── Lesson 15.2 — Function Templates
│   │   ├── 15.2.1 — Declaring Function Templates
│   │   ├── 15.2.2 — Explicit Template Arguments
│   │   ├── 15.2.3 — Template Argument Deduction
│   │   ├── 15.2.4 — Multiple Template Parameters
│   │   └── 15.2.5 — Function Template Overloading
│   ├── Lesson 15.3 — Class Templates
│   │   ├── 15.3.1 — Declaring Class Templates
│   │   ├── 15.3.2 — Creating Template Class Instances
│   │   ├── 15.3.3 — Defining Template Member Functions
│   │   ├── 15.3.4 — Default Template Arguments
│   │   └── 15.3.5 — Class Template Argument Deduction
│   ├── Lesson 15.4 — Template Parameter Categories
│   │   ├── 15.4.1 — Type Template Parameters
│   │   ├── 15.4.2 — Non-Type Template Parameters
│   │   ├── 15.4.3 — Template Template Parameters
│   │   ├── 15.4.4 — Alias Templates and Variable Templates
│   │   └── 15.4.5 — Parameter Packs and Generic Configuration
│   └── Lesson 15.5 — Template Specialization and Instantiation
│       ├── 15.5.1 — Primary Templates
│       ├── 15.5.2 — Explicit Template Specialization
│       ├── 15.5.3 — Partial Class Template Specialization
│       ├── 15.5.4 — Explicit Instantiation and extern template
│       └── 15.5.5 — Template Visibility and Compilation Costs
│
├── 16. Advanced Templates and Compile-Time Programming
│   ├── Lesson 16.1 — Variadic Templates
│   │   ├── 16.1.1 — Variadic Template Declarations
│   │   ├── 16.1.2 — Template and Function Parameter Packs
│   │   ├── 16.1.3 — Pack Expansion and sizeof...
│   │   ├── 16.1.4 — Recursive Variadic Processing
│   │   └── 16.1.5 — Fold Expressions
│   ├── Lesson 16.2 — Type Traits and Compile-Time Type Inspection
│   │   ├── 16.2.1 — The std::type_traits Library
│   │   ├── 16.2.2 — Type Classification Traits
│   │   ├── 16.2.3 — Type Relationship Traits
│   │   ├── 16.2.4 — Type Transformation Traits
│   │   └── 16.2.5 — Boolean Trait Composition and Type Selection
│   ├── Lesson 16.3 — SFINAE and Template Substitution
│   │   ├── 16.3.1 — Template Argument Substitution
│   │   ├── 16.3.2 — Substitution Failure Is Not an Error
│   │   ├── 16.3.3 — Conditional Overloads with enable_if
│   │   ├── 16.3.4 — Expression Detection and void_t
│   │   └── 16.3.5 — SFINAE Limitations and Diagnostics
│   ├── Lesson 16.4 — Concepts and Constraints
│   │   ├── 16.4.1 — Constrained Generic Programming
│   │   ├── 16.4.2 — Requires Clauses
│   │   ├── 16.4.3 — Requires Expressions
│   │   ├── 16.4.4 — Defining and Composing Concepts
│   │   └── 16.4.5 — Constraint Subsumption and Overload Selection
│   └── Lesson 16.5 — Template Metaprogramming Patterns
│       ├── 16.5.1 — Compile-Time Constants and Type Computation
│       ├── 16.5.2 — Recursive Template Metaprogramming
│       ├── 16.5.3 — Compile-Time Branching with if constexpr
│       ├── 16.5.4 — Tag Dispatch and Policy-Based Design
│       └── 16.5.5 — Readability and Compilation Cost Trade-offs
│
├── 17. Callable Objects and Functional Programming
│   ├── Lesson 17.1 — Function Objects and Callable Types
│   │   ├── 17.1.1 — Function Pointers as Callables
│   │   ├── 17.1.2 — Function Objects with operator()
│   │   ├── 17.1.3 — Stateful and Stateless Function Objects
│   │   ├── 17.1.4 — Built-in Standard Function Objects
│   │   └── 17.1.5 — Calling Generic Objects with std::invoke
│   ├── Lesson 17.2 — Lambda Expression Fundamentals
│   │   ├── 17.2.1 — Lambda Expression Syntax
│   │   ├── 17.2.2 — Lambda Parameters and Return Types
│   │   ├── 17.2.3 — Closure Objects
│   │   ├── 17.2.4 — Capture by Value and Reference
│   │   └── 17.2.5 — Default and Explicit Capture Lists
│   ├── Lesson 17.3 — Advanced Lambda Expressions
│   │   ├── 17.3.1 — Mutable Lambdas
│   │   ├── 17.3.2 — Generic Lambdas
│   │   ├── 17.3.3 — Init-Capture and Move Capture
│   │   ├── 17.3.4 — Capturing this and Copies of Objects
│   │   └── 17.3.5 — Lambda Lifetimes and Dangling Capture Risks
│   ├── Lesson 17.4 — Callable Wrappers and Type Erasure
│   │   ├── 17.4.1 — Type Erasure Fundamentals
│   │   ├── 17.4.2 — Callable Storage with std::function
│   │   ├── 17.4.3 — Move-Only Callable Wrappers
│   │   ├── 17.4.4 — Partial Application and bind_front
│   │   └── 17.4.5 — Callable Wrapper Ownership and Performance
│   └── Lesson 17.5 — Functional Design and Callback Architecture
│       ├── 17.5.1 — Higher-Order Functions
│       ├── 17.5.2 — Predicates, Comparators and Transformations
│       ├── 17.5.3 — Function Composition
│       ├── 17.5.4 — Pure Functions and Side Effect Isolation
│       └── 17.5.5 — Generic Callback Interface Design
│
└── 18. Advanced Object Model and Low-Level Semantics
    ├── Lesson 18.1 — Object Representation and Memory Layout
    │   ├── 18.1.1 — Object Representation and Value Representation
    │   ├── 18.1.2 — Alignment Requirements and alignof
    │   ├── 18.1.3 — Member Padding and Object Size
    │   ├── 18.1.4 — Standard-Layout and Trivially Copyable Types
    │   └── 18.1.5 — Empty Base Optimization and no_unique_address
    ├── Lesson 18.2 — Polymorphic Object Implementation
    │   ├── 18.2.1 — Typical Virtual Function Table Implementations
    │   ├── 18.2.2 — Virtual Table Pointers
    │   ├── 18.2.3 — Dynamic Dispatch and Indirect Calls
    │   ├── 18.2.4 — Multiple Inheritance and Pointer Adjustment
    │   └── 18.2.5 — Devirtualization and Implementation Boundaries
    ├── Lesson 18.3 — Advanced Casting and Aliasing
    │   ├── 18.3.1 — Static Cast Rules and Limitations
    │   ├── 18.3.2 — Qualification Conversion with const_cast
    │   ├── 18.3.3 — Low-Level Conversion with reinterpret_cast
    │   ├── 18.3.4 — Strict Aliasing and Type Accessibility
    │   └── 18.3.5 — Safe Representation Conversion with std::bit_cast
    ├── Lesson 18.4 — Manual Object Lifetime Management
    │   ├── 18.4.1 — Separating Storage Allocation from Construction
    │   ├── 18.4.2 — Placement new
    │   ├── 18.4.3 — Explicit Destructor Invocation
    │   ├── 18.4.4 — construct_at, destroy_at and std::launder
    │   └── 18.4.5 — Object Lifetime Rules and Storage Reuse
    └── Lesson 18.5 — C++ Abstract Machine and Behavioral Guarantees
        ├── 18.5.1 — Observable Behavior and the As-If Rule
        ├── 18.5.2 — Defined and Undefined Behavior
        ├── 18.5.3 — Unspecified and Implementation-Defined Behavior
        ├── 18.5.4 — Sequenced and Unsequenced Operations
        └── 18.5.5 — Portable Assumptions and Optimization Safety
```

## Part 4 — STL, Algorithms, Ranges and Standard Library

```text
C++
├── 19. Standard Template Library and Sequence Containers
│   ├── Lesson 19.1 — Standard Template Library Foundations
│   │   ├── 19.1.1 — Containers, Iterators and Algorithms
│   │   ├── 19.1.2 — Generic Container Interfaces
│   │   ├── 19.1.3 — Element Requirements and Value Semantics
│   │   ├── 19.1.4 — Container Complexity Guarantees
│   │   └── 19.1.5 — Container Selection and Ownership
│   ├── Lesson 19.2 — Vector Internals and Operations
│   │   ├── 19.2.1 — Contiguous Dynamic Storage
│   │   ├── 19.2.2 — Size, Capacity and Reallocation
│   │   ├── 19.2.3 — reserve, resize and shrink_to_fit
│   │   ├── 19.2.4 — push_back, emplace_back and Insertion
│   │   └── 19.2.5 — Iterator, Pointer and Reference Invalidation
│   ├── Lesson 19.3 — Array and Deque Containers
│   │   ├── 19.3.1 — Fixed-Size Storage with std::array
│   │   ├── 19.3.2 — Dynamic Double-Ended Storage with std::deque
│   │   ├── 19.3.3 — Front and Back Insertion
│   │   ├── 19.3.4 — Random Access and Iterator Stability
│   │   └── 19.3.5 — Array, Vector and Deque Trade-offs
│   ├── Lesson 19.4 — List and Forward List Containers
│   │   ├── 19.4.1 — Doubly Linked Lists with std::list
│   │   ├── 19.4.2 — Singly Linked Lists with std::forward_list
│   │   ├── 19.4.3 — Node Insertion and Erasure
│   │   ├── 19.4.4 — Splicing, Merging and List Sorting
│   │   └── 19.4.5 — Node Stability and Cache Locality Trade-offs
│   └── Lesson 19.5 — Container Adapters
│       ├── 19.5.1 — Stack Behavior with std::stack
│       ├── 19.5.2 — FIFO Behavior with std::queue
│       ├── 19.5.3 — Priority Ordering with std::priority_queue
│       ├── 19.5.4 — Underlying Container Selection
│       └── 19.5.5 — Adapter Operations and Complexity
│
├── 20. Associative and Unordered Containers
│   ├── Lesson 20.1 — Ordered Associative Container Foundations
│   │   ├── 20.1.1 — Key-Based Data Organization
│   │   ├── 20.1.2 — Strict Weak Ordering
│   │   ├── 20.1.3 — Typical Balanced Tree Implementations
│   │   ├── 20.1.4 — Logarithmic Lookup and Modification
│   │   └── 20.1.5 — Key Equivalence and Comparator Design
│   ├── Lesson 20.2 — Sets and Multisets
│   │   ├── 20.2.1 — Unique Sorted Keys with std::set
│   │   ├── 20.2.2 — Duplicate Keys with std::multiset
│   │   ├── 20.2.3 — Insertion, Erasure and Membership
│   │   ├── 20.2.4 — lower_bound, upper_bound and equal_range
│   │   └── 20.2.5 — Custom Comparators and Ordered Queries
│   ├── Lesson 20.3 — Maps and Multimaps
│   │   ├── 20.3.1 — Key-Value Storage with std::map
│   │   ├── 20.3.2 — Element Access with operator[] and at
│   │   ├── 20.3.3 — insert_or_assign and try_emplace
│   │   ├── 20.3.4 — Duplicate-Key Mapping with std::multimap
│   │   └── 20.3.5 — Ordered Mapping and Range Queries
│   ├── Lesson 20.4 — Unordered Containers and Hashing
│   │   ├── 20.4.1 — Hash Functions and Bucket Organization
│   │   ├── 20.4.2 — unordered_set and unordered_multiset
│   │   ├── 20.4.3 — unordered_map and unordered_multimap
│   │   ├── 20.4.4 — Load Factor, Rehashing and Reservation
│   │   └── 20.4.5 — Custom Hash and Equality Functions
│   └── Lesson 20.5 — Advanced Associative Container Operations
│       ├── 20.5.1 — Transparent Comparators and Heterogeneous Lookup
│       ├── 20.5.2 — Node Handles, extract and merge
│       ├── 20.5.3 — Flat Associative Containers
│       ├── 20.5.4 — Iterator Invalidation and Key Modification
│       └── 20.5.5 — Ordering, Hashing and Memory Trade-offs
│
├── 21. Iterators and Standard Algorithms
│   ├── Lesson 21.1 — Iterator Fundamentals
│   │   ├── 21.1.1 — Iterators as Generalized Positions
│   │   ├── 21.1.2 — begin, end and Half-Open Ranges
│   │   ├── 21.1.3 — Dereferencing and Advancing Iterators
│   │   ├── 21.1.4 — Const and Reverse Iterators
│   │   └── 21.1.5 — Iterator Validity and Range Preconditions
│   ├── Lesson 21.2 — Iterator Categories and Adapters
│   │   ├── 21.2.1 — Input and Output Iterators
│   │   ├── 21.2.2 — Forward and Bidirectional Iterators
│   │   ├── 21.2.3 — Random-Access and Contiguous Iterators
│   │   ├── 21.2.4 — Iterator Traits and Distance Operations
│   │   └── 21.2.5 — Insertion, Stream and Move Iterators
│   ├── Lesson 21.3 — Searching and Non-Modifying Algorithms
│   │   ├── 21.3.1 — find, find_if and count
│   │   ├── 21.3.2 — all_of, any_of and none_of
│   │   ├── 21.3.3 — min_element and max_element
│   │   ├── 21.3.4 — Sequence Equality and Mismatch
│   │   └── 21.3.5 — Binary Search and Sorted Range Preconditions
│   ├── Lesson 21.4 — Modifying and Transformation Algorithms
│   │   ├── 21.4.1 — copy, move and fill
│   │   ├── 21.4.2 — transform and generate
│   │   ├── 21.4.3 — replace, remove and Erase-Remove
│   │   ├── 21.4.4 — reverse, rotate and shuffle
│   │   └── 21.4.5 — Overlapping Ranges and Output Capacity
│   └── Lesson 21.5 — Sorting, Partitioning and Heap Algorithms
│       ├── 21.5.1 — sort and stable_sort
│       ├── 21.5.2 — partial_sort and nth_element
│       ├── 21.5.3 — partition and stable_partition
│       ├── 21.5.4 — make_heap, push_heap and pop_heap
│       └── 21.5.5 — Comparator Requirements and Algorithm Complexity
│
├── 22. Ranges, Views and Declarative Data Processing
│   ├── Lesson 22.1 — C++ Ranges Fundamentals
│   │   ├── 22.1.1 — Range Abstractions
│   │   ├── 22.1.2 — Iterator-Sentinel Pairs
│   │   ├── 22.1.3 — Range Concepts and Requirements
│   │   ├── 22.1.4 — Range-Based Algorithm Interfaces
│   │   └── 22.1.5 — Range Projections
│   ├── Lesson 22.2 — Views and Lazy Evaluation
│   │   ├── 22.2.1 — Owning Ranges versus Views
│   │   ├── 22.2.2 — Lazy Transformation with transform_view
│   │   ├── 22.2.3 — Lazy Filtering with filter_view
│   │   ├── 22.2.4 — take, drop and reverse Views
│   │   └── 22.2.5 — Evaluation Timing and Repeated Traversal
│   ├── Lesson 22.3 — Range Composition and Pipelines
│   │   ├── 22.3.1 — Range Adaptor Closures
│   │   ├── 22.3.2 — Composing Views with Pipe Syntax
│   │   ├── 22.3.3 — Flattening with join Views
│   │   ├── 22.3.4 — Split, Zip and Window-Based Views
│   │   └── 22.3.5 — Materializing Ranges into Containers
│   ├── Lesson 22.4 — Non-Owning Views and Lifetime Safety
│   │   ├── 22.4.1 — Contiguous Sequence Views with std::span
│   │   ├── 22.4.2 — Text Views with std::string_view
│   │   ├── 22.4.3 — Subranges and Borrowed Ranges
│   │   ├── 22.4.4 — Dangling Iterators and View Lifetimes
│   │   └── 22.4.5 — Designing Safe Non-Owning Interfaces
│   └── Lesson 22.5 — Numeric and Parallel Algorithms
│       ├── 22.5.1 — Sequential Accumulation with accumulate
│       ├── 22.5.2 — Reduction and Transform-Reduce
│       ├── 22.5.3 — Prefix Computation with Scan Algorithms
│       ├── 22.5.4 — Execution Policies and Parallel Algorithms
│       └── 22.5.5 — Associativity, Side Effects and Execution Safety
│
├── 23. Standard Vocabulary Types and Data Modeling
│   ├── Lesson 23.1 — Pairs, Tuples and Structured Bindings
│   │   ├── 23.1.1 — Grouping Values with std::pair
│   │   ├── 23.1.2 — Heterogeneous Records with std::tuple
│   │   ├── 23.1.3 — Tuple Access with std::get
│   │   ├── 23.1.4 — Structured Binding Declarations
│   │   └── 23.1.5 — Tuple Expansion with std::apply
│   ├── Lesson 23.2 — Optional Values
│   │   ├── 23.2.1 — Modeling Value Presence and Absence
│   │   ├── 23.2.2 — Creating std::optional Values
│   │   ├── 23.2.3 — Safe Value Access and Defaults
│   │   ├── 23.2.4 — Emplacement, Reset and Monadic Operations
│   │   └── 23.2.5 — Optional versus Pointer-Based Interfaces
│   ├── Lesson 23.3 — Variant-Based Data Modeling
│   │   ├── 23.3.1 — Type-Safe Alternatives with std::variant
│   │   ├── 23.3.2 — Active Alternative Inspection
│   │   ├── 23.3.3 — Accessing Alternatives with get and get_if
│   │   ├── 23.3.4 — Variant Visitation with std::visit
│   │   └── 23.3.5 — Closed Domain Models and valueless_by_exception
│   ├── Lesson 23.4 — Type-Erased Values
│   │   ├── 23.4.1 — Heterogeneous Value Storage
│   │   ├── 23.4.2 — Creating and Inspecting std::any
│   │   ├── 23.4.3 — Recovering Values with any_cast
│   │   ├── 23.4.4 — Runtime Type Checking and Conversion Failures
│   │   └── 23.4.5 — Choosing Variant or Type-Erased Storage
│   └── Lesson 23.5 — Explicit Success and Error Results
│       ├── 23.5.1 — Value-or-Error Modeling with std::expected
│       ├── 23.5.2 — Constructing Successful and Unexpected Results
│       ├── 23.5.3 — Accessing Values and Error Information
│       ├── 23.5.4 — Monadic Error Propagation and Transformation
│       └── 23.5.5 — Designing Composable Result-Based APIs
│
└── 24. Standard Library Utilities and Text Processing
    ├── Lesson 24.1 — Mathematics and Random Number Generation
    │   ├── 24.1.1 — Mathematical Functions and Constants
    │   ├── 24.1.2 — Numeric Limits and Floating-Point Classification
    │   ├── 24.1.3 — Complex Numbers and Numeric Utilities
    │   ├── 24.1.4 — Random Number Engines and Distributions
    │   └── 24.1.5 — Seeding, Reproducibility and Randomness Limitations
    ├── Lesson 24.2 — Time and Duration with chrono
    │   ├── 24.2.1 — Duration Types and Time Units
    │   ├── 24.2.2 — Time Points and Clock Abstractions
    │   ├── 24.2.3 — System and Steady Clocks
    │   ├── 24.2.4 — Calendar Dates and Time Zones
    │   └── 24.2.5 — Duration Conversion and Elapsed Time Measurement
    ├── Lesson 24.3 — Advanced String and Numeric Conversion
    │   ├── 24.3.1 — String Capacity and Allocation Behavior
    │   ├── 24.3.2 — Character Encoding and Unicode Code Units
    │   ├── 24.3.3 — Numeric Parsing with from_chars
    │   ├── 24.3.4 — Numeric Formatting with to_chars
    │   └── 24.3.5 — Locale and Text Conversion Limitations
    ├── Lesson 24.4 — Formatting and Regular Expressions
    │   ├── 24.4.1 — Format Strings and Replacement Fields
    │   ├── 24.4.2 — std::format and std::print
    │   ├── 24.4.3 — Custom Formatter Specialization
    │   ├── 24.4.4 — Regular Expression Matching and Searching
    │   └── 24.4.5 — Text Replacement and Regex Performance Risks
    └── Lesson 24.5 — Bit Operations and Binary Utilities
        ├── 24.5.1 — Fixed-Size Bit Collections with std::bitset
        ├── 24.5.2 — Byte Representation with std::byte
        ├── 24.5.3 — Bit Counting and Rotation Functions
        ├── 24.5.4 — Endianness and Byte Swapping
        └── 24.5.5 — Safe Binary Data Transformation
```

## Part 5 — Modern C++, Concurrency and Systems Programming

```text
C++
├── 25. Compile-Time Evaluation, Modules and Modern C++
│   ├── Lesson 25.1 — Constant Expressions and constexpr
│   │   ├── 25.1.1 — Compile-Time versus Runtime Evaluation
│   │   ├── 25.1.2 — constexpr Variables
│   │   ├── 25.1.3 — constexpr Functions and Constructors
│   │   ├── 25.1.4 — Constant Evaluation Restrictions
│   │   └── 25.1.5 — Compile-Time Data Construction
│   ├── Lesson 25.2 — Immediate Functions and Static Initialization
│   │   ├── 25.2.1 — Immediate Functions with consteval
│   │   ├── 25.2.2 — Constant Initialization with constinit
│   │   ├── 25.2.3 — Static Assertions
│   │   ├── 25.2.4 — Constant Evaluation Detection
│   │   └── 25.2.5 — Static Initialization Order and Safe Alternatives
│   ├── Lesson 25.3 — Modern Declaration and Function Features
│   │   ├── 25.3.1 — Trailing Return Types
│   │   ├── 25.3.2 — decltype(auto) Return Type Deduction
│   │   ├── 25.3.3 — Ref-Qualified Member Functions
│   │   ├── 25.3.4 — Explicit Object Parameters
│   │   └── 25.3.5 — Standard Attributes and Compiler Diagnostics
│   ├── Lesson 25.4 — C++ Modules
│   │   ├── 25.4.1 — Textual Header Inclusion versus Module Imports
│   │   ├── 25.4.2 — Module Interface Units
│   │   ├── 25.4.3 — Module Implementation Units
│   │   ├── 25.4.4 — Module Partitions and Exported Declarations
│   │   └── 25.4.5 — Module Dependency Graphs and Build Integration
│   └── Lesson 25.5 — Modern C++ Standards and Compatibility
│       ├── 25.5.1 — C++11 and C++14 Language Modernization
│       ├── 25.5.2 — C++17 Language and Library Improvements
│       ├── 25.5.3 — C++20 Language and Library Improvements
│       ├── 25.5.4 — C++23 Features and Later Standard Evolution
│       └── 25.5.5 — Feature-Test Macros and Toolchain Compatibility
│
├── 26. Threads and Concurrent Programming Foundations
│   ├── Lesson 26.1 — Concurrency and Parallelism
│   │   ├── 26.1.1 — Sequential and Concurrent Execution
│   │   ├── 26.1.2 — Processes and Threads
│   │   ├── 26.1.3 — CPU-Bound and I/O-Bound Workloads
│   │   ├── 26.1.4 — Concurrency versus Parallelism
│   │   └── 26.1.5 — Thread Scheduling and Context Switching
│   ├── Lesson 26.2 — Creating and Managing Threads
│   │   ├── 26.2.1 — Thread Creation with std::thread
│   │   ├── 26.2.2 — Passing Arguments to Thread Functions
│   │   ├── 26.2.3 — Thread Joining and Joinable States
│   │   ├── 26.2.4 — Thread Detachment and Lifetime Risks
│   │   └── 26.2.5 — Thread Identifiers and Hardware Concurrency
│   ├── Lesson 26.3 — Joining Threads and Cooperative Cancellation
│   │   ├── 26.3.1 — Automatic Joining with std::jthread
│   │   ├── 26.3.2 — Stop Sources and Stop Tokens
│   │   ├── 26.3.3 — Stop Requests and Cooperative Cancellation
│   │   ├── 26.3.4 — Stop Callbacks
│   │   └── 26.3.5 — Graceful Thread Shutdown
│   ├── Lesson 26.4 — Shared Data and Thread Safety
│   │   ├── 26.4.1 — Shared Memory between Threads
│   │   ├── 26.4.2 — Race Conditions and Data Races
│   │   ├── 26.4.3 — Critical Sections
│   │   ├── 26.4.4 — Thread-Local Storage
│   │   └── 26.4.5 — Thread Confinement and Immutable Data
│   └── Lesson 26.5 — Mutexes and RAII-Based Locking
│       ├── 26.5.1 — Mutual Exclusion with std::mutex
│       ├── 26.5.2 — Scope-Based Locking with lock_guard
│       ├── 26.5.3 — Flexible Locking with unique_lock
│       ├── 26.5.4 — Multiple Mutex Acquisition with scoped_lock
│       └── 26.5.5 — Deadlock Prevention and Lock Ordering
│
├── 27. Synchronization, Atomics and the C++ Memory Model
│   ├── Lesson 27.1 — Advanced Locking and Synchronization
│   │   ├── 27.1.1 — Recursive and Timed Mutexes
│   │   ├── 27.1.2 — Shared Mutexes and Reader-Writer Locking
│   │   ├── 27.1.3 — Condition Variables
│   │   ├── 27.1.4 — Predicate-Based Waiting and Spurious Wakeups
│   │   └── 27.1.5 — Lock Contention, Starvation and Livelocks
│   ├── Lesson 27.2 — Coordination Primitives
│   │   ├── 27.2.1 — Counting and Binary Semaphores
│   │   ├── 27.2.2 — One-Time Initialization with call_once
│   │   ├── 27.2.3 — One-Time Coordination with std::latch
│   │   ├── 27.2.4 — Reusable Phase Coordination with std::barrier
│   │   └── 27.2.5 — Selecting Synchronization Primitives
│   ├── Lesson 27.3 — Atomic Operations
│   │   ├── 27.3.1 — Atomic Object Types
│   │   ├── 27.3.2 — Atomic Loads and Stores
│   │   ├── 27.3.3 — Atomic Read-Modify-Write Operations
│   │   ├── 27.3.4 — Compare-and-Exchange Operations
│   │   └── 27.3.5 — Atomic Waiting, Notification and atomic_ref
│   ├── Lesson 27.4 — C++ Memory Model
│   │   ├── 27.4.1 — Conflicting Memory Accesses
│   │   ├── 27.4.2 — Modification Order and Atomicity
│   │   ├── 27.4.3 — Synchronizes-With and Happens-Before
│   │   ├── 27.4.4 — Relaxed, Acquire, Release and Sequentially Consistent Ordering
│   │   └── 27.4.5 — Memory Fences and Safe Publication
│   └── Lesson 27.5 — Lock-Free Programming Foundations
│       ├── 27.5.1 — Blocking and Non-Blocking Progress Guarantees
│       ├── 27.5.2 — Lock-Free versus Wait-Free Algorithms
│       ├── 27.5.3 — Atomic Retry Loops and the ABA Problem
│       ├── 27.5.4 — Hazard Pointers and Safe Memory Reclamation Concepts
│       └── 27.5.5 — False Sharing and Lock-Free Design Trade-offs
│
├── 28. Asynchronous Programming and Coroutines
│   ├── Lesson 28.1 — Futures, Promises and Asynchronous Results
│   │   ├── 28.1.1 — Separating Task Execution from Result Retrieval
│   │   ├── 28.1.2 — Future Shared States
│   │   ├── 28.1.3 — Producing Results with std::promise
│   │   ├── 28.1.4 — Waiting and Retrieving Results with std::future
│   │   └── 28.1.5 — Shared Futures and Exception Propagation
│   ├── Lesson 28.2 — Asynchronous Tasks and Task Scheduling
│   │   ├── 28.2.1 — Launching Tasks with std::async
│   │   ├── 28.2.2 — Asynchronous and Deferred Launch Policies
│   │   ├── 28.2.3 — Wrapping Tasks with std::packaged_task
│   │   ├── 28.2.4 — Future Waiting and Timeout Handling
│   │   └── 28.2.5 — Task Ownership and Future Lifetime
│   ├── Lesson 28.3 — Thread Pools and Concurrent Workflows
│   │   ├── 28.3.1 — Worker Threads and Task Queues
│   │   ├── 28.3.2 — Producer-Consumer Architecture
│   │   ├── 28.3.3 — Bounded Queues and Backpressure
│   │   ├── 28.3.4 — Task Scheduling and Work Distribution
│   │   └── 28.3.5 — Pool Shutdown, Cancellation and Error Handling
│   ├── Lesson 28.4 — Coroutine Fundamentals
│   │   ├── 28.4.1 — Suspendable Functions
│   │   ├── 28.4.2 — Coroutine Frames and Stored State
│   │   ├── 28.4.3 — Suspension and Resumption with co_await
│   │   ├── 28.4.4 — Producing Values with co_yield
│   │   └── 28.4.5 — Coroutine Completion with co_return
│   └── Lesson 28.5 — Coroutine Protocol and Advanced Asynchronous Design
│       ├── 28.5.1 — Coroutine Promise Types
│       ├── 28.5.2 — Coroutine Handles and Frame Ownership
│       ├── 28.5.3 — Awaiter Protocol and Suspension Control
│       ├── 28.5.4 — Generators and Asynchronous I/O Integration
│       └── 28.5.5 — Coroutine Lifetime, Cancellation and Exception Safety
│
├── 29. Filesystem, Streams and Data Persistence
│   ├── Lesson 29.1 — Standard Stream Architecture
│   │   ├── 29.1.1 — Input and Output Stream Abstractions
│   │   ├── 29.1.2 — Stream Buffers
│   │   ├── 29.1.3 — Stream Formatting Flags and Locales
│   │   ├── 29.1.4 — Stream State Flags and Error Handling
│   │   └── 29.1.5 — String Streams and In-Memory Processing
│   ├── Lesson 29.2 — Text File Input and Output
│   │   ├── 29.2.1 — File Input with std::ifstream
│   │   ├── 29.2.2 — File Output with std::ofstream
│   │   ├── 29.2.3 — Read-Write Streams with std::fstream
│   │   ├── 29.2.4 — File Modes and Line-Based Processing
│   │   └── 29.2.5 — File Error Handling and RAII Cleanup
│   ├── Lesson 29.3 — Binary Files and Random Access
│   │   ├── 29.3.1 — Text versus Binary File Modes
│   │   ├── 29.3.2 — Binary Reading and Writing
│   │   ├── 29.3.3 — Stream Positions with tellg and tellp
│   │   ├── 29.3.4 — Random Access with seekg and seekp
│   │   └── 29.3.5 — Portable Binary Formats and Partial I/O
│   ├── Lesson 29.4 — Filesystem Operations
│   │   ├── 29.4.1 — Path Representation with std::filesystem::path
│   │   ├── 29.4.2 — Absolute, Relative and Canonical Paths
│   │   ├── 29.4.3 — Directory Creation and Traversal
│   │   ├── 29.4.4 — Copying, Renaming and Removing Files
│   │   └── 29.4.5 — File Metadata, Permissions and Error Codes
│   └── Lesson 29.5 — Structured Data and Database Integration
│       ├── 29.5.1 — Serialization and Deserialization
│       ├── 29.5.2 — CSV, JSON and Structured Record Processing
│       ├── 29.5.3 — Database Client Libraries and Connections
│       ├── 29.5.4 — Parameterized Queries and RAII Transactions
│       └── 29.5.5 — Schema Compatibility and Persistent Data Validation
│
└── 30. Systems Programming and Network Communication
    ├── Lesson 30.1 — Operating System Interfaces
    │   ├── 30.1.1 — User Space and Kernel Space
    │   ├── 30.1.2 — System Calls and Platform Libraries
    │   ├── 30.1.3 — POSIX File Descriptors and Windows Handles
    │   ├── 30.1.4 — Low-Level I/O and Partial Operations
    │   └── 30.1.5 — Resource Wrappers and Platform Abstraction
    ├── Lesson 30.2 — Processes and Interprocess Communication
    │   ├── 30.2.1 — Process Address Spaces
    │   ├── 30.2.2 — Platform-Specific Process Creation
    │   ├── 30.2.3 — Process Completion and Exit Status
    │   ├── 30.2.4 — Pipes and Shared Memory
    │   └── 30.2.5 — Signals, Notifications and Process Cleanup
    ├── Lesson 30.3 — Socket Programming
    │   ├── 30.3.1 — IP Addresses, Ports and Network Endpoints
    │   ├── 30.3.2 — TCP Connections and Byte Streams
    │   ├── 30.3.3 — UDP Datagram Communication
    │   ├── 30.3.4 — Client-Server Socket Lifecycle
    │   └── 30.3.5 — Message Framing and Network Byte Order
    ├── Lesson 30.4 — Asynchronous Network I/O
    │   ├── 30.4.1 — Blocking and Non-Blocking Sockets
    │   ├── 30.4.2 — Readiness-Based I/O Multiplexing
    │   ├── 30.4.3 — Completion-Based I/O
    │   ├── 30.4.4 — Boost.Asio and Asynchronous I/O Concepts
    │   └── 30.4.5 — Event Loops, Buffers and Connection Lifetimes
    └── Lesson 30.5 — Reliable Network Application Development
        ├── 30.5.1 — HTTP Requests, Responses and Protocol Libraries
        ├── 30.5.2 — TLS and Certificate Validation
        ├── 30.5.3 — Connection Timeouts and Retry Safety
        ├── 30.5.4 — Concurrent Connection Limits and Backpressure
        └── 30.5.5 — Network Error Recovery and Graceful Shutdown
```

## Part 6 — Build Systems, Diagnostics, Security and Production Engineering

```text
C++
├── 31. Compilation, Linking and Build Systems
│   ├── Lesson 31.1 — Translation Units and Preprocessor
│   │   ├── 31.1.1 — Translation Unit Boundaries
│   │   ├── 31.1.2 — Header Guards and pragma once
│   │   ├── 31.1.3 — Object-Like and Function-Like Macros
│   │   ├── 31.1.4 — Conditional Compilation and Feature Detection
│   │   └── 31.1.5 — Macro Substitution and Repeated Evaluation Risks
│   ├── Lesson 31.2 — Compiler and Linker Internals
│   │   ├── 31.2.1 — Lexical Analysis, Parsing and Abstract Syntax Trees
│   │   ├── 31.2.2 — Semantic Analysis and Intermediate Representation
│   │   ├── 31.2.3 — Code Generation and Object File Sections
│   │   ├── 31.2.4 — Symbol Resolution and Relocation
│   │   └── 31.2.5 — Name Mangling and the One Definition Rule
│   ├── Lesson 31.3 — Libraries and Binary Interfaces
│   │   ├── 31.3.1 — Static Library Creation and Linking
│   │   ├── 31.3.2 — Shared Libraries and Dynamic Loading
│   │   ├── 31.3.3 — Symbol Visibility and Exported Interfaces
│   │   ├── 31.3.4 — Calling Conventions and Application Binary Interfaces
│   │   └── 31.3.5 — extern C and Cross-Language Interoperability
│   ├── Lesson 31.4 — Make and CMake Build Automation
│   │   ├── 31.4.1 — Build Targets and Dependency Graphs
│   │   ├── 31.4.2 — Makefiles and Incremental Builds
│   │   ├── 31.4.3 — CMake Project and Target Configuration
│   │   ├── 31.4.4 — Target Include Directories and Link Dependencies
│   │   └── 31.4.5 — Build Presets, Generators and Toolchain Files
│   └── Lesson 31.5 — Package Management and Reproducible Builds
│       ├── 31.5.1 — External Library Dependency Management
│       ├── 31.5.2 — Package Management with vcpkg and Conan
│       ├── 31.5.3 — Dependency Versions and Binary Compatibility
│       ├── 31.5.4 — Debug, Release and Cross-Compilation Profiles
│       └── 31.5.5 — Dependency Locking and Reproducible Build Workflows
│
├── 32. Debugging, Testing and Code Quality
│   ├── Lesson 32.1 — C++ Debugging Fundamentals
│   │   ├── 32.1.1 — Reproducing Application Defects
│   │   ├── 32.1.2 — Compiler Debug Symbols
│   │   ├── 32.1.3 — Debugging with GDB, LLDB and Visual Studio
│   │   ├── 32.1.4 — Breakpoints, Watchpoints and Step Execution
│   │   └── 32.1.5 — Stack Traces, Memory Inspection and Crash Dumps
│   ├── Lesson 32.2 — Memory Diagnostics and Sanitizers
│   │   ├── 32.2.1 — AddressSanitizer and Memory Access Errors
│   │   ├── 32.2.2 — UndefinedBehaviorSanitizer
│   │   ├── 32.2.3 — ThreadSanitizer and Data Race Detection
│   │   ├── 32.2.4 — MemorySanitizer, LeakSanitizer and Valgrind
│   │   └── 32.2.5 — Diagnostic Interpretation and Regression Verification
│   ├── Lesson 32.3 — Unit Testing with C++ Testing Frameworks
│   │   ├── 32.3.1 — Test Cases and Assertions
│   │   ├── 32.3.2 — GoogleTest and Catch2 Fundamentals
│   │   ├── 32.3.3 — Test Fixtures and Lifecycle Management
│   │   ├── 32.3.4 — Parameterized and Type-Parameterized Tests
│   │   └── 32.3.5 — Testing Exceptions and Boundary Conditions
│   ├── Lesson 32.4 — Advanced Testing Strategies
│   │   ├── 32.4.1 — Fakes, Stubs and Mock Objects
│   │   ├── 32.4.2 — Dependency Isolation with GoogleMock
│   │   ├── 32.4.3 — Integration and System Testing
│   │   ├── 32.4.4 — Property-Based Testing and Fuzz Testing
│   │   └── 32.4.5 — Testing Concurrent and Asynchronous Behavior
│   └── Lesson 32.5 — Static Analysis and Automated Quality Checks
│       ├── 32.5.1 — Compiler Warning Configuration
│       ├── 32.5.2 — Static Analysis with clang-tidy and Cppcheck
│       ├── 32.5.3 — Automated Formatting with clang-format
│       ├── 32.5.4 — Code Coverage and Continuous Testing
│       └── 32.5.5 — C++ Core Guidelines and Quality Gates
│
├── 33. Performance Engineering and Advanced Memory Management
│   ├── Lesson 33.1 — Performance Measurement and Profiling
│   │   ├── 33.1.1 — Latency, Throughput and Resource Consumption
│   │   ├── 33.1.2 — Establishing Performance Baselines
│   │   ├── 33.1.3 — CPU Profiling and Sampling
│   │   ├── 33.1.4 — Flame Graphs and Hotspot Identification
│   │   └── 33.1.5 — Google Benchmark and Measurement Pitfalls
│   ├── Lesson 33.2 — CPU Architecture and Memory Locality
│   │   ├── 33.2.1 — CPU Registers and Cache Hierarchies
│   │   ├── 33.2.2 — Spatial and Temporal Locality
│   │   ├── 33.2.3 — Cache Lines and Memory Access Patterns
│   │   ├── 33.2.4 — Array of Structures versus Structure of Arrays
│   │   └── 33.2.5 — Branch Prediction and Data-Oriented Design
│   ├── Lesson 33.3 — Compiler Optimization and Vectorization
│   │   ├── 33.3.1 — Compiler Optimization Levels
│   │   ├── 33.3.2 — Function Inlining and Constant Folding
│   │   ├── 33.3.3 — Dead Code Elimination and Loop Transformations
│   │   ├── 33.3.4 — SIMD and Automatic Vectorization
│   │   └── 33.3.5 — Link-Time and Profile-Guided Optimization
│   ├── Lesson 33.4 — Allocators and Memory Resources
│   │   ├── 33.4.1 — Allocation Overhead and Memory Fragmentation
│   │   ├── 33.4.2 — Allocator Requirements and allocator_traits
│   │   ├── 33.4.3 — Polymorphic Allocators and Memory Resources
│   │   ├── 33.4.4 — Monotonic Buffers and Pool Resources
│   │   └── 33.4.5 — Allocator Propagation and Container Ownership
│   └── Lesson 33.5 — Advanced Performance Optimization
│       ├── 33.5.1 — Avoiding Unnecessary Allocation and Copying
│       ├── 33.5.2 — Small Object and Small String Optimization Concepts
│       ├── 33.5.3 — Object Pools and Arena Allocation
│       ├── 33.5.4 — Cache Contention and Parallel Scaling
│       └── 33.5.5 — Evidence-Based Optimization and Regression Testing
│
├── 34. Secure C++ and Defensive Programming
│   ├── Lesson 34.1 — Application Security Foundations
│   │   ├── 34.1.1 — Assets, Threats and Trust Boundaries
│   │   ├── 34.1.2 — Confidentiality, Integrity and Availability
│   │   ├── 34.1.3 — Authentication versus Authorization
│   │   ├── 34.1.4 — Least Privilege and Defense in Depth
│   │   └── 34.1.5 — Secure Defaults and Failure Behavior
│   ├── Lesson 34.2 — Memory Safety and Lifetime Protection
│   │   ├── 34.2.1 — Buffer Overflow Prevention
│   │   ├── 34.2.2 — Use-After-Free and Dangling Reference Prevention
│   │   ├── 34.2.3 — Safe Ownership and Resource Lifetime Design
│   │   ├── 34.2.4 — Container Bounds and Iterator Validation
│   │   └── 34.2.5 — Type Safety and Undefined Behavior Prevention
│   ├── Lesson 34.3 — Numeric Safety and Untrusted Data
│   │   ├── 34.3.1 — Integer Overflow and Underflow Prevention
│   │   ├── 34.3.2 — Allocation Size and Length Validation
│   │   ├── 34.3.3 — Safe Parsing and Conversion
│   │   ├── 34.3.4 — Input Validation and Format String Safety
│   │   └── 34.3.5 — Resource Limits and Malformed Data Handling
│   ├── Lesson 34.4 — Secure Systems and Communication
│   │   ├── 34.4.1 — Path Traversal and Secure File Operations
│   │   ├── 34.4.2 — Command and SQL Injection Prevention
│   │   ├── 34.4.3 — Cryptographic Library Selection
│   │   ├── 34.4.4 — Secure Randomness and Credential Protection
│   │   └── 34.4.5 — Compiler Hardening and Runtime Security Mechanisms
│   └── Lesson 34.5 — Secure Development and Dependency Management
│       ├── 34.5.1 — CERT C++ and Secure Coding Guidelines
│       ├── 34.5.2 — Dependency Vulnerability Management
│       ├── 34.5.3 — Software Bill of Materials and Artifact Integrity
│       ├── 34.5.4 — Security Testing and Sensitive Data Redaction
│       └── 34.5.5 — Security Review, Patching and Incident Response
│
├── 35. Software Architecture and C++ Design Patterns
│   ├── Lesson 35.1 — Object-Oriented Design Principles
│   │   ├── 35.1.1 — Single Responsibility Principle
│   │   ├── 35.1.2 — Open-Closed Principle
│   │   ├── 35.1.3 — Liskov Substitution Principle
│   │   ├── 35.1.4 — Interface Segregation Principle
│   │   └── 35.1.5 — Dependency Inversion Principle
│   ├── Lesson 35.2 — Creational Design Patterns
│   │   ├── 35.2.1 — Factory Functions and Factory Method
│   │   ├── 35.2.2 — Abstract Factory
│   │   ├── 35.2.3 — Builder Pattern
│   │   ├── 35.2.4 — Singleton and Shared State Trade-offs
│   │   └── 35.2.5 — Prototype and Resource-Aware Construction
│   ├── Lesson 35.3 — Structural Design Patterns
│   │   ├── 35.3.1 — Adapter Pattern
│   │   ├── 35.3.2 — Decorator Pattern
│   │   ├── 35.3.3 — Facade and Bridge Patterns
│   │   ├── 35.3.4 — Composite and Proxy Patterns
│   │   └── 35.3.5 — Pimpl Idiom and Compilation Firewalls
│   ├── Lesson 35.4 — Behavioral and Generic Design Patterns
│   │   ├── 35.4.1 — Strategy Pattern
│   │   ├── 35.4.2 — Observer and Publish-Subscribe Patterns
│   │   ├── 35.4.3 — Command and State Patterns
│   │   ├── 35.4.4 — Visitor and Template Method Patterns
│   │   └── 35.4.5 — CRTP and Static Polymorphism
│   └── Lesson 35.5 — Application Architecture and Library Interfaces
│       ├── 35.5.1 — Layered Architecture and Dependency Boundaries
│       ├── 35.5.2 — Domain Models and Application Services
│       ├── 35.5.3 — Ports, Adapters and Dependency Injection
│       ├── 35.5.4 — API Evolution and ABI Compatibility
│       └── 35.5.5 — Architectural Trade-offs and Maintainability
│
└── 36. Production C++ and Specialized Application Engineering
    ├── Lesson 36.1 — Embedded and Hardware-Oriented C++
    │   ├── 36.1.1 — Hosted and Freestanding Environments
    │   ├── 36.1.2 — Cross-Compilation and Target Configuration
    │   ├── 36.1.3 — Memory-Mapped I/O and volatile Access
    │   ├── 36.1.4 — Interrupt Constraints and Real-Time Behavior
    │   └── 36.1.5 — Resource-Constrained Design and MISRA C++ Principles
    ├── Lesson 36.2 — High-Performance and Real-Time Applications
    │   ├── 36.2.1 — Deterministic Execution and Latency Requirements
    │   ├── 36.2.2 — Fixed-Time and Bounded-Memory Data Structures
    │   ├── 36.2.3 — Game Loops and Simulation Update Cycles
    │   ├── 36.2.4 — Data-Oriented and Entity-Component Architectures
    │   └── 36.2.5 — Numerical Workloads and Parallel Computation
    ├── Lesson 36.3 — Cross-Platform Application Development
    │   ├── 36.3.1 — Platform Abstraction Layers
    │   ├── 36.3.2 — Native Application and GUI Library Integration
    │   ├── 36.3.3 — Dynamic Library and Plugin Architecture
    │   ├── 36.3.4 — Cross-Language Bindings and Native Extensions
    │   └── 36.3.5 — Platform Compatibility and Distribution Constraints
    ├── Lesson 36.4 — Production Deployment and Observability
    │   ├── 36.4.1 — Application Configuration and Environment Management
    │   ├── 36.4.2 — Structured Logging, Metrics and Diagnostics
    │   ├── 36.4.3 — Startup, Shutdown and Resource Lifecycle
    │   ├── 36.4.4 — Binary Packaging and Deployment Verification
    │   └── 36.4.5 — Continuous Integration, Release and Rollback
    └── Lesson 36.5 — End-to-End C++ Application Development
        ├── 36.5.1 — Requirements and Data Model Design
        ├── 36.5.2 — Implementing Generic and Resource-Safe Components
        ├── 36.5.3 — Integrating Concurrent, Persistent and External Resources
        ├── 36.5.4 — Testing, Profiling and Security Review
        └── 36.5.5 — Building, Packaging and Production Readiness
```

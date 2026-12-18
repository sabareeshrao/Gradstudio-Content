# JavaScript — Syllabus

**AST-style hierarchical knowledge tree | Independent curriculum | Beginner to advanced**

**Status:** Complete — all five parts.

- Sections: 30
- Lessons: 150
- Sublessons: 750

| Part | Sections | Lessons |
|---|---|---:|
| 1 — JavaScript Programming Foundations | 01–06 | 30 |
| 2 — Collections, Functions and Object-Oriented Programming | 07–12 | 30 |
| 3 — Advanced Language Features and Runtime Mechanisms | 13–18 | 30 |
| 4 — Asynchronous Programming and Browser APIs | 19–24 | 30 |
| 5 — Node.js, Testing, Security and Production JavaScript Engineering | 25–30 | 30 |
| Total | 30 | 150 |

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent lesson group, in tree order.
- Do not skip, merge, split or renumber lesson IDs.
- Treat JavaScript as an independent curriculum.
- Explain version-dependent features with their runtime compatibility requirements.

## Part 1 — JavaScript Programming Foundations

```text
JavaScript
├── 01. JavaScript and Programming Foundations
│   ├── Lesson 1.1 — Introduction to Programming
│   │   ├── 1.1.1 — Programs and Instructions
│   │   ├── 1.1.2 — Input, Processing and Output
│   │   ├── 1.1.3 — Algorithms and Problem Decomposition
│   │   ├── 1.1.4 — Sequential Program Execution
│   │   └── 1.1.5 — Programming Language Categories
│   ├── Lesson 1.2 — Introduction to JavaScript
│   │   ├── 1.2.1 — What Is JavaScript?
│   │   ├── 1.2.2 — JavaScript Language Characteristics
│   │   ├── 1.2.3 — JavaScript and ECMAScript
│   │   ├── 1.2.4 — Client-Side and Server-Side Execution
│   │   └── 1.2.5 — Language Features versus Host APIs
│   ├── Lesson 1.3 — JavaScript Development Environment
│   │   ├── 1.3.1 — Code Editors and Development Tools
│   │   ├── 1.3.2 — Browser Developer Consoles
│   │   ├── 1.3.3 — Installing Node.js
│   │   ├── 1.3.4 — Runtime Version Verification
│   │   └── 1.3.5 — Interactive JavaScript Environments
│   ├── Lesson 1.4 — Running JavaScript Programs
│   │   ├── 1.4.1 — JavaScript Source Files
│   │   ├── 1.4.2 — Executing Scripts in Browsers
│   │   ├── 1.4.3 — Executing Scripts with Node.js
│   │   ├── 1.4.4 — Console Output and Execution Results
│   │   └── 1.4.5 — JavaScript Engines and Host Environments
│   └── Lesson 1.5 — JavaScript Syntax and Program Structure
│       ├── 1.5.1 — Statements and Expressions
│       ├── 1.5.2 — Code Blocks and Whitespace
│       ├── 1.5.3 — Keywords, Identifiers and Comments
│       ├── 1.5.4 — Semicolons and Automatic Semicolon Insertion
│       └── 1.5.5 — Strict Mode and Syntax Errors
│
├── 02. Variables, Values and Data Types
│   ├── Lesson 2.1 — Variable Declarations and Assignment
│   │   ├── 2.1.1 — Variables and Named Bindings
│   │   ├── 2.1.2 — Declaring Variables with let
│   │   ├── 2.1.3 — Declaring Constants with const
│   │   ├── 2.1.4 — Legacy var Declarations
│   │   └── 2.1.5 — Initialization, Reassignment and Naming
│   ├── Lesson 2.2 — Primitive Data Types
│   │   ├── 2.2.1 — Number and BigInt
│   │   ├── 2.2.2 — String
│   │   ├── 2.2.3 — Boolean
│   │   ├── 2.2.4 — Undefined and Null
│   │   └── 2.2.5 — Symbol and Unique Primitive Values
│   ├── Lesson 2.3 — Objects and Reference Semantics
│   │   ├── 2.3.1 — Primitive Values versus Objects
│   │   ├── 2.3.2 — Object Identity
│   │   ├── 2.3.3 — Reference Sharing through Assignment
│   │   ├── 2.3.4 — Mutation and Immutability
│   │   └── 2.3.5 — Constant Bindings and Mutable Objects
│   ├── Lesson 2.4 — Dynamic Typing and Type Inspection
│   │   ├── 2.4.1 — Dynamic Type Behavior
│   │   ├── 2.4.2 — The typeof Operator
│   │   ├── 2.4.3 — The instanceof Operator
│   │   ├── 2.4.4 — Array and Null Type Detection
│   │   └── 2.4.5 — Type Validation and Runtime Errors
│   └── Lesson 2.5 — Type Conversion and Coercion
│       ├── 2.5.1 — Explicit String Conversion
│       ├── 2.5.2 — Explicit Numeric Conversion
│       ├── 2.5.3 — Boolean Conversion
│       ├── 2.5.4 — Implicit Type Coercion
│       └── 2.5.5 — Conversion Failures and Coercion Pitfalls
│
├── 03. Numbers, Operators and Expressions
│   ├── Lesson 3.1 — Numeric Representation and Arithmetic
│   │   ├── 3.1.1 — JavaScript Number Representation
│   │   ├── 3.1.2 — Arithmetic Operators
│   │   ├── 3.1.3 — Floating-Point Precision
│   │   ├── 3.1.4 — Safe Integer Boundaries
│   │   └── 3.1.5 — NaN, Infinity and Signed Zero
│   ├── Lesson 3.2 — BigInt and Numeric Utilities
│   │   ├── 3.2.1 — Creating BigInt Values
│   │   ├── 3.2.2 — Arbitrary-Precision Integer Arithmetic
│   │   ├── 3.2.3 — Number and BigInt Compatibility
│   │   ├── 3.2.4 — Numeric Parsing and Validation
│   │   └── 3.2.5 — Rounding and Mathematical Functions
│   ├── Lesson 3.3 — Assignment and Bitwise Operators
│   │   ├── 3.3.1 — Compound Assignment Operators
│   │   ├── 3.3.2 — Increment and Decrement
│   │   ├── 3.3.3 — Binary Representation and Bitwise Operations
│   │   ├── 3.3.4 — Signed and Unsigned Bit Shifts
│   │   └── 3.3.5 — Bit Masks and Integer Conversion
│   ├── Lesson 3.4 — Comparison and Equality
│   │   ├── 3.4.1 — Relational Operators
│   │   ├── 3.4.2 — Loose Equality
│   │   ├── 3.4.3 — Strict Equality
│   │   ├── 3.4.4 — Object.is and SameValueZero
│   │   └── 3.4.5 — Primitive and Object Comparisons
│   └── Lesson 3.5 — Logical Operators and Expression Evaluation
│       ├── 3.5.1 — Logical AND, OR and NOT
│       ├── 3.5.2 — Truthy and Falsy Values
│       ├── 3.5.3 — Short-Circuit Evaluation
│       ├── 3.5.4 — Nullish Coalescing and Logical Assignment
│       └── 3.5.5 — Operator Precedence and Associativity
│
├── 04. Strings and Text Processing
│   ├── Lesson 4.1 — String Fundamentals
│   │   ├── 4.1.1 — String Literals
│   │   ├── 4.1.2 — Single and Double Quotes
│   │   ├── 4.1.3 — Escape Sequences
│   │   ├── 4.1.4 — String Immutability
│   │   └── 4.1.5 — String Length and Character Access
│   ├── Lesson 4.2 — Template Literals and String Construction
│   │   ├── 4.2.1 — String Concatenation
│   │   ├── 4.2.2 — Template Literal Syntax
│   │   ├── 4.2.3 — Expression Interpolation
│   │   ├── 4.2.4 — Multiline Strings
│   │   └── 4.2.5 — Tagged Template Literals
│   ├── Lesson 4.3 — String Searching and Extraction
│   │   ├── 4.3.1 — indexOf and lastIndexOf
│   │   ├── 4.3.2 — includes, startsWith and endsWith
│   │   ├── 4.3.3 — slice and substring
│   │   ├── 4.3.4 — Splitting Strings into Components
│   │   └── 4.3.5 — Searching and Extracting Structured Text
│   ├── Lesson 4.4 — String Transformation and Formatting
│   │   ├── 4.4.1 — Uppercase and Lowercase Conversion
│   │   ├── 4.4.2 — Whitespace Removal
│   │   ├── 4.4.3 — replace and replaceAll
│   │   ├── 4.4.4 — Padding and Repetition
│   │   └── 4.4.5 — Text Normalization Pipelines
│   └── Lesson 4.5 — Unicode and International Text
│       ├── 4.5.1 — Unicode Code Points
│       ├── 4.5.2 — UTF-16 Code Units and Surrogate Pairs
│       ├── 4.5.3 — Code Point Iteration
│       ├── 4.5.4 — Unicode Normalization
│       └── 4.5.5 — Grapheme Boundaries and Locale-Aware Text
│
├── 05. Conditional Logic and Decision-Making
│   ├── Lesson 5.1 — Input, Output and Validation
│   │   ├── 5.1.1 — Console Output Methods
│   │   ├── 5.1.2 — Input Sources in JavaScript Environments
│   │   ├── 5.1.3 — Parsing Input Values
│   │   ├── 5.1.4 — Validating Input Types and Ranges
│   │   └── 5.1.5 — Input-Processing-Output Programs
│   ├── Lesson 5.2 — Conditional Statements
│   │   ├── 5.2.1 — The if Statement
│   │   ├── 5.2.2 — The else Clause
│   │   ├── 5.2.3 — The else-if Chain
│   │   ├── 5.2.4 — Nested Conditional Blocks
│   │   └── 5.2.5 — Branch Evaluation Order
│   ├── Lesson 5.3 — Switch Statements
│   │   ├── 5.3.1 — Switch Expression Evaluation
│   │   ├── 5.3.2 — Case Matching
│   │   ├── 5.3.3 — Break and Fall-Through
│   │   ├── 5.3.4 — Default Cases
│   │   └── 5.3.5 — Switch versus Conditional Chains
│   ├── Lesson 5.4 — Conditional Expressions and Safe Access
│   │   ├── 5.4.1 — The Ternary Operator
│   │   ├── 5.4.2 — Conditional Value Selection
│   │   ├── 5.4.3 — Optional Chaining
│   │   ├── 5.4.4 — Fallback Values and Missing Properties
│   │   └── 5.4.5 — Readable Conditional Expressions
│   └── Lesson 5.5 — Decision-Based Program Design
│       ├── 5.5.1 — Decision Tables
│       ├── 5.5.2 — Combining Validation Rules
│       ├── 5.5.3 — Boundary Conditions
│       ├── 5.5.4 — Simplifying Nested Decisions
│       └── 5.5.5 — Tracing and Testing Branch Behavior
│
└── 06. Loops and Iterative Problem Solving
    ├── Lesson 6.1 — While and Do-While Loops
    │   ├── 6.1.1 — Repetitive Program Execution
    │   ├── 6.1.2 — While Loop Conditions
    │   ├── 6.1.3 — Do-While Execution
    │   ├── 6.1.4 — Loop Initialization and State Updates
    │   └── 6.1.5 — Loop Termination and Infinite Loops
    ├── Lesson 6.2 — For Loop Fundamentals
    │   ├── 6.2.1 — Initialization, Condition and Update
    │   ├── 6.2.2 — Counter-Based Iteration
    │   ├── 6.2.3 — Traversing Strings
    │   ├── 6.2.4 — Traversing Arrays
    │   └── 6.2.5 — Forward and Reverse Iteration
    ├── Lesson 6.3 — For-Of and For-In Loops
    │   ├── 6.3.1 — Iterating over Iterable Values
    │   ├── 6.3.2 — Enumerating Object Property Keys
    │   ├── 6.3.3 — Own and Inherited Properties
    │   ├── 6.3.4 — For-In versus For-Of
    │   └── 6.3.5 — Selecting Appropriate Iteration Constructs
    ├── Lesson 6.4 — Loop Control and Nested Iteration
    │   ├── 6.4.1 — The break Statement
    │   ├── 6.4.2 — The continue Statement
    │   ├── 6.4.3 — Labeled Statements
    │   ├── 6.4.4 — Nested Loop Execution
    │   └── 6.4.5 — Grid Traversal and Nested Iteration Costs
    └── Lesson 6.5 — Iterative Problem-Solving Patterns
        ├── 6.5.1 — Counters and Accumulators
        ├── 6.5.2 — Minimum and Maximum Tracking
        ├── 6.5.3 — Searching and Early Termination
        ├── 6.5.4 — Sentinel-Controlled Iteration
        └── 6.5.5 — Loop Tracing and Off-by-One Errors
```

## Part 2 — Collections, Functions and Object-Oriented Programming

```text
JavaScript
├── 07. Arrays and Indexed Collections
│   ├── Lesson 7.1 — Array Fundamentals
│   │   ├── 7.1.1 — Creating Arrays
│   │   ├── 7.1.2 — Ordered Elements and Indexing
│   │   ├── 7.1.3 — Array Length and Dynamic Growth
│   │   ├── 7.1.4 — Reading and Updating Elements
│   │   └── 7.1.5 — Sparse Arrays and Empty Slots
│   ├── Lesson 7.2 — Array Modification and Extraction
│   │   ├── 7.2.1 — Adding Elements with push and unshift
│   │   ├── 7.2.2 — Removing Elements with pop and shift
│   │   ├── 7.2.3 — Inserting and Removing with splice
│   │   ├── 7.2.4 — Extracting Subarrays with slice
│   │   └── 7.2.5 — Mutating versus Non-Mutating Operations
│   ├── Lesson 7.3 — Array Searching and Ordering
│   │   ├── 7.3.1 — indexOf and includes
│   │   ├── 7.3.2 — Finding Elements and Their Positions
│   │   ├── 7.3.3 — Sorting with Comparator Functions
│   │   ├── 7.3.4 — Reversing and Copy-Based Sorting
│   │   └── 7.3.5 — Search and Sort Complexity
│   ├── Lesson 7.4 — Array Traversal and Transformation
│   │   ├── 7.4.1 — Traversing Arrays with forEach
│   │   ├── 7.4.2 — Mapping Values with map
│   │   ├── 7.4.3 — Filtering Values with filter
│   │   ├── 7.4.4 — Testing Elements with some and every
│   │   └── 7.4.5 — Aggregating Values with reduce
│   └── Lesson 7.5 — Nested Arrays and Array Utilities
│       ├── 7.5.1 — Multidimensional Arrays
│       ├── 7.5.2 — Array.from and Array.of
│       ├── 7.5.3 — Flattening with flat and flatMap
│       ├── 7.5.4 — Shallow Copies and Nested References
│       └── 7.5.5 — Array Transformation Pipelines
│
├── 08. Objects and Structured Data
│   ├── Lesson 8.1 — Object Fundamentals
│   │   ├── 8.1.1 — Objects as Property Collections
│   │   ├── 8.1.2 — Object Literal Syntax
│   │   ├── 8.1.3 — Dot and Bracket Notation
│   │   ├── 8.1.4 — Computed Property Names
│   │   └── 8.1.5 — Adding, Updating and Deleting Properties
│   ├── Lesson 8.2 — Object Properties and Methods
│   │   ├── 8.2.1 — Data Properties
│   │   ├── 8.2.2 — Method Shorthand Syntax
│   │   ├── 8.2.3 — Property Value Shorthand
│   │   ├── 8.2.4 — Getter and Setter Properties
│   │   └── 8.2.5 — Method Invocation and Object State
│   ├── Lesson 8.3 — Object Inspection and Traversal
│   │   ├── 8.3.1 — Object.keys
│   │   ├── 8.3.2 — Object.values
│   │   ├── 8.3.3 — Object.entries and Object.fromEntries
│   │   ├── 8.3.4 — Property Existence and Object.hasOwn
│   │   └── 8.3.5 — Property Enumeration Order
│   ├── Lesson 8.4 — Destructuring, Rest and Spread
│   │   ├── 8.4.1 — Array Destructuring
│   │   ├── 8.4.2 — Object Destructuring
│   │   ├── 8.4.3 — Renaming, Defaults and Nested Patterns
│   │   ├── 8.4.4 — Rest Properties and Elements
│   │   └── 8.4.5 — Spread Syntax and Collection Construction
│   └── Lesson 8.5 — Object Copying and Immutable Transformations
│       ├── 8.5.1 — Object Reference Aliasing
│       ├── 8.5.2 — Shallow Copying with Object.assign and Spread
│       ├── 8.5.3 — Deep Copying and structuredClone
│       ├── 8.5.4 — Nested Immutable Updates
│       └── 8.5.5 — Structural Sharing and Copying Trade-offs
│
├── 09. Maps, Sets and Specialized Collections
│   ├── Lesson 9.1 — Map Fundamentals
│   │   ├── 9.1.1 — Key-Value Associations
│   │   ├── 9.1.2 — Creating and Updating Maps
│   │   ├── 9.1.3 — Map Key Types and Equality
│   │   ├── 9.1.4 — Lookup, Membership and Deletion
│   │   └── 9.1.5 — Map Traversal and Insertion Order
│   ├── Lesson 9.2 — Set Fundamentals and Set Operations
│   │   ├── 9.2.1 — Unique Values and Set Construction
│   │   ├── 9.2.2 — Adding, Removing and Testing Values
│   │   ├── 9.2.3 — Deduplication with Sets
│   │   ├── 9.2.4 — Union, Intersection and Difference
│   │   └── 9.2.5 — Subsets, Supersets and Symmetric Difference
│   ├── Lesson 9.3 — WeakMap and WeakSet
│   │   ├── 9.3.1 — Strong and Weak References
│   │   ├── 9.3.2 — WeakMap Keys and Object Metadata
│   │   ├── 9.3.3 — WeakSet Membership Tracking
│   │   ├── 9.3.4 — Garbage Collection and Weak Collections
│   │   └── 9.3.5 — Weak Collection Limitations
│   ├── Lesson 9.4 — Collection-Based Problem Solving
│   │   ├── 9.4.1 — Frequency Counting
│   │   ├── 9.4.2 — Grouping Records by Key
│   │   ├── 9.4.3 — Lookup Tables and Indexes
│   │   ├── 9.4.4 — Stack and Queue Behavior
│   │   └── 9.4.5 — Collection-Based Deduplication and Matching
│   └── Lesson 9.5 — Collection Selection and Performance
│       ├── 9.5.1 — Arrays versus Sets
│       ├── 9.5.2 — Objects versus Maps
│       ├── 9.5.3 — Lookup and Traversal Complexity
│       ├── 9.5.4 — Ordering and Memory Trade-offs
│       └── 9.5.5 — Selecting Collections for Application Requirements
│
├── 10. Functions and Modular Program Design
│   ├── Lesson 10.1 — Function Fundamentals
│   │   ├── 10.1.1 — Reusable Blocks of Behavior
│   │   ├── 10.1.2 — Function Declarations
│   │   ├── 10.1.3 — Function Expressions
│   │   ├── 10.1.4 — Function Invocation
│   │   └── 10.1.5 — Return Values and Implicit Undefined
│   ├── Lesson 10.2 — Parameters and Arguments
│   │   ├── 10.2.1 — Formal Parameters and Actual Arguments
│   │   ├── 10.2.2 — Missing and Additional Arguments
│   │   ├── 10.2.3 — Default Parameters
│   │   ├── 10.2.4 — Rest Parameters and the arguments Object
│   │   └── 10.2.5 — Passing Values and Shared Object References
│   ├── Lesson 10.3 — Arrow Functions
│   │   ├── 10.3.1 — Arrow Function Syntax
│   │   ├── 10.3.2 — Concise and Block Function Bodies
│   │   ├── 10.3.3 — Implicit Return Values
│   │   ├── 10.3.4 — Returning Object Literals
│   │   └── 10.3.5 — Arrow versus Traditional Functions
│   ├── Lesson 10.4 — Function Scope and Recursion
│   │   ├── 10.4.1 — Local and Outer Variables
│   │   ├── 10.4.2 — Recursive Function Calls
│   │   ├── 10.4.3 — Base Cases and Recursive Progress
│   │   ├── 10.4.4 — Call Stack and Recursive Execution
│   │   └── 10.4.5 — Recursive versus Iterative Solutions
│   └── Lesson 10.5 — Function Design and Composition
│       ├── 10.5.1 — Single-Responsibility Functions
│       ├── 10.5.2 — Input and Output Contracts
│       ├── 10.5.3 — Guard Clauses and Early Returns
│       ├── 10.5.4 — Function Documentation with JSDoc
│       └── 10.5.5 — Combining Functions into Complete Programs
│
├── 11. Functional Programming and Closures
│   ├── Lesson 11.1 — Functions as First-Class Values
│   │   ├── 11.1.1 — Functions as Objects
│   │   ├── 11.1.2 — Assigning Functions to Variables
│   │   ├── 11.1.3 — Passing Functions as Arguments
│   │   ├── 11.1.4 — Returning Functions from Functions
│   │   └── 11.1.5 — Higher-Order Functions
│   ├── Lesson 11.2 — Callbacks and Behavioral Abstraction
│   │   ├── 11.2.1 — Callback Functions
│   │   ├── 11.2.2 — Synchronous Callback Execution
│   │   ├── 11.2.3 — Predicate and Comparator Functions
│   │   ├── 11.2.4 — Parameterizing Behavior
│   │   └── 11.2.5 — Callback Contracts and Side Effects
│   ├── Lesson 11.3 — Lexical Scope and Closures
│   │   ├── 11.3.1 — Nested Functions
│   │   ├── 11.3.2 — Lexical Variable Resolution
│   │   ├── 11.3.3 — Capturing Outer Variable Bindings
│   │   ├── 11.3.4 — Closure Lifetime and Retained State
│   │   └── 11.3.5 — Closures in Loops
│   ├── Lesson 11.4 — Closure-Based Design Patterns
│   │   ├── 11.4.1 — Function Factories
│   │   ├── 11.4.2 — Private State through Closures
│   │   ├── 11.4.3 — Immediately Invoked Function Expressions
│   │   ├── 11.4.4 — Memoization
│   │   └── 11.4.5 — Stateful and Stateless Function Design
│   └── Lesson 11.5 — Functional Composition and Immutable Data
│       ├── 11.5.1 — Pure Functions and Referential Transparency
│       ├── 11.5.2 — Isolating Side Effects
│       ├── 11.5.3 — Currying and Partial Application
│       ├── 11.5.4 — Function Composition and Pipelines
│       └── 11.5.5 — Functional versus Imperative Trade-offs
│
└── 12. Object-Oriented Programming and Classes
    ├── Lesson 12.1 — Object-Oriented Programming Foundations
    │   ├── 12.1.1 — Object State and Behavior
    │   ├── 12.1.2 — Reusable Object Construction
    │   ├── 12.1.3 — Factory Functions
    │   ├── 12.1.4 — Constructor Functions and new
    │   └── 12.1.5 — Modeling Related Domain Objects
    ├── Lesson 12.2 — The this Keyword and Function Binding
    │   ├── 12.2.1 — Method Invocation and Receiver Binding
    │   ├── 12.2.2 — Default and Explicit this Binding
    │   ├── 12.2.3 — The call and apply Methods
    │   ├── 12.2.4 — The bind Method
    │   └── 12.2.5 — Lexical this in Arrow Functions
    ├── Lesson 12.3 — JavaScript Class Fundamentals
    │   ├── 12.3.1 — Class Declarations and Expressions
    │   ├── 12.3.2 — Constructors and Instance Initialization
    │   ├── 12.3.3 — Instance Methods and Public Fields
    │   ├── 12.3.4 — Static Methods and Static Fields
    │   └── 12.3.5 — Class Getters and Setters
    ├── Lesson 12.4 — Encapsulation and Inheritance
    │   ├── 12.4.1 — Private Class Fields and Methods
    │   ├── 12.4.2 — State Validation and Object Invariants
    │   ├── 12.4.3 — Class Inheritance with extends
    │   ├── 12.4.4 — Superclass Access with super
    │   └── 12.4.5 — Method Overriding and Polymorphism
    └── Lesson 12.5 — Composition and Object-Oriented Design
        ├── 12.5.1 — Association and Composition
        ├── 12.5.2 — Delegating Behavior
        ├── 12.5.3 — Mixins and Reusable Capabilities
        ├── 12.5.4 — Dependency Injection Fundamentals
        └── 12.5.5 — Composition versus Inheritance
```

## Part 3 — Advanced Language Features and Runtime Mechanisms

```text
JavaScript
├── 13. Prototypes, Property Descriptors and Metaprogramming
│   ├── Lesson 13.1 — Prototype-Based Inheritance
│   │   ├── 13.1.1 — Internal Object Prototypes
│   │   ├── 13.1.2 — Prototype Chains
│   │   ├── 13.1.3 — Property Lookup and Delegation
│   │   ├── 13.1.4 — Object.create and Prototype Assignment
│   │   └── 13.1.5 — Constructor Prototypes and Class Relationships
│   ├── Lesson 13.2 — Property Descriptors and Object Integrity
│   │   ├── 13.2.1 — Writable, Enumerable and Configurable Attributes
│   │   ├── 13.2.2 — Data and Accessor Descriptors
│   │   ├── 13.2.3 — Object.defineProperty and Descriptor Inspection
│   │   ├── 13.2.4 — Preventing Extensions and Sealing Objects
│   │   └── 13.2.5 — Object.freeze and Shallow Immutability
│   ├── Lesson 13.3 — Advanced Class and Constructor Semantics
│   │   ├── 13.3.1 — Instance Creation and Constructor Return Values
│   │   ├── 13.3.2 — The new.target Meta-Property
│   │   ├── 13.3.3 — Instance and Static Prototype Chains
│   │   ├── 13.3.4 — Class Field Initialization and Static Blocks
│   │   └── 13.3.5 — Subclass Construction and Built-in Types
│   ├── Lesson 13.4 — Symbols and Language Customization
│   │   ├── 13.4.1 — Symbol Identity and Property Keys
│   │   ├── 13.4.2 — Global Symbol Registry
│   │   ├── 13.4.3 — Well-Known Symbols
│   │   ├── 13.4.4 — Custom Primitive Conversion
│   │   └── 13.4.5 — Customizing Instance Checks and Object Representation
│   └── Lesson 13.5 — Proxy and Reflect APIs
│       ├── 13.5.1 — Intercepting Object Operations
│       ├── 13.5.2 — Proxy Targets, Handlers and Traps
│       ├── 13.5.3 — Reflect and Default Operation Forwarding
│       ├── 13.5.4 — Proxy Invariants and Revocable Proxies
│       └── 13.5.5 — Validation, Observation and Proxy Limitations
│
├── 14. Execution Contexts, Scope and Memory Management
│   ├── Lesson 14.1 — Scope and Lexical Environments
│   │   ├── 14.1.1 — Global Scope
│   │   ├── 14.1.2 — Function Scope
│   │   ├── 14.1.3 — Block and Module Scope
│   │   ├── 14.1.4 — Lexical Environment Chains
│   │   └── 14.1.5 — Variable Shadowing and Name Resolution
│   ├── Lesson 14.2 — Declaration Instantiation and Hoisting
│   │   ├── 14.2.1 — Binding Creation and Initialization
│   │   ├── 14.2.2 — Function Declaration Availability
│   │   ├── 14.2.3 — var Declaration Hoisting
│   │   ├── 14.2.4 — Temporal Dead Zone
│   │   └── 14.2.5 — let, const and Class Initialization Rules
│   ├── Lesson 14.3 — JavaScript Execution Contexts
│   │   ├── 14.3.1 — Global and Function Execution Contexts
│   │   ├── 14.3.2 — Execution Context Creation
│   │   ├── 14.3.3 — Call Stack Organization
│   │   ├── 14.3.4 — Function Invocation and Context Removal
│   │   └── 14.3.5 — Stack Overflow and Execution Tracing
│   ├── Lesson 14.4 — JavaScript Engine Architecture
│   │   ├── 14.4.1 — Parsing Source Code and Abstract Syntax Trees
│   │   ├── 14.4.2 — Intermediate Representation and Bytecode
│   │   ├── 14.4.3 — Interpretation and Just-in-Time Compilation
│   │   ├── 14.4.4 — Object Shapes and Inline Caches
│   │   └── 14.4.5 — Runtime Optimization and Deoptimization
│   └── Lesson 14.5 — Memory Allocation and Garbage Collection
│       ├── 14.5.1 — Object Allocation and Reachability
│       ├── 14.5.2 — Garbage Collection Roots and Reference Graphs
│       ├── 14.5.3 — Mark-and-Sweep and Generational Collection
│       ├── 14.5.4 — WeakRef and FinalizationRegistry Limitations
│       └── 14.5.5 — Retained Objects, Closures and Memory Leaks
│
├── 15. Iterators, Generators and Lazy Evaluation
│   ├── Lesson 15.1 — Iterable and Iterator Protocols
│   │   ├── 15.1.1 — Iteration as a Language Protocol
│   │   ├── 15.1.2 — Symbol.iterator
│   │   ├── 15.1.3 — The next Method
│   │   ├── 15.1.4 — Iterator Result Objects
│   │   └── 15.1.5 — Built-in Iterables and Iterator Consumption
│   ├── Lesson 15.2 — Custom Iterables and Iterators
│   │   ├── 15.2.1 — Implementing Iterator Objects
│   │   ├── 15.2.2 — Maintaining Iteration State
│   │   ├── 15.2.3 — Repeatable and Single-Pass Iteration
│   │   ├── 15.2.4 — Finite and Infinite Sequences
│   │   └── 15.2.5 — Iterator Cleanup and Early Termination
│   ├── Lesson 15.3 — Generator Functions
│   │   ├── 15.3.1 — Generator Function Syntax
│   │   ├── 15.3.2 — Generator Object Creation
│   │   ├── 15.3.3 — Suspension and Resumption with yield
│   │   ├── 15.3.4 — Generator State and Completion
│   │   └── 15.3.5 — Generator-Based Sequence Construction
│   ├── Lesson 15.4 — Advanced Generator Operations
│   │   ├── 15.4.1 — Passing Values through next
│   │   ├── 15.4.2 — Injecting Exceptions with throw
│   │   ├── 15.4.3 — Ending Generators with return
│   │   ├── 15.4.4 — Delegating Iteration with yield*
│   │   └── 15.4.5 — Generator Cleanup with try-finally
│   └── Lesson 15.5 — Lazy Data Processing
│       ├── 15.5.1 — Eager versus Lazy Evaluation
│       ├── 15.5.2 — Lazy Mapping and Filtering
│       ├── 15.5.3 — Iterator Helper Operations
│       ├── 15.5.4 — Chaining and Limiting Sequences
│       └── 15.5.5 — Memory-Efficient Processing Pipelines
│
├── 16. Exceptions and Reliable Error Handling
│   ├── Lesson 16.1 — JavaScript Errors and Failure Categories
│   │   ├── 16.1.1 — Syntax and Runtime Errors
│   │   ├── 16.1.2 — Logical Errors
│   │   ├── 16.1.3 — ReferenceError and TypeError
│   │   ├── 16.1.4 — RangeError and Other Built-in Errors
│   │   └── 16.1.5 — Error Messages and Stack Traces
│   ├── Lesson 16.2 — Exception Handling
│   │   ├── 16.2.1 — The try Block
│   │   ├── 16.2.2 — The catch Block
│   │   ├── 16.2.3 — Catch Bindings and Error Inspection
│   │   ├── 16.2.4 — Exception Propagation and Stack Unwinding
│   │   └── 16.2.5 — Handling versus Propagating Errors
│   ├── Lesson 16.3 — Throwing and Designing Errors
│   │   ├── 16.3.1 — The throw Statement
│   │   ├── 16.3.2 — Creating Error Objects
│   │   ├── 16.3.3 — Custom Error Classes
│   │   ├── 16.3.4 — Error Causes and Context Preservation
│   │   └── 16.3.5 — AggregateError and Multiple Failures
│   ├── Lesson 16.4 — Resource Cleanup and Exception Safety
│   │   ├── 16.4.1 — The finally Block
│   │   ├── 16.4.2 — Cleanup after Successful Execution
│   │   ├── 16.4.3 — Cleanup after Exceptions
│   │   ├── 16.4.4 — Return and Throw Behavior in finally
│   │   └── 16.4.5 — Explicit Resource Management and Compatibility
│   └── Lesson 16.5 — Defensive Programming and Error Boundaries
│       ├── 16.5.1 — Validating Function Inputs
│       ├── 16.5.2 — Preconditions and Postconditions
│       ├── 16.5.3 — Recoverable and Unrecoverable Failures
│       ├── 16.5.4 — Result-Based Error Modeling
│       └── 16.5.5 — Preserving Error Information across Application Layers
│
├── 17. Modules, Packages and Dependency Management
│   ├── Lesson 17.1 — JavaScript Module Fundamentals
│   │   ├── 17.1.1 — Organizing Code into Modules
│   │   ├── 17.1.2 — Named Exports
│   │   ├── 17.1.3 — Default Exports
│   │   ├── 17.1.4 — Import Declarations and Aliases
│   │   └── 17.1.5 — Module Scope and Automatic Strict Mode
│   ├── Lesson 17.2 — ECMAScript Module Execution
│   │   ├── 17.2.1 — Module Dependency Graphs
│   │   ├── 17.2.2 — Module Loading and Linking
│   │   ├── 17.2.3 — Module Evaluation Order
│   │   ├── 17.2.4 — Live Bindings and Circular Dependencies
│   │   └── 17.2.5 — Dynamic Imports and Top-Level Await
│   ├── Lesson 17.3 — CommonJS and Module Interoperability
│   │   ├── 17.3.1 — The CommonJS Module Format
│   │   ├── 17.3.2 — require and module.exports
│   │   ├── 17.3.3 — Module Resolution and Caching
│   │   ├── 17.3.4 — CommonJS versus ECMAScript Modules
│   │   └── 17.3.5 — Interoperability and Format Compatibility
│   ├── Lesson 17.4 — npm and JavaScript Packages
│   │   ├── 17.4.1 — Package Registries and Package Managers
│   │   ├── 17.4.2 — The package.json Manifest
│   │   ├── 17.4.3 — Installing and Removing Dependencies
│   │   ├── 17.4.4 — Production and Development Dependencies
│   │   └── 17.4.5 — Package Scripts and Local Commands
│   └── Lesson 17.5 — Dependency Resolution and Package Design
│       ├── 17.5.1 — Semantic Versioning and Version Ranges
│       ├── 17.5.2 — Lockfiles and Reproducible Installation
│       ├── 17.5.3 — Transitive and Peer Dependencies
│       ├── 17.5.4 — Package Entry Points and Exports
│       └── 17.5.5 — Dependency Conflicts and Public API Boundaries
│
└── 18. Standard Library and Data Representation
    ├── Lesson 18.1 — Mathematical and Random Utilities
    │   ├── 18.1.1 — Math Constants and Functions
    │   ├── 18.1.2 — Rounding, Clamping and Numeric Boundaries
    │   ├── 18.1.3 — Exponents, Logarithms and Trigonometry
    │   ├── 18.1.4 — Pseudorandom Number Generation
    │   └── 18.1.5 — Randomness Limitations and Secure Alternatives
    ├── Lesson 18.2 — Dates, Times and Internationalization
    │   ├── 18.2.1 — Date Objects and Epoch Timestamps
    │   ├── 18.2.2 — Date Parsing and Date-Time Arithmetic
    │   ├── 18.2.3 — UTC, Local Time and Time Zones
    │   ├── 18.2.4 — Locale-Aware Formatting with Intl
    │   └── 18.2.5 — Temporal Concepts and Runtime Compatibility
    ├── Lesson 18.3 — Regular Expressions
    │   ├── 18.3.1 — Regular Expression Syntax and Flags
    │   ├── 18.3.2 — Character Classes and Quantifiers
    │   ├── 18.3.3 — Groups, Assertions and Alternation
    │   ├── 18.3.4 — Matching, Extracting and Replacing Text
    │   └── 18.3.5 — Backtracking and Regular Expression Safety
    ├── Lesson 18.4 — JSON and Data Serialization
    │   ├── 18.4.1 — JSON Structure and Supported Data Types
    │   ├── 18.4.2 — Serializing Values with JSON.stringify
    │   ├── 18.4.3 — Parsing Values with JSON.parse
    │   ├── 18.4.4 — Replacer, Reviver and toJSON
    │   └── 18.4.5 — Circular References and Serialization Limitations
    └── Lesson 18.5 — Binary Data and Typed Arrays
        ├── 18.5.1 — ArrayBuffer and Binary Memory
        ├── 18.5.2 — Typed Array Views
        ├── 18.5.3 — DataView and Byte Order
        ├── 18.5.4 — TextEncoder and TextDecoder
        └── 18.5.5 — Binary Data Transformation and Buffer Ownership
```

## Part 4 — Asynchronous Programming and Browser APIs

```text
JavaScript
├── 19. Asynchronous Execution and the Event Loop
│   ├── Lesson 19.1 — Asynchronous Programming Foundations
│   │   ├── 19.1.1 — Synchronous and Asynchronous Execution
│   │   ├── 19.1.2 — Blocking and Non-Blocking Operations
│   │   ├── 19.1.3 — Delegating Work to Host Environments
│   │   ├── 19.1.4 — Asynchronous Completion Notifications
│   │   └── 19.1.5 — Concurrency versus Parallelism
│   ├── Lesson 19.2 — Callbacks and Timer APIs
│   │   ├── 19.2.1 — Deferred Callback Execution
│   │   ├── 19.2.2 — Scheduling Work with setTimeout
│   │   ├── 19.2.3 — Repeated Execution with setInterval
│   │   ├── 19.2.4 — Cancelling Scheduled Timers
│   │   └── 19.2.5 — Timer Delays, Drift and Scheduling Limitations
│   ├── Lesson 19.3 — Event Loop Architecture
│   │   ├── 19.3.1 — JavaScript Call Stack
│   │   ├── 19.3.2 — Host APIs and Asynchronous Operations
│   │   ├── 19.3.3 — Tasks and Task Queues
│   │   ├── 19.3.4 — Run-to-Completion Execution
│   │   └── 19.3.5 — Event Loop Scheduling and Execution Order
│   ├── Lesson 19.4 — Microtasks and Scheduling Priority
│   │   ├── 19.4.1 — Microtask Queue Fundamentals
│   │   ├── 19.4.2 — Promise Reaction Jobs
│   │   ├── 19.4.3 — Scheduling with queueMicrotask
│   │   ├── 19.4.4 — Microtask Checkpoints
│   │   └── 19.4.5 — Starvation and Task Scheduling Trade-offs
│   └── Lesson 19.5 — Asynchronous Callback Patterns
│       ├── 19.5.1 — Completion and Error Callbacks
│       ├── 19.5.2 — Sequential Asynchronous Dependencies
│       ├── 19.5.3 — Nested Callbacks and Inversion of Control
│       ├── 19.5.4 — Concurrent Callback Coordination
│       └── 19.5.5 — Transitioning from Callbacks to Promises
│
├── 20. Promises and Asynchronous Composition
│   ├── Lesson 20.1 — Promise Fundamentals
│   │   ├── 20.1.1 — Representing Future Results
│   │   ├── 20.1.2 — Pending, Fulfilled and Rejected States
│   │   ├── 20.1.3 — Constructing Promises
│   │   ├── 20.1.4 — Promise Resolution and Settlement
│   │   └── 20.1.5 — Consuming Results with then
│   ├── Lesson 20.2 — Promise Chaining
│   │   ├── 20.2.1 — Returned Values and New Promises
│   │   ├── 20.2.2 — Returning Promises from Handlers
│   │   ├── 20.2.3 — Thenable Assimilation
│   │   ├── 20.2.4 — Sequential Asynchronous Transformations
│   │   └── 20.2.5 — Missing Returns and Broken Promise Chains
│   ├── Lesson 20.3 — Promise Rejections and Recovery
│   │   ├── 20.3.1 — Rejecting Promises
│   │   ├── 20.3.2 — Handling Rejections with catch
│   │   ├── 20.3.3 — Exceptions inside Promise Handlers
│   │   ├── 20.3.4 — Cleanup with finally
│   │   └── 20.3.5 — Unhandled Rejections and Error Propagation
│   ├── Lesson 20.4 — Promise Combinators
│   │   ├── 20.4.1 — Promise.all and Coordinated Completion
│   │   ├── 20.4.2 — Promise.allSettled and Outcome Collection
│   │   ├── 20.4.3 — Promise.race and First Settlement
│   │   ├── 20.4.4 — Promise.any and First Fulfillment
│   │   └── 20.4.5 — Failure Semantics and Combinator Selection
│   └── Lesson 20.5 — Promise-Based Workflow Design
│       ├── 20.5.1 — Adapting Callback APIs to Promises
│       ├── 20.5.2 — Sequential and Concurrent Workflows
│       ├── 20.5.3 — Deferred Promise Resolution
│       ├── 20.5.4 — Promise Timeouts and Cancellation Limitations
│       └── 20.5.5 — Coordinating Dependent Asynchronous Operations
│
├── 21. Async-Await and Reliable Concurrent Workflows
│   ├── Lesson 21.1 — Async Functions and Await Expressions
│   │   ├── 21.1.1 — Declaring async Functions
│   │   ├── 21.1.2 — Automatic Promise Return Values
│   │   ├── 21.1.3 — Suspending Execution with await
│   │   ├── 21.1.4 — Resumption through Microtasks
│   │   └── 21.1.5 — Awaiting Non-Promise Values
│   ├── Lesson 21.2 — Asynchronous Error Handling
│   │   ├── 21.2.1 — Handling Awaited Rejections
│   │   ├── 21.2.2 — try-catch-finally in Async Functions
│   │   ├── 21.2.3 — Returning versus Awaiting Promises
│   │   ├── 21.2.4 — Propagating Errors across Async Boundaries
│   │   └── 21.2.5 — Avoiding Floating Promises
│   ├── Lesson 21.3 — Concurrent Async Operations
│   │   ├── 21.3.1 — Sequential Awaiting
│   │   ├── 21.3.2 — Starting Independent Operations Concurrently
│   │   ├── 21.3.3 — Coordinating Results with Promise Combinators
│   │   ├── 21.3.4 — Async Callbacks in Array Methods
│   │   └── 21.3.5 — Bounded Concurrency and Work Queues
│   ├── Lesson 21.4 — Cancellation, Timeouts and Retry Strategies
│   │   ├── 21.4.1 — Cooperative Cancellation
│   │   ├── 21.4.2 — AbortController and AbortSignal
│   │   ├── 21.4.3 — Timeout and Deadline Management
│   │   ├── 21.4.4 — Retries, Backoff and Jitter
│   │   └── 21.4.5 — Race Conditions and Stale Result Prevention
│   └── Lesson 21.5 — Asynchronous Iteration and Streaming
│       ├── 21.5.1 — The Async Iterable Protocol
│       ├── 21.5.2 — Async Iterator Result Promises
│       ├── 21.5.3 — The for-await-of Statement
│       ├── 21.5.4 — Async Generator Functions
│       └── 21.5.5 — Incremental Processing and Backpressure
│
├── 22. Document Object Model and Browser Rendering
│   ├── Lesson 22.1 — Browser Documents and DOM Foundations
│   │   ├── 22.1.1 — HTML Document Structure
│   │   ├── 22.1.2 — Document Object Model Trees
│   │   ├── 22.1.3 — Nodes, Elements and Text Nodes
│   │   ├── 22.1.4 — The document and window Objects
│   │   └── 22.1.5 — HTML Parsing and DOM Construction
│   ├── Lesson 22.2 — DOM Selection and Traversal
│   │   ├── 22.2.1 — Selecting Elements by ID
│   │   ├── 22.2.2 — querySelector and querySelectorAll
│   │   ├── 22.2.3 — Parent and Child Relationships
│   │   ├── 22.2.4 — Sibling Navigation and closest
│   │   └── 22.2.5 — Live Collections and Static Node Lists
│   ├── Lesson 22.3 — DOM Creation and Modification
│   │   ├── 22.3.1 — Creating Elements and Text Nodes
│   │   ├── 22.3.2 — Appending and Inserting Nodes
│   │   ├── 22.3.3 — Replacing, Removing and Cloning Nodes
│   │   ├── 22.3.4 — textContent, innerText and innerHTML
│   │   └── 22.3.5 — DocumentFragment and Batched DOM Updates
│   ├── Lesson 22.4 — Element Attributes, Styles and State
│   │   ├── 22.4.1 — HTML Attributes versus DOM Properties
│   │   ├── 22.4.2 — Reading and Updating Attributes
│   │   ├── 22.4.3 — Class Management with classList
│   │   ├── 22.4.4 — Inline Styles and Computed Styles
│   │   └── 22.4.5 — Data Attributes and Element State
│   └── Lesson 22.5 — Browser Rendering and DOM Performance
│       ├── 22.5.1 — DOM, CSSOM and Render Tree Relationships
│       ├── 22.5.2 — Style Calculation and Layout
│       ├── 22.5.3 — Painting and Compositing
│       ├── 22.5.4 — Layout Thrashing and Batched Updates
│       └── 22.5.5 — Animation Scheduling with requestAnimationFrame
│
├── 23. Browser Events, Forms and Interactive Applications
│   ├── Lesson 23.1 — Event-Driven Programming
│   │   ├── 23.1.1 — Browser Events and Event Objects
│   │   ├── 23.1.2 — Registering Event Listeners
│   │   ├── 23.1.3 — Mouse, Pointer and Keyboard Events
│   │   ├── 23.1.4 — Listener Options and Removal
│   │   └── 23.1.5 — Browser Default Actions
│   ├── Lesson 23.2 — Event Propagation and Delegation
│   │   ├── 23.2.1 — Event Capturing
│   │   ├── 23.2.2 — Target and Bubbling Phases
│   │   ├── 23.2.3 — target versus currentTarget
│   │   ├── 23.2.4 — preventDefault and Propagation Control
│   │   └── 23.2.5 — Event Delegation for Dynamic Elements
│   ├── Lesson 23.3 — Form Handling and Validation
│   │   ├── 23.3.1 — Form Elements and Input Values
│   │   ├── 23.3.2 — Input, Change and Submit Events
│   │   ├── 23.3.3 — Collecting Data with FormData
│   │   ├── 23.3.4 — Constraint Validation API
│   │   └── 23.3.5 — Accessible Error Feedback and Submission Control
│   ├── Lesson 23.4 — Application State and UI Updates
│   │   ├── 23.4.1 — Separating Application State from Presentation
│   │   ├── 23.4.2 — State Changes and DOM Synchronization
│   │   ├── 23.4.3 — Rendering Lists and Conditional Content
│   │   ├── 23.4.4 — Loading, Empty and Error States
│   │   └── 23.4.5 — Custom Events and Component Communication
│   └── Lesson 23.5 — Browser Components and Efficient Interactions
│       ├── 23.5.1 — Debouncing and Throttling
│       ├── 23.5.2 — Custom Elements and Component Lifecycles
│       ├── 23.5.3 — Shadow DOM and Encapsulation
│       ├── 23.5.4 — HTML Templates and Slots
│       └── 23.5.5 — Keyboard Navigation and Focus Management
│
└── 24. Browser Networking, Storage and Background Processing
    ├── Lesson 24.1 — HTTP and Browser Networking
    │   ├── 24.1.1 — URLs, HTTP Requests and Responses
    │   ├── 24.1.2 — HTTP Methods, Headers and Status Codes
    │   ├── 24.1.3 — Sending Requests with Fetch
    │   ├── 24.1.4 — Parsing Response Bodies and Handling Failures
    │   └── 24.1.5 — Origin Policies, CORS and Request Credentials
    ├── Lesson 24.2 — Browser Persistence and Storage
    │   ├── 24.2.1 — Cookies and Session Identifiers
    │   ├── 24.2.2 — localStorage and sessionStorage
    │   ├── 24.2.3 — IndexedDB Databases and Object Stores
    │   ├── 24.2.4 — IndexedDB Transactions and Queries
    │   └── 24.2.5 — Storage Quotas, Privacy and Data Lifecycle
    ├── Lesson 24.3 — Browser Files, Streams and Real-Time Communication
    │   ├── 24.3.1 — File, Blob and Object URL APIs
    │   ├── 24.3.2 — Reading Files and Multipart Uploads
    │   ├── 24.3.3 — ReadableStream and WritableStream
    │   ├── 24.3.4 — WebSocket Communication
    │   └── 24.3.5 — Server-Sent Events and Reconnection
    ├── Lesson 24.4 — Web Workers and Cross-Context Communication
    │   ├── 24.4.1 — Main Thread and Background Workers
    │   ├── 24.4.2 — Dedicated and Shared Web Workers
    │   ├── 24.4.3 — Message Passing with postMessage
    │   ├── 24.4.4 — Structured Cloning and Transferable Objects
    │   └── 24.4.5 — Worker Lifecycle and Background Computation
    └── Lesson 24.5 — Advanced Browser APIs and Offline Behavior
        ├── 24.5.1 — History API and URL-Based Navigation
        ├── 24.5.2 — Mutation, Intersection and Resize Observers
        ├── 24.5.3 — Service Worker Registration and Lifecycle
        ├── 24.5.4 — Cache API and Offline Request Handling
        └── 24.5.5 — Permissions, Secure Contexts and Feature Detection
```

## Part 5 — Node.js, Testing, Security and Production JavaScript Engineering

```text
JavaScript
├── 25. Node.js and Server-Side JavaScript
│   ├── Lesson 25.1 — Node.js Runtime Architecture
│   │   ├── 25.1.1 — JavaScript Execution outside Browsers
│   │   ├── 25.1.2 — V8 and Node.js Runtime Components
│   │   ├── 25.1.3 — Native Bindings and Built-in Modules
│   │   ├── 25.1.4 — The libuv Event Loop and Thread Pool
│   │   └── 25.1.5 — Browser versus Node.js Execution Environments
│   ├── Lesson 25.2 — Node.js Event Loop and Scheduling
│   │   ├── 25.2.1 — Node.js Event Loop Phases
│   │   ├── 25.2.2 — Timers and I/O Callbacks
│   │   ├── 25.2.3 — Scheduling with setImmediate
│   │   ├── 25.2.4 — process.nextTick and Promise Microtasks
│   │   └── 25.2.5 — Event Loop Blocking and Scheduling Differences
│   ├── Lesson 25.3 — Process and Command-Line Programming
│   │   ├── 25.3.1 — The process Object
│   │   ├── 25.3.2 — Command-Line Arguments and Option Parsing
│   │   ├── 25.3.3 — Environment Variables and Working Directories
│   │   ├── 25.3.4 — Standard Input, Output and Error Streams
│   │   └── 25.3.5 — Exit Codes, Signals and Process Lifecycle
│   ├── Lesson 25.4 — EventEmitter and Event-Driven Systems
│   │   ├── 25.4.1 — EventEmitter Objects
│   │   ├── 25.4.2 — Registering and Emitting Events
│   │   ├── 25.4.3 — Synchronous Listener Invocation
│   │   ├── 25.4.4 — One-Time Listeners and Error Events
│   │   └── 25.4.5 — Listener Cleanup and Memory Leak Prevention
│   └── Lesson 25.5 — Parallel Processing and Process Isolation
│       ├── 25.5.1 — Worker Threads and CPU-Bound Tasks
│       ├── 25.5.2 — Worker Messaging and Shared Memory
│       ├── 25.5.3 — SharedArrayBuffer and Atomics
│       ├── 25.5.4 — Child Processes and Interprocess Communication
│       └── 25.5.5 — Multi-Process Scaling and Worker Lifecycle
│
├── 26. Filesystem, Buffers and Node.js Streams
│   ├── Lesson 26.1 — Filesystem and Path Operations
│   │   ├── 26.1.1 — Files, Directories and File Metadata
│   │   ├── 26.1.2 — Absolute and Relative Paths
│   │   ├── 26.1.3 — Path Resolution and Cross-Platform Paths
│   │   ├── 26.1.4 — Directory Creation and Traversal
│   │   └── 26.1.5 — Filesystem Permissions and Access Errors
│   ├── Lesson 26.2 — Reading and Writing Files
│   │   ├── 26.2.1 — Synchronous and Asynchronous Filesystem APIs
│   │   ├── 26.2.2 — Promise-Based File Operations
│   │   ├── 26.2.3 — Reading, Writing and Appending Data
│   │   ├── 26.2.4 — File Handles and Random Access
│   │   └── 26.2.5 — Resource Cleanup and Safe File Replacement
│   ├── Lesson 26.3 — Node.js Buffers and Binary Data
│   │   ├── 26.3.1 — Buffer Allocation
│   │   ├── 26.3.2 — Buffer Initialization and Unsafe Allocation Risks
│   │   ├── 26.3.3 — Character Encoding and Decoding
│   │   ├── 26.3.4 — Buffer Views, Copying and Concatenation
│   │   └── 26.3.5 — Reading and Writing Binary Numeric Values
│   ├── Lesson 26.4 — Readable and Writable Streams
│   │   ├── 26.4.1 — Stream-Based versus Whole-File Processing
│   │   ├── 26.4.2 — Readable Stream Consumption
│   │   ├── 26.4.3 — Writable Stream Operations
│   │   ├── 26.4.4 — Buffering, highWaterMark and Backpressure
│   │   └── 26.4.5 — Stream Events and Lifecycle
│   └── Lesson 26.5 — Stream Pipelines and Data Transformation
│       ├── 26.5.1 — Duplex and Transform Streams
│       ├── 26.5.2 — Connecting Streams with pipe
│       ├── 26.5.3 — Reliable Pipelines and Error Propagation
│       ├── 26.5.4 — Compression and Decompression with zlib
│       └── 26.5.5 — Async Iteration and Web Stream Interoperability
│
├── 27. Networking, HTTP Servers and Database Programming
│   ├── Lesson 27.1 — Network Programming Fundamentals
│   │   ├── 27.1.1 — IP Addresses, Ports and Network Endpoints
│   │   ├── 27.1.2 — DNS Resolution
│   │   ├── 27.1.3 — TCP Connections with the net Module
│   │   ├── 27.1.4 — UDP Datagrams
│   │   └── 27.1.5 — Message Framing and Network Resource Cleanup
│   ├── Lesson 27.2 — HTTP Server Development
│   │   ├── 27.2.1 — Creating HTTP Servers
│   │   ├── 27.2.2 — Incoming Requests and Server Responses
│   │   ├── 27.2.3 — Reading Request Bodies
│   │   ├── 27.2.4 — Response Headers and Status Codes
│   │   └── 27.2.5 — Request Routing and Content Negotiation
│   ├── Lesson 27.3 — Web API Design and Integration
│   │   ├── 27.3.1 — Resource-Oriented API Design
│   │   ├── 27.3.2 — Path Parameters and Query Parameters
│   │   ├── 27.3.3 — Request Validation and JSON Responses
│   │   ├── 27.3.4 — HTTP Client Requests and Connection Reuse
│   │   └── 27.3.5 — Pagination, Rate Limits and Idempotency
│   ├── Lesson 27.4 — Database Programming with JavaScript
│   │   ├── 27.4.1 — Persistent Data and Database Foundations
│   │   ├── 27.4.2 — Database Drivers and Connection Management
│   │   ├── 27.4.3 — Parameterized Queries and Result Processing
│   │   ├── 27.4.4 — Transactions and Atomic Operations
│   │   └── 27.4.5 — Connection Pools and Data Access Abstractions
│   └── Lesson 27.5 — Reliable Server-Side Communication
│       ├── 27.5.1 — HTTPS and TLS Certificate Validation
│       ├── 27.5.2 — Connection, Request and Response Timeouts
│       ├── 27.5.3 — Streaming Large Requests and Responses
│       ├── 27.5.4 — Concurrent Request Limits and Backpressure
│       └── 27.5.5 — Server Error Boundaries and Graceful Shutdown
│
├── 28. Testing, Debugging and Performance Engineering
│   ├── Lesson 28.1 — Software Testing Foundations
│   │   ├── 28.1.1 — Expected and Actual Program Behavior
│   │   ├── 28.1.2 — Test Cases and Assertions
│   │   ├── 28.1.3 — Unit, Integration and End-to-End Testing
│   │   ├── 28.1.4 — Boundary Conditions and Failure Cases
│   │   └── 28.1.5 — Regression Testing and Test Isolation
│   ├── Lesson 28.2 — JavaScript Testing Tools
│   │   ├── 28.2.1 — Node.js Built-in Test Runner
│   │   ├── 28.2.2 — Assertions and Test Organization
│   │   ├── 28.2.3 — Jest and Vitest Testing Concepts
│   │   ├── 28.2.4 — Setup, Teardown and Parameterized Tests
│   │   └── 28.2.5 — Testing Promises, Timers and Async Functions
│   ├── Lesson 28.3 — Test Doubles and Application Testing
│   │   ├── 28.3.1 — Fakes, Stubs, Spies and Mocks
│   │   ├── 28.3.2 — Isolating External Dependencies
│   │   ├── 28.3.3 — Mocking Network Responses and Time
│   │   ├── 28.3.4 — DOM Testing and Browser Automation
│   │   └── 28.3.5 — Test Coverage and Property-Based Testing
│   ├── Lesson 28.4 — JavaScript Debugging and Diagnostics
│   │   ├── 28.4.1 — Reproducing Program Defects
│   │   ├── 28.4.2 — Breakpoints and the debugger Statement
│   │   ├── 28.4.3 — Variable Inspection and Scope Analysis
│   │   ├── 28.4.4 — Call Stacks and Asynchronous Stack Traces
│   │   └── 28.4.5 — Source Maps and Runtime Inspector Tools
│   └── Lesson 28.5 — JavaScript Performance and Memory Analysis
│       ├── 28.5.1 — Performance Measurement and Benchmarking
│       ├── 28.5.2 — CPU Profiling and Flame Graphs
│       ├── 28.5.3 — Heap Snapshots and Retained Objects
│       ├── 28.5.4 — Long Tasks, Event Loop Delay and Memory Leaks
│       └── 28.5.5 — Evidence-Based Optimization and Regression Checks
│
├── 29. JavaScript Security and Secure Application Design
│   ├── Lesson 29.1 — Application Security Foundations
│   │   ├── 29.1.1 — Assets, Threats and Trust Boundaries
│   │   ├── 29.1.2 — Confidentiality, Integrity and Availability
│   │   ├── 29.1.3 — Authentication versus Authorization
│   │   ├── 29.1.4 — Least Privilege and Defense in Depth
│   │   └── 29.1.5 — Secure Defaults and Server-Side Validation
│   ├── Lesson 29.2 — Browser Security and Safe DOM Operations
│   │   ├── 29.2.1 — Cross-Site Scripting and Unsafe DOM Sinks
│   │   ├── 29.2.2 — Context-Sensitive Encoding and Sanitization
│   │   ├── 29.2.3 — Content Security Policy and Trusted Types
│   │   ├── 29.2.4 — Cross-Site Request Forgery Prevention
│   │   └── 29.2.5 — Secure Cookies and Cross-Origin Messaging
│   ├── Lesson 29.3 — JavaScript Language and Server Security
│   │   ├── 29.3.1 — Prototype Pollution and Safe Object Construction
│   │   ├── 29.3.2 — Dynamic Code Execution Risks
│   │   ├── 29.3.3 — SQL and Command Injection Prevention
│   │   ├── 29.3.4 — Path Traversal and Server-Side Request Forgery
│   │   └── 29.3.5 — Resource Exhaustion and Untrusted Data Processing
│   ├── Lesson 29.4 — Cryptography and Sensitive Data Protection
│   │   ├── 29.4.1 — Hashing and Message Integrity
│   │   ├── 29.4.2 — Cryptographically Secure Random Values
│   │   ├── 29.4.3 — Symmetric Encryption and Authentication
│   │   ├── 29.4.4 — Public-Key Cryptography and Digital Signatures
│   │   └── 29.4.5 — Web Crypto, Node.js Crypto and Key Management
│   └── Lesson 29.5 — Dependency and Production Security
│       ├── 29.5.1 — Dependency Vulnerabilities and Supply Chain Risks
│       ├── 29.5.2 — Package Auditing and Integrity Verification
│       ├── 29.5.3 — Secret Management and Environment Configuration
│       ├── 29.5.4 — Secure Logging and Sensitive Data Redaction
│       └── 29.5.5 — Security Testing, Updates and Incident Response
│
└── 30. Production JavaScript and Application Engineering
    ├── Lesson 30.1 — Application Architecture and Design Patterns
    │   ├── 30.1.1 — Separation of Concerns and Modular Architecture
    │   ├── 30.1.2 — Factory, Strategy and Adapter Patterns
    │   ├── 30.1.3 — Observer and Publish-Subscribe Patterns
    │   ├── 30.1.4 — Dependency Boundaries and Testable Components
    │   └── 30.1.5 — State Management and Unidirectional Data Flow
    ├── Lesson 30.2 — JavaScript Build Tools and Compatibility
    │   ├── 30.2.1 — Build Pipelines and Module Dependency Graphs
    │   ├── 30.2.2 — Transpilation and Babel
    │   ├── 30.2.3 — Bundling with Modern Build Tools
    │   ├── 30.2.4 — Tree Shaking, Minification and Code Splitting
    │   └── 30.2.5 — Runtime Targets, Polyfills and Feature Compatibility
    ├── Lesson 30.3 — Code Quality and Package Engineering
    │   ├── 30.3.1 — JavaScript Coding Conventions
    │   ├── 30.3.2 — Linting with ESLint and Automated Formatting
    │   ├── 30.3.3 — JSDoc-Based Documentation and Type Checking
    │   ├── 30.3.4 — Package Versioning, Publishing and Compatibility
    │   └── 30.3.5 — Workspace Organization and Reusable Libraries
    ├── Lesson 30.4 — Deployment, Observability and Reliability
    │   ├── 30.4.1 — Browser Asset Deployment and Cache Management
    │   ├── 30.4.2 — Node.js Application Packaging and Deployment
    │   ├── 30.4.3 — Configuration, Structured Logging and Metrics
    │   ├── 30.4.4 — Health Monitoring and Runtime Diagnostics
    │   └── 30.4.5 — Automated Verification, Release and Rollback
    └── Lesson 30.5 — End-to-End JavaScript Application Development
        ├── 30.5.1 — Requirements and Data Model Design
        ├── 30.5.2 — Implementing Core Business Logic
        ├── 30.5.3 — Integrating Browser, Server and Persistence Layers
        ├── 30.5.4 — Testing, Performance and Security Review
        └── 30.5.5 — Deployment and Production Readiness Verification
```

# Computer Science — Syllabus

**AST-style hierarchical knowledge tree | Beginner → Advanced**

- **Category:** Engineering Paths
- **Sections:** 24
- **Lessons:** 120
- **Sublessons:** 720
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.
- Treat Computer Science as an independent, language-neutral curriculum covering computational foundations, discrete mathematics, programming, algorithms, hardware, architecture, operating systems, networking, databases, distributed and parallel systems, theory of computation, compilers, software engineering, HCI, security, artificial intelligence, emerging computing and integrated projects. Introduce supporting notation and prerequisite ideas within lessons where needed.

## Complete syllabus tree

```text
Computer Science
│
├── 01. Computer Science Foundations
│   │
│   ├── Lesson 1.1 — Introduction to Computer Science
│   │   ├── 1.1.1 — Computing and Computation
│   │   ├── 1.1.2 — Data, Information and Knowledge
│   │   ├── 1.1.3 — Hardware, Software and Algorithms
│   │   ├── 1.1.4 — Computer Science and Related Disciplines
│   │   ├── 1.1.5 — Abstraction and Models
│   │   └── 1.1.6 — Applications of Computer Science
│   │
│   ├── Lesson 1.2 — Computational Thinking
│   │   ├── 1.2.1 — Problem Decomposition
│   │   ├── 1.2.2 — Pattern Recognition
│   │   ├── 1.2.3 — Abstraction of Relevant Details
│   │   ├── 1.2.4 — Algorithmic Thinking
│   │   ├── 1.2.5 — Input, Processing and Output
│   │   └── 1.2.6 — Evaluating a Problem-Solving Approach
│   │
│   ├── Lesson 1.3 — Number Systems and Digital Representation
│   │   ├── 1.3.1 — Decimal and Binary Numbers
│   │   ├── 1.3.2 — Binary Place Values
│   │   ├── 1.3.3 — Octal and Hexadecimal Numbers
│   │   ├── 1.3.4 — Number Base Conversion
│   │   ├── 1.3.5 — Binary Arithmetic
│   │   └── 1.3.6 — Bits, Bytes and Data Units
│   │
│   ├── Lesson 1.4 — Data Representation in Computers
│   │   ├── 1.4.1 — Unsigned and Signed Integers
│   │   ├── 1.4.2 — Two's Complement Representation
│   │   ├── 1.4.3 — Fixed-Point and Floating-Point Numbers
│   │   ├── 1.4.4 — Character Encoding and Unicode
│   │   ├── 1.4.5 — Representing Images and Audio
│   │   └── 1.4.6 — Precision, Overflow and Representation Limits
│   │
│   └── Lesson 1.5 — Boolean Logic and Digital Operations
│       ├── 1.5.1 — Boolean Values and Truth Tables
│       ├── 1.5.2 — AND, OR and NOT Operations
│       ├── 1.5.3 — XOR, NAND and NOR Operations
│       ├── 1.5.4 — Boolean Expressions
│       ├── 1.5.5 — De Morgan's Laws
│       └── 1.5.6 — Bitwise Operations and Bit Masks
│
├── 02. Mathematical Foundations for Computing
│   │
│   ├── Lesson 2.1 — Sets and Relations
│   │   ├── 2.1.1 — Set Membership and Subsets
│   │   ├── 2.1.2 — Union, Intersection and Difference
│   │   ├── 2.1.3 — Cartesian Products
│   │   ├── 2.1.4 — Binary Relations
│   │   ├── 2.1.5 — Equivalence Relations and Partitions
│   │   └── 2.1.6 — Partial Orders
│   │
│   ├── Lesson 2.2 — Functions and Mathematical Notation
│   │   ├── 2.2.1 — Domain, Codomain and Range
│   │   ├── 2.2.2 — Injective, Surjective and Bijective Functions
│   │   ├── 2.2.3 — Function Composition
│   │   ├── 2.2.4 — Inverse Functions
│   │   ├── 2.2.5 — Sequences and Summations
│   │   └── 2.2.6 — Logarithms and Exponential Growth
│   │
│   ├── Lesson 2.3 — Logic and Proof Techniques
│   │   ├── 2.3.1 — Propositions and Logical Connectives
│   │   ├── 2.3.2 — Implication and Equivalence
│   │   ├── 2.3.3 — Predicates and Quantifiers
│   │   ├── 2.3.4 — Direct Proof and Contrapositive
│   │   ├── 2.3.5 — Proof by Contradiction
│   │   └── 2.3.6 — Mathematical Induction
│   │
│   ├── Lesson 2.4 — Combinatorics and Probability
│   │   ├── 2.4.1 — Counting Principles
│   │   ├── 2.4.2 — Permutations and Combinations
│   │   ├── 2.4.3 — Sample Spaces and Events
│   │   ├── 2.4.4 — Conditional Probability and Independence
│   │   ├── 2.4.5 — Bayes' Theorem
│   │   └── 2.4.6 — Expected Value
│   │
│   └── Lesson 2.5 — Discrete Structures and Recurrences
│       ├── 2.5.1 — Graphs and Trees as Mathematical Objects
│       ├── 2.5.2 — Finite and Infinite Structures
│       ├── 2.5.3 — Recursively Defined Sequences
│       ├── 2.5.4 — Recurrence Relations
│       ├── 2.5.5 — Solving Simple Recurrences
│       └── 2.5.6 — Modeling Computing Problems with Discrete Mathematics
│
├── 03. Programming Fundamentals
│   │
│   ├── Lesson 3.1 — Programs and Execution
│   │   ├── 3.1.1 — Source Code and Programming Languages
│   │   ├── 3.1.2 — Compiled and Interpreted Execution
│   │   ├── 3.1.3 — Variables and Values
│   │   ├── 3.1.4 — Expressions and Statements
│   │   ├── 3.1.5 — Input and Output
│   │   └── 3.1.6 — Reading and Tracing a Program
│   │
│   ├── Lesson 3.2 — Data Types and Operators
│   │   ├── 3.2.1 — Numeric and Boolean Types
│   │   ├── 3.2.2 — Strings and Characters
│   │   ├── 3.2.3 — Operators and Precedence
│   │   ├── 3.2.4 — Type Conversion
│   │   ├── 3.2.5 — Mutability and Immutability
│   │   └── 3.2.6 — Type Errors and Numerical Limits
│   │
│   ├── Lesson 3.3 — Control Flow
│   │   ├── 3.3.1 — Conditional Statements
│   │   ├── 3.3.2 — Nested Decisions
│   │   ├── 3.3.3 — Loops and Iteration
│   │   ├── 3.3.4 — Loop Conditions and Termination
│   │   ├── 3.3.5 — Break and Continue
│   │   └── 3.3.6 — Tracing Control Flow
│   │
│   ├── Lesson 3.4 — Functions and Program Organization
│   │   ├── 3.4.1 — Function Definitions and Calls
│   │   ├── 3.4.2 — Parameters and Return Values
│   │   ├── 3.4.3 — Local and Global Scope
│   │   ├── 3.4.4 — Call Stack and Stack Frames
│   │   ├── 3.4.5 — Recursion and Base Cases
│   │   └── 3.4.6 — Modules and Reusable Code
│   │
│   └── Lesson 3.5 — Programming Practice and Debugging
│       ├── 3.5.1 — Reading Error Messages
│       ├── 3.5.2 — Syntax, Runtime and Logic Errors
│       ├── 3.5.3 — Debugging with Breakpoints
│       ├── 3.5.4 — Testing Inputs and Edge Cases
│       ├── 3.5.5 — Writing Readable Code
│       └── 3.5.6 — Building and Running a Small Program
│
├── 04. Programming Paradigms and Language Concepts
│   │
│   ├── Lesson 4.1 — Procedural Programming
│   │   ├── 4.1.1 — Procedures and Structured Programs
│   │   ├── 4.1.2 — State and Side Effects
│   │   ├── 4.1.3 — Top-Down Decomposition
│   │   ├── 4.1.4 — Passing Arguments
│   │   ├── 4.1.5 — Managing Program State
│   │   └── 4.1.6 — Structuring a Procedural Application
│   │
│   ├── Lesson 4.2 — Object-Oriented Programming
│   │   ├── 4.2.1 — Classes and Objects
│   │   ├── 4.2.2 — Fields and Methods
│   │   ├── 4.2.3 — Encapsulation
│   │   ├── 4.2.4 — Inheritance and Composition
│   │   ├── 4.2.5 — Polymorphism and Interfaces
│   │   └── 4.2.6 — Modeling a Problem with Objects
│   │
│   ├── Lesson 4.3 — Functional Programming
│   │   ├── 4.3.1 — Pure Functions
│   │   ├── 4.3.2 — First-Class and Higher-Order Functions
│   │   ├── 4.3.3 — Immutable Data
│   │   ├── 4.3.4 — Map, Filter and Reduce
│   │   ├── 4.3.5 — Closures
│   │   └── 4.3.6 — Function Composition and Recursion
│   │
│   ├── Lesson 4.4 — Declarative and Event-Driven Programming
│   │   ├── 4.4.1 — Declarative Versus Imperative Programs
│   │   ├── 4.4.2 — Queries and Constraint-Based Expressions
│   │   ├── 4.4.3 — Events and Event Handlers
│   │   ├── 4.4.4 — Callbacks and Event Loops
│   │   ├── 4.4.5 — Reactive Data Flow
│   │   └── 4.4.6 — Choosing a Programming Paradigm
│   │
│   └── Lesson 4.5 — Programming Language Semantics
│       ├── 4.5.1 — Syntax and Semantics
│       ├── 4.5.2 — Static and Dynamic Typing
│       ├── 4.5.3 — Type Checking and Type Inference
│       ├── 4.5.4 — Value and Reference Semantics
│       ├── 4.5.5 — Memory Ownership and Lifetime Concepts
│       └── 4.5.6 — Exceptions and Error Propagation
│
├── 05. Fundamental Data Structures
│   │
│   ├── Lesson 5.1 — Arrays and Dynamic Arrays
│   │   ├── 5.1.1 — Contiguous Memory and Indexing
│   │   ├── 5.1.2 — Array Traversal and Updates
│   │   ├── 5.1.3 — Insertion and Deletion
│   │   ├── 5.1.4 — Multidimensional Arrays
│   │   ├── 5.1.5 — Dynamic Resizing
│   │   └── 5.1.6 — Array Operation Trade-Offs
│   │
│   ├── Lesson 5.2 — Strings and Text Structures
│   │   ├── 5.2.1 — Characters and String Sequences
│   │   ├── 5.2.2 — String Indexing and Slicing
│   │   ├── 5.2.3 — String Comparison
│   │   ├── 5.2.4 — Concatenation and Substrings
│   │   ├── 5.2.5 — Mutable String Buffers
│   │   └── 5.2.6 — Text Processing Patterns
│   │
│   ├── Lesson 5.3 — Linked Lists
│   │   ├── 5.3.1 — Nodes and References
│   │   ├── 5.3.2 — Singly Linked Lists
│   │   ├── 5.3.3 — Doubly Linked Lists
│   │   ├── 5.3.4 — Circular Linked Lists
│   │   ├── 5.3.5 — Insertion and Removal of Nodes
│   │   └── 5.3.6 — Comparing Arrays and Linked Lists
│   │
│   ├── Lesson 5.4 — Stacks, Queues and Deques
│   │   ├── 5.4.1 — Stack and LIFO Behavior
│   │   ├── 5.4.2 — Queue and FIFO Behavior
│   │   ├── 5.4.3 — Array and Linked Implementations
│   │   ├── 5.4.4 — Circular Queues
│   │   ├── 5.4.5 — Double-Ended Queues
│   │   └── 5.4.6 — Applications of Stacks and Queues
│   │
│   └── Lesson 5.5 — Hash Tables and Abstract Data Types
│       ├── 5.5.1 — Abstract Data Types and Interfaces
│       ├── 5.5.2 — Key-Value Maps and Sets
│       ├── 5.5.3 — Hash Functions
│       ├── 5.5.4 — Collision Resolution
│       ├── 5.5.5 — Load Factor and Resizing
│       └── 5.5.6 — Choosing Data Structures for Access Patterns
│
├── 06. Trees, Heaps and Graphs
│   │
│   ├── Lesson 6.1 — Tree Structures
│   │   ├── 6.1.1 — Root, Parent and Child Nodes
│   │   ├── 6.1.2 — Depth, Height and Degree
│   │   ├── 6.1.3 — Binary Trees
│   │   ├── 6.1.4 — Preorder and Inorder Traversal
│   │   ├── 6.1.5 — Postorder and Level-Order Traversal
│   │   └── 6.1.6 — Recursive Tree Operations
│   │
│   ├── Lesson 6.2 — Search Trees and Tries
│   │   ├── 6.2.1 — Binary Search Tree Ordering
│   │   ├── 6.2.2 — Search, Insert and Delete
│   │   ├── 6.2.3 — Unbalanced Search Trees
│   │   ├── 6.2.4 — Balanced Search Tree Concepts
│   │   ├── 6.2.5 — B-Trees and B+ Trees
│   │   └── 6.2.6 — Prefix Trees and String Lookup
│   │
│   ├── Lesson 6.3 — Heaps and Priority Queues
│   │   ├── 6.3.1 — Priority Queue Abstraction
│   │   ├── 6.3.2 — Min-Heaps and Max-Heaps
│   │   ├── 6.3.3 — Array Representation of Heaps
│   │   ├── 6.3.4 — Heap Insertion and Removal
│   │   ├── 6.3.5 — Heap Construction
│   │   └── 6.3.6 — Scheduling and Top-K Applications
│   │
│   ├── Lesson 6.4 — Graph Representation and Modeling
│   │   ├── 6.4.1 — Vertices and Edges
│   │   ├── 6.4.2 — Directed and Undirected Graphs
│   │   ├── 6.4.3 — Weighted and Unweighted Graphs
│   │   ├── 6.4.4 — Adjacency Lists and Matrices
│   │   ├── 6.4.5 — Paths, Cycles and Connectivity
│   │   └── 6.4.6 — Choosing a Graph Representation
│   │
│   └── Lesson 6.5 — Advanced Data Structure Concepts
│       ├── 6.5.1 — Disjoint Sets and Union-Find
│       ├── 6.5.2 — Bitsets
│       ├── 6.5.3 — Bloom Filters
│       ├── 6.5.4 — Segment Tree and Range Queries
│       ├── 6.5.5 — Spatial Indexes
│       └── 6.5.6 — Selecting Structures Under Memory Constraints
│
├── 07. Algorithm Design and Problem Solving
│   │
│   ├── Lesson 7.1 — Algorithm Fundamentals
│   │   ├── 7.1.1 — Algorithm Inputs and Outputs
│   │   ├── 7.1.2 — Pseudocode and Flowcharts
│   │   ├── 7.1.3 — Preconditions and Postconditions
│   │   ├── 7.1.4 — Loop Invariants
│   │   ├── 7.1.5 — Correctness and Termination
│   │   └── 7.1.6 — Testing an Algorithm with Examples
│   │
│   ├── Lesson 7.2 — Searching and Sorting Algorithms
│   │   ├── 7.2.1 — Linear and Binary Search
│   │   ├── 7.2.2 — Bubble, Selection and Insertion Sort
│   │   ├── 7.2.3 — Merge Sort
│   │   ├── 7.2.4 — Quick Sort
│   │   ├── 7.2.5 — Heap Sort
│   │   └── 7.2.6 — Stable Sorting and Comparison Trade-Offs
│   │
│   ├── Lesson 7.3 — Divide and Conquer and Greedy Methods
│   │   ├── 7.3.1 — Dividing Problems into Subproblems
│   │   ├── 7.3.2 — Combining Recursive Results
│   │   ├── 7.3.3 — Divide-and-Conquer Recurrences
│   │   ├── 7.3.4 — Locally Optimal Greedy Choices
│   │   ├── 7.3.5 — Exchange Arguments and Greedy Correctness
│   │   └── 7.3.6 — Interval Scheduling Example
│   │
│   ├── Lesson 7.4 — Dynamic Programming and Backtracking
│   │   ├── 7.4.1 — Overlapping Subproblems
│   │   ├── 7.4.2 — Optimal Substructure
│   │   ├── 7.4.3 — Memoization and Tabulation
│   │   ├── 7.4.4 — State and Transition Design
│   │   ├── 7.4.5 — Backtracking Search Trees
│   │   └── 7.4.6 — Pruning and Constraint Satisfaction
│   │
│   └── Lesson 7.5 — Graph Algorithms
│       ├── 7.5.1 — Breadth-First and Depth-First Search
│       ├── 7.5.2 — Topological Sorting
│       ├── 7.5.3 — Dijkstra's Shortest Path Algorithm
│       ├── 7.5.4 — Bellman-Ford and Negative Edges
│       ├── 7.5.5 — Minimum Spanning Trees
│       └── 7.5.6 — Connected Components and Graph Modeling
│
├── 08. Algorithm Analysis and Computational Complexity
│   │
│   ├── Lesson 8.1 — Time and Space Complexity
│   │   ├── 8.1.1 — Input Size and Basic Operations
│   │   ├── 8.1.2 — Best, Average and Worst Cases
│   │   ├── 8.1.3 — Auxiliary Space and Total Space
│   │   ├── 8.1.4 — Asymptotic Upper and Lower Bounds
│   │   ├── 8.1.5 — Big O, Big Omega and Big Theta
│   │   └── 8.1.6 — Comparing Growth Rates
│   │
│   ├── Lesson 8.2 — Analyzing Common Algorithms
│   │   ├── 8.2.1 — Analyzing Single and Nested Loops
│   │   ├── 8.2.2 — Logarithmic Iteration
│   │   ├── 8.2.3 — Recursive Call Trees
│   │   ├── 8.2.4 — Recurrence-Based Analysis
│   │   ├── 8.2.5 — Master Theorem Concepts
│   │   └── 8.2.6 — Time and Space Trade-Off Examples
│   │
│   ├── Lesson 8.3 — Amortized and Probabilistic Analysis
│   │   ├── 8.3.1 — Aggregate Cost
│   │   ├── 8.3.2 — Accounting and Potential Methods
│   │   ├── 8.3.3 — Dynamic Array Resizing Analysis
│   │   ├── 8.3.4 — Expected Running Time
│   │   ├── 8.3.5 — Randomized Algorithm Concepts
│   │   └── 8.3.6 — Amortized Versus Worst-Case Guarantees
│   │
│   ├── Lesson 8.4 — Optimization and Performance
│   │   ├── 8.4.1 — Brute Force and Bottlenecks
│   │   ├── 8.4.2 — Precomputation and Lookup Tables
│   │   ├── 8.4.3 — Two-Pointer and Sliding Window Techniques
│   │   ├── 8.4.4 — Prefix Sums
│   │   ├── 8.4.5 — Space Optimization
│   │   └── 8.4.6 — Benchmarking and Empirical Performance
│   │
│   └── Lesson 8.5 — Advanced Algorithmic Concepts
│       ├── 8.5.1 — Decision and Optimization Problems
│       ├── 8.5.2 — Exact and Approximate Algorithms
│       ├── 8.5.3 — Heuristics and Search Strategies
│       ├── 8.5.4 — Randomized Sampling
│       ├── 8.5.5 — Online and Streaming Algorithms
│       └── 8.5.6 — Choosing an Algorithm Under Constraints
│
├── 09. Digital Logic and Computer Hardware
│   │
│   ├── Lesson 9.1 — Digital Circuits and Logic Gates
│   │   ├── 9.1.1 — Electrical Signals and Digital Levels
│   │   ├── 9.1.2 — Transistors as Switches
│   │   ├── 9.1.3 — Logic Gate Implementation
│   │   ├── 9.1.4 — Gate-Level Circuit Diagrams
│   │   ├── 9.1.5 — Truth Table to Logic Circuit
│   │   └── 9.1.6 — Combinational and Sequential Circuits
│   │
│   ├── Lesson 9.2 — Combinational Logic Circuits
│   │   ├── 9.2.1 — Half Adders and Full Adders
│   │   ├── 9.2.2 — Multi-Bit Addition
│   │   ├── 9.2.3 — Multiplexers and Demultiplexers
│   │   ├── 9.2.4 — Encoders and Decoders
│   │   ├── 9.2.5 — Comparators
│   │   └── 9.2.6 — Arithmetic Logic Unit Building Blocks
│   │
│   ├── Lesson 9.3 — Sequential Logic and Digital State
│   │   ├── 9.3.1 — Latches and Flip-Flops
│   │   ├── 9.3.2 — Clock Signals
│   │   ├── 9.3.3 — Registers
│   │   ├── 9.3.4 — Shift Registers and Counters
│   │   ├── 9.3.5 — Finite-State Hardware Controllers
│   │   └── 9.3.6 — Timing and Setup and Hold Concepts
│   │
│   ├── Lesson 9.4 — Computer Hardware Components
│   │   ├── 9.4.1 — Motherboards and System Buses
│   │   ├── 9.4.2 — Central Processing Units
│   │   ├── 9.4.3 — RAM and Nonvolatile Memory
│   │   ├── 9.4.4 — Storage Devices
│   │   ├── 9.4.5 — Graphics Processing Units
│   │   └── 9.4.6 — Peripheral Devices and Power
│   │
│   └── Lesson 9.5 — Input, Output and Hardware Communication
│       ├── 9.5.1 — Input and Output Interfaces
│       ├── 9.5.2 — Memory-Mapped I/O
│       ├── 9.5.3 — Polling and Interrupts
│       ├── 9.5.4 — Direct Memory Access
│       ├── 9.5.5 — Device Controllers and Drivers
│       └── 9.5.6 — Data Transfer Between Hardware Components
│
├── 10. Computer Architecture and Organization
│   │
│   ├── Lesson 10.1 — Stored-Program Computer Architecture
│   │   ├── 10.1.1 — Von Neumann and Harvard Architectures
│   │   ├── 10.1.2 — Instruction and Data Memory
│   │   ├── 10.1.3 — Processor Registers
│   │   ├── 10.1.4 — Program Counter and Instruction Register
│   │   ├── 10.1.5 — Control Unit and Datapath
│   │   └── 10.1.6 — Instruction Fetch, Decode and Execute
│   │
│   ├── Lesson 10.2 — Instruction Set Architecture
│   │   ├── 10.2.1 — Machine Instructions and Opcodes
│   │   ├── 10.2.2 — Assembly Language
│   │   ├── 10.2.3 — Instruction Formats
│   │   ├── 10.2.4 — Addressing Modes
│   │   ├── 10.2.5 — Arithmetic, Data Transfer and Branch Instructions
│   │   └── 10.2.6 — RISC and CISC Architectures
│   │
│   ├── Lesson 10.3 — Processor Execution and Performance
│   │   ├── 10.3.1 — Clock Cycles and Instruction Latency
│   │   ├── 10.3.2 — Single-Cycle and Multi-Cycle Execution
│   │   ├── 10.3.3 — Instruction Pipelining
│   │   ├── 10.3.4 — Data, Control and Structural Hazards
│   │   ├── 10.3.5 — Branch Prediction and Speculative Execution
│   │   └── 10.3.6 — Superscalar Execution and IPC
│   │
│   ├── Lesson 10.4 — Memory Hierarchy and Caching
│   │   ├── 10.4.1 — Registers, Caches, RAM and Storage
│   │   ├── 10.4.2 — Temporal and Spatial Locality
│   │   ├── 10.4.3 — Cache Lines and Cache Mapping
│   │   ├── 10.4.4 — Cache Hits, Misses and Replacement
│   │   ├── 10.4.5 — Write Policies
│   │   └── 10.4.6 — Average Memory Access Time
│   │
│   └── Lesson 10.5 — Modern Processor Architectures
│       ├── 10.5.1 — Multi-Core Processors
│       ├── 10.5.2 — Simultaneous Multithreading
│       ├── 10.5.3 — SIMD and Vector Instructions
│       ├── 10.5.4 — GPU Execution Architecture
│       ├── 10.5.5 — Cache Coherence Concepts
│       └── 10.5.6 — Performance, Power and Thermal Trade-Offs
│
├── 11. Operating Systems and Process Management
│   │
│   ├── Lesson 11.1 — Operating System Foundations
│   │   ├── 11.1.1 — Operating System Responsibilities
│   │   ├── 11.1.2 — Kernel and User Space
│   │   ├── 11.1.3 — System Calls
│   │   ├── 11.1.4 — Interrupts and Exceptions
│   │   ├── 11.1.5 — Kernel Architecture Models
│   │   └── 11.1.6 — Boot and Operating System Startup
│   │
│   ├── Lesson 11.2 — Processes and Threads
│   │   ├── 11.2.1 — Programs Versus Processes
│   │   ├── 11.2.2 — Process States and Process Control Blocks
│   │   ├── 11.2.3 — Process Creation and Termination
│   │   ├── 11.2.4 — Threads and Shared Address Spaces
│   │   ├── 11.2.5 — Context Switching
│   │   └── 11.2.6 — Process and Thread Resource Isolation
│   │
│   ├── Lesson 11.3 — CPU Scheduling
│   │   ├── 11.3.1 — Ready Queues and Scheduling Criteria
│   │   ├── 11.3.2 — First-Come First-Served Scheduling
│   │   ├── 11.3.3 — Shortest Job and Shortest Remaining Time
│   │   ├── 11.3.4 — Priority Scheduling
│   │   ├── 11.3.5 — Round Robin Scheduling
│   │   └── 11.3.6 — Waiting, Turnaround and Response Time
│   │
│   ├── Lesson 11.4 — Interprocess Communication and Synchronization
│   │   ├── 11.4.1 — Shared Memory and Message Passing
│   │   ├── 11.4.2 — Pipes and Sockets
│   │   ├── 11.4.3 — Race Conditions and Critical Sections
│   │   ├── 11.4.4 — Mutexes and Semaphores
│   │   ├── 11.4.5 — Condition Variables
│   │   └── 11.4.6 — Producer-Consumer Coordination
│   │
│   └── Lesson 11.5 — Deadlocks and Concurrent Execution
│       ├── 11.5.1 — Resource Allocation and Wait-For Graphs
│       ├── 11.5.2 — Necessary Conditions for Deadlock
│       ├── 11.5.3 — Deadlock Prevention and Avoidance
│       ├── 11.5.4 — Deadlock Detection and Recovery
│       ├── 11.5.5 — Starvation and Livelock
│       └── 11.5.6 — Designing Correct Concurrent Programs
│
├── 12. Memory, Storage and System Software
│   │
│   ├── Lesson 12.1 — Process Memory and Allocation
│   │   ├── 12.1.1 — Process Address Space
│   │   ├── 12.1.2 — Stack and Heap Memory
│   │   ├── 12.1.3 — Static and Dynamic Allocation
│   │   ├── 12.1.4 — Memory Fragmentation
│   │   ├── 12.1.5 — Manual and Automatic Memory Management
│   │   └── 12.1.6 — Memory Leaks and Object Lifetimes
│   │
│   ├── Lesson 12.2 — Virtual Memory
│   │   ├── 12.2.1 — Virtual and Physical Addresses
│   │   ├── 12.2.2 — Pages and Page Frames
│   │   ├── 12.2.3 — Page Tables and Address Translation
│   │   ├── 12.2.4 — Translation Lookaside Buffers
│   │   ├── 12.2.5 — Demand Paging and Page Faults
│   │   └── 12.2.6 — Page Replacement and Thrashing
│   │
│   ├── Lesson 12.3 — File Systems
│   │   ├── 12.3.1 — Files, Directories and Paths
│   │   ├── 12.3.2 — File Metadata and Permissions
│   │   ├── 12.3.3 — File Allocation and Disk Blocks
│   │   ├── 12.3.4 — Inodes and Directory Entries
│   │   ├── 12.3.5 — Journaling and Crash Recovery
│   │   └── 12.3.6 — File System Caching
│   │
│   ├── Lesson 12.4 — Storage and I/O Management
│   │   ├── 12.4.1 — HDD and SSD Organization
│   │   ├── 12.4.2 — Storage Blocks and Access Patterns
│   │   ├── 12.4.3 — Disk Scheduling Concepts
│   │   ├── 12.4.4 — Buffered and Unbuffered I/O
│   │   ├── 12.4.5 — Synchronous and Asynchronous I/O
│   │   └── 12.4.6 — RAID and Storage Redundancy
│   │
│   └── Lesson 12.5 — System Software and Virtualization
│       ├── 12.5.1 — Shells and Command-Line Interfaces
│       ├── 12.5.2 — Executable Loading and Linking
│       ├── 12.5.3 — Libraries and Runtime Environments
│       ├── 12.5.4 — Hypervisors and Virtual Machines
│       ├── 12.5.5 — Containers and OS-Level Isolation
│       └── 12.5.6 — Tracing a Program from Launch to Execution
│
├── 13. Computer Networking and Internet Systems
│   │
│   ├── Lesson 13.1 — Networking Fundamentals and Models
│   │   ├── 13.1.1 — Networks and Connected Devices
│   │   ├── 13.1.2 — LAN, WAN and Internet Topologies
│   │   ├── 13.1.3 — Packet and Circuit Switching
│   │   ├── 13.1.4 — OSI Reference Model
│   │   ├── 13.1.5 — TCP/IP Protocol Stack
│   │   └── 13.1.6 — Encapsulation and Decapsulation
│   │
│   ├── Lesson 13.2 — Link Layer and Local Networks
│   │   ├── 13.2.1 — Ethernet Frames
│   │   ├── 13.2.2 — MAC Addresses
│   │   ├── 13.2.3 — Switching and Forwarding
│   │   ├── 13.2.4 — Address Resolution Protocol
│   │   ├── 13.2.5 — Wireless Network Basics
│   │   └── 13.2.6 — Error Detection and Frame Transmission
│   │
│   ├── Lesson 13.3 — Network Layer and Routing
│   │   ├── 13.3.1 — IP Addresses and Subnets
│   │   ├── 13.3.2 — IPv4 and IPv6 Packets
│   │   ├── 13.3.3 — CIDR and Subnetting
│   │   ├── 13.3.4 — Routing Tables and Forwarding
│   │   ├── 13.3.5 — Routing Protocol Concepts
│   │   └── 13.3.6 — NAT and Internet Connectivity
│   │
│   ├── Lesson 13.4 — Transport Layer and Reliable Communication
│   │   ├── 13.4.1 — Ports and Sockets
│   │   ├── 13.4.2 — UDP Datagrams
│   │   ├── 13.4.3 — TCP Connections and Sequence Numbers
│   │   ├── 13.4.4 — Acknowledgments and Retransmission
│   │   ├── 13.4.5 — Flow and Congestion Control
│   │   └── 13.4.6 — Transport Protocol Selection
│   │
│   └── Lesson 13.5 — Application Layer and Web Systems
│       ├── 13.5.1 — Domain Name System
│       ├── 13.5.2 — HTTP Requests and Responses
│       ├── 13.5.3 — HTTPS and TLS Overview
│       ├── 13.5.4 — WebSocket Connections
│       ├── 13.5.5 — Client-Server and Peer-to-Peer Applications
│       └── 13.5.6 — Tracing an Internet Request
│
├── 14. Databases and Information Management
│   │
│   ├── Lesson 14.1 — Database Systems and Data Models
│   │   ├── 14.1.1 — Data Persistence and Database Management Systems
│   │   ├── 14.1.2 — Relational Data Model
│   │   ├── 14.1.3 — Entity-Relationship Modeling
│   │   ├── 14.1.4 — Primary and Foreign Keys
│   │   ├── 14.1.5 — Constraints and Data Integrity
│   │   └── 14.1.6 — Logical and Physical Database Design
│   │
│   ├── Lesson 14.2 — Relational Algebra and SQL
│   │   ├── 14.2.1 — Selection and Projection
│   │   ├── 14.2.2 — Joins and Cartesian Products
│   │   ├── 14.2.3 — SQL Data Definition
│   │   ├── 14.2.4 — SQL Queries and Aggregation
│   │   ├── 14.2.5 — Subqueries and Set Operations
│   │   └── 14.2.6 — Data Modification Statements
│   │
│   ├── Lesson 14.3 — Normalization and Database Design
│   │   ├── 14.3.1 — Functional Dependencies
│   │   ├── 14.3.2 — First Normal Form
│   │   ├── 14.3.3 — Second and Third Normal Forms
│   │   ├── 14.3.4 — Boyce-Codd Normal Form
│   │   ├── 14.3.5 — Lossless Decomposition
│   │   └── 14.3.6 — Denormalization Trade-Offs
│   │
│   ├── Lesson 14.4 — Transactions and Database Concurrency
│   │   ├── 14.4.1 — Transaction Boundaries
│   │   ├── 14.4.2 — ACID Properties
│   │   ├── 14.4.3 — Concurrent Transaction Anomalies
│   │   ├── 14.4.4 — Isolation Levels
│   │   ├── 14.4.5 — Locking and Multi-Version Concurrency Control
│   │   └── 14.4.6 — Write-Ahead Logging and Recovery
│   │
│   └── Lesson 14.5 — Database Internals and Alternative Models
│       ├── 14.5.1 — Pages, Records and Storage Engines
│       ├── 14.5.2 — B-Tree and Hash Indexes
│       ├── 14.5.3 — Query Plans and Optimization
│       ├── 14.5.4 — Key-Value and Document Databases
│       ├── 14.5.5 — Graph and Column-Oriented Databases
│       └── 14.5.6 — Choosing Database Models
│
├── 15. Distributed Systems and System Design
│   │
│   ├── Lesson 15.1 — Distributed Computing Foundations
│   │   ├── 15.1.1 — Distributed Nodes and Communication
│   │   ├── 15.1.2 — Remote Procedure Calls
│   │   ├── 15.1.3 — Message Serialization
│   │   ├── 15.1.4 — Network Latency and Partial Failures
│   │   ├── 15.1.5 — Service Discovery
│   │   └── 15.1.6 — Distributed System Design Trade-Offs
│   │
│   ├── Lesson 15.2 — Time, Ordering and Coordination
│   │   ├── 15.2.1 — Physical Clocks and Clock Drift
│   │   ├── 15.2.2 — Logical Clocks
│   │   ├── 15.2.3 — Happened-Before Relationships
│   │   ├── 15.2.4 — Vector Clocks
│   │   ├── 15.2.5 — Leader Election
│   │   └── 15.2.6 — Consensus and Quorum Concepts
│   │
│   ├── Lesson 15.3 — Distributed Data and Consistency
│   │   ├── 15.3.1 — Replication and Replica Roles
│   │   ├── 15.3.2 — Partitioning and Sharding
│   │   ├── 15.3.3 — Strong and Eventual Consistency
│   │   ├── 15.3.4 — CAP Theorem
│   │   ├── 15.3.5 — Distributed Transactions
│   │   └── 15.3.6 — Consistency and Availability Trade-Offs
│   │
│   ├── Lesson 15.4 — Reliable Distributed Services
│   │   ├── 15.4.1 — Redundancy and Replicated Services
│   │   ├── 15.4.2 — Failure Detection and Health Checks
│   │   ├── 15.4.3 — Timeouts, Retries and Idempotency
│   │   ├── 15.4.4 — Circuit Breakers and Load Shedding
│   │   ├── 15.4.5 — Messaging and Event-Driven Services
│   │   └── 15.4.6 — Fault Tolerance and Recovery
│   │
│   └── Lesson 15.5 — Scalable System Design
│       ├── 15.5.1 — Functional and Nonfunctional Requirements
│       ├── 15.5.2 — Workload and Capacity Estimation
│       ├── 15.5.3 — Load Balancing and Horizontal Scaling
│       ├── 15.5.4 — Caching and Content Delivery
│       ├── 15.5.5 — Service Decomposition and API Design
│       └── 15.5.6 — Architecture Evaluation and Observability
│
├── 16. Parallel, Cloud and High-Performance Computing
│   │
│   ├── Lesson 16.1 — Parallel Computing Fundamentals
│   │   ├── 16.1.1 — Concurrency and Parallelism
│   │   ├── 16.1.2 — Task and Data Parallelism
│   │   ├── 16.1.3 — Shared and Distributed Memory
│   │   ├── 16.1.4 — Parallel Work Decomposition
│   │   ├── 16.1.5 — Speedup and Efficiency
│   │   └── 16.1.6 — Amdahl's and Gustafson's Laws
│   │
│   ├── Lesson 16.2 — Parallel Programming Models
│   │   ├── 16.2.1 — Thread Pools and Work Queues
│   │   ├── 16.2.2 — Parallel Loops and Reductions
│   │   ├── 16.2.3 — Shared-Memory Programming
│   │   ├── 16.2.4 — Message Passing and Collective Operations
│   │   ├── 16.2.5 — Synchronization and Communication Overhead
│   │   └── 16.2.6 — Load Balancing and Work Stealing
│   │
│   ├── Lesson 16.3 — Accelerated and Scientific Computing
│   │   ├── 16.3.1 — Vector and Matrix Operations
│   │   ├── 16.3.2 — GPU Data-Parallel Execution
│   │   ├── 16.3.3 — CPU-GPU Data Transfers
│   │   ├── 16.3.4 — Floating-Point Numerical Accuracy
│   │   ├── 16.3.5 — Scientific Simulations and Numerical Methods
│   │   └── 16.3.6 — Profiling Computational Workloads
│   │
│   ├── Lesson 16.4 — Cloud Computing Fundamentals
│   │   ├── 16.4.1 — Cloud Service and Deployment Models
│   │   ├── 16.4.2 — Virtualized Compute, Storage and Networks
│   │   ├── 16.4.3 — Managed Services
│   │   ├── 16.4.4 — Elasticity and Autoscaling
│   │   ├── 16.4.5 — Serverless and Container Platforms
│   │   └── 16.4.6 — Cloud Security, Reliability and Cost
│   │
│   └── Lesson 16.5 — Large-Scale Computing Workloads
│       ├── 16.5.1 — Cluster and Grid Computing
│       ├── 16.5.2 — Batch Scheduling
│       ├── 16.5.3 — MapReduce and Distributed Data Processing
│       ├── 16.5.4 — Stream Processing
│       ├── 16.5.5 — Edge Computing
│       └── 16.5.6 — Resource Allocation and Energy Efficiency
│
├── 17. Automata Theory and Formal Languages
│   │
│   ├── Lesson 17.1 — Formal Language Fundamentals
│   │   ├── 17.1.1 — Alphabets and Strings
│   │   ├── 17.1.2 — Languages and Language Operations
│   │   ├── 17.1.3 — Formal Grammars and Productions
│   │   ├── 17.1.4 — Derivations and Parse Trees
│   │   ├── 17.1.5 — Chomsky Hierarchy
│   │   └── 17.1.6 — Language Recognition and Generation
│   │
│   ├── Lesson 17.2 — Finite Automata
│   │   ├── 17.2.1 — Deterministic Finite Automata
│   │   ├── 17.2.2 — State Transition Tables and Diagrams
│   │   ├── 17.2.3 — Nondeterministic Finite Automata
│   │   ├── 17.2.4 — Epsilon Transitions
│   │   ├── 17.2.5 — NFA to DFA Conversion
│   │   └── 17.2.6 — Finite Automaton Minimization
│   │
│   ├── Lesson 17.3 — Regular Languages and Expressions
│   │   ├── 17.3.1 — Regular Expressions
│   │   ├── 17.3.2 — Regular Expression to Automaton Conversion
│   │   ├── 17.3.3 — Automata to Regular Expressions
│   │   ├── 17.3.4 — Closure Properties of Regular Languages
│   │   ├── 17.3.5 — Pumping Lemma for Regular Languages
│   │   └── 17.3.6 — Practical Pattern Matching
│   │
│   ├── Lesson 17.4 — Context-Free Grammars
│   │   ├── 17.4.1 — Context-Free Productions
│   │   ├── 17.4.2 — Leftmost and Rightmost Derivations
│   │   ├── 17.4.3 — Ambiguous Grammars
│   │   ├── 17.4.4 — Grammar Simplification
│   │   ├── 17.4.5 — Chomsky Normal Form
│   │   └── 17.4.6 — Modeling Nested Language Constructs
│   │
│   └── Lesson 17.5 — Pushdown Automata
│       ├── 17.5.1 — Stack-Based State Transitions
│       ├── 17.5.2 — Pushdown Automaton Configurations
│       ├── 17.5.3 — Accepting by State or Empty Stack
│       ├── 17.5.4 — Relationship to Context-Free Grammars
│       ├── 17.5.5 — Deterministic and Nondeterministic Pushdown Automata
│       └── 17.5.6 — Pumping Lemma for Context-Free Languages
│
├── 18. Computability and Complexity Theory
│   │
│   ├── Lesson 18.1 — Turing Machines and Computation
│   │   ├── 18.1.1 — Turing Machine Tape and Head
│   │   ├── 18.1.2 — States and Transition Functions
│   │   ├── 18.1.3 — Machine Configurations
│   │   ├── 18.1.4 — Designing Simple Turing Machines
│   │   ├── 18.1.5 — Universal Turing Machines
│   │   └── 18.1.6 — Church-Turing Thesis
│   │
│   ├── Lesson 18.2 — Decidability and Undecidability
│   │   ├── 18.2.1 — Recognizable and Decidable Languages
│   │   ├── 18.2.2 — Decision Procedures
│   │   ├── 18.2.3 — The Halting Problem
│   │   ├── 18.2.4 — Diagonalization
│   │   ├── 18.2.5 — Computable and Noncomputable Functions
│   │   └── 18.2.6 — Limits of Automated Computation
│   │
│   ├── Lesson 18.3 — Reductions and Undecidability Proofs
│   │   ├── 18.3.1 — Problem Transformation
│   │   ├── 18.3.2 — Mapping Reductions
│   │   ├── 18.3.3 — Preserving Yes and No Answers
│   │   ├── 18.3.4 — Using Known Undecidable Problems
│   │   ├── 18.3.5 — Rice's Theorem Concepts
│   │   └── 18.3.6 — Interpreting an Undecidability Result
│   │
│   ├── Lesson 18.4 — Complexity Classes
│   │   ├── 18.4.1 — Computational Resource Bounds
│   │   ├── 18.4.2 — Polynomial and Exponential Time
│   │   ├── 18.4.3 — Class P
│   │   ├── 18.4.4 — Class NP and Polynomial Verification
│   │   ├── 18.4.5 — NP-Hard and NP-Complete Problems
│   │   └── 18.4.6 — The P Versus NP Question
│   │
│   └── Lesson 18.5 — Computational Hardness and Tractability
│       ├── 18.5.1 — Polynomial-Time Reductions
│       ├── 18.5.2 — Boolean Satisfiability
│       ├── 18.5.3 — Reductions to Clique and Vertex Cover
│       ├── 18.5.4 — Space Complexity Classes
│       ├── 18.5.5 — Parameterized and Approximation Approaches
│       └── 18.5.6 — Practical Implications of Intractability
│
├── 19. Compiler Design and Language Implementation
│   │
│   ├── Lesson 19.1 — Language Translation Pipeline
│   │   ├── 19.1.1 — Compiler and Interpreter Responsibilities
│   │   ├── 19.1.2 — Source, Intermediate and Target Code
│   │   ├── 19.1.3 — Compiler Frontend and Backend
│   │   ├── 19.1.4 — Compilation Phases
│   │   ├── 19.1.5 — Ahead-of-Time and Just-in-Time Compilation
│   │   └── 19.1.6 — Tracing a Small Program Through Translation
│   │
│   ├── Lesson 19.2 — Lexical Analysis
│   │   ├── 19.2.1 — Lexemes, Tokens and Patterns
│   │   ├── 19.2.2 — Token Categories and Attributes
│   │   ├── 19.2.3 — Regular Expressions in Lexers
│   │   ├── 19.2.4 — Scanner State Machines
│   │   ├── 19.2.5 — Whitespace, Comments and Locations
│   │   └── 19.2.6 — Lexical Error Handling
│   │
│   ├── Lesson 19.3 — Syntax Analysis
│   │   ├── 19.3.1 — Grammar-Based Parsing
│   │   ├── 19.3.2 — Recursive Descent Parsing
│   │   ├── 19.3.3 — LL and LR Parsing Concepts
│   │   ├── 19.3.4 — Operator Precedence and Associativity
│   │   ├── 19.3.5 — Abstract Syntax Trees
│   │   └── 19.3.6 — Syntax Errors and Recovery
│   │
│   ├── Lesson 19.4 — Semantic Analysis and Intermediate Representation
│   │   ├── 19.4.1 — Symbol Tables
│   │   ├── 19.4.2 — Name Resolution and Scope
│   │   ├── 19.4.3 — Type Checking
│   │   ├── 19.4.4 — Intermediate Representations
│   │   ├── 19.4.5 — Control-Flow Graphs
│   │   └── 19.4.6 — Semantic Error Reporting
│   │
│   └── Lesson 19.5 — Optimization, Code Generation and Runtimes
│       ├── 19.5.1 — Constant Folding and Dead Code Elimination
│       ├── 19.5.2 — Basic Blocks and Data-Flow Analysis
│       ├── 19.5.3 — Instruction Selection
│       ├── 19.5.4 — Register Allocation
│       ├── 19.5.5 — Stack Frames and Calling Conventions
│       └── 19.5.6 — Bytecode, Virtual Machines and Garbage Collection
│
├── 20. Software Engineering and Human-Computer Interaction
│   │
│   ├── Lesson 20.1 — Software Development and Requirements
│   │   ├── 20.1.1 — Software Development Life Cycle
│   │   ├── 20.1.2 — Functional and Quality Requirements
│   │   ├── 20.1.3 — Use Cases and User Stories
│   │   ├── 20.1.4 — Agile and Iterative Development
│   │   ├── 20.1.5 — Acceptance Criteria
│   │   └── 20.1.6 — Planning and Managing Technical Work
│   │
│   ├── Lesson 20.2 — Software Design and Architecture
│   │   ├── 20.2.1 — Modularity and Separation of Concerns
│   │   ├── 20.2.2 — Cohesion and Coupling
│   │   ├── 20.2.3 — SOLID Design Principles
│   │   ├── 20.2.4 — Common Design Patterns
│   │   ├── 20.2.5 — Layered and Event-Driven Architecture
│   │   └── 20.2.6 — Architecture Documentation and Trade-Offs
│   │
│   ├── Lesson 20.3 — Software Testing and Verification
│   │   ├── 20.3.1 — Unit and Integration Tests
│   │   ├── 20.3.2 — System and Acceptance Testing
│   │   ├── 20.3.3 — Boundary and Equivalence Testing
│   │   ├── 20.3.4 — Property-Based Testing
│   │   ├── 20.3.5 — Static Analysis and Formal Verification
│   │   └── 20.3.6 — Test Coverage and Regression Testing
│   │
│   ├── Lesson 20.4 — Development Tools and Software Delivery
│   │   ├── 20.4.1 — Version Control and Git
│   │   ├── 20.4.2 — Build Systems and Dependency Management
│   │   ├── 20.4.3 — Code Review
│   │   ├── 20.4.4 — Continuous Integration and Delivery
│   │   ├── 20.4.5 — Release, Monitoring and Rollback
│   │   └── 20.4.6 — Maintenance, Refactoring and Technical Debt
│   │
│   └── Lesson 20.5 — Human-Computer Interaction and Interface Design
│       ├── 20.5.1 — Human Perception and Cognitive Load
│       ├── 20.5.2 — Interaction Models and User Feedback
│       ├── 20.5.3 — Usability and Accessibility
│       ├── 20.5.4 — Information Architecture and Navigation
│       ├── 20.5.5 — Prototyping and Usability Testing
│       └── 20.5.6 — Evaluating Interface Design
│
├── 21. Cybersecurity, Cryptography and Computing Ethics
│   │
│   ├── Lesson 21.1 — Computer Security Foundations
│   │   ├── 21.1.1 — Confidentiality, Integrity and Availability
│   │   ├── 21.1.2 — Assets, Threats and Vulnerabilities
│   │   ├── 21.1.3 — Trust Boundaries and Threat Modeling
│   │   ├── 21.1.4 — Authentication and Authorization
│   │   ├── 21.1.5 — Least Privilege and Defense in Depth
│   │   └── 21.1.6 — Risk Assessment and Security Controls
│   │
│   ├── Lesson 21.2 — Cryptographic Foundations
│   │   ├── 21.2.1 — Symmetric Encryption
│   │   ├── 21.2.2 — Asymmetric Encryption
│   │   ├── 21.2.3 — Cryptographic Hash Functions
│   │   ├── 21.2.4 — Message Authentication Codes
│   │   ├── 21.2.5 — Digital Signatures
│   │   └── 21.2.6 — Key Exchange and Key Management
│   │
│   ├── Lesson 21.3 — Systems and Network Security
│   │   ├── 21.3.1 — Operating System Access Controls
│   │   ├── 21.3.2 — Memory Safety and Isolation
│   │   ├── 21.3.3 — Firewalls and Network Segmentation
│   │   ├── 21.3.4 — Secure Communication Protocols
│   │   ├── 21.3.5 — Software Updates and Vulnerability Management
│   │   └── 21.3.6 — Security Logging and Incident Response
│   │
│   ├── Lesson 21.4 — Secure Software and Privacy
│   │   ├── 21.4.1 — Input Validation and Safe Data Handling
│   │   ├── 21.4.2 — Injection Prevention
│   │   ├── 21.4.3 — Secure Authentication and Session Management
│   │   ├── 21.4.4 — Secrets and Credential Protection
│   │   ├── 21.4.5 — Data Minimization and Privacy by Design
│   │   └── 21.4.6 — Secure Development and Testing
│   │
│   └── Lesson 21.5 — Ethics and Social Impacts of Computing
│       ├── 21.5.1 — Professional Responsibility
│       ├── 21.5.2 — Privacy and Personal Data
│       ├── 21.5.3 — Intellectual Property and Software Licensing
│       ├── 21.5.4 — Algorithmic Bias and Fairness
│       ├── 21.5.5 — Accessibility and Digital Inclusion
│       └── 21.5.6 — Environmental and Societal Impacts
│
├── 22. Artificial Intelligence and Data Science
│   │
│   ├── Lesson 22.1 — Artificial Intelligence Foundations
│   │   ├── 22.1.1 — Intelligent Agents and Environments
│   │   ├── 22.1.2 — State-Space Representation
│   │   ├── 22.1.3 — Heuristic Search and A-Star
│   │   ├── 22.1.4 — Knowledge Representation and Inference
│   │   ├── 22.1.5 — Planning and Decision-Making
│   │   └── 22.1.6 — Symbolic and Learning-Based AI
│   │
│   ├── Lesson 22.2 — Data Science and Statistical Foundations
│   │   ├── 22.2.1 — Data Collection and Data Quality
│   │   ├── 22.2.2 — Descriptive Statistics and Distributions
│   │   ├── 22.2.3 — Exploratory Data Analysis
│   │   ├── 22.2.4 — Sampling and Statistical Inference
│   │   ├── 22.2.5 — Correlation and Causation
│   │   └── 22.2.6 — Feature Preparation and Data Leakage
│   │
│   ├── Lesson 22.3 — Machine Learning Fundamentals
│   │   ├── 22.3.1 — Supervised and Unsupervised Learning
│   │   ├── 22.3.2 — Regression and Classification
│   │   ├── 22.3.3 — Clustering and Dimensionality Reduction
│   │   ├── 22.3.4 — Training, Validation and Test Sets
│   │   ├── 22.3.5 — Loss Functions and Gradient-Based Optimization
│   │   └── 22.3.6 — Evaluation and Generalization
│   │
│   ├── Lesson 22.4 — Neural Networks and Modern AI
│   │   ├── 22.4.1 — Artificial Neurons and Activation Functions
│   │   ├── 22.4.2 — Layers and Forward Propagation
│   │   ├── 22.4.3 — Backpropagation and Learning
│   │   ├── 22.4.4 — Convolutional and Sequence Models
│   │   ├── 22.4.5 — Attention and Transformers
│   │   └── 22.4.6 — Generative Models and Large Language Models
│   │
│   └── Lesson 22.5 — Reinforcement Learning and AI Applications
│       ├── 22.5.1 — States, Actions and Rewards
│       ├── 22.5.2 — Policies and Value Functions
│       ├── 22.5.3 — Exploration and Exploitation
│       ├── 22.5.4 — Natural Language Processing and Computer Vision
│       ├── 22.5.5 — AI Evaluation and Human Oversight
│       └── 22.5.6 — Responsible AI Deployment
│
├── 23. Graphics, Information Theory and Emerging Computing
│   │
│   ├── Lesson 23.1 — Computer Graphics Fundamentals
│   │   ├── 23.1.1 — Raster and Vector Graphics
│   │   ├── 23.1.2 — Coordinate Systems and Transformations
│   │   ├── 23.1.3 — Geometric Primitives and Meshes
│   │   ├── 23.1.4 — Projection and Camera Models
│   │   ├── 23.1.5 — Rasterization, Shading and Rendering
│   │   └── 23.1.6 — Animation and Graphics Pipelines
│   │
│   ├── Lesson 23.2 — Information Theory and Compression
│   │   ├── 23.2.1 — Information Content and Entropy
│   │   ├── 23.2.2 — Redundancy in Data
│   │   ├── 23.2.3 — Lossless and Lossy Compression
│   │   ├── 23.2.4 — Run-Length and Huffman Coding
│   │   ├── 23.2.5 — Error Detection and Correction
│   │   └── 23.2.6 — Compression and Quality Trade-Offs
│   │
│   ├── Lesson 23.3 — Embedded Systems and Robotics
│   │   ├── 23.3.1 — Microcontrollers and Embedded Software
│   │   ├── 23.3.2 — Sensors and Actuators
│   │   ├── 23.3.3 — Real-Time Constraints
│   │   ├── 23.3.4 — Feedback and Control Loops
│   │   ├── 23.3.5 — Robot Perception and Motion Planning
│   │   └── 23.3.6 — IoT and Edge Device Integration
│   │
│   ├── Lesson 23.4 — Quantum Computing Foundations
│   │   ├── 23.4.1 — Classical Bits and Qubits
│   │   ├── 23.4.2 — Superposition and Measurement
│   │   ├── 23.4.3 — Quantum Gates and Circuits
│   │   ├── 23.4.4 — Entanglement
│   │   ├── 23.4.5 — Concepts Behind Quantum Algorithms
│   │   └── 23.4.6 — Quantum Computing Limitations
│   │
│   └── Lesson 23.5 — Decentralized and Emerging Architectures
│       ├── 23.5.1 — Hash-Linked Records and Merkle Trees
│       ├── 23.5.2 — Distributed Ledgers
│       ├── 23.5.3 — Blockchain Consensus Concepts
│       ├── 23.5.4 — Smart Contracts
│       ├── 23.5.5 — Privacy-Preserving Computation Concepts
│       └── 23.5.6 — Neuromorphic and Domain-Specific Computing
│
└── 24. Integrated Computer Science Projects
    │
    ├── Lesson 24.1 — Project — Data Structures and Algorithm Workbench
    │   ├── 24.1.1 — Define Operations and Test Cases
    │   ├── 24.1.2 — Implement Arrays, Linked Lists and Hash Maps
    │   ├── 24.1.3 — Implement Trees and Graph Traversals
    │   ├── 24.1.4 — Compare Searching and Sorting Algorithms
    │   ├── 24.1.5 — Measure Time and Memory Usage
    │   └── 24.1.6 — Document Correctness and Trade-Offs
    │
    ├── Lesson 24.2 — Project — Computer Architecture and OS Simulator
    │   ├── 24.2.1 — Design a Simple Instruction Set
    │   ├── 24.2.2 — Implement Registers, Memory and Instruction Execution
    │   ├── 24.2.3 — Simulate Process Scheduling
    │   ├── 24.2.4 — Simulate Paging and Cache Behavior
    │   ├── 24.2.5 — Trace Interrupts and Resource Operations
    │   └── 24.2.6 — Validate Results with Small Test Programs
    │
    ├── Lesson 24.3 — Project — Mini Programming Language Interpreter
    │   ├── 24.3.1 — Define a Small Language Grammar
    │   ├── 24.3.2 — Implement Tokenization
    │   ├── 24.3.3 — Build an Abstract Syntax Tree
    │   ├── 24.3.4 — Implement Evaluation and Variable Scope
    │   ├── 24.3.5 — Handle Runtime and Syntax Errors
    │   └── 24.3.6 — Test and Extend the Interpreter
    │
    ├── Lesson 24.4 — Project — Networked Database Application
    │   ├── 24.4.1 — Model Application Requirements and Data
    │   ├── 24.4.2 — Build a Relational Database Schema
    │   ├── 24.4.3 — Implement Client-Server Messaging and APIs
    │   ├── 24.4.4 — Add Authentication and Access Controls
    │   ├── 24.4.5 — Test Concurrency, Failure Handling and Performance
    │   └── 24.4.6 — Deploy and Document the Application
    │
    └── Lesson 24.5 — Capstone — Intelligent Computing System
        ├── 24.5.1 — Define a Realistic Problem and Success Metrics
        ├── 24.5.2 — Choose Algorithms and System Architecture
        ├── 24.5.3 — Prepare Data and Build a Baseline Model
        ├── 24.5.4 — Integrate the Model with an Application
        ├── 24.5.5 — Evaluate Reliability, Security and Model Quality
        └── 24.5.6 — Present Results, Limitations and Reproducible Experiments
```

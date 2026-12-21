# Ruby — Syllabus

**AST-style hierarchical knowledge tree | Beginner → Advanced**

- **Category:** Programming Languages
- **Sections:** 16
- **Lessons:** 80
- **Sublessons:** 480
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.
- Treat Ruby as an independent general-purpose programming language curriculum, not a Ruby on Rails course. Emphasize language mechanics, the object model, blocks, Enumerable, standard library, gems, tests, runtime, concurrency, automation and integration. Introduce prerequisites as needed and verify version-sensitive APIs and implementation behavior against official documentation when creating lessons.

## Complete syllabus tree

```text
Ruby
│
├── 01. Ruby Foundations and Development Environment
│   │
│   ├── Lesson 1.1 — Introduction to Ruby
│   │   ├── 1.1.1 — What Is Ruby?
│   │   ├── 1.1.2 — Ruby as a Dynamic Object-Oriented Language
│   │   ├── 1.1.3 — Ruby Applications and Use Cases
│   │   ├── 1.1.4 — Ruby versus Other Programming Languages
│   │   ├── 1.1.5 — Ruby Interpreter and Runtime Concepts
│   │   └── 1.1.6 — Ruby Language versus Ruby on Rails
│   │
│   ├── Lesson 1.2 — Installing Ruby and Development Tools
│   │   ├── 1.2.1 — Ruby Implementations and Versions
│   │   ├── 1.2.2 — Installing Ruby with a Version Manager
│   │   ├── 1.2.3 — Checking Ruby and RubyGems Installation
│   │   ├── 1.2.4 — Choosing an Editor and Terminal
│   │   ├── 1.2.5 — Creating a Ruby Source File
│   │   └── 1.2.6 — Running Ruby Programs
│   │
│   ├── Lesson 1.3 — Interactive Ruby and Program Execution
│   │   ├── 1.3.1 — IRB and Interactive Expressions
│   │   ├── 1.3.2 — Running Scripts from the Command Line
│   │   ├── 1.3.3 — Standard Input, Output and Error
│   │   ├── 1.3.4 — Script Arguments with ARGV
│   │   ├── 1.3.5 — Entry Point Conventions
│   │   └── 1.3.6 — Reading Basic Error Messages
│   │
│   ├── Lesson 1.4 — Ruby Syntax and Program Structure
│   │   ├── 1.4.1 — Expressions and Statements
│   │   ├── 1.4.2 — Whitespace, Indentation and Comments
│   │   ├── 1.4.3 — Identifiers and Naming Conventions
│   │   ├── 1.4.4 — Keywords and Reserved Words
│   │   ├── 1.4.5 — Statement Separators and End Blocks
│   │   └── 1.4.6 — Writing Readable Ruby Code
│   │
│   └── Lesson 1.5 — First Ruby Programs
│       ├── 1.5.1 — Printing with puts, print and p
│       ├── 1.5.2 — Reading Input with gets
│       ├── 1.5.3 — Removing Newlines with chomp
│       ├── 1.5.4 — Converting Input into Values
│       ├── 1.5.5 — Combining Expressions and Output
│       └── 1.5.6 — Building a Simple Command-Line Calculator
│
├── 02. Ruby Values, Data Types and Operators
│   │
│   ├── Lesson 2.1 — Variables, Constants and Dynamic Typing
│   │   ├── 2.1.1 — Variable Assignment
│   │   ├── 2.1.2 — Local, Instance, Class and Global Variable Syntax
│   │   ├── 2.1.3 — Constants and Reassignment Warnings
│   │   ├── 2.1.4 — Dynamic Types and Duck Typing Concepts
│   │   ├── 2.1.5 — Inspecting Types with class and is_a?
│   │   └── 2.1.6 — References and Object Assignment
│   │
│   ├── Lesson 2.2 — Numbers and Arithmetic
│   │   ├── 2.2.1 — Integer and Float Values
│   │   ├── 2.2.2 — Arithmetic Operators
│   │   ├── 2.2.3 — Integer and Floating-Point Division
│   │   ├── 2.2.4 — Modulo and Exponentiation
│   │   ├── 2.2.5 — Numeric Conversion and Rounding
│   │   └── 2.2.6 — Precision and BigDecimal Concepts
│   │
│   ├── Lesson 2.3 — Strings and Text Manipulation
│   │   ├── 2.3.1 — Single-Quoted and Double-Quoted Strings
│   │   ├── 2.3.2 — String Interpolation and Escape Sequences
│   │   ├── 2.3.3 — Indexing and Slicing Strings
│   │   ├── 2.3.4 — String Length, Concatenation and Replacement
│   │   ├── 2.3.5 — Splitting, Joining and Trimming Text
│   │   └── 2.3.6 — Mutability and Frozen Strings
│   │
│   ├── Lesson 2.4 — Symbols, Booleans and Nil
│   │   ├── 2.4.1 — Symbols and Identifier-Like Values
│   │   ├── 2.4.2 — Symbols versus Strings
│   │   ├── 2.4.3 — True and False Values
│   │   ├── 2.4.4 — Nil and Missing Values
│   │   ├── 2.4.5 — Truthiness and Falsiness
│   │   └── 2.4.6 — Checking Nil and Object Identity
│   │
│   └── Lesson 2.5 — Operators and Expression Evaluation
│       ├── 2.5.1 — Comparison and Equality Operators
│       ├── 2.5.2 — Logical Operators and Short-Circuit Evaluation
│       ├── 2.5.3 — Assignment and Compound Assignment
│       ├── 2.5.4 — Ranges and Membership Checks
│       ├── 2.5.5 — Operator Precedence and Parentheses
│       └── 2.5.6 — Understanding Expressions through Worked Examples
│
├── 03. Control Flow and Iteration
│   │
│   ├── Lesson 3.1 — Conditional Statements
│   │   ├── 3.1.1 — If and Else
│   │   ├── 3.1.2 — Elsif and Multiple Conditions
│   │   ├── 3.1.3 — Unless and Negative Conditions
│   │   ├── 3.1.4 — Inline Conditionals
│   │   ├── 3.1.5 — Nested Conditions
│   │   └── 3.1.6 — Designing Clear Decision Logic
│   │
│   ├── Lesson 3.2 — Case Expressions and Pattern Selection
│   │   ├── 3.2.1 — Case and When
│   │   ├── 3.2.2 — Case Equality with Triple Equals
│   │   ├── 3.2.3 — Matching Ranges and Types
│   │   ├── 3.2.4 — Using Case as an Expression
│   │   ├── 3.2.5 — Pattern Matching with case and in
│   │   └── 3.2.6 — Choosing Between Conditional Structures
│   │
│   ├── Lesson 3.3 — Loops and Repetition
│   │   ├── 3.3.1 — While and Until Loops
│   │   ├── 3.3.2 — Loop and Break
│   │   ├── 3.3.3 — Next and Redo
│   │   ├── 3.3.4 — Iterating with Each
│   │   ├── 3.3.5 — Numeric Iteration with Times and Upto
│   │   └── 3.3.6 — Avoiding Infinite Loops
│   │
│   ├── Lesson 3.4 — Ranges and Iteration Patterns
│   │   ├── 3.4.1 — Inclusive and Exclusive Ranges
│   │   ├── 3.4.2 — Iterating Numeric and Character Ranges
│   │   ├── 3.4.3 — Range Membership with cover? and include?
│   │   ├── 3.4.4 — Counting and Accumulating Results
│   │   ├── 3.4.5 — Nested Iteration
│   │   └── 3.4.6 — Tracing Loop State Step by Step
│   │
│   └── Lesson 3.5 — Control Flow Problem Solving
│       ├── 3.5.1 — Reading and Validating User Input
│       ├── 3.5.2 — Building Counters and Accumulators
│       ├── 3.5.3 — Finding Minimum and Maximum Values
│       ├── 3.5.4 — Searching for Matching Conditions
│       ├── 3.5.5 — Implementing Menu-Driven Programs
│       └── 3.5.6 — Testing Boundary and Invalid Inputs
│
├── 04. Arrays, Hashes and Collections
│   │
│   ├── Lesson 4.1 — Array Fundamentals
│   │   ├── 4.1.1 — Creating Arrays
│   │   ├── 4.1.2 — Indexing and Negative Indexes
│   │   ├── 4.1.3 — Reading and Updating Elements
│   │   ├── 4.1.4 — Adding and Removing Elements
│   │   ├── 4.1.5 — Slicing and Subarrays
│   │   └── 4.1.6 — Nested Arrays
│   │
│   ├── Lesson 4.2 — Array Transformations
│   │   ├── 4.2.1 — Sorting and Reversing Arrays
│   │   ├── 4.2.2 — Selecting and Rejecting Elements
│   │   ├── 4.2.3 — Flattening Nested Arrays
│   │   ├── 4.2.4 — Removing Duplicates
│   │   ├── 4.2.5 — Combining and Comparing Arrays
│   │   └── 4.2.6 — Destructive and Nondestructive Array Methods
│   │
│   ├── Lesson 4.3 — Hashes and Key-Value Data
│   │   ├── 4.3.1 — Creating Hashes
│   │   ├── 4.3.2 — String and Symbol Keys
│   │   ├── 4.3.3 — Reading and Updating Values
│   │   ├── 4.3.4 — Removing Keys and Checking Membership
│   │   ├── 4.3.5 — Default Values and Fetch
│   │   └── 4.3.6 — Nested Hashes and Structured Records
│   │
│   ├── Lesson 4.4 — Sets and Collection Selection
│   │   ├── 4.4.1 — Set Fundamentals
│   │   ├── 4.4.2 — Unique Elements and Membership
│   │   ├── 4.4.3 — Union, Intersection and Difference
│   │   ├── 4.4.4 — Converting Between Arrays and Sets
│   │   ├── 4.4.5 — Choosing Arrays, Hashes or Sets
│   │   └── 4.4.6 — Understanding Collection Lookup Costs
│   │
│   └── Lesson 4.5 — Working with Complex Data Structures
│       ├── 4.5.1 — Arrays of Hashes
│       ├── 4.5.2 — Nested Collection Traversal
│       ├── 4.5.3 — Accessing Nested Values with dig
│       ├── 4.5.4 — Grouping and Counting Records
│       ├── 4.5.5 — Transforming Tabular Data
│       └── 4.5.6 — Building a Small In-Memory Data Store
│
├── 05. Methods, Arguments and Scope
│   │
│   ├── Lesson 5.1 — Defining and Calling Methods
│   │   ├── 5.1.1 — Method Definitions with def
│   │   ├── 5.1.2 — Method Names and Invocation
│   │   ├── 5.1.3 — Parameters and Arguments
│   │   ├── 5.1.4 — Implicit and Explicit Returns
│   │   ├── 5.1.5 — Predicate and Bang Method Naming
│   │   └── 5.1.6 — Extracting Reusable Program Logic
│   │
│   ├── Lesson 5.2 — Method Parameters and Arguments
│   │   ├── 5.2.1 — Positional Arguments
│   │   ├── 5.2.2 — Default Argument Values
│   │   ├── 5.2.3 — Keyword Arguments
│   │   ├── 5.2.4 — Splat and Double-Splat Operators
│   │   ├── 5.2.5 — Argument Forwarding
│   │   └── 5.2.6 — Designing Clear Method Signatures
│   │
│   ├── Lesson 5.3 — Variable Scope and Lifetime
│   │   ├── 5.3.1 — Local Variable Scope
│   │   ├── 5.3.2 — Method Scope Boundaries
│   │   ├── 5.3.3 — Block-Local Variables
│   │   ├── 5.3.4 — Instance and Class Variable Scope
│   │   ├── 5.3.5 — Global Variables and Constants
│   │   └── 5.3.6 — Avoiding Unintended Shared State
│   │
│   ├── Lesson 5.4 — Method Behavior and Object References
│   │   ├── 5.4.1 — Passing Object References as Arguments
│   │   ├── 5.4.2 — Reassignment versus Object Mutation
│   │   ├── 5.4.3 — Mutable and Immutable Value Concepts
│   │   ├── 5.4.4 — Shallow Copies with dup and clone
│   │   ├── 5.4.5 — Freezing Objects
│   │   └── 5.4.6 — Avoiding Unexpected Side Effects
│   │
│   └── Lesson 5.5 — Method Composition and Recursion
│       ├── 5.5.1 — Calling Methods from Other Methods
│       ├── 5.5.2 — Returning Multiple Values
│       ├── 5.5.3 — Destructuring Returned Values
│       ├── 5.5.4 — Base Cases and Recursive Calls
│       ├── 5.5.5 — Call Stack and Recursive Execution
│       └── 5.5.6 — Breaking Complex Problems into Small Methods
│
├── 06. Blocks, Procs, Lambdas and Enumerable
│   │
│   ├── Lesson 6.1 — Ruby Blocks and Yield
│   │   ├── 6.1.1 — Blocks with Braces and do-end
│   │   ├── 6.1.2 — Passing Values into Blocks
│   │   ├── 6.1.3 — Yield and Block Parameters
│   │   ├── 6.1.4 — Checking Block Availability
│   │   ├── 6.1.5 — Returning Values from Blocks
│   │   └── 6.1.6 — Designing Methods that Accept Blocks
│   │
│   ├── Lesson 6.2 — Procs, Lambdas and Closures
│   │   ├── 6.2.1 — Proc Objects and Callable Values
│   │   ├── 6.2.2 — Lambda Syntax and Invocation
│   │   ├── 6.2.3 — Converting Blocks to Proc Objects
│   │   ├── 6.2.4 — Captured Variables and Closures
│   │   ├── 6.2.5 — Argument Handling in Procs and Lambdas
│   │   └── 6.2.6 — Return Behavior and Choosing a Callable
│   │
│   ├── Lesson 6.3 — Enumerable Fundamentals
│   │   ├── 6.3.1 — Each and the Enumerable Module
│   │   ├── 6.3.2 — Map and Collect
│   │   ├── 6.3.3 — Select, Reject and Filter
│   │   ├── 6.3.4 — Find and Find All
│   │   ├── 6.3.5 — Any, All, None and One
│   │   └── 6.3.6 — Counting and Testing Collection Elements
│   │
│   ├── Lesson 6.4 — Advanced Collection Transformations
│   │   ├── 6.4.1 — Reduce and Inject
│   │   ├── 6.4.2 — Group By and Tally
│   │   ├── 6.4.3 — Sort By and Partition
│   │   ├── 6.4.4 — Zip and Each With Index
│   │   ├── 6.4.5 — Flat Map and Filter Map
│   │   └── 6.4.6 — Composing Readable Transformation Pipelines
│   │
│   └── Lesson 6.5 — Enumerators and Lazy Evaluation
│       ├── 6.5.1 — Enumerator Objects
│       ├── 6.5.2 — External Iteration with next and rewind
│       ├── 6.5.3 — Enumerator Chains
│       ├── 6.5.4 — Lazy Enumerators
│       ├── 6.5.5 — Processing Large and Unbounded Sequences
│       └── 6.5.6 — Creating Custom Enumerables with each
│
├── 07. Object-Oriented Programming in Ruby
│   │
│   ├── Lesson 7.1 — Classes and Objects
│   │   ├── 7.1.1 — Class Definitions
│   │   ├── 7.1.2 — Creating Instances with new
│   │   ├── 7.1.3 — Object State and Behavior
│   │   ├── 7.1.4 — Instance Variables
│   │   ├── 7.1.5 — Initialize and Constructor Arguments
│   │   └── 7.1.6 — Designing a Simple Domain Object
│   │
│   ├── Lesson 7.2 — Attributes and Encapsulation
│   │   ├── 7.2.1 — Getter and Setter Methods
│   │   ├── 7.2.2 — Attr Reader, Writer and Accessor
│   │   ├── 7.2.3 — Public Method Interfaces
│   │   ├── 7.2.4 — Private and Protected Methods
│   │   ├── 7.2.5 — Validating Object State
│   │   └── 7.2.6 — Encapsulating Internal Implementation
│   │
│   ├── Lesson 7.3 — Instance Methods and Class Methods
│   │   ├── 7.3.1 — Instance Method Dispatch
│   │   ├── 7.3.2 — Self in Instance Context
│   │   ├── 7.3.3 — Defining Class Methods
│   │   ├── 7.3.4 — Class Instance Variables
│   │   ├── 7.3.5 — Class Variables and Shared State
│   │   └── 7.3.6 — Factory Methods and Class-Level Responsibility
│   │
│   ├── Lesson 7.4 — Object Equality and Value Objects
│   │   ├── 7.4.1 — Object Identity and object_id
│   │   ├── 7.4.2 — Equality with Equal and Double Equals
│   │   ├── 7.4.3 — Eql and Hash Contracts
│   │   ├── 7.4.4 — Custom Equality Implementations
│   │   ├── 7.4.5 — Struct and Data Value Objects
│   │   └── 7.4.6 — Using Value Objects as Hash Keys
│   │
│   └── Lesson 7.5 — Object Composition and Polymorphism
│       ├── 7.5.1 — Has-A Relationships
│       ├── 7.5.2 — Delegating Behavior
│       ├── 7.5.3 — Duck Typing and Shared Interfaces
│       ├── 7.5.4 — Dependency Injection through Constructors
│       ├── 7.5.5 — Composition versus Inheritance
│       └── 7.5.6 — Modeling Collaborating Objects
│
├── 08. Inheritance, Modules and the Ruby Object Model
│   │
│   ├── Lesson 8.1 — Class Inheritance and Method Overriding
│   │   ├── 8.1.1 — Superclass and Subclass Relationships
│   │   ├── 8.1.2 — Inheriting Methods
│   │   ├── 8.1.3 — Overriding Behavior
│   │   ├── 8.1.4 — Calling Parent Implementations with super
│   │   ├── 8.1.5 — Initialize in Class Hierarchies
│   │   └── 8.1.6 — Designing Appropriate Inheritance Relationships
│   │
│   ├── Lesson 8.2 — Modules and Namespaces
│   │   ├── 8.2.1 — Defining Modules
│   │   ├── 8.2.2 — Namespaced Classes and Constants
│   │   ├── 8.2.3 — Module Methods
│   │   ├── 8.2.4 — Using Modules to Organize Code
│   │   ├── 8.2.5 — Constant Lookup Concepts
│   │   └── 8.2.6 — Preventing Naming Conflicts
│   │
│   ├── Lesson 8.3 — Mixins and Method Sharing
│   │   ├── 8.3.1 — Include and Instance Method Mixins
│   │   ├── 8.3.2 — Extend and Object-Level Methods
│   │   ├── 8.3.3 — Prepend and Method Wrapping
│   │   ├── 8.3.4 — Multiple Module Composition
│   │   ├── 8.3.5 — Using Comparable and Enumerable
│   │   └── 8.3.6 — Choosing Mixins over Inheritance
│   │
│   ├── Lesson 8.4 — Method Lookup and Singleton Classes
│   │   ├── 8.4.1 — Ruby Ancestor Chains
│   │   ├── 8.4.2 — Method Lookup through Classes and Modules
│   │   ├── 8.4.3 — Singleton Methods
│   │   ├── 8.4.4 — Singleton Classes and Object-Specific Behavior
│   │   ├── 8.4.5 — Class Objects and Their Methods
│   │   └── 8.4.6 — Tracing Method Resolution Order
│   │
│   └── Lesson 8.5 — Object-Oriented Design Principles
│       ├── 8.5.1 — Single Responsibility and Separation of Concerns
│       ├── 8.5.2 — Cohesion and Coupling
│       ├── 8.5.3 — Explicit Interfaces and Duck Typing
│       ├── 8.5.4 — Strategy and Decorator Patterns
│       ├── 8.5.5 — Service Objects and Collaborators
│       └── 8.5.6 — Refactoring an Overcomplicated Class
│
├── 09. Exceptions, Error Handling and Debugging
│   │
│   ├── Lesson 9.1 — Ruby Exceptions and Error Types
│   │   ├── 9.1.1 — Syntax Errors and Runtime Exceptions
│   │   ├── 9.1.2 — Exception Class Hierarchy
│   │   ├── 9.1.3 — StandardError and Common Subclasses
│   │   ├── 9.1.4 — Reading Stack Traces
│   │   ├── 9.1.5 — Exception Propagation and Stack Unwinding
│   │   └── 9.1.6 — Distinguishing Expected and Unexpected Failures
│   │
│   ├── Lesson 9.2 — Handling Exceptions
│   │   ├── 9.2.1 — Begin and Rescue
│   │   ├── 9.2.2 — Rescuing Specific Exception Classes
│   │   ├── 9.2.3 — Else and Ensure
│   │   ├── 9.2.4 — Rescue at Method Boundaries
│   │   ├── 9.2.5 — Raising Exceptions with raise
│   │   └── 9.2.6 — Avoiding Overly Broad Rescue Clauses
│   │
│   ├── Lesson 9.3 — Custom Errors and Recovery
│   │   ├── 9.3.1 — Defining Custom Exception Classes
│   │   ├── 9.3.2 — Communicating Domain-Level Failures
│   │   ├── 9.3.3 — Validating Inputs with Meaningful Errors
│   │   ├── 9.3.4 — Retry and Bounded Recovery
│   │   ├── 9.3.5 — Cleanup and Resource Release
│   │   └── 9.3.6 — Choosing Exceptions or Result Values
│   │
│   ├── Lesson 9.4 — Debugging Ruby Programs
│   │   ├── 9.4.1 — Using p, inspect and PP
│   │   ├── 9.4.2 — Interactive Debugging with the debug Gem
│   │   ├── 9.4.3 — Breakpoints and Step Execution
│   │   ├── 9.4.4 — Inspecting Variables and Call Frames
│   │   ├── 9.4.5 — Reproducing a Bug with Minimal Code
│   │   └── 9.4.6 — Tracing Unexpected Object Mutation
│   │
│   └── Lesson 9.5 — Logging and Defensive Programming
│       ├── 9.5.1 — Logger and Log Levels
│       ├── 9.5.2 — Adding Context to Diagnostic Messages
│       ├── 9.5.3 — Avoiding Sensitive Information in Logs
│       ├── 9.5.4 — Guard Clauses and Input Constraints
│       ├── 9.5.5 — Handling Nil with Safe Navigation
│       └── 9.5.6 — Designing Predictable Failure Behavior
│
├── 10. Files, Text Processing and Serialization
│   │
│   ├── Lesson 10.1 — File Input and Output
│   │   ├── 10.1.1 — File Paths and File Modes
│   │   ├── 10.1.2 — Reading Text Files
│   │   ├── 10.1.3 — Writing and Appending Content
│   │   ├── 10.1.4 — Opening Files with Blocks
│   │   ├── 10.1.5 — Streaming Files Line by Line
│   │   └── 10.1.6 — Handling File Errors and Resource Cleanup
│   │
│   ├── Lesson 10.2 — Directories and Filesystem Operations
│   │   ├── 10.2.1 — Dir and Pathname
│   │   ├── 10.2.2 — Listing Directory Contents
│   │   ├── 10.2.3 — Glob Patterns
│   │   ├── 10.2.4 — Creating and Organizing Directories
│   │   ├── 10.2.5 — File Metadata and Permissions
│   │   └── 10.2.6 — Safe Path Validation and File Operations
│   │
│   ├── Lesson 10.3 — Regular Expressions and Pattern Matching
│   │   ├── 10.3.1 — Regexp Literals and Character Classes
│   │   ├── 10.3.2 — Quantifiers and Anchors
│   │   ├── 10.3.3 — Capturing Groups and MatchData
│   │   ├── 10.3.4 — Match, Scan and Split
│   │   ├── 10.3.5 — Sub and Gsub
│   │   └── 10.3.6 — Validating and Extracting Structured Text
│   │
│   ├── Lesson 10.4 — Text Encodings and Binary Data
│   │   ├── 10.4.1 — Bytes versus Characters
│   │   ├── 10.4.2 — Unicode and UTF-8
│   │   ├── 10.4.3 — String Encodings and Transcoding
│   │   ├── 10.4.4 — Binary File Modes
│   │   ├── 10.4.5 — Handling Invalid Byte Sequences
│   │   └── 10.4.6 — Processing Multilingual Text Correctly
│   │
│   └── Lesson 10.5 — JSON, CSV and YAML Data
│       ├── 10.5.1 — Serializing Ruby Objects to JSON
│       ├── 10.5.2 — Parsing JSON into Collections
│       ├── 10.5.3 — Reading and Writing CSV Records
│       ├── 10.5.4 — Parsing YAML with Safe Loading
│       ├── 10.5.5 — Schema Validation and Missing Fields
│       └── 10.5.6 — Transforming Data between Text Formats
│
├── 11. Ruby Standard Library and Automation
│   │
│   ├── Lesson 11.1 — Dates, Times and Durations
│   │   ├── 11.1.1 — Time and Date Objects
│   │   ├── 11.1.2 — Parsing and Formatting Dates
│   │   ├── 11.1.3 — Time Zones and UTC
│   │   ├── 11.1.4 — Comparing and Calculating Durations
│   │   ├── 11.1.5 — Date Arithmetic and Calendar Boundaries
│   │   └── 11.1.6 — Avoiding Ambiguous Date-Time Values
│   │
│   ├── Lesson 11.2 — Mathematical Utilities and Random Values
│   │   ├── 11.2.1 — Math Module and Mathematical Functions
│   │   ├── 11.2.2 — Rational and Complex Number Concepts
│   │   ├── 11.2.3 — BigDecimal for Decimal Calculations
│   │   ├── 11.2.4 — Random and Reproducible Seeds
│   │   ├── 11.2.5 — SecureRandom and Identifier Generation
│   │   └── 11.2.6 — Choosing Appropriate Numeric Representations
│   │
│   ├── Lesson 11.3 — Command-Line Application Development
│   │   ├── 11.3.1 — Command-Line Interfaces and Exit Status
│   │   ├── 11.3.2 — OptionParser and Argument Flags
│   │   ├── 11.3.3 — Configuration Files and Environment Variables
│   │   ├── 11.3.4 — Separating Input, Logic and Output
│   │   ├── 11.3.5 — Help Messages and Input Validation
│   │   └── 11.3.6 — Creating a Reusable CLI Tool
│   │
│   ├── Lesson 11.4 — Processes and System Automation
│   │   ├── 11.4.1 — Process and System Command Concepts
│   │   ├── 11.4.2 — Running Commands with Argument Arrays
│   │   ├── 11.4.3 — Open3 and Process Output Capture
│   │   ├── 11.4.4 — Exit Codes and Error Handling
│   │   ├── 11.4.5 — Pipelines and Automation Workflows
│   │   └── 11.4.6 — Avoiding Shell Interpolation of Untrusted Input
│   │
│   └── Lesson 11.5 — Templating, Reports and Data Pipelines
│       ├── 11.5.1 — ERB Templates and Trusted Template Source
│       ├── 11.5.2 — Generating Text and HTML Reports
│       ├── 11.5.3 — Escaping Output for Its Context
│       ├── 11.5.4 — File Processing Pipelines
│       ├── 11.5.5 — Using Temporary Files and Atomic Replacement Concepts
│       └── 11.5.6 — Automating Repeatable Report Generation
│
├── 12. RubyGems, Bundler, Testing and Code Quality
│   │
│   ├── Lesson 12.1 — RubyGems and Package Management
│   │   ├── 12.1.1 — Gems and RubyGems Repositories
│   │   ├── 12.1.2 — Installing and Listing Gems
│   │   ├── 12.1.3 — Loading Installed Libraries
│   │   ├── 12.1.4 — Dependency Version Requirements
│   │   ├── 12.1.5 — Native Extension Concepts
│   │   └── 12.1.6 — Evaluating Gem Maintenance and Trust
│   │
│   ├── Lesson 12.2 — Bundler and Project Organization
│   │   ├── 12.2.1 — Gemfile and Dependency Declarations
│   │   ├── 12.2.2 — Gemfile.lock and Dependency Resolution
│   │   ├── 12.2.3 — Bundle Install and Bundle Exec
│   │   ├── 12.2.4 — Require, Require Relative and Load
│   │   ├── 12.2.5 — Organizing lib, bin and test Directories
│   │   └── 12.2.6 — Rake Tasks and Repeatable Workflows
│   │
│   ├── Lesson 12.3 — Unit Testing with Minitest
│   │   ├── 12.3.1 — Test Cases and Assertions
│   │   ├── 12.3.2 — Arrange, Act and Assert
│   │   ├── 12.3.3 — Setup and Teardown
│   │   ├── 12.3.4 — Testing Exceptions and Boundary Cases
│   │   ├── 12.3.5 — Test Doubles and Dependency Injection
│   │   └── 12.3.6 — Running and Interpreting Test Suites
│   │
│   ├── Lesson 12.4 — Behavior-Driven Testing with RSpec
│   │   ├── 12.4.1 — Describe and Context Blocks
│   │   ├── 12.4.2 — Examples and Expectations
│   │   ├── 12.4.3 — Matchers and Test Hooks
│   │   ├── 12.4.4 — Let and Test Data Setup
│   │   ├── 12.4.5 — Mocking Collaborators and External Services
│   │   └── 12.4.6 — Testing Observable Behavior Instead of Implementation
│   │
│   └── Lesson 12.5 — Code Quality, Documentation and Packaging
│       ├── 12.5.1 — RuboCop and Ruby Style Conventions
│       ├── 12.5.2 — Refactoring and Automated Regression Tests
│       ├── 12.5.3 — RDoc and YARD Documentation Concepts
│       ├── 12.5.4 — Gemspec and Package Metadata
│       ├── 12.5.5 — Building and Testing a Local Gem
│       └── 12.5.6 — Continuous Integration and Dependency Checks
│
├── 13. Advanced Ruby, Metaprogramming and Type Tools
│   │
│   ├── Lesson 13.1 — Reflection and Introspection
│   │   ├── 13.1.1 — Inspecting Object Classes and Ancestors
│   │   ├── 13.1.2 — Listing Methods and Instance Variables
│   │   ├── 13.1.3 — Checking Interfaces with respond_to?
│   │   ├── 13.1.4 — Method Objects and Unbound Methods
│   │   ├── 13.1.5 — Inspecting Constants and Modules
│   │   └── 13.1.6 — Using Reflection for Diagnostics
│   │
│   ├── Lesson 13.2 — Dynamic Methods and Dispatch
│   │   ├── 13.2.1 — Calling Known Methods Dynamically with public_send
│   │   ├── 13.2.2 — Defining Methods with define_method
│   │   ├── 13.2.3 — Method Missing and Fallback Dispatch
│   │   ├── 13.2.4 — Implementing respond_to_missing?
│   │   ├── 13.2.5 — Delegation with Forwardable
│   │   └── 13.2.6 — Restricting Dynamic Dispatch to Trusted Operations
│   │
│   ├── Lesson 13.3 — Metaprogramming and Domain-Specific Languages
│   │   ├── 13.3.1 — Classes and Modules as Runtime Objects
│   │   ├── 13.3.2 — Class Reopening and Its Risks
│   │   ├── 13.3.3 — Class Eval and Instance Eval Concepts
│   │   ├── 13.3.4 — Hook Methods and Class Callbacks
│   │   ├── 13.3.5 — Building a Block-Based Configuration DSL
│   │   └── 13.3.6 — Keeping Metaprogramming Explicit and Maintainable
│   │
│   ├── Lesson 13.4 — Advanced Pattern Matching and Functional Style
│   │   ├── 13.4.1 — Array and Hash Destructuring Patterns
│   │   ├── 13.4.2 — Guard Conditions and Pinning Variables
│   │   ├── 13.4.3 — Deconstruct and Deconstruct Keys
│   │   ├── 13.4.4 — Pure Functions and Immutable Data Practices
│   │   ├── 13.4.5 — Function Composition and Higher-Order Methods
│   │   └── 13.4.6 — Choosing Functional and Object-Oriented Patterns
│   │
│   └── Lesson 13.5 — Gradual Typing and Interface Documentation
│       ├── 13.5.1 — Dynamic Typing and Static Analysis
│       ├── 13.5.2 — RBS Type Signatures
│       ├── 13.5.3 — Union, Optional and Generic Types
│       ├── 13.5.4 — Steep and Signature Checking Concepts
│       ├── 13.5.5 — Sorbet and Runtime Type Concepts
│       └── 13.5.6 — Introducing Type Tools into Existing Ruby Projects
│
├── 14. Concurrency, Runtime and Performance
│   │
│   ├── Lesson 14.1 — Ruby Execution and Memory Model
│   │   ├── 14.1.1 — Source Parsing and Bytecode Concepts
│   │   ├── 14.1.2 — Ruby Virtual Machine and Method Frames
│   │   ├── 14.1.3 — Heap Objects and References
│   │   ├── 14.1.4 — Object Allocation and Garbage Collection
│   │   ├── 14.1.5 — Different Ruby Runtime Implementations
│   │   └── 14.1.6 — Tracing Program Execution from Source to Result
│   │
│   ├── Lesson 14.2 — Threads and Shared State
│   │   ├── 14.2.1 — Processes versus Threads
│   │   ├── 14.2.2 — Creating and Joining Ruby Threads
│   │   ├── 14.2.3 — CPU-Bound and I/O-Bound Work
│   │   ├── 14.2.4 — CRuby Global VM Lock Concepts
│   │   ├── 14.2.5 — Race Conditions and Mutex Synchronization
│   │   └── 14.2.6 — Thread-Safe Communication with Queue
│   │
│   ├── Lesson 14.3 — Fibers and Asynchronous I/O
│   │   ├── 14.3.1 — Cooperative Execution with Fiber
│   │   ├── 14.3.2 — Fiber Resume and Yield
│   │   ├── 14.3.3 — Blocking versus Nonblocking I/O
│   │   ├── 14.3.4 — Fiber Scheduler Concepts
│   │   ├── 14.3.5 — Event Loops and Async Libraries
│   │   └── 14.3.6 — Choosing Threads or Fibers for I/O Workloads
│   │
│   ├── Lesson 14.4 — Parallelism and Isolated Execution
│   │   ├── 14.4.1 — Multiprocessing and Worker Processes
│   │   ├── 14.4.2 — Process Communication and Resource Ownership
│   │   ├── 14.4.3 — Ractor Concepts and Isolation
│   │   ├── 14.4.4 — Shareable Objects and Message Passing
│   │   ├── 14.4.5 — Partitioning Independent Work
│   │   └── 14.4.6 — Choosing a Concurrency or Parallelism Model
│   │
│   └── Lesson 14.5 — Performance Measurement and Optimization
│       ├── 14.5.1 — Benchmarking Code with Benchmark
│       ├── 14.5.2 — Time and Space Complexity
│       ├── 14.5.3 — Profiling CPU and Object Allocations
│       ├── 14.5.4 — Garbage Collection Metrics and Memory Growth
│       ├── 14.5.5 — YJIT and Runtime Optimization Concepts
│       └── 14.5.6 — Optimizing Based on Measurements
│
├── 15. Networking, Databases and Secure Integration
│   │
│   ├── Lesson 15.1 — HTTP and API Clients
│   │   ├── 15.1.1 — Client-Server Communication and HTTP
│   │   ├── 15.1.2 — URI and Request Construction
│   │   ├── 15.1.3 — Net::HTTP and Response Handling
│   │   ├── 15.1.4 — Working with JSON APIs
│   │   ├── 15.1.5 — Timeouts, Retry and Pagination
│   │   └── 15.1.6 — Testing API Clients with Controlled Responses
│   │
│   ├── Lesson 15.2 — Database Access with Ruby
│   │   ├── 15.2.1 — Database Connections and SQL Fundamentals
│   │   ├── 15.2.2 — SQLite and PostgreSQL Adapter Concepts
│   │   ├── 15.2.3 — Parameterized Queries and CRUD
│   │   ├── 15.2.4 — Transactions and Rollback
│   │   ├── 15.2.5 — Connection Lifecycle and Pooling Concepts
│   │   └── 15.2.6 — Mapping Database Rows into Ruby Objects
│   │
│   ├── Lesson 15.3 — Web Application Foundations
│   │   ├── 15.3.1 — HTTP Request and Response Lifecycle
│   │   ├── 15.3.2 — Rack Application Interface
│   │   ├── 15.3.3 — Routing and Middleware Concepts
│   │   ├── 15.3.4 — Building a Minimal Sinatra Application
│   │   ├── 15.3.5 — Request Validation and Response Serialization
│   │   └── 15.3.6 — Understanding the Relationship to Ruby on Rails
│   │
│   ├── Lesson 15.4 — Secure Ruby Applications
│   │   ├── 15.4.1 — Trust Boundaries and Untrusted Input
│   │   ├── 15.4.2 — Safe Deserialization and Template Usage
│   │   ├── 15.4.3 — Preventing SQL and Command Injection
│   │   ├── 15.4.4 — Password Hashing and Secure Token Concepts
│   │   ├── 15.4.5 — HTTPS, Configuration and Secret Management
│   │   └── 15.4.6 — Dependency and Security Review in Authorized Projects
│   │
│   └── Lesson 15.5 — Reliable Integration and Application Operations
│       ├── 15.5.1 — Service Interfaces and External Dependencies
│       ├── 15.5.2 — Idempotency and Bounded Retries
│       ├── 15.5.3 — Configuration across Environments
│       ├── 15.5.4 — Structured Logging and Health Checks
│       ├── 15.5.5 — Background Job and Queue Concepts
│       └── 15.5.6 — Packaging and Running a Ruby Service
│
└── 16. Practical Ruby Projects and Capstone
    │
    ├── Lesson 16.1 — Project 1 — Command-Line Task Manager
    │   ├── 16.1.1 — Designing Task Objects and Commands
    │   ├── 16.1.2 — Implementing Add, Edit and Remove Operations
    │   ├── 16.1.3 — Building Search and Filter Functions
    │   ├── 16.1.4 — Persisting Tasks in JSON Files
    │   ├── 16.1.5 — Handling Invalid Inputs and File Errors
    │   └── 16.1.6 — Writing Unit Tests and CLI Documentation
    │
    ├── Lesson 16.2 — Project 2 — CSV Data Processing and Reporting Tool
    │   ├── 16.2.1 — Defining Input and Output Data Formats
    │   ├── 16.2.2 — Parsing and Validating CSV Records
    │   ├── 16.2.3 — Cleaning, Grouping and Aggregating Data
    │   ├── 16.2.4 — Generating Text and HTML Reports
    │   ├── 16.2.5 — Processing Large Files Incrementally
    │   └── 16.2.6 — Testing Calculations and Malformed Data
    │
    ├── Lesson 16.3 — Project 3 — Reusable Ruby Gem
    │   ├── 16.3.1 — Defining a Library Problem and Public Interface
    │   ├── 16.3.2 — Implementing Classes, Modules and Methods
    │   ├── 16.3.3 — Adding Configuration and Error Handling
    │   ├── 16.3.4 — Writing Tests and Usage Documentation
    │   ├── 16.3.5 — Creating a Gemspec and Local Package
    │   └── 16.3.6 — Testing Installation and Compatibility
    │
    ├── Lesson 16.4 — Project 4 — Database-Backed API Application
    │   ├── 16.4.1 — Designing Resource Models and Database Tables
    │   ├── 16.4.2 — Building Routes and Request Handlers
    │   ├── 16.4.3 — Implementing Parameterized CRUD Operations
    │   ├── 16.4.4 — Validating Inputs and Returning JSON Responses
    │   ├── 16.4.5 — Testing Errors, Transactions and API Contracts
    │   └── 16.4.6 — Preparing Configuration and Runtime Logging
    │
    └── Lesson 16.5 — Project 5 — Production-Oriented Ruby Capstone
        ├── 16.5.1 — Defining Requirements and Acceptance Criteria
        ├── 16.5.2 — Designing Modular and Testable Architecture
        ├── 16.5.3 — Implementing Core Logic and Integrations
        ├── 16.5.4 — Applying Security and Reliability Practices
        ├── 16.5.5 — Profiling Performance and Running Automated Tests
        └── 16.5.6 — Delivering a Packaged Application and Documentation
```

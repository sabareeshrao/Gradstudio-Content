# Bash — Syllabus

**AST-style hierarchical knowledge tree | Beginner → Advanced**

- **Category:** DevOps, Reliability & Testing
- **Sections:** 15
- **Lessons:** 75
- **Sublessons:** 468
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.
- Treat Bash as an independent curriculum covering shell foundations, command execution, shell scripting, data processing, concurrent execution, testing, secure scripting and production automation.

## Complete syllabus tree

```text
Bash
│
├── 01. Bash and Shell Foundations
│
│   ├── Lesson 1.1 — Introduction to Shells and Bash
│   │   ├── 1.1.1 — What Is a Shell?
│   │   ├── 1.1.2 — Operating Systems, Terminals and Shells
│   │   ├── 1.1.3 — Shell as a Command Interpreter
│   │   ├── 1.1.4 — Bash and the Bourne Shell Family
│   │   ├── 1.1.5 — Interactive Shells and Shell Scripts
│   │   └── 1.1.6 — Common Bash Applications
│   │
│   ├── Lesson 1.2 — Setting Up a Bash Environment
│   │   ├── 1.2.1 — Bash on Linux
│   │   ├── 1.2.2 — Bash on Windows with WSL and Git Bash
│   │   ├── 1.2.3 — Bash on macOS
│   │   ├── 1.2.4 — Checking the Bash Version
│   │   ├── 1.2.5 — Starting and Exiting Bash
│   │   └── 1.2.6 — Creating a Safe Scripting Workspace
│   │
│   ├── Lesson 1.3 — Bash Command Structure
│   │   ├── 1.3.1 — Command Names
│   │   ├── 1.3.2 — Arguments and Operands
│   │   ├── 1.3.3 — Short and Long Options
│   │   ├── 1.3.4 — Command Separators
│   │   ├── 1.3.5 — Command Execution Lifecycle
│   │   └── 1.3.6 — Exit Status and Error Messages
│   │
│   ├── Lesson 1.4 — Command Discovery and Documentation
│   │   ├── 1.4.1 — Built-In and External Commands
│   │   ├── 1.4.2 — Command Resolution with type
│   │   ├── 1.4.3 — Executable Discovery with command -v
│   │   ├── 1.4.4 — Bash Built-In Documentation with help
│   │   ├── 1.4.5 — Manual Pages and --help
│   │   └── 1.4.6 — Command Search Paths and Hashing
│   │
│   └── Lesson 1.5 — Command-Line Productivity
│       ├── 1.5.1 — Command History
│       ├── 1.5.2 — History Expansion
│       ├── 1.5.3 — Tab Completion
│       ├── 1.5.4 — Readline and Keyboard Shortcuts
│       ├── 1.5.5 — Command Aliases
│       └── 1.5.6 — Interactive Shell Customization
│
├── 02. Filesystem Operations and Essential Commands
│
│   ├── Lesson 2.1 — Filesystem Navigation
│   │   ├── 2.1.1 — Files and Directory Hierarchies
│   │   ├── 2.1.2 — Absolute and Relative Paths
│   │   ├── 2.1.3 — Current Working Directory with pwd
│   │   ├── 2.1.4 — Directory Navigation with cd
│   │   ├── 2.1.5 — Listing Files with ls
│   │   └── 2.1.6 — Directory Stacks with pushd and popd
│   │
│   ├── Lesson 2.2 — File and Directory Management
│   │   ├── 2.2.1 — Creating Files with touch
│   │   ├── 2.2.2 — Creating Directories with mkdir
│   │   ├── 2.2.3 — Copying Files with cp
│   │   ├── 2.2.4 — Moving and Renaming with mv
│   │   ├── 2.2.5 — Removing Files with rm and rmdir
│   │   └── 2.2.6 — Safe Recursive File Operations
│   │
│   ├── Lesson 2.3 — File Inspection and Reading
│   │   ├── 2.3.1 — Displaying File Contents with cat
│   │   ├── 2.3.2 — Reading Large Files with less
│   │   ├── 2.3.3 — Extracting Lines with head and tail
│   │   ├── 2.3.4 — Monitoring File Changes with tail
│   │   ├── 2.3.5 — File Types with file
│   │   └── 2.3.6 — File Metadata with stat
│   │
│   ├── Lesson 2.4 — File Searching and Batch Operations
│   │   ├── 2.4.1 — Finding Files with find
│   │   ├── 2.4.2 — Searching by Name and Type
│   │   ├── 2.4.3 — Searching by Size and Modification Time
│   │   ├── 2.4.4 — Combining Search Conditions
│   │   ├── 2.4.5 — Executing Commands with find -exec
│   │   └── 2.4.6 — Null-Delimited File Processing
│   │
│   └── Lesson 2.5 — Permissions and Executable Files
│       ├── 2.5.1 — File Ownership and Groups
│       ├── 2.5.2 — Read, Write and Execute Permissions
│       ├── 2.5.3 — Symbolic and Octal Permission Notation
│       ├── 2.5.4 — Changing Permissions with chmod
│       ├── 2.5.5 — Default Permissions and umask
│       └── 2.5.6 — Executable Scripts and Directory Permissions
│
├── 03. Shell Parsing, Quoting and Expansion
│
│   ├── Lesson 3.1 — Shell Parsing and Tokenization
│   │   ├── 3.1.1 — Shell Input and Lexical Analysis
│   │   ├── 3.1.2 — Tokens, Words and Operators
│   │   ├── 3.1.3 — Reserved Words and Metacharacters
│   │   ├── 3.1.4 — Command Parsing
│   │   ├── 3.1.5 — Comments and Line Continuation
│   │   └── 3.1.6 — Bash Command Evaluation Order
│   │
│   ├── Lesson 3.2 — Quoting and Escaping
│   │   ├── 3.2.1 — Unquoted Shell Arguments
│   │   ├── 3.2.2 — Single-Quoted Strings
│   │   ├── 3.2.3 — Double-Quoted Strings
│   │   ├── 3.2.4 — Escaping with Backslashes
│   │   ├── 3.2.5 — ANSI-C Quoting
│   │   └── 3.2.6 — Preventing Accidental Shell Interpretation
│   │
│   ├── Lesson 3.3 — Filename and Pattern Expansion
│   │   ├── 3.3.1 — Filename Globbing
│   │   ├── 3.3.2 — Asterisk and Question Mark Patterns
│   │   ├── 3.3.3 — Bracket Expressions
│   │   ├── 3.3.4 — Hidden Files and dotglob
│   │   ├── 3.3.5 — nullglob and failglob
│   │   └── 3.3.6 — Extended Globs and Recursive globstar
│   │
│   ├── Lesson 3.4 — Brace, Tilde and Command Expansion
│   │   ├── 3.4.1 — Brace Expansion
│   │   ├── 3.4.2 — Numeric and Character Sequences
│   │   ├── 3.4.3 — Tilde Expansion
│   │   ├── 3.4.4 — Command Substitution with $(...)
│   │   ├── 3.4.5 — Legacy Backtick Substitution
│   │   └── 3.4.6 — Nested Command Substitution
│   │
│   └── Lesson 3.5 — Word Splitting and Expansion Order
│       ├── 3.5.1 — Bash Expansion Stages
│       ├── 3.5.2 — Internal Field Separator (IFS)
│       ├── 3.5.3 — Unquoted Expansion and Word Splitting
│       ├── 3.5.4 — Filename Expansion After Word Splitting
│       ├── 3.5.5 — Quote Removal
│       └── 3.5.6 — Diagnosing Expansion and Quoting Errors
│
├── 04. Standard Streams, Redirection and Pipelines
│
│   ├── Lesson 4.1 — Standard Streams and File Descriptors
│   │   ├── 4.1.1 — Standard Input
│   │   ├── 4.1.2 — Standard Output
│   │   ├── 4.1.3 — Standard Error
│   │   ├── 4.1.4 — File Descriptors 0, 1 and 2
│   │   ├── 4.1.5 — Terminal and File-Based Streams
│   │   └── 4.1.6 — Stream Inheritance by Child Processes
│   │
│   ├── Lesson 4.2 — Input and Output Redirection
│   │   ├── 4.2.1 — Redirecting Standard Output
│   │   ├── 4.2.2 — Appending Output to Files
│   │   ├── 4.2.3 — Redirecting Standard Input
│   │   ├── 4.2.4 — Redirecting Standard Error
│   │   ├── 4.2.5 — Merging Output and Error Streams
│   │   └── 4.2.6 — Redirection Order and noclobber
│   │
│   ├── Lesson 4.3 — Pipes and Command Pipelines
│   │   ├── 4.3.1 — Pipe Operator and Data Transfer
│   │   ├── 4.3.2 — Producer and Consumer Commands
│   │   ├── 4.3.3 — Multi-Stage Pipelines
│   │   ├── 4.3.4 — Combining Output Streams with |&
│   │   ├── 4.3.5 — Splitting Output with tee
│   │   └── 4.3.6 — Pipeline Exit Status
│   │
│   ├── Lesson 4.4 — Here Documents and Here Strings
│   │   ├── 4.4.1 — Multi-Line Input with Here Documents
│   │   ├── 4.4.2 — Delimiter Selection
│   │   ├── 4.4.3 — Quoted and Unquoted Delimiters
│   │   ├── 4.4.4 — Tab-Stripped Here Documents
│   │   ├── 4.4.5 — Single-String Input with Here Strings
│   │   └── 4.4.6 — Generating Multi-Line Configuration Files
│   │
│   └── Lesson 4.5 — Advanced Stream Manipulation
│       ├── 4.5.1 — Opening Custom File Descriptors
│       ├── 4.5.2 — Duplicating File Descriptors
│       ├── 4.5.3 — Closing File Descriptors
│       ├── 4.5.4 — Persistent Redirection with exec
│       ├── 4.5.5 — Process Substitution
│       └── 4.5.6 — Named Pipes and Stream-Based Workflows
│
├── 05. Bash Scripts, Variables and Environment
│
│   ├── Lesson 5.1 — Creating and Executing Bash Scripts
│   │   ├── 5.1.1 — Script Files and Their Structure
│   │   ├── 5.1.2 — Interpreter Selection with Shebang
│   │   ├── 5.1.3 — Executing Scripts with bash
│   │   ├── 5.1.4 — Running Executable Scripts Directly
│   │   ├── 5.1.5 — Sourcing Scripts with source and Dot
│   │   └── 5.1.6 — Comments and Script Organization
│   │
│   ├── Lesson 5.2 — Bash Variables and Assignment
│   │   ├── 5.2.1 — Variable Names and Assignment Syntax
│   │   ├── 5.2.2 — Referencing Variable Values
│   │   ├── 5.2.3 — Empty and Unset Variables
│   │   ├── 5.2.4 — Variable Assignment with declare
│   │   ├── 5.2.5 — Read-Only Variables
│   │   └── 5.2.6 — Removing Variables with unset
│   │
│   ├── Lesson 5.3 — Environment Variables and Process Scope
│   │   ├── 5.3.1 — Shell Variables and Environment Variables
│   │   ├── 5.3.2 — Exporting Variables
│   │   ├── 5.3.3 — Parent and Child Process Environments
│   │   ├── 5.3.4 — Temporary Command-Level Assignments
│   │   ├── 5.3.5 — Inspecting Environments with env and printenv
│   │   └── 5.3.6 — Running Commands with Controlled Environments
│   │
│   ├── Lesson 5.4 — Special and Predefined Bash Variables
│   │   ├── 5.4.1 — PATH, HOME and USER
│   │   ├── 5.4.2 — PWD, OLDPWD and SHELL
│   │   ├── 5.4.3 — BASH, BASH_VERSION and HOSTNAME
│   │   ├── 5.4.4 — Process Identifiers with $$ and BASHPID
│   │   ├── 5.4.5 — RANDOM, SECONDS and LINENO
│   │   └── 5.4.6 — Exit Status and Special Parameters
│   │
│   └── Lesson 5.5 — Bash Startup and Configuration
│       ├── 5.5.1 — Login and Non-Login Shells
│       ├── 5.5.2 — Interactive and Non-Interactive Shells
│       ├── 5.5.3 — System-Wide Profile Files
│       ├── 5.5.4 — .bash_profile, .profile and .bashrc
│       ├── 5.5.5 — Shell Prompt Configuration with PS1
│       └── 5.5.6 — Managing Persistent Shell Configuration
│
├── 06. Input, Output and Script Arguments
│
│   ├── Lesson 6.1 — Formatted Output
│   │   ├── 6.1.1 — Displaying Messages with echo
│   │   ├── 6.1.2 — Limitations and Portability of echo
│   │   ├── 6.1.3 — Formatted Output with printf
│   │   ├── 6.1.4 — Format Specifiers and Escape Sequences
│   │   ├── 6.1.5 — Field Width, Alignment and Precision
│   │   └── 6.1.6 — Creating Structured Terminal Output
│   │
│   ├── Lesson 6.2 — Reading User Input
│   │   ├── 6.2.1 — Reading Input with read
│   │   ├── 6.2.2 — Interactive Prompts
│   │   ├── 6.2.3 — Reading Multiple Values
│   │   ├── 6.2.4 — Preserving Raw Input with read -r
│   │   ├── 6.2.5 — Silent Input and Input Timeouts
│   │   └── 6.2.6 — Input Validation and Default Values
│   │
│   ├── Lesson 6.3 — Positional Parameters and Arguments
│   │   ├── 6.3.1 — Passing Arguments to Scripts
│   │   ├── 6.3.2 — Script Name and Positional Parameters
│   │   ├── 6.3.3 — Counting Arguments with $#
│   │   ├── 6.3.4 — Differences Between "$@" and "$*"
│   │   ├── 6.3.5 — Shifting Arguments with shift
│   │   └── 6.3.6 — Forwarding Arguments Without Data Loss
│   │
│   ├── Lesson 6.4 — Command-Line Option Parsing
│   │   ├── 6.4.1 — Positional Arguments and Named Options
│   │   ├── 6.4.2 — Manual Argument Parsing
│   │   ├── 6.4.3 — Parsing Short Options with getopts
│   │   ├── 6.4.4 — Options Requiring Values
│   │   ├── 6.4.5 — Long Options and Argument Delimiters
│   │   └── 6.4.6 — Help Messages and Invalid Option Handling
│   │
│   └── Lesson 6.5 — Parameter Expansion
│       ├── 6.5.1 — Basic Parameter Expansion
│       ├── 6.5.2 — Default Values with ${variable:-value}
│       ├── 6.5.3 — Conditional Assignment
│       ├── 6.5.4 — Required Variable Checks
│       ├── 6.5.5 — Alternative Value Expansion
│       └── 6.5.6 — Distinguishing Empty and Unset Parameters
│
├── 07. Expressions, Arithmetic and Conditional Logic
│
│   ├── Lesson 7.1 — Bash Arithmetic
│   │   ├── 7.1.1 — Integer Arithmetic Expressions
│   │   ├── 7.1.2 — Arithmetic Expansion with $((...))
│   │   ├── 7.1.3 — Arithmetic Commands with ((...))
│   │   ├── 7.1.4 — Arithmetic Operators and Precedence
│   │   ├── 7.1.5 — Increment, Decrement and Assignment Operators
│   │   ├── 7.1.6 — Numeric Bases and Integer Limitations
│   │   └── 7.1.7 — Decimal Calculations with External Utilities
│   │
│   ├── Lesson 7.2 — Test Commands and Comparisons
│   │   ├── 7.2.1 — Boolean Results and Command Exit Status
│   │   ├── 7.2.2 — The test Command
│   │   ├── 7.2.3 — Single-Bracket Conditions
│   │   ├── 7.2.4 — Double-Bracket Conditional Expressions
│   │   ├── 7.2.5 — String Equality and Ordering
│   │   ├── 7.2.6 — Numeric Comparison Operators
│   │   └── 7.2.7 — Empty and Non-Empty String Tests
│   │
│   ├── Lesson 7.3 — File and Logical Conditions
│   │   ├── 7.3.1 — File Existence Tests
│   │   ├── 7.3.2 — File and Directory Type Tests
│   │   ├── 7.3.3 — File Permission Tests
│   │   ├── 7.3.4 — File Size and Modification Time Tests
│   │   ├── 7.3.5 — Logical AND, OR and NOT
│   │   └── 7.3.6 — Short-Circuit Evaluation
│   │
│   ├── Lesson 7.4 — Conditional Branching with if
│   │   ├── 7.4.1 — Basic if Statements
│   │   ├── 7.4.2 — if-else Branching
│   │   ├── 7.4.3 — Multiple Conditions with elif
│   │   ├── 7.4.4 — Nested Conditional Statements
│   │   ├── 7.4.5 — Using Commands as Conditions
│   │   └── 7.4.6 — Guard Conditions and Validation Workflows
│   │
│   └── Lesson 7.5 — Pattern-Based Branching with case
│       ├── 7.5.1 — case Statement Structure
│       ├── 7.5.2 — Matching Literal Values
│       ├── 7.5.3 — Matching Shell Patterns
│       ├── 7.5.4 — Combining Multiple Patterns
│       ├── 7.5.5 — Default Cases and Fall-Through Behavior
│       └── 7.5.6 — Command Dispatch and Decision Workflows
│
├── 08. Loops, Iteration and Functions
│
│   ├── Lesson 8.1 — Iteration with for Loops
│   │   ├── 8.1.1 — Repetition and Loop Variables
│   │   ├── 8.1.2 — Iterating Over Explicit Values
│   │   ├── 8.1.3 — Iterating Over Filename Patterns
│   │   ├── 8.1.4 — C-Style Arithmetic for Loops
│   │   ├── 8.1.5 — Iterating Over Script Arguments
│   │   └── 8.1.6 — Nested for Loops
│   │
│   ├── Lesson 8.2 — while and until Loops
│   │   ├── 8.2.1 — Condition-Controlled Repetition
│   │   ├── 8.2.2 — while Loop Structure
│   │   ├── 8.2.3 — until Loop Structure
│   │   ├── 8.2.4 — Counters and Termination Conditions
│   │   ├── 8.2.5 — Controlled Infinite Loops
│   │   └── 8.2.6 — Polling and Condition-Based Waiting
│   │
│   ├── Lesson 8.3 — Loop Control and Data Iteration
│   │   ├── 8.3.1 — Exiting Loops with break
│   │   ├── 8.3.2 — Skipping Iterations with continue
│   │   ├── 8.3.3 — Controlling Nested Loops
│   │   ├── 8.3.4 — Reading Files Line by Line
│   │   ├── 8.3.5 — Iterating Over Null-Delimited Records
│   │   ├── 8.3.6 — Creating Menus with select
│   │   └── 8.3.7 — Preventing Infinite Loops and Data Loss
│   │
│   ├── Lesson 8.4 — Bash Functions
│   │   ├── 8.4.1 — Function Declaration Syntax
│   │   ├── 8.4.2 — Calling Functions
│   │   ├── 8.4.3 — Function Arguments
│   │   ├── 8.4.4 — Global Variables and local Variables
│   │   ├── 8.4.5 — Dynamic Variable Scope
│   │   └── 8.4.6 — Function Return Status
│   │
│   └── Lesson 8.5 — Reusable Function Design
│       ├── 8.5.1 — Returning Data Through Standard Output
│       ├── 8.5.2 — Passing Results Through Variables
│       ├── 8.5.3 — Function-Level Input Validation
│       ├── 8.5.4 — Recursive Functions and Base Cases
│       ├── 8.5.5 — Sourcing Reusable Function Libraries
│       └── 8.5.6 — Separating Script Logic into Functions
│
├── 09. Strings, Arrays and Shell Data Structures
│
│   ├── Lesson 9.1 — String Manipulation
│   │   ├── 9.1.1 — String Assignment and Concatenation
│   │   ├── 9.1.2 — Measuring String Length
│   │   ├── 9.1.3 — Substring Extraction
│   │   ├── 9.1.4 — Removing Prefixes and Suffixes
│   │   ├── 9.1.5 — Pattern Replacement
│   │   └── 9.1.6 — Uppercase and Lowercase Conversion
│   │
│   ├── Lesson 9.2 — Indexed Arrays
│   │   ├── 9.2.1 — Creating Indexed Arrays
│   │   ├── 9.2.2 — Accessing Elements by Index
│   │   ├── 9.2.3 — Updating and Appending Elements
│   │   ├── 9.2.4 — Sparse Arrays and Array Length
│   │   ├── 9.2.5 — Removing Array Elements
│   │   └── 9.2.6 — Expanding Values and Indices
│   │
│   ├── Lesson 9.3 — Array Operations and Data Collection
│   │   ├── 9.3.1 — Iterating Over Array Elements
│   │   ├── 9.3.2 — Array Slicing and Copying
│   │   ├── 9.3.3 — Combining and Filtering Arrays
│   │   ├── 9.3.4 — Reading Lines with mapfile and readarray
│   │   ├── 9.3.5 — Splitting Delimited Input into Arrays
│   │   └── 9.3.6 — Preserving Spaces and Special Characters
│   │
│   ├── Lesson 9.4 — Associative Arrays
│   │   ├── 9.4.1 — Key-Value Data Structures
│   │   ├── 9.4.2 — Declaring Associative Arrays
│   │   ├── 9.4.3 — Adding and Accessing Key-Value Pairs
│   │   ├── 9.4.4 — Checking Key Existence
│   │   ├── 9.4.5 — Iterating Over Keys and Values
│   │   └── 9.4.6 — Frequency Counting and Lookup Tables
│   │
│   └── Lesson 9.5 — Advanced Variable and Data Handling
│       ├── 9.5.1 — Variable Attributes with declare
│       ├── 9.5.2 — Indirect Parameter Expansion
│       ├── 9.5.3 — Name References with declare -n
│       ├── 9.5.4 — Passing Arrays to Functions
│       ├── 9.5.5 — Bash Data Structure Limitations
│       └── 9.5.6 — Selecting Appropriate Data Representations
│
├── 10. Text Processing and Structured Data
│
│   ├── Lesson 10.1 — Pattern Matching and Regular Expressions
│   │   ├── 10.1.1 — Literal Text and Pattern Matching
│   │   ├── 10.1.2 — Searching Text with grep
│   │   ├── 10.1.3 — Character Classes and Quantifiers
│   │   ├── 10.1.4 — Anchors, Alternation and Groups
│   │   ├── 10.1.5 — Basic and Extended Regular Expressions
│   │   ├── 10.1.6 — Bash Regex Matching with =~
│   │   └── 10.1.7 — Captured Matches with BASH_REMATCH
│   │
│   ├── Lesson 10.2 — Fundamental Text Processing Utilities
│   │   ├── 10.2.1 — Counting Lines, Words and Bytes with wc
│   │   ├── 10.2.2 — Lexical and Numeric Sorting with sort
│   │   ├── 10.2.3 — Removing Adjacent Duplicates with uniq
│   │   ├── 10.2.4 — Extracting Fields with cut
│   │   ├── 10.2.5 — Translating Characters with tr
│   │   ├── 10.2.6 — Combining Records with paste and join
│   │   └── 10.2.7 — Constructing Arguments with xargs
│   │
│   ├── Lesson 10.3 — Stream Editing with sed
│   │   ├── 10.3.1 — sed Execution and Pattern Space
│   │   ├── 10.3.2 — Selecting Lines with Addresses
│   │   ├── 10.3.3 — Search and Replacement Commands
│   │   ├── 10.3.4 — Deleting, Inserting and Appending Lines
│   │   ├── 10.3.5 — Capture Groups and Backreferences
│   │   └── 10.3.6 — Safe In-Place File Editing
│   │
│   ├── Lesson 10.4 — Record Processing with awk
│   │   ├── 10.4.1 — Records, Fields and Field Separators
│   │   ├── 10.4.2 — Patterns and Actions
│   │   ├── 10.4.3 — Built-In Variables and Expressions
│   │   ├── 10.4.4 — Filtering and Transforming Records
│   │   ├── 10.4.5 — Aggregation and Associative Arrays
│   │   ├── 10.4.6 — BEGIN and END Blocks
│   │   └── 10.4.7 — Generating Formatted Reports
│   │
│   └── Lesson 10.5 — Processing CSV, JSON and Structured Data
│       ├── 10.5.1 — Delimited Data and TSV Records
│       ├── 10.5.2 — CSV Quoting and Parsing Limitations
│       ├── 10.5.3 — JSON Objects and Arrays
│       ├── 10.5.4 — Extracting JSON Fields with jq
│       ├── 10.5.5 — Filtering and Transforming JSON
│       ├── 10.5.6 — Processing JSON Lines
│       └── 10.5.7 — Combining Structured Data Processing Pipelines
│
├── 11. Processes, Subshells and Concurrent Execution
│
│   ├── Lesson 11.1 — Bash Process Management
│   │   ├── 11.1.1 — Programs and Running Processes
│   │   ├── 11.1.2 — Process IDs and Parent Process IDs
│   │   ├── 11.1.3 — Parent and Child Process Relationships
│   │   ├── 11.1.4 — Process Inspection with ps
│   │   ├── 11.1.5 — Process Replacement with exec
│   │   └── 11.1.6 — Process Exit Status and Termination
│   │
│   ├── Lesson 11.2 — Command Grouping and Subshells
│   │   ├── 11.2.1 — Command Groups with Braces
│   │   ├── 11.2.2 — Subshells with Parentheses
│   │   ├── 11.2.3 — Subshell Variable Isolation
│   │   ├── 11.2.4 — Working Directory Isolation
│   │   ├── 11.2.5 — Pipeline Subshell Behavior
│   │   └── 11.2.6 — Diagnosing Subshell Scope Problems
│   │
│   ├── Lesson 11.3 — Background Jobs and Job Control
│   │   ├── 11.3.1 — Foreground and Background Execution
│   │   ├── 11.3.2 — Starting Background Jobs with &
│   │   ├── 11.3.3 — Background Process ID with $!
│   │   ├── 11.3.4 — Inspecting Jobs with jobs
│   │   ├── 11.3.5 — Controlling Jobs with fg and bg
│   │   └── 11.3.6 — Detached Execution with nohup and disown
│   │
│   ├── Lesson 11.4 — Process Synchronization and Parallelism
│   │   ├── 11.4.1 — Sequential and Concurrent Execution
│   │   ├── 11.4.2 — Waiting for Background Processes
│   │   ├── 11.4.3 — Waiting for Individual Process IDs
│   │   ├── 11.4.4 — Collecting Parallel Exit Statuses
│   │   ├── 11.4.5 — Parallel Execution with xargs -P
│   │   └── 11.4.6 — Bounded Concurrency and Worker Limits
│   │
│   └── Lesson 11.5 — Signals and Process Cleanup
│       ├── 11.5.1 — Unix Signals and Signal Delivery
│       ├── 11.5.2 — SIGINT, SIGTERM and SIGHUP
│       ├── 11.5.3 — Sending Signals with kill
│       ├── 11.5.4 — Signal Handling with trap
│       ├── 11.5.5 — Exit Traps and Resource Cleanup
│       └── 11.5.6 — Graceful Shutdown of Background Processes
│
├── 12. Error Handling and Reliable Script Execution
│
│   ├── Lesson 12.1 — Exit Codes and Failure Propagation
│   │   ├── 12.1.1 — Successful and Failed Command Execution
│   │   ├── 12.1.2 — Reading Exit Status with $?
│   │   ├── 12.1.3 — Explicit Script Exit Codes
│   │   ├── 12.1.4 — Function and Script Failure Propagation
│   │   ├── 12.1.5 — Conditional Command Chaining with && and ||
│   │   └── 12.1.6 — Designing Consistent Error Handling
│   │
│   ├── Lesson 12.2 — Shell Execution Options
│   │   ├── 12.2.1 — Inspecting Shell Options with set
│   │   ├── 12.2.2 — Automatic Error Exit with set -e
│   │   ├── 12.2.3 — Exceptions and Limitations of errexit
│   │   ├── 12.2.4 — Unset Variable Detection with set -u
│   │   ├── 12.2.5 — Pipeline Failure Detection with pipefail
│   │   └── 12.2.6 — Configuring Bash-Specific Options with shopt
│   │
│   ├── Lesson 12.3 — Failure Diagnosis and Recovery
│   │   ├── 12.3.1 — Capturing Error Messages
│   │   ├── 12.3.2 — Individual Pipeline Statuses with PIPESTATUS
│   │   ├── 12.3.3 — Handling Errors with ERR Traps
│   │   ├── 12.3.4 — Error Context and Function Call Information
│   │   ├── 12.3.5 — Recoverable and Non-Recoverable Failures
│   │   └── 12.3.6 — Fallback Execution and Recovery Paths
│   │
│   ├── Lesson 12.4 — Logging and Execution Diagnostics
│   │   ├── 12.4.1 — Standard Output Versus Diagnostic Output
│   │   ├── 12.4.2 — Structured Logging Functions
│   │   ├── 12.4.3 — Timestamps and Log Severity Levels
│   │   ├── 12.4.4 — Writing and Appending Log Files
│   │   ├── 12.4.5 — Verbose and Quiet Execution Modes
│   │   └── 12.4.6 — Protecting Sensitive Data in Logs
│   │
│   └── Lesson 12.5 — Resilient Script Design
│       ├── 12.5.1 — Idempotent Script Operations
│       ├── 12.5.2 — Retry Logic and Exponential Backoff
│       ├── 12.5.3 — Execution Timeouts
│       ├── 12.5.4 — Temporary Files and Directories with mktemp
│       ├── 12.5.5 — File Locking with flock
│       ├── 12.5.6 — Atomic File Replacement
│       └── 12.5.7 — Dry Runs, Rollbacks and Cleanup
│
├── 13. Script Security, Debugging and Testing
│
│   ├── Lesson 13.1 — Secure Bash Scripting
│   │   ├── 13.1.1 — Trusted and Untrusted Script Input
│   │   ├── 13.1.2 — Preventing Command Injection
│   │   ├── 13.1.3 — Safe Argument Construction with Arrays
│   │   ├── 13.1.4 — Risks of eval and Dynamic Command Execution
│   │   ├── 13.1.5 — Option Injection and Argument Delimiters
│   │   └── 13.1.6 — Safe Filename and Path Handling
│   │
│   ├── Lesson 13.2 — Privileges, Secrets and File Safety
│   │   ├── 13.2.1 — Least-Privilege Script Execution
│   │   ├── 13.2.2 — Secure PATH and Executable Resolution
│   │   ├── 13.2.3 — Secure Configuration File Permissions
│   │   ├── 13.2.4 — Secret and Credential Management
│   │   ├── 13.2.5 — Symbolic Link and Race Condition Risks
│   │   └── 13.2.6 — Validating Destructive File Operations
│   │
│   ├── Lesson 13.3 — Bash Debugging Techniques
│   │   ├── 13.3.1 — Syntax Checking with bash -n
│   │   ├── 13.3.2 — Execution Tracing with bash -x
│   │   ├── 13.3.3 — Verbose Input Inspection with bash -v
│   │   ├── 13.3.4 — Custom Trace Output with PS4
│   │   ├── 13.3.5 — Debug Traps and Selective Tracing
│   │   └── 13.3.6 — Diagnosing Quoting, Scope and Control Flow
│   │
│   ├── Lesson 13.4 — Bash Script Testing
│   │   ├── 13.4.1 — Unit and Integration Testing Fundamentals
│   │   ├── 13.4.2 — Testing Function Results and Exit Codes
│   │   ├── 13.4.3 — Creating Test Fixtures
│   │   ├── 13.4.4 — Testing Standard Output and Standard Error
│   │   ├── 13.4.5 — Automated Testing with Bats
│   │   ├── 13.4.6 — Mocking Commands and External Dependencies
│   │   └── 13.4.7 — Edge Cases and Regression Testing
│   │
│   └── Lesson 13.5 — Portability and Code Quality
│       ├── 13.5.1 — POSIX Shell Versus Bash-Specific Features
│       ├── 13.5.2 — Bash Version Compatibility
│       ├── 13.5.3 — GNU and BSD Command Differences
│       ├── 13.5.4 — Static Analysis with ShellCheck
│       ├── 13.5.5 — Consistent Formatting with shfmt
│       ├── 13.5.6 — Dependency Detection and Compatibility Checks
│       └── 13.5.7 — Documentation and Maintainable Coding Standards
│
├── 14. System Automation and External Integrations
│
│   ├── Lesson 14.1 — Filesystem and Backup Automation
│   │   ├── 14.1.1 — Automated File Organization
│   │   ├── 14.1.2 — Batch File Renaming
│   │   ├── 14.1.3 — Archive Creation with tar
│   │   ├── 14.1.4 — File Compression and Extraction
│   │   ├── 14.1.5 — Directory Synchronization with rsync
│   │   └── 14.1.6 — Backup Verification and Retention Policies
│   │
│   ├── Lesson 14.2 — Scheduled and Event-Driven Scripts
│   │   ├── 14.2.1 — Recurring Scheduling with cron
│   │   ├── 14.2.2 — Crontab Syntax and Scheduling Expressions
│   │   ├── 14.2.3 — Cron Environment and Working Directory
│   │   ├── 14.2.4 — One-Time Scheduling with at
│   │   ├── 14.2.5 — Script Execution with systemd Timers
│   │   └── 14.2.6 — File Event Monitoring and Scheduled Job Logging
│   │
│   ├── Lesson 14.3 — HTTP and API Integration
│   │   ├── 14.3.1 — HTTP Requests and Responses
│   │   ├── 14.3.2 — Sending Requests with curl
│   │   ├── 14.3.3 — HTTP Methods, Headers and Request Bodies
│   │   ├── 14.3.4 — API Authentication and Secure Credentials
│   │   ├── 14.3.5 — Reading HTTP Status Codes
│   │   ├── 14.3.6 — JSON Response Processing with jq
│   │   └── 14.3.7 — API Pagination, Rate Limits and Retry Handling
│   │
│   ├── Lesson 14.4 — Remote System Automation
│   │   ├── 14.4.1 — Remote Command Execution with SSH
│   │   ├── 14.4.2 — SSH Authentication and Host Verification
│   │   ├── 14.4.3 — Transferring Files with scp and rsync
│   │   ├── 14.4.4 — Local Versus Remote Shell Expansion
│   │   ├── 14.4.5 — Executing Scripts on Remote Hosts
│   │   └── 14.4.6 — Multi-Host Automation and Failure Reporting
│   │
│   └── Lesson 14.5 — DevOps and CI/CD Automation
│       ├── 14.5.1 — Shell Scripts in Development Workflows
│       ├── 14.5.2 — Automated Build and Test Commands
│       ├── 14.5.3 — Environment-Based Configuration
│       ├── 14.5.4 — Build Artifact Packaging and Verification
│       ├── 14.5.5 — CI/CD Environment Variables and Exit Status
│       ├── 14.5.6 — Deployment Validation and Rollback Scripts
│       └── 14.5.7 — Reusable Automation Across Pipeline Stages
│
└── 15. Production Bash Engineering and Practical Projects

    ├── Lesson 15.1 — Building Production Command-Line Tools
    │   ├── 15.1.1 — Defining a CLI Interface
    │   ├── 15.1.2 — Designing Subcommands
    │   ├── 15.1.3 — Configuration File Integration
    │   ├── 15.1.4 — Argument Validation and Command Dispatch
    │   ├── 15.1.5 — Consistent Output and Exit Code Contracts
    │   ├── 15.1.6 — CLI Distribution and Installation
    │   └── 15.1.7 — Project: Build a Reusable File Management CLI
    │
    ├── Lesson 15.2 — System Monitoring and Health Checks
    │   ├── 15.2.1 — Collecting CPU and Memory Metrics
    │   ├── 15.2.2 — Monitoring Disk Usage and Available Space
    │   ├── 15.2.3 — Checking Process and Service Availability
    │   ├── 15.2.4 — Network Connectivity and Endpoint Checks
    │   ├── 15.2.5 — Threshold-Based Alerts
    │   ├── 15.2.6 — Generating Machine-Readable Health Reports
    │   └── 15.2.7 — Project: Build a System Health Monitor
    │
    ├── Lesson 15.3 — Log Analysis and Report Automation
    │   ├── 15.3.1 — Reading Application and System Logs
    │   ├── 15.3.2 — Extracting Timestamps and Event Fields
    │   ├── 15.3.3 — Filtering Errors and Warning Events
    │   ├── 15.3.4 — Aggregating Event Frequencies
    │   ├── 15.3.5 — Producing Periodic Summary Reports
    │   ├── 15.3.6 — Processing Large Logs Efficiently
    │   └── 15.3.7 — Project: Build an Automated Log Analyzer
    │
    ├── Lesson 15.4 — Backup and Disaster Recovery Automation
    │   ├── 15.4.1 — Designing a Backup Workflow
    │   ├── 15.4.2 — Full and Incremental Backup Strategies
    │   ├── 15.4.3 — Timestamped and Versioned Backups
    │   ├── 15.4.4 — Checksum-Based Integrity Verification
    │   ├── 15.4.5 — Retention and Safe Backup Cleanup
    │   ├── 15.4.6 — Restoration Testing and Failure Recovery
    │   └── 15.4.7 — Project: Build an Automated Backup System
    │
    └── Lesson 15.5 — End-to-End Automation Engineering
        ├── 15.5.1 — Translating Requirements into Script Workflows
        ├── 15.5.2 — Organizing Modular Script Projects
        ├── 15.5.3 — Measuring Script Performance and Bottlenecks
        ├── 15.5.4 — Optimizing External Command Invocation
        ├── 15.5.5 — Integrating Logging, Tests and Security Checks
        ├── 15.5.6 — Designing Recovery and Operational Runbooks
        ├── 15.5.7 — Recognizing When to Use Another Language
        └── 15.5.8 — Capstone: Build a Production Automation Toolkit
```

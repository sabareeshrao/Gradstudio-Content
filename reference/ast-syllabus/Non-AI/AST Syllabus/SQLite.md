# SQLite — Syllabus

**AST-style hierarchical knowledge tree | Beginner → Advanced**

- **Category:** Databases & Storage Systems
- **Sections:** 13
- **Lessons:** 65
- **Sublessons:** 325
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.
- Treat SQLite as an independent curriculum.

## Complete syllabus tree

```text
SQLite
│
├── 01. SQLite Foundations and Working Environment
│   │
│   ├── Lesson 1.1 — Introduction to SQLite
│   │   ├── 1.1.1 — Databases and Persistent Storage
│   │   ├── 1.1.2 — Relational Database Fundamentals
│   │   ├── 1.1.3 — What Is SQLite?
│   │   ├── 1.1.4 — Embedded and Serverless Database Architecture
│   │   └── 1.1.5 — SQLite Use Cases and Limitations
│   │
│   ├── Lesson 1.2 — SQLite Architecture
│   │   ├── 1.2.1 — SQLite as an Embedded Software Library
│   │   ├── 1.2.2 — Application and Database File Interaction
│   │   ├── 1.2.3 — SQL Compiler and Virtual Machine
│   │   ├── 1.2.4 — B-Tree and Pager Layers
│   │   └── 1.2.5 — Virtual File System and Operating System Interaction
│   │
│   ├── Lesson 1.3 — Installing SQLite
│   │   ├── 1.3.1 — SQLite Library and Command-Line Executable
│   │   ├── 1.3.2 — Installing SQLite on Windows
│   │   ├── 1.3.3 — Installing SQLite on Linux and macOS
│   │   ├── 1.3.4 — Version and Compile-Time Feature Inspection
│   │   └── 1.3.5 — Creating a Practice Database
│   │
│   ├── Lesson 1.4 — SQLite Command-Line Interface
│   │   ├── 1.4.1 — Opening and Creating Database Files
│   │   ├── 1.4.2 — Executing SQL Statements
│   │   ├── 1.4.3 — Dot Commands and Schema Inspection
│   │   ├── 1.4.4 — Output Modes and Result Formatting
│   │   └── 1.4.5 — Executing SQL Scripts
│   │
│   └── Lesson 1.5 — SQLite Database Organization
│       ├── 1.5.1 — Database Files and File Naming
│       ├── 1.5.2 — Tables, Views, Indexes and Triggers
│       ├── 1.5.3 — Main and Temporary Databases
│       ├── 1.5.4 — In-Memory Databases
│       └── 1.5.5 — Attaching and Detaching Database Files
│
├── 02. SQLite Tables, Data Types and Constraints
│   │
│   ├── Lesson 2.1 — Creating and Managing Tables
│   │   ├── 2.1.1 — CREATE TABLE Syntax
│   │   ├── 2.1.2 — Column Definitions
│   │   ├── 2.1.3 — DEFAULT Values and Expressions
│   │   ├── 2.1.4 — ALTER TABLE Operations and Limitations
│   │   └── 2.1.5 — DROP TABLE and Schema Dependencies
│   │
│   ├── Lesson 2.2 — SQLite Storage Classes and Type Affinity
│   │   ├── 2.2.1 — Dynamic Typing in SQLite
│   │   ├── 2.2.2 — NULL, INTEGER, REAL, TEXT and BLOB
│   │   ├── 2.2.3 — Declared Types and Column Type Affinity
│   │   ├── 2.2.4 — Type Conversion and Comparison Rules
│   │   └── 2.2.5 — STRICT Tables and Type Enforcement
│   │
│   ├── Lesson 2.3 — Primary Keys, ROWID and Identifiers
│   │   ├── 2.3.1 — Primary Key and Unique Constraints
│   │   ├── 2.3.2 — ROWID and Internal Row Identification
│   │   ├── 2.3.3 — INTEGER PRIMARY KEY and ROWID Aliasing
│   │   ├── 2.3.4 — Automatic ROWID Generation and AUTOINCREMENT
│   │   └── 2.3.5 — WITHOUT ROWID Tables
│   │
│   ├── Lesson 2.4 — Foreign Keys and Referential Integrity
│   │   ├── 2.4.1 — Parent and Child Table Relationships
│   │   ├── 2.4.2 — FOREIGN KEY Constraint Definitions
│   │   ├── 2.4.3 — Enabling Foreign Key Enforcement
│   │   ├── 2.4.4 — Referential Update and Delete Actions
│   │   └── 2.4.5 — Immediate and Deferred Foreign Key Constraints
│   │
│   └── Lesson 2.5 — Data Validation and Generated Columns
│       ├── 2.5.1 — NOT NULL Constraints
│       ├── 2.5.2 — CHECK Constraints
│       ├── 2.5.3 — Composite Keys and Constraint Evaluation
│       ├── 2.5.4 — Virtual and Stored Generated Columns
│       └── 2.5.5 — Constraint Violations and Validation Strategies
│
├── 03. Data Manipulation and Transaction Fundamentals
│   │
│   ├── Lesson 3.1 — Inserting Data
│   │   ├── 3.1.1 — INSERT INTO and VALUES
│   │   ├── 3.1.2 — Single-Row and Multi-Row Inserts
│   │   ├── 3.1.3 — DEFAULT VALUES and Generated Identifiers
│   │   ├── 3.1.4 — INSERT from SELECT
│   │   └── 3.1.5 — RETURNING and last_insert_rowid
│   │
│   ├── Lesson 3.2 — Updating Data
│   │   ├── 3.2.1 — UPDATE and SET Clauses
│   │   ├── 3.2.2 — Conditional Row Updates
│   │   ├── 3.2.3 — Updating Multiple Columns
│   │   ├── 3.2.4 — UPDATE FROM and Related Data
│   │   └── 3.2.5 — Returning Updated Rows and Safe Updates
│   │
│   ├── Lesson 3.3 — Deleting Data
│   │   ├── 3.3.1 — DELETE FROM Statements
│   │   ├── 3.3.2 — Conditional Row Deletion
│   │   ├── 3.3.3 — Deleting Rows with Subqueries
│   │   ├── 3.3.4 — Cascading Deletions and Dependencies
│   │   └── 3.3.5 — Row Change Counts and Deletion Verification
│   │
│   ├── Lesson 3.4 — Constraint Conflict Resolution and Upserts
│   │   ├── 3.4.1 — ROLLBACK, ABORT and FAIL Conflict Algorithms
│   │   ├── 3.4.2 — IGNORE and REPLACE Conflict Algorithms
│   │   ├── 3.4.3 — INSERT OR IGNORE and INSERT OR REPLACE
│   │   ├── 3.4.4 — ON CONFLICT DO NOTHING and DO UPDATE
│   │   └── 3.4.5 — Conflict Targets and Upsert Semantics
│   │
│   └── Lesson 3.5 — Transaction Fundamentals
│       ├── 3.5.1 — Transactions and ACID Properties
│       ├── 3.5.2 — Implicit Transactions and Autocommit
│       ├── 3.5.3 — BEGIN, COMMIT and ROLLBACK
│       ├── 3.5.4 — SAVEPOINT, RELEASE and ROLLBACK TO
│       └── 3.5.5 — Atomic Multi-Statement Operations
│
├── 04. Querying, Joining and Aggregating Data
│   │
│   ├── Lesson 4.1 — Retrieving and Filtering Data
│   │   ├── 4.1.1 — SELECT, FROM and Column Expressions
│   │   ├── 4.1.2 — Aliases and DISTINCT
│   │   ├── 4.1.3 — WHERE and Comparison Operators
│   │   ├── 4.1.4 — Boolean Operators, IN and BETWEEN
│   │   └── 4.1.5 — NULL Values and Three-Valued Logic
│   │
│   ├── Lesson 4.2 — Sorting and Text Matching
│   │   ├── 4.2.1 — ORDER BY and Multi-Column Sorting
│   │   ├── 4.2.2 — LIMIT and OFFSET
│   │   ├── 4.2.3 — LIKE and Wildcard Matching
│   │   ├── 4.2.4 — GLOB and Pattern Matching
│   │   └── 4.2.5 — BINARY, NOCASE and RTRIM Collations
│   │
│   ├── Lesson 4.3 — Relational Joins
│   │   ├── 4.3.1 — INNER JOIN and Join Conditions
│   │   ├── 4.3.2 — LEFT, RIGHT and FULL OUTER JOIN
│   │   ├── 4.3.3 — CROSS JOIN and Cartesian Products
│   │   ├── 4.3.4 — Self Joins and Hierarchical Relationships
│   │   └── 4.3.5 — Multi-Table Joins and Join Cardinality
│   │
│   ├── Lesson 4.4 — Aggregate Functions and Grouping
│   │   ├── 4.4.1 — COUNT, SUM, TOTAL and AVG
│   │   ├── 4.4.2 — MIN, MAX and GROUP_CONCAT
│   │   ├── 4.4.3 — GROUP BY and Group Formation
│   │   ├── 4.4.4 — HAVING and Conditional Aggregation
│   │   └── 4.4.5 — Aggregate NULL Handling and Bare Columns
│   │
│   └── Lesson 4.5 — Set Operations and Subqueries
│       ├── 4.5.1 — UNION and UNION ALL
│       ├── 4.5.2 — INTERSECT and EXCEPT
│       ├── 4.5.3 — Scalar and Correlated Subqueries
│       ├── 4.5.4 — EXISTS, IN and Anti-Join Patterns
│       └── 4.5.5 — Derived Tables and Compound Queries
│
├── 05. SQLite Functions and Advanced SQL
│   │
│   ├── Lesson 5.1 — Expressions and Built-In Functions
│   │   ├── 5.1.1 — Arithmetic and Comparison Expressions
│   │   ├── 5.1.2 — Mathematical and Numeric Functions
│   │   ├── 5.1.3 — CAST and typeof
│   │   ├── 5.1.4 — CASE and Conditional Functions
│   │   └── 5.1.5 — COALESCE, IFNULL and NULLIF
│   │
│   ├── Lesson 5.2 — Text, Binary and Temporal Processing
│   │   ├── 5.2.1 — Text Concatenation and String Functions
│   │   ├── 5.2.2 — Substring Extraction and Formatting
│   │   ├── 5.2.3 — BLOB, Hexadecimal and Binary Values
│   │   ├── 5.2.4 — ISO-8601 Text, Julian Days and Unix Timestamps
│   │   └── 5.2.5 — Date, Time and strftime Functions
│   │
│   ├── Lesson 5.3 — Common Table Expressions
│   │   ├── 5.3.1 — WITH Clause and Named Query Results
│   │   ├── 5.3.2 — Multiple CTEs and Query Composition
│   │   ├── 5.3.3 — CTEs with Data Manipulation Statements
│   │   ├── 5.3.4 — Materialization Hints and Query Flattening
│   │   └── 5.3.5 — CTEs versus Subqueries
│   │
│   ├── Lesson 5.4 — Recursive Queries
│   │   ├── 5.4.1 — WITH RECURSIVE
│   │   ├── 5.4.2 — Anchor and Recursive Query Terms
│   │   ├── 5.4.3 — Hierarchical Data Traversal
│   │   ├── 5.4.4 — Recursion Termination and Cycle Prevention
│   │   └── 5.4.5 — Tree Ordering and Sequence Generation
│   │
│   └── Lesson 5.5 — Window Functions and Analytical SQL
│       ├── 5.5.1 — OVER, PARTITION BY and ORDER BY
│       ├── 5.5.2 — ROW_NUMBER, RANK and DENSE_RANK
│       ├── 5.5.3 — LAG, LEAD and Value Functions
│       ├── 5.5.4 — Window Frames and Running Aggregates
│       └── 5.5.5 — Top-N, Moving Averages and Analytical Patterns
│
├── 06. Relational Database Design, Views and Triggers
│   │
│   ├── Lesson 6.1 — Relational Data Modeling
│   │   ├── 6.1.1 — Entities, Attributes and Relationships
│   │   ├── 6.1.2 — One-to-One and One-to-Many Relationships
│   │   ├── 6.1.3 — Many-to-Many Relationships and Junction Tables
│   │   ├── 6.1.4 — Functional Dependencies and Normalization
│   │   └── 6.1.5 — Translating Logical Models into SQLite Schemas
│   │
│   ├── Lesson 6.2 — Practical SQLite Schema Design
│   │   ├── 6.2.1 — Natural and Surrogate Keys
│   │   ├── 6.2.2 — Lookup Tables and Hierarchical Relationships
│   │   ├── 6.2.3 — Date, Boolean and Monetary Data Representation
│   │   ├── 6.2.4 — Audit Columns and Historical Records
│   │   └── 6.2.5 — Denormalization and Embedded Workload Trade-Offs
│   │
│   ├── Lesson 6.3 — SQLite Views
│   │   ├── 6.3.1 — Virtual Tables and Stored Queries
│   │   ├── 6.3.2 — Creating and Removing Views
│   │   ├── 6.3.3 — Query Abstraction and Reusable Joins
│   │   ├── 6.3.4 — Read-Only Views and INSTEAD OF Triggers
│   │   └── 6.3.5 — View Dependencies and Query Optimization
│   │
│   ├── Lesson 6.4 — SQLite Triggers
│   │   ├── 6.4.1 — Trigger Events and Row-Level Execution
│   │   ├── 6.4.2 — BEFORE, AFTER and INSTEAD OF Triggers
│   │   ├── 6.4.3 — OLD and NEW Row References
│   │   ├── 6.4.4 — WHEN Clauses and Conditional Execution
│   │   └── 6.4.5 — RAISE and Trigger-Based Validation
│   │
│   └── Lesson 6.5 — Database Automation and Application Boundaries
│       ├── 6.5.1 — Audit Trails and Change History Triggers
│       ├── 6.5.2 — Maintaining Summary Tables
│       ├── 6.5.3 — Recursive Triggers and Side Effects
│       ├── 6.5.4 — Application-Managed Business Logic and Scheduled Tasks
│       └── 6.5.5 — Testing Constraints, Views and Triggers
│
├── 07. SQLite File Format and Storage Engine Internals
│   │
│   ├── Lesson 7.1 — SQLite Database File Format
│   │   ├── 7.1.1 — SQLite File Header and Metadata
│   │   ├── 7.1.2 — Database Pages and Page Sizes
│   │   ├── 7.1.3 — Schema Table and Object Root Pages
│   │   ├── 7.1.4 — Record Headers and Serial Type Codes
│   │   └── 7.1.5 — Variable-Length Integer Encoding
│   │
│   ├── Lesson 7.2 — B-Tree Storage Architecture
│   │   ├── 7.2.1 — B-Tree Root, Interior and Leaf Pages
│   │   ├── 7.2.2 — Table B-Trees and ROWID Keys
│   │   ├── 7.2.3 — Index B-Trees and Indexed Keys
│   │   ├── 7.2.4 — Cell Pointers and Payload Storage
│   │   └── 7.2.5 — B-Tree Search, Insertion and Page Splitting
│   │
│   ├── Lesson 7.3 — Page Space Management
│   │   ├── 7.3.1 — Freeblocks and Page Fragmentation
│   │   ├── 7.3.2 — Overflow Pages for Large Records
│   │   ├── 7.3.3 — Freelist Trunk and Leaf Pages
│   │   ├── 7.3.4 — Pointer Map Pages
│   │   └── 7.3.5 — Page Reuse and Database File Growth
│   │
│   ├── Lesson 7.4 — Pager, Cache and Virtual File System
│   │   ├── 7.4.1 — SQLite Pager Responsibilities
│   │   ├── 7.4.2 — Page Cache and Cache Replacement
│   │   ├── 7.4.3 — Dirty Pages and Disk Synchronization
│   │   ├── 7.4.4 — Virtual File System Interface
│   │   └── 7.4.5 — Memory-Mapped I/O and Storage Trade-Offs
│   │
│   └── Lesson 7.5 — SQL Compilation and Virtual Machine
│       ├── 7.5.1 — SQL Tokenization and Parsing
│       ├── 7.5.2 — Query Planning and Bytecode Generation
│       ├── 7.5.3 — Virtual Database Engine Bytecode
│       ├── 7.5.4 — VDBE Registers, Cursors and Opcodes
│       └── 7.5.5 — Tracing SQL Execution with EXPLAIN
│
├── 08. Transactions, Journaling and Concurrency Control
│   │
│   ├── Lesson 8.1 — SQLite Transaction Architecture
│   │   ├── 8.1.1 — Read and Write Transactions
│   │   ├── 8.1.2 — DEFERRED Transactions
│   │   ├── 8.1.3 — IMMEDIATE Transactions
│   │   ├── 8.1.4 — EXCLUSIVE Transactions
│   │   └── 8.1.5 — Transaction Upgrades and Commit Behavior
│   │
│   ├── Lesson 8.2 — Rollback Journaling
│   │   ├── 8.2.1 — Atomic Commit and Rollback Journal Fundamentals
│   │   ├── 8.2.2 — Preserving Original Database Pages
│   │   ├── 8.2.3 — DELETE, TRUNCATE and PERSIST Journal Modes
│   │   ├── 8.2.4 — MEMORY Journaling and Journal-OFF Risks
│   │   └── 8.2.5 — Hot Journals and Crash Recovery
│   │
│   ├── Lesson 8.3 — Write-Ahead Logging
│   │   ├── 8.3.1 — WAL File Architecture
│   │   ├── 8.3.2 — WAL Frames and Commit Records
│   │   ├── 8.3.3 — Shared Memory and WAL Index
│   │   ├── 8.3.4 — Snapshot Reads and Concurrent Writers' Limitations
│   │   └── 8.3.5 — Checkpointing, WAL Growth and Recovery
│   │
│   ├── Lesson 8.4 — SQLite Locking and Isolation
│   │   ├── 8.4.1 — File Locking and Lock States
│   │   ├── 8.4.2 — Shared, Reserved, Pending and Exclusive Locks
│   │   ├── 8.4.3 — Writer Serialization and Transaction Isolation
│   │   ├── 8.4.4 — Snapshot Isolation in WAL Mode
│   │   └── 8.4.5 — SQLITE_BUSY, SQLITE_LOCKED and Busy Timeouts
│   │
│   └── Lesson 8.5 — Reliable Concurrent Database Workflows
│       ├── 8.5.1 — Short Transactions and Write Contention
│       ├── 8.5.2 — Transaction Retries and Busy Handlers
│       ├── 8.5.3 — Atomic Updates and Optimistic Concurrency
│       ├── 8.5.4 — Durability Settings and Disk Synchronization
│       └── 8.5.5 — Threading Modes and Connection Ownership
│
├── 09. Indexing, Query Plans and Performance Optimization
│   │
│   ├── Lesson 9.1 — SQLite Index Fundamentals
│   │   ├── 9.1.1 — Table Scans versus Index Searches
│   │   ├── 9.1.2 — Creating and Removing Indexes
│   │   ├── 9.1.3 — Unique Indexes and Automatic Constraint Indexes
│   │   ├── 9.1.4 — Index Selectivity and Cardinality
│   │   └── 9.1.5 — Index Storage and Write Overhead
│   │
│   ├── Lesson 9.2 — Advanced Index Design
│   │   ├── 9.2.1 — Composite Indexes and Leftmost Prefix
│   │   ├── 9.2.2 — Covering Indexes
│   │   ├── 9.2.3 — Partial Indexes and Predicate Matching
│   │   ├── 9.2.4 — Expression Indexes
│   │   └── 9.2.5 — Index Collations and Sort Order
│   │
│   ├── Lesson 9.3 — SQLite Query Planner
│   │   ├── 9.3.1 — Cost-Based Query Planning
│   │   ├── 9.3.2 — Nested-Loop Join Processing and Join Order
│   │   ├── 9.3.3 — Equality, Range and Skip-Scan Optimization
│   │   ├── 9.3.4 — OR-Clause Optimization and Automatic Indexes
│   │   └── 9.3.5 — Subquery Flattening, Coroutines and Materialization
│   │
│   ├── Lesson 9.4 — Reading Execution Plans
│   │   ├── 9.4.1 — EXPLAIN QUERY PLAN
│   │   ├── 9.4.2 — SCAN and SEARCH Operations
│   │   ├── 9.4.3 — Covering Index and Indexed Predicate Information
│   │   ├── 9.4.4 — Temporary B-Trees for Sorting and Grouping
│   │   └── 9.4.5 — Correlated Subqueries and Compound Query Plans
│   │
│   └── Lesson 9.5 — Practical SQLite Performance Tuning
│       ├── 9.5.1 — ANALYZE and Query Planner Statistics
│       ├── 9.5.2 — PRAGMA optimize and Statistics Maintenance
│       ├── 9.5.3 — Index-Friendly Predicates and Query Rewriting
│       ├── 9.5.4 — Prepared Statements and Batched Write Transactions
│       └── 9.5.5 — Benchmarking and Performance Regression Testing
│
├── 10. JSON, Full-Text Search, Spatial Indexes and Extensions
│   │
│   ├── Lesson 10.1 — SQLite JSON Processing
│   │   ├── 10.1.1 — JSON Documents and SQLite Data Representation
│   │   ├── 10.1.2 — JSON Validation and Construction Functions
│   │   ├── 10.1.3 — JSON_EXTRACT and Arrow Operators
│   │   ├── 10.1.4 — JSON_SET, JSON_INSERT and JSON_REMOVE
│   │   └── 10.1.5 — JSONB Representation and Hybrid Data Modeling
│   │
│   ├── Lesson 10.2 — Advanced JSON Queries and Indexing
│   │   ├── 10.2.1 — JSON Path Expressions
│   │   ├── 10.2.2 — Expanding JSON with json_each
│   │   ├── 10.2.3 — Recursive JSON Traversal with json_tree
│   │   ├── 10.2.4 — JSON Group Aggregation
│   │   └── 10.2.5 — Generated Columns and Expression Indexes for JSON
│   │
│   ├── Lesson 10.3 — SQLite Full-Text Search with FTS5
│   │   ├── 10.3.1 — Inverted Indexes and Tokenization
│   │   ├── 10.3.2 — Creating FTS5 Virtual Tables
│   │   ├── 10.3.3 — MATCH, Phrase and Prefix Queries
│   │   ├── 10.3.4 — BM25 Ranking, Snippets and Highlighting
│   │   └── 10.3.5 — Contentless and External-Content FTS Tables
│   │
│   ├── Lesson 10.4 — SQLite R-Tree and Spatial Queries
│   │   ├── 10.4.1 — Multidimensional Spatial Indexing
│   │   ├── 10.4.2 — Creating R-Tree Virtual Tables
│   │   ├── 10.4.3 — Bounding Rectangles and Overlap Queries
│   │   ├── 10.4.4 — Spatial Candidate Filtering and Exact Geometry Checks
│   │   └── 10.4.5 — Location-Based and Interval Search Applications
│   │
│   └── Lesson 10.5 — SQLite Extensibility
│       ├── 10.5.1 — Virtual Table Module Architecture
│       ├── 10.5.2 — Application-Defined Scalar and Aggregate Functions
│       ├── 10.5.3 — Custom Window Functions and Collations
│       ├── 10.5.4 — Loadable Extensions and Extension Security
│       └── 10.5.5 — Compile-Time Features and Specialized Extensions
│
├── 11. Database Maintenance, Backup and Security
│   │
│   ├── Lesson 11.1 — SQLite Configuration with PRAGMA
│   │   ├── 11.1.1 — PRAGMA Statements and Configuration Scope
│   │   ├── 11.1.2 — Inspecting Tables, Indexes and Foreign Keys
│   │   ├── 11.1.3 — Database Page Size and Cache Configuration
│   │   ├── 11.1.4 — Journal Mode and Synchronous Settings
│   │   └── 11.1.5 — Application ID and User Version Metadata
│   │
│   ├── Lesson 11.2 — Database Maintenance and File Optimization
│   │   ├── 11.2.1 — Database File Size and Unused Page Inspection
│   │   ├── 11.2.2 — VACUUM and Database Rebuilding
│   │   ├── 11.2.3 — Full and Incremental Auto-Vacuum
│   │   ├── 11.2.4 — REINDEX and Collation Changes
│   │   └── 11.2.5 — Temporary Storage and WAL File Maintenance
│   │
│   ├── Lesson 11.3 — SQLite Backup and Restoration
│   │   ├── 11.3.1 — Safe Database File Backup Procedures
│   │   ├── 11.3.2 — Logical SQL Backups with .dump
│   │   ├── 11.3.3 — Online Backup API and .backup
│   │   ├── 11.3.4 — Consistent Snapshots with VACUUM INTO
│   │   └── 11.3.5 — Database Restoration and Backup Verification
│   │
│   ├── Lesson 11.4 — Database Integrity and Recovery
│   │   ├── 11.4.1 — Database Corruption and Failure Scenarios
│   │   ├── 11.4.2 — PRAGMA integrity_check and quick_check
│   │   ├── 11.4.3 — Foreign Key Integrity Checks
│   │   ├── 11.4.4 — Recovering Readable Data with .recover
│   │   └── 11.4.5 — Recovery Validation and Data Loss Assessment
│   │
│   └── Lesson 11.5 — SQLite Database Security
│       ├── 11.5.1 — Operating System File Permissions and Access Boundaries
│       ├── 11.5.2 — SQL Injection Prevention and Parameter Binding
│       ├── 11.5.3 — Authorizer Callbacks and Defensive Database Settings
│       ├── 11.5.4 — Encryption Extensions and Secure Key Management
│       └── 11.5.5 — Untrusted Database Files, Extensions and Resource Limits
│
├── 12. SQLite Application Integration and Deployment
│   │
│   ├── Lesson 12.1 — SQLite Programming Interface
│   │   ├── 12.1.1 — Embedded Database Connections
│   │   ├── 12.1.2 — Opening and Closing Databases
│   │   ├── 12.1.3 — Preparing, Binding and Executing SQL Statements
│   │   ├── 12.1.4 — Stepping Through Rows, Resetting and Finalizing Statements
│   │   └── 12.1.5 — Result Codes and Database Error Handling
│   │
│   ├── Lesson 12.2 — Application Data Access Patterns
│   │   ├── 12.2.1 — SQLite Driver Libraries and Language Bindings
│   │   ├── 12.2.2 — Direct SQL and Object-Relational Mapping
│   │   ├── 12.2.3 — Transaction Boundaries and Resource Management
│   │   ├── 12.2.4 — Batch Operations and Keyset Pagination
│   │   └── 12.2.5 — In-Memory Databases and Application Testing
│   │
│   ├── Lesson 12.3 — Data Import and Export
│   │   ├── 12.3.1 — CSV and Delimited Data Formats
│   │   ├── 12.3.2 — Importing Data with .import
│   │   ├── 12.3.3 — Exporting Query Results to CSV and JSON
│   │   ├── 12.3.4 — Staging Tables and Data Transformation
│   │   └── 12.3.5 — Bulk Import Performance and Data Validation
│   │
│   ├── Lesson 12.4 — Schema Migrations and Application Upgrades
│   │   ├── 12.4.1 — Versioned SQLite Schema Migrations
│   │   ├── 12.4.2 — Tracking Schema Versions with PRAGMA user_version
│   │   ├── 12.4.3 — Table Reconstruction for Complex Schema Changes
│   │   ├── 12.4.4 — Transactional Migrations and Data Preservation
│   │   └── 12.4.5 — Migration Testing and Database Compatibility
│   │
│   └── Lesson 12.5 — SQLite Deployment and Scaling Strategies
│       ├── 12.5.1 — Desktop, Mobile and Embedded Application Deployment
│       ├── 12.5.2 — Local-First and Offline-First Data Architecture
│       ├── 12.5.3 — Change Tracking, Synchronization and Conflict Resolution
│       ├── 12.5.4 — Multi-Process Access and Network Filesystem Limitations
│       └── 12.5.5 — Read Replication Tools and Client-Server Migration Criteria
│
└── 13. End-to-End SQLite Engineering Projects
    │
    ├── Lesson 13.1 — Local Expense Tracking Database
    │   ├── 13.1.1 — Account, Category and Transaction Schema
    │   ├── 13.1.2 — Exact Monetary Storage and Validation
    │   ├── 13.1.3 — Atomic Expense Recording
    │   ├── 13.1.4 — Monthly Reports and Analytical Queries
    │   └── 13.1.5 — Backup and Data Integrity Verification
    │
    ├── Lesson 13.2 — Offline-First Inventory Management Database
    │   ├── 13.2.1 — Product, Warehouse and Inventory Modeling
    │   ├── 13.2.2 — Stock Movement and Atomic Inventory Updates
    │   ├── 13.2.3 — Local Change Tracking and Synchronization Metadata
    │   ├── 13.2.4 — Conflict Handling and Idempotent Updates
    │   └── 13.2.5 — Offline Operation and Synchronization Testing
    │
    ├── Lesson 13.3 — Local Document Search Database
    │   ├── 13.3.1 — Document Metadata and JSON Attributes
    │   ├── 13.3.2 — FTS5 Index Creation and Content Synchronization
    │   ├── 13.3.3 — Full-Text Search Queries and Ranking
    │   ├── 13.3.4 — Faceted Filtering and Result Pagination
    │   └── 13.3.5 — Search Accuracy and Performance Validation
    │
    ├── Lesson 13.4 — Embedded Sensor and Time-Series Database
    │   ├── 13.4.1 — Device, Sensor and Measurement Data Modeling
    │   ├── 13.4.2 — Timestamp Representation and Batch Ingestion
    │   ├── 13.4.3 — Time-Range Indexes and Historical Queries
    │   ├── 13.4.4 — Rolling Aggregations and Data Retention
    │   └── 13.4.5 — Storage Capacity and Write Performance Testing
    │
    └── Lesson 13.5 — Production-Ready Embedded Database
        ├── 13.5.1 — Application Schema Initialization and Migration
        ├── 13.5.2 — WAL Mode and Concurrent Database Access
        ├── 13.5.3 — Prepared Queries and Index Optimization
        ├── 13.5.4 — Automated Backups and Recovery Testing
        └── 13.5.5 — Security, Reliability and Deployment Validation
```

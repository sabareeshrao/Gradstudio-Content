# MySQL — Syllabus

**AST-style hierarchical knowledge tree | Beginner → Advanced**

- **Category:** Databases & Storage Systems
- **Sections:** 24
- **Lessons:** 120
- **Sublessons:** 600
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.
- Treat MySQL as an independent curriculum.

## Complete syllabus tree

```text
MySQL
│
├── 01. MySQL and Relational Database Foundations
│   │
│   ├── Lesson 1.1 — Introduction to Databases
│   │   ├── 1.1.1 — Data and Persistent Storage
│   │   ├── 1.1.2 — Database Management Systems
│   │   ├── 1.1.3 — Relational Database Concepts
│   │   ├── 1.1.4 — Tables, Rows and Columns
│   │   └── 1.1.5 — Relationships and Data Integrity
│   │
│   ├── Lesson 1.2 — Understanding MySQL
│   │   ├── 1.2.1 — What Is MySQL?
│   │   ├── 1.2.2 — MySQL History and Ecosystem
│   │   ├── 1.2.3 — Community and Enterprise Editions
│   │   ├── 1.2.4 — MySQL Features and Capabilities
│   │   └── 1.2.5 — MySQL Use Cases and Limitations
│   │
│   ├── Lesson 1.3 — MySQL Server Architecture
│   │   ├── 1.3.1 — Client-Server Architecture
│   │   ├── 1.3.2 — Connection Management and Authentication
│   │   ├── 1.3.3 — SQL Parser, Optimizer and Executor
│   │   ├── 1.3.4 — Storage Engine Interface
│   │   └── 1.3.5 — SQL Request Execution Lifecycle
│   │
│   ├── Lesson 1.4 — MySQL Storage Engines
│   │   ├── 1.4.1 — Pluggable Storage Engine Architecture
│   │   ├── 1.4.2 — InnoDB Storage Engine
│   │   ├── 1.4.3 — MyISAM Storage Engine
│   │   ├── 1.4.4 — MEMORY and Specialized Storage Engines
│   │   └── 1.4.5 — Selecting Appropriate Storage Engines
│   │
│   └── Lesson 1.5 — MySQL Database Objects and SQL
│       ├── 1.5.1 — Database and Schema Organization
│       ├── 1.5.2 — Tables, Views and Indexes
│       ├── 1.5.3 — Stored Programs and Database Events
│       ├── 1.5.4 — Declarative SQL and Statement Categories
│       └── 1.5.5 — MySQL SQL Dialect and Standards
│
├── 02. MySQL Installation and Development Environment
│   │
│   ├── Lesson 2.1 — Installing MySQL
│   │   ├── 2.1.1 — MySQL Release Families and Packages
│   │   ├── 2.1.2 — Installing MySQL on Windows
│   │   ├── 2.1.3 — Installing MySQL on Linux
│   │   ├── 2.1.4 — Installing MySQL on macOS
│   │   └── 2.1.5 — Installation Verification
│   │
│   ├── Lesson 2.2 — MySQL Server Initialization
│   │   ├── 2.2.1 — MySQL Data Directory
│   │   ├── 2.2.2 — Initializing the Database Server
│   │   ├── 2.2.3 — Initial Administrative Accounts
│   │   ├── 2.2.4 — Server Startup and Shutdown
│   │   └── 2.2.5 — MySQL Configuration Files
│   │
│   ├── Lesson 2.3 — Connecting to MySQL
│   │   ├── 2.3.1 — Hostnames, Ports and Network Connections
│   │   ├── 2.3.2 — MySQL User Accounts and Passwords
│   │   ├── 2.3.3 — Local Sockets and TCP Connections
│   │   ├── 2.3.4 — Selecting a Default Database
│   │   └── 2.3.5 — Diagnosing Common Connection Errors
│   │
│   ├── Lesson 2.4 — MySQL Command-Line Client
│   │   ├── 2.4.1 — Connecting with the mysql Client
│   │   ├── 2.4.2 — Executing SQL Interactively
│   │   ├── 2.4.3 — Statement Delimiters and Client Commands
│   │   ├── 2.4.4 — SHOW and DESCRIBE Commands
│   │   └── 2.4.5 — Executing SQL Script Files
│   │
│   └── Lesson 2.5 — MySQL Graphical Tools and Practice Setup
│       ├── 2.5.1 — MySQL Workbench
│       ├── 2.5.2 — Creating and Managing Server Connections
│       ├── 2.5.3 — SQL Editors and Result Grids
│       ├── 2.5.4 — Schema Inspection and Server Administration
│       └── 2.5.5 — Creating an Isolated Practice Database
│
├── 03. Databases, Tables and Integrity Constraints
│   │
│   ├── Lesson 3.1 — Database Management
│   │   ├── 3.1.1 — CREATE DATABASE and CREATE SCHEMA
│   │   ├── 3.1.2 — Selecting Databases with USE
│   │   ├── 3.1.3 — Database Character Sets and Collations
│   │   ├── 3.1.4 — Inspecting Available Databases
│   │   └── 3.1.5 — Safely Removing Databases
│   │
│   ├── Lesson 3.2 — Creating and Modifying Tables
│   │   ├── 3.2.1 — CREATE TABLE Syntax
│   │   ├── 3.2.2 — Column Definitions and Data Types
│   │   ├── 3.2.3 — DEFAULT Values and Table Options
│   │   ├── 3.2.4 — ALTER TABLE and RENAME TABLE
│   │   └── 3.2.5 — DROP TABLE and Object Dependencies
│   │
│   ├── Lesson 3.3 — Primary Keys and Unique Constraints
│   │   ├── 3.3.1 — Candidate Keys and Entity Identity
│   │   ├── 3.3.2 — PRIMARY KEY Constraints
│   │   ├── 3.3.3 — Composite Primary Keys
│   │   ├── 3.3.4 — UNIQUE Constraints and NULL Values
│   │   └── 3.3.5 — AUTO_INCREMENT and Generated Identifiers
│   │
│   ├── Lesson 3.4 — Foreign Keys and Referential Integrity
│   │   ├── 3.4.1 — Parent and Child Tables
│   │   ├── 3.4.2 — Creating Foreign Key Constraints
│   │   ├── 3.4.3 — Foreign Key Index Requirements
│   │   ├── 3.4.4 — ON DELETE and ON UPDATE Actions
│   │   └── 3.4.5 — Referential Integrity Violations
│   │
│   └── Lesson 3.5 — Data Validation and Generated Columns
│       ├── 3.5.1 — NOT NULL Constraints
│       ├── 3.5.2 — CHECK Constraints
│       ├── 3.5.3 — Default Expressions
│       ├── 3.5.4 — Virtual and Stored Generated Columns
│       └── 3.5.5 — Validation Errors and SQL Mode Interactions
│
├── 04. Data Manipulation and Transaction Fundamentals
│   │
│   ├── Lesson 4.1 — Inserting Data
│   │   ├── 4.1.1 — INSERT INTO and VALUES
│   │   ├── 4.1.2 — Single-Row and Multi-Row Inserts
│   │   ├── 4.1.3 — Default Values and AUTO_INCREMENT
│   │   ├── 4.1.4 — INSERT INTO SELECT
│   │   └── 4.1.5 — Affected Rows and LAST_INSERT_ID
│   │
│   ├── Lesson 4.2 — Updating Data
│   │   ├── 4.2.1 — UPDATE and SET Clauses
│   │   ├── 4.2.2 — Conditional Row Updates
│   │   ├── 4.2.3 — Updating Multiple Columns
│   │   ├── 4.2.4 — UPDATE with JOIN
│   │   └── 4.2.5 — Safe Updates and Affected Row Counts
│   │
│   ├── Lesson 4.3 — Deleting and Truncating Data
│   │   ├── 4.3.1 — DELETE FROM Statements
│   │   ├── 4.3.2 — Conditional Row Deletion
│   │   ├── 4.3.3 — Multi-Table DELETE
│   │   ├── 4.3.4 — TRUNCATE TABLE and Identity Reset
│   │   └── 4.3.5 — Deletion Dependencies and Safety
│   │
│   ├── Lesson 4.4 — Duplicate-Key Handling and Upserts
│   │   ├── 4.4.1 — Unique Key Conflicts
│   │   ├── 4.4.2 — INSERT IGNORE and Warning Behavior
│   │   ├── 4.4.3 — INSERT ON DUPLICATE KEY UPDATE
│   │   ├── 4.4.4 — REPLACE and Delete-Insert Semantics
│   │   └── 4.4.5 — Choosing Safe Conflict-Handling Strategies
│   │
│   └── Lesson 4.5 — Transaction Fundamentals
│       ├── 4.5.1 — ACID Properties
│       ├── 4.5.2 — MySQL Autocommit
│       ├── 4.5.3 — START TRANSACTION, COMMIT and ROLLBACK
│       ├── 4.5.4 — SAVEPOINT and Partial Rollback
│       └── 4.5.5 — Implicit Commits and Transactional Boundaries
│
├── 05. Querying, Filtering and Sorting Data
│   │
│   ├── Lesson 5.1 — Retrieving Data with SELECT
│   │   ├── 5.1.1 — SELECT and FROM Clauses
│   │   ├── 5.1.2 — Selecting Specific Columns
│   │   ├── 5.1.3 — Column Expressions and Calculated Values
│   │   ├── 5.1.4 — Column and Table Aliases
│   │   └── 5.1.5 — DISTINCT and Duplicate Elimination
│   │
│   ├── Lesson 5.2 — Filtering with WHERE
│   │   ├── 5.2.1 — Comparison Operators
│   │   ├── 5.2.2 — Boolean Operators
│   │   ├── 5.2.3 — Operator Precedence
│   │   ├── 5.2.4 — IN and BETWEEN Predicates
│   │   └── 5.2.5 — Combining Filter Conditions
│   │
│   ├── Lesson 5.3 — NULL and Three-Valued Logic
│   │   ├── 5.3.1 — Missing and Unknown Values
│   │   ├── 5.3.2 — TRUE, FALSE and UNKNOWN
│   │   ├── 5.3.3 — IS NULL and IS NOT NULL
│   │   ├── 5.3.4 — NULL-Safe Equality with <=>
│   │   └── 5.3.5 — NULL Behavior in Query Expressions
│   │
│   ├── Lesson 5.4 — Sorting and Result Limiting
│   │   ├── 5.4.1 — ORDER BY
│   │   ├── 5.4.2 — Ascending and Descending Ordering
│   │   ├── 5.4.3 — Multi-Column Sorting and NULL Placement
│   │   ├── 5.4.4 — LIMIT and OFFSET
│   │   └── 5.4.5 — Deterministic Ordering and Pagination
│   │
│   └── Lesson 5.5 — Text Filtering and Pattern Matching
│       ├── 5.5.1 — LIKE and Wildcard Characters
│       ├── 5.5.2 — Case and Accent Sensitivity
│       ├── 5.5.3 — Collation-Aware Text Comparison
│       ├── 5.5.4 — REGEXP and REGEXP_LIKE
│       └── 5.5.5 — Regular Expression Matching and Extraction
│
├── 06. Joins, Aggregation and Set Operations
│   │
│   ├── Lesson 6.1 — Basic Relational Joins
│   │   ├── 6.1.1 — Joining Related Tables
│   │   ├── 6.1.2 — INNER JOIN
│   │   ├── 6.1.3 — ON and USING Join Conditions
│   │   ├── 6.1.4 — CROSS JOIN and Cartesian Products
│   │   └── 6.1.5 — Join Cardinality and Duplicate Rows
│   │
│   ├── Lesson 6.2 — Outer Joins and Complex Relationships
│   │   ├── 6.2.1 — LEFT OUTER JOIN
│   │   ├── 6.2.2 — RIGHT OUTER JOIN
│   │   ├── 6.2.3 — Emulating FULL OUTER JOIN
│   │   ├── 6.2.4 — Self Joins and Hierarchical Relationships
│   │   └── 6.2.5 — Multi-Table Joins and Filter Placement
│   │
│   ├── Lesson 6.3 — Aggregate Functions
│   │   ├── 6.3.1 — COUNT and SUM
│   │   ├── 6.3.2 — AVG, MIN and MAX
│   │   ├── 6.3.3 — DISTINCT Aggregation
│   │   ├── 6.3.4 — NULL Values in Aggregate Functions
│   │   └── 6.3.5 — GROUP_CONCAT and Conditional Aggregation
│   │
│   ├── Lesson 6.4 — Grouping and Group Filtering
│   │   ├── 6.4.1 — GROUP BY
│   │   ├── 6.4.2 — Multi-Column Grouping
│   │   ├── 6.4.3 — WHERE versus HAVING
│   │   ├── 6.4.4 — ONLY_FULL_GROUP_BY and Functional Dependencies
│   │   └── 6.4.5 — GROUP BY WITH ROLLUP
│   │
│   └── Lesson 6.5 — Set Operations
│       ├── 6.5.1 — UNION and UNION ALL
│       ├── 6.5.2 — INTERSECT and INTERSECT ALL
│       ├── 6.5.3 — EXCEPT and EXCEPT ALL
│       ├── 6.5.4 — Column Compatibility and Type Conversion
│       └── 6.5.5 — Ordering and Combining Set Operations
│
├── 07. MySQL Data Types, Functions and Expressions
│   │
│   ├── Lesson 7.1 — Numeric and Boolean Data Types
│   │   ├── 7.1.1 — TINYINT, SMALLINT and MEDIUMINT
│   │   ├── 7.1.2 — INT, BIGINT and UNSIGNED Values
│   │   ├── 7.1.3 — DECIMAL Precision and Scale
│   │   ├── 7.1.4 — FLOAT and DOUBLE
│   │   └── 7.1.5 — BOOLEAN, BIT and Numeric Conversion
│   │
│   ├── Lesson 7.2 — Character and Binary Data Types
│   │   ├── 7.2.1 — CHAR and VARCHAR
│   │   ├── 7.2.2 — TEXT Data Type Families
│   │   ├── 7.2.3 — BINARY, VARBINARY and BLOB
│   │   ├── 7.2.4 — Character Sets, utf8mb4 and Collations
│   │   └── 7.2.5 — String Length, Storage and Comparison
│   │
│   ├── Lesson 7.3 — Temporal Data Types and Functions
│   │   ├── 7.3.1 — DATE and TIME
│   │   ├── 7.3.2 — DATETIME and TIMESTAMP
│   │   ├── 7.3.3 — YEAR and Fractional Seconds
│   │   ├── 7.3.4 — Time Zone Conversion and Session Time Zones
│   │   └── 7.3.5 — Date Arithmetic, Extraction and Formatting
│   │
│   ├── Lesson 7.4 — Built-In SQL Functions
│   │   ├── 7.4.1 — Mathematical and Rounding Functions
│   │   ├── 7.4.2 — String Concatenation and Transformation
│   │   ├── 7.4.3 — String Searching and Substring Extraction
│   │   ├── 7.4.4 — CAST, CONVERT and Implicit Conversion
│   │   └── 7.4.5 — Numeric, String and Temporal Type Coercion
│   │
│   └── Lesson 7.5 — Conditional and Specialized Expressions
│       ├── 7.5.1 — CASE Expressions
│       ├── 7.5.2 — IF and IFNULL
│       ├── 7.5.3 — COALESCE, NULLIF, GREATEST and LEAST
│       ├── 7.5.4 — ENUM and SET Data Types
│       └── 7.5.5 — UUID Representation and Data Type Selection
│
├── 08. Subqueries, CTEs and Analytical SQL
│   │
│   ├── Lesson 8.1 — Subquery Fundamentals
│   │   ├── 8.1.1 — Scalar Subqueries
│   │   ├── 8.1.2 — Subqueries in WHERE and SELECT
│   │   ├── 8.1.3 — Derived Tables
│   │   ├── 8.1.4 — Correlated Subqueries
│   │   └── 8.1.5 — EXISTS, IN, ANY and ALL
│   │
│   ├── Lesson 8.2 — Common Table Expressions
│   │   ├── 8.2.1 — WITH Clause and Named Query Results
│   │   ├── 8.2.2 — Multiple CTEs
│   │   ├── 8.2.3 — CTEs with Data Manipulation Statements
│   │   ├── 8.2.4 — CTE Merging and Materialization
│   │   └── 8.2.5 — CTEs versus Derived Tables
│   │
│   ├── Lesson 8.3 — Recursive Common Table Expressions
│   │   ├── 8.3.1 — Recursive CTE Structure
│   │   ├── 8.3.2 — Anchor and Recursive Terms
│   │   ├── 8.3.3 — Hierarchical Data Traversal
│   │   ├── 8.3.4 — Recursion Limits and Termination Conditions
│   │   └── 8.3.5 — Path Construction and Sequence Generation
│   │
│   ├── Lesson 8.4 — Window Functions
│   │   ├── 8.4.1 — Windows versus Grouped Aggregation
│   │   ├── 8.4.2 — OVER, PARTITION BY and ORDER BY
│   │   ├── 8.4.3 — ROW_NUMBER, RANK and DENSE_RANK
│   │   ├── 8.4.4 — LAG, LEAD and Value Functions
│   │   └── 8.4.5 — ROWS and RANGE Window Frames
│   │
│   └── Lesson 8.5 — Advanced Analytical Query Patterns
│       ├── 8.5.1 — Running Totals and Moving Averages
│       ├── 8.5.2 — Top-N Rows per Group
│       ├── 8.5.3 — NTILE, CUME_DIST and PERCENT_RANK
│       ├── 8.5.4 — LATERAL Derived Tables
│       └── 8.5.5 — Anti-Joins, Semi-Joins and Gap Detection
│
├── 09. Relational Database Design and Data Modeling
│   │
│   ├── Lesson 9.1 — Entity-Relationship Modeling
│   │   ├── 9.1.1 — Entities and Attributes
│   │   ├── 9.1.2 — Relationship Cardinality
│   │   ├── 9.1.3 — One-to-One and One-to-Many Relationships
│   │   ├── 9.1.4 — Many-to-Many and Junction Tables
│   │   └── 9.1.5 — Translating ER Models into MySQL Tables
│   │
│   ├── Lesson 9.2 — Database Normalization
│   │   ├── 9.2.1 — Data Redundancy and Modification Anomalies
│   │   ├── 9.2.2 — Functional Dependencies
│   │   ├── 9.2.3 — First Normal Form
│   │   ├── 9.2.4 — Second and Third Normal Forms
│   │   └── 9.2.5 — Boyce-Codd Normal Form and Decomposition
│   │
│   ├── Lesson 9.3 — Primary Key and Schema Design
│   │   ├── 9.3.1 — Natural and Surrogate Keys
│   │   ├── 9.3.2 — AUTO_INCREMENT and UUID Trade-Offs
│   │   ├── 9.3.3 — Primary Key Width and InnoDB Storage
│   │   ├── 9.3.4 — Lookup and Reference Tables
│   │   └── 9.3.5 — Modeling Business Rules with Constraints
│   │
│   ├── Lesson 9.4 — Practical Database Modeling Patterns
│   │   ├── 9.4.1 — Hierarchical Data and Adjacency Lists
│   │   ├── 9.4.2 — Closure Tables and Materialized Paths
│   │   ├── 9.4.3 — Audit Columns and Soft Deletion
│   │   ├── 9.4.4 — Temporal Data and Historical Records
│   │   └── 9.4.5 — Multi-Tenant Database Design
│   │
│   └── Lesson 9.5 — Schema Quality and Workload Design
│       ├── 9.5.1 — Naming and Schema Organization
│       ├── 9.5.2 — Data Type and Column Size Selection
│       ├── 9.5.3 — Denormalization and Consistency Trade-Offs
│       ├── 9.5.4 — Transactional versus Analytical Data Models
│       └── 9.5.5 — Validating Models Against Application Workloads
│
├── 10. Views, Stored Functions and Procedures
│   │
│   ├── Lesson 10.1 — MySQL Views
│   │   ├── 10.1.1 — Virtual Tables and Stored Queries
│   │   ├── 10.1.2 — CREATE VIEW and ALTER VIEW
│   │   ├── 10.1.3 — MERGE and TEMPTABLE View Algorithms
│   │   ├── 10.1.4 — Updatable Views and WITH CHECK OPTION
│   │   └── 10.1.5 — View Dependencies and Security Context
│   │
│   ├── Lesson 10.2 — Stored Function Fundamentals
│   │   ├── 10.2.1 — Server-Side Functions
│   │   ├── 10.2.2 — CREATE FUNCTION Syntax
│   │   ├── 10.2.3 — Function Parameters and RETURN
│   │   ├── 10.2.4 — DETERMINISTIC and SQL Data Access Characteristics
│   │   └── 10.2.5 — Stored Function Restrictions and Use Cases
│   │
│   ├── Lesson 10.3 — Stored Procedures
│   │   ├── 10.3.1 — Procedures versus Functions
│   │   ├── 10.3.2 — CREATE PROCEDURE and CALL
│   │   ├── 10.3.3 — IN, OUT and INOUT Parameters
│   │   ├── 10.3.4 — Returning Result Sets
│   │   └── 10.3.5 — Transaction Management in Procedures
│   │
│   ├── Lesson 10.4 — MySQL Stored Program Control Flow
│   │   ├── 10.4.1 — BEGIN and END Compound Statements
│   │   ├── 10.4.2 — Local Variables and DECLARE
│   │   ├── 10.4.3 — IF, ELSEIF and CASE Statements
│   │   ├── 10.4.4 — LOOP, WHILE and REPEAT
│   │   └── 10.4.5 — Labels, LEAVE and ITERATE
│   │
│   └── Lesson 10.5 — Advanced Stored Program Development
│       ├── 10.5.1 — Cursor Declaration and FETCH
│       ├── 10.5.2 — Condition Handlers and Diagnostics
│       ├── 10.5.3 — SIGNAL and RESIGNAL
│       ├── 10.5.4 — Dynamic SQL with PREPARE and EXECUTE
│       └── 10.5.5 — DEFINER, INVOKER and Stored Program Security
│
├── 11. Triggers, Events and Database Automation
│   │
│   ├── Lesson 11.1 — MySQL Trigger Fundamentals
│   │   ├── 11.1.1 — Database Trigger Concepts
│   │   ├── 11.1.2 — INSERT, UPDATE and DELETE Trigger Events
│   │   ├── 11.1.3 — BEFORE and AFTER Triggers
│   │   ├── 11.1.4 — OLD and NEW Row References
│   │   └── 11.1.5 — Trigger Creation and Removal
│   │
│   ├── Lesson 11.2 — Trigger-Based Business Rules
│   │   ├── 11.2.1 — Data Validation Before Writes
│   │   ├── 11.2.2 — Automatic Metadata Population
│   │   ├── 11.2.3 — Maintaining Derived Values
│   │   ├── 11.2.4 — Audit Trails and Change History
│   │   └── 11.2.5 — Trigger Execution Order and Restrictions
│   │
│   ├── Lesson 11.3 — MySQL Event Scheduler
│   │   ├── 11.3.1 — Scheduled Database Events
│   │   ├── 11.3.2 — Enabling and Inspecting the Event Scheduler
│   │   ├── 11.3.3 — One-Time Events with AT
│   │   ├── 11.3.4 — Recurring Events with EVERY
│   │   └── 11.3.5 — Event Ownership, Status and Lifecycle
│   │
│   ├── Lesson 11.4 — Automated Database Workflows
│   │   ├── 11.4.1 — Scheduled Data Cleanup and Retention
│   │   ├── 11.4.2 — Maintaining Summary and Reporting Tables
│   │   ├── 11.4.3 — Emulating Materialized Views
│   │   ├── 11.4.4 — Batch Processing with Stored Procedures
│   │   └── 11.4.5 — Idempotent Jobs and Overlapping Executions
│   │
│   └── Lesson 11.5 — Stored Program Testing and Reliability
│       ├── 11.5.1 — Testing Functions and Procedures
│       ├── 11.5.2 — Testing Trigger Side Effects
│       ├── 11.5.3 — Handling Errors and Partial Failures
│       ├── 11.5.4 — Debugging and Logging Scheduled Workflows
│       └── 11.5.5 — Stored Program Performance and Maintainability
│
├── 12. JSON, Full-Text Search and Spatial Data
│   │
│   ├── Lesson 12.1 — MySQL JSON Fundamentals
│   │   ├── 12.1.1 — Semi-Structured Document Data
│   │   ├── 12.1.2 — Native JSON Data Type and Binary Representation
│   │   ├── 12.1.3 — JSON_OBJECT and JSON_ARRAY
│   │   ├── 12.1.4 — JSON Validation and Path Expressions
│   │   └── 12.1.5 — JSON Storage versus Relational Columns
│   │
│   ├── Lesson 12.2 — Advanced JSON Queries
│   │   ├── 12.2.1 — JSON_EXTRACT and Arrow Operators
│   │   ├── 12.2.2 — JSON_SET, JSON_INSERT and JSON_REMOVE
│   │   ├── 12.2.3 — JSON_CONTAINS and JSON_OVERLAPS
│   │   ├── 12.2.4 — JSON_TABLE and Relational Transformation
│   │   └── 12.2.5 — JSON_ARRAYAGG and JSON_OBJECTAGG
│   │
│   ├── Lesson 12.3 — JSON Indexing and Document Workloads
│   │   ├── 12.3.1 — Generated Columns for JSON Paths
│   │   ├── 12.3.2 — Functional Indexes for JSON Expressions
│   │   ├── 12.3.3 — Multi-Valued Indexes for JSON Arrays
│   │   ├── 12.3.4 — JSON Schema Validation
│   │   └── 12.3.5 — MySQL Document Store and X DevAPI Concepts
│   │
│   ├── Lesson 12.4 — MySQL Full-Text Search
│   │   ├── 12.4.1 — FULLTEXT Indexes and Inverted Indexing
│   │   ├── 12.4.2 — MATCH and AGAINST
│   │   ├── 12.4.3 — Natural Language Search Mode
│   │   ├── 12.4.4 — Boolean Mode and Query Expansion
│   │   └── 12.4.5 — Stopwords, Tokenization and Search Relevance
│   │
│   └── Lesson 12.5 — Spatial Data and Geographic Queries
│       ├── 12.5.1 — Geometry, Points, Lines and Polygons
│       ├── 12.5.2 — Spatial Reference Systems and SRIDs
│       ├── 12.5.3 — Spatial Relationships and Distance Functions
│       ├── 12.5.4 — SPATIAL Indexes and Bounding Rectangles
│       └── 12.5.5 — Location-Based Query Design and Validation
│
├── 13. InnoDB Storage Architecture and Internal Mechanisms
│   │
│   ├── Lesson 13.1 — InnoDB Physical Storage Architecture
│   │   ├── 13.1.1 — MySQL Data Directory Organization
│   │   ├── 13.1.2 — InnoDB Tablespaces
│   │   ├── 13.1.3 — System and File-Per-Table Tablespaces
│   │   ├── 13.1.4 — General, Undo and Temporary Tablespaces
│   │   └── 13.1.5 — Transactional Data Dictionary
│   │
│   ├── Lesson 13.2 — InnoDB Pages and Record Organization
│   │   ├── 13.2.1 — Pages, Extents and Segments
│   │   ├── 13.2.2 — InnoDB Index Page Structure
│   │   ├── 13.2.3 — Row Formats and Record Headers
│   │   ├── 13.2.4 — Off-Page Storage of Large Values
│   │   └── 13.2.5 — Page Splits, Merges and Fragmentation
│   │
│   ├── Lesson 13.3 — Clustered Index Storage
│   │   ├── 13.3.1 — Clustered Index Fundamentals
│   │   ├── 13.3.2 — Primary Key-Based Record Organization
│   │   ├── 13.3.3 — Hidden Row IDs and Clustered Index Selection
│   │   ├── 13.3.4 — Secondary Indexes and Primary Key References
│   │   └── 13.3.5 — Primary Key Design and Storage Implications
│   │
│   ├── Lesson 13.4 — InnoDB Buffer Pool and Background Processing
│   │   ├── 13.4.1 — Buffer Pool Architecture
│   │   ├── 13.4.2 — Page Caching and LRU Management
│   │   ├── 13.4.3 — Dirty Pages and Page Flushing
│   │   ├── 13.4.4 — Read-Ahead and Background I/O Threads
│   │   └── 13.4.5 — Buffer Pool Sizing and Cache Efficiency
│   │
│   └── Lesson 13.5 — Redo, Undo and Crash Recovery
│       ├── 13.5.1 — Write-Ahead Logging and Redo Records
│       ├── 13.5.2 — Undo Logs and Previous Row Versions
│       ├── 13.5.3 — Checkpoints and Redo Log Capacity
│       ├── 13.5.4 — Doublewrite Buffer and Torn Page Protection
│       └── 13.5.5 — Crash Recovery and Commit Durability
│
├── 14. Transactions, MVCC and Concurrency Control
│   │
│   ├── Lesson 14.1 — InnoDB Multi-Version Concurrency Control
│   │   ├── 14.1.1 — Concurrent Database Transactions
│   │   ├── 14.1.2 — Transaction IDs and Row Version Metadata
│   │   ├── 14.1.3 — Undo Version Chains
│   │   ├── 14.1.4 — Read Views and Snapshot Visibility
│   │   └── 14.1.5 — Consistent Reads and Previous Row Versions
│   │
│   ├── Lesson 14.2 — Transaction Isolation Levels
│   │   ├── 14.2.1 — Dirty Reads and READ UNCOMMITTED
│   │   ├── 14.2.2 — READ COMMITTED Isolation
│   │   ├── 14.2.3 — REPEATABLE READ and Consistent Snapshots
│   │   ├── 14.2.4 — SERIALIZABLE Isolation
│   │   └── 14.2.5 — Transaction Anomalies and Isolation Trade-Offs
│   │
│   ├── Lesson 14.3 — InnoDB Locking Mechanisms
│   │   ├── 14.3.1 — Shared and Exclusive Locks
│   │   ├── 14.3.2 — Intention and Record Locks
│   │   ├── 14.3.3 — Gap Locks and Next-Key Locks
│   │   ├── 14.3.4 — Insert Intention and AUTO_INCREMENT Locks
│   │   └── 14.3.5 — Lock Scope and Index Access Patterns
│   │
│   ├── Lesson 14.4 — Locking Reads and Contention Management
│   │   ├── 14.4.1 — SELECT FOR UPDATE
│   │   ├── 14.4.2 — SELECT FOR SHARE
│   │   ├── 14.4.3 — NOWAIT and SKIP LOCKED
│   │   ├── 14.4.4 — Metadata Locks and DDL Blocking
│   │   └── 14.4.5 — Lock Wait Inspection and Timeouts
│   │
│   └── Lesson 14.5 — Deadlocks and Concurrent Workflow Design
│       ├── 14.5.1 — Deadlock Formation and Wait-For Relationships
│       ├── 14.5.2 — InnoDB Deadlock Detection and Victim Selection
│       ├── 14.5.3 — Optimistic and Pessimistic Concurrency
│       ├── 14.5.4 — Consistent Lock Ordering and Transaction Retries
│       └── 14.5.5 — Long-Running Transactions and History Retention
│
├── 15. MySQL Indexing and Access Methods
│   │
│   ├── Lesson 15.1 — Index Fundamentals
│   │   ├── 15.1.1 — Full Table Scans versus Indexed Access
│   │   ├── 15.1.2 — B-Tree Search and Range Traversal
│   │   ├── 15.1.3 — CREATE INDEX and DROP INDEX
│   │   ├── 15.1.4 — Index Selectivity and Cardinality
│   │   └── 15.1.5 — Index Storage and Write Costs
│   │
│   ├── Lesson 15.2 — Composite and Covering Indexes
│   │   ├── 15.2.1 — Multicolumn Index Structure
│   │   ├── 15.2.2 — Leftmost Prefix Principle
│   │   ├── 15.2.3 — Equality and Range Predicate Ordering
│   │   ├── 15.2.4 — Covering Indexes and Index-Only Access
│   │   └── 15.2.5 — Composite Indexes for Sorting and Grouping
│   │
│   ├── Lesson 15.3 — Specialized Index Types
│   │   ├── 15.3.1 — Prefix Indexes for Long Strings
│   │   ├── 15.3.2 — Ascending and Descending Indexes
│   │   ├── 15.3.3 — Functional Indexes
│   │   ├── 15.3.4 — Hash Indexes and Adaptive Hash Index Concepts
│   │   └── 15.3.5 — Full-Text, Spatial and Multi-Valued Index Selection
│   │
│   ├── Lesson 15.4 — Advanced Index Access Strategies
│   │   ├── 15.4.1 — Index Range Access
│   │   ├── 15.4.2 — Index Merge
│   │   ├── 15.4.3 — Index Condition Pushdown
│   │   ├── 15.4.4 — Multi-Range Read and Skip Scan
│   │   └── 15.4.5 — Loose and Tight Index Scans for Grouping
│   │
│   └── Lesson 15.5 — Index Design and Lifecycle Management
│       ├── 15.5.1 — Inspecting Indexes with SHOW INDEX
│       ├── 15.5.2 — Invisible Indexes and Safe Index Evaluation
│       ├── 15.5.3 — Redundant and Unused Index Detection
│       ├── 15.5.4 — Online Index Creation and Removal
│       └── 15.5.5 — Workload-Based Index Design and Validation
│
├── 16. Query Optimization and Execution Plans
│   │
│   ├── Lesson 16.1 — MySQL Query Processing Pipeline
│   │   ├── 16.1.1 — SQL Parsing and Semantic Resolution
│   │   ├── 16.1.2 — Query Transformation
│   │   ├── 16.1.3 — Cost-Based Optimization
│   │   ├── 16.1.4 — Execution Plan Selection
│   │   └── 16.1.5 — Storage Engine-Based Row Retrieval
│   │
│   ├── Lesson 16.2 — Reading MySQL Execution Plans
│   │   ├── 16.2.1 — EXPLAIN and Query Plan Structure
│   │   ├── 16.2.2 — Access Types and Candidate Indexes
│   │   ├── 16.2.3 — Estimated Rows and Filtered Percentages
│   │   ├── 16.2.4 — EXPLAIN FORMAT=JSON and TREE
│   │   └── 16.2.5 — EXPLAIN ANALYZE and Actual Execution
│   │
│   ├── Lesson 16.3 — Join and Subquery Optimization
│   │   ├── 16.3.1 — Nested-Loop Join Processing
│   │   ├── 16.3.2 — Hash Join Processing
│   │   ├── 16.3.3 — Join Order and Batched Key Access
│   │   ├── 16.3.4 — Semijoin and Antijoin Transformations
│   │   └── 16.3.5 — Subquery Materialization and Derived Table Merging
│   │
│   ├── Lesson 16.4 — Optimizer Statistics and Cost Estimation
│   │   ├── 16.4.1 — Index Cardinality Estimation
│   │   ├── 16.4.2 — Persistent InnoDB Statistics
│   │   ├── 16.4.3 — Column Histograms
│   │   ├── 16.4.4 — Selectivity and Cost Model Parameters
│   │   └── 16.4.5 — ANALYZE TABLE and Statistics Maintenance
│   │
│   └── Lesson 16.5 — Practical MySQL Query Tuning
│       ├── 16.5.1 — Index-Friendly Search Predicates
│       ├── 16.5.2 — Implicit Conversions and Non-Sargable Queries
│       ├── 16.5.3 — Filesort, Temporary Tables and Memory Usage
│       ├── 16.5.4 — Optimizer Hints and Optimizer Trace
│       └── 16.5.5 — Query Rewriting and Performance Regression Testing
│
├── 17. InnoDB Maintenance, Configuration and Storage Management
│   │
│   ├── Lesson 17.1 — Undo Retention and Purge Processing
│   │   ├── 17.1.1 — Old Row Versions and Undo Retention
│   │   ├── 17.1.2 — Purge Threads and Version Cleanup
│   │   ├── 17.1.3 — History List Length
│   │   ├── 17.1.4 — Long Transactions and Purge Delays
│   │   └── 17.1.5 — Undo Tablespace Truncation
│   │
│   ├── Lesson 17.2 — Table Maintenance and Space Reclamation
│   │   ├── 17.2.1 — Table and Index Size Inspection
│   │   ├── 17.2.2 — Internal Fragmentation and Free Space
│   │   ├── 17.2.3 — OPTIMIZE TABLE
│   │   ├── 17.2.4 — CHECK TABLE and Integrity Verification
│   │   └── 17.2.5 — Rebuilding Tables and Reclaiming Disk Space
│   │
│   ├── Lesson 17.3 — Server Configuration and SQL Modes
│   │   ├── 17.3.1 — Global and Session System Variables
│   │   ├── 17.3.2 — Static and Dynamic Configuration Parameters
│   │   ├── 17.3.3 — Persistent Configuration with SET PERSIST
│   │   ├── 17.3.4 — Strict SQL Modes and Input Validation
│   │   └── 17.3.5 — Configuration Inspection and Change Management
│   │
│   ├── Lesson 17.4 — Memory and I/O Configuration
│   │   ├── 17.4.1 — Global versus Per-Connection Memory
│   │   ├── 17.4.2 — Sort, Join and Temporary Table Buffers
│   │   ├── 17.4.3 — Redo Logging and Flush Configuration
│   │   ├── 17.4.4 — I/O Capacity and Adaptive Flushing
│   │   └── 17.4.5 — Resource Configuration and Workload Trade-Offs
│   │
│   └── Lesson 17.5 — MySQL Table Partitioning
│       ├── 17.5.1 — Range and List Partitioning
│       ├── 17.5.2 — Hash and Key Partitioning
│       ├── 17.5.3 — Partition Pruning and Query Performance
│       ├── 17.5.4 — Partition Key and Constraint Restrictions
│       └── 17.5.5 — Partition Maintenance and Data Retention
│
├── 18. MySQL Users, Privileges and Database Security
│   │
│   ├── Lesson 18.1 — MySQL User Account Management
│   │   ├── 18.1.1 — MySQL User and Host Account Identity
│   │   ├── 18.1.2 — CREATE USER and ALTER USER
│   │   ├── 18.1.3 — Account Matching and Host Restrictions
│   │   ├── 18.1.4 — Account Locking and Password Expiration
│   │   └── 18.1.5 — Renaming and Removing Accounts
│   │
│   ├── Lesson 18.2 — Privileges and Role-Based Access
│   │   ├── 18.2.1 — Global, Database and Table-Level Privileges
│   │   ├── 18.2.2 — Column and Routine-Level Privileges
│   │   ├── 18.2.3 — GRANT, REVOKE and GRANT OPTION
│   │   ├── 18.2.4 — Roles, Role Assignment and Default Roles
│   │   └── 18.2.5 — Static, Dynamic and Least-Privilege Permissions
│   │
│   ├── Lesson 18.3 — MySQL Authentication and Secure Connections
│   │   ├── 18.3.1 — MySQL Authentication Plugin Architecture
│   │   ├── 18.3.2 — caching_sha2_password Authentication
│   │   ├── 18.3.3 — Password Policies and Secure Credential Storage
│   │   ├── 18.3.4 — TLS Connections and Certificate Verification
│   │   └── 18.3.5 — Authentication Troubleshooting and Compatibility
│   │
│   ├── Lesson 18.4 — Application and Data Access Security
│   │   ├── 18.4.1 — SQL Injection and Parameterized Queries
│   │   ├── 18.4.2 — DEFINER and INVOKER Security
│   │   ├── 18.4.3 — Restricted Views and Row-Access Abstractions
│   │   ├── 18.4.4 — Tenant Isolation in Application Data Models
│   │   └── 18.4.5 — Data Masking and Sensitive Data Handling
│   │
│   └── Lesson 18.5 — Production Security Hardening
│       ├── 18.5.1 — Network Exposure and Secure Server Configuration
│       ├── 18.5.2 — Encryption at Rest and Keyring Components
│       ├── 18.5.3 — Database Auditing and Secure Logging
│       ├── 18.5.4 — Security Patch and Vulnerability Management
│       └── 18.5.5 — Database Security Review and Access Verification
│
├── 19. MySQL Backup, Restore and Disaster Recovery
│   │
│   ├── Lesson 19.1 — Database Backup Fundamentals
│   │   ├── 19.1.1 — Database Failure and Data Loss Scenarios
│   │   ├── 19.1.2 — Logical versus Physical Backups
│   │   ├── 19.1.3 — Full and Incremental Backups
│   │   ├── 19.1.4 — Recovery Point and Recovery Time Objectives
│   │   └── 19.1.5 — Backup Consistency and Retention Policies
│   │
│   ├── Lesson 19.2 — Logical Backups with mysqldump
│   │   ├── 19.2.1 — Exporting Databases with mysqldump
│   │   ├── 19.2.2 — Schema-Only and Data-Only Backups
│   │   ├── 19.2.3 — Consistent Snapshots with --single-transaction
│   │   ├── 19.2.4 — Backing Up Views, Routines, Triggers and Events
│   │   └── 19.2.5 — Selective Exports and Backup Compression
│   │
│   ├── Lesson 19.3 — Logical Restoration and MySQL Shell Utilities
│   │   ├── 19.3.1 — Restoring SQL Dumps with the mysql Client
│   │   ├── 19.3.2 — MySQL Shell Dump Utilities
│   │   ├── 19.3.3 — Parallel Dumping and Loading
│   │   ├── 19.3.4 — Restoring Users, Roles and Object Ownership
│   │   └── 19.3.5 — Data Integrity and Restoration Verification
│   │
│   ├── Lesson 19.4 — Physical Backups
│   │   ├── 19.4.1 — Cold Backups and Consistent File Copies
│   │   ├── 19.4.2 — Physical Hot Backup Concepts
│   │   ├── 19.4.3 — MySQL Enterprise Backup and XtraBackup
│   │   ├── 19.4.4 — Preparing and Restoring Physical Backups
│   │   └── 19.4.5 — Incremental Backups and Backup Verification
│   │
│   └── Lesson 19.5 — Point-in-Time Recovery
│       ├── 19.5.1 — Base Backups and Binary Log Dependencies
│       ├── 19.5.2 — Inspecting Binary Logs with mysqlbinlog
│       ├── 19.5.3 — Replaying Binary Log Events
│       ├── 19.5.4 — Recovering to a Selected Transaction or Time
│       └── 19.5.5 — Disaster Recovery Testing and Operational Runbooks
│
├── 20. Binary Logging, Replication and Change Data Capture
│   │
│   ├── Lesson 20.1 — MySQL Binary Logging
│   │   ├── 20.1.1 — Binary Log Purpose and Architecture
│   │   ├── 20.1.2 — Binary Logs versus InnoDB Redo Logs
│   │   ├── 20.1.3 — Statement, Row and Mixed Logging Formats
│   │   ├── 20.1.4 — Binary Log Rotation and Retention
│   │   └── 20.1.5 — Binary Log Synchronization and Commit Coordination
│   │
│   ├── Lesson 20.2 — MySQL Replication Fundamentals
│   │   ├── 20.2.1 — Source and Replica Architecture
│   │   ├── 20.2.2 — Asynchronous Replication
│   │   ├── 20.2.3 — Binary Log Sender and Replica Receiver Threads
│   │   ├── 20.2.4 — Relay Logs and Replication Applier Threads
│   │   └── 20.2.5 — Replication Lag and Data Visibility
│   │
│   ├── Lesson 20.3 — Configuring MySQL Replication
│   │   ├── 20.3.1 — Server IDs and Replication Accounts
│   │   ├── 20.3.2 — Initializing a Replica from a Backup
│   │   ├── 20.3.3 — Binary Log File and Position Replication
│   │   ├── 20.3.4 — Global Transaction Identifiers and Auto-Positioning
│   │   └── 20.3.5 — Starting, Stopping and Inspecting Replication
│   │
│   ├── Lesson 20.4 — Advanced Replication Management
│   │   ├── 20.4.1 — Semisynchronous Replication
│   │   ├── 20.4.2 — Multithreaded Replication Appliers
│   │   ├── 20.4.3 — Multi-Source Replication and Channels
│   │   ├── 20.4.4 — Replication Filtering and Delayed Replicas
│   │   └── 20.4.5 — Replication Errors, GTID Consistency and Recovery
│   │
│   └── Lesson 20.5 — MySQL Change Data Capture
│       ├── 20.5.1 — Reading Data Changes from Binary Logs
│       ├── 20.5.2 — Row Events and Before-After Images
│       ├── 20.5.3 — Initial Snapshots and Incremental Change Streams
│       ├── 20.5.4 — CDC Connectors, Offsets and Schema Evolution
│       └── 20.5.5 — Event Ordering, Duplicate Handling and Reliability
│
├── 21. High Availability, Clustering and Database Scalability
│   │
│   ├── Lesson 21.1 — Database High Availability Fundamentals
│   │   ├── 21.1.1 — Availability and Failure Domains
│   │   ├── 21.1.2 — Primary-Replica Topologies
│   │   ├── 21.1.3 — Planned Switchover and Unplanned Failover
│   │   ├── 21.1.4 — Quorum, Fencing and Split-Brain Prevention
│   │   └── 21.1.5 — Availability, Consistency and Durability Trade-Offs
│   │
│   ├── Lesson 21.2 — MySQL Group Replication
│   │   ├── 21.2.1 — Group Replication Architecture
│   │   ├── 21.2.2 — Group Membership and Distributed Recovery
│   │   ├── 21.2.3 — Transaction Write Sets and Certification
│   │   ├── 21.2.4 — Single-Primary and Multi-Primary Modes
│   │   └── 21.2.5 — Group Consistency and Flow Control
│   │
│   ├── Lesson 21.3 — MySQL InnoDB Cluster
│   │   ├── 21.3.1 — InnoDB Cluster Architecture
│   │   ├── 21.3.2 — MySQL Shell and AdminAPI
│   │   ├── 21.3.3 — Creating and Managing Cluster Members
│   │   ├── 21.3.4 — MySQL Router and Connection Routing
│   │   └── 21.3.5 — ClusterSet and Cross-Site Disaster Recovery
│   │
│   ├── Lesson 21.4 — Database Connection and Read Scaling
│   │   ├── 21.4.1 — Connection Pooling and Server Connection Limits
│   │   ├── 21.4.2 — Read-Write Traffic Separation
│   │   ├── 21.4.3 — ProxySQL and Database Proxy Architecture
│   │   ├── 21.4.4 — Replica Lag and Read-After-Write Consistency
│   │   └── 21.4.5 — Load Distribution and Failover-Aware Connections
│   │
│   └── Lesson 21.5 — Distributed MySQL and Sharding
│       ├── 21.5.1 — Vertical and Horizontal Scaling
│       ├── 21.5.2 — Shard Keys and Data Distribution
│       ├── 21.5.3 — Cross-Shard Queries and Transactions
│       ├── 21.5.4 — Vitess and Distributed MySQL Architecture
│       └── 21.5.5 — Resharding, Hot Partitions and NDB Cluster Concepts
│
├── 22. Monitoring, Diagnostics and Performance Engineering
│   │
│   ├── Lesson 22.1 — MySQL Monitoring Fundamentals
│   │   ├── 22.1.1 — Database Throughput and Response Latency
│   │   ├── 22.1.2 — SHOW STATUS and Global Status Variables
│   │   ├── 22.1.3 — SHOW PROCESSLIST and Active Connections
│   │   ├── 22.1.4 — INFORMATION_SCHEMA Metadata Views
│   │   └── 22.1.5 — Establishing Database Performance Baselines
│   │
│   ├── Lesson 22.2 — MySQL Performance Schema
│   │   ├── 22.2.1 — Performance Schema Architecture
│   │   ├── 22.2.2 — Instruments and Consumers
│   │   ├── 22.2.3 — Statement Digests and Execution Statistics
│   │   ├── 22.2.4 — Wait Events, Locks and Memory Instrumentation
│   │   └── 22.2.5 — sys Schema and Diagnostic Views
│   │
│   ├── Lesson 22.3 — MySQL Server Logging and Query Analysis
│   │   ├── 22.3.1 — MySQL Error Log
│   │   ├── 22.3.2 — General Query Log
│   │   ├── 22.3.3 — Slow Query Log
│   │   ├── 22.3.4 — Query Analysis with mysqldumpslow and pt-query-digest
│   │   └── 22.3.5 — Log Retention, Overhead and Sensitive Data Protection
│   │
│   ├── Lesson 22.4 — InnoDB Performance Diagnostics
│   │   ├── 22.4.1 — SHOW ENGINE INNODB STATUS
│   │   ├── 22.4.2 — INNODB_METRICS and Buffer Pool Statistics
│   │   ├── 22.4.3 — Redo Log Pressure and Checkpoint Activity
│   │   ├── 22.4.4 — Data Locks, Lock Waits and Deadlock Diagnostics
│   │   └── 22.4.5 — Purge Lag, I/O Saturation and Storage Bottlenecks
│   │
│   └── Lesson 22.5 — Benchmarking and Production Troubleshooting
│       ├── 22.5.1 — Workload Generation with sysbench
│       ├── 22.5.2 — Measuring Throughput and Latency Percentiles
│       ├── 22.5.3 — Connection Exhaustion and Memory Pressure
│       ├── 22.5.4 — Query Regressions and Replication Bottlenecks
│       └── 22.5.5 — Incident Investigation and Capacity Planning
│
├── 23. Application Integration, Migrations and Deployment
│   │
│   ├── Lesson 23.1 — Application Connectivity and Data Access
│   │   ├── 23.1.1 — MySQL Client-Server Protocol
│   │   ├── 23.1.2 — MySQL Connectors and Driver Libraries
│   │   ├── 23.1.3 — Prepared Statements and Parameter Binding
│   │   ├── 23.1.4 — Connection Pooling and Session Management
│   │   └── 23.1.5 — Buffered Results, Streaming and Resource Cleanup
│   │
│   ├── Lesson 23.2 — Reliable Application Database Workflows
│   │   ├── 23.2.1 — Object-Relational Mapping and Direct SQL
│   │   ├── 23.2.2 — Application Transaction Boundaries
│   │   ├── 23.2.3 — N+1 Queries and Batch Loading
│   │   ├── 23.2.4 — Keyset Pagination and Concurrent Updates
│   │   └── 23.2.5 — Idempotency, Retries and Transactional Outbox
│   │
│   ├── Lesson 23.3 — Data Import, Export and Bulk Loading
│   │   ├── 23.3.1 — CSV and Delimited Data Formats
│   │   ├── 23.3.2 — LOAD DATA INFILE and LOCAL INFILE
│   │   ├── 23.3.3 — SELECT INTO OUTFILE
│   │   ├── 23.3.4 — Staging Tables and Bulk Data Validation
│   │   └── 23.3.5 — Bulk Loading Performance and Security Controls
│   │
│   ├── Lesson 23.4 — Schema Migration and MySQL Upgrades
│   │   ├── 23.4.1 — Version-Controlled Database Migrations
│   │   ├── 23.4.2 — Online DDL Algorithms and Lock Options
│   │   ├── 23.4.3 — Expand-Contract Migrations and Data Backfills
│   │   ├── 23.4.4 — Online Schema Change Tools and Cutover Planning
│   │   └── 23.4.5 — Version Upgrades and Compatibility Verification
│   │
│   └── Lesson 23.5 — MySQL Deployment and Database Testing
│       ├── 23.5.1 — Self-Managed and Managed Cloud Databases
│       ├── 23.5.2 — MySQL on Virtual Machines and Containers
│       ├── 23.5.3 — Persistent Storage and Configuration Management
│       ├── 23.5.4 — Integration, Concurrency and Migration Testing
│       └── 23.5.5 — Production Deployment and Release Validation
│
└── 24. End-to-End MySQL Engineering Projects
    │
    ├── Lesson 24.1 — E-Commerce Transactional Database
    │   ├── 24.1.1 — Product, Customer and Order Schema Design
    │   ├── 24.1.2 — Inventory and Pricing Integrity Constraints
    │   ├── 24.1.3 — Atomic Checkout and Inventory Updates
    │   ├── 24.1.4 — Sales Reporting and Analytical Queries
    │   └── 24.1.5 — Indexing and Concurrent Transaction Testing
    │
    ├── Lesson 24.2 — Banking and Financial Ledger Database
    │   ├── 24.2.1 — Account and Double-Entry Ledger Modeling
    │   ├── 24.2.2 — Exact Monetary Values and DECIMAL Precision
    │   ├── 24.2.3 — Atomic Transfers and Concurrent Balance Updates
    │   ├── 24.2.4 — Idempotent Transactions and Audit Trails
    │   └── 24.2.5 — Ledger Reconciliation and Integrity Testing
    │
    ├── Lesson 24.3 — Multi-Tenant SaaS Database
    │   ├── 24.3.1 — Tenant-Aware Schema and User Membership
    │   ├── 24.3.2 — Role-Based Access and Tenant Isolation
    │   ├── 24.3.3 — Tenant-Scoped Keys and Composite Indexes
    │   ├── 24.3.4 — Tenant Data Migration and Archival
    │   └── 24.3.5 — Cross-Tenant Security and Workload Testing
    │
    ├── Lesson 24.4 — Product Search and Analytics Database
    │   ├── 24.4.1 — Relational and JSON Product Attributes
    │   ├── 24.4.2 — Full-Text Search and Relevance Ranking
    │   ├── 24.4.3 — Generated Columns and JSON Indexing
    │   ├── 24.4.4 — Analytical Reports and Partitioned History
    │   └── 24.4.5 — Search Performance and Query Plan Validation
    │
    └── Lesson 24.5 — Production MySQL Infrastructure
        ├── 24.5.1 — Secure MySQL Server Provisioning
        ├── 24.5.2 — Primary-Replica and Connection Routing Setup
        ├── 24.5.3 — Automated Backups and Point-in-Time Recovery
        ├── 24.5.4 — Monitoring, Load Testing and Failover Drills
        └── 24.5.5 — Production Readiness and Operational Documentation
```

# PostgreSQL — Syllabus

**AST-style hierarchical knowledge tree | Beginner → Advanced**

- **Category:** Databases & Storage Systems
- **Sections:** 26
- **Lessons:** 130
- **Sublessons:** 650
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.
- Treat PostgreSQL as an independent curriculum.

## Complete syllabus tree

```text
PostgreSQL
│
├── 01. PostgreSQL and Relational Database Foundations
│   │
│   ├── Lesson 1.1 — Introduction to Databases
│   │   ├── 1.1.1 — Data and Persistent Storage
│   │   ├── 1.1.2 — Database Management Systems
│   │   ├── 1.1.3 — Relational Database Concepts
│   │   ├── 1.1.4 — Tables, Rows and Columns
│   │   └── 1.1.5 — Database Schemas and Relationships
│   │
│   ├── Lesson 1.2 — Introduction to PostgreSQL
│   │   ├── 1.2.1 — What Is PostgreSQL?
│   │   ├── 1.2.2 — Object-Relational Database Model
│   │   ├── 1.2.3 — PostgreSQL History and Ecosystem
│   │   ├── 1.2.4 — PostgreSQL Features and Capabilities
│   │   └── 1.2.5 — PostgreSQL Use Cases and Trade-Offs
│   │
│   ├── Lesson 1.3 — PostgreSQL Architecture
│   │   ├── 1.3.1 — Client-Server Database Architecture
│   │   ├── 1.3.2 — PostgreSQL Server Processes
│   │   ├── 1.3.3 — Backend Processes and Connections
│   │   ├── 1.3.4 — Database Memory and Persistent Storage
│   │   └── 1.3.5 — SQL Request and Response Lifecycle
│   │
│   ├── Lesson 1.4 — PostgreSQL Database Object Hierarchy
│   │   ├── 1.4.1 — PostgreSQL Database Clusters
│   │   ├── 1.4.2 — Databases Within a Cluster
│   │   ├── 1.4.3 — Schemas and Namespaces
│   │   ├── 1.4.4 — Tables, Views, Indexes and Sequences
│   │   └── 1.4.5 — Object Ownership and Dependencies
│   │
│   └── Lesson 1.5 — SQL and PostgreSQL Fundamentals
│       ├── 1.5.1 — Structured Query Language
│       ├── 1.5.2 — Declarative Query Execution
│       ├── 1.5.3 — DDL, DML and Query Statements
│       ├── 1.5.4 — Transaction and Access Control Statements
│       └── 1.5.5 — SQL Standards and PostgreSQL Extensions
│
├── 02. PostgreSQL Installation and Working Environment
│   │
│   ├── Lesson 2.1 — Installing PostgreSQL
│   │   ├── 2.1.1 — PostgreSQL Versions and Distribution Packages
│   │   ├── 2.1.2 — Installing PostgreSQL on Windows
│   │   ├── 2.1.3 — Installing PostgreSQL on Linux
│   │   ├── 2.1.4 — Installing PostgreSQL on macOS
│   │   └── 2.1.5 — Verifying Installation and Server Availability
│   │
│   ├── Lesson 2.2 — Database Cluster Initialization
│   │   ├── 2.2.1 — PostgreSQL Data Directories
│   │   ├── 2.2.2 — Cluster Initialization with initdb
│   │   ├── 2.2.3 — Initial Database Superuser
│   │   ├── 2.2.4 — Encoding, Locale and Collation Selection
│   │   └── 2.2.5 — Starting and Stopping PostgreSQL
│   │
│   ├── Lesson 2.3 — PostgreSQL Client Connections
│   │   ├── 2.3.1 — Hosts, Ports and Database Names
│   │   ├── 2.3.2 — Database Users and Authentication
│   │   ├── 2.3.3 — Local Unix Sockets and TCP Connections
│   │   ├── 2.3.4 — PostgreSQL Connection Strings
│   │   └── 2.3.5 — Diagnosing Basic Connection Failures
│   │
│   ├── Lesson 2.4 — PostgreSQL Command-Line Client
│   │   ├── 2.4.1 — Connecting with psql
│   │   ├── 2.4.2 — Executing SQL Statements
│   │   ├── 2.4.3 — psql Meta-Commands
│   │   ├── 2.4.4 — Inspecting Databases, Schemas and Tables
│   │   └── 2.4.5 — Executing SQL Files and Formatting Results
│   │
│   └── Lesson 2.5 — Graphical Tools and Practice Environment
│       ├── 2.5.1 — pgAdmin and Database Management Interfaces
│       ├── 2.5.2 — Registering Database Servers
│       ├── 2.5.3 — Navigating Database Objects
│       ├── 2.5.4 — Query Editors and Result Grids
│       └── 2.5.5 — Creating an Isolated Practice Database
│
├── 03. Databases, Schemas, Tables and Constraints
│   │
│   ├── Lesson 3.1 — Database and Schema Management
│   │   ├── 3.1.1 — Creating Databases
│   │   ├── 3.1.2 — Template Databases and Database Properties
│   │   ├── 3.1.3 — Creating and Managing Schemas
│   │   ├── 3.1.4 — Schema Qualification and search_path
│   │   └── 3.1.5 — Renaming and Safely Removing Objects
│   │
│   ├── Lesson 3.2 — Creating and Modifying Tables
│   │   ├── 3.2.1 — CREATE TABLE Syntax
│   │   ├── 3.2.2 — Column Definitions and Data Types
│   │   ├── 3.2.3 — DEFAULT Values
│   │   ├── 3.2.4 — ALTER TABLE Operations
│   │   └── 3.2.5 — DROP TABLE and Dependency Management
│   │
│   ├── Lesson 3.3 — Primary Keys and Unique Constraints
│   │   ├── 3.3.1 — Entity Identity and Candidate Keys
│   │   ├── 3.3.2 — PRIMARY KEY Constraints
│   │   ├── 3.3.3 — Composite Primary Keys
│   │   ├── 3.3.4 — UNIQUE Constraints and NULL Semantics
│   │   └── 3.3.5 — Constraint Violations
│   │
│   ├── Lesson 3.4 — Foreign Keys and Referential Integrity
│   │   ├── 3.4.1 — Parent and Child Table Relationships
│   │   ├── 3.4.2 — FOREIGN KEY Constraints
│   │   ├── 3.4.3 — Referencing and Referenced Columns
│   │   ├── 3.4.4 — Referential Update and Delete Actions
│   │   └── 3.4.5 — Immediate and Deferrable Constraints
│   │
│   └── Lesson 3.5 — Column Validation and Generated Values
│       ├── 3.5.1 — NOT NULL Constraints
│       ├── 3.5.2 — CHECK Constraints
│       ├── 3.5.3 — Identity Columns
│       ├── 3.5.4 — Sequences and SERIAL Columns
│       └── 3.5.5 — Generated Columns
│
├── 04. Data Manipulation and Transaction Fundamentals
│   │
│   ├── Lesson 4.1 — Inserting Data
│   │   ├── 4.1.1 — INSERT INTO Syntax
│   │   ├── 4.1.2 — Single-Row and Multi-Row Inserts
│   │   ├── 4.1.3 — Column Defaults and Generated Values
│   │   ├── 4.1.4 — INSERT from SELECT
│   │   └── 4.1.5 — Returning Inserted Data with RETURNING
│   │
│   ├── Lesson 4.2 — Updating Data
│   │   ├── 4.2.1 — UPDATE and SET Clauses
│   │   ├── 4.2.2 — Filtering Rows for Updates
│   │   ├── 4.2.3 — Updating Multiple Columns
│   │   ├── 4.2.4 — UPDATE with FROM
│   │   └── 4.2.5 — Returning Updated Rows and Safe Updates
│   │
│   ├── Lesson 4.3 — Deleting and Truncating Data
│   │   ├── 4.3.1 — DELETE FROM Statements
│   │   ├── 4.3.2 — Conditional Row Deletion
│   │   ├── 4.3.3 — DELETE with USING
│   │   ├── 4.3.4 — TRUNCATE and Identity Restart
│   │   └── 4.3.5 — Deletion Dependencies and Safety Checks
│   │
│   ├── Lesson 4.4 — Conflict Handling and Conditional Writes
│   │   ├── 4.4.1 — Insert Conflicts and Unique Keys
│   │   ├── 4.4.2 — ON CONFLICT DO NOTHING
│   │   ├── 4.4.3 — ON CONFLICT DO UPDATE
│   │   ├── 4.4.4 — Conditional Operations with MERGE
│   │   └── 4.4.5 — Conflict Handling and MERGE Trade-Offs
│   │
│   └── Lesson 4.5 — Transaction Fundamentals
│       ├── 4.5.1 — Transactions and ACID Properties
│       ├── 4.5.2 — Autocommit and Explicit Transactions
│       ├── 4.5.3 — BEGIN, COMMIT and ROLLBACK
│       ├── 4.5.4 — SAVEPOINT and Partial Rollback
│       └── 4.5.5 — Transaction Failure and Recovery
│
├── 05. Querying and Filtering Data
│   │
│   ├── Lesson 5.1 — Retrieving Data with SELECT
│   │   ├── 5.1.1 — SELECT and FROM Clauses
│   │   ├── 5.1.2 — Selecting Specific Columns
│   │   ├── 5.1.3 — Column Expressions
│   │   ├── 5.1.4 — Column and Table Aliases
│   │   └── 5.1.5 — Removing Duplicate Results with DISTINCT
│   │
│   ├── Lesson 5.2 — Filtering Rows with WHERE
│   │   ├── 5.2.1 — Comparison Operators
│   │   ├── 5.2.2 — AND, OR and NOT
│   │   ├── 5.2.3 — Operator Precedence
│   │   ├── 5.2.4 — BETWEEN and IN Predicates
│   │   └── 5.2.5 — Combining Filter Conditions
│   │
│   ├── Lesson 5.3 — NULL Values and Three-Valued Logic
│   │   ├── 5.3.1 — Meaning of NULL
│   │   ├── 5.3.2 — TRUE, FALSE and UNKNOWN
│   │   ├── 5.3.3 — IS NULL and IS NOT NULL
│   │   ├── 5.3.4 — IS DISTINCT FROM
│   │   └── 5.3.5 — NULL Behavior in Query Expressions
│   │
│   ├── Lesson 5.4 — Sorting and Limiting Query Results
│   │   ├── 5.4.1 — ORDER BY
│   │   ├── 5.4.2 — Ascending and Descending Sorting
│   │   ├── 5.4.3 — Multi-Column Sorting and NULL Ordering
│   │   ├── 5.4.4 — LIMIT, OFFSET and FETCH
│   │   └── 5.4.5 — Deterministic Result Ordering
│   │
│   └── Lesson 5.5 — Text Matching and Search Predicates
│       ├── 5.5.1 — LIKE and Wildcard Patterns
│       ├── 5.5.2 — Case-Insensitive Matching with ILIKE
│       ├── 5.5.3 — Escaping Literal Wildcards
│       ├── 5.5.4 — SIMILAR TO Patterns
│       └── 5.5.5 — PostgreSQL Regular Expression Operators
│
├── 06. Joins, Aggregation and Set Operations
│   │
│   ├── Lesson 6.1 — Relational Joins
│   │   ├── 6.1.1 — Combining Rows Across Tables
│   │   ├── 6.1.2 — INNER JOIN
│   │   ├── 6.1.3 — Join Conditions with ON and USING
│   │   ├── 6.1.4 — CROSS JOIN and Cartesian Products
│   │   └── 6.1.5 — Join Cardinality and Duplicate Rows
│   │
│   ├── Lesson 6.2 — Outer Joins and Complex Relationships
│   │   ├── 6.2.1 — LEFT JOIN
│   │   ├── 6.2.2 — RIGHT JOIN
│   │   ├── 6.2.3 — FULL OUTER JOIN
│   │   ├── 6.2.4 — Self Joins and Hierarchical Relationships
│   │   └── 6.2.5 — Joining Multiple Tables and Filter Placement
│   │
│   ├── Lesson 6.3 — Aggregate Functions
│   │   ├── 6.3.1 — COUNT and SUM
│   │   ├── 6.3.2 — AVG, MIN and MAX
│   │   ├── 6.3.3 — DISTINCT Aggregation
│   │   ├── 6.3.4 — NULL Values in Aggregation
│   │   └── 6.3.5 — Conditional Aggregation with FILTER
│   │
│   ├── Lesson 6.4 — Grouping and Group Filtering
│   │   ├── 6.4.1 — GROUP BY Fundamentals
│   │   ├── 6.4.2 — Multi-Column Grouping
│   │   ├── 6.4.3 — HAVING and WHERE Differences
│   │   ├── 6.4.4 — Grouping Joined Data
│   │   └── 6.4.5 — GROUPING SETS, ROLLUP and CUBE
│   │
│   └── Lesson 6.5 — Set Operations and Query Composition
│       ├── 6.5.1 — UNION and UNION ALL
│       ├── 6.5.2 — INTERSECT and INTERSECT ALL
│       ├── 6.5.3 — EXCEPT and EXCEPT ALL
│       ├── 6.5.4 — Set Operation Type Compatibility
│       └── 6.5.5 — Combining Set Operations and Ordering
│
├── 07. PostgreSQL Data Types and Expressions
│   │
│   ├── Lesson 7.1 — Numeric and Boolean Data Types
│   │   ├── 7.1.1 — SMALLINT, INTEGER and BIGINT
│   │   ├── 7.1.2 — NUMERIC and DECIMAL Precision
│   │   ├── 7.1.3 — REAL and DOUBLE PRECISION
│   │   ├── 7.1.4 — Boolean Data Types and Expressions
│   │   └── 7.1.5 — Numeric Overflow, Rounding and Arithmetic
│   │
│   ├── Lesson 7.2 — Character and Binary Data Types
│   │   ├── 7.2.1 — CHAR, VARCHAR and TEXT
│   │   ├── 7.2.2 — String Length and Concatenation
│   │   ├── 7.2.3 — String Transformation Functions
│   │   ├── 7.2.4 — Character Encoding and Collations
│   │   └── 7.2.5 — BYTEA and Binary Data Representation
│   │
│   ├── Lesson 7.3 — Date, Time and Interval Data Types
│   │   ├── 7.3.1 — DATE and TIME
│   │   ├── 7.3.2 — TIMESTAMP and TIMESTAMPTZ
│   │   ├── 7.3.3 — Time Zones and Timestamp Conversion
│   │   ├── 7.3.4 — INTERVAL and Temporal Arithmetic
│   │   └── 7.3.5 — Date Extraction, Truncation and Formatting
│   │
│   ├── Lesson 7.4 — Type Conversion and Conditional Expressions
│   │   ├── 7.4.1 — Implicit Type Conversion
│   │   ├── 7.4.2 — Explicit Casting with CAST and ::
│   │   ├── 7.4.3 — CASE Expressions
│   │   ├── 7.4.4 — COALESCE and NULLIF
│   │   └── 7.4.5 — GREATEST, LEAST and Type Resolution
│   │
│   └── Lesson 7.5 — Specialized and User-Defined Types
│       ├── 7.5.1 — UUID Data Types and Identifiers
│       ├── 7.5.2 — ENUM and Domain Types
│       ├── 7.5.3 — Composite Data Types
│       ├── 7.5.4 — Network Address and Geometric Types
│       └── 7.5.5 — Selecting Appropriate Data Types
│
├── 08. Subqueries, CTEs and Analytical SQL
│   │
│   ├── Lesson 8.1 — Subquery Fundamentals
│   │   ├── 8.1.1 — Scalar Subqueries
│   │   ├── 8.1.2 — Subqueries in WHERE
│   │   ├── 8.1.3 — Derived Tables in FROM
│   │   ├── 8.1.4 — Correlated Subqueries
│   │   └── 8.1.5 — EXISTS, IN, ANY and ALL
│   │
│   ├── Lesson 8.2 — Common Table Expressions
│   │   ├── 8.2.1 — WITH Clause and Named Query Results
│   │   ├── 8.2.2 — Multiple CTEs
│   │   ├── 8.2.3 — Data-Modifying CTEs
│   │   ├── 8.2.4 — CTE Materialization and Inlining
│   │   └── 8.2.5 — CTEs versus Subqueries
│   │
│   ├── Lesson 8.3 — Recursive Queries
│   │   ├── 8.3.1 — Recursive CTE Structure
│   │   ├── 8.3.2 — Anchor and Recursive Terms
│   │   ├── 8.3.3 — Hierarchical Data Traversal
│   │   ├── 8.3.4 — Recursive Query Termination and Cycle Detection
│   │   └── 8.3.5 — Tree Ordering and Path Construction
│   │
│   ├── Lesson 8.4 — Window Functions
│   │   ├── 8.4.1 — Window Functions versus Aggregation
│   │   ├── 8.4.2 — OVER, PARTITION BY and ORDER BY
│   │   ├── 8.4.3 — ROW_NUMBER, RANK and DENSE_RANK
│   │   ├── 8.4.4 — LAG, LEAD and Value Functions
│   │   └── 8.4.5 — ROWS, RANGE and GROUPS Window Frames
│   │
│   └── Lesson 8.5 — Advanced Analytical Query Patterns
│       ├── 8.5.1 — Running Totals and Moving Averages
│       ├── 8.5.2 — Top-N Rows per Group
│       ├── 8.5.3 — DISTINCT ON and Greatest-N-per-Group Queries
│       ├── 8.5.4 — LATERAL Joins and Dependent Row Sources
│       └── 8.5.5 — Percentiles and Ordered-Set Aggregates
│
├── 09. Relational Database Design and Modeling
│   │
│   ├── Lesson 9.1 — Entity-Relationship Modeling
│   │   ├── 9.1.1 — Entities and Attributes
│   │   ├── 9.1.2 — Relationship Cardinality
│   │   ├── 9.1.3 — One-to-One and One-to-Many Relationships
│   │   ├── 9.1.4 — Many-to-Many and Junction Tables
│   │   └── 9.1.5 — Translating ER Models into PostgreSQL Tables
│   │
│   ├── Lesson 9.2 — Functional Dependencies and Normalization
│   │   ├── 9.2.1 — Data Redundancy and Update Anomalies
│   │   ├── 9.2.2 — Functional Dependencies
│   │   ├── 9.2.3 — First Normal Form
│   │   ├── 9.2.4 — Second and Third Normal Forms
│   │   └── 9.2.5 — Boyce-Codd Normal Form and Decomposition
│   │
│   ├── Lesson 9.3 — Practical Schema Design Patterns
│   │   ├── 9.3.1 — Natural and Surrogate Keys
│   │   ├── 9.3.2 — Lookup and Reference Tables
│   │   ├── 9.3.3 — Hierarchical and Self-Referencing Tables
│   │   ├── 9.3.4 — Audit Columns and Soft Deletion
│   │   └── 9.3.5 — Denormalization and Consistency Trade-Offs
│   │
│   ├── Lesson 9.4 — Temporal and Historical Data Modeling
│   │   ├── 9.4.1 — Current-State versus Historical Records
│   │   ├── 9.4.2 — Effective Dates and Validity Periods
│   │   ├── 9.4.3 — Range Types and Range Operators
│   │   ├── 9.4.4 — Exclusion Constraints and Overlap Prevention
│   │   └── 9.4.5 — Versioned and Bitemporal Data Models
│   │
│   └── Lesson 9.5 — Database Schema Quality and Evolution
│       ├── 9.5.1 — Naming and Schema Organization
│       ├── 9.5.2 — Modeling Business Rules with Constraints
│       ├── 9.5.3 — Multi-Tenant Schema Design
│       ├── 9.5.4 — Backward-Compatible Schema Evolution
│       └── 9.5.5 — Validating Data Models Against Query Workloads
│
├── 10. Views, Materialized Views and Functions
│   │
│   ├── Lesson 10.1 — PostgreSQL Views
│   │   ├── 10.1.1 — Virtual Tables and Stored Queries
│   │   ├── 10.1.2 — CREATE VIEW and REPLACE VIEW
│   │   ├── 10.1.3 — Query Abstraction with Views
│   │   ├── 10.1.4 — Automatically Updatable Views
│   │   └── 10.1.5 — View Check Options and Dependencies
│   │
│   ├── Lesson 10.2 — Materialized Views
│   │   ├── 10.2.1 — Persisted Query Results
│   │   ├── 10.2.2 — Creating Materialized Views
│   │   ├── 10.2.3 — Refreshing Materialized Data
│   │   ├── 10.2.4 — Concurrent Refresh and Index Requirements
│   │   └── 10.2.5 — Freshness, Storage and Query Performance
│   │
│   ├── Lesson 10.3 — SQL Functions
│   │   ├── 10.3.1 — Stored Function Concepts
│   │   ├── 10.3.2 — CREATE FUNCTION Syntax
│   │   ├── 10.3.3 — Function Parameters and Return Types
│   │   ├── 10.3.4 — Scalar and Table-Returning Functions
│   │   └── 10.3.5 — Calling and Managing SQL Functions
│   │
│   ├── Lesson 10.4 — Advanced Function Characteristics
│   │   ├── 10.4.1 — Function Overloading and Default Arguments
│   │   ├── 10.4.2 — IMMUTABLE, STABLE and VOLATILE Functions
│   │   ├── 10.4.3 — STRICT Functions and NULL Inputs
│   │   ├── 10.4.4 — SECURITY INVOKER and SECURITY DEFINER
│   │   └── 10.4.5 — Function Cost and Parallel Safety
│   │
│   └── Lesson 10.5 — Stored Procedures
│       ├── 10.5.1 — Procedures versus Functions
│       ├── 10.5.2 — CREATE PROCEDURE Syntax
│       ├── 10.5.3 — Procedure Parameters and CALL
│       ├── 10.5.4 — Procedure Transaction Control Restrictions
│       └── 10.5.5 — Server-Side Business Workflows
│
├── 11. PL/pgSQL, Triggers and Database Automation
│   │
│   ├── Lesson 11.1 — PL/pgSQL Programming Fundamentals
│   │   ├── 11.1.1 — PostgreSQL Procedural Languages
│   │   ├── 11.1.2 — DECLARE, BEGIN and END Blocks
│   │   ├── 11.1.3 — Variables, Constants and Assignments
│   │   ├── 11.1.4 — %TYPE, %ROWTYPE and Record Variables
│   │   └── 11.1.5 — Executing SQL and Returning Results
│   │
│   ├── Lesson 11.2 — Control Flow and Exception Handling
│   │   ├── 11.2.1 — IF, ELSIF and ELSE
│   │   ├── 11.2.2 — Procedural CASE Statements
│   │   ├── 11.2.3 — LOOP, WHILE and FOR
│   │   ├── 11.2.4 — EXIT and CONTINUE
│   │   └── 11.2.5 — Exceptions, SQLSTATE and RAISE
│   │
│   ├── Lesson 11.3 — Dynamic SQL and Cursor Processing
│   │   ├── 11.3.1 — Dynamic SQL with EXECUTE
│   │   ├── 11.3.2 — Parameter Binding with USING
│   │   ├── 11.3.3 — Safe Identifier and Literal Formatting
│   │   ├── 11.3.4 — Cursors and Row-by-Row Processing
│   │   └── 11.3.5 — Set-Based SQL versus Procedural Loops
│   │
│   ├── Lesson 11.4 — PostgreSQL Triggers
│   │   ├── 11.4.1 — Trigger Functions and Trigger Events
│   │   ├── 11.4.2 — BEFORE, AFTER and INSTEAD OF Triggers
│   │   ├── 11.4.3 — Row-Level and Statement-Level Triggers
│   │   ├── 11.4.4 — OLD, NEW and Trigger Context Variables
│   │   └── 11.4.5 — Creating, Enabling and Removing Triggers
│   │
│   └── Lesson 11.5 — Automated Database Workflows
│       ├── 11.5.1 — Audit Trail and Change History Triggers
│       ├── 11.5.2 — Constraint Triggers and Deferred Validation
│       ├── 11.5.3 — Transition Tables and Batch Change Processing
│       ├── 11.5.4 — DDL Event Triggers
│       └── 11.5.5 — Trigger Recursion, Side Effects and Testing
│
├── 12. Advanced Data Types, JSON and Search
│   │
│   ├── Lesson 12.1 — PostgreSQL Arrays
│   │   ├── 12.1.1 — Array Data Representation
│   │   ├── 12.1.2 — Array Construction and Subscripts
│   │   ├── 12.1.3 — Array Operators and Functions
│   │   ├── 12.1.4 — Expanding Arrays with UNNEST
│   │   └── 12.1.5 — Array Aggregation and Modeling Trade-Offs
│   │
│   ├── Lesson 12.2 — JSON and JSONB Fundamentals
│   │   ├── 12.2.1 — Semi-Structured Document Data
│   │   ├── 12.2.2 — JSON versus JSONB Storage
│   │   ├── 12.2.3 — JSON Object and Array Construction
│   │   ├── 12.2.4 — Extracting Nested JSON Values
│   │   └── 12.2.5 — Converting Relational Data to JSON
│   │
│   ├── Lesson 12.3 — Advanced JSONB Processing
│   │   ├── 12.3.1 — JSONB Containment and Existence Operators
│   │   ├── 12.3.2 — Updating and Removing JSONB Elements
│   │   ├── 12.3.3 — JSON Path Expressions
│   │   ├── 12.3.4 — Expanding JSON Objects and Arrays into Rows
│   │   └── 12.3.5 — Hybrid Relational-Document Data Modeling
│   │
│   ├── Lesson 12.4 — PostgreSQL Full-Text Search
│   │   ├── 12.4.1 — Tokenization, Dictionaries and Lexemes
│   │   ├── 12.4.2 — TSVECTOR and TSQUERY
│   │   ├── 12.4.3 — Search Matching and Text Search Configuration
│   │   ├── 12.4.4 — Ranking and Highlighting Search Results
│   │   └── 12.4.5 — Weighted Documents and Search Indexes
│   │
│   └── Lesson 12.5 — Advanced Collection and Similarity Queries
│       ├── 12.5.1 — RANGE and MULTIRANGE Data Types
│       ├── 12.5.2 — Range Containment, Intersection and Adjacency
│       ├── 12.5.3 — Set-Returning Functions and generate_series
│       ├── 12.5.4 — Trigram-Based Text Similarity with pg_trgm
│       └── 12.5.5 — Selecting Exact, Pattern and Similarity Search
│
├── 13. PostgreSQL Storage Architecture and Internals
│   │
│   ├── Lesson 13.1 — Physical Database Storage
│   │   ├── 13.1.1 — PostgreSQL Data Directory Layout
│   │   ├── 13.1.2 — Database and Relation Files
│   │   ├── 13.1.3 — Relation File Segments and Forks
│   │   ├── 13.1.4 — Tablespaces and Physical Storage Locations
│   │   └── 13.1.5 — Database Object Identifiers and File Mapping
│   │
│   ├── Lesson 13.2 — Heap Pages and Row Storage
│   │   ├── 13.2.1 — Heap Table Organization
│   │   ├── 13.2.2 — Database Pages and Page Headers
│   │   ├── 13.2.3 — Line Pointers and Tuple Layout
│   │   ├── 13.2.4 — CTID and Physical Tuple Identification
│   │   └── 13.2.5 — Free Space Map and Visibility Map
│   │
│   ├── Lesson 13.3 — Large Values and TOAST
│   │   ├── 13.3.1 — Fixed-Length and Variable-Length Values
│   │   ├── 13.3.2 — Tuple Size and Page Capacity Constraints
│   │   ├── 13.3.3 — TOAST Compression and Out-of-Line Storage
│   │   ├── 13.3.4 — Column Storage Strategies
│   │   └── 13.3.5 — Large Object Storage and Design Trade-Offs
│   │
│   ├── Lesson 13.4 — Memory and Buffer Management
│   │   ├── 13.4.1 — Shared Memory and Shared Buffers
│   │   ├── 13.4.2 — Buffer Hits, Misses and Disk Reads
│   │   ├── 13.4.3 — Operating System Page Cache
│   │   ├── 13.4.4 — work_mem and Per-Operation Memory
│   │   └── 13.4.5 — Dirty Pages and Background Writing
│   │
│   └── Lesson 13.5 — Write-Ahead Logging and Crash Recovery
│       ├── 13.5.1 — Write-Ahead Logging Principle
│       ├── 13.5.2 — WAL Records, Segments and Log Sequence Numbers
│       ├── 13.5.3 — Commit Durability and WAL Flushing
│       ├── 13.5.4 — Checkpoints and Recovery Starting Points
│       └── 13.5.5 — WAL Replay and Crash Recovery
│
├── 14. MVCC, Transactions and Concurrency Control
│   │
│   ├── Lesson 14.1 — Multi-Version Concurrency Control
│   │   ├── 14.1.1 — Concurrent Readers and Writers
│   │   ├── 14.1.2 — Tuple Versions and Transaction IDs
│   │   ├── 14.1.3 — xmin, xmax and Tuple Visibility
│   │   ├── 14.1.4 — Transaction Snapshots
│   │   └── 14.1.5 — Dead Tuples and Version Reclamation
│   │
│   ├── Lesson 14.2 — Transaction Isolation Levels
│   │   ├── 14.2.1 — Dirty Reads and Non-Repeatable Reads
│   │   ├── 14.2.2 — Phantom Reads and Serialization Anomalies
│   │   ├── 14.2.3 — READ COMMITTED Isolation
│   │   ├── 14.2.4 — REPEATABLE READ and Snapshot Isolation
│   │   └── 14.2.5 — SERIALIZABLE Isolation and SSI
│   │
│   ├── Lesson 14.3 — PostgreSQL Locking Architecture
│   │   ├── 14.3.1 — Table-Level Lock Modes
│   │   ├── 14.3.2 — Lock Compatibility and Conflicts
│   │   ├── 14.3.3 — Row-Level Locks
│   │   ├── 14.3.4 — SELECT FOR UPDATE and Related Locking Clauses
│   │   └── 14.3.5 — Advisory Locks and Application Coordination
│   │
│   ├── Lesson 14.4 — Lock Contention and Deadlocks
│   │   ├── 14.4.1 — Blocking Transactions and Lock Waits
│   │   ├── 14.4.2 — Deadlock Formation and Detection
│   │   ├── 14.4.3 — Inspecting Locks with pg_locks
│   │   ├── 14.4.4 — Identifying Blockers with pg_blocking_pids
│   │   └── 14.4.5 — Lock Timeouts and Deadlock Prevention
│   │
│   └── Lesson 14.5 — Designing Concurrent Database Workflows
│       ├── 14.5.1 — Lost Updates and Write Skew
│       ├── 14.5.2 — Optimistic and Pessimistic Concurrency
│       ├── 14.5.3 — NOWAIT and SKIP LOCKED
│       ├── 14.5.4 — Serialization Failure and Transaction Retries
│       └── 14.5.5 — Long-Running Transactions and Idle Transactions
│
├── 15. PostgreSQL Indexing and Access Methods
│   │
│   ├── Lesson 15.1 — Index Fundamentals
│   │   ├── 15.1.1 — Sequential Searches and Indexed Access
│   │   ├── 15.1.2 — Index Keys and Tuple References
│   │   ├── 15.1.3 — CREATE INDEX and DROP INDEX
│   │   ├── 15.1.4 — Index Selectivity and Cardinality
│   │   └── 15.1.5 — Index Storage and Write Amplification
│   │
│   ├── Lesson 15.2 — B-Tree and Hash Indexes
│   │   ├── 15.2.1 — B-Tree Structure and Page Organization
│   │   ├── 15.2.2 — Equality and Range Search
│   │   ├── 15.2.3 — B-Tree Ordering and Sorted Retrieval
│   │   ├── 15.2.4 — Unique Indexes and Constraint Enforcement
│   │   └── 15.2.5 — Hash Index Structure and Equality Queries
│   │
│   ├── Lesson 15.3 — Specialized Index Access Methods
│   │   ├── 15.3.1 — GIN Inverted Indexes
│   │   ├── 15.3.2 — GiST Generalized Search Trees
│   │   ├── 15.3.3 — SP-GiST Space-Partitioned Search Trees
│   │   ├── 15.3.4 — BRIN Block Range Indexes
│   │   └── 15.3.5 — Operator Classes and Access Method Selection
│   │
│   ├── Lesson 15.4 — Advanced Index Design
│   │   ├── 15.4.1 — Multicolumn Indexes and Column Ordering
│   │   ├── 15.4.2 — Partial Indexes and Predicate Matching
│   │   ├── 15.4.3 — Expression Indexes
│   │   ├── 15.4.4 — Covering Indexes with INCLUDE
│   │   └── 15.4.5 — Index-Only Scans and Heap Visibility
│   │
│   └── Lesson 15.5 — Index Lifecycle and Maintenance
│       ├── 15.5.1 — Concurrent Index Creation
│       ├── 15.5.2 — Index Bloat and Page Splits
│       ├── 15.5.3 — REINDEX and Concurrent Reindexing
│       ├── 15.5.4 — Index Usage Statistics
│       └── 15.5.5 — Detecting Redundant and Unused Indexes
│
├── 16. Query Execution, Optimization and Performance Tuning
│   │
│   ├── Lesson 16.1 — PostgreSQL Query Processing Pipeline
│   │   ├── 16.1.1 — SQL Parsing and Syntax Trees
│   │   ├── 16.1.2 — Semantic Analysis and Query Transformation
│   │   ├── 16.1.3 — Query Rewrite Rules
│   │   ├── 16.1.4 — Query Planning and Cost Estimation
│   │   └── 16.1.5 — Execution Nodes and Result Production
│   │
│   ├── Lesson 16.2 — Reading Query Execution Plans
│   │   ├── 16.2.1 — EXPLAIN Output Structure
│   │   ├── 16.2.2 — Startup Cost and Total Cost
│   │   ├── 16.2.3 — Estimated Rows and Row Width
│   │   ├── 16.2.4 — EXPLAIN ANALYZE and Actual Execution
│   │   └── 16.2.5 — BUFFERS, Loops and Execution Timing
│   │
│   ├── Lesson 16.3 — Scan, Join and Aggregation Strategies
│   │   ├── 16.3.1 — Sequential and Index Scans
│   │   ├── 16.3.2 — Bitmap Index and Bitmap Heap Scans
│   │   ├── 16.3.3 — Nested Loop Joins
│   │   ├── 16.3.4 — Hash Joins and Merge Joins
│   │   └── 16.3.5 — Sort, HashAggregate and GroupAggregate Nodes
│   │
│   ├── Lesson 16.4 — Query Planner Statistics
│   │   ├── 16.4.1 — Cardinality Estimation
│   │   ├── 16.4.2 — Histograms and Most Common Values
│   │   ├── 16.4.3 — Column Correlation and Distinct Values
│   │   ├── 16.4.4 — Extended Statistics and Column Dependencies
│   │   └── 16.4.5 — Statistics Targets and Estimation Errors
│   │
│   └── Lesson 16.5 — Practical Query Optimization
│       ├── 16.5.1 — Index-Friendly Predicates
│       ├── 16.5.2 — Query Rewriting and Redundant Work
│       ├── 16.5.3 — Join Ordering and Planner Search
│       ├── 16.5.4 — Parallel Query Execution and Worker Limits
│       └── 16.5.5 — Prepared Plans, JIT and Performance Validation
│
├── 17. Vacuum, Autovacuum and Database Maintenance
│   │
│   ├── Lesson 17.1 — Dead Tuples and Heap Maintenance
│   │   ├── 17.1.1 — Tuple Version Accumulation
│   │   ├── 17.1.2 — Visibility Horizons and Old Snapshots
│   │   ├── 17.1.3 — Heap-Only Tuple Updates
│   │   ├── 17.1.4 — Page Pruning
│   │   └── 17.1.5 — Fillfactor and Update-Heavy Tables
│   │
│   ├── Lesson 17.2 — Manual Vacuum Operations
│   │   ├── 17.2.1 — VACUUM Mechanism
│   │   ├── 17.2.2 — Reclaiming Space for Reuse
│   │   ├── 17.2.3 — VACUUM ANALYZE
│   │   ├── 17.2.4 — VACUUM FULL and Table Rewriting
│   │   └── 17.2.5 — Monitoring Vacuum Progress
│   │
│   ├── Lesson 17.3 — Autovacuum Architecture
│   │   ├── 17.3.1 — Autovacuum Launcher and Workers
│   │   ├── 17.3.2 — Vacuum Thresholds and Scale Factors
│   │   ├── 17.3.3 — Autoanalyze Trigger Conditions
│   │   ├── 17.3.4 — Per-Table Autovacuum Configuration
│   │   └── 17.3.5 — Cost-Based Throttling and Worker Capacity
│   │
│   ├── Lesson 17.4 — Transaction ID Wraparound Prevention
│   │   ├── 17.4.1 — Transaction ID Lifecycle
│   │   ├── 17.4.2 — Transaction ID Wraparound
│   │   ├── 17.4.3 — Tuple Freezing and Frozen Transaction Horizons
│   │   ├── 17.4.4 — Multixact IDs and Their Maintenance
│   │   └── 17.4.5 — Monitoring Age and Preventing Wraparound
│   │
│   └── Lesson 17.5 — Database Bloat and Storage Maintenance
│       ├── 17.5.1 — Table, Index and TOAST Size Inspection
│       ├── 17.5.2 — Estimating Table and Index Bloat
│       ├── 17.5.3 — Table Reorganization with CLUSTER
│       ├── 17.5.4 — Online Maintenance Strategies and pg_repack
│       └── 17.5.5 — Maintenance Scheduling and Capacity Planning
│
├── 18. Roles, Permissions and PostgreSQL Security
│   │
│   ├── Lesson 18.1 — PostgreSQL Identity and Roles
│   │   ├── 18.1.1 — Roles and Login Roles
│   │   ├── 18.1.2 — Creating and Managing Roles
│   │   ├── 18.1.3 — Role Attributes and Superuser Privileges
│   │   ├── 18.1.4 — Role Membership and Privilege Inheritance
│   │   └── 18.1.5 — Object Ownership and Role Switching
│   │
│   ├── Lesson 18.2 — Database Access Control
│   │   ├── 18.2.1 — Database, Schema and Object Privileges
│   │   ├── 18.2.2 — GRANT and REVOKE
│   │   ├── 18.2.3 — Default Privileges
│   │   ├── 18.2.4 — Column-Level and Function Execution Privileges
│   │   └── 18.2.5 — Least-Privilege Role Design
│   │
│   ├── Lesson 18.3 — Client Authentication
│   │   ├── 18.3.1 — pg_hba.conf Rule Structure
│   │   ├── 18.3.2 — Authentication Rule Matching
│   │   ├── 18.3.3 — SCRAM Authentication and Password Storage
│   │   ├── 18.3.4 — Peer and External Authentication Methods
│   │   └── 18.3.5 — pg_ident.conf and Authentication Diagnostics
│   │
│   ├── Lesson 18.4 — Row-Level Security
│   │   ├── 18.4.1 — Row-Level Security Fundamentals
│   │   ├── 18.4.2 — Enabling Row-Level Security
│   │   ├── 18.4.3 — USING and WITH CHECK Policies
│   │   ├── 18.4.4 — Permissive and Restrictive Policies
│   │   └── 18.4.5 — Role Bypass, Ownership and Tenant Isolation
│   │
│   └── Lesson 18.5 — Production Database Security
│       ├── 18.5.1 — TLS Connections and Certificate Verification
│       ├── 18.5.2 — Network Access Restrictions
│       ├── 18.5.3 — SQL Injection Prevention and Search Path Safety
│       ├── 18.5.4 — Database Auditing and Sensitive Data Protection
│       └── 18.5.5 — Security Updates and Configuration Hardening
│
├── 19. Table Partitioning and Database Scalability
│   │
│   ├── Lesson 19.1 — Large Table Management
│   │   ├── 19.1.1 — Challenges of Growing Tables
│   │   ├── 19.1.2 — Horizontal Data Partitioning
│   │   ├── 19.1.3 — Partition Keys and Data Distribution
│   │   ├── 19.1.4 — PostgreSQL Declarative Partitioning
│   │   └── 19.1.5 — Partitioning versus Traditional Indexing
│   │
│   ├── Lesson 19.2 — Partitioning Strategies
│   │   ├── 19.2.1 — Range Partitioning
│   │   ├── 19.2.2 — List Partitioning
│   │   ├── 19.2.3 — Hash Partitioning
│   │   ├── 19.2.4 — Default Partitions and Subpartitioning
│   │   └── 19.2.5 — Selecting Appropriate Partition Keys
│   │
│   ├── Lesson 19.3 — Partitioned Table Administration
│   │   ├── 19.3.1 — Creating Partitioned Tables
│   │   ├── 19.3.2 — Attaching and Detaching Partitions
│   │   ├── 19.3.3 — Partitioned Indexes and Constraint Limitations
│   │   ├── 19.3.4 — Row Routing and Partition Key Updates
│   │   └── 19.3.5 — Partition Retention and Lifecycle Management
│   │
│   ├── Lesson 19.4 — Partitioned Query Performance
│   │   ├── 19.4.1 — Plan-Time Partition Pruning
│   │   ├── 19.4.2 — Execution-Time Partition Pruning
│   │   ├── 19.4.3 — Partition-Wise Joins
│   │   ├── 19.4.4 — Partition-Wise Aggregation
│   │   └── 19.4.5 — Partition Count and Planning Overhead
│   │
│   └── Lesson 19.5 — Scaling PostgreSQL Workloads
│       ├── 19.5.1 — Vertical and Horizontal Scaling
│       ├── 19.5.2 — Read Scaling with Replicas
│       ├── 19.5.3 — Sharding and Distributed Data Placement
│       ├── 19.5.4 — Distributed PostgreSQL Extensions
│       └── 19.5.5 — Cross-Shard Queries and Consistency Trade-Offs
│
├── 20. Database Backup, Restore and Disaster Recovery
│   │
│   ├── Lesson 20.1 — PostgreSQL Backup Fundamentals
│   │   ├── 20.1.1 — Database Failure and Data Loss Scenarios
│   │   ├── 20.1.2 — Logical versus Physical Backups
│   │   ├── 20.1.3 — Full and Incremental Backup Concepts
│   │   ├── 20.1.4 — Recovery Point and Recovery Time Objectives
│   │   └── 20.1.5 — Backup Consistency and Retention Policies
│   │
│   ├── Lesson 20.2 — Logical Backups with pg_dump
│   │   ├── 20.2.1 — Database Export with pg_dump
│   │   ├── 20.2.2 — Plain, Custom, Directory and Tar Formats
│   │   ├── 20.2.3 — Schema-Only and Data-Only Backups
│   │   ├── 20.2.4 — Selective Object and Parallel Backups
│   │   └── 20.2.5 — Cluster Globals and pg_dumpall
│   │
│   ├── Lesson 20.3 — Logical Database Restoration
│   │   ├── 20.3.1 — Restoring Plain SQL Backups with psql
│   │   ├── 20.3.2 — Archive Restoration with pg_restore
│   │   ├── 20.3.3 — Selective and Parallel Restoration
│   │   ├── 20.3.4 — Restoring Roles, Ownership and Privileges
│   │   └── 20.3.5 — Validating Restored Database Objects and Data
│   │
│   ├── Lesson 20.4 — Physical Backups and WAL Archiving
│   │   ├── 20.4.1 — Physical Base Backups with pg_basebackup
│   │   ├── 20.4.2 — Consistent Backups of Running Servers
│   │   ├── 20.4.3 — Continuous WAL Archiving
│   │   ├── 20.4.4 — Archive Commands and Backup Manifests
│   │   └── 20.4.5 — Backup Verification and Incremental Backup Chains
│   │
│   └── Lesson 20.5 — Point-in-Time Recovery
│       ├── 20.5.1 — Base Backup and Archived WAL Relationships
│       ├── 20.5.2 — Recovery Targets and Restore Configuration
│       ├── 20.5.3 — Recovery Timelines and Timeline History
│       ├── 20.5.4 — Recovering to a Specific Time or Transaction
│       └── 20.5.5 — Disaster Recovery Testing and Restore Runbooks
│
├── 21. PostgreSQL Replication and Change Data Capture
│   │
│   ├── Lesson 21.1 — Database Replication Fundamentals
│   │   ├── 21.1.1 — Primary and Replica Database Systems
│   │   ├── 21.1.2 — Physical versus Logical Replication
│   │   ├── 21.1.3 — Synchronous and Asynchronous Replication
│   │   ├── 21.1.4 — Replication Lag and Data Visibility
│   │   └── 21.1.5 — Replication and Durability Trade-Offs
│   │
│   ├── Lesson 21.2 — Physical Streaming Replication
│   │   ├── 21.2.1 — WAL Sender and WAL Receiver Processes
│   │   ├── 21.2.2 — Replication Roles and Authentication
│   │   ├── 21.2.3 — Initializing Standby Servers
│   │   ├── 21.2.4 — Streaming WAL and Replay
│   │   └── 21.2.5 — Hot Standby and Read-Only Connections
│   │
│   ├── Lesson 21.3 — Replication Slots and Standby Management
│   │   ├── 21.3.1 — WAL Retention Requirements
│   │   ├── 21.3.2 — Physical Replication Slots
│   │   ├── 21.3.3 — Synchronous Standby Configuration
│   │   ├── 21.3.4 — Hot Standby Conflicts and Feedback
│   │   └── 21.3.5 — Monitoring Slot Lag and WAL Growth
│   │
│   ├── Lesson 21.4 — Logical Replication
│   │   ├── 21.4.1 — Logical Replication Architecture
│   │   ├── 21.4.2 — Publications and Subscriptions
│   │   ├── 21.4.3 — Initial Table Synchronization
│   │   ├── 21.4.4 — Replica Identity and Data Change Application
│   │   └── 21.4.5 — Schema Compatibility and Replication Conflicts
│   │
│   └── Lesson 21.5 — Logical Decoding and Change Data Capture
│       ├── 21.5.1 — Converting WAL Records into Logical Changes
│       ├── 21.5.2 — Logical Replication Slots and Output Plugins
│       ├── 21.5.3 — INSERT, UPDATE and DELETE Change Events
│       ├── 21.5.4 — CDC Consumers, Checkpoints and Event Ordering
│       └── 21.5.5 — Change Stream Reliability and Duplicate Handling
│
├── 22. High Availability and Database Infrastructure
│   │
│   ├── Lesson 22.1 — High Availability Fundamentals
│   │   ├── 22.1.1 — Availability and Single Points of Failure
│   │   ├── 22.1.2 — Standby Topologies
│   │   ├── 22.1.3 — Failure Domains and Quorum
│   │   ├── 22.1.4 — Split-Brain Risks and Fencing
│   │   └── 22.1.5 — High Availability versus Disaster Recovery
│   │
│   ├── Lesson 22.2 — Failover and Switchover
│   │   ├── 22.2.1 — Planned Switchover versus Unplanned Failover
│   │   ├── 22.2.2 — Primary Failure Detection
│   │   ├── 22.2.3 — Standby Promotion
│   │   ├── 22.2.4 — Rejoining Former Primaries with pg_rewind
│   │   └── 22.2.5 — Failover Validation and Data Loss Assessment
│   │
│   ├── Lesson 22.3 — Automated High Availability Platforms
│   │   ├── 22.3.1 — High Availability Orchestration
│   │   ├── 22.3.2 — Patroni Architecture
│   │   ├── 22.3.3 — Distributed Configuration Stores and Leader Locks
│   │   ├── 22.3.4 — Health Checks and Automatic Promotion
│   │   └── 22.3.5 — Evaluating High Availability Tooling
│   │
│   ├── Lesson 22.4 — Connection Pooling and Traffic Routing
│   │   ├── 22.4.1 — PostgreSQL Connection Process Overhead
│   │   ├── 22.4.2 — PgBouncer Architecture
│   │   ├── 22.4.3 — Session, Transaction and Statement Pooling
│   │   ├── 22.4.4 — Pool Sizing and Session Feature Compatibility
│   │   └── 22.4.5 — Read-Write Routing and Replica Consistency
│   │
│   └── Lesson 22.5 — PostgreSQL Deployment Infrastructure
│       ├── 22.5.1 — Self-Managed versus Managed PostgreSQL
│       ├── 22.5.2 — PostgreSQL on Virtual Machines and Containers
│       ├── 22.5.3 — Persistent Volumes and Storage Performance
│       ├── 22.5.4 — Cloud Database Availability Architectures
│       └── 22.5.5 — Infrastructure Configuration and Recovery Testing
│
├── 23. Monitoring, Configuration and Operational Troubleshooting
│   │
│   ├── Lesson 23.1 — PostgreSQL Server Configuration
│   │   ├── 23.1.1 — postgresql.conf and Configuration Parameters
│   │   ├── 23.1.2 — Configuration Precedence and ALTER SYSTEM
│   │   ├── 23.1.3 — Session, Role and Database-Level Settings
│   │   ├── 23.1.4 — Reloadable versus Restart-Required Settings
│   │   └── 23.1.5 — Inspecting Configuration with pg_settings
│   │
│   ├── Lesson 23.2 — PostgreSQL Statistics and Monitoring Views
│   │   ├── 23.2.1 — PostgreSQL Cumulative Statistics
│   │   ├── 23.2.2 — Active Sessions with pg_stat_activity
│   │   ├── 23.2.3 — Database, Table and Index Statistics
│   │   ├── 23.2.4 — I/O, WAL and Replication Statistics
│   │   └── 23.2.5 — Progress Views and Wait Events
│   │
│   ├── Lesson 23.3 — Query Monitoring and Database Logging
│   │   ├── 23.3.1 — PostgreSQL Logging Configuration
│   │   ├── 23.3.2 — Slow Query Logging
│   │   ├── 23.3.3 — Query Statistics with pg_stat_statements
│   │   ├── 23.3.4 — Execution Plan Logging with auto_explain
│   │   └── 23.3.5 — Log Analysis and Sensitive Data Redaction
│   │
│   ├── Lesson 23.4 — Database Resource and Capacity Management
│   │   ├── 23.4.1 — Memory Configuration and Connection Limits
│   │   ├── 23.4.2 — Disk I/O and Temporary File Usage
│   │   ├── 23.4.3 — WAL, Checkpoint and Background Writer Tuning
│   │   ├── 23.4.4 — Workload Benchmarking with pgbench
│   │   └── 23.4.5 — Throughput, Latency and Capacity Forecasting
│   │
│   └── Lesson 23.5 — Production Database Troubleshooting
│       ├── 23.5.1 — Diagnosing Slow Queries and CPU Saturation
│       ├── 23.5.2 — Connection Exhaustion and Memory Pressure
│       ├── 23.5.3 — Lock Contention and Transaction Backlogs
│       ├── 23.5.4 — WAL Accumulation, Disk Exhaustion and Replica Lag
│       └── 23.5.5 — Incident Investigation and Root Cause Analysis
│
├── 24. PostgreSQL Application Integration and Database Engineering
│   │
│   ├── Lesson 24.1 — Application Database Connectivity
│   │   ├── 24.1.1 — PostgreSQL Wire Protocol Fundamentals
│   │   ├── 24.1.2 — Database Drivers and Client Libraries
│   │   ├── 24.1.3 — Simple and Extended Query Protocols
│   │   ├── 24.1.4 — Parameterized Queries and Prepared Statements
│   │   └── 24.1.5 — Connection Lifecycle and Error Handling
│   │
│   ├── Lesson 24.2 — Application Data Access Patterns
│   │   ├── 24.2.1 — Direct SQL and Object-Relational Mapping
│   │   ├── 24.2.2 — Mapping Relational Results into Application Objects
│   │   ├── 24.2.3 — N+1 Query Problems and Batch Loading
│   │   ├── 24.2.4 — Offset and Keyset Pagination
│   │   └── 24.2.5 — Query Cancellation, Timeouts and Resource Cleanup
│   │
│   ├── Lesson 24.3 — Reliable Application Transactions
│   │   ├── 24.3.1 — Application-Level Transaction Boundaries
│   │   ├── 24.3.2 — Atomic Business Operations
│   │   ├── 24.3.3 — Idempotency Keys and Safe Retries
│   │   ├── 24.3.4 — Prepared Transactions and Two-Phase Commit
│   │   └── 24.3.5 — Transactional Outbox and Reliable Event Delivery
│   │
│   ├── Lesson 24.4 — Data Import, Export and Bulk Processing
│   │   ├── 24.4.1 — Server-Side COPY and Client-Side \copy
│   │   ├── 24.4.2 — CSV Formats, Delimiters and NULL Handling
│   │   ├── 24.4.3 — Binary COPY and Bulk Data Transfer
│   │   ├── 24.4.4 — Staging Tables and Data Validation
│   │   └── 24.4.5 — Batch Processing and Bulk Loading Performance
│   │
│   └── Lesson 24.5 — PostgreSQL Event-Driven Applications
│       ├── 24.5.1 — Database Notifications with LISTEN and NOTIFY
│       ├── 24.5.2 — Notification Channels and Transaction Boundaries
│       ├── 24.5.3 — Database-Backed Job Queues
│       ├── 24.5.4 — Concurrent Workers and Job Claiming
│       └── 24.5.5 — Delivery Guarantees and Failed Job Recovery
│
├── 25. Database Migrations, Extensions and Specialized Workloads
│   │
│   ├── Lesson 25.1 — PostgreSQL Schema Migration Engineering
│   │   ├── 25.1.1 — Version-Controlled Database Migrations
│   │   ├── 25.1.2 — Migration History and Dependency Ordering
│   │   ├── 25.1.3 — Transactional DDL and Locking Considerations
│   │   ├── 25.1.4 — Expand-Contract and Online Schema Migration
│   │   └── 25.1.5 — Backfills, Validation and Rollback Strategies
│   │
│   ├── Lesson 25.2 — PostgreSQL Version Upgrades
│   │   ├── 25.2.1 — Major and Minor Version Upgrades
│   │   ├── 25.2.2 — Upgrade Compatibility Assessment
│   │   ├── 25.2.3 — Dump-and-Restore Upgrades
│   │   ├── 25.2.4 — In-Place Upgrades with pg_upgrade
│   │   └── 25.2.5 — Logical Replication Upgrades and Cutover Planning
│   │
│   ├── Lesson 25.3 — PostgreSQL Extension Architecture
│   │   ├── 25.3.1 — Extensions and Extensible Database Objects
│   │   ├── 25.3.2 — Installed and Available Extensions
│   │   ├── 25.3.3 — CREATE EXTENSION and ALTER EXTENSION
│   │   ├── 25.3.4 — Foreign Data Wrappers and postgres_fdw
│   │   └── 25.3.5 — Extension Dependencies, Permissions and Upgrades
│   │
│   ├── Lesson 25.4 — Specialized PostgreSQL Extensions
│   │   ├── 25.4.1 — PostGIS and Spatial Data Processing
│   │   ├── 25.4.2 — pgvector and Vector Similarity Search
│   │   ├── 25.4.3 — HNSW and IVFFlat Vector Indexes
│   │   ├── 25.4.4 — Time-Series Workloads and TimescaleDB
│   │   └── 25.4.5 — Scheduled Database Tasks with pg_cron
│   │
│   └── Lesson 25.5 — Database Testing and Deployment Quality
│       ├── 25.5.1 — Reproducible Database Test Environments
│       ├── 25.5.2 — Testing Constraints, Functions and Triggers
│       ├── 25.5.3 — Concurrency and Transaction Isolation Testing
│       ├── 25.5.4 — Migration and Performance Regression Testing
│       └── 25.5.5 — Database Deployment and Release Validation
│
└── 26. End-to-End PostgreSQL Engineering Projects
    │
    ├── Lesson 26.1 — Transactional E-Commerce Database
    │   ├── 26.1.1 — Product, Customer and Order Data Modeling
    │   ├── 26.1.2 — Inventory and Pricing Constraints
    │   ├── 26.1.3 — Atomic Order and Inventory Transactions
    │   ├── 26.1.4 — Order History and Reporting Queries
    │   └── 26.1.5 — Index Design and Concurrent Checkout Testing
    │
    ├── Lesson 26.2 — Multi-Tenant SaaS Database
    │   ├── 26.2.1 — Tenant-Aware Database Schema
    │   ├── 26.2.2 — User Roles and Tenant Membership
    │   ├── 26.2.3 — Tenant Isolation with Row-Level Security
    │   ├── 26.2.4 — Tenant-Specific Queries and Composite Indexes
    │   └── 26.2.5 — Cross-Tenant Access and Security Validation
    │
    ├── Lesson 26.3 — Analytical Reporting Database
    │   ├── 26.3.1 — Fact Tables and Dimension Tables
    │   ├── 26.3.2 — Loading and Transforming Operational Data
    │   ├── 26.3.3 — Analytical Aggregations and Window Functions
    │   ├── 26.3.4 — Partitioning and Materialized Reporting Views
    │   └── 26.3.5 — Report Performance and Data Quality Verification
    │
    ├── Lesson 26.4 — Search and Document Management Database
    │   ├── 26.4.1 — Relational Document Metadata and JSONB Content
    │   ├── 26.4.2 — Full-Text Search and Search Ranking
    │   ├── 26.4.3 — Trigram Similarity and Fuzzy Matching
    │   ├── 26.4.4 — Vector Search and Hybrid Retrieval
    │   └── 26.4.5 — Search Accuracy, Latency and Index Validation
    │
    └── Lesson 26.5 — Production PostgreSQL Infrastructure
        ├── 26.5.1 — Server Provisioning and Secure Configuration
        ├── 26.5.2 — Primary-Replica Deployment and Connection Pooling
        ├── 26.5.3 — Backup Automation and Point-in-Time Recovery
        ├── 26.5.4 — Monitoring, Performance Testing and Failover Drills
        └── 26.5.5 — Production Readiness and Operational Documentation
```

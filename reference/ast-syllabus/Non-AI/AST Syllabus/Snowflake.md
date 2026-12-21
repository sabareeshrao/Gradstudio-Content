# Snowflake — Syllabus

**AST-style hierarchical knowledge tree | Beginner → Advanced**

- **Category:** Databases & Storage Systems
- **Sections:** 19
- **Lessons:** 95
- **Sublessons:** 475
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.
- Treat Snowflake as an independent curriculum.
- Advanced feature availability may depend on Snowflake edition, cloud provider and deployment region.

## Complete syllabus tree

```text
Snowflake
│
├── 01. Cloud Data Platform Foundations
│   │
│   ├── Lesson 1.1 — Introduction to Snowflake
│   │   ├── 1.1.1 — What Is Snowflake?
│   │   ├── 1.1.2 — Databases and Data Warehouses
│   │   ├── 1.1.3 — Traditional and Cloud Data Platforms
│   │   ├── 1.1.4 — Analytical and Transactional Workloads
│   │   └── 1.1.5 — Real-World Snowflake Use Cases
│   │
│   ├── Lesson 1.2 — Snowflake Architecture
│   │   ├── 1.2.1 — Centralized Data Storage
│   │   ├── 1.2.2 — Independent Compute Resources
│   │   ├── 1.2.3 — Cloud Services Layer
│   │   ├── 1.2.4 — Shared Data and Independent Workloads
│   │   └── 1.2.5 — End-to-End Query Execution Architecture
│   │
│   ├── Lesson 1.3 — Cloud Computing and Deployment
│   │   ├── 1.3.1 — Cloud Infrastructure Fundamentals
│   │   ├── 1.3.2 — Cloud Providers and Regions
│   │   ├── 1.3.3 — Organizations and Accounts
│   │   ├── 1.3.4 — Snowflake Editions and Feature Availability
│   │   └── 1.3.5 — Cloud Deployment Considerations
│   │
│   ├── Lesson 1.4 — Snowflake Object Hierarchy
│   │   ├── 1.4.1 — Account-Level Objects
│   │   ├── 1.4.2 — Databases and Schemas
│   │   ├── 1.4.3 — Tables and Views
│   │   ├── 1.4.4 — Warehouses and Roles
│   │   └── 1.4.5 — Object Relationships and Naming
│   │
│   └── Lesson 1.5 — Data Warehouse Fundamentals
│       ├── 1.5.1 — Operational and Analytical Data
│       ├── 1.5.2 — Extract, Transform and Load
│       ├── 1.5.3 — Extract, Load and Transform
│       ├── 1.5.4 — Data Lakes and Lakehouses
│       └── 1.5.5 — Snowflake in a Modern Data Architecture
│
├── 02. Account Setup and Development Environment
│   │
│   ├── Lesson 2.1 — Getting Started with Snowflake
│   │   ├── 2.1.1 — Creating a Snowflake Account
│   │   ├── 2.1.2 — Understanding Account Identifiers
│   │   ├── 2.1.3 — Signing In Securely
│   │   ├── 2.1.4 — Exploring Default Account Objects
│   │   └── 2.1.5 — Preparing a Practice Environment
│   │
│   ├── Lesson 2.2 — Snowsight Interface
│   │   ├── 2.2.1 — Navigating Snowsight
│   │   ├── 2.2.2 — SQL Worksheets and Workspaces
│   │   ├── 2.2.3 — Selecting Roles and Warehouses
│   │   ├── 2.2.4 — Exploring Databases and Objects
│   │   └── 2.2.5 — Executing and Viewing Query Results
│   │
│   ├── Lesson 2.3 — Session Context and SQL Execution
│   │   ├── 2.3.1 — Current User and Session
│   │   ├── 2.3.2 — Current and Secondary Roles
│   │   ├── 2.3.3 — Current Warehouse, Database and Schema
│   │   ├── 2.3.4 — Switching Session Context
│   │   └── 2.3.5 — Session Parameters and Variables
│   │
│   ├── Lesson 2.4 — Snowflake Developer Tools
│   │   ├── 2.4.1 — Snowflake CLI
│   │   ├── 2.4.2 — Connection Configuration
│   │   ├── 2.4.3 — Executing SQL from the Command Line
│   │   ├── 2.4.4 — JDBC, ODBC and Language Connectors
│   │   └── 2.4.5 — Diagnosing Connection Errors
│   │
│   └── Lesson 2.5 — Snowflake Metadata and Object Inspection
│       ├── 2.5.1 — SHOW Commands
│       ├── 2.5.2 — DESCRIBE Commands
│       ├── 2.5.3 — INFORMATION_SCHEMA
│       ├── 2.5.4 — ACCOUNT_USAGE Views
│       └── 2.5.5 — Discovering Object Definitions and Dependencies
│
├── 03. SQL and Relational Data Fundamentals
│   │
│   ├── Lesson 3.1 — Creating Databases and Tables
│   │   ├── 3.1.1 — CREATE DATABASE and CREATE SCHEMA
│   │   ├── 3.1.2 — CREATE TABLE
│   │   ├── 3.1.3 — Column Definitions and Constraints
│   │   ├── 3.1.4 — Qualified Object Names
│   │   └── 3.1.5 — ALTER, DROP and Object Management
│   │
│   ├── Lesson 3.2 — Snowflake Data Types
│   │   ├── 3.2.1 — NUMBER and Floating-Point Types
│   │   ├── 3.2.2 — VARCHAR and Binary Types
│   │   ├── 3.2.3 — Boolean Values
│   │   ├── 3.2.4 — Date, Time and Timestamp Types
│   │   └── 3.2.5 — Type Conversion and Casting
│   │
│   ├── Lesson 3.3 — Inserting and Retrieving Data
│   │   ├── 3.3.1 — INSERT INTO Statements
│   │   ├── 3.3.2 — SELECT Statements
│   │   ├── 3.3.3 — Selecting and Aliasing Columns
│   │   ├── 3.3.4 — Filtering Rows with WHERE
│   │   └── 3.3.5 — DISTINCT, ORDER BY and LIMIT
│   │
│   ├── Lesson 3.4 — Updating and Deleting Data
│   │   ├── 3.4.1 — UPDATE Statements
│   │   ├── 3.4.2 — DELETE Statements
│   │   ├── 3.4.3 — MERGE Statements
│   │   ├── 3.4.4 — TRUNCATE TABLE
│   │   └── 3.4.5 — Conditional and Safe Data Modification
│   │
│   └── Lesson 3.5 — SQL Transactions and Constraints
│       ├── 3.5.1 — Transaction Boundaries and ACID
│       ├── 3.5.2 — BEGIN, COMMIT and ROLLBACK
│       ├── 3.5.3 — Autocommit and DDL Behavior
│       ├── 3.5.4 — Constraint Enforcement Across Table Types
│       └── 3.5.5 — Transaction Isolation and Concurrent Changes
│
├── 04. Analytical SQL and Advanced Queries
│   │
│   ├── Lesson 4.1 — SQL Expressions and Functions
│   │   ├── 4.1.1 — Arithmetic and Comparison Expressions
│   │   ├── 4.1.2 — Logical Operators
│   │   ├── 4.1.3 — String and Numeric Functions
│   │   ├── 4.1.4 — Date and Time Functions
│   │   └── 4.1.5 — CASE, IFF and NULL Handling
│   │
│   ├── Lesson 4.2 — Aggregation and Grouping
│   │   ├── 4.2.1 — COUNT, SUM and AVG
│   │   ├── 4.2.2 — MIN and MAX
│   │   ├── 4.2.3 — GROUP BY and HAVING
│   │   ├── 4.2.4 — GROUPING SETS, ROLLUP and CUBE
│   │   └── 4.2.5 — Distinct and Approximate Aggregations
│   │
│   ├── Lesson 4.3 — Joins and Set Operations
│   │   ├── 4.3.1 — INNER JOIN
│   │   ├── 4.3.2 — LEFT, RIGHT and FULL OUTER JOIN
│   │   ├── 4.3.3 — CROSS JOIN and Self-Joins
│   │   ├── 4.3.4 — ASOF JOIN for Time-Oriented Data
│   │   └── 4.3.5 — UNION, INTERSECT and EXCEPT
│   │
│   ├── Lesson 4.4 — Subqueries and Common Table Expressions
│   │   ├── 4.4.1 — Scalar and Multi-Row Subqueries
│   │   ├── 4.4.2 — Correlated Subqueries
│   │   ├── 4.4.3 — EXISTS and NOT EXISTS
│   │   ├── 4.4.4 — Common Table Expressions
│   │   └── 4.4.5 — Recursive CTEs
│   │
│   └── Lesson 4.5 — Window Functions and Analytical Patterns
│       ├── 4.5.1 — PARTITION BY and ORDER BY
│       ├── 4.5.2 — ROW_NUMBER, RANK and DENSE_RANK
│       ├── 4.5.3 — LAG and LEAD
│       ├── 4.5.4 — Window Frames and Running Aggregations
│       └── 4.5.5 — QUALIFY and Top-N Analytics
│
├── 05. Storage Architecture and Database Objects
│   │
│   ├── Lesson 5.1 — Micro-Partition Storage
│   │   ├── 5.1.1 — Automatic Micro-Partitioning
│   │   ├── 5.1.2 — Columnar Data Storage
│   │   ├── 5.1.3 — Data Compression
│   │   ├── 5.1.4 — Micro-Partition Metadata
│   │   └── 5.1.5 — Micro-Partition Pruning
│   │
│   ├── Lesson 5.2 — Permanent, Transient and Temporary Tables
│   │   ├── 5.2.1 — Permanent Tables
│   │   ├── 5.2.2 — Transient Tables
│   │   ├── 5.2.3 — Temporary Tables
│   │   ├── 5.2.4 — Table Persistence and Recovery Differences
│   │   └── 5.2.5 — Choosing the Appropriate Table Type
│   │
│   ├── Lesson 5.3 — Views and Materialized Views
│   │   ├── 5.3.1 — Standard Views
│   │   ├── 5.3.2 — Query Execution Through Views
│   │   ├── 5.3.3 — Secure Views
│   │   ├── 5.3.4 — Materialized View Storage and Maintenance
│   │   └── 5.3.5 — Comparing Tables and View Types
│   │
│   ├── Lesson 5.4 — Semi-Structured Data
│   │   ├── 5.4.1 — VARIANT, OBJECT and ARRAY Types
│   │   ├── 5.4.2 — Parsing JSON with PARSE_JSON
│   │   ├── 5.4.3 — Accessing Nested Data
│   │   ├── 5.4.4 — FLATTEN and LATERAL Operations
│   │   └── 5.4.5 — Constructing and Transforming Semi-Structured Data
│   │
│   └── Lesson 5.5 — Specialized Table Types
│       ├── 5.5.1 — External Tables
│       ├── 5.5.2 — Apache Iceberg Table Fundamentals
│       ├── 5.5.3 — Managed and External Iceberg Catalogs
│       ├── 5.5.4 — Hybrid Tables and Transactional Workloads
│       └── 5.5.5 — Selecting Storage for Different Workloads
│
├── 06. Virtual Warehouses and Compute Management
│   │
│   ├── Lesson 6.1 — Virtual Warehouse Fundamentals
│   │   ├── 6.1.1 — What Is a Virtual Warehouse?
│   │   ├── 6.1.2 — Warehouse Sizes
│   │   ├── 6.1.3 — Compute Resource Allocation
│   │   ├── 6.1.4 — Creating and Configuring Warehouses
│   │   └── 6.1.5 — Assigning Warehouses to Workloads
│   │
│   ├── Lesson 6.2 — Warehouse Lifecycle
│   │   ├── 6.2.1 — Starting and Suspending Warehouses
│   │   ├── 6.2.2 — Auto-Suspend
│   │   ├── 6.2.3 — Auto-Resume
│   │   ├── 6.2.4 — Resizing Running Warehouses
│   │   └── 6.2.5 — Managing Idle Compute Resources
│   │
│   ├── Lesson 6.3 — Scaling and Concurrency
│   │   ├── 6.3.1 — Scaling Up and Scaling Out
│   │   ├── 6.3.2 — Concurrent Query Execution
│   │   ├── 6.3.3 — Multi-Cluster Warehouses
│   │   ├── 6.3.4 — Warehouse Scaling Policies
│   │   └── 6.3.5 — Query Queuing and Workload Demand
│   │
│   ├── Lesson 6.4 — Snowflake Caching Mechanisms
│   │   ├── 6.4.1 — Persisted Query Results
│   │   ├── 6.4.2 — Warehouse Local Data Cache
│   │   ├── 6.4.3 — Metadata-Based Query Optimization
│   │   ├── 6.4.4 — Cache Reuse and Invalidation
│   │   └── 6.4.5 — Caching Effects on Query Performance
│   │
│   └── Lesson 6.5 — Compute Workload Management
│       ├── 6.5.1 — Separating Data Loading and Analytics
│       ├── 6.5.2 — Dedicated Warehouses for Teams
│       ├── 6.5.3 — Query Timeouts and Concurrency Settings
│       ├── 6.5.4 — Serverless and Warehouse-Based Compute
│       └── 6.5.5 — Designing Compute for Workload Requirements
│
├── 07. Batch Data Loading and Unloading
│   │
│   ├── Lesson 7.1 — Snowflake Stages
│   │   ├── 7.1.1 — Purpose of Data Staging
│   │   ├── 7.1.2 — User and Table Stages
│   │   ├── 7.1.3 — Named Internal Stages
│   │   ├── 7.1.4 — External Stages
│   │   └── 7.1.5 — Listing and Managing Staged Files
│   │
│   ├── Lesson 7.2 — File Formats
│   │   ├── 7.2.1 — CSV File Format
│   │   ├── 7.2.2 — JSON File Format
│   │   ├── 7.2.3 — Parquet File Format
│   │   ├── 7.2.4 — Avro, ORC and XML Formats
│   │   └── 7.2.5 — Named File Formats and Parsing Options
│   │
│   ├── Lesson 7.3 — Loading Data with COPY INTO
│   │   ├── 7.3.1 — Uploading Files to Internal Stages
│   │   ├── 7.3.2 — COPY INTO Table Syntax
│   │   ├── 7.3.3 — Selecting Files and Patterns
│   │   ├── 7.3.4 — Transforming Data During Loading
│   │   └── 7.3.5 — Load Metadata and Duplicate File Handling
│   │
│   ├── Lesson 7.4 — Data Loading Validation and Recovery
│   │   ├── 7.4.1 — Common File Loading Errors
│   │   ├── 7.4.2 — Validation Mode
│   │   ├── 7.4.3 — ON_ERROR Options
│   │   ├── 7.4.4 — COPY History and Load Results
│   │   └── 7.4.5 — Correcting and Reloading Failed Data
│   │
│   └── Lesson 7.5 — Unloading and Exporting Data
│       ├── 7.5.1 — COPY INTO Location
│       ├── 7.5.2 — Exporting Tables and Query Results
│       ├── 7.5.3 — File Size and Compression Options
│       ├── 7.5.4 — Partitioned Data Exports
│       └── 7.5.5 — Downloading and Validating Exported Files
│
├── 08. Continuous Ingestion and Data Integrations
│   │
│   ├── Lesson 8.1 — External Storage Integration
│   │   ├── 8.1.1 — Cloud Object Storage Fundamentals
│   │   ├── 8.1.2 — Storage Integration Objects
│   │   ├── 8.1.3 — Amazon S3 Integration
│   │   ├── 8.1.4 — Azure and Google Cloud Storage Integration
│   │   └── 8.1.5 — Secure External Stage Access
│   │
│   ├── Lesson 8.2 — Snowpipe Fundamentals
│   │   ├── 8.2.1 — Continuous File-Based Ingestion
│   │   ├── 8.2.2 — Snowpipe Architecture
│   │   ├── 8.2.3 — Creating Pipe Objects
│   │   ├── 8.2.4 — Auto-Ingest and Cloud Notifications
│   │   └── 8.2.5 — Snowpipe Loading and Billing Behavior
│   │
│   ├── Lesson 8.3 — Snowpipe Streaming
│   │   ├── 8.3.1 — Row-Based Streaming Ingestion
│   │   ├── 8.3.2 — Streaming Clients and Channels
│   │   ├── 8.3.3 — Buffered Data and Ingestion Commits
│   │   ├── 8.3.4 — Offsets and Delivery Guarantees
│   │   └── 8.3.5 — Snowpipe Versus Snowpipe Streaming
│   │
│   ├── Lesson 8.4 — Connectors and Change Data Capture
│   │   ├── 8.4.1 — Database and Application Connectors
│   │   ├── 8.4.2 — Kafka Connector Architecture
│   │   ├── 8.4.3 — Change Data Capture Fundamentals
│   │   ├── 8.4.4 — Synchronizing Inserts, Updates and Deletes
│   │   └── 8.4.5 — Duplicate Prevention and Ordering
│   │
│   └── Lesson 8.5 — Ingestion Pipeline Operations
│       ├── 8.5.1 — Monitoring Ingestion Status
│       ├── 8.5.2 — Detecting Delayed and Missing Data
│       ├── 8.5.3 — Schema Evolution During Ingestion
│       ├── 8.5.4 — Backfills and Event Replay
│       └── 8.5.5 — Designing Reliable Ingestion Pipelines
│
├── 09. Streams, Tasks and Dynamic Tables
│   │
│   ├── Lesson 9.1 — Snowflake Streams
│   │   ├── 9.1.1 — Internal Change Data Capture
│   │   ├── 9.1.2 — Stream Offsets and Change Tracking
│   │   ├── 9.1.3 — Standard Streams
│   │   ├── 9.1.4 — Append-Only and Insert-Only Streams
│   │   └── 9.1.5 — Understanding Stream Metadata Columns
│   │
│   ├── Lesson 9.2 — Processing Incremental Changes
│   │   ├── 9.2.1 — Reading Unconsumed Stream Records
│   │   ├── 9.2.2 — Consuming Streams in DML Transactions
│   │   ├── 9.2.3 — Incremental MERGE Operations
│   │   ├── 9.2.4 — Stream Retention and Staleness
│   │   └── 9.2.5 — Incremental Processing and Idempotency
│   │
│   ├── Lesson 9.3 — Snowflake Tasks
│   │   ├── 9.3.1 — Scheduled SQL Execution
│   │   ├── 9.3.2 — Creating Tasks
│   │   ├── 9.3.3 — Time-Based and Triggered Tasks
│   │   ├── 9.3.4 — Serverless and Warehouse-Managed Tasks
│   │   └── 9.3.5 — Task History, Execution and Error Handling
│   │
│   ├── Lesson 9.4 — Task Graphs and Orchestration
│   │   ├── 9.4.1 — Directed Acyclic Graphs
│   │   ├── 9.4.2 — Root and Child Tasks
│   │   ├── 9.4.3 — Sequential and Parallel Dependencies
│   │   ├── 9.4.4 — Finalizer Tasks and Failure Recovery
│   │   └── 9.4.5 — Combining Streams and Task Graphs
│   │
│   └── Lesson 9.5 — Dynamic Tables
│       ├── 9.5.1 — Declarative Data Transformation
│       ├── 9.5.2 — Target Lag and Refresh Scheduling
│       ├── 9.5.3 — Incremental and Full Refresh
│       ├── 9.5.4 — Dynamic Table Dependency Pipelines
│       └── 9.5.5 — Dynamic Tables Versus Streams and Tasks
│
├── 10. Snowflake Programming and Extensibility
│   │
│   ├── Lesson 10.1 — Snowflake Scripting
│   │   ├── 10.1.1 — SQL Scripting Blocks
│   │   ├── 10.1.2 — Variables and Data Types
│   │   ├── 10.1.3 — Conditional Statements
│   │   ├── 10.1.4 — Loops and Iteration
│   │   └── 10.1.5 — Exception Handling
│   │
│   ├── Lesson 10.2 — Stored Procedures
│   │   ├── 10.2.1 — Stored Procedure Fundamentals
│   │   ├── 10.2.2 — Procedure Arguments and Return Values
│   │   ├── 10.2.3 — Calling Stored Procedures
│   │   ├── 10.2.4 — Owner's Rights and Caller's Rights
│   │   └── 10.2.5 — Building Reusable Data Operations
│   │
│   ├── Lesson 10.3 — User-Defined Functions
│   │   ├── 10.3.1 — Built-In Versus User-Defined Functions
│   │   ├── 10.3.2 — Scalar SQL UDFs
│   │   ├── 10.3.3 — Python and JavaScript UDFs
│   │   ├── 10.3.4 — User-Defined Table Functions
│   │   └── 10.3.5 — Function Execution and Performance
│   │
│   ├── Lesson 10.4 — Advanced SQL Programming
│   │   ├── 10.4.1 — Cursors and RESULTSET Objects
│   │   ├── 10.4.2 — Dynamic SQL and EXECUTE IMMEDIATE
│   │   ├── 10.4.3 — Bind Variables and Safe Query Construction
│   │   ├── 10.4.4 — Asynchronous Child Jobs
│   │   └── 10.4.5 — Logging and Debugging SQL Programs
│   │
│   └── Lesson 10.5 — External Services and Application APIs
│       ├── 10.5.1 — External Functions
│       ├── 10.5.2 — API Integrations
│       ├── 10.5.3 — External Access Integrations
│       ├── 10.5.4 — Network Rules and Secrets
│       └── 10.5.5 — Snowflake SQL API and Application Requests
│
├── 11. Data Modeling and Transformation
│   │
│   ├── Lesson 11.1 — Analytical Data Modeling
│   │   ├── 11.1.1 — Conceptual, Logical and Physical Models
│   │   ├── 11.1.2 — Fact and Dimension Tables
│   │   ├── 11.1.3 — Fact Table Granularity
│   │   ├── 11.1.4 — Natural and Surrogate Keys
│   │   └── 11.1.5 — Designing Analytical Relationships
│   │
│   ├── Lesson 11.2 — Data Warehouse Schema Patterns
│   │   ├── 11.2.1 — Star Schema
│   │   ├── 11.2.2 — Snowflake Schema
│   │   ├── 11.2.3 — Fact Constellation Schema
│   │   ├── 11.2.4 — Normalization and Denormalization
│   │   └── 11.2.5 — Data Vault Modeling Fundamentals
│   │
│   ├── Lesson 11.3 — Historical Data and Slowly Changing Dimensions
│   │   ├── 11.3.1 — Managing Changing Dimension Attributes
│   │   ├── 11.3.2 — Type 1 Slowly Changing Dimensions
│   │   ├── 11.3.3 — Type 2 Slowly Changing Dimensions
│   │   ├── 11.3.4 — Effective Dates and Current Record Indicators
│   │   └── 11.3.5 — Late-Arriving Facts and Dimensions
│   │
│   ├── Lesson 11.4 — Data Transformation Patterns
│   │   ├── 11.4.1 — Raw, Staging and Curated Data Layers
│   │   ├── 11.4.2 — Deduplication and Data Standardization
│   │   ├── 11.4.3 — PIVOT and UNPIVOT
│   │   ├── 11.4.4 — Incremental Transformation Models
│   │   └── 11.4.5 — Reusable Transformation Workflows
│   │
│   └── Lesson 11.5 — dbt and Analytics Engineering
│       ├── 11.5.1 — Introduction to dbt with Snowflake
│       ├── 11.5.2 — Sources, Models and References
│       ├── 11.5.3 — Table, View and Incremental Materializations
│       ├── 11.5.4 — Data Tests and Documentation
│       └── 11.5.5 — Deploying Transformation Projects
│
├── 12. Query Performance and Optimization
│   │
│   ├── Lesson 12.1 — Query Execution and Profiling
│   │   ├── 12.1.1 — Query Compilation and Execution
│   │   ├── 12.1.2 — Understanding Query Plans
│   │   ├── 12.1.3 — Snowflake Query Profile
│   │   ├── 12.1.4 — Scan, Join and Aggregate Operators
│   │   └── 12.1.5 — Identifying Expensive Query Operations
│   │
│   ├── Lesson 12.2 — Clustering and Data Pruning
│   │   ├── 12.2.1 — Natural Data Clustering
│   │   ├── 12.2.2 — Clustering Keys
│   │   ├── 12.2.3 — Clustering Depth and Partition Overlap
│   │   ├── 12.2.4 — Automatic Clustering
│   │   └── 12.2.5 — Clustering Performance and Maintenance Costs
│   │
│   ├── Lesson 12.3 — Search and Query Acceleration
│   │   ├── 12.3.1 — Search Optimization Service
│   │   ├── 12.3.2 — Selective Search and Lookup Queries
│   │   ├── 12.3.3 — Query Acceleration Service
│   │   ├── 12.3.4 — Materialized Views for Repeated Computation
│   │   └── 12.3.5 — Choosing Appropriate Optimization Services
│   │
│   ├── Lesson 12.4 — SQL Query Optimization
│   │   ├── 12.4.1 — Reducing Unnecessary Column Scans
│   │   ├── 12.4.2 — Writing Pruning-Friendly Filters
│   │   ├── 12.4.3 — Reducing Join Explosion
│   │   ├── 12.4.4 — Avoiding Unnecessary Sorting and Aggregation
│   │   └── 12.4.5 — Optimizing Semi-Structured Data Queries
│   │
│   └── Lesson 12.5 — Performance Diagnostics and Benchmarking
│       ├── 12.5.1 — Query History and Execution Timings
│       ├── 12.5.2 — Bytes Scanned and Partitions Scanned
│       ├── 12.5.3 — Local and Remote Disk Spilling
│       ├── 12.5.4 — Controlled Query Benchmarking
│       └── 12.5.5 — Balancing Performance and Compute Consumption
│
├── 13. Data Governance and Data Quality
│   │
│   ├── Lesson 13.1 — Data Governance Fundamentals
│   │   ├── 13.1.1 — Purpose of Data Governance
│   │   ├── 13.1.2 — Data Ownership and Stewardship
│   │   ├── 13.1.3 — Data Catalogs and Metadata
│   │   ├── 13.1.4 — Sensitive Data Identification
│   │   └── 13.1.5 — Governance Across the Data Lifecycle
│   │
│   ├── Lesson 13.2 — Object Tagging and Classification
│   │   ├── 13.2.1 — Snowflake Object Tags
│   │   ├── 13.2.2 — Creating and Assigning Tags
│   │   ├── 13.2.3 — Tag Inheritance and Propagation
│   │   ├── 13.2.4 — Sensitive Data Classification
│   │   └── 13.2.5 — Tag-Based Governance Policies
│   │
│   ├── Lesson 13.3 — Data Masking and Row Access
│   │   ├── 13.3.1 — Dynamic Data Masking
│   │   ├── 13.3.2 — Creating Masking Policies
│   │   ├── 13.3.3 — Role-Based Masking Behavior
│   │   ├── 13.3.4 — Row Access Policies
│   │   └── 13.3.5 — Combining Row and Column Protection
│   │
│   ├── Lesson 13.4 — Data Lineage and Access History
│   │   ├── 13.4.1 — Understanding Data Lineage
│   │   ├── 13.4.2 — Object Dependencies
│   │   ├── 13.4.3 — Column-Level Lineage
│   │   ├── 13.4.4 — Access History and Data Usage
│   │   └── 13.4.5 — Impact Analysis Before Schema Changes
│   │
│   └── Lesson 13.5 — Data Quality Monitoring
│       ├── 13.5.1 — Completeness, Validity and Uniqueness
│       ├── 13.5.2 — Data Metric Functions
│       ├── 13.5.3 — Scheduled Data Quality Measurements
│       ├── 13.5.4 — Quality Expectations and Anomalies
│       └── 13.5.5 — Building Data Quality Monitoring Workflows
│
├── 14. Security and Access Control
│   │
│   ├── Lesson 14.1 — Snowflake Security Architecture
│   │   ├── 14.1.1 — Shared Responsibility Model
│   │   ├── 14.1.2 — Authentication and Authorization
│   │   ├── 14.1.3 — Network and Data Security Boundaries
│   │   ├── 14.1.4 — Encryption in Transit and at Rest
│   │   └── 14.1.5 — Defense-in-Depth Principles
│   │
│   ├── Lesson 14.2 — Users and Authentication
│   │   ├── 14.2.1 — Human Users and Service Users
│   │   ├── 14.2.2 — Multi-Factor Authentication
│   │   ├── 14.2.3 — Key-Pair Authentication
│   │   ├── 14.2.4 — Single Sign-On and OAuth
│   │   └── 14.2.5 — Authentication Policies and Credential Management
│   │
│   ├── Lesson 14.3 — Role-Based Access Control
│   │   ├── 14.3.1 — Built-In System Roles
│   │   ├── 14.3.2 — Custom Account Roles
│   │   ├── 14.3.3 — Database Roles
│   │   ├── 14.3.4 — Role Hierarchies and Inheritance
│   │   └── 14.3.5 — Designing Least-Privilege Role Structures
│   │
│   ├── Lesson 14.4 — Object Privileges and Ownership
│   │   ├── 14.4.1 — GRANT and REVOKE
│   │   ├── 14.4.2 — USAGE, SELECT and Modification Privileges
│   │   ├── 14.4.3 — Ownership and Privilege Delegation
│   │   ├── 14.4.4 — Future Grants
│   │   └── 14.4.5 — Managed Access Schemas
│   │
│   └── Lesson 14.5 — Advanced Security Administration
│       ├── 14.5.1 — Network Rules and Network Policies
│       ├── 14.5.2 — Private Cloud Connectivity
│       ├── 14.5.3 — Encryption Key Management
│       ├── 14.5.4 — Login History and Security Auditing
│       └── 14.5.5 — Production Security Validation
│
├── 15. Data Protection and Business Continuity
│   │
│   ├── Lesson 15.1 — Snowflake Time Travel
│   │   ├── 15.1.1 — Historical Data Preservation
│   │   ├── 15.1.2 — Data Retention Periods
│   │   ├── 15.1.3 — AT and BEFORE Query Clauses
│   │   ├── 15.1.4 — Recovering Historical Table Data
│   │   └── 15.1.5 — Restoring Dropped Objects with UNDROP
│   │
│   ├── Lesson 15.2 — Zero-Copy Cloning
│   │   ├── 15.2.1 — Clone Creation and Shared Storage
│   │   ├── 15.2.2 — Cloning Tables, Schemas and Databases
│   │   ├── 15.2.3 — Cloning Historical Object Versions
│   │   ├── 15.2.4 — Copy-on-Write Storage Behavior
│   │   └── 15.2.5 — Cloning for Development and Testing
│   │
│   ├── Lesson 15.3 — Fail-Safe and Data Retention
│   │   ├── 15.3.1 — Purpose of Fail-Safe
│   │   ├── 15.3.2 — Time Travel Versus Fail-Safe
│   │   ├── 15.3.3 — Recovery Across Different Table Types
│   │   ├── 15.3.4 — Historical Storage Consumption
│   │   └── 15.3.5 — Designing Data Retention Policies
│   │
│   ├── Lesson 15.4 — Replication and Failover
│   │   ├── 15.4.1 — Cross-Region and Cross-Cloud Replication
│   │   ├── 15.4.2 — Primary and Secondary Objects
│   │   ├── 15.4.3 — Replication and Failover Groups
│   │   ├── 15.4.4 — Replication Refresh and Lag
│   │   └── 15.4.5 — Failover and Failback
│   │
│   └── Lesson 15.5 — Disaster Recovery Planning
│       ├── 15.5.1 — Recovery Point and Recovery Time Objectives
│       ├── 15.5.2 — Identifying Critical Data and Workloads
│       ├── 15.5.3 — Recovery Strategies and Regional Failures
│       ├── 15.5.4 — Recovery Testing and Operational Runbooks
│       └── 15.5.5 — Business Continuity Architecture
│
├── 16. Data Sharing and Collaboration
│   │
│   ├── Lesson 16.1 — Secure Data Sharing
│   │   ├── 16.1.1 — Traditional Data Transfers Versus Sharing
│   │   ├── 16.1.2 — Data Providers and Consumers
│   │   ├── 16.1.3 — Creating Secure Shares
│   │   ├── 16.1.4 — Granting Access to Shared Objects
│   │   └── 16.1.5 — Querying Shared Data
│   │
│   ├── Lesson 16.2 — Advanced Sharing Models
│   │   ├── 16.2.1 — Direct Account-to-Account Sharing
│   │   ├── 16.2.2 — Reader Accounts
│   │   ├── 16.2.3 — Sharing Through Secure Views
│   │   ├── 16.2.4 — Cross-Region Data Distribution
│   │   └── 16.2.5 — Managing and Revoking Consumer Access
│   │
│   ├── Lesson 16.3 — Snowflake Marketplace and Listings
│   │   ├── 16.3.1 — Snowflake Marketplace
│   │   ├── 16.3.2 — Public and Private Listings
│   │   ├── 16.3.3 — Discovering and Consuming Data Products
│   │   ├── 16.3.4 — Publishing Data Products
│   │   └── 16.3.5 — Monitoring Listing Usage
│   │
│   ├── Lesson 16.4 — Snowflake Native Applications
│   │   ├── 16.4.1 — Native Application Architecture
│   │   ├── 16.4.2 — Application Packages
│   │   ├── 16.4.3 — Setup Scripts and Application Roles
│   │   ├── 16.4.4 — Application Installation and Permissions
│   │   └── 16.4.5 — Application Versioning and Distribution
│   │
│   └── Lesson 16.5 — Data Clean Rooms and Collaboration
│       ├── 16.5.1 — Privacy-Preserving Data Collaboration
│       ├── 16.5.2 — Clean Room Providers and Consumers
│       ├── 16.5.3 — Controlled Analysis Templates
│       ├── 16.5.4 — Protecting Underlying Sensitive Records
│       └── 16.5.5 — Multi-Organization Analytics Use Cases
│
├── 17. Cost Management and Production Administration
│   │
│   ├── Lesson 17.1 — Snowflake Pricing and Consumption
│   │   ├── 17.1.1 — Snowflake Credit Fundamentals
│   │   ├── 17.1.2 — Warehouse Compute Consumption
│   │   ├── 17.1.3 — Data Storage Consumption
│   │   ├── 17.1.4 — Serverless and Cloud Services Consumption
│   │   └── 17.1.5 — Data Transfer and Overall Cost Components
│   │
│   ├── Lesson 17.2 — Cost Monitoring and Attribution
│   │   ├── 17.2.1 — Warehouse Metering History
│   │   ├── 17.2.2 — Account-Level Usage Monitoring
│   │   ├── 17.2.3 — Storage Usage History
│   │   ├── 17.2.4 — Query Attribution and Cost Allocation
│   │   └── 17.2.5 — Team and Project Cost Reporting
│   │
│   ├── Lesson 17.3 — Resource Monitors and Budgets
│   │   ├── 17.3.1 — Credit Quotas
│   │   ├── 17.3.2 — Resource Monitor Schedules
│   │   ├── 17.3.3 — Notification and Suspension Thresholds
│   │   ├── 17.3.4 — Snowflake Budgets
│   │   └── 17.3.5 — Preventing Unexpected Consumption
│   │
│   ├── Lesson 17.4 — Cost Optimization Strategies
│   │   ├── 17.4.1 — Warehouse Right-Sizing
│   │   ├── 17.4.2 — Reducing Idle Compute Time
│   │   ├── 17.4.3 — Optimizing Historical Data Retention
│   │   ├── 17.4.4 — Evaluating Serverless and Optimization Costs
│   │   └── 17.4.5 — Measuring Cost per Workload
│   │
│   └── Lesson 17.5 — Production Operations and Troubleshooting
│       ├── 17.5.1 — Warehouse Load and Query Monitoring
│       ├── 17.5.2 — Diagnosing Failed and Queued Queries
│       ├── 17.5.3 — Alerts and Notification Integrations
│       ├── 17.5.4 — Environment Management and Infrastructure as Code
│       └── 17.5.5 — Operational Runbooks and Incident Management
│
├── 18. Snowpark, Machine Learning and Cortex AI
│   │
│   ├── Lesson 18.1 — Snowpark Fundamentals
│   │   ├── 18.1.1 — What Is Snowpark?
│   │   ├── 18.1.2 — Snowpark Sessions
│   │   ├── 18.1.3 — DataFrame API
│   │   ├── 18.1.4 — Lazy Evaluation and Pushdown Execution
│   │   └── 18.1.5 — Snowpark Versus Traditional Data Processing
│   │
│   ├── Lesson 18.2 — Snowpark Data Engineering
│   │   ├── 18.2.1 — Reading Snowflake Tables and Staged Files
│   │   ├── 18.2.2 — Filtering, Joining and Aggregating DataFrames
│   │   ├── 18.2.3 — DataFrame Transformations and Actions
│   │   ├── 18.2.4 — Writing DataFrames to Tables
│   │   └── 18.2.5 — Deploying Python-Based Data Pipelines
│   │
│   ├── Lesson 18.3 — Machine Learning in Snowflake
│   │   ├── 18.3.1 — Preparing Data for Machine Learning
│   │   ├── 18.3.2 — Feature Engineering and Feature Store
│   │   ├── 18.3.3 — Model Training with Snowflake ML
│   │   ├── 18.3.4 — Model Registry and Versioning
│   │   └── 18.3.5 — Model Inference and Monitoring
│   │
│   ├── Lesson 18.4 — Snowflake Cortex AI
│   │   ├── 18.4.1 — Managed AI and Large Language Models
│   │   ├── 18.4.2 — AI Functions for Text Processing
│   │   ├── 18.4.3 — Embeddings and VECTOR Data
│   │   ├── 18.4.4 — Cortex Search and Semantic Retrieval
│   │   └── 18.4.5 — Cortex Analyst and Semantic Data Models
│   │
│   └── Lesson 18.5 — Building Data and AI Applications
│       ├── 18.5.1 — Snowflake Notebooks
│       ├── 18.5.2 — Streamlit in Snowflake
│       ├── 18.5.3 — Retrieval-Augmented Generation Applications
│       ├── 18.5.4 — Snowpark Container Services
│       └── 18.5.5 — Deploying and Evaluating Data Applications
│
└── 19. Real-World Projects and Production Architecture
    │
    ├── Lesson 19.1 — Cloud Data Warehouse Project
    │   ├── 19.1.1 — Defining Business and Analytical Requirements
    │   ├── 19.1.2 — Creating Databases, Schemas and Warehouses
    │   ├── 19.1.3 — Loading Multiple Source Datasets
    │   ├── 19.1.4 — Building Fact and Dimension Tables
    │   └── 19.1.5 — Generating Business Intelligence Reports
    │
    ├── Lesson 19.2 — Incremental Data Engineering Project
    │   ├── 19.2.1 — Designing Raw and Curated Data Layers
    │   ├── 19.2.2 — Automating Continuous Data Loading
    │   ├── 19.2.3 — Processing Changes with Streams and Tasks
    │   ├── 19.2.4 — Creating Incremental Transformation Models
    │   └── 19.2.5 — Validating Pipeline Freshness and Correctness
    │
    ├── Lesson 19.3 — Real-Time Analytics Project
    │   ├── 19.3.1 — Designing Streaming Event Tables
    │   ├── 19.3.2 — Ingesting Streaming Application Events
    │   ├── 19.3.3 — Computing Time-Based Analytical Metrics
    │   ├── 19.3.4 — Building Dynamic Analytical Tables
    │   └── 19.3.5 — Delivering Near Real-Time Dashboards
    │
    ├── Lesson 19.4 — Enterprise Data and AI Project
    │   ├── 19.4.1 — Preparing Structured and Unstructured Data
    │   ├── 19.4.2 — Applying Classification and Access Policies
    │   ├── 19.4.3 — Building a Semantic Retrieval Service
    │   ├── 19.4.4 — Creating a Snowflake AI Application
    │   └── 19.4.5 — Evaluating Accuracy, Access and Consumption
    │
    └── Lesson 19.5 — Production Snowflake Platform Capstone
        ├── 19.5.1 — Designing an Enterprise Platform Architecture
        ├── 19.5.2 — Integrating Ingestion, Transformation and Serving
        ├── 19.5.3 — Implementing Governance and Security
        ├── 19.5.4 — Planning Performance, Costs and Disaster Recovery
        └── 19.5.5 — End-to-End Testing and Production Readiness
```

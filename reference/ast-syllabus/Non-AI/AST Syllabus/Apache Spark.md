# Apache Spark — Syllabus

**AST-style hierarchical knowledge tree | Beginner → Advanced**

- **Category:** Data Engineering & Analytics
- **Sections:** 19
- **Lessons:** 95
- **Sublessons:** 475
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.
- Treat Apache Spark as an independent curriculum focused on PySpark, distributed processing, DataFrames, Spark SQL, Structured Streaming, lakehouse integration and production data engineering.

## Complete syllabus tree

```text
Apache Spark
│
├── 01. Apache Spark Foundations
│
│   ├── Lesson 1.1 — Introduction to Apache Spark
│   │   ├── 1.1.1 — What Is Apache Spark?
│   │   ├── 1.1.2 — Why Distributed Data Processing Matters
│   │   ├── 1.1.3 — Spark vs. Single-Machine Processing
│   │   ├── 1.1.4 — Spark vs. Hadoop MapReduce
│   │   └── 1.1.5 — Real-World Spark Use Cases
│   │
│   ├── Lesson 1.2 — Distributed Computing Fundamentals
│   │   ├── 1.2.1 — Nodes and Clusters
│   │   ├── 1.2.2 — Parallel Processing and Tasks
│   │   ├── 1.2.3 — Data Partitioning
│   │   ├── 1.2.4 — Data Locality and Network Communication
│   │   └── 1.2.5 — Fault Tolerance and Distributed Execution
│   │
│   ├── Lesson 1.3 — Apache Spark Ecosystem
│   │   ├── 1.3.1 — Spark Core
│   │   ├── 1.3.2 — Spark SQL and DataFrames
│   │   ├── 1.3.3 — Structured Streaming
│   │   ├── 1.3.4 — MLlib and GraphX
│   │   └── 1.3.5 — Spark Connect and Language APIs
│   │
│   ├── Lesson 1.4 — Setting Up Apache Spark
│   │   ├── 1.4.1 — Runtime and Python Prerequisites
│   │   ├── 1.4.2 — Installing PySpark
│   │   ├── 1.4.3 — Running Spark in Local Mode
│   │   ├── 1.4.4 — Creating a SparkSession
│   │   └── 1.4.5 — Running a First Spark Application
│   │
│   └── Lesson 1.5 — Spark Application Workflow
│       ├── 1.5.1 — Reading Input Data
│       ├── 1.5.2 — Defining Transformations
│       ├── 1.5.3 — Triggering Computation with Actions
│       ├── 1.5.4 — Writing Processed Results
│       └── 1.5.5 — Inspecting Spark Application Execution
│
├── 02. Spark Architecture and Execution Model
│
│   ├── Lesson 2.1 — Spark Cluster Architecture
│   │   ├── 2.1.1 — Driver Process
│   │   ├── 2.1.2 — Executor Processes
│   │   ├── 2.1.3 — Worker Nodes and Resources
│   │   ├── 2.1.4 — Cluster Managers
│   │   └── 2.1.5 — Driver-to-Executor Communication
│   │
│   ├── Lesson 2.2 — Spark Application Lifecycle
│   │   ├── 2.2.1 — Application Submission
│   │   ├── 2.2.2 — SparkContext and SparkSession
│   │   ├── 2.2.3 — Executor Allocation
│   │   ├── 2.2.4 — Task Execution and Result Collection
│   │   └── 2.2.5 — Application Completion and Failure
│   │
│   ├── Lesson 2.3 — Jobs, Stages and Tasks
│   │   ├── 2.3.1 — Jobs Triggered by Actions
│   │   ├── 2.3.2 — Stages and Shuffle Boundaries
│   │   ├── 2.3.3 — Tasks and Data Partitions
│   │   ├── 2.3.4 — Task Scheduling and Parallelism
│   │   └── 2.3.5 — Visualizing the Execution DAG
│   │
│   ├── Lesson 2.4 — Lazy Evaluation and Execution
│   │   ├── 2.4.1 — Transformations and Actions
│   │   ├── 2.4.2 — Building a Logical Computation Graph
│   │   ├── 2.4.3 — Deferred Computation
│   │   ├── 2.4.4 — Pipelining Narrow Transformations
│   │   └── 2.4.5 — Recomputation and Execution Costs
│   │
│   └── Lesson 2.5 — Spark Deployment Modes
│       ├── 2.5.1 — Local Mode
│       ├── 2.5.2 — Client and Cluster Deployment Modes
│       ├── 2.5.3 — Standalone Cluster Manager
│       ├── 2.5.4 — YARN Cluster Manager
│       └── 2.5.5 — Kubernetes Cluster Manager
│
├── 03. Resilient Distributed Datasets (RDDs)
│
│   ├── Lesson 3.1 — RDD Fundamentals
│   │   ├── 3.1.1 — What Is an RDD?
│   │   ├── 3.1.2 — Immutable Distributed Collections
│   │   ├── 3.1.3 — RDD Partitions
│   │   ├── 3.1.4 — RDD Lineage
│   │   └── 3.1.5 — RDD Fault Recovery
│   │
│   ├── Lesson 3.2 — Creating and Inspecting RDDs
│   │   ├── 3.2.1 — Parallelizing Local Collections
│   │   ├── 3.2.2 — Loading Text Files
│   │   ├── 3.2.3 — Inspecting Partition Counts
│   │   ├── 3.2.4 — Collecting and Taking Records
│   │   └── 3.2.5 — RDD Data Types and Elements
│   │
│   ├── Lesson 3.3 — RDD Transformations
│   │   ├── 3.3.1 — map and flatMap
│   │   ├── 3.3.2 — filter and distinct
│   │   ├── 3.3.3 — union and intersection
│   │   ├── 3.3.4 — mapPartitions
│   │   └── 3.3.5 — Transformation Chains
│   │
│   ├── Lesson 3.4 — Pair RDDs and Aggregations
│   │   ├── 3.4.1 — Key-Value RDDs
│   │   ├── 3.4.2 — reduceByKey
│   │   ├── 3.4.3 — groupByKey
│   │   ├── 3.4.4 — aggregateByKey and combineByKey
│   │   └── 3.4.5 — Key-Based Joins
│   │
│   └── Lesson 3.5 — RDD Actions and Persistence
│       ├── 3.5.1 — count, collect and take
│       ├── 3.5.2 — reduce and aggregate
│       ├── 3.5.3 — Saving RDD Output
│       ├── 3.5.4 — Caching and Storage Levels
│       └── 3.5.5 — RDD Checkpointing
│
├── 04. PySpark DataFrame Fundamentals
│
│   ├── Lesson 4.1 — Introduction to DataFrames
│   │   ├── 4.1.1 — Distributed Tabular Data
│   │   ├── 4.1.2 — Rows and Columns
│   │   ├── 4.1.3 — DataFrame Schemas
│   │   ├── 4.1.4 — DataFrames vs. RDDs
│   │   └── 4.1.5 — DataFrame Immutability
│   │
│   ├── Lesson 4.2 — Creating DataFrames
│   │   ├── 4.2.1 — Creating from Python Collections
│   │   ├── 4.2.2 — Creating from RDDs
│   │   ├── 4.2.3 — Reading CSV and JSON Files
│   │   ├── 4.2.4 — Schema Inference
│   │   └── 4.2.5 — Explicit Schema Definition
│   │
│   ├── Lesson 4.3 — DataFrame Selection and Filtering
│   │   ├── 4.3.1 — select and Column Expressions
│   │   ├── 4.3.2 — filter and where
│   │   ├── 4.3.3 — Aliases and Renaming Columns
│   │   ├── 4.3.4 — Adding and Dropping Columns
│   │   └── 4.3.5 — Ordering and Limiting Rows
│   │
│   ├── Lesson 4.4 — DataFrame Data Types
│   │   ├── 4.4.1 — Numeric and String Types
│   │   ├── 4.4.2 — Boolean, Date and Timestamp Types
│   │   ├── 4.4.3 — Array, Map and Struct Types
│   │   ├── 4.4.4 — Casting and Type Conversion
│   │   └── 4.4.5 — Nullability and Schema Inspection
│   │
│   └── Lesson 4.5 — DataFrame Actions and Output
│       ├── 4.5.1 — show and printSchema
│       ├── 4.5.2 — count and collect
│       ├── 4.5.3 — take and limit
│       ├── 4.5.4 — Converting Small Results to Pandas
│       └── 4.5.5 — Writing DataFrames to Storage
│
├── 05. Data Sources, File Formats and Storage
│
│   ├── Lesson 5.1 — Spark Data Source Architecture
│   │   ├── 5.1.1 — DataFrameReader and DataFrameWriter
│   │   ├── 5.1.2 — Input and Output Formats
│   │   ├── 5.1.3 — Read and Write Options
│   │   ├── 5.1.4 — Data Source Connectors
│   │   └── 5.1.5 — Schema and Metadata Discovery
│   │
│   ├── Lesson 5.2 — Reading and Writing Text Formats
│   │   ├── 5.2.1 — CSV Parsing Options
│   │   ├── 5.2.2 — JSON and JSON Lines
│   │   ├── 5.2.3 — Text File Sources
│   │   ├── 5.2.4 — Handling Corrupt Records
│   │   └── 5.2.5 — Writing Structured Text Output
│   │
│   ├── Lesson 5.3 — Columnar and Binary Formats
│   │   ├── 5.3.1 — Parquet Columnar Storage
│   │   ├── 5.3.2 — ORC File Format
│   │   ├── 5.3.3 — Avro Record Serialization
│   │   ├── 5.3.4 — Compression and Encoding
│   │   └── 5.3.5 — Column Pruning and Predicate Pushdown
│   │
│   ├── Lesson 5.4 — Partitioned Data Storage
│   │   ├── 5.4.1 — Directory-Based Partitioning
│   │   ├── 5.4.2 — Partition Discovery
│   │   ├── 5.4.3 — Partitioned DataFrame Writes
│   │   ├── 5.4.4 — Partition Pruning
│   │   └── 5.4.5 — Managing Small Files
│   │
│   └── Lesson 5.5 — Database and Object Storage Integration
│       ├── 5.5.1 — JDBC Data Sources
│       ├── 5.5.2 — Parallel JDBC Reads
│       ├── 5.5.3 — Writing to Relational Databases
│       ├── 5.5.4 — HDFS and Distributed Storage
│       └── 5.5.5 — Cloud Object Storage Integration
│
├── 06. Data Cleaning and Transformation
│
│   ├── Lesson 6.1 — Missing and Invalid Data
│   │   ├── 6.1.1 — Null Values and NaN
│   │   ├── 6.1.2 — Filtering Missing Records
│   │   ├── 6.1.3 — Filling Missing Values
│   │   ├── 6.1.4 — Detecting Invalid Values
│   │   └── 6.1.5 — Handling Malformed Source Data
│   │
│   ├── Lesson 6.2 — String and Numeric Transformations
│   │   ├── 6.2.1 — String Trimming and Case Conversion
│   │   ├── 6.2.2 — Substring and Regular Expressions
│   │   ├── 6.2.3 — Numeric Calculations and Rounding
│   │   ├── 6.2.4 — Conditional Expressions with when
│   │   └── 6.2.5 — Standardizing Data Values
│   │
│   ├── Lesson 6.3 — Date and Time Processing
│   │   ├── 6.3.1 — Parsing Dates and Timestamps
│   │   ├── 6.3.2 — Date and Timestamp Functions
│   │   ├── 6.3.3 — Time Zones and UTC
│   │   ├── 6.3.4 — Date Arithmetic
│   │   └── 6.3.5 — Extracting Calendar Components
│   │
│   ├── Lesson 6.4 — Working with Nested Data
│   │   ├── 6.4.1 — Struct Field Access
│   │   ├── 6.4.2 — Array Transformations
│   │   ├── 6.4.3 — Map Transformations
│   │   ├── 6.4.4 — Exploding Arrays and Maps
│   │   └── 6.4.5 — Flattening Nested JSON
│   │
│   └── Lesson 6.5 — Deduplication and Data Validation
│       ├── 6.5.1 — Removing Duplicate Rows
│       ├── 6.5.2 — Key-Based Deduplication
│       ├── 6.5.3 — Detecting Conflicting Records
│       ├── 6.5.4 — Schema and Data Quality Checks
│       └── 6.5.5 — Building Reusable Cleaning Pipelines
│
├── 07. Spark SQL Fundamentals
│
│   ├── Lesson 7.1 — Introduction to Spark SQL
│   │   ├── 7.1.1 — SQL on Distributed Data
│   │   ├── 7.1.2 — Registering Temporary Views
│   │   ├── 7.1.3 — Running SQL Queries
│   │   ├── 7.1.4 — SQL Results as DataFrames
│   │   └── 7.1.5 — SQL vs. DataFrame Expressions
│   │
│   ├── Lesson 7.2 — SQL Selection and Filtering
│   │   ├── 7.2.1 — SELECT and FROM
│   │   ├── 7.2.2 — WHERE and ORDER BY
│   │   ├── 7.2.3 — DISTINCT and LIMIT
│   │   ├── 7.2.4 — CASE and Conditional Logic
│   │   └── 7.2.5 — SQL Type Casting
│   │
│   ├── Lesson 7.3 — SQL Tables and Catalogs
│   │   ├── 7.3.1 — Managed and External Tables
│   │   ├── 7.3.2 — Databases and Namespaces
│   │   ├── 7.3.3 — Table and View Metadata
│   │   ├── 7.3.4 — Spark Catalog Concepts
│   │   └── 7.3.5 — Creating and Querying Tables
│   │
│   ├── Lesson 7.4 — SQL Functions and Expressions
│   │   ├── 7.4.1 — Built-In Scalar Functions
│   │   ├── 7.4.2 — Date and String SQL Functions
│   │   ├── 7.4.3 — Array and Struct SQL Functions
│   │   ├── 7.4.4 — Null Handling and COALESCE
│   │   └── 7.4.5 — Expression Evaluation
│   │
│   └── Lesson 7.5 — SQL Data Modification and Query Design
│       ├── 7.5.1 — CREATE TABLE AS SELECT
│       ├── 7.5.2 — INSERT INTO and INSERT OVERWRITE
│       ├── 7.5.3 — Common Table Expressions
│       ├── 7.5.4 — Subqueries
│       └── 7.5.5 — Designing Multi-Step SQL Transformations
│
├── 08. Joins, Aggregations and Analytical Processing
│
│   ├── Lesson 8.1 — DataFrame Joins
│   │   ├── 8.1.1 — Inner and Outer Joins
│   │   ├── 8.1.2 — Left Semi and Left Anti Joins
│   │   ├── 8.1.3 — Cross Joins
│   │   ├── 8.1.4 — Joining on Multiple Columns
│   │   └── 8.1.5 — Handling Duplicate Column Names
│   │
│   ├── Lesson 8.2 — Join Semantics and Cardinality
│   │   ├── 8.2.1 — Primary and Foreign Key Relationships
│   │   ├── 8.2.2 — One-to-One and One-to-Many Joins
│   │   ├── 8.2.3 — Many-to-Many Join Expansion
│   │   ├── 8.2.4 — Null-Safe Equality
│   │   └── 8.2.5 — Detecting Unexpected Join Multiplication
│   │
│   ├── Lesson 8.3 — Grouping and Aggregation
│   │   ├── 8.3.1 — groupBy and agg
│   │   ├── 8.3.2 — Count, Sum and Average
│   │   ├── 8.3.3 — Minimum, Maximum and Distinct Counts
│   │   ├── 8.3.4 — Conditional Aggregations
│   │   └── 8.3.5 — Multi-Column Grouping
│   │
│   ├── Lesson 8.4 — Window Functions
│   │   ├── 8.4.1 — Window Partitioning and Ordering
│   │   ├── 8.4.2 — ROW_NUMBER, RANK and DENSE_RANK
│   │   ├── 8.4.3 — LAG and LEAD
│   │   ├── 8.4.4 — Running Totals and Moving Averages
│   │   └── 8.4.5 — Rows-Based and Range-Based Frames
│   │
│   └── Lesson 8.5 — Advanced Analytical Transformations
│       ├── 8.5.1 — Pivoting and Unpivoting
│       ├── 8.5.2 — Rollup and Cube
│       ├── 8.5.3 — Grouping Sets
│       ├── 8.5.4 — Approximate Distinct Counts and Quantiles
│       └── 8.5.5 — Building Analytical Summary Tables
│
├── 09. Spark SQL Engine and Query Optimization
│
│   ├── Lesson 9.1 — Catalyst Optimizer Fundamentals
│   │   ├── 9.1.1 — Logical Query Plans
│   │   ├── 9.1.2 — Analyzed Logical Plans
│   │   ├── 9.1.3 — Optimized Logical Plans
│   │   ├── 9.1.4 — Physical Query Plans
│   │   └── 9.1.5 — Viewing Plans with explain
│   │
│   ├── Lesson 9.2 — Logical Query Optimization
│   │   ├── 9.2.1 — Predicate Pushdown
│   │   ├── 9.2.2 — Column Pruning
│   │   ├── 9.2.3 — Constant Folding
│   │   ├── 9.2.4 — Projection and Filter Simplification
│   │   └── 9.2.5 — Statistics and Cost-Based Optimization
│   │
│   ├── Lesson 9.3 — Physical Execution and Join Strategies
│   │   ├── 9.3.1 — Sort-Merge Joins
│   │   ├── 9.3.2 — Broadcast Hash Joins
│   │   ├── 9.3.3 — Shuffled Hash Joins
│   │   ├── 9.3.4 — Broadcast Nested Loop Joins
│   │   └── 9.3.5 — Join Strategy Selection
│   │
│   ├── Lesson 9.4 — Tungsten and Execution Efficiency
│   │   ├── 9.4.1 — Binary Internal Row Representation
│   │   ├── 9.4.2 — Memory-Efficient Data Layout
│   │   ├── 9.4.3 — Whole-Stage Code Generation
│   │   ├── 9.4.4 — Vectorized File Reading
│   │   └── 9.4.5 — Reducing JVM Object Overhead
│   │
│   └── Lesson 9.5 — Adaptive Query Execution
│       ├── 9.5.1 — Runtime Query Statistics
│       ├── 9.5.2 — Coalescing Shuffle Partitions
│       ├── 9.5.3 — Adaptive Join Strategy Changes
│       ├── 9.5.4 — Skew Join Optimization
│       └── 9.5.5 — Comparing Initial and Final Execution Plans
│
├── 10. Partitioning, Shuffling and Memory Management
│
│   ├── Lesson 10.1 — Data Partitioning in Spark
│   │   ├── 10.1.1 — Input and Output Partitions
│   │   ├── 10.1.2 — Hash and Range Partitioning
│   │   ├── 10.1.3 — Repartition and Coalesce
│   │   ├── 10.1.4 — Partition Count and Task Parallelism
│   │   └── 10.1.5 — Choosing Partition Sizes
│   │
│   ├── Lesson 10.2 — Shuffle Mechanics
│   │   ├── 10.2.1 — Narrow and Wide Dependencies
│   │   ├── 10.2.2 — Shuffle Write Phase
│   │   ├── 10.2.3 — Shuffle Read Phase
│   │   ├── 10.2.4 — Network Transfer and Sorting
│   │   └── 10.2.5 — Shuffle Spill to Disk
│   │
│   ├── Lesson 10.3 — Caching and Persistence
│   │   ├── 10.3.1 — cache and persist
│   │   ├── 10.3.2 — Memory and Disk Storage Levels
│   │   ├── 10.3.3 — Cache Materialization
│   │   ├── 10.3.4 — Cache Eviction and Unpersisting
│   │   └── 10.3.5 — Choosing What to Cache
│   │
│   ├── Lesson 10.4 — Spark Memory Management
│   │   ├── 10.4.1 — Driver and Executor Memory
│   │   ├── 10.4.2 — Execution and Storage Memory
│   │   ├── 10.4.3 — Memory Overhead
│   │   ├── 10.4.4 — Garbage Collection and Spill
│   │   └── 10.4.5 — Out-of-Memory Failure Patterns
│   │
│   └── Lesson 10.5 — Managing Skew and Small Files
│       ├── 10.5.1 — Detecting Uneven Partition Sizes
│       ├── 10.5.2 — Hot Keys and Data Skew
│       ├── 10.5.3 — Salting Skewed Keys
│       ├── 10.5.4 — Small File Compaction
│       └── 10.5.5 — Balancing Parallelism and Resource Use
│
├── 11. User-Defined Functions and Advanced APIs
│
│   ├── Lesson 11.1 — User-Defined Function Fundamentals
│   │   ├── 11.1.1 — Built-In Functions vs. UDFs
│   │   ├── 11.1.2 — Defining Python UDFs
│   │   ├── 11.1.3 — Registering SQL UDFs
│   │   ├── 11.1.4 — Return Types and Null Handling
│   │   └── 11.1.5 — UDF Performance Limitations
│   │
│   ├── Lesson 11.2 — Pandas UDFs and Arrow
│   │   ├── 11.2.1 — Apache Arrow Columnar Data Exchange
│   │   ├── 11.2.2 — Scalar Pandas UDFs
│   │   ├── 11.2.3 — Grouped Pandas Operations
│   │   ├── 11.2.4 — Batch Processing with mapInPandas
│   │   └── 11.2.5 — Managing Arrow Memory and Compatibility
│   │
│   ├── Lesson 11.3 — Shared Variables and Distributed Logic
│   │   ├── 11.3.1 — Broadcast Variables
│   │   ├── 11.3.2 — Accumulators
│   │   ├── 11.3.3 — Closure Serialization
│   │   ├── 11.3.4 — Side Effects and Task Retries
│   │   └── 11.3.5 — Distributing Reference Data
│   │
│   ├── Lesson 11.4 — Advanced DataFrame Transformations
│   │   ├── 11.4.1 — Higher-Order Array Functions
│   │   ├── 11.4.2 — Transforming Nested Structs
│   │   ├── 11.4.3 — Dynamic Column Expressions
│   │   ├── 11.4.4 — Reusable Transformation Functions
│   │   └── 11.4.5 — Configuration-Driven Transformation Logic
│   │
│   └── Lesson 11.5 — Language APIs and Spark Connect
│       ├── 11.5.1 — PySpark and Scala APIs
│       ├── 11.5.2 — Java API Concepts
│       ├── 11.5.3 — R API Concepts
│       ├── 11.5.4 — Spark Connect Client-Server Architecture
│       └── 11.5.5 — Selecting APIs for a Spark Workload
│
├── 12. Batch Data Engineering with Apache Spark
│
│   ├── Lesson 12.1 — Batch Pipeline Architecture
│   │   ├── 12.1.1 — Sources, Processing and Sinks
│   │   ├── 12.1.2 — Raw, Cleaned and Curated Layers
│   │   ├── 12.1.3 — Batch Scheduling and Dependencies
│   │   ├── 12.1.4 — Full and Incremental Processing
│   │   └── 12.1.5 — Pipeline Metadata and Run Tracking
│   │
│   ├── Lesson 12.2 — Extracting and Ingesting Data
│   │   ├── 12.2.1 — File-Based Ingestion
│   │   ├── 12.2.2 — Database Extraction with JDBC
│   │   ├── 12.2.3 — Incremental Extraction Boundaries
│   │   ├── 12.2.4 — Handling Duplicate Input Files
│   │   └── 12.2.5 — Validating Incoming Data
│   │
│   ├── Lesson 12.3 — Building Transformation Pipelines
│   │   ├── 12.3.1 — Modular DataFrame Transformations
│   │   ├── 12.3.2 — Joining Reference Data
│   │   ├── 12.3.3 — Applying Business Rules
│   │   ├── 12.3.4 — Creating Derived Metrics
│   │   └── 12.3.5 — Publishing Curated Datasets
│   │
│   ├── Lesson 12.4 — Incremental Processing and Backfills
│   │   ├── 12.4.1 — Watermark Columns for Batch Loads
│   │   ├── 12.4.2 — Tracking Processed Partitions
│   │   ├── 12.4.3 — Append and Overwrite Strategies
│   │   ├── 12.4.4 — Idempotent Batch Processing
│   │   └── 12.4.5 — Historical Reprocessing and Reconciliation
│   │
│   └── Lesson 12.5 — Testing Batch Pipelines
│       ├── 12.5.1 — Unit Testing Transformation Functions
│       ├── 12.5.2 — DataFrame Schema and Equality Checks
│       ├── 12.5.3 — Testing with Sample Datasets
│       ├── 12.5.4 — Integration and End-to-End Tests
│       └── 12.5.5 — Detecting Data Quality Failures
│
├── 13. Structured Streaming Foundations
│
│   ├── Lesson 13.1 — Introduction to Structured Streaming
│   │   ├── 13.1.1 — Batch vs. Streaming Data
│   │   ├── 13.1.2 — Unbounded Tables and Incremental Queries
│   │   ├── 13.1.3 — Micro-Batch Processing
│   │   ├── 13.1.4 — Streaming Sources and Sinks
│   │   └── 13.1.5 — Streaming Application Lifecycle
│   │
│   ├── Lesson 13.2 — Streaming Sources
│   │   ├── 13.2.1 — File Streaming Sources
│   │   ├── 13.2.2 — Kafka Streaming Sources
│   │   ├── 13.2.3 — Rate Source for Testing
│   │   ├── 13.2.4 — Streaming Schema Definition
│   │   └── 13.2.5 — Input Rate and Arrival Patterns
│   │
│   ├── Lesson 13.3 — Streaming Transformations and Sinks
│   │   ├── 13.3.1 — Filtering and Mapping Streaming Records
│   │   ├── 13.3.2 — Streaming Aggregations
│   │   ├── 13.3.3 — Append, Update and Complete Output Modes
│   │   ├── 13.3.4 — File and Kafka Output Sinks
│   │   └── 13.3.5 — ForeachBatch Processing
│   │
│   ├── Lesson 13.4 — Streaming Triggers and Checkpoints
│   │   ├── 13.4.1 — Trigger Intervals
│   │   ├── 13.4.2 — Available-Now Processing
│   │   ├── 13.4.3 — Checkpoint Directories
│   │   ├── 13.4.4 — Source Offsets and Batch Progress
│   │   └── 13.4.5 — Restarting from Checkpoints
│   │
│   └── Lesson 13.5 — Kafka Integration with Spark
│       ├── 13.5.1 — Reading Kafka Topics and Partitions
│       ├── 13.5.2 — Parsing Kafka Keys and Values
│       ├── 13.5.3 — Kafka Starting and Ending Offsets
│       ├── 13.5.4 — Writing Results to Kafka
│       └── 13.5.5 — Designing a Kafka-to-Spark Pipeline
│
├── 14. Stateful Streaming and Event-Time Processing
│
│   ├── Lesson 14.1 — Time Semantics in Streaming
│   │   ├── 14.1.1 — Event Time and Processing Time
│   │   ├── 14.1.2 — Out-of-Order Events
│   │   ├── 14.1.3 — Late-Arriving Records
│   │   ├── 14.1.4 — Event-Time Watermarks
│   │   └── 14.1.5 — State Cleanup and Result Finalization
│   │
│   ├── Lesson 14.2 — Streaming Windows
│   │   ├── 14.2.1 — Tumbling Windows
│   │   ├── 14.2.2 — Sliding Windows
│   │   ├── 14.2.3 — Session Windows
│   │   ├── 14.2.4 — Windowed Aggregations
│   │   └── 14.2.5 — Handling Late Events in Windows
│   │
│   ├── Lesson 14.3 — Streaming Joins
│   │   ├── 14.3.1 — Stream-to-Static Joins
│   │   ├── 14.3.2 — Stream-to-Stream Joins
│   │   ├── 14.3.3 — Event-Time Join Conditions
│   │   ├── 14.3.4 — Watermarks and State Retention
│   │   └── 14.3.5 — Handling Unmatched Streaming Records
│   │
│   ├── Lesson 14.4 — Stateful Stream Processing
│   │   ├── 14.4.1 — State Stores
│   │   ├── 14.4.2 — Keyed Aggregation State
│   │   ├── 14.4.3 — Custom Stateful Processing Concepts
│   │   ├── 14.4.4 — State Size and Expiration
│   │   └── 14.4.5 — State Recovery from Checkpoints
│   │
│   └── Lesson 14.5 — Streaming Reliability and Operations
│       ├── 14.5.1 — Source and Sink Delivery Guarantees
│       ├── 14.5.2 — Exactly-Once Processing Boundaries
│       ├── 14.5.3 — Idempotent ForeachBatch Sinks
│       ├── 14.5.4 — Streaming Progress and Backpressure
│       └── 14.5.5 — Testing Streaming Failure Recovery
│
├── 15. Spark, Lakehouse and Table Formats
│
│   ├── Lesson 15.1 — Data Lake and Lakehouse Foundations
│   │   ├── 15.1.1 — Data Lake Storage Architecture
│   │   ├── 15.1.2 — Limitations of Plain File Tables
│   │   ├── 15.1.3 — Lakehouse Table Metadata
│   │   ├── 15.1.4 — ACID Transactions on Object Storage
│   │   └── 15.1.5 — Spark and Lakehouse Integration
│   │
│   ├── Lesson 15.2 — Delta Lake Fundamentals
│   │   ├── 15.2.1 — Delta Transaction Log
│   │   ├── 15.2.2 — Creating and Writing Delta Tables
│   │   ├── 15.2.3 — Snapshots and Time Travel
│   │   ├── 15.2.4 — Schema Enforcement and Evolution
│   │   └── 15.2.5 — Optimistic Concurrency Control
│   │
│   ├── Lesson 15.3 — Delta Table Operations
│   │   ├── 15.3.1 — UPDATE and DELETE Operations
│   │   ├── 15.3.2 — MERGE and Upsert Operations
│   │   ├── 15.3.3 — Incremental Table Processing
│   │   ├── 15.3.4 — Compaction and File Optimization
│   │   └── 15.3.5 — VACUUM and Retention Safety
│   │
│   ├── Lesson 15.4 — Apache Iceberg and Apache Hudi
│   │   ├── 15.4.1 — Iceberg Snapshots and Manifests
│   │   ├── 15.4.2 — Iceberg Partition Evolution
│   │   ├── 15.4.3 — Hudi Copy-on-Write and Merge-on-Read
│   │   ├── 15.4.4 — Incremental Reads and Updates
│   │   └── 15.4.5 — Comparing Open Table Formats
│   │
│   └── Lesson 15.5 — Medallion Architecture with Spark
│       ├── 15.5.1 — Bronze Raw Data Layer
│       ├── 15.5.2 — Silver Cleansed Data Layer
│       ├── 15.5.3 — Gold Analytical Data Layer
│       ├── 15.5.4 — Incremental Layer-to-Layer Processing
│       └── 15.5.5 — Data Quality and Lineage Across Layers
│
├── 16. Machine Learning and Graph Processing with Spark
│
│   ├── Lesson 16.1 — Distributed Machine Learning Foundations
│   │   ├── 16.1.1 — Spark MLlib Overview
│   │   ├── 16.1.2 — Distributed Feature and Model Processing
│   │   ├── 16.1.3 — MLlib DataFrame-Based APIs
│   │   ├── 16.1.4 — Training and Test Datasets
│   │   └── 16.1.5 — Limitations of Distributed ML
│   │
│   ├── Lesson 16.2 — Feature Engineering with Spark
│   │   ├── 16.2.1 — VectorAssembler
│   │   ├── 16.2.2 — StringIndexer and OneHotEncoder
│   │   ├── 16.2.3 — Scaling and Normalizing Features
│   │   ├── 16.2.4 — Handling Missing Feature Values
│   │   └── 16.2.5 — Building Feature Vectors
│   │
│   ├── Lesson 16.3 — Spark ML Pipelines
│   │   ├── 16.3.1 — Transformers and Estimators
│   │   ├── 16.3.2 — Fitting and Transforming Data
│   │   ├── 16.3.3 — Pipeline Stages
│   │   ├── 16.3.4 — Saving and Loading Pipelines
│   │   └── 16.3.5 — Preventing Training-Test Data Leakage
│   │
│   ├── Lesson 16.4 — Machine Learning Algorithms and Evaluation
│   │   ├── 16.4.1 — Linear and Logistic Regression
│   │   ├── 16.4.2 — Decision Trees and Random Forests
│   │   ├── 16.4.3 — Clustering with K-Means
│   │   ├── 16.4.4 — Classification and Regression Metrics
│   │   └── 16.4.5 — Cross-Validation and Model Selection
│   │
│   └── Lesson 16.5 — Distributed Graph Processing
│       ├── 16.5.1 — Vertices and Edges
│       ├── 16.5.2 — GraphX and GraphFrames Concepts
│       ├── 16.5.3 — Graph Traversal and Connectivity
│       ├── 16.5.4 — PageRank Fundamentals
│       └── 16.5.5 — Graph Processing Use Cases and Trade-Offs
│
├── 17. Spark Deployment and Production Infrastructure
│
│   ├── Lesson 17.1 — Submitting Spark Applications
│   │   ├── 17.1.1 — spark-submit Fundamentals
│   │   ├── 17.1.2 — Application Arguments and Configuration
│   │   ├── 17.1.3 — Dependency Packaging
│   │   ├── 17.1.4 — Driver and Executor Options
│   │   └── 17.1.5 — Managing Application Logs
│   │
│   ├── Lesson 17.2 — Cluster Resource Management
│   │   ├── 17.2.1 — CPU Cores and Executor Instances
│   │   ├── 17.2.2 — Executor Memory Configuration
│   │   ├── 17.2.3 — Static and Dynamic Allocation
│   │   ├── 17.2.4 — Scheduling Pools and Resource Sharing
│   │   └── 17.2.5 — Sizing Spark Applications
│   │
│   ├── Lesson 17.3 — Spark on Kubernetes and YARN
│   │   ├── 17.3.1 — Spark Pods and Container Images
│   │   ├── 17.3.2 — Kubernetes Driver and Executor Deployment
│   │   ├── 17.3.3 — YARN Application Containers
│   │   ├── 17.3.4 — Resource Requests and Isolation
│   │   └── 17.3.5 — Choosing a Deployment Environment
│   │
│   ├── Lesson 17.4 — Managed and Cloud Spark Platforms
│   │   ├── 17.4.1 — Databricks Spark Workloads
│   │   ├── 17.4.2 — Amazon EMR Spark Workloads
│   │   ├── 17.4.3 — Google Cloud Dataproc Concepts
│   │   ├── 17.4.4 — Azure Spark Services
│   │   └── 17.4.5 — Serverless and Managed Compute Trade-Offs
│   │
│   └── Lesson 17.5 — Orchestration and Deployment Automation
│       ├── 17.5.1 — Scheduling Spark Jobs with Orchestrators
│       ├── 17.5.2 — Airflow and Workflow Integration
│       ├── 17.5.3 — Containerizing Spark Applications
│       ├── 17.5.4 — CI/CD for Spark Code
│       └── 17.5.5 — Environment and Secret Management
│
├── 18. Spark Observability, Security and Performance
│
│   ├── Lesson 18.1 — Spark UI and Monitoring
│   │   ├── 18.1.1 — Jobs and Stages Pages
│   │   ├── 18.1.2 — Task Metrics and Execution Timelines
│   │   ├── 18.1.3 — SQL Query Execution Page
│   │   ├── 18.1.4 — Storage and Executors Pages
│   │   └── 18.1.5 — Event Logs and Spark History Server
│   │
│   ├── Lesson 18.2 — Performance Analysis and Tuning
│   │   ├── 18.2.1 — Identifying Slow Stages
│   │   ├── 18.2.2 — Analyzing Shuffle and Spill Metrics
│   │   ├── 18.2.3 — Tuning Parallelism and Partition Sizes
│   │   ├── 18.2.4 — Optimizing Joins and Caching
│   │   └── 18.2.5 — Benchmarking Before and After Optimization
│   │
│   ├── Lesson 18.3 — Troubleshooting Spark Applications
│   │   ├── 18.3.1 — Driver and Executor Failures
│   │   ├── 18.3.2 — Out-of-Memory Errors
│   │   ├── 18.3.3 — Shuffle Fetch Failures
│   │   ├── 18.3.4 — Serialization and Dependency Errors
│   │   └── 18.3.5 — Diagnosing Skew and Straggler Tasks
│   │
│   ├── Lesson 18.4 — Spark Security and Governance
│   │   ├── 18.4.1 — Authentication and Network Security
│   │   ├── 18.4.2 — Storage Access and Authorization
│   │   ├── 18.4.3 — Encryption and Secret Handling
│   │   ├── 18.4.4 — Data Classification and Access Policies
│   │   └── 18.4.5 — Catalog, Lineage and Audit Integration
│   │
│   └── Lesson 18.5 — Production Reliability and Cost Optimization
│       ├── 18.5.1 — Retry and Recovery Strategies
│       ├── 18.5.2 — Data Quality Gates and Alerting
│       ├── 18.5.3 — Resource Utilization and Autoscaling
│       ├── 18.5.4 — Compute and Storage Cost Trade-Offs
│       └── 18.5.5 — Production Readiness and Operational Runbooks
│
└── 19. End-to-End Apache Spark Projects

    ├── Lesson 19.1 — Project 1: Distributed Retail Analytics Pipeline
    │   ├── 19.1.1 — Ingesting Transaction and Product Datasets
    │   ├── 19.1.2 — Cleaning and Joining DataFrames
    │   ├── 19.1.3 — Computing Sales Metrics with Spark SQL
    │   ├── 19.1.4 — Writing Partitioned Analytical Tables
    │   └── 19.1.5 — Testing and Measuring Pipeline Performance
    │
    ├── Lesson 19.2 — Project 2: Real-Time Kafka Streaming Analytics
    │   ├── 19.2.1 — Ingesting Kafka Event Streams
    │   ├── 19.2.2 — Parsing and Validating Event Records
    │   ├── 19.2.3 — Computing Windowed Metrics
    │   ├── 19.2.4 — Handling Late Events and Checkpoint Recovery
    │   └── 19.2.5 — Writing Results to an Analytical Sink
    │
    ├── Lesson 19.3 — Project 3: Incremental Lakehouse Pipeline
    │   ├── 19.3.1 — Designing Bronze, Silver and Gold Tables
    │   ├── 19.3.2 — Ingesting Raw and Changed Data
    │   ├── 19.3.3 — Implementing Merge and Upsert Logic
    │   ├── 19.3.4 — Optimizing Table Files and Partitions
    │   └── 19.3.5 — Validating Incremental Processing and Recovery
    │
    ├── Lesson 19.4 — Project 4: Distributed Machine Learning Pipeline
    │   ├── 19.4.1 — Preparing and Splitting Feature Data
    │   ├── 19.4.2 — Building a Spark ML Pipeline
    │   ├── 19.4.3 — Training and Evaluating Models
    │   ├── 19.4.4 — Saving and Reusing the Pipeline
    │   └── 19.4.5 — Monitoring Model Data Quality and Performance
    │
    └── Lesson 19.5 — Capstone: Production Spark Data Platform
        ├── 19.5.1 — Designing Batch and Streaming Architecture
        ├── 19.5.2 — Implementing Ingestion, Transformation and Lakehouse Storage
        ├── 19.5.3 — Orchestrating and Deploying Spark Workloads
        ├── 19.5.4 — Testing Reliability, Security and Performance
        └── 19.5.5 — Documenting and Presenting the Complete Platform
```

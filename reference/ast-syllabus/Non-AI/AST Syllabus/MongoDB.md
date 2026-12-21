# MongoDB — Syllabus

**AST-style hierarchical knowledge tree | Beginner → Advanced**

- **Category:** Databases & Storage Systems
- **Sections:** 22
- **Lessons:** 110
- **Sublessons:** 550
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.
- Treat MongoDB as an independent curriculum.

## Complete syllabus tree

```text
MongoDB
│
├── 01. MongoDB and Document Database Foundations
│   │
│   ├── Lesson 1.1 — Introduction to Databases
│   │   ├── 1.1.1 — Data and Persistent Storage
│   │   ├── 1.1.2 — Database Management Systems
│   │   ├── 1.1.3 — Relational and Non-Relational Databases
│   │   ├── 1.1.4 — Structured and Semi-Structured Data
│   │   └── 1.1.5 — Selecting Database Models for Different Workloads
│   │
│   ├── Lesson 1.2 — Understanding MongoDB
│   │   ├── 1.2.1 — What Is MongoDB?
│   │   ├── 1.2.2 — Document-Oriented Database Model
│   │   ├── 1.2.3 — Flexible Schemas
│   │   ├── 1.2.4 — MongoDB Features and Ecosystem
│   │   └── 1.2.5 — MongoDB Use Cases and Limitations
│   │
│   ├── Lesson 1.3 — MongoDB Architecture
│   │   ├── 1.3.1 — Client-Server Database Architecture
│   │   ├── 1.3.2 — mongod Database Server
│   │   ├── 1.3.3 — Network Protocol and Driver Communication
│   │   ├── 1.3.4 — Query Execution and Storage Engine Layers
│   │   └── 1.3.5 — MongoDB Request and Response Lifecycle
│   │
│   ├── Lesson 1.4 — MongoDB Database Object Hierarchy
│   │   ├── 1.4.1 — Databases and Namespaces
│   │   ├── 1.4.2 — Collections and Documents
│   │   ├── 1.4.3 — Fields and Nested Documents
│   │   ├── 1.4.4 — Indexes and Views
│   │   └── 1.4.5 — Logical Data Organization and Relationships
│   │
│   └── Lesson 1.5 — MongoDB Deployment Models
│       ├── 1.5.1 — Standalone MongoDB Servers
│       ├── 1.5.2 — Replica Set Fundamentals
│       ├── 1.5.3 — Sharded Cluster Fundamentals
│       ├── 1.5.4 — Self-Managed versus Managed MongoDB
│       └── 1.5.5 — Deployment Selection and Workload Requirements
│
├── 02. MongoDB Installation and Development Environment
│   │
│   ├── Lesson 2.1 — Installing MongoDB
│   │   ├── 2.1.1 — MongoDB Community and Enterprise Editions
│   │   ├── 2.1.2 — Installing MongoDB on Windows
│   │   ├── 2.1.3 — Installing MongoDB on Linux
│   │   ├── 2.1.4 — Installing MongoDB on macOS
│   │   └── 2.1.5 — Verifying Installation and Server Availability
│   │
│   ├── Lesson 2.2 — MongoDB Server Configuration
│   │   ├── 2.2.1 — Database and Log Directories
│   │   ├── 2.2.2 — MongoDB Configuration Files
│   │   ├── 2.2.3 — Network Interfaces and Listening Ports
│   │   ├── 2.2.4 — Starting and Stopping mongod
│   │   └── 2.2.5 — Inspecting Server Configuration
│   │
│   ├── Lesson 2.3 — MongoDB Client Connections
│   │   ├── 2.3.1 — Hosts, Ports and Database Connections
│   │   ├── 2.3.2 — MongoDB Connection URI Structure
│   │   ├── 2.3.3 — Authentication Database and Credentials
│   │   ├── 2.3.4 — Standard and DNS Seed List Connection Strings
│   │   └── 2.3.5 — Diagnosing Basic Connection Failures
│   │
│   ├── Lesson 2.4 — MongoDB Shell
│   │   ├── 2.4.1 — Connecting with mongosh
│   │   ├── 2.4.2 — JavaScript-Based Shell Interaction
│   │   ├── 2.4.3 — Database and Collection Inspection
│   │   ├── 2.4.4 — Executing MongoDB Commands
│   │   └── 2.4.5 — Running Shell Scripts and Formatting Results
│   │
│   └── Lesson 2.5 — MongoDB Compass and Practice Environment
│       ├── 2.5.1 — MongoDB Compass Interface
│       ├── 2.5.2 — Registering Database Connections
│       ├── 2.5.3 — Browsing Databases and Documents
│       ├── 2.5.4 — Visual Query and Aggregation Interfaces
│       └── 2.5.5 — Creating an Isolated Practice Database
│
├── 03. Documents, BSON and Schema Validation
│   │
│   ├── Lesson 3.1 — Database and Collection Management
│   │   ├── 3.1.1 — Creating and Selecting Databases
│   │   ├── 3.1.2 — Implicit and Explicit Collection Creation
│   │   ├── 3.1.3 — Collection Options and Metadata
│   │   ├── 3.1.4 — Renaming Collections
│   │   └── 3.1.5 — Safely Dropping Collections and Databases
│   │
│   ├── Lesson 3.2 — JSON and BSON Representation
│   │   ├── 3.2.1 — JSON Objects and Arrays
│   │   ├── 3.2.2 — Binary JSON and BSON
│   │   ├── 3.2.3 — BSON Document Structure
│   │   ├── 3.2.4 — BSON Serialization and Deserialization
│   │   └── 3.2.5 — Extended JSON Representation
│   │
│   ├── Lesson 3.3 — MongoDB BSON Data Types
│   │   ├── 3.3.1 — Strings, Booleans and Null Values
│   │   ├── 3.3.2 — Int32, Int64, Double and Decimal128
│   │   ├── 3.3.3 — BSON Date and Timestamp
│   │   ├── 3.3.4 — Binary Data and UUID Representation
│   │   └── 3.3.5 — Embedded Documents and Array Data Types
│   │
│   ├── Lesson 3.4 — Document Identity and Structure
│   │   ├── 3.4.1 — The _id Field
│   │   ├── 3.4.2 — ObjectId Structure and Generation
│   │   ├── 3.4.3 — Custom Document Identifiers
│   │   ├── 3.4.4 — Nested Fields and Dot Notation
│   │   └── 3.4.5 — Document Size and Nesting Limits
│   │
│   └── Lesson 3.5 — MongoDB Schema Validation
│       ├── 3.5.1 — Flexible Schemas versus Enforced Validation
│       ├── 3.5.2 — JSON Schema Validation with $jsonSchema
│       ├── 3.5.3 — Required Fields and BSON Type Constraints
│       ├── 3.5.4 — Validation Levels and Validation Actions
│       └── 3.5.5 — Modifying Validators and Handling Invalid Documents
│
├── 04. MongoDB CRUD Operations
│   │
│   ├── Lesson 4.1 — Creating Documents
│   │   ├── 4.1.1 — Inserting Documents with insertOne
│   │   ├── 4.1.2 — Batch Inserts with insertMany
│   │   ├── 4.1.3 — Automatic _id Generation
│   │   ├── 4.1.4 — Ordered and Unordered Inserts
│   │   └── 4.1.5 — Insert Results and Duplicate Key Errors
│   │
│   ├── Lesson 4.2 — Reading Documents
│   │   ├── 4.2.1 — Retrieving Documents with find
│   │   ├── 4.2.2 — Retrieving a Single Document with findOne
│   │   ├── 4.2.3 — Query Filters and Document Selection
│   │   ├── 4.2.4 — Field Projection
│   │   └── 4.2.5 — Result Cursors and Batch Retrieval
│   │
│   ├── Lesson 4.3 — Updating Documents
│   │   ├── 4.3.1 — Updating a Document with updateOne
│   │   ├── 4.3.2 — Updating Multiple Documents with updateMany
│   │   ├── 4.3.3 — Update Filters and Basic $set Operations
│   │   ├── 4.3.4 — Replacing Documents with replaceOne
│   │   └── 4.3.5 — Matched, Modified and Upserted Results
│   │
│   ├── Lesson 4.4 — Deleting Documents
│   │   ├── 4.4.1 — Deleting Documents with deleteOne
│   │   ├── 4.4.2 — Batch Deletion with deleteMany
│   │   ├── 4.4.3 — Conditional Document Deletion
│   │   ├── 4.4.4 — Document Deletion versus Collection Removal
│   │   └── 4.4.5 — Deletion Safety and Result Verification
│   │
│   └── Lesson 4.5 — Atomic Operations and Bulk Writes
│       ├── 4.5.1 — Single-Document Atomicity
│       ├── 4.5.2 — Upsert Operations
│       ├── 4.5.3 — findOneAndUpdate and findOneAndReplace
│       ├── 4.5.4 — findOneAndDelete
│       └── 4.5.5 — Bulk Write Operations and Partial Failures
│
├── 05. Query Operators and Document Retrieval
│   │
│   ├── Lesson 5.1 — Comparison and Logical Query Operators
│   │   ├── 5.1.1 — Equality and Inequality with $eq and $ne
│   │   ├── 5.1.2 — Range Queries with $gt, $gte, $lt and $lte
│   │   ├── 5.1.3 — Membership Queries with $in and $nin
│   │   ├── 5.1.4 — Logical Operators $and, $or, $not and $nor
│   │   └── 5.1.5 — Combining Query Conditions
│   │
│   ├── Lesson 5.2 — Field Existence, Types and Text Conditions
│   │   ├── 5.2.1 — Missing Fields versus Null Values
│   │   ├── 5.2.2 — Field Existence with $exists
│   │   ├── 5.2.3 — BSON Type Matching with $type
│   │   ├── 5.2.4 — Regular Expression Queries with $regex
│   │   └── 5.2.5 — Collation and Case-Insensitive Comparison
│   │
│   ├── Lesson 5.3 — Querying Nested Documents and Arrays
│   │   ├── 5.3.1 — Querying Embedded Document Fields
│   │   ├── 5.3.2 — Dot Notation and Nested Paths
│   │   ├── 5.3.3 — Array Element and Exact Array Matching
│   │   ├── 5.3.4 — Array Conditions with $all and $size
│   │   └── 5.3.5 — Matching Multiple Conditions with $elemMatch
│   │
│   ├── Lesson 5.4 — Projection, Sorting and Pagination
│   │   ├── 5.4.1 — Inclusion and Exclusion Projections
│   │   ├── 5.4.2 — Array Projections and $slice
│   │   ├── 5.4.3 — Sorting Documents with sort
│   │   ├── 5.4.4 — Limiting and Skipping Results
│   │   └── 5.4.5 — Stable Sorting and Range-Based Pagination
│   │
│   └── Lesson 5.5 — Query Evaluation and Result Inspection
│       ├── 5.5.1 — countDocuments and estimatedDocumentCount
│       ├── 5.5.2 — Retrieving Distinct Field Values
│       ├── 5.5.3 — Field-to-Field Comparisons with $expr
│       ├── 5.5.4 — Cursor Iteration and Result Processing
│       └── 5.5.5 — Query Type Semantics and Matching Edge Cases
│
├── 06. Advanced Document Updates and Array Operations
│   │
│   ├── Lesson 6.1 — Field Update Operators
│   │   ├── 6.1.1 — Assigning Field Values with $set
│   │   ├── 6.1.2 — Removing Fields with $unset
│   │   ├── 6.1.3 — Renaming Fields with $rename
│   │   ├── 6.1.4 — Updating Timestamps with $currentDate
│   │   └── 6.1.5 — Updating Nested Fields Safely
│   │
│   ├── Lesson 6.2 — Numeric and Conditional Updates
│   │   ├── 6.2.1 — Incrementing Values with $inc
│   │   ├── 6.2.2 — Multiplication with $mul
│   │   ├── 6.2.3 — Conditional Bounds with $min and $max
│   │   ├── 6.2.4 — Insert-Only Defaults with $setOnInsert
│   │   └── 6.2.5 — Combining Update Operators and Avoiding Conflicts
│   │
│   ├── Lesson 6.3 — Array Modification Operators
│   │   ├── 6.3.1 — Appending Elements with $push
│   │   ├── 6.3.2 — Adding Unique Values with $addToSet
│   │   ├── 6.3.3 — Removing Elements with $pull and $pullAll
│   │   ├── 6.3.4 — Removing First and Last Elements with $pop
│   │   └── 6.3.5 — Array Modifiers $each, $position, $sort and $slice
│   │
│   ├── Lesson 6.4 — Positional Array Updates
│   │   ├── 6.4.1 — Positional Update Operator $
│   │   ├── 6.4.2 — All-Positional Operator $[]
│   │   ├── 6.4.3 — Filtered Positional Operator $[identifier]
│   │   ├── 6.4.4 — Defining Conditions with arrayFilters
│   │   └── 6.4.5 — Updating Nested Arrays and Embedded Documents
│   │
│   └── Lesson 6.5 — Aggregation Pipeline Updates
│       ├── 6.5.1 — Update Documents versus Update Pipelines
│       ├── 6.5.2 — Updating Fields from Existing Field Values
│       ├── 6.5.3 — Conditional and Computed Updates
│       ├── 6.5.4 — Transforming Arrays During Updates
│       └── 6.5.5 — Document Restructuring and Idempotent Updates
│
├── 07. MongoDB Aggregation Pipeline Fundamentals
│   │
│   ├── Lesson 7.1 — Aggregation Architecture
│   │   ├── 7.1.1 — Document Transformation and Aggregation
│   │   ├── 7.1.2 — Input Documents and Pipeline Stages
│   │   ├── 7.1.3 — Aggregation Expressions and Field References
│   │   ├── 7.1.4 — Pipeline Execution with aggregate
│   │   └── 7.1.5 — Document Flow Between Pipeline Stages
│   │
│   ├── Lesson 7.2 — Filtering and Reshaping Documents
│   │   ├── 7.2.1 — Filtering Documents with $match
│   │   ├── 7.2.2 — Selecting and Computing Fields with $project
│   │   ├── 7.2.3 — Adding Fields with $set and $addFields
│   │   ├── 7.2.4 — Removing Fields with $unset
│   │   └── 7.2.5 — Replacing Document Roots with $replaceRoot and $replaceWith
│   │
│   ├── Lesson 7.3 — Grouping and Accumulator Operations
│   │   ├── 7.3.1 — Grouping Documents with $group
│   │   ├── 7.3.2 — Numeric Accumulators $sum and $avg
│   │   ├── 7.3.3 — Minimum and Maximum Values
│   │   ├── 7.3.4 — Collecting Values with $push and $addToSet
│   │   └── 7.3.5 — Ordered Accumulators and First-Last Selection
│   │
│   ├── Lesson 7.4 — Sorting, Limiting and Expanding Documents
│   │   ├── 7.4.1 — Sorting Pipeline Results with $sort
│   │   ├── 7.4.2 — Limiting and Skipping with $limit and $skip
│   │   ├── 7.4.3 — Counting Pipeline Results with $count
│   │   ├── 7.4.4 — Expanding Arrays with $unwind
│   │   └── 7.4.5 — Preserving Missing and Empty Array Values
│   │
│   └── Lesson 7.5 — Aggregation Expression Operators
│       ├── 7.5.1 — Arithmetic and Numeric Expressions
│       ├── 7.5.2 — String Transformation Expressions
│       ├── 7.5.3 — Date Extraction, Arithmetic and Formatting
│       ├── 7.5.4 — Conditional Expressions $cond, $switch and $ifNull
│       └── 7.5.5 — Type Conversion with $convert and Conversion Operators
│
├── 08. Advanced Aggregation and Analytical Processing
│   │
│   ├── Lesson 8.1 — Array and Object Transformations
│   │   ├── 8.1.1 — Transforming Arrays with $map
│   │   ├── 8.1.2 — Filtering Array Elements with $filter
│   │   ├── 8.1.3 — Reducing Arrays with $reduce
│   │   ├── 8.1.4 — Concatenating Arrays and Set Operations
│   │   └── 8.1.5 — Object and Array Conversion with $objectToArray and $arrayToObject
│   │
│   ├── Lesson 8.2 — Collection Joins and Graph Traversal
│   │   ├── 8.2.1 — Joining Collections with $lookup
│   │   ├── 8.2.2 — Local and Foreign Field Relationships
│   │   ├── 8.2.3 — Correlated Lookup Pipelines and Variables
│   │   ├── 8.2.4 — Combining Collections with $unionWith
│   │   └── 8.2.5 — Recursive Relationship Traversal with $graphLookup
│   │
│   ├── Lesson 8.3 — Multi-Dimensional Analytical Pipelines
│   │   ├── 8.3.1 — Parallel Subpipelines with $facet
│   │   ├── 8.3.2 — Explicit Buckets with $bucket
│   │   ├── 8.3.3 — Automatic Bucketing with $bucketAuto
│   │   ├── 8.3.4 — Frequency Analysis with $sortByCount
│   │   └── 8.3.5 — Building Multi-Metric Reporting Pipelines
│   │
│   ├── Lesson 8.4 — Window Functions and Time-Series Analytics
│   │   ├── 8.4.1 — Window Processing with $setWindowFields
│   │   ├── 8.4.2 — Partitioning, Sorting and Window Boundaries
│   │   ├── 8.4.3 — Ranking, Running Totals and Moving Averages
│   │   ├── 8.4.4 — Filling Missing Series Points with $densify
│   │   └── 8.4.5 — Missing Value Interpolation with $fill
│   │
│   └── Lesson 8.5 — Aggregation Output and Reusable Pipelines
│       ├── 8.5.1 — Writing Pipeline Results with $out
│       ├── 8.5.2 — Incremental Result Integration with $merge
│       ├── 8.5.3 — Aggregation-Based Views
│       ├── 8.5.4 — On-Demand Materialized View Patterns
│       └── 8.5.5 — Pipeline Memory Limits and Disk Spilling
│
├── 09. MongoDB Document Data Modeling
│   │
│   ├── Lesson 9.1 — Document-Oriented Schema Design
│   │   ├── 9.1.1 — Entity Identification and Document Boundaries
│   │   ├── 9.1.2 — Workload-Driven Schema Design
│   │   ├── 9.1.3 — Embedding Related Data
│   │   ├── 9.1.4 — Referencing Documents Across Collections
│   │   └── 9.1.5 — Embedding versus Referencing Trade-Offs
│   │
│   ├── Lesson 9.2 — Modeling Document Relationships
│   │   ├── 9.2.1 — One-to-One Relationships
│   │   ├── 9.2.2 — One-to-Few Relationships
│   │   ├── 9.2.3 — One-to-Many Relationships
│   │   ├── 9.2.4 — Many-to-Many Relationships
│   │   └── 9.2.5 — Managing Referential Integrity at the Application Level
│   │
│   ├── Lesson 9.3 — MongoDB Schema Design Patterns
│   │   ├── 9.3.1 — Attribute Pattern
│   │   ├── 9.3.2 — Bucket Pattern
│   │   ├── 9.3.3 — Subset and Outlier Patterns
│   │   ├── 9.3.4 — Computed and Approximation Patterns
│   │   └── 9.3.5 — Extended Reference Pattern
│   │
│   ├── Lesson 9.4 — Advanced Document Modeling Patterns
│   │   ├── 9.4.1 — Polymorphic Documents
│   │   ├── 9.4.2 — Schema Versioning Pattern
│   │   ├── 9.4.3 — Document Versioning and Historical Records
│   │   ├── 9.4.4 — Tree Structures and Materialized Paths
│   │   └── 9.4.5 — Multi-Tenant Document Modeling
│   │
│   └── Lesson 9.5 — Schema Quality and Design Anti-Patterns
│       ├── 9.5.1 — Unbounded Arrays and Growing Documents
│       ├── 9.5.2 — Excessive Document References and Lookup Operations
│       ├── 9.5.3 — Data Duplication and Consistency Maintenance
│       ├── 9.5.4 — Hot Documents and Write Contention
│       └── 9.5.5 — Validating Schemas Against Real Query Workloads
│
├── 10. Specialized Collections and Data Workloads
│   │
│   ├── Lesson 10.1 — Time-Series Collections
│   │   ├── 10.1.1 — Timestamped Measurements and Metadata
│   │   ├── 10.1.2 — Creating Time-Series Collections
│   │   ├── 10.1.3 — timeField, metaField and Granularity
│   │   ├── 10.1.4 — Internal Bucketing and Compression
│   │   └── 10.1.5 — Time-Range Queries, Retention and Limitations
│   │
│   ├── Lesson 10.2 — Capped Collections and Data Expiration
│   │   ├── 10.2.1 — Fixed-Size Capped Collection Architecture
│   │   ├── 10.2.2 — Natural Ordering and Automatic Overwriting
│   │   ├── 10.2.3 — Tailable Cursors
│   │   ├── 10.2.4 — Time-to-Live Indexes and Document Expiration
│   │   └── 10.2.5 — Selecting Retention and Event Storage Models
│   │
│   ├── Lesson 10.3 — Geospatial Data and Queries
│   │   ├── 10.3.1 — GeoJSON Points, Lines and Polygons
│   │   ├── 10.3.2 — Coordinate Representation and Geographic Models
│   │   ├── 10.3.3 — 2d and 2dsphere Indexes
│   │   ├── 10.3.4 — Proximity Queries with $near and $geoNear
│   │   └── 10.3.5 — Spatial Containment and Intersection Queries
│   │
│   ├── Lesson 10.4 — Large Files and MongoDB GridFS
│   │   ├── 10.4.1 — BSON Document Size and Large File Requirements
│   │   ├── 10.4.2 — GridFS File and Chunk Collections
│   │   ├── 10.4.3 — Uploading and Downloading Files
│   │   ├── 10.4.4 — File Metadata, Streaming and Chunk Retrieval
│   │   └── 10.4.5 — GridFS versus External Object Storage
│   │
│   └── Lesson 10.5 — Advanced Collection Organization
│       ├── 10.5.1 — Standard and Clustered Collections
│       ├── 10.5.2 — Clustered Index Storage and Access Patterns
│       ├── 10.5.3 — Standard Views and Read-Only Query Abstractions
│       ├── 10.5.4 — Materialized Results and Refresh Strategies
│       └── 10.5.5 — Collection Options and Workload-Specific Limitations
│
├── 11. MongoDB Indexing and Access Methods
│   │
│   ├── Lesson 11.1 — Index Fundamentals
│   │   ├── 11.1.1 — Collection Scans versus Indexed Searches
│   │   ├── 11.1.2 — B-Tree Index Structure and Document References
│   │   ├── 11.1.3 — Automatic _id Index and Single-Field Indexes
│   │   ├── 11.1.4 — Creating, Listing and Dropping Indexes
│   │   └── 11.1.5 — Index Selectivity, Cardinality and Storage Costs
│   │
│   ├── Lesson 11.2 — Compound and Covered Query Indexes
│   │   ├── 11.2.1 — Compound Index Key Ordering
│   │   ├── 11.2.2 — Index Prefixes
│   │   ├── 11.2.3 — Equality, Sort and Range Indexing Guideline
│   │   ├── 11.2.4 — Index-Supported Sorting
│   │   └── 11.2.5 — Covered Queries and Field Projection
│   │
│   ├── Lesson 11.3 — Multikey and Specialized Indexes
│   │   ├── 11.3.1 — Multikey Indexes for Array Fields
│   │   ├── 11.3.2 — Compound Multikey Index Restrictions
│   │   ├── 11.3.3 — Hashed Indexes and Equality Lookup
│   │   ├── 11.3.4 — Wildcard Indexes for Flexible Schemas
│   │   └── 11.3.5 — Native Text Indexes and $text Queries
│   │
│   ├── Lesson 11.4 — Index Properties and Constraints
│   │   ├── 11.4.1 — Unique Indexes and Duplicate Key Enforcement
│   │   ├── 11.4.2 — Sparse Indexes and Missing Fields
│   │   ├── 11.4.3 — Partial Indexes and Filter Expressions
│   │   ├── 11.4.4 — TTL Indexes and Expiration Conditions
│   │   └── 11.4.5 — Collation-Aware Indexes
│   │
│   └── Lesson 11.5 — MongoDB Index Lifecycle Management
│       ├── 11.5.1 — Index Builds and Build Coordination
│       ├── 11.5.2 — Hidden Indexes and Index Evaluation
│       ├── 11.5.3 — Index Usage Statistics with $indexStats
│       ├── 11.5.4 — Redundant Indexes and Write Amplification
│       └── 11.5.5 — Workload-Based Index Design and Validation
│
├── 12. Query Execution and Performance Optimization
│   │
│   ├── Lesson 12.1 — MongoDB Query Processing Architecture
│   │   ├── 12.1.1 — Query Parsing and Canonicalization
│   │   ├── 12.1.2 — Query Shapes and Candidate Execution Plans
│   │   ├── 12.1.3 — Classic Query Execution Engine
│   │   ├── 12.1.4 — Slot-Based Execution Engine
│   │   └── 12.1.5 — Plan Selection, Caching and Replanning
│   │
│   ├── Lesson 12.2 — Reading MongoDB Execution Plans
│   │   ├── 12.2.1 — explain and queryPlanner Output
│   │   ├── 12.2.2 — executionStats and allPlansExecution
│   │   ├── 12.2.3 — COLLSCAN, IXSCAN and FETCH Stages
│   │   ├── 12.2.4 — Documents Examined, Keys Examined and Returned Rows
│   │   └── 12.2.5 — Sort Stages, Execution Time and Query Efficiency
│   │
│   ├── Lesson 12.3 — Query Planner and Index Selection
│   │   ├── 12.3.1 — Index Bounds and Predicate Evaluation
│   │   ├── 12.3.2 — Selectivity and Compound Index Selection
│   │   ├── 12.3.3 — Index Intersection and Alternative Plans
│   │   ├── 12.3.4 — Query Hints and Plan Cache Management
│   │   └── 12.3.5 — Query Settings and Version-Aware Optimization
│   │
│   ├── Lesson 12.4 — Aggregation Pipeline Optimization
│   │   ├── 12.4.1 — Stage Reordering and Predicate Pushdown
│   │   ├── 12.4.2 — Projection Optimization
│   │   ├── 12.4.3 — Stage Coalescence and Top-N Processing
│   │   ├── 12.4.4 — Index Usage in Aggregation and Lookup Pipelines
│   │   └── 12.4.5 — Blocking Stages, Memory Consumption and Disk Spilling
│   │
│   └── Lesson 12.5 — Practical Query and Workload Tuning
│       ├── 12.5.1 — Index-Friendly Query Patterns
│       ├── 12.5.2 — Non-Selective Filters and Expensive Regular Expressions
│       ├── 12.5.3 — Reducing Document Retrieval and Network Transfer
│       ├── 12.5.4 — Efficient Pagination and Batch Sizes
│       └── 12.5.5 — Performance Benchmarking and Regression Validation
│
├── 13. WiredTiger Storage Engine and MongoDB Internals
│   │
│   ├── Lesson 13.1 — MongoDB Storage Engine Architecture
│   │   ├── 13.1.1 — Storage Engine Abstraction
│   │   ├── 13.1.2 — WiredTiger Architecture
│   │   ├── 13.1.3 — Collection Records and Index Records
│   │   ├── 13.1.4 — Record Identifiers and Physical Storage
│   │   └── 13.1.5 — Database Files, Metadata and Storage Layout
│   │
│   ├── Lesson 13.2 — WiredTiger B-Trees and Compression
│   │   ├── 13.2.1 — B-Tree Pages and Record Organization
│   │   ├── 13.2.2 — Internal and Leaf Page Relationships
│   │   ├── 13.2.3 — Page Splits and Reconciliation
│   │   ├── 13.2.4 — Collection Block Compression
│   │   └── 13.2.5 — Index Prefix Compression and Storage Efficiency
│   │
│   ├── Lesson 13.3 — WiredTiger Cache Management
│   │   ├── 13.3.1 — Internal Cache and Operating System Filesystem Cache
│   │   ├── 13.3.2 — Page Loading and Cache Misses
│   │   ├── 13.3.3 — Dirty Cache Pages
│   │   ├── 13.3.4 — Eviction Threads and Page Reconciliation
│   │   └── 13.3.5 — Cache Pressure and Working Set Size
│   │
│   ├── Lesson 13.4 — Journaling, Checkpoints and Durability
│   │   ├── 13.4.1 — Storage Engine Journaling
│   │   ├── 13.4.2 — Journal Records and Durable Writes
│   │   ├── 13.4.3 — WiredTiger Checkpoint Mechanism
│   │   ├── 13.4.4 — Recovery from Checkpoints and Journal Replay
│   │   └── 13.4.5 — Journaling versus Replication Oplog
│   │
│   └── Lesson 13.5 — Storage Concurrency and Version Management
│       ├── 13.5.1 — Storage Engine Transactions and MVCC
│       ├── 13.5.2 — Record Versions and Snapshot Visibility
│       ├── 13.5.3 — Document-Level Concurrency
│       ├── 13.5.4 — Write Conflicts and Optimistic Concurrency Control
│       └── 13.5.5 — History Store and Long-Running Snapshot Pressure
│
├── 14. Transactions, Consistency and Concurrency Control
│   │
│   ├── Lesson 14.1 — MongoDB Transaction Fundamentals
│   │   ├── 14.1.1 — Atomicity, Consistency, Isolation and Durability
│   │   ├── 14.1.2 — Single-Document Atomic Operations
│   │   ├── 14.1.3 — Multi-Document Transaction Requirements
│   │   ├── 14.1.4 — Logical Sessions and Transaction Context
│   │   └── 14.1.5 — Starting, Committing and Aborting Transactions
│   │
│   ├── Lesson 14.2 — Read Concern and Data Visibility
│   │   ├── 14.2.1 — Read Concern Fundamentals
│   │   ├── 14.2.2 — Local and Available Read Concerns
│   │   ├── 14.2.3 — Majority Read Concern
│   │   ├── 14.2.4 — Snapshot and Linearizable Read Concerns
│   │   └── 14.2.5 — Selecting Read Consistency Guarantees
│   │
│   ├── Lesson 14.3 — Write Concern and Write Acknowledgment
│   │   ├── 14.3.1 — Write Concern Fundamentals
│   │   ├── 14.3.2 — Numeric and Majority Acknowledgments
│   │   ├── 14.3.3 — Journal Acknowledgment
│   │   ├── 14.3.4 — Write Concern Timeouts and Uncertain Outcomes
│   │   └── 14.3.5 — Durability, Availability and Latency Trade-Offs
│   │
│   ├── Lesson 14.4 — Concurrent Read and Write Workflows
│   │   ├── 14.4.1 — Global, Database and Collection Intent Locks
│   │   ├── 14.4.2 — Storage Engine Write Conflicts
│   │   ├── 14.4.3 — Conditional Updates and Optimistic Version Checks
│   │   ├── 14.4.4 — Causally Consistent Sessions
│   │   └── 14.4.5 — Retryable Reads and Retryable Writes
│   │
│   └── Lesson 14.5 — Reliable Multi-Document Transactions
│       ├── 14.5.1 — Transaction Read and Write Concerns
│       ├── 14.5.2 — Snapshot Isolation and Transaction Visibility
│       ├── 14.5.3 — Transaction Lifetime and Resource Restrictions
│       ├── 14.5.4 — Transient Transaction Errors and Commit Retries
│       └── 14.5.5 — Choosing Transactions versus Atomic Document Modeling
│
├── 15. MongoDB Replication and Replica Sets
│   │
│   ├── Lesson 15.1 — Replica Set Fundamentals
│   │   ├── 15.1.1 — Data Redundancy and Replica Set Architecture
│   │   ├── 15.1.2 — Primary and Secondary Members
│   │   ├── 15.1.3 — Voting Membership and Arbiters
│   │   ├── 15.1.4 — Hidden, Delayed and Non-Voting Members
│   │   └── 15.1.5 — Replica Set Topology and Failure Domains
│   │
│   ├── Lesson 15.2 — Replica Set Configuration
│   │   ├── 15.2.1 — Replica Set Server Configuration
│   │   ├── 15.2.2 — Initiating Replica Sets with rs.initiate
│   │   ├── 15.2.3 — Adding and Removing Members
│   │   ├── 15.2.4 — Member Priorities, Votes and Replica Set Reconfiguration
│   │   └── 15.2.5 — Inspecting Replica Set Health with rs.status
│   │
│   ├── Lesson 15.3 — Replication Oplog and Data Synchronization
│   │   ├── 15.3.1 — Replication Operation Log
│   │   ├── 15.3.2 — Initial Synchronization
│   │   ├── 15.3.3 — Oplog Fetching and Application
│   │   ├── 15.3.4 — Replication Lag and Oplog Retention Window
│   │   └── 15.3.5 — Majority Commit Point and Replicated Data Visibility
│   │
│   ├── Lesson 15.4 — Elections, Failover and Rollbacks
│   │   ├── 15.4.1 — Heartbeats and Primary Failure Detection
│   │   ├── 15.4.2 — Election Terms and Majority Voting
│   │   ├── 15.4.3 — Primary Stepdown and Automatic Failover
│   │   ├── 15.4.4 — Replication Rollback and Divergent Writes
│   │   └── 15.4.5 — Failover Testing and Replica Recovery
│   │
│   └── Lesson 15.5 — Read Preference and Replica Set Workloads
│       ├── 15.5.1 — Primary and PrimaryPreferred Read Preferences
│       ├── 15.5.2 — Secondary and SecondaryPreferred Read Preferences
│       ├── 15.5.3 — Nearest Read Preference and Latency Selection
│       ├── 15.5.4 — Tag Sets and Maximum Staleness
│       └── 15.5.5 — Read Distribution and Consistency Trade-Offs
│
├── 16. MongoDB Sharding and Distributed Database Architecture
│   │
│   ├── Lesson 16.1 — Sharding Fundamentals
│   │   ├── 16.1.1 — Vertical versus Horizontal Scaling
│   │   ├── 16.1.2 — Partitioning Documents Across Shards
│   │   ├── 16.1.3 — Shard Replica Sets
│   │   ├── 16.1.4 — Config Server Replica Sets and Cluster Metadata
│   │   └── 16.1.5 — mongos Query Router Architecture
│   │
│   ├── Lesson 16.2 — Shard Key Design and Data Distribution
│   │   ├── 16.2.1 — Shard Key Fields and Compound Shard Keys
│   │   ├── 16.2.2 — Range-Based Sharding
│   │   ├── 16.2.3 — Hashed Sharding
│   │   ├── 16.2.4 — Shard Key Cardinality, Frequency and Monotonicity
│   │   └── 16.2.5 — Shard Key Selection and Hotspot Prevention
│   │
│   ├── Lesson 16.3 — Sharded Cluster Administration
│   │   ├── 16.3.1 — Setting Up a Sharded Cluster
│   │   ├── 16.3.2 — Registering Shards and Sharding Collections
│   │   ├── 16.3.3 — Data Ranges and Chunk Metadata
│   │   ├── 16.3.4 — Balancer and Range Migration
│   │   └── 16.3.5 — Monitoring Distribution and Adding Shard Capacity
│   │
│   ├── Lesson 16.4 — Distributed Query and Transaction Processing
│   │   ├── 16.4.1 — Targeted Queries and Scatter-Gather Queries
│   │   ├── 16.4.2 — Query Routing Using Shard Key Predicates
│   │   ├── 16.4.3 — Distributed Aggregation and Result Merging
│   │   ├── 16.4.4 — Cross-Shard Transactions and Two-Phase Commit
│   │   └── 16.4.5 — Distributed Query Cost and Consistency Trade-Offs
│   │
│   └── Lesson 16.5 — Advanced Sharding and Cluster Evolution
│       ├── 16.5.1 — Zone Sharding and Data Placement
│       ├── 16.5.2 — Uneven Distribution and Jumbo Range Problems
│       ├── 16.5.3 — Refining Shard Keys
│       ├── 16.5.4 — Resharding Collections
│       └── 16.5.5 — Sharded Cluster Scaling and Operational Limitations
│
├── 17. MongoDB Authentication, Authorization and Security
│   │
│   ├── Lesson 17.1 — MongoDB User Management
│   │   ├── 17.1.1 — Database Users and Authentication Databases
│   │   ├── 17.1.2 — Creating Users with createUser
│   │   ├── 17.1.3 — Updating Credentials and User Attributes
│   │   ├── 17.1.4 — Inspecting Users and Assigned Roles
│   │   └── 17.1.5 — Revoking Access and Removing Users
│   │
│   ├── Lesson 17.2 — Role-Based Access Control
│   │   ├── 17.2.1 — Roles, Resources and Actions
│   │   ├── 17.2.2 — Built-In Database Roles
│   │   ├── 17.2.3 — Administrative and Cluster Management Roles
│   │   ├── 17.2.4 — Creating Custom Roles and Role Inheritance
│   │   └── 17.2.5 — Least-Privilege Application Access
│   │
│   ├── Lesson 17.3 — Authentication and Transport Security
│   │   ├── 17.3.1 — SCRAM Authentication Mechanisms
│   │   ├── 17.3.2 — X.509 Certificate Authentication
│   │   ├── 17.3.3 — Internal Cluster Authentication with Keyfiles
│   │   ├── 17.3.4 — TLS Encryption and Certificate Verification
│   │   └── 17.3.5 — External Identity Integration and Authentication Diagnostics
│   │
│   ├── Lesson 17.4 — MongoDB Data Encryption
│   │   ├── 17.4.1 — Encryption in Transit and at Rest
│   │   ├── 17.4.2 — Encryption Key Management
│   │   ├── 17.4.3 — Client-Side Field-Level Encryption
│   │   ├── 17.4.4 — Queryable Encryption Fundamentals
│   │   └── 17.4.5 — Encrypted Data Query Limitations and Trade-Offs
│   │
│   └── Lesson 17.5 — Production MongoDB Security
│       ├── 17.5.1 — Network Isolation and Restricted Exposure
│       ├── 17.5.2 — NoSQL Injection Prevention and Safe Query Construction
│       ├── 17.5.3 — Database Auditing and Sensitive Log Protection
│       ├── 17.5.4 — Secure Configuration and Credential Rotation
│       └── 17.5.5 — Security Updates and Access Control Validation
│
├── 18. MongoDB Backup, Restore and Disaster Recovery
│   │
│   ├── Lesson 18.1 — MongoDB Backup Fundamentals
│   │   ├── 18.1.1 — Database Failure and Data Loss Scenarios
│   │   ├── 18.1.2 — Logical Backups and Physical Snapshots
│   │   ├── 18.1.3 — Consistent Backup Requirements
│   │   ├── 18.1.4 — Recovery Point and Recovery Time Objectives
│   │   └── 18.1.5 — Backup Retention, Encryption and Verification
│   │
│   ├── Lesson 18.2 — Logical Backups with mongodump
│   │   ├── 18.2.1 — BSON Database Dumps
│   │   ├── 18.2.2 — Backing Up Databases and Collections
│   │   ├── 18.2.3 — Archive and Compressed Backup Formats
│   │   ├── 18.2.4 — Oplog Capture and Replica Set Backup Consistency
│   │   └── 18.2.5 — Logical Backup Performance and Limitations
│   │
│   ├── Lesson 18.3 — MongoDB Restoration with mongorestore
│   │   ├── 18.3.1 — Restoring BSON Dumps
│   │   ├── 18.3.2 — Selective Database and Collection Restoration
│   │   ├── 18.3.3 — Namespace Remapping and Collection Options
│   │   ├── 18.3.4 — Oplog Replay and Consistent Restoration
│   │   └── 18.3.5 — Restoring Indexes and Validating Recovered Data
│   │
│   ├── Lesson 18.4 — Physical Snapshots and Distributed Backups
│   │   ├── 18.4.1 — Filesystem and Storage Volume Snapshots
│   │   ├── 18.4.2 — WiredTiger Checkpoints and Snapshot Consistency
│   │   ├── 18.4.3 — Replica Set Physical Backup Strategies
│   │   ├── 18.4.4 — Coordinated Sharded Cluster Backups
│   │   └── 18.4.5 — Managed Continuous Backups and Point-in-Time Recovery
│   │
│   └── Lesson 18.5 — Disaster Recovery Engineering
│       ├── 18.5.1 — Recovery from Server and Storage Failures
│       ├── 18.5.2 — Recovering from Accidental Data Modification
│       ├── 18.5.3 — Regional Disaster Recovery Strategies
│       ├── 18.5.4 — Recovery Drills and Restored Environment Testing
│       └── 18.5.5 — Disaster Recovery Plans and Operational Runbooks
│
├── 19. MongoDB Monitoring, Maintenance and Production Operations
│   │
│   ├── Lesson 19.1 — MongoDB Monitoring Fundamentals
│   │   ├── 19.1.1 — Throughput, Latency and Database Availability
│   │   ├── 19.1.2 — serverStatus and Database Metrics
│   │   ├── 19.1.3 — dbStats and Collection Storage Statistics
│   │   ├── 19.1.4 — mongostat and mongotop
│   │   └── 19.1.5 — Establishing Operational Performance Baselines
│   │
│   ├── Lesson 19.2 — Query Monitoring and Profiling
│   │   ├── 19.2.1 — Active Operation Inspection with $currentOp
│   │   ├── 19.2.2 — Database Profiler and system.profile
│   │   ├── 19.2.3 — Slow Operation Thresholds and Sampling
│   │   ├── 19.2.4 — Query Statistics and Performance Diagnostics
│   │   └── 19.2.5 — Profiling Overhead and Safe Query Intervention
│   │
│   ├── Lesson 19.3 — Storage and Resource Troubleshooting
│   │   ├── 19.3.1 — WiredTiger Cache Metrics and Eviction Pressure
│   │   ├── 19.3.2 — CPU, Memory and Disk I/O Saturation
│   │   ├── 19.3.3 — Connection Limits and Admission Control
│   │   ├── 19.3.4 — Replication Lag and Oplog Growth
│   │   └── 19.3.5 — Shard Imbalance and Distributed Query Bottlenecks
│   │
│   ├── Lesson 19.4 — Database Maintenance and Lifecycle Management
│   │   ├── 19.4.1 — Collection and Index Storage Inspection
│   │   ├── 19.4.2 — Space Reclamation and Collection Compaction
│   │   ├── 19.4.3 — Collection Validation and Corruption Diagnostics
│   │   ├── 19.4.4 — Rolling Upgrades and Feature Compatibility Version
│   │   └── 19.4.5 — Configuration Changes and Maintenance Windows
│   │
│   └── Lesson 19.5 — Production Deployment and Reliability
│       ├── 19.5.1 — Self-Managed MongoDB Deployment Topologies
│       ├── 19.5.2 — Containers, Persistent Volumes and Cluster Operators
│       ├── 19.5.3 — Automated Monitoring, Alerts and Structured Logs
│       ├── 19.5.4 — Load Testing and Capacity Planning
│       └── 19.5.5 — Incident Investigation and Operational Reliability
│
├── 20. Application Integration, Change Streams and Data Migration
│   │
│   ├── Lesson 20.1 — MongoDB Application Drivers
│   │   ├── 20.1.1 — MongoDB Drivers and BSON Serialization
│   │   ├── 20.1.2 — Opening and Managing Client Connections
│   │   ├── 20.1.3 — Server Discovery and Monitoring
│   │   ├── 20.1.4 — Connection Pooling and Server Selection
│   │   └── 20.1.5 — Connection Timeouts and Driver Error Handling
│   │
│   ├── Lesson 20.2 — Application Data Access Patterns
│   │   ├── 20.2.1 — Direct Driver Operations and Object Document Mapping
│   │   ├── 20.2.2 — Mapping Documents to Application Objects
│   │   ├── 20.2.3 — Cursor Streaming and Batch Processing
│   │   ├── 20.2.4 — Session and Transaction Management
│   │   └── 20.2.5 — Idempotency, Retry Handling and Concurrent Updates
│   │
│   ├── Lesson 20.3 — MongoDB Change Streams
│   │   ├── 20.3.1 — Change Data Capture and Oplog-Based Event Delivery
│   │   ├── 20.3.2 — Collection, Database and Deployment Change Streams
│   │   ├── 20.3.3 — Operation Types and Change Event Documents
│   │   ├── 20.3.4 — Resume Tokens and Stream Recovery
│   │   └── 20.3.5 — Full Documents, Pre-Post Images and Event Processing
│   │
│   ├── Lesson 20.4 — Data Import, Export and Integration
│   │   ├── 20.4.1 — Importing JSON and CSV with mongoimport
│   │   ├── 20.4.2 — Exporting Documents with mongoexport
│   │   ├── 20.4.3 — Extended JSON and BSON Type Preservation
│   │   ├── 20.4.4 — Batch Data Loading and Transformation
│   │   └── 20.4.5 — Data Pipeline Integration and CDC Consumers
│   │
│   └── Lesson 20.5 — Schema Migration and Application Deployment
│       ├── 20.5.1 — Backward-Compatible Document Schema Evolution
│       ├── 20.5.2 — Schema Versioning and Incremental Data Migration
│       ├── 20.5.3 — Validator Changes and Index Deployment
│       ├── 20.5.4 — Integration, Concurrency and Migration Testing
│       └── 20.5.5 — Deployment Cutover and Application Rollback Planning
│
├── 21. MongoDB Atlas, Full-Text Search and Vector Search
│   │
│   ├── Lesson 21.1 — MongoDB Atlas Fundamentals
│   │   ├── 21.1.1 — Managed MongoDB Platform Architecture
│   │   ├── 21.1.2 — Organizations, Projects and Database Deployments
│   │   ├── 21.1.3 — Cluster Resources and Cloud Region Selection
│   │   ├── 21.1.4 — Database Users and Network Access Configuration
│   │   └── 21.1.5 — Secure Application Connectivity to Atlas
│   │
│   ├── Lesson 21.2 — Atlas Operational Management
│   │   ├── 21.2.1 — Managed Cluster Scaling and Resource Configuration
│   │   ├── 21.2.2 — Atlas Monitoring and Performance Advisor
│   │   ├── 21.2.3 — Managed Backups and Restore Operations
│   │   ├── 21.2.4 — Multi-Region Deployment and Private Connectivity
│   │   └── 21.2.5 — Managed Database Costs and Workload Optimization
│   │
│   ├── Lesson 21.3 — MongoDB Search Architecture
│   │   ├── 21.3.1 — Inverted Indexes and Search Engine Fundamentals
│   │   ├── 21.3.2 — Search Index Definitions and Field Mappings
│   │   ├── 21.3.3 — Analyzers, Tokenization and Text Normalization
│   │   ├── 21.3.4 — Search Query Execution with $search
│   │   └── 21.3.5 — Relevance Scoring and Index Synchronization
│   │
│   ├── Lesson 21.4 — Advanced MongoDB Search Queries
│   │   ├── 21.4.1 — Text, Phrase and Fuzzy Search
│   │   ├── 21.4.2 — Autocomplete and Search Suggestions
│   │   ├── 21.4.3 — Compound Search and Structured Filters
│   │   ├── 21.4.4 — Search Facets, Metadata and Highlighting
│   │   └── 21.4.5 — Search Relevance Evaluation and Performance Tuning
│   │
│   └── Lesson 21.5 — MongoDB Vector Search
│       ├── 21.5.1 — Embeddings and Vector Representation
│       ├── 21.5.2 — Vector Indexes, Dimensions and Similarity Metrics
│       ├── 21.5.3 — Approximate and Exact Nearest Neighbor Search
│       ├── 21.5.4 — $vectorSearch Queries and Metadata Pre-Filtering
│       └── 21.5.5 — Hybrid Retrieval, Ranking and Vector Search Evaluation
│
└── 22. End-to-End MongoDB Engineering Projects
    │
    ├── Lesson 22.1 — E-Commerce Product and Order Database
    │   ├── 22.1.1 — Flexible Product Catalog and Attribute Modeling
    │   ├── 22.1.2 — Customer, Cart and Order Relationships
    │   ├── 22.1.3 — Atomic Inventory Updates and Order Transactions
    │   ├── 22.1.4 — Product Filtering, Indexing and Search
    │   └── 22.1.5 — Sales Aggregation and Transaction Reliability Testing
    │
    ├── Lesson 22.2 — Multi-Tenant SaaS Document Database
    │   ├── 22.2.1 — Tenant-Aware Collection and Document Design
    │   ├── 22.2.2 — Schema Validation and Tenant-Scoped Unique Indexes
    │   ├── 22.2.3 — Tenant Isolation and Application Authorization
    │   ├── 22.2.4 — Tenant Data Aggregation and Export
    │   └── 22.2.5 — Security Validation and Tenant Workload Scaling
    │
    ├── Lesson 22.3 — IoT and Time-Series Analytics Platform
    │   ├── 22.3.1 — Device, Sensor and Measurement Document Modeling
    │   ├── 22.3.2 — Time-Series Collection Configuration
    │   ├── 22.3.3 — High-Volume Measurement Ingestion
    │   ├── 22.3.4 — Window Aggregations and Historical Analytics
    │   └── 22.3.5 — Data Retention, Compression and Performance Validation
    │
    ├── Lesson 22.4 — Intelligent Document Search System
    │   ├── 22.4.1 — Document Content and Metadata Modeling
    │   ├── 22.4.2 — Full-Text Indexing and Search Queries
    │   ├── 22.4.3 — Embedding Storage and Vector Retrieval
    │   ├── 22.4.4 — Hybrid Search, Filters and Result Ranking
    │   └── 22.4.5 — Search Relevance, Latency and Retrieval Validation
    │
    └── Lesson 22.5 — Production MongoDB Infrastructure
        ├── 22.5.1 — Secure Replica Set and Sharded Cluster Design
        ├── 22.5.2 — Application Connectivity and Connection Pooling
        ├── 22.5.3 — Monitoring, Index Tuning and Capacity Management
        ├── 22.5.4 — Backup, Restore and Failover Testing
        └── 22.5.5 — Production Readiness and Operational Documentation
```

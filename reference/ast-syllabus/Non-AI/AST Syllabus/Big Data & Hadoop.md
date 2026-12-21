# Big Data & Hadoop — Syllabus

**AST-style hierarchical knowledge tree**

- **Category:** Data Engineering & Analytics
- **Sections:** 10
- **Lessons:** 100
- **Sublessons:** 501
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Level:** 1 — Beginner Friendly
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.

## Complete syllabus tree

## Part 1 — Big Data Foundations and HDFS Fundamentals

### 01. Big Data and Hadoop Foundations

```text
01. Big Data and Hadoop Foundations
│
├── Lesson 1.1 — Introduction to Big Data
│   ├── 1.1.1 — What Is Big Data?
│   ├── 1.1.2 — Structured, Semi-Structured and Unstructured Data
│   ├── 1.1.3 — Volume, Velocity, Variety, Veracity and Value
│   ├── 1.1.4 — Traditional Data Processing Limitations
│   └── 1.1.5 — Real-World Big Data Applications
│
├── Lesson 1.2 — Distributed Computing Foundations
│   ├── 1.2.1 — Centralized versus Distributed Computing
│   ├── 1.2.2 — Nodes and Clusters
│   ├── 1.2.3 — Dividing Computational Work
│   ├── 1.2.4 — Communication Between Nodes
│   └── 1.2.5 — Handling Distributed System Failures
│
├── Lesson 1.3 — Scaling Data Systems
│   ├── 1.3.1 — Vertical Scaling
│   ├── 1.3.2 — Horizontal Scaling
│   ├── 1.3.3 — Data Partitioning
│   ├── 1.3.4 — Data Replication
│   └── 1.3.5 — Scalability and Performance Trade-offs
│
├── Lesson 1.4 — Introduction to Apache Hadoop
│   ├── 1.4.1 — What Is Apache Hadoop?
│   ├── 1.4.2 — Problems Hadoop Solves
│   ├── 1.4.3 — Hadoop Design Principles
│   ├── 1.4.4 — Commodity Hardware
│   └── 1.4.5 — Hadoop Use Cases and Limitations
│
├── Lesson 1.5 — Hadoop Core Architecture
│   ├── 1.5.1 — Hadoop Common
│   ├── 1.5.2 — Hadoop Distributed File System
│   ├── 1.5.3 — YARN Resource Management
│   ├── 1.5.4 — MapReduce Processing Framework
│   └── 1.5.5 — Interaction Between Hadoop Components
│
├── Lesson 1.6 — Hadoop Cluster Architecture
│   ├── 1.6.1 — Master and Worker Roles
│   ├── 1.6.2 — Storage and Compute Nodes
│   ├── 1.6.3 — Cluster Network Topology
│   ├── 1.6.4 — Distributed Services and Daemons
│   └── 1.6.5 — End-to-End Cluster Operations
│
├── Lesson 1.7 — Data Locality and Fault Tolerance
│   ├── 1.7.1 — Moving Computation Toward Data
│   ├── 1.7.2 — Network Transfer Costs
│   ├── 1.7.3 — Replicated Data Availability
│   ├── 1.7.4 — Failure Detection and Recovery
│   └── 1.7.5 — Data Locality versus Resource Availability
│
├── Lesson 1.8 — Hadoop Deployment Modes
│   ├── 1.8.1 — Standalone Mode
│   ├── 1.8.2 — Pseudo-Distributed Mode
│   ├── 1.8.3 — Fully Distributed Mode
│   ├── 1.8.4 — On-Premises versus Cloud Deployment
│   └── 1.8.5 — Choosing a Deployment Mode
│
├── Lesson 1.9 — Hadoop Environment Setup
│   ├── 1.9.1 — Linux and Java Prerequisites
│   ├── 1.9.2 — Installing Hadoop
│   ├── 1.9.3 — Environment Variables and SSH
│   ├── 1.9.4 — Hadoop Configuration Files
│   └── 1.9.5 — Starting and Verifying Services
│
└── Lesson 1.10 — First Hadoop Data Pipeline
    ├── 1.10.1 — Preparing an Input Dataset
    ├── 1.10.2 — Uploading Data to Hadoop
    ├── 1.10.3 — Submitting a Processing Job
    ├── 1.10.4 — Reading Processing Results
    └── 1.10.5 — Tracing the Complete Data Flow
```

---

### 02. HDFS Fundamentals

```text
02. HDFS Fundamentals
│
├── Lesson 2.1 — Introduction to HDFS
│   ├── 2.1.1 — Purpose of Distributed File Storage
│   ├── 2.1.2 — HDFS Design Goals
│   ├── 2.1.3 — Large Files and Sequential Access
│   ├── 2.1.4 — Write-Once, Read-Many Access
│   └── 2.1.5 — HDFS versus Local File Systems
│
├── Lesson 2.2 — HDFS Blocks
│   ├── 2.2.1 — File-to-Block Transformation
│   ├── 2.2.2 — Configurable Block Sizes
│   ├── 2.2.3 — Calculating the Number of Blocks
│   ├── 2.2.4 — Block Distribution Across Nodes
│   └── 2.2.5 — Partial Blocks and Storage Consumption
│
├── Lesson 2.3 — NameNode
│   ├── 2.3.1 — NameNode Responsibilities
│   ├── 2.3.2 — File System Namespace
│   ├── 2.3.3 — File and Block Metadata
│   ├── 2.3.4 — In-Memory Metadata Management
│   └── 2.3.5 — NameNode and Client Communication
│
├── Lesson 2.4 — DataNodes
│   ├── 2.4.1 — DataNode Responsibilities
│   ├── 2.4.2 — Physical Block Storage
│   ├── 2.4.3 — Heartbeat Messages
│   ├── 2.4.4 — Block Reports
│   └── 2.4.5 — DataNode and NameNode Coordination
│
├── Lesson 2.5 — HDFS Replication
│   ├── 2.5.1 — Replication Factor
│   ├── 2.5.2 — Replica Placement
│   ├── 2.5.3 — Calculating Replicated Storage
│   ├── 2.5.4 — Under-Replicated Blocks
│   └── 2.5.5 — Automatic Re-Replication
│
├── Lesson 2.6 — HDFS Read Mechanism
│   ├── 2.6.1 — Client Metadata Request
│   ├── 2.6.2 — Locating Block Replicas
│   ├── 2.6.3 — Reading from DataNodes
│   ├── 2.6.4 — Reconstructing the Original File
│   └── 2.6.5 — Read Failure and Replica Selection
│
├── Lesson 2.7 — HDFS Write Mechanism
│   ├── 2.7.1 — Creating a File
│   ├── 2.7.2 — Allocating Block Replicas
│   ├── 2.7.3 — DataNode Write Pipeline
│   ├── 2.7.4 — Packet Acknowledgments
│   └── 2.7.5 — Completing the File Write
│
├── Lesson 2.8 — HDFS Files and Directories
│   ├── 2.8.1 — HDFS Directory Hierarchy
│   ├── 2.8.2 — Absolute and Relative Paths
│   ├── 2.8.3 — File Ownership
│   ├── 2.8.4 — File Permissions
│   └── 2.8.5 — Organizing Large Datasets
│
├── Lesson 2.9 — HDFS Command-Line Operations
│   ├── 2.9.1 — Listing Files and Creating Directories
│   ├── 2.9.2 — Uploading and Downloading Files
│   ├── 2.9.3 — Viewing File Contents
│   ├── 2.9.4 — Copying, Moving and Removing Files
│   └── 2.9.5 — Inspecting Storage Usage
│
└── Lesson 2.10 — Programmatic HDFS Access
    ├── 2.10.1 — Hadoop FileSystem API
    ├── 2.10.2 — HDFS Configuration Objects
    ├── 2.10.3 — Reading and Writing File Streams
    ├── 2.10.4 — WebHDFS REST API
    └── 2.10.5 — Handling File Operation Errors
```

---

## Part 2 — HDFS Internals and YARN

### 03. HDFS Internals and Reliability

```text
03. HDFS Internals and Reliability
│
├── Lesson 3.1 — HDFS Metadata Persistence
│   ├── 3.1.1 — FsImage
│   ├── 3.1.2 — Edit Logs
│   ├── 3.1.3 — Namespace Changes
│   ├── 3.1.4 — Metadata Checkpointing
│   └── 3.1.5 — Restoring Metadata During Startup
│
├── Lesson 3.2 — NameNode Checkpointing
│   ├── 3.2.1 — Secondary NameNode
│   ├── 3.2.2 — Downloading Metadata Files
│   ├── 3.2.3 — Merging FsImage and Edit Logs
│   ├── 3.2.4 — Checkpoint Scheduling
│   └── 3.2.5 — Checkpointing versus High Availability
│
├── Lesson 3.3 — Rack Awareness
│   ├── 3.3.1 — Network Rack Topology
│   ├── 3.3.2 — Same-Rack and Cross-Rack Communication
│   ├── 3.3.3 — Rack-Aware Replica Placement
│   ├── 3.3.4 — Rack Failure Scenarios
│   └── 3.3.5 — Network Bandwidth Optimization
│
├── Lesson 3.4 — HDFS Data Integrity
│   ├── 3.4.1 — Data Corruption
│   ├── 3.4.2 — Block Checksums
│   ├── 3.4.3 — Checksum Verification During Reads
│   ├── 3.4.4 — Corrupted Block Recovery
│   └── 3.4.5 — Block Scanning
│
├── Lesson 3.5 — HDFS Failure Recovery
│   ├── 3.5.1 — Missing Heartbeats
│   ├── 3.5.2 — Dead DataNode Detection
│   ├── 3.5.3 — Locating Remaining Replicas
│   ├── 3.5.4 — Re-Replication Workflows
│   └── 3.5.5 — Recovery from Write Pipeline Failures
│
├── Lesson 3.6 — HDFS High Availability
│   ├── 3.6.1 — Single Point of Failure
│   ├── 3.6.2 — Active and Standby NameNodes
│   ├── 3.6.3 — JournalNodes and Shared Edit Logs
│   ├── 3.6.4 — ZooKeeper Failover Controller
│   └── 3.6.5 — Automatic Failover and Fencing
│
├── Lesson 3.7 — HDFS Federation
│   ├── 3.7.1 — Namespace Scalability
│   ├── 3.7.2 — Multiple NameNodes
│   ├── 3.7.3 — Independent Block Pools
│   ├── 3.7.4 — Shared DataNode Infrastructure
│   └── 3.7.5 — Federation versus High Availability
│
├── Lesson 3.8 — HDFS Snapshots and Quotas
│   ├── 3.8.1 — Point-in-Time Directory Snapshots
│   ├── 3.8.2 — Snapshot Creation and Restoration
│   ├── 3.8.3 — Namespace Quotas
│   ├── 3.8.4 — Storage Space Quotas
│   └── 3.8.5 — Preventing Accidental Data Loss
│
├── Lesson 3.9 — HDFS Erasure Coding
│   ├── 3.9.1 — Replication Storage Overhead
│   ├── 3.9.2 — Data and Parity Units
│   ├── 3.9.3 — Reconstructing Missing Data Units
│   ├── 3.9.4 — Erasure Coding Storage Calculations
│   └── 3.9.5 — Replication versus Erasure Coding
│
└── Lesson 3.10 — HDFS Storage Optimization
    ├── 3.10.1 — Uneven Block Distribution
    ├── 3.10.2 — HDFS Balancer
    ├── 3.10.3 — Storage Types and Storage Policies
    ├── 3.10.4 — HDFS Mover and Disk Balancer
    └── 3.10.5 — The Small Files Problem
```

---

### 04. YARN and Cluster Resource Management

```text
04. YARN and Cluster Resource Management
│
├── Lesson 4.1 — Introduction to YARN
│   ├── 4.1.1 — Distributed Resource Management
│   ├── 4.1.2 — Separating Processing from Scheduling
│   ├── 4.1.3 — Resource Allocation
│   ├── 4.1.4 — Application Execution
│   └── 4.1.5 — Multiple Processing Frameworks
│
├── Lesson 4.2 — ResourceManager
│   ├── 4.2.1 — ResourceManager Responsibilities
│   ├── 4.2.2 — ApplicationsManager
│   ├── 4.2.3 — Cluster Scheduler
│   ├── 4.2.4 — Tracking Available Resources
│   └── 4.2.5 — Application Admission
│
├── Lesson 4.3 — NodeManager
│   ├── 4.3.1 — NodeManager Responsibilities
│   ├── 4.3.2 — Monitoring Node Resources
│   ├── 4.3.3 — Launching Containers
│   ├── 4.3.4 — Container Lifecycle Management
│   └── 4.3.5 — Node Health Reporting
│
├── Lesson 4.4 — ApplicationMaster
│   ├── 4.4.1 — Application-Specific Coordination
│   ├── 4.4.2 — Registering with ResourceManager
│   ├── 4.4.3 — Requesting Containers
│   ├── 4.4.4 — Tracking Application Tasks
│   └── 4.4.5 — Application Completion
│
├── Lesson 4.5 — YARN Containers
│   ├── 4.5.1 — What Is a YARN Container?
│   ├── 4.5.2 — Memory and Virtual CPU Resources
│   ├── 4.5.3 — Resource Request Capabilities
│   ├── 4.5.4 — Container Allocation and Execution
│   └── 4.5.5 — Resource Isolation and Limits
│
├── Lesson 4.6 — YARN Application Lifecycle
│   ├── 4.6.1 — Application Submission
│   ├── 4.6.2 — ApplicationMaster Initialization
│   ├── 4.6.3 — Resource Negotiation
│   ├── 4.6.4 — Distributed Task Execution
│   └── 4.6.5 — Cleanup and Final Status
│
├── Lesson 4.7 — YARN Scheduling Strategies
│   ├── 4.7.1 — Scheduling Objectives
│   ├── 4.7.2 — FIFO Scheduling
│   ├── 4.7.3 — Capacity Scheduler
│   ├── 4.7.4 — Fair Scheduling Concepts
│   └── 4.7.5 — Queue-Based Resource Distribution
│
├── Lesson 4.8 — YARN Resource Allocation
│   ├── 4.8.1 — Scheduling Queues
│   ├── 4.8.2 — Queue Capacity and Limits
│   ├── 4.8.3 — Container Resource Calculations
│   ├── 4.8.4 — Resource Preemption
│   └── 4.8.5 — Workload and User Isolation
│
├── Lesson 4.9 — YARN Failure Handling
│   ├── 4.9.1 — Container Failure
│   ├── 4.9.2 — ApplicationMaster Restart
│   ├── 4.9.3 — NodeManager Failure
│   ├── 4.9.4 — ResourceManager High Availability
│   └── 4.9.5 — Application Retry Policies
│
└── Lesson 4.10 — Monitoring YARN Applications
    ├── 4.10.1 — ResourceManager Web Interface
    ├── 4.10.2 — YARN Application Commands
    ├── 4.10.3 — Application States and Diagnostics
    ├── 4.10.4 — Container Logs and Log Aggregation
    └── 4.10.5 — Identifying Resource Bottlenecks
```

---

## Part 3 — MapReduce and Distributed Processing

### 05. MapReduce Foundations

```text
05. MapReduce Foundations
│
├── Lesson 5.1 — Introduction to MapReduce
│   ├── 5.1.1 — Distributed Batch Processing
│   ├── 5.1.2 — Key-Value Data Representation
│   ├── 5.1.3 — Map and Reduce Functions
│   ├── 5.1.4 — Parallel Task Execution
│   └── 5.1.5 — Suitable MapReduce Workloads
│
├── Lesson 5.2 — MapReduce Execution Model
│   ├── 5.2.1 — Input Dataset
│   ├── 5.2.2 — Input Splitting
│   ├── 5.2.3 — Mapping Stage
│   ├── 5.2.4 — Shuffle, Sort and Reduce Stages
│   └── 5.2.5 — Distributed Output Generation
│
├── Lesson 5.3 — InputSplits and RecordReaders
│   ├── 5.3.1 — InputFormat Responsibilities
│   ├── 5.3.2 — InputSplits versus HDFS Blocks
│   ├── 5.3.3 — RecordReader Responsibilities
│   ├── 5.3.4 — Transforming Files into Records
│   └── 5.3.5 — Calculating Map Task Counts
│
├── Lesson 5.4 — Mapper Processing
│   ├── 5.4.1 — Mapper Input Records
│   ├── 5.4.2 — Map Function Execution
│   ├── 5.4.3 — Emitting Intermediate Key-Value Pairs
│   ├── 5.4.4 — Filtering and Transforming Records
│   └── 5.4.5 — Mapper Parallelism
│
├── Lesson 5.5 — Combiner Processing
│   ├── 5.5.1 — Local Aggregation
│   ├── 5.5.2 — Reducing Intermediate Data
│   ├── 5.5.3 — Associative and Commutative Operations
│   ├── 5.5.4 — Optional Combiner Execution
│   └── 5.5.5 — Combiner Correctness Limitations
│
├── Lesson 5.6 — Partitioners
│   ├── 5.6.1 — Intermediate Key Distribution
│   ├── 5.6.2 — Hash Partitioning
│   ├── 5.6.3 — Partition Number Calculation
│   ├── 5.6.4 — Mapping Partitions to Reducers
│   └── 5.6.5 — Custom Partitioning
│
├── Lesson 5.7 — Shuffle and Sort
│   ├── 5.7.1 — Transferring Intermediate Map Output
│   ├── 5.7.2 — Sorting Intermediate Keys
│   ├── 5.7.3 — Merging Sorted Data
│   ├── 5.7.4 — Grouping Values by Key
│   └── 5.7.5 — Network and Disk Transfer Costs
│
├── Lesson 5.8 — Reducer Processing
│   ├── 5.8.1 — Grouped Reducer Inputs
│   ├── 5.8.2 — Applying Reduce Functions
│   ├── 5.8.3 — Aggregation and Summarization
│   ├── 5.8.4 — Writing Final Key-Value Pairs
│   └── 5.8.5 — Reducer Parallelism
│
├── Lesson 5.9 — MapReduce Output Formats
│   ├── 5.9.1 — OutputFormat Responsibilities
│   ├── 5.9.2 — RecordWriter
│   ├── 5.9.3 — Reducer Output Part Files
│   ├── 5.9.4 — Map-Only Job Output
│   └── 5.9.5 — OutputCommitter and Successful Completion
│
└── Lesson 5.10 — MapReduce Word Count
    ├── 5.10.1 — Tokenizing Input Text
    ├── 5.10.2 — Generating Word-Key Pairs
    ├── 5.10.3 — Local Counting with a Combiner
    ├── 5.10.4 — Grouping and Summing Word Counts
    └── 5.10.5 — Tracing the Complete Word Count Pipeline
```

---

### 06. MapReduce Development and Optimization

```text
06. MapReduce Development and Optimization
│
├── Lesson 6.1 — Developing MapReduce Applications
│   ├── 6.1.1 — Java MapReduce Project Structure
│   ├── 6.1.2 — Implementing the Mapper Class
│   ├── 6.1.3 — Implementing the Reducer Class
│   ├── 6.1.4 — Configuring the Job Driver
│   └── 6.1.5 — Packaging and Submitting a Job
│
├── Lesson 6.2 — Hadoop Data Types and Serialization
│   ├── 6.2.1 — Writable Interface
│   ├── 6.2.2 — Text and Numeric Writables
│   ├── 6.2.3 — WritableComparable
│   ├── 6.2.4 — Serialization and Deserialization
│   └── 6.2.5 — Custom Writable Records
│
├── Lesson 6.3 — Hadoop Streaming
│   ├── 6.3.1 — Language-Independent MapReduce
│   ├── 6.3.2 — Standard Input and Standard Output
│   ├── 6.3.3 — Developing Python Mappers
│   ├── 6.3.4 — Developing Python Reducers
│   └── 6.3.5 — Running Streaming Jobs
│
├── Lesson 6.4 — Distributed Filtering and Aggregation
│   ├── 6.4.1 — Selecting Matching Records
│   ├── 6.4.2 — Distributed Counting
│   ├── 6.4.3 — Sum, Minimum and Maximum
│   ├── 6.4.4 — Computing Distributed Averages
│   └── 6.4.5 — Grouped Data Aggregations
│
├── Lesson 6.5 — Distributed Sorting and Top-K Processing
│   ├── 6.5.1 — Key-Based Sorting
│   ├── 6.5.2 — Composite Keys
│   ├── 6.5.3 — Secondary Sorting
│   ├── 6.5.4 — Total-Order Sorting
│   └── 6.5.5 — Finding Top-K Records
│
├── Lesson 6.6 — Distributed Joins
│   ├── 6.6.1 — Joining Related Datasets
│   ├── 6.6.2 — Reduce-Side Joins
│   ├── 6.6.3 — Map-Side Joins
│   ├── 6.6.4 — Distributing Small Lookup Tables
│   └── 6.6.5 — Choosing a Join Strategy
│
├── Lesson 6.7 — MapReduce Job Diagnostics
│   ├── 6.7.1 — Task and Attempt Identifiers
│   ├── 6.7.2 — Built-In Hadoop Counters
│   ├── 6.7.3 — Custom Application Counters
│   ├── 6.7.4 — JobHistory Server
│   └── 6.7.5 — Debugging Failed Tasks
│
├── Lesson 6.8 — Task Scheduling and Recovery
│   ├── 6.8.1 — Data-Local Map Task Scheduling
│   ├── 6.8.2 — Task Attempts and Retries
│   ├── 6.8.3 — Slow Tasks and Stragglers
│   ├── 6.8.4 — Speculative Execution
│   └── 6.8.5 — Avoiding Duplicate Output
│
├── Lesson 6.9 — MapReduce Performance Optimization
│   ├── 6.9.1 — Choosing Mapper and Reducer Counts
│   ├── 6.9.2 — Intermediate Data Compression
│   ├── 6.9.3 — Map Output Buffering and Spilling
│   ├── 6.9.4 — Shuffle and Merge Optimization
│   └── 6.9.5 — Identifying and Reducing Data Skew
│
└── Lesson 6.10 — Multi-Stage MapReduce Pipelines
    ├── 6.10.1 — Breaking Problems into Processing Stages
    ├── 6.10.2 — Intermediate Dataset Generation
    ├── 6.10.3 — Chaining Dependent Jobs
    ├── 6.10.4 — Managing Intermediate Storage
    └── 6.10.5 — Recovering from Pipeline Failures
```

---

## Part 4 — Data Engineering and Hadoop Ecosystem

### 07. Big Data Storage Formats and Data Pipelines

```text
07. Big Data Storage Formats and Data Pipelines
│
├── Lesson 7.1 — Big Data File Formats
│   ├── 7.1.1 — Plain Text and CSV
│   ├── 7.1.2 — JSON and JSON Lines
│   ├── 7.1.3 — Binary Data Formats
│   ├── 7.1.4 — Row-Oriented versus Column-Oriented Storage
│   └── 7.1.5 — Choosing a File Format
│
├── Lesson 7.2 — Hadoop SequenceFiles
│   ├── 7.2.1 — Binary Key-Value Storage
│   ├── 7.2.2 — SequenceFile Structure
│   ├── 7.2.3 — Record and Block Compression
│   ├── 7.2.4 — Reading and Writing SequenceFiles
│   └── 7.2.5 — Consolidating Small Files
│
├── Lesson 7.3 — Apache Avro
│   ├── 7.3.1 — Schema-Based Serialization
│   ├── 7.3.2 — Avro Records and Data Types
│   ├── 7.3.3 — Avro Container Files
│   ├── 7.3.4 — Schema Evolution
│   └── 7.3.5 — Data Exchange Between Systems
│
├── Lesson 7.4 — Apache Parquet
│   ├── 7.4.1 — Columnar Storage
│   ├── 7.4.2 — Row Groups, Column Chunks and Pages
│   ├── 7.4.3 — Column Projection
│   ├── 7.4.4 — Predicate Pushdown and Statistics
│   └── 7.4.5 — Parquet Analytical Performance
│
├── Lesson 7.5 — Apache ORC
│   ├── 7.5.1 — Optimized Row Columnar Storage
│   ├── 7.5.2 — Stripes and Column Data Streams
│   ├── 7.5.3 — Compression and Encoding
│   ├── 7.5.4 — Indexes and Data Skipping
│   └── 7.5.5 — ORC versus Parquet
│
├── Lesson 7.6 — Big Data Compression
│   ├── 7.6.1 — Storage and Network Savings
│   ├── 7.6.2 — Gzip, Bzip2, Snappy and Zstandard
│   ├── 7.6.3 — Splittable and Non-Splittable Compression
│   ├── 7.6.4 — Compression Ratio Calculations
│   └── 7.6.5 — CPU and Storage Trade-offs
│
├── Lesson 7.7 — Dataset Partitioning and Organization
│   ├── 7.7.1 — Partition Columns
│   ├── 7.7.2 — Directory-Based Partitioning
│   ├── 7.7.3 — Partition Pruning
│   ├── 7.7.4 — Choosing Partition Granularity
│   └── 7.7.5 — Partitioning versus Bucketing
│
├── Lesson 7.8 — Big Data Ingestion
│   ├── 7.8.1 — Batch and Streaming Ingestion
│   ├── 7.8.2 — Full and Incremental Loads
│   ├── 7.8.3 — File-Based Data Ingestion
│   ├── 7.8.4 — Database and Event Data Sources
│   └── 7.8.5 — Handling Duplicate and Failed Loads
│
├── Lesson 7.9 — ETL and ELT on Hadoop
│   ├── 7.9.1 — Extract, Transform and Load
│   ├── 7.9.2 — Extract, Load and Transform
│   ├── 7.9.3 — Data Cleaning and Type Conversion
│   ├── 7.9.4 — Data Enrichment and Validation
│   └── 7.9.5 — Raw, Processed and Curated Data Zones
│
└── Lesson 7.10 — Reliable Data Pipeline Design
    ├── 7.10.1 — Pipeline Stage Dependencies
    ├── 7.10.2 — Idempotent Data Processing
    ├── 7.10.3 — Incremental Checkpoints
    ├── 7.10.4 — Data Quality Checks and Rejected Records
    └── 7.10.5 — Retries, Backfills and Recovery
```

---

### 08. Apache Hadoop Ecosystem

```text
08. Apache Hadoop Ecosystem
│
├── Lesson 8.1 — Hadoop Ecosystem Architecture
│   ├── 8.1.1 — Storage Layer
│   ├── 8.1.2 — Resource Management Layer
│   ├── 8.1.3 — Processing and Query Engines
│   ├── 8.1.4 — Ingestion and Coordination Services
│   └── 8.1.5 — End-to-End Ecosystem Integration
│
├── Lesson 8.2 — Apache Hive Foundations
│   ├── 8.2.1 — SQL-Based Big Data Processing
│   ├── 8.2.2 — Hive Architecture
│   ├── 8.2.3 — Hive Metastore
│   ├── 8.2.4 — Schema-on-Read
│   └── 8.2.5 — Query Execution Lifecycle
│
├── Lesson 8.3 — Hive Tables and Queries
│   ├── 8.3.1 — Managed and External Tables
│   ├── 8.3.2 — Table Creation and Data Loading
│   ├── 8.3.3 — Filtering and Aggregation
│   ├── 8.3.4 — Partitioned and Bucketed Tables
│   └── 8.3.5 — Joins and Analytical Queries
│
├── Lesson 8.4 — Apache HBase Foundations
│   ├── 8.4.1 — Random Access to Large Datasets
│   ├── 8.4.2 — Row Keys and Column Families
│   ├── 8.4.3 — HMaster and RegionServers
│   ├── 8.4.4 — Regions and HDFS Integration
│   └── 8.4.5 — HBase Read and Write Operations
│
├── Lesson 8.5 — Apache ZooKeeper
│   ├── 8.5.1 — Distributed Coordination
│   ├── 8.5.2 — ZooKeeper Ensemble
│   ├── 8.5.3 — ZNodes and Watches
│   ├── 8.5.4 — Leader Election and Failure Detection
│   └── 8.5.5 — Hadoop Ecosystem Coordination
│
├── Lesson 8.6 — Apache Spark with Hadoop
│   ├── 8.6.1 — Spark versus MapReduce
│   ├── 8.6.2 — In-Memory and Disk-Based Processing
│   ├── 8.6.3 — Accessing HDFS from Spark
│   ├── 8.6.4 — Running Spark Applications on YARN
│   └── 8.6.5 — Processing Distributed DataFrames
│
├── Lesson 8.7 — Apache Tez and Distributed Query Engines
│   ├── 8.7.1 — Directed Acyclic Graph Processing
│   ├── 8.7.2 — Tez Execution Vertices and Edges
│   ├── 8.7.3 — Reducing Intermediate Disk Operations
│   ├── 8.7.4 — Hive Query Execution with Tez
│   └── 8.7.5 — Batch versus Interactive Query Engines
│
├── Lesson 8.8 — Data Ingestion Ecosystem
│   ├── 8.8.1 — Apache Kafka and Event Streams
│   ├── 8.8.2 — Connector-Based Data Ingestion
│   ├── 8.8.3 — Apache NiFi Data Flows
│   ├── 8.8.4 — Sqoop and Flume as Legacy Tools
│   └── 8.8.5 — Designing Source-to-HDFS Pipelines
│
├── Lesson 8.9 — Workflow Orchestration
│   ├── 8.9.1 — Scheduled Data Processing
│   ├── 8.9.2 — Workflow Dependency Graphs
│   ├── 8.9.3 — Apache Airflow Integration
│   ├── 8.9.4 — Legacy Apache Oozie Workflows
│   └── 8.9.5 — Monitoring and Retrying Workflow Tasks
│
└── Lesson 8.10 — Hadoop and Modern Data Platforms
    ├── 8.10.1 — HDFS versus Cloud Object Storage
    ├── 8.10.2 — Distributed Data Lakes
    ├── 8.10.3 — Apache Iceberg, Delta Lake and Apache Hudi
    ├── 8.10.4 — Hadoop-Compatible Storage Interfaces
    └── 8.10.5 — Modernizing Legacy Hadoop Workloads
```

---

## Part 5 — Administration, Security and Practical Projects

### 09. Hadoop Administration, Security and Monitoring

```text
09. Hadoop Administration, Security and Monitoring
│
├── Lesson 9.1 — Hadoop Configuration Management
│   ├── 9.1.1 — core-site.xml
│   ├── 9.1.2 — hdfs-site.xml
│   ├── 9.1.3 — yarn-site.xml
│   ├── 9.1.4 — mapred-site.xml
│   └── 9.1.5 — Managing Cluster-Wide Configuration
│
├── Lesson 9.2 — Cluster Hardware and Capacity Planning
│   ├── 9.2.1 — CPU, Memory, Disk and Network Requirements
│   ├── 9.2.2 — Raw versus Usable Storage Capacity
│   ├── 9.2.3 — Replication and Storage Overhead
│   ├── 9.2.4 — Compute Resource Estimation
│   └── 9.2.5 — Planning for Cluster Growth
│
├── Lesson 9.3 — Cluster Node Administration
│   ├── 9.3.1 — Adding New Worker Nodes
│   ├── 9.3.2 — Node Commissioning
│   ├── 9.3.3 — Safe Node Decommissioning
│   ├── 9.3.4 — Balancing Data After Topology Changes
│   └── 9.3.5 — Maintenance and Service Verification
│
├── Lesson 9.4 — HDFS Health and Maintenance
│   ├── 9.4.1 — HDFS Health Reports
│   ├── 9.4.2 — HDFS File System Check
│   ├── 9.4.3 — NameNode Safe Mode
│   ├── 9.4.4 — Missing and Under-Replicated Blocks
│   └── 9.4.5 — Diagnosing Common Storage Failures
│
├── Lesson 9.5 — Hadoop Authentication
│   ├── 9.5.1 — Authentication versus Authorization
│   ├── 9.5.2 — Simple Authentication Limitations
│   ├── 9.5.3 — Kerberos Principals and Tickets
│   ├── 9.5.4 — Keytabs and Service Authentication
│   └── 9.5.5 — Delegation Tokens for Distributed Jobs
│
├── Lesson 9.6 — Hadoop Authorization and Access Control
│   ├── 9.6.1 — HDFS Users and Groups
│   ├── 9.6.2 — Owner, Group and Other Permissions
│   ├── 9.6.3 — HDFS Access Control Lists
│   ├── 9.6.4 — Service-Level Authorization
│   └── 9.6.5 — Least-Privilege Access Design
│
├── Lesson 9.7 — Hadoop Data Encryption
│   ├── 9.7.1 — Encryption at Rest and in Transit
│   ├── 9.7.2 — HDFS Encryption Zones
│   ├── 9.7.3 — Hadoop Key Management Server
│   ├── 9.7.4 — Encrypted Data Transfer
│   └── 9.7.5 — Encryption Key Lifecycle
│
├── Lesson 9.8 — Data Governance and Auditing
│   ├── 9.8.1 — Data Catalogs and Metadata
│   ├── 9.8.2 — Data Ownership and Classification
│   ├── 9.8.3 — Apache Ranger Access Policies
│   ├── 9.8.4 — Apache Atlas and Data Lineage
│   └── 9.8.5 — Audit Logs and Retention Policies
│
├── Lesson 9.9 — Hadoop Monitoring and Observability
│   ├── 9.9.1 — Cluster Metrics and Health Indicators
│   ├── 9.9.2 — Hadoop Metrics and JMX
│   ├── 9.9.3 — JVM Memory and Garbage Collection
│   ├── 9.9.4 — Centralized Logs and Monitoring Dashboards
│   └── 9.9.5 — Alerting and Root Cause Analysis
│
└── Lesson 9.10 — Backup and Disaster Recovery
    ├── 9.10.1 — Backup versus Replication
    ├── 9.10.2 — NameNode Metadata Backups
    ├── 9.10.3 — Distributed Copy with DistCp
    ├── 9.10.4 — Recovery Point and Recovery Time Objectives
    └── 9.10.5 — Disaster Recovery Testing
```

---

### 10. Performance Engineering and Practical Projects

```text
10. Performance Engineering and Practical Projects
│
├── Lesson 10.1 — Hadoop Performance Fundamentals
│   ├── 10.1.1 — Throughput and Latency
│   ├── 10.1.2 — CPU-Bound and I/O-Bound Workloads
│   ├── 10.1.3 — Disk and Network Bottlenecks
│   ├── 10.1.4 — Parallelism and Processing Overhead
│   └── 10.1.5 — Measuring End-to-End Performance
│
├── Lesson 10.2 — Hadoop Benchmarking
│   ├── 10.2.1 — Benchmark Design
│   ├── 10.2.2 — TestDFSIO Read and Write Tests
│   ├── 10.2.3 — TeraGen Dataset Generation
│   ├── 10.2.4 — TeraSort and TeraValidate
│   └── 10.2.5 — Interpreting Benchmark Results
│
├── Lesson 10.3 — Storage and Compute Cost Optimization
│   ├── 10.3.1 — Storage Capacity Utilization
│   ├── 10.3.2 — Compression and Erasure Coding Savings
│   ├── 10.3.3 — Container Sizing and Resource Utilization
│   ├── 10.3.4 — Workload Consolidation
│   └── 10.3.5 — Balancing Cost, Performance and Reliability
│
├── Lesson 10.4 — Project: Distributed Log Analytics
│   ├── 10.4.1 — Collecting Application Logs
│   ├── 10.4.2 — Organizing Logs in HDFS
│   ├── 10.4.3 — Parsing and Filtering Log Records
│   ├── 10.4.4 — Aggregating Errors and Traffic
│   └── 10.4.5 — Generating Analytical Reports
│
├── Lesson 10.5 — Project: E-Commerce Sales Analytics
│   ├── 10.5.1 — Loading Transaction Datasets
│   ├── 10.5.2 — Cleaning Invalid Sales Records
│   ├── 10.5.3 — Revenue and Product Aggregations
│   ├── 10.5.4 — Joining Product and Customer Datasets
│   └── 10.5.5 — Publishing Curated Sales Data
│
├── Lesson 10.6 — Project: Hive Data Warehouse
│   ├── 10.6.1 — Designing Fact and Dimension Tables
│   ├── 10.6.2 — Creating External and Managed Tables
│   ├── 10.6.3 — Loading Partitioned Columnar Data
│   ├── 10.6.4 — Executing Analytical SQL Queries
│   └── 10.6.5 — Validating Query Results and Performance
│
├── Lesson 10.7 — Project: Event Data Processing Pipeline
│   ├── 10.7.1 — Producing Application Events
│   ├── 10.7.2 — Ingesting Events Through Kafka
│   ├── 10.7.3 — Writing Event Batches to HDFS
│   ├── 10.7.4 — Processing Events with Spark
│   └── 10.7.5 — Handling Late and Duplicate Events
│
├── Lesson 10.8 — Project: Distributed HBase Application
│   ├── 10.8.1 — Designing a Row-Key Strategy
│   ├── 10.8.2 — Creating Column Families
│   ├── 10.8.3 — Inserting and Retrieving Records
│   ├── 10.8.4 — Performing Efficient Range Scans
│   └── 10.8.5 — Evaluating Data Distribution
│
├── Lesson 10.9 — Project: Fault-Tolerant Hadoop Cluster
│   ├── 10.9.1 — Designing a Multi-Node Test Cluster
│   ├── 10.9.2 — Configuring Replication and Scheduling
│   ├── 10.9.3 — Simulating Worker Node Failures
│   ├── 10.9.4 — Observing Task Recovery and Re-Replication
│   └── 10.9.5 — Verifying Cluster Health After Recovery
│
└── Lesson 10.10 — Capstone: End-to-End Big Data Platform
    ├── 10.10.1 — Designing the Platform Architecture
    ├── 10.10.2 — Building Data Ingestion Pipelines
    ├── 10.10.3 — Distributed Storage and Processing
    ├── 10.10.4 — Analytical Query and Serving Layers
    ├── 10.10.5 — Security, Governance and Monitoring
    └── 10.10.6 — Testing, Optimization and Deployment
```

---

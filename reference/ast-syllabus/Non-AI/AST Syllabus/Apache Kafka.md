# Apache Kafka — Syllabus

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
- Treat Apache Kafka as an independent curriculum focused on KRaft-based Kafka, event streaming, integration, processing and production operations.

## Complete syllabus tree

```text
Apache Kafka
│
├── 01. Apache Kafka Foundations
│
│   ├── Lesson 1.1 — Introduction to Apache Kafka
│   │   ├── 1.1.1 — What Is Apache Kafka?
│   │   ├── 1.1.2 — Why Event Streaming Exists
│   │   ├── 1.1.3 — Kafka vs. Traditional Message Queues
│   │   ├── 1.1.4 — Kafka as a Distributed Event Log
│   │   └── 1.1.5 — Real-World Kafka Use Cases
│   │
│   ├── Lesson 1.2 — Event-Driven Architecture
│   │   ├── 1.2.1 — Events and Event Producers
│   │   ├── 1.2.2 — Event Consumers and Subscribers
│   │   ├── 1.2.3 — Publish-Subscribe Communication
│   │   ├── 1.2.4 — Asynchronous Processing and Decoupling
│   │   └── 1.2.5 — Event-Driven Data Flow
│   │
│   ├── Lesson 1.3 — Core Kafka Concepts
│   │   ├── 1.3.1 — Kafka Clusters and Brokers
│   │   ├── 1.3.2 — Topics and Partitions
│   │   ├── 1.3.3 — Records and Record Keys
│   │   ├── 1.3.4 — Offsets and Ordering
│   │   └── 1.3.5 — Producers and Consumers
│   │
│   ├── Lesson 1.4 — Kafka Ecosystem Overview
│   │   ├── 1.4.1 — Kafka Broker and Client APIs
│   │   ├── 1.4.2 — Kafka Connect
│   │   ├── 1.4.3 — Kafka Streams
│   │   ├── 1.4.4 — Schema Registries
│   │   └── 1.4.5 — Kafka and External Stream Processors
│   │
│   └── Lesson 1.5 — Local Kafka Setup
│       ├── 1.5.1 — Java and Runtime Prerequisites
│       ├── 1.5.2 — Running Kafka in KRaft Mode
│       ├── 1.5.3 — Creating a Local Topic
│       ├── 1.5.4 — Producing and Consuming Test Messages
│       └── 1.5.5 — Inspecting Logs and Stopping Kafka
│
├── 02. Kafka Architecture and Cluster Internals
│
│   ├── Lesson 2.1 — Kafka Broker Architecture
│   │   ├── 2.1.1 — Broker Responsibilities
│   │   ├── 2.1.2 — Network Request Handling
│   │   ├── 2.1.3 — Partition Hosting
│   │   ├── 2.1.4 — Broker Storage Directories
│   │   └── 2.1.5 — Broker Configuration and Identity
│   │
│   ├── Lesson 2.2 — Kafka Topics and Partitions
│   │   ├── 2.2.1 — Topic Organization
│   │   ├── 2.2.2 — Partition Assignment to Brokers
│   │   ├── 2.2.3 — Partition Leaders and Followers
│   │   ├── 2.2.4 — Partition-Level Parallelism
│   │   └── 2.2.5 — Ordering Within Partitions
│   │
│   ├── Lesson 2.3 — Kafka Metadata Management
│   │   ├── 2.3.1 — Cluster Metadata
│   │   ├── 2.3.2 — KRaft Controllers
│   │   ├── 2.3.3 — Controller Quorum
│   │   ├── 2.3.4 — Metadata Log and Snapshots
│   │   └── 2.3.5 — Broker Registration and Metadata Updates
│   │
│   ├── Lesson 2.4 — Replication Fundamentals
│   │   ├── 2.4.1 — Partition Replicas
│   │   ├── 2.4.2 — Replication Factor
│   │   ├── 2.4.3 — In-Sync Replicas (ISR)
│   │   ├── 2.4.4 — Leader and Follower Synchronization
│   │   └── 2.4.5 — High Watermark and Committed Records
│   │
│   └── Lesson 2.5 — Kafka Cluster Coordination
│       ├── 2.5.1 — Controller Leader Election
│       ├── 2.5.2 — Partition Leader Election
│       ├── 2.5.3 — Broker Failure Detection
│       ├── 2.5.4 — Replica Reassignment
│       └── 2.5.5 — Cluster Recovery and Availability
│
├── 03. Kafka CLI and Topic Administration
│
│   ├── Lesson 3.1 — Kafka Command-Line Tools
│   │   ├── 3.1.1 — Kafka CLI Configuration
│   │   ├── 3.1.2 — Bootstrap Server Addresses
│   │   ├── 3.1.3 — Listing and Describing Topics
│   │   ├── 3.1.4 — Producing Console Records
│   │   └── 3.1.5 — Consuming Console Records
│   │
│   ├── Lesson 3.2 — Topic Creation and Configuration
│   │   ├── 3.2.1 — Creating Topics and Partitions
│   │   ├── 3.2.2 — Setting Replication Factors
│   │   ├── 3.2.3 — Topic-Level Configurations
│   │   ├── 3.2.4 — Default Broker Configurations
│   │   └── 3.2.5 — Deleting Topics Safely
│   │
│   ├── Lesson 3.3 — Partition and Replica Management
│   │   ├── 3.3.1 — Increasing Partition Counts
│   │   ├── 3.3.2 — Inspecting Replica Assignments
│   │   ├── 3.3.3 — Partition Reassignment Plans
│   │   ├── 3.3.4 — Preferred Leader Election
│   │   └── 3.3.5 — Verifying Partition Balance
│   │
│   ├── Lesson 3.4 — Offset Inspection and Management
│   │   ├── 3.4.1 — Beginning and End Offsets
│   │   ├── 3.4.2 — Consumer Group Offsets
│   │   ├── 3.4.3 — Inspecting Offset Lag
│   │   ├── 3.4.4 — Resetting Offsets Safely
│   │   └── 3.4.5 — Replaying Topic Data
│   │
│   └── Lesson 3.5 — Kafka Administrative APIs
│       ├── 3.5.1 — Admin Client Fundamentals
│       ├── 3.5.2 — Creating and Describing Topics
│       ├── 3.5.3 — Managing Topic Configurations
│       ├── 3.5.4 — Inspecting Consumer Groups
│       └── 3.5.5 — Automating Administrative Tasks
│
├── 04. Kafka Records, Storage and Log Mechanics
│
│   ├── Lesson 4.1 — Kafka Record Structure
│   │   ├── 4.1.1 — Record Keys and Values
│   │   ├── 4.1.2 — Headers and Timestamps
│   │   ├── 4.1.3 — Record Offsets
│   │   ├── 4.1.4 — Record Batches
│   │   └── 4.1.5 — Record Serialization
│   │
│   ├── Lesson 4.2 — The Append-Only Log
│   │   ├── 4.2.1 — Appending Records Sequentially
│   │   ├── 4.2.2 — Partition Log Structure
│   │   ├── 4.2.3 — Log Segments
│   │   ├── 4.2.4 — Offset and Time Indexes
│   │   └── 4.2.5 — Reading Records by Offset
│   │
│   ├── Lesson 4.3 — Kafka Storage Internals
│   │   ├── 4.3.1 — Sequential Disk Writes
│   │   ├── 4.3.2 — Operating System Page Cache
│   │   ├── 4.3.3 — Batching and Compression
│   │   ├── 4.3.4 — Zero-Copy Transfer Concepts
│   │   └── 4.3.5 — Disk Flush and Durability Trade-Offs
│   │
│   ├── Lesson 4.4 — Data Retention
│   │   ├── 4.4.1 — Time-Based Retention
│   │   ├── 4.4.2 — Size-Based Retention
│   │   ├── 4.4.3 — Segment Rolling
│   │   ├── 4.4.4 — Segment Deletion
│   │   └── 4.4.5 — Retention and Replay Windows
│   │
│   └── Lesson 4.5 — Log Compaction
│       ├── 4.5.1 — Key-Based Record Compaction
│       ├── 4.5.2 — Latest Value per Key
│       ├── 4.5.3 — Tombstone Records
│       ├── 4.5.4 — Compaction and Delete Policies
│       └── 4.5.5 — Compacted Topics for State Reconstruction
│
├── 05. Kafka Producer Fundamentals
│
│   ├── Lesson 5.1 — Producer Client Setup
│   │   ├── 5.1.1 — Creating a Kafka Producer
│   │   ├── 5.1.2 — Bootstrap Server Discovery
│   │   ├── 5.1.3 — Configuring Serializers
│   │   ├── 5.1.4 — Creating Producer Records
│   │   └── 5.1.5 — Closing and Flushing Producers
│   │
│   ├── Lesson 5.2 — Publishing Records
│   │   ├── 5.2.1 — Synchronous Sends
│   │   ├── 5.2.2 — Asynchronous Sends
│   │   ├── 5.2.3 — Producer Callbacks
│   │   ├── 5.2.4 — Record Metadata and Acknowledgments
│   │   └── 5.2.5 — Handling Send Exceptions
│   │
│   ├── Lesson 5.3 — Keys and Partition Selection
│   │   ├── 5.3.1 — Keyed Records
│   │   ├── 5.3.2 — Hash-Based Partition Selection
│   │   ├── 5.3.3 — Unkeyed Records and Sticky Partitioning
│   │   ├── 5.3.4 — Explicit Partition Selection
│   │   └── 5.3.5 — Partitioning and Ordering Trade-Offs
│   │
│   ├── Lesson 5.4 — Producer Batching and Compression
│   │   ├── 5.4.1 — Producer Buffers
│   │   ├── 5.4.2 — Batch Size
│   │   ├── 5.4.3 — Linger Time
│   │   ├── 5.4.4 — Compression Types
│   │   └── 5.4.5 — Throughput and Latency Trade-Offs
│   │
│   └── Lesson 5.5 — Producer Reliability
│       ├── 5.5.1 — Acknowledgment Levels
│       ├── 5.5.2 — Retries and Delivery Timeouts
│       ├── 5.5.3 — Idempotent Producers
│       ├── 5.5.4 — In-Flight Requests and Ordering
│       └── 5.5.5 — Handling Permanent Send Failures
│
├── 06. Kafka Consumer Fundamentals
│
│   ├── Lesson 6.1 — Consumer Client Setup
│   │   ├── 6.1.1 — Creating a Kafka Consumer
│   │   ├── 6.1.2 — Configuring Deserializers
│   │   ├── 6.1.3 — Subscribing to Topics
│   │   ├── 6.1.4 — Polling Records
│   │   └── 6.1.5 — Closing Consumers Safely
│   │
│   ├── Lesson 6.2 — Consumer Groups
│   │   ├── 6.2.1 — Group Identifiers
│   │   ├── 6.2.2 — Partition Assignment Across Consumers
│   │   ├── 6.2.3 — Consumer Parallelism
│   │   ├── 6.2.4 — Multiple Groups Reading One Topic
│   │   └── 6.2.5 — Idle Consumers and Partition Limits
│   │
│   ├── Lesson 6.3 — Consumer Offsets and Commits
│   │   ├── 6.3.1 — Current Position vs. Committed Offset
│   │   ├── 6.3.2 — Automatic Offset Commits
│   │   ├── 6.3.3 — Manual Synchronous Commits
│   │   ├── 6.3.4 — Manual Asynchronous Commits
│   │   └── 6.3.5 — Offset Commit Timing and Recovery
│   │
│   ├── Lesson 6.4 — Consumer Polling and Flow Control
│   │   ├── 6.4.1 — Poll Loop Mechanics
│   │   ├── 6.4.2 — Maximum Poll Records
│   │   ├── 6.4.3 — Fetch Size and Wait Settings
│   │   ├── 6.4.4 — Pausing and Resuming Partitions
│   │   └── 6.4.5 — Handling Slow Processing
│   │
│   └── Lesson 6.5 — Consumer Rebalancing
│       ├── 6.5.1 — Group Membership Changes
│       ├── 6.5.2 — Partition Revocation and Assignment
│       ├── 6.5.3 — Eager and Cooperative Rebalancing
│       ├── 6.5.4 — Static Group Membership
│       └── 6.5.5 — Avoiding Rebalance Disruptions
│
├── 07. Delivery Semantics and Transactions
│
│   ├── Lesson 7.1 — Message Delivery Guarantees
│   │   ├── 7.1.1 — At-Most-Once Delivery
│   │   ├── 7.1.2 — At-Least-Once Delivery
│   │   ├── 7.1.3 — Exactly-Once Processing Concepts
│   │   ├── 7.1.4 — Failure Windows and Duplicate Records
│   │   └── 7.1.5 — Choosing Delivery Semantics
│   │
│   ├── Lesson 7.2 — Idempotent Production and Processing
│   │   ├── 7.2.1 — Producer Sequence Numbers
│   │   ├── 7.2.2 — Duplicate Detection by Brokers
│   │   ├── 7.2.3 — Idempotent Consumer Operations
│   │   ├── 7.2.4 — Deduplication Keys
│   │   └── 7.2.5 — External Sink Idempotency
│   │
│   ├── Lesson 7.3 — Kafka Transactions
│   │   ├── 7.3.1 — Transactional Producer Identifiers
│   │   ├── 7.3.2 — Beginning and Committing Transactions
│   │   ├── 7.3.3 — Aborting Transactions
│   │   ├── 7.3.4 — Transaction Coordinator
│   │   └── 7.3.5 — Atomic Writes Across Partitions
│   │
│   ├── Lesson 7.4 — Transactional Consumption
│   │   ├── 7.4.1 — Read-Committed Isolation
│   │   ├── 7.4.2 — Read-Uncommitted Isolation
│   │   ├── 7.4.3 — Last Stable Offset
│   │   ├── 7.4.4 — Committing Consumer Offsets in Transactions
│   │   └── 7.4.5 — Consume-Transform-Produce Workflows
│   │
│   └── Lesson 7.5 — End-to-End Processing Guarantees
│       ├── 7.5.1 — Kafka-to-Kafka Processing
│       ├── 7.5.2 — Database Write and Offset Commit Gaps
│       ├── 7.5.3 — Transactional Outbox Pattern
│       ├── 7.5.4 — Deduplication and Reconciliation
│       └── 7.5.5 — Testing Failure and Recovery Scenarios
│
├── 08. Serialization and Schema Management
│
│   ├── Lesson 8.1 — Serialization Fundamentals
│   │   ├── 8.1.1 — Bytes and Application Objects
│   │   ├── 8.1.2 — Serializers and Deserializers
│   │   ├── 8.1.3 — String and Numeric Serialization
│   │   ├── 8.1.4 — JSON Serialization
│   │   └── 8.1.5 — Handling Serialization Errors
│   │
│   ├── Lesson 8.2 — Avro, Protobuf and JSON Schema
│   │   ├── 8.2.1 — Avro Records and Schemas
│   │   ├── 8.2.2 — Protocol Buffers Messages
│   │   ├── 8.2.3 — JSON Schema Validation
│   │   ├── 8.2.4 — Binary vs. Text Serialization
│   │   └── 8.2.5 — Selecting a Serialization Format
│   │
│   ├── Lesson 8.3 — Schema Registry Architecture
│   │   ├── 8.3.1 — Schema Registration
│   │   ├── 8.3.2 — Schema Identifiers
│   │   ├── 8.3.3 — Subjects and Versions
│   │   ├── 8.3.4 — Producer Schema Lookup
│   │   └── 8.3.5 — Consumer Schema Resolution
│   │
│   ├── Lesson 8.4 — Schema Evolution and Compatibility
│   │   ├── 8.4.1 — Backward Compatibility
│   │   ├── 8.4.2 — Forward Compatibility
│   │   ├── 8.4.3 — Full Compatibility
│   │   ├── 8.4.4 — Adding and Removing Fields
│   │   └── 8.4.5 — Handling Incompatible Schema Changes
│   │
│   └── Lesson 8.5 — Event Contracts and Data Governance
│       ├── 8.5.1 — Naming and Versioning Event Types
│       ├── 8.5.2 — Required and Optional Fields
│       ├── 8.5.3 — Event Metadata Conventions
│       ├── 8.5.4 — Schema Validation in Development
│       └── 8.5.5 — Coordinating Producer and Consumer Changes
│
├── 09. Kafka Connect and Data Integration
│
│   ├── Lesson 9.1 — Kafka Connect Fundamentals
│   │   ├── 9.1.1 — Connect Workers
│   │   ├── 9.1.2 — Source and Sink Connectors
│   │   ├── 9.1.3 — Connector Tasks
│   │   ├── 9.1.4 — Standalone and Distributed Modes
│   │   └── 9.1.5 — Connector Data Flow
│   │
│   ├── Lesson 9.2 — Source Connectors
│   │   ├── 9.2.1 — Extracting Records from External Systems
│   │   ├── 9.2.2 — Source Partitions and Offsets
│   │   ├── 9.2.3 — JDBC Source Concepts
│   │   ├── 9.2.4 — File and Object Storage Sources
│   │   └── 9.2.5 — Incremental Source Ingestion
│   │
│   ├── Lesson 9.3 — Sink Connectors
│   │   ├── 9.3.1 — Writing Kafka Records to External Systems
│   │   ├── 9.3.2 — JDBC Sink Concepts
│   │   ├── 9.3.3 — Object Storage Sink Concepts
│   │   ├── 9.3.4 — Batching and Flush Behavior
│   │   └── 9.3.5 — Handling Sink Failures
│   │
│   ├── Lesson 9.4 — Connector Configuration and Transformations
│   │   ├── 9.4.1 — Connector Configuration Properties
│   │   ├── 9.4.2 — Converters and Serialization
│   │   ├── 9.4.3 — Single Message Transformations
│   │   ├── 9.4.4 — Predicates and Conditional Transformations
│   │   └── 9.4.5 — Connect REST API
│   │
│   └── Lesson 9.5 — Operating Kafka Connect
│       ├── 9.5.1 — Distributed Worker Coordination
│       ├── 9.5.2 — Connect Internal Topics
│       ├── 9.5.3 — Task Status and Restarting
│       ├── 9.5.4 — Error Tolerance and Dead-Letter Topics
│       └── 9.5.5 — Scaling and Monitoring Connect Clusters
│
├── 10. Change Data Capture and Event Integration
│
│   ├── Lesson 10.1 — Change Data Capture Foundations
│   │   ├── 10.1.1 — Database Inserts, Updates and Deletes
│   │   ├── 10.1.2 — Transaction Log-Based CDC
│   │   ├── 10.1.3 — Initial Snapshots
│   │   ├── 10.1.4 — Change Event Structure
│   │   └── 10.1.5 — CDC vs. Periodic Extraction
│   │
│   ├── Lesson 10.2 — Debezium Architecture
│   │   ├── 10.2.1 — Debezium Source Connectors
│   │   ├── 10.2.2 — Database Log Positions
│   │   ├── 10.2.3 — Snapshot and Streaming Phases
│   │   ├── 10.2.4 — Kafka Connect Integration
│   │   └── 10.2.5 — Change Event Topics
│   │
│   ├── Lesson 10.3 — Processing CDC Events
│   │   ├── 10.3.1 — Before and After Images
│   │   ├── 10.3.2 — Operation Types and Timestamps
│   │   ├── 10.3.3 — Primary Key Changes
│   │   ├── 10.3.4 — Delete Events and Tombstones
│   │   └── 10.3.5 — Applying Upserts to Downstream Systems
│   │
│   ├── Lesson 10.4 — Reliable CDC Pipelines
│   │   ├── 10.4.1 — Source Offset Tracking
│   │   ├── 10.4.2 — Connector Recovery
│   │   ├── 10.4.3 — Handling Schema Changes
│   │   ├── 10.4.4 — Duplicate and Out-of-Order Events
│   │   └── 10.4.5 — Resnapshotting and Backfills
│   │
│   └── Lesson 10.5 — Event Integration Patterns
│       ├── 10.5.1 — Transactional Outbox Events
│       ├── 10.5.2 — Routing Domain Events
│       ├── 10.5.3 — Event-Carried State Transfer
│       ├── 10.5.4 — CDC-to-Search and Analytics Pipelines
│       └── 10.5.5 — Choosing CDC vs. Application Events
│
├── 11. Kafka Streams Foundations
│
│   ├── Lesson 11.1 — Stream Processing Concepts
│   │   ├── 11.1.1 — Bounded and Unbounded Data
│   │   ├── 11.1.2 — Stateless and Stateful Processing
│   │   ├── 11.1.3 — Stream Topologies
│   │   ├── 11.1.4 — Stream Processing Latency
│   │   └── 11.1.5 — Kafka Streams vs. External Processing Engines
│   │
│   ├── Lesson 11.2 — Kafka Streams Applications
│   │   ├── 11.2.1 — Streams Configuration
│   │   ├── 11.2.2 — Application Identifiers
│   │   ├── 11.2.3 — Topology Construction
│   │   ├── 11.2.4 — Source and Sink Topics
│   │   └── 11.2.5 — Running a First Streams Application
│   │
│   ├── Lesson 11.3 — KStream and KTable
│   │   ├── 11.3.1 — Record Streams with KStream
│   │   ├── 11.3.2 — Changelog Tables with KTable
│   │   ├── 11.3.3 — GlobalKTable Fundamentals
│   │   ├── 11.3.4 — Stream-to-Table Conversion
│   │   └── 11.3.5 — Table-to-Stream Conversion
│   │
│   ├── Lesson 11.4 — Stateless Stream Transformations
│   │   ├── 11.4.1 — Filtering Records
│   │   ├── 11.4.2 — Mapping Keys and Values
│   │   ├── 11.4.3 — Flat Mapping Records
│   │   ├── 11.4.4 — Branching Event Streams
│   │   └── 11.4.5 — Merging Streams
│   │
│   └── Lesson 11.5 — Stateful Stream Transformations
│       ├── 11.5.1 — Grouping Records by Key
│       ├── 11.5.2 — Counting and Reducing
│       ├── 11.5.3 — Aggregating Records
│       ├── 11.5.4 — Materialized State Stores
│       └── 11.5.5 — Repartition Topics
│
├── 12. Advanced Kafka Streams Processing
│
│   ├── Lesson 12.1 — Stream and Table Joins
│   │   ├── 12.1.1 — KStream-to-KStream Joins
│   │   ├── 12.1.2 — KStream-to-KTable Joins
│   │   ├── 12.1.3 — KTable-to-KTable Joins
│   │   ├── 12.1.4 — GlobalKTable Lookups
│   │   └── 12.1.5 — Join Keys and Co-Partitioning
│   │
│   ├── Lesson 12.2 — Time Semantics and Windows
│   │   ├── 12.2.1 — Event Time and Processing Time
│   │   ├── 12.2.2 — Tumbling Windows
│   │   ├── 12.2.3 — Hopping Windows
│   │   ├── 12.2.4 — Session Windows
│   │   └── 12.2.5 — Grace Periods and Late Records
│   │
│   ├── Lesson 12.3 — State Stores and Recovery
│   │   ├── 12.3.1 — Local State Stores
│   │   ├── 12.3.2 — Changelog Topics
│   │   ├── 12.3.3 — Standby Replicas
│   │   ├── 12.3.4 — State Restoration
│   │   └── 12.3.5 — Interactive Queries
│   │
│   ├── Lesson 12.4 — Streams Processing Reliability
│   │   ├── 12.4.1 — Processing Guarantees Configuration
│   │   ├── 12.4.2 — Exactly-Once Processing
│   │   ├── 12.4.3 — Deserialization and Production Exceptions
│   │   ├── 12.4.4 — Streams Task Rebalancing
│   │   └── 12.4.5 — Recovering Failed Streams Applications
│   │
│   └── Lesson 12.5 — Testing and Optimizing Kafka Streams
│       ├── 12.5.1 — TopologyTestDriver
│       ├── 12.5.2 — Testing Transformations and Joins
│       ├── 12.5.3 — Testing Windowed Aggregations
│       ├── 12.5.4 — Stream Threads and Task Parallelism
│       └── 12.5.5 — Measuring Streams Performance
│
├── 13. Streaming Analytics and External Processing
│
│   ├── Lesson 13.1 — Real-Time Analytics Foundations
│   │   ├── 13.1.1 — Event Ingestion to Analytical Outputs
│   │   ├── 13.1.2 — Event-Time Aggregations
│   │   ├── 13.1.3 — Streaming Metrics and KPIs
│   │   ├── 13.1.4 — Real-Time Dashboards
│   │   └── 13.1.5 — Batch vs. Streaming Analytics
│   │
│   ├── Lesson 13.2 — Kafka and Apache Flink
│   │   ├── 13.2.1 — Flink Sources and Sinks
│   │   ├── 13.2.2 — Kafka Partition Consumption
│   │   ├── 13.2.3 — Event-Time Watermarks
│   │   ├── 13.2.4 — State and Checkpointing
│   │   └── 13.2.5 — Kafka-to-Flink Processing Pipelines
│   │
│   ├── Lesson 13.3 — Kafka and Apache Spark
│   │   ├── 13.3.1 — Spark Structured Streaming Sources
│   │   ├── 13.3.2 — Kafka Offset Tracking
│   │   ├── 13.3.3 — Micro-Batch Processing
│   │   ├── 13.3.4 — Checkpointing and Output Modes
│   │   └── 13.3.5 — Kafka-to-Spark Analytical Pipelines
│   │
│   ├── Lesson 13.4 — Streaming Data Serving
│   │   ├── 13.4.1 — Writing Streams to Databases
│   │   ├── 13.4.2 — Updating Search Indexes
│   │   ├── 13.4.3 — Feeding Analytical Warehouses
│   │   ├── 13.4.4 — Materialized Views
│   │   └── 13.4.5 — Serving Live Application Data
│   │
│   └── Lesson 13.5 — Event Processing Design Patterns
│       ├── 13.5.1 — Filtering and Routing Events
│       ├── 13.5.2 — Event Enrichment
│       ├── 13.5.3 — Deduplicating Events
│       ├── 13.5.4 — Joining Real-Time Event Sources
│       └── 13.5.5 — Handling Late and Out-of-Order Data
│
├── 14. Kafka Security and Access Control
│
│   ├── Lesson 14.1 — Kafka Security Foundations
│   │   ├── 14.1.1 — Threats to Event Streaming Platforms
│   │   ├── 14.1.2 — Authentication and Authorization
│   │   ├── 14.1.3 — Encryption in Transit
│   │   ├── 14.1.4 — Network Trust Boundaries
│   │   └── 14.1.5 — Principle of Least Privilege
│   │
│   ├── Lesson 14.2 — TLS and Secure Communication
│   │   ├── 14.2.1 — TLS Certificates and Truststores
│   │   ├── 14.2.2 — Securing Broker Listeners
│   │   ├── 14.2.3 — Client TLS Configuration
│   │   ├── 14.2.4 — Mutual TLS Authentication
│   │   └── 14.2.5 — Certificate Rotation
│   │
│   ├── Lesson 14.3 — SASL Authentication
│   │   ├── 14.3.1 — SASL Mechanisms
│   │   ├── 14.3.2 — SASL/PLAIN with TLS
│   │   ├── 14.3.3 — SCRAM Authentication
│   │   ├── 14.3.4 — Kerberos and OAuth Concepts
│   │   └── 14.3.5 — Configuring Secure Clients
│   │
│   ├── Lesson 14.4 — Kafka Authorization
│   │   ├── 14.4.1 — Access Control Lists
│   │   ├── 14.4.2 — Topic and Group Permissions
│   │   ├── 14.4.3 — Transactional Identifier Permissions
│   │   ├── 14.4.4 — Cluster-Level Permissions
│   │   └── 14.4.5 — Testing and Auditing Access
│   │
│   └── Lesson 14.5 — Secrets and Data Protection
│       ├── 14.5.1 — Credential and Secret Management
│       ├── 14.5.2 — Sensitive Data in Event Payloads
│       ├── 14.5.3 — Application-Level Encryption Concepts
│       ├── 14.5.4 — Data Retention and Privacy
│       └── 14.5.5 — Security Monitoring and Auditing
│
├── 15. Kafka Deployment and Infrastructure
│
│   ├── Lesson 15.1 — Planning a Kafka Deployment
│   │   ├── 15.1.1 — Workload and Throughput Requirements
│   │   ├── 15.1.2 — Broker and Partition Sizing
│   │   ├── 15.1.3 — Replication and Failure Domains
│   │   ├── 15.1.4 — Storage and Network Requirements
│   │   └── 15.1.5 — Capacity Planning Fundamentals
│   │
│   ├── Lesson 15.2 — Self-Managed Kafka Clusters
│   │   ├── 15.2.1 — Multi-Broker KRaft Configuration
│   │   ├── 15.2.2 — Controller Quorum Placement
│   │   ├── 15.2.3 — Broker Listeners and Advertised Addresses
│   │   ├── 15.2.4 — Broker Startup and Cluster Validation
│   │   └── 15.2.5 — Managing Configuration Across Nodes
│   │
│   ├── Lesson 15.3 — Kafka on Containers and Kubernetes
│   │   ├── 15.3.1 — Kafka Container Images
│   │   ├── 15.3.2 — Persistent Volumes
│   │   ├── 15.3.3 — StatefulSets and Stable Identity
│   │   ├── 15.3.4 — Kafka Operators and Strimzi Concepts
│   │   └── 15.3.5 — Managing Kubernetes Kafka Deployments
│   │
│   ├── Lesson 15.4 — Managed Kafka Services
│   │   ├── 15.4.1 — Managed Kafka Architecture
│   │   ├── 15.4.2 — Amazon MSK Concepts
│   │   ├── 15.4.3 — Confluent Cloud Concepts
│   │   ├── 15.4.4 — Cloud Networking and Authentication
│   │   └── 15.4.5 — Managed vs. Self-Managed Trade-Offs
│   │
│   └── Lesson 15.5 — Kafka Infrastructure Automation
│       ├── 15.5.1 — Infrastructure as Code Concepts
│       ├── 15.5.2 — Automating Topic and ACL Creation
│       ├── 15.5.3 — Configuration Versioning
│       ├── 15.5.4 — Deployment Pipelines
│       └── 15.5.5 — Environment Separation and Validation
│
├── 16. Kafka Monitoring and Troubleshooting
│
│   ├── Lesson 16.1 — Kafka Observability Foundations
│   │   ├── 16.1.1 — Metrics, Logs and Traces
│   │   ├── 16.1.2 — Broker Health Metrics
│   │   ├── 16.1.3 — Producer Client Metrics
│   │   ├── 16.1.4 — Consumer Client Metrics
│   │   └── 16.1.5 — Monitoring Dashboards and Alerts
│   │
│   ├── Lesson 16.2 — Consumer Lag Monitoring
│   │   ├── 16.2.1 — Offset-Based Consumer Lag
│   │   ├── 16.2.2 — Lag Across Partitions
│   │   ├── 16.2.3 — Lag vs. Processing Latency
│   │   ├── 16.2.4 — Detecting Stalled Consumers
│   │   └── 16.2.5 — Investigating Growing Lag
│   │
│   ├── Lesson 16.3 — Broker and Cluster Monitoring
│   │   ├── 16.3.1 — Under-Replicated Partitions
│   │   ├── 16.3.2 — Offline Partitions
│   │   ├── 16.3.3 — ISR Changes
│   │   ├── 16.3.4 — Request Latency and Queue Metrics
│   │   └── 16.3.5 — Disk and Network Utilization
│   │
│   ├── Lesson 16.4 — Troubleshooting Kafka Clients
│   │   ├── 16.4.1 — Connection and Listener Errors
│   │   ├── 16.4.2 — Authentication and Authorization Errors
│   │   ├── 16.4.3 — Serialization Failures
│   │   ├── 16.4.4 — Producer Timeouts and Buffer Exhaustion
│   │   └── 16.4.5 — Consumer Rebalance and Commit Errors
│   │
│   └── Lesson 16.5 — Troubleshooting Kafka Operations
│       ├── 16.5.1 — Broker Outages
│       ├── 16.5.2 — Controller Quorum Problems
│       ├── 16.5.3 — Disk Capacity and Retention Issues
│       ├── 16.5.4 — Partition Skew and Hot Partitions
│       └── 16.5.5 — Incident Runbooks and Root Cause Analysis
│
├── 17. Kafka Performance and Capacity Optimization
│
│   ├── Lesson 17.1 — Kafka Performance Fundamentals
│   │   ├── 17.1.1 — Throughput, Latency and Durability
│   │   ├── 17.1.2 — Producer-to-Consumer Latency
│   │   ├── 17.1.3 — Network and Disk Bottlenecks
│   │   ├── 17.1.4 — Partition Parallelism
│   │   └── 17.1.5 — Establishing Performance Baselines
│   │
│   ├── Lesson 17.2 — Producer Performance Tuning
│   │   ├── 17.2.1 — Batching and Linger Settings
│   │   ├── 17.2.2 — Compression Selection
│   │   ├── 17.2.3 — Buffer Memory and Blocking
│   │   ├── 17.2.4 — Acknowledgments and In-Flight Requests
│   │   └── 17.2.5 — Benchmarking Producer Configurations
│   │
│   ├── Lesson 17.3 — Consumer Performance Tuning
│   │   ├── 17.3.1 — Fetch Size and Wait Time
│   │   ├── 17.3.2 — Poll Batch Size and Processing Time
│   │   ├── 17.3.3 — Parallel Processing Across Partitions
│   │   ├── 17.3.4 — Offset Commit Frequency
│   │   └── 17.3.5 — Managing Backpressure
│   │
│   ├── Lesson 17.4 — Broker and Storage Tuning
│   │   ├── 17.4.1 — Broker Thread Pools
│   │   ├── 17.4.2 — Page Cache and Memory Usage
│   │   ├── 17.4.3 — Segment Size and Retention
│   │   ├── 17.4.4 — Replica Fetch Settings
│   │   └── 17.4.5 — Network and Request Quotas
│   │
│   └── Lesson 17.5 — Scaling and Load Testing
│       ├── 17.5.1 — Estimating Partition Counts
│       ├── 17.5.2 — Scaling Brokers and Consumers
│       ├── 17.5.3 — Rebalancing Partition Load
│       ├── 17.5.4 — Load Testing and Bottleneck Analysis
│       └── 17.5.5 — Capacity Forecasting and Cost Optimization
│
├── 18. Kafka Reliability and Production Architecture
│
│   ├── Lesson 18.1 — High Availability and Fault Tolerance
│   │   ├── 18.1.1 — Replica Placement Across Failure Domains
│   │   ├── 18.1.2 — Minimum In-Sync Replicas
│   │   ├── 18.1.3 — Unclean Leader Election Trade-Offs
│   │   ├── 18.1.4 — Handling Broker and Controller Failures
│   │   └── 18.1.5 — Rolling Maintenance
│   │
│   ├── Lesson 18.2 — Cross-Cluster Replication
│   │   ├── 18.2.1 — Multi-Cluster Architecture
│   │   ├── 18.2.2 — MirrorMaker 2 Fundamentals
│   │   ├── 18.2.3 — Replicating Topics and Consumer Offsets
│   │   ├── 18.2.4 — Active-Passive and Active-Active Patterns
│   │   └── 18.2.5 — Replication Lag and Failover
│   │
│   ├── Lesson 18.3 — Disaster Recovery and Data Recovery
│   │   ├── 18.3.1 — Recovery Point and Recovery Time Objectives
│   │   ├── 18.3.2 — Recovering Consumer Positions
│   │   ├── 18.3.3 — Replaying Retained Events
│   │   ├── 18.3.4 — Regional Failover Planning
│   │   └── 18.3.5 — Disaster Recovery Testing
│   │
│   ├── Lesson 18.4 — Production Event Architecture
│   │   ├── 18.4.1 — Topic Naming and Ownership
│   │   ├── 18.4.2 — Partition Key Design
│   │   ├── 18.4.3 — Event Contracts and Evolution
│   │   ├── 18.4.4 — Dead-Letter and Retry Topics
│   │   └── 18.4.5 — Multi-Tenant Isolation and Quotas
│   │
│   └── Lesson 18.5 — Kafka Operations and Lifecycle
│       ├── 18.5.1 — Rolling Upgrades and Compatibility
│       ├── 18.5.2 — Broker Decommissioning
│       ├── 18.5.3 — Topic Lifecycle and Capacity Reviews
│       ├── 18.5.4 — Operational Readiness Checks
│       └── 18.5.5 — Production Incident and Recovery Exercises
│
└── 19. End-to-End Apache Kafka Projects

    ├── Lesson 19.1 — Project 1: Real-Time Order Event Pipeline
    │   ├── 19.1.1 — Designing Order Event Topics
    │   ├── 19.1.2 — Publishing Keyed Order Events
    │   ├── 19.1.3 — Consuming Orders with Consumer Groups
    │   ├── 19.1.4 — Tracking Offsets and Handling Duplicates
    │   └── 19.1.5 — Testing the Complete Event Flow
    │
    ├── Lesson 19.2 — Project 2: Database CDC Pipeline
    │   ├── 19.2.1 — Preparing a Source Database
    │   ├── 19.2.2 — Configuring Debezium and Kafka Connect
    │   ├── 19.2.3 — Capturing Inserts, Updates and Deletes
    │   ├── 19.2.4 — Applying Changes to a Destination
    │   └── 19.2.5 — Validating Recovery and Data Consistency
    │
    ├── Lesson 19.3 — Project 3: Streaming Analytics Application
    │   ├── 19.3.1 — Designing Event Schemas and Topologies
    │   ├── 19.3.2 — Ingesting Clickstream Events
    │   ├── 19.3.3 — Computing Windowed Metrics
    │   ├── 19.3.4 — Handling Late Events and State Recovery
    │   └── 19.3.5 — Serving Real-Time Analytical Results
    │
    ├── Lesson 19.4 — Project 4: Secure and Observable Kafka Cluster
    │   ├── 19.4.1 — Deploying a Multi-Broker Cluster
    │   ├── 19.4.2 — Configuring TLS, Authentication and ACLs
    │   ├── 19.4.3 — Collecting Broker and Consumer Metrics
    │   ├── 19.4.4 — Testing Failures and Alerting
    │   └── 19.4.5 — Documenting Operational Runbooks
    │
    └── Lesson 19.5 — Capstone: Production Event Streaming Platform
        ├── 19.5.1 — Designing an End-to-End Event Architecture
        ├── 19.5.2 — Integrating Producers, Connectors and Consumers
        ├── 19.5.3 — Implementing Schemas, Transactions and Stream Processing
        ├── 19.5.4 — Testing Scaling, Security and Disaster Recovery
        └── 19.5.5 — Documenting and Presenting the Production Platform
```

# Redis — Syllabus

**AST-style hierarchical knowledge tree | Beginner → Advanced**

- **Category:** Databases & Storage Systems
- **Sections:** 18
- **Lessons:** 90
- **Sublessons:** 450
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.
- Treat Redis as an independent curriculum.

## Complete syllabus tree

```text
Redis
│
├── 01. Redis Foundations and Working Environment
│   │
│   ├── Lesson 1.1 — Introduction to Redis
│   │   ├── 1.1.1 — In-Memory Data Storage
│   │   ├── 1.1.2 — Key-Value Database Fundamentals
│   │   ├── 1.1.3 — What Is Redis?
│   │   ├── 1.1.4 — Redis as a Data Structure Server
│   │   └── 1.1.5 — Redis Use Cases and Limitations
│   │
│   ├── Lesson 1.2 — Redis Architecture
│   │   ├── 1.2.1 — Client-Server Architecture
│   │   ├── 1.2.2 — In-Memory Dataset Organization
│   │   ├── 1.2.3 — Redis Command Execution Model
│   │   ├── 1.2.4 — Memory, Persistence and Network Interaction
│   │   └── 1.2.5 — Standalone, Replicated and Clustered Deployments
│   │
│   ├── Lesson 1.3 — Installing Redis
│   │   ├── 1.3.1 — Redis Distributions and Release Families
│   │   ├── 1.3.2 — Installing Redis on Linux
│   │   ├── 1.3.3 — Installing Redis on macOS
│   │   ├── 1.3.4 — Redis on Windows through WSL and Containers
│   │   └── 1.3.5 — Installation Verification
│   │
│   ├── Lesson 1.4 — Redis Server and Client Environment
│   │   ├── 1.4.1 — Starting and Stopping redis-server
│   │   ├── 1.4.2 — Redis Configuration Files
│   │   ├── 1.4.3 — Connecting with redis-cli
│   │   ├── 1.4.4 — Hosts, Ports, Authentication and Connection URIs
│   │   └── 1.4.5 — Connection Testing and Troubleshooting
│   │
│   └── Lesson 1.5 — Redis Development Tools
│       ├── 1.5.1 — Redis CLI Interactive Commands
│       ├── 1.5.2 — Command Documentation and HELP
│       ├── 1.5.3 — Redis Insight and Graphical Data Inspection
│       ├── 1.5.4 — Inspecting Server Information with INFO
│       └── 1.5.5 — Creating an Isolated Redis Practice Environment
│
├── 02. Redis Keys, Namespaces and Data Lifecycle
│   │
│   ├── Lesson 2.1 — Redis Key and Value Fundamentals
│   │   ├── 2.1.1 — Keys and Values
│   │   ├── 2.1.2 — Binary-Safe Key Representation
│   │   ├── 2.1.3 — Redis Value Data Types
│   │   ├── 2.1.4 — Inspecting Existing Keys with EXISTS and TYPE
│   │   └── 2.1.5 — Redis Logical Databases and SELECT
│   │
│   ├── Lesson 2.2 — Key Naming and Organization
│   │   ├── 2.2.1 — Key Naming Conventions
│   │   ├── 2.2.2 — Prefix-Based Namespaces
│   │   ├── 2.2.3 — Entity Identifiers and Composite Keys
│   │   ├── 2.2.4 — Application and Tenant Namespacing
│   │   └── 2.2.5 — Key Naming and Memory Trade-Offs
│   │
│   ├── Lesson 2.3 — Key Management Operations
│   │   ├── 2.3.1 — Deleting Keys with DEL
│   │   ├── 2.3.2 — Asynchronous Key Reclamation with UNLINK
│   │   ├── 2.3.3 — RENAME and RENAMENX
│   │   ├── 2.3.4 — COPY and MOVE
│   │   └── 2.3.5 — Safe Key Deletion and Database Cleanup
│   │
│   ├── Lesson 2.4 — Key Expiration and Time-to-Live
│   │   ├── 2.4.1 — Temporary Keys and Expiration Semantics
│   │   ├── 2.4.2 — EXPIRE, PEXPIRE and Absolute Expiration
│   │   ├── 2.4.3 — Inspecting Expiration with TTL and PTTL
│   │   ├── 2.4.4 — Removing Expiration with PERSIST
│   │   └── 2.4.5 — Expiration Behavior During Key Modification
│   │
│   └── Lesson 2.5 — Key Discovery and Iteration
│       ├── 2.5.1 — Key Pattern Matching
│       ├── 2.5.2 — KEYS and Its Operational Limitations
│       ├── 2.5.3 — Incremental Iteration with SCAN
│       ├── 2.5.4 — MATCH, COUNT and Cursor-Based Iteration
│       └── 2.5.5 — Safe Iteration During Concurrent Key Changes
│
├── 03. Redis Strings and Hashes
│   │
│   ├── Lesson 3.1 — Redis String Operations
│   │   ├── 3.1.1 — Binary-Safe String Values
│   │   ├── 3.1.2 — Storing and Retrieving Values with SET and GET
│   │   ├── 3.1.3 — Conditional SET with NX and XX
│   │   ├── 3.1.4 — Setting Expiration During Writes
│   │   └── 3.1.5 — Overwrite Semantics and Atomic String Updates
│   │
│   ├── Lesson 3.2 — Numeric and Batch String Operations
│   │   ├── 3.2.1 — Atomic Counters with INCR and DECR
│   │   ├── 3.2.2 — INCRBY, DECRBY and INCRBYFLOAT
│   │   ├── 3.2.3 — Batch Retrieval with MGET
│   │   ├── 3.2.4 — Batch Writes with MSET and MSETNX
│   │   └── 3.2.5 — Counter Overflow and Numeric Type Constraints
│   │
│   ├── Lesson 3.3 — Advanced String Manipulation
│   │   ├── 3.3.1 — String Length and APPEND
│   │   ├── 3.3.2 — GETRANGE and SETRANGE
│   │   ├── 3.3.3 — GETEX and Expiration-Aware Retrieval
│   │   ├── 3.3.4 — GETDEL and Atomic Retrieve-Delete Operations
│   │   └── 3.3.5 — Serializing Structured Data into String Values
│   │
│   ├── Lesson 3.4 — Redis Hash Fundamentals
│   │   ├── 3.4.1 — Hash Keys, Fields and Values
│   │   ├── 3.4.2 — HSET and HGET
│   │   ├── 3.4.3 — Retrieving Multiple Fields with HMGET
│   │   ├── 3.4.4 — HGETALL, HKEYS and HVALS
│   │   └── 3.4.5 — Field Existence and Hash Length
│   │
│   └── Lesson 3.5 — Advanced Hash Operations and Modeling
│       ├── 3.5.1 — Removing Fields with HDEL
│       ├── 3.5.2 — Atomic Field Counters with HINCRBY
│       ├── 3.5.3 — Conditional Field Creation with HSETNX
│       ├── 3.5.4 — Hash Iteration with HSCAN and Field Expiration Concepts
│       └── 3.5.5 — Hashes versus Serialized Strings for Entity Storage
│
├── 04. Redis Lists, Sets and Sorted Sets
│   │
│   ├── Lesson 4.1 — Redis List Fundamentals
│   │   ├── 4.1.1 — Ordered Collections and List Elements
│   │   ├── 4.1.2 — Inserting Elements with LPUSH and RPUSH
│   │   ├── 4.1.3 — Removing Elements with LPOP and RPOP
│   │   ├── 4.1.4 — Retrieving Elements with LRANGE and LINDEX
│   │   └── 4.1.5 — List Length and Element Modification
│   │
│   ├── Lesson 4.2 — Advanced List Operations
│   │   ├── 4.2.1 — List Trimming with LTRIM
│   │   ├── 4.2.2 — Element Search and Removal with LPOS and LREM
│   │   ├── 4.2.3 — Blocking List Operations with BLPOP and BRPOP
│   │   ├── 4.2.4 — Moving Elements with LMOVE and BLMOVE
│   │   └── 4.2.5 — List-Based Queues, Stacks and Recent Activity
│   │
│   ├── Lesson 4.3 — Redis Set Fundamentals
│   │   ├── 4.3.1 — Unordered Collections of Unique Members
│   │   ├── 4.3.2 — Adding and Removing Members with SADD and SREM
│   │   ├── 4.3.3 — Membership Testing with SISMEMBER
│   │   ├── 4.3.4 — SCARD and SMEMBERS
│   │   └── 4.3.5 — Random Selection and Removal
│   │
│   ├── Lesson 4.4 — Set Operations and Membership Modeling
│   │   ├── 4.4.1 — Set Union with SUNION
│   │   ├── 4.4.2 — Set Intersection with SINTER
│   │   ├── 4.4.3 — Set Difference with SDIFF
│   │   ├── 4.4.4 — Storing Set Operation Results
│   │   └── 4.4.5 — SSCAN, Tags and Unique Membership Patterns
│   │
│   └── Lesson 4.5 — Redis Sorted Sets
│       ├── 4.5.1 — Members, Scores and Ordering
│       ├── 4.5.2 — ZADD and ZINCRBY
│       ├── 4.5.3 — ZRANGE and Score-Based Retrieval
│       ├── 4.5.4 — Ranking, Cardinality and Score Inspection
│       └── 4.5.5 — Sorted Set Removal, Union and Intersection Operations
│
├── 05. Advanced Redis Data Structures
│   │
│   ├── Lesson 5.1 — Redis Bitmaps
│   │   ├── 5.1.1 — Bit Representation in Redis Strings
│   │   ├── 5.1.2 — SETBIT and GETBIT
│   │   ├── 5.1.3 — Counting Set Bits with BITCOUNT
│   │   ├── 5.1.4 — Bitwise Operations with BITOP
│   │   └── 5.1.5 — Bitmap-Based Activity and Membership Tracking
│   │
│   ├── Lesson 5.2 — Redis Bitfields
│   │   ├── 5.2.1 — Packing Multiple Integers into Binary Strings
│   │   ├── 5.2.2 — Signed and Unsigned Bitfield Representation
│   │   ├── 5.2.3 — BITFIELD GET and SET Operations
│   │   ├── 5.2.4 — Bitfield Increment and Overflow Handling
│   │   └── 5.2.5 — Compact Counter Storage Patterns
│   │
│   ├── Lesson 5.3 — HyperLogLog
│   │   ├── 5.3.1 — Approximate Distinct Cardinality
│   │   ├── 5.3.2 — Hash-Based Cardinality Estimation
│   │   ├── 5.3.3 — Adding Elements with PFADD
│   │   ├── 5.3.4 — Counting and Merging with PFCOUNT and PFMERGE
│   │   └── 5.3.5 — Memory Efficiency and Estimation Error
│   │
│   ├── Lesson 5.4 — Redis Geospatial Data Structures
│   │   ├── 5.4.1 — Geographic Coordinates and Spatial Encoding
│   │   ├── 5.4.2 — Storing Coordinates with GEOADD
│   │   ├── 5.4.3 — Retrieving Coordinates and Calculating Distances
│   │   ├── 5.4.4 — Radius and Box Searches with GEOSEARCH
│   │   └── 5.4.5 — Geospatial Indexing and Nearby Location Workloads
│   │
│   └── Lesson 5.5 — Probabilistic Data Structures
│       ├── 5.5.1 — Bloom Filters and Approximate Membership
│       ├── 5.5.2 — Cuckoo Filters and Deletable Membership
│       ├── 5.5.3 — Count-Min Sketch and Frequency Estimation
│       ├── 5.5.4 — Top-K and t-Digest Structures
│       └── 5.5.5 — Selecting Probabilistic Structures and Evaluating Error
│
├── 06. Redis Caching Architecture and Cache Design Patterns
│   │
│   ├── Lesson 6.1 — Caching Fundamentals
│   │   ├── 6.1.1 — Cache Hits, Misses and Hit Ratios
│   │   ├── 6.1.2 — Latency Reduction and Backend Load
│   │   ├── 6.1.3 — Cache Key and Value Design
│   │   ├── 6.1.4 — Cache Capacity and Working Set
│   │   └── 6.1.5 — Selecting Data Suitable for Caching
│   │
│   ├── Lesson 6.2 — Cache Population and Write Strategies
│   │   ├── 6.2.1 — Cache-Aside Pattern
│   │   ├── 6.2.2 — Read-Through Caching
│   │   ├── 6.2.3 — Write-Through Caching
│   │   ├── 6.2.4 — Write-Behind Caching
│   │   └── 6.2.5 — Consistency and Failure Trade-Offs
│   │
│   ├── Lesson 6.3 — Cache Expiration and Eviction
│   │   ├── 6.3.1 — TTL-Based Cache Freshness
│   │   ├── 6.3.2 — Expiration versus Memory Eviction
│   │   ├── 6.3.3 — Least Recently Used Eviction
│   │   ├── 6.3.4 — Least Frequently Used Eviction
│   │   └── 6.3.5 — Redis maxmemory and Eviction Policy Selection
│   │
│   ├── Lesson 6.4 — Cache Invalidation and Data Consistency
│   │   ├── 6.4.1 — Stale Cache Entries
│   │   ├── 6.4.2 — Explicit Invalidation After Database Updates
│   │   ├── 6.4.3 — Versioned Cache Keys
│   │   ├── 6.4.4 — Event-Driven and Change-Based Invalidation
│   │   └── 6.4.5 — Race Conditions Between the Cache and Source Database
│   │
│   └── Lesson 6.5 — Advanced Cache Reliability Patterns
│       ├── 6.5.1 — Cache Stampedes and Request Coalescing
│       ├── 6.5.2 — Cache Penetration and Negative Caching
│       ├── 6.5.3 — Cache Avalanche and Randomized Expiration
│       ├── 6.5.4 — Hot Keys and Local Cache Layers
│       └── 6.5.5 — Stale-While-Revalidate and Cache Failure Recovery
│
├── 07. Redis Pub/Sub, Streams and Event Processing
│   │
│   ├── Lesson 7.1 — Redis Publish-Subscribe Messaging
│   │   ├── 7.1.1 — Event Publishers, Channels and Subscribers
│   │   ├── 7.1.2 — PUBLISH and SUBSCRIBE
│   │   ├── 7.1.3 — Pattern Subscriptions with PSUBSCRIBE
│   │   ├── 7.1.4 — Subscriber Lifecycle and Channel Inspection
│   │   └── 7.1.5 — At-Most-Once Delivery and Pub/Sub Limitations
│   │
│   ├── Lesson 7.2 — Redis Streams Fundamentals
│   │   ├── 7.2.1 — Append-Only Stream Data Model
│   │   ├── 7.2.2 — Stream Entry IDs and Ordering
│   │   ├── 7.2.3 — Adding Stream Entries with XADD
│   │   ├── 7.2.4 — Reading Entries with XRANGE and XREVRANGE
│   │   └── 7.2.5 — Blocking and Non-Blocking Reads with XREAD
│   │
│   ├── Lesson 7.3 — Stream Consumer Groups
│   │   ├── 7.3.1 — Consumer Groups and Independent Read Positions
│   │   ├── 7.3.2 — Group Management with XGROUP
│   │   ├── 7.3.3 — Distributed Consumption with XREADGROUP
│   │   ├── 7.3.4 — Message Acknowledgment with XACK
│   │   └── 7.3.5 — Pending Entries and Consumer State
│   │
│   ├── Lesson 7.4 — Stream Reliability and Message Recovery
│   │   ├── 7.4.1 — Inspecting Pending Messages with XPENDING
│   │   ├── 7.4.2 — Recovering Messages with XCLAIM
│   │   ├── 7.4.3 — Automatic Claiming with XAUTOCLAIM
│   │   ├── 7.4.4 — At-Least-Once Processing and Idempotent Consumers
│   │   └── 7.4.5 — Retry Policies and Dead-Letter Stream Patterns
│   │
│   └── Lesson 7.5 — Stream Administration and Messaging Design
│       ├── 7.5.1 — Stream Trimming with MAXLEN and MINID
│       ├── 7.5.2 — Stream Size, Retention and Memory Management
│       ├── 7.5.3 — Inspecting Groups, Consumers and Lag with XINFO
│       ├── 7.5.4 — Pub/Sub versus Lists versus Streams
│       └── 7.5.5 — Backpressure and Reliable Event-Driven Architecture
│
├── 08. Redis Transactions, Lua Scripting and Functions
│   │
│   ├── Lesson 8.1 — Redis Atomicity and Transactions
│   │   ├── 8.1.1 — Single-Command Atomicity
│   │   ├── 8.1.2 — Queuing Commands with MULTI
│   │   ├── 8.1.3 — Executing Queued Commands with EXEC
│   │   ├── 8.1.4 — Cancelling Transactions with DISCARD
│   │   └── 8.1.5 — Transaction Errors and Absence of Automatic Rollback
│   │
│   ├── Lesson 8.2 — Optimistic Concurrency Control
│   │   ├── 8.2.1 — Concurrent Updates and Lost Update Problems
│   │   ├── 8.2.2 — Monitoring Key Changes with WATCH
│   │   ├── 8.2.3 — Conditional Transaction Execution
│   │   ├── 8.2.4 — UNWATCH and Transaction State
│   │   └── 8.2.5 — Conflict Detection, Retries and Compare-and-Set Patterns
│   │
│   ├── Lesson 8.3 — Lua Scripting in Redis
│   │   ├── 8.3.1 — Server-Side Lua Scripts
│   │   ├── 8.3.2 — Script Execution with EVAL
│   │   ├── 8.3.3 — KEYS, ARGV and Script Inputs
│   │   ├── 8.3.4 — redis.call and redis.pcall
│   │   └── 8.3.5 — Atomic Execution and Script Blocking Risks
│   │
│   ├── Lesson 8.4 — Script Caching and Redis Functions
│   │   ├── 8.4.1 — Script Loading and EVALSHA
│   │   ├── 8.4.2 — Script Cache Inspection and Missing Script Handling
│   │   ├── 8.4.3 — Function Libraries and FUNCTION LOAD
│   │   ├── 8.4.4 — Function Execution with FCALL and FCALL_RO
│   │   └── 8.4.5 — Function Persistence, Replication and Lifecycle
│   │
│   └── Lesson 8.5 — Atomic Coordination and Distributed Locks
│       ├── 8.5.1 — Conditional Lock Acquisition with SET NX
│       ├── 8.5.2 — Lock Ownership Tokens and Expiration
│       ├── 8.5.3 — Atomic Ownership Verification and Release
│       ├── 8.5.4 — Lease Renewal, Fencing Tokens and Failover Risks
│       └── 8.5.5 — Redlock Concepts and Distributed Coordination Trade-Offs
│
├── 09. Redis Data Modeling and Application Design Patterns
│   │
│   ├── Lesson 9.1 — Data Structure Selection and Modeling
│   │   ├── 9.1.1 — Modeling Data Around Access Patterns
│   │   ├── 9.1.2 — Entity Storage with Strings and Hashes
│   │   ├── 9.1.3 — Collection Modeling with Lists and Sets
│   │   ├── 9.1.4 — Denormalized Relationships and Secondary Index Patterns
│   │   └── 9.1.5 — Data Duplication and Consistency Maintenance
│   │
│   ├── Lesson 9.2 — Session and Temporary State Management
│   │   ├── 9.2.1 — Session Identifiers and Session Data
│   │   ├── 9.2.2 — Session Storage with Hashes and Strings
│   │   ├── 9.2.3 — Session Expiration and Sliding TTL
│   │   ├── 9.2.4 — Temporary Tokens and Password Reset State
│   │   └── 9.2.5 — Session Revocation and Secure Data Handling
│   │
│   ├── Lesson 9.3 — Distributed Rate Limiting
│   │   ├── 9.3.1 — Request Counters and Fixed Window Limits
│   │   ├── 9.3.2 — Sliding Window Log
│   │   ├── 9.3.3 — Sliding Window Counter
│   │   ├── 9.3.4 — Token Bucket and Leaky Bucket Algorithms
│   │   └── 9.3.5 — Atomic Rate Limiting and Clock Consistency
│   │
│   ├── Lesson 9.4 — Ranking and Real-Time Analytics Patterns
│   │   ├── 9.4.1 — Leaderboards Using Sorted Sets
│   │   ├── 9.4.2 — Real-Time Score Updates and Ranking
│   │   ├── 9.4.3 — Time-Windowed Counters and Rankings
│   │   ├── 9.4.4 — Unique Visitor Estimation and Activity Tracking
│   │   └── 9.4.5 — Real-Time Metrics Aggregation
│   │
│   └── Lesson 9.5 — Background Jobs and Distributed Workflows
│       ├── 9.5.1 — Task Queue and Worker Architecture
│       ├── 9.5.2 — Reliable Queue Processing with Lists
│       ├── 9.5.3 — Delayed and Scheduled Jobs with Sorted Sets
│       ├── 9.5.4 — Deduplication and Job Idempotency
│       └── 9.5.5 — Worker Failures, Retries and Job State Management
│
├── 10. Redis JSON, Search, Vector Search and Time Series
│   │
│   ├── Lesson 10.1 — Redis JSON Document Storage
│   │   ├── 10.1.1 — Storing Structured JSON Documents
│   │   ├── 10.1.2 — JSON.SET and JSON.GET
│   │   ├── 10.1.3 — JSONPath and Nested Document Access
│   │   ├── 10.1.4 — JSON Array and Numeric Modification Commands
│   │   └── 10.1.5 — JSON Documents versus Redis Hashes
│   │
│   ├── Lesson 10.2 — Redis Search and Indexing
│   │   ├── 10.2.1 — Secondary Search Index Architecture
│   │   ├── 10.2.2 — Indexing Hashes and JSON Documents with FT.CREATE
│   │   ├── 10.2.3 — TEXT, TAG, NUMERIC and GEO Field Types
│   │   ├── 10.2.4 — Querying Indexed Documents with FT.SEARCH
│   │   └── 10.2.5 — Index Inspection and Lifecycle Management
│   │
│   ├── Lesson 10.3 — Full-Text Search and Aggregation
│   │   ├── 10.3.1 — Tokenization, Stemming and Inverted Indexes
│   │   ├── 10.3.2 — Text Matching, Prefixes and Fuzzy Queries
│   │   ├── 10.3.3 — Numeric and Tag Filtering
│   │   ├── 10.3.4 — Search Result Scoring and Sorting
│   │   └── 10.3.5 — Analytical Query Processing with FT.AGGREGATE
│   │
│   ├── Lesson 10.4 — Redis Vector Similarity Search
│   │   ├── 10.4.1 — Embeddings and Vector Representation
│   │   ├── 10.4.2 — Vector Dimensions, Data Types and Similarity Metrics
│   │   ├── 10.4.3 — FLAT and HNSW Vector Indexes
│   │   ├── 10.4.4 — K-Nearest Neighbor and Hybrid Filtered Search
│   │   └── 10.4.5 — Vector Search Recall, Latency and Memory Trade-Offs
│   │
│   └── Lesson 10.5 — Redis Time Series
│       ├── 10.5.1 — Timestamped Samples and Time-Series Labels
│       ├── 10.5.2 — Creating and Updating Series with TS.CREATE and TS.ADD
│       ├── 10.5.3 — Time-Range Queries and Multi-Series Retrieval
│       ├── 10.5.4 — Aggregation, Compaction and Retention Rules
│       └── 10.5.5 — Time-Series Monitoring and Version-Aware Feature Selection
│
├── 11. Redis Internal Architecture and Memory Representation
│   │
│   ├── Lesson 11.1 — Redis Serialization Protocol
│   │   ├── 11.1.1 — Redis Serialization Protocol Fundamentals
│   │   ├── 11.1.2 — RESP2 Simple Strings and Bulk Strings
│   │   ├── 11.1.3 — Integers, Errors and Array Responses
│   │   ├── 11.1.4 — RESP3 Types and Push Messages
│   │   └── 11.1.5 — Command Serialization and Response Parsing
│   │
│   ├── Lesson 11.2 — Redis Event Loop and Command Processing
│   │   ├── 11.2.1 — Event-Driven Server Architecture
│   │   ├── 11.2.2 — Non-Blocking Network I/O and Multiplexing
│   │   ├── 11.2.3 — Client Input and Output Buffers
│   │   ├── 11.2.4 — Command Execution and I/O Threads
│   │   └── 11.2.5 — Background Tasks and Blocking Command Effects
│   │
│   ├── Lesson 11.3 — Internal Data Structure Encodings
│   │   ├── 11.3.1 — Redis Objects and Simple Dynamic Strings
│   │   ├── 11.3.2 — Integer and Compact String Encodings
│   │   ├── 11.3.3 — Listpacks and Quicklists
│   │   ├── 11.3.4 — Integer Sets and Hash Tables
│   │   └── 11.3.5 — Sorted Set Dictionaries and Skip Lists
│   │
│   ├── Lesson 11.4 — Redis Dictionaries and Memory Management
│   │   ├── 11.4.1 — Hash Tables and Key Lookup
│   │   ├── 11.4.2 — Hash Collisions and Incremental Rehashing
│   │   ├── 11.4.3 — Memory Allocators and Allocation Overhead
│   │   ├── 11.4.4 — Memory Fragmentation and Active Defragmentation
│   │   └── 11.4.5 — Object Encoding Transitions and Memory Efficiency
│   │
│   └── Lesson 11.5 — Expiration and Eviction Internals
│       ├── 11.5.1 — Expiration Metadata and TTL Tracking
│       ├── 11.5.2 — Passive Key Expiration
│       ├── 11.5.3 — Active Expiration Cycles
│       ├── 11.5.4 — Approximate LRU and LFU Sampling
│       └── 11.5.5 — Memory Reclamation, Lazy Freeing and Eviction Costs
│
├── 12. Redis Persistence, Backup and Recovery
│   │
│   ├── Lesson 12.1 — Redis Persistence Fundamentals
│   │   ├── 12.1.1 — Volatile Memory versus Durable Storage
│   │   ├── 12.1.2 — In-Memory-Only Redis Deployments
│   │   ├── 12.1.3 — RDB Snapshot Persistence
│   │   ├── 12.1.4 — Append-Only File Persistence
│   │   └── 12.1.5 — Persistence Strategy and Data Loss Trade-Offs
│   │
│   ├── Lesson 12.2 — RDB Snapshot Mechanism
│   │   ├── 12.2.1 — Redis Database Snapshot File
│   │   ├── 12.2.2 — Automatic Snapshot Configuration
│   │   ├── 12.2.3 — SAVE and BGSAVE
│   │   ├── 12.2.4 — Fork and Copy-on-Write Memory Behavior
│   │   └── 12.2.5 — Snapshot Duration, Resource Usage and Recovery
│   │
│   ├── Lesson 12.3 — Append-Only File Persistence
│   │   ├── 12.3.1 — Logging Data-Modifying Commands
│   │   ├── 12.3.2 — AOF Synchronization and appendfsync Policies
│   │   ├── 12.3.3 — AOF Rewrite with BGREWRITEAOF
│   │   ├── 12.3.4 — Multi-Part AOF and Manifest Files
│   │   └── 12.3.5 — Replaying and Recovering Append-Only Files
│   │
│   ├── Lesson 12.4 — Redis Backup and Data Migration
│   │   ├── 12.4.1 — Consistent Backup of RDB and AOF Files
│   │   ├── 12.4.2 — Serializing Individual Keys with DUMP
│   │   ├── 12.4.3 — Restoring Serialized Keys with RESTORE
│   │   ├── 12.4.4 — Transferring Keys with MIGRATE
│   │   └── 12.4.5 — Backup Verification and Safe Data Migration
│   │
│   └── Lesson 12.5 — Persistence Reliability and Disaster Recovery
│       ├── 12.5.1 — Recovery Point and Recovery Time Objectives
│       ├── 12.5.2 — Combining RDB and AOF Persistence
│       ├── 12.5.3 — Persistence Failure and Disk Exhaustion Handling
│       ├── 12.5.4 — RDB and AOF Integrity Inspection Tools
│       └── 12.5.5 — Restore Testing and Disaster Recovery Planning
│
├── 13. Redis Replication, Sentinel and High Availability
│   │
│   ├── Lesson 13.1 — Redis Replication Fundamentals
│   │   ├── 13.1.1 — Primary and Replica Architecture
│   │   ├── 13.1.2 — Asynchronous Replication
│   │   ├── 13.1.3 — Configuring Replicas with REPLICAOF
│   │   ├── 13.1.4 — Replication Streams and Command Propagation
│   │   └── 13.1.5 — Replica Read Scaling and Consistency Limitations
│   │
│   ├── Lesson 13.2 — Redis Replication Synchronization
│   │   ├── 13.2.1 — Replication IDs and Offsets
│   │   ├── 13.2.2 — Full Synchronization
│   │   ├── 13.2.3 — Partial Synchronization with PSYNC
│   │   ├── 13.2.4 — Replication Backlog and Output Buffers
│   │   └── 13.2.5 — Diskless Synchronization and Replica Recovery
│   │
│   ├── Lesson 13.3 — Replication Durability and Consistency
│   │   ├── 13.3.1 — Replication Lag and Stale Reads
│   │   ├── 13.3.2 — Replica Acknowledgments with WAIT
│   │   ├── 13.3.3 — AOF Durability Acknowledgments with WAITAOF
│   │   ├── 13.3.4 — Minimum Replica Write Conditions
│   │   └── 13.3.5 — Acknowledgment Guarantees and Failover Data Loss Risks
│   │
│   ├── Lesson 13.4 — Redis Sentinel Architecture
│   │   ├── 13.4.1 — Sentinel Monitoring and Service Discovery
│   │   ├── 13.4.2 — Sentinel Configuration and Quorum
│   │   ├── 13.4.3 — Subjective and Objective Down Detection
│   │   ├── 13.4.4 — Sentinel Leader Election and Replica Promotion
│   │   └── 13.4.5 — Primary Reconfiguration and Automatic Failover
│   │
│   └── Lesson 13.5 — High Availability Deployment and Testing
│       ├── 13.5.1 — Replica and Sentinel Deployment Topologies
│       ├── 13.5.2 — Sentinel-Aware Client Connections
│       ├── 13.5.3 — Failover, Network Partitions and Split-Brain Risks
│       ├── 13.5.4 — Monitoring Replica and Sentinel Health
│       └── 13.5.5 — High Availability Testing and Recovery Validation
│
├── 14. Redis Cluster and Distributed Data Architecture
│   │
│   ├── Lesson 14.1 — Redis Cluster Fundamentals
│   │   ├── 14.1.1 — Vertical and Horizontal Scaling
│   │   ├── 14.1.2 — Distributed Key Partitioning
│   │   ├── 14.1.3 — Redis Cluster's 16,384 Hash Slots
│   │   ├── 14.1.4 — CRC16 Slot Calculation
│   │   └── 14.1.5 — Primary and Replica Cluster Node Architecture
│   │
│   ├── Lesson 14.2 — Redis Cluster Configuration
│   │   ├── 14.2.1 — Cluster-Enabled Redis Instances
│   │   ├── 14.2.2 — Creating Clusters with redis-cli
│   │   ├── 14.2.3 — Slot Assignment and Node Discovery
│   │   ├── 14.2.4 — Cluster Bus and Gossip Communication
│   │   └── 14.2.5 — Inspecting Nodes, Slots and Cluster Health
│   │
│   ├── Lesson 14.3 — Cluster Query Routing
│   │   ├── 14.3.1 — Cluster-Aware Client Routing
│   │   ├── 14.3.2 — MOVED Redirects
│   │   ├── 14.3.3 — ASK Redirects During Slot Migration
│   │   ├── 14.3.4 — Hash Tags and Key Co-Location
│   │   └── 14.3.5 — Cross-Slot Restrictions and Multi-Key Operations
│   │
│   ├── Lesson 14.4 — Cluster Scaling and Rebalancing
│   │   ├── 14.4.1 — Adding and Removing Cluster Nodes
│   │   ├── 14.4.2 — Resharding and Slot Migration
│   │   ├── 14.4.3 — Cluster Rebalancing
│   │   ├── 14.4.4 — Uneven Data Distribution and Hot Slots
│   │   └── 14.4.5 — Scaling Capacity and Safe Migration Planning
│   │
│   └── Lesson 14.5 — Distributed Redis Availability and Limitations
│       ├── 14.5.1 — Cluster Failure Detection and Voting
│       ├── 14.5.2 — Replica Promotion and Slot Availability
│       ├── 14.5.3 — Network Partition and Consistency Trade-Offs
│       ├── 14.5.4 — Cluster-Wide versus Sharded Pub/Sub
│       └── 14.5.5 — Cluster versus Sentinel Deployment Selection
│
├── 15. Redis Monitoring, Memory Optimization and Performance
│   │
│   ├── Lesson 15.1 — Redis Monitoring Fundamentals
│   │   ├── 15.1.1 — Command Throughput and Response Latency
│   │   ├── 15.1.2 — Server Metrics with INFO
│   │   ├── 15.1.3 — Command Statistics and Error Statistics
│   │   ├── 15.1.4 — Client Connection Inspection
│   │   └── 15.1.5 — Cache Hit Ratio and Operational Baselines
│   │
│   ├── Lesson 15.2 — Redis Memory Diagnostics
│   │   ├── 15.2.1 — Used Memory and Resident Memory
│   │   ├── 15.2.2 — Inspecting Key Memory Usage with MEMORY USAGE
│   │   ├── 15.2.3 — MEMORY STATS and Memory Overhead
│   │   ├── 15.2.4 — Allocator Fragmentation and Memory Doctor
│   │   └── 15.2.5 — Large Key Detection and Dataset Capacity Planning
│   │
│   ├── Lesson 15.3 — Memory Limits and Eviction Management
│   │   ├── 15.3.1 — Configuring maxmemory
│   │   ├── 15.3.2 — allkeys and volatile Eviction Policies
│   │   ├── 15.3.3 — noeviction and Out-of-Memory Errors
│   │   ├── 15.3.4 — Tracking Expired and Evicted Keys
│   │   └── 15.3.5 — Tuning Memory Headroom and Eviction Behavior
│   │
│   ├── Lesson 15.4 — Latency Analysis and Command Optimization
│   │   ├── 15.4.1 — Command Time Complexity and Blocking Operations
│   │   ├── 15.4.2 — Slow Command Inspection with SLOWLOG
│   │   ├── 15.4.3 — LATENCY Monitoring and LATENCY DOCTOR
│   │   ├── 15.4.4 — Identifying Hot Keys and Expensive Collection Operations
│   │   └── 15.4.5 — Fork, Persistence and Network Latency Spikes
│   │
│   └── Lesson 15.5 — Redis Benchmarking and Performance Tuning
│       ├── 15.5.1 — Workload Generation with redis-benchmark
│       ├── 15.5.2 — Throughput, Concurrency and Latency Percentiles
│       ├── 15.5.3 — Round-Trip Reduction and Command Batching
│       ├── 15.5.4 — Data Encoding and Key Size Optimization
│       └── 15.5.5 — Performance Regression Testing and Capacity Forecasting
│
├── 16. Redis Security and Production Administration
│   │
│   ├── Lesson 16.1 — Redis Authentication and Access Control
│   │   ├── 16.1.1 — Authentication with AUTH
│   │   ├── 16.1.2 — Redis ACL Users and Passwords
│   │   ├── 16.1.3 — Creating and Managing ACL Users
│   │   ├── 16.1.4 — Command Categories, Key Patterns and Channel Permissions
│   │   └── 16.1.5 — Least-Privilege Access and ACL Verification
│   │
│   ├── Lesson 16.2 — Network and Transport Security
│   │   ├── 16.2.1 — Bind Addresses and Protected Mode
│   │   ├── 16.2.2 — Network Isolation and Firewall Configuration
│   │   ├── 16.2.3 — TLS-Encrypted Client Connections
│   │   ├── 16.2.4 — Certificate Verification and Internal Communication
│   │   └── 16.2.5 — Secure Credentials and Secret Rotation
│   │
│   ├── Lesson 16.3 — Redis Configuration Management
│   │   ├── 16.3.1 — Startup Configuration and Configuration Directives
│   │   ├── 16.3.2 — Inspecting Settings with CONFIG GET
│   │   ├── 16.3.3 — Runtime Configuration with CONFIG SET
│   │   ├── 16.3.4 — Persisting Configuration with CONFIG REWRITE
│   │   └── 16.3.5 — Configuration Validation and Safe Change Management
│   │
│   ├── Lesson 16.4 — Operating System and Deployment Resources
│   │   ├── 16.4.1 — Memory Allocation and Operating System Resource Limits
│   │   ├── 16.4.2 — Transparent Huge Pages and Memory Overcommit
│   │   ├── 16.4.3 — File Descriptors, Network Backlogs and Client Limits
│   │   ├── 16.4.4 — Containers, Persistent Volumes and Resource Isolation
│   │   └── 16.4.5 — Self-Managed versus Managed Redis Deployment
│   │
│   └── Lesson 16.5 — Production Reliability and Incident Management
│       ├── 16.5.1 — Monitoring Dashboards and Alerting
│       ├── 16.5.2 — Rolling Upgrades and Version Compatibility
│       ├── 16.5.3 — Diagnosing Connection Failures and Memory Exhaustion
│       ├── 16.5.4 — Persistence, Replication and Cluster Incident Recovery
│       └── 16.5.5 — Security Updates and Operational Runbooks
│
├── 17. Redis Application Integration and Reliable Workflows
│   │
│   ├── Lesson 17.1 — Redis Client Integration
│   │   ├── 17.1.1 — Redis Client Libraries and Protocol Communication
│   │   ├── 17.1.2 — Connecting Applications to Redis
│   │   ├── 17.1.3 — Synchronous and Asynchronous Redis Clients
│   │   ├── 17.1.4 — Connection Pooling and Connection Reuse
│   │   └── 17.1.5 — Serialization, Deserialization and Error Handling
│   │
│   ├── Lesson 17.2 — Redis Pipelining and Efficient Communication
│   │   ├── 17.2.1 — Network Round Trips and Command Latency
│   │   ├── 17.2.2 — Executing Commands with Pipelining
│   │   ├── 17.2.3 — Pipeline Responses and Partial Errors
│   │   ├── 17.2.4 — Pipelining versus Transactions and Lua Scripts
│   │   └── 17.2.5 — Pipeline Size, Throughput and Buffer Management
│   │
│   ├── Lesson 17.3 — Application Reliability and Failure Handling
│   │   ├── 17.3.1 — Connection Timeouts and Reconnection
│   │   ├── 17.3.2 — Retry Strategies and Ambiguous Command Outcomes
│   │   ├── 17.3.3 — Idempotent Redis Operations
│   │   ├── 17.3.4 — Circuit Breakers and Graceful Degradation
│   │   └── 17.3.5 — Client Behavior During Failover and Resharding
│   │
│   ├── Lesson 17.4 — Client-Side Caching and Keyspace Notifications
│   │   ├── 17.4.1 — Local Client Cache Fundamentals
│   │   ├── 17.4.2 — Server-Assisted Client Tracking
│   │   ├── 17.4.3 — Tracking Invalidations and Broadcasting Modes
│   │   ├── 17.4.4 — Keyspace and Keyevent Notifications
│   │   └── 17.4.5 — Notification Limitations and Reliable Cache Updating
│   │
│   └── Lesson 17.5 — Redis Application Testing and Evolution
│       ├── 17.5.1 — Integration Testing with Isolated Redis Instances
│       ├── 17.5.2 — Testing Expiration and Atomic Operations
│       ├── 17.5.3 — Key Schema Versioning and Data Migration
│       ├── 17.5.4 — Testing Concurrency, Failover and Retry Behavior
│       └── 17.5.5 — Dependency Compatibility and Production Deployment
│
└── 18. End-to-End Redis Engineering Projects
    │
    ├── Lesson 18.1 — High-Performance Application Caching System
    │   ├── 18.1.1 — Identifying Cacheable Application Queries
    │   ├── 18.1.2 — Cache-Aside Implementation and Key Design
    │   ├── 18.1.3 — TTL and Event-Driven Cache Invalidation
    │   ├── 18.1.4 — Stampede Protection and Graceful Degradation
    │   └── 18.1.5 — Cache Hit Ratio and Latency Benchmarking
    │
    ├── Lesson 18.2 — Distributed Rate Limiter and Session Platform
    │   ├── 18.2.1 — Session State and Expiration Management
    │   ├── 18.2.2 — Modeling Request Limits and Counters
    │   ├── 18.2.3 — Atomic Rate Limiting with Lua or Functions
    │   ├── 18.2.4 — User, Tenant and Endpoint-Level Limits
    │   └── 18.2.5 — Concurrent Request and Failure Scenario Testing
    │
    ├── Lesson 18.3 — Reliable Redis Streams Processing System
    │   ├── 18.3.1 — Event Schema and Stream Organization
    │   ├── 18.3.2 — Producers and Consumer Group Setup
    │   ├── 18.3.3 — Message Acknowledgment and Idempotent Processing
    │   ├── 18.3.4 — Failed Message Recovery and Dead-Letter Streams
    │   └── 18.3.5 — Retention, Consumer Lag and Throughput Monitoring
    │
    ├── Lesson 18.4 — Real-Time Search and Recommendation Backend
    │   ├── 18.4.1 — Catalog Storage with Redis Hashes and JSON
    │   ├── 18.4.2 — Full-Text Indexes and Faceted Search
    │   ├── 18.4.3 — Vector Indexes and Similarity Retrieval
    │   ├── 18.4.4 — Hybrid Filtering and Sorted Set Rankings
    │   └── 18.4.5 — Search Relevance, Recall and Latency Validation
    │
    └── Lesson 18.5 — Production Redis Infrastructure
        ├── 18.5.1 — Secure Redis Server and Cluster Provisioning
        ├── 18.5.2 — Replication, Sentinel and Cluster Failover Testing
        ├── 18.5.3 — Persistence, Backup and Restoration
        ├── 18.5.4 — Memory Optimization and Operational Monitoring
        └── 18.5.5 — Production Readiness and Reliability Documentation
```

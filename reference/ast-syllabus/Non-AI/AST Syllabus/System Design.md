# System Design — Syllabus

**AST-style hierarchical knowledge tree | Beginner → Advanced**

- **Category:** Computer Science & System Architecture
- **Sections:** 19
- **Lessons:** 95
- **Sublessons:** 496
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.
- Treat System Design as an independent curriculum covering low-level and high-level design, capacity estimation, reliable architecture and case studies.

## Complete syllabus tree

```text
System Design
│
├── 01. System Design Foundations
│   │
│   ├── Lesson 1.1 — Introduction to System Design
│   │   ├── 1.1.1 — What Is System Design?
│   │   ├── 1.1.2 — Components, Interfaces and Responsibilities
│   │   ├── 1.1.3 — High-Level and Low-Level Design
│   │   ├── 1.1.4 — System Boundaries and External Dependencies
│   │   └── 1.1.5 — Translating Requirements into Working Systems
│   │
│   ├── Lesson 1.2 — Fundamental System Components
│   │   ├── 1.2.1 — Clients and Servers
│   │   ├── 1.2.2 — Application Services
│   │   ├── 1.2.3 — Databases and Persistent Storage
│   │   ├── 1.2.4 — Caches, Queues and Load Balancers
│   │   └── 1.2.5 — Communication Between System Components
│   │
│   ├── Lesson 1.3 — System Quality Attributes
│   │   ├── 1.3.1 — Scalability and Elasticity
│   │   ├── 1.3.2 — Availability and Reliability
│   │   ├── 1.3.3 — Performance and Responsiveness
│   │   ├── 1.3.4 — Security and Maintainability
│   │   └── 1.3.5 — Consistency and Durability
│   │
│   ├── Lesson 1.4 — System Design Principles
│   │   ├── 1.4.1 — Separation of Concerns
│   │   ├── 1.4.2 — Modularity and Encapsulation
│   │   ├── 1.4.3 — Loose Coupling and High Cohesion
│   │   ├── 1.4.4 — Simplicity and Avoiding Premature Optimization
│   │   └── 1.4.5 — Evaluating Architectural Trade-Offs
│   │
│   └── Lesson 1.5 — System Design Documentation
│       ├── 1.5.1 — System Context Diagrams
│       ├── 1.5.2 — Component and Deployment Diagrams
│       ├── 1.5.3 — Sequence and Data Flow Diagrams
│       ├── 1.5.4 — Architecture Decision Records
│       └── 1.5.5 — Communicating Design Assumptions and Constraints
│
├── 02. Requirement Analysis and System Modeling
│   │
│   ├── Lesson 2.1 — Functional Requirements
│   │   ├── 2.1.1 — Identifying Users and Actors
│   │   ├── 2.1.2 — User Journeys and Use Cases
│   │   ├── 2.1.3 — Core Features and Business Rules
│   │   ├── 2.1.4 — Defining System Inputs and Outputs
│   │   └── 2.1.5 — Prioritizing Scope and Excluding Nonessential Features
│   │
│   ├── Lesson 2.2 — Nonfunctional Requirements
│   │   ├── 2.2.1 — Latency and Throughput Targets
│   │   ├── 2.2.2 — Availability and Durability Targets
│   │   ├── 2.2.3 — Scalability and Growth Expectations
│   │   ├── 2.2.4 — Security and Privacy Requirements
│   │   └── 2.2.5 — Converting Quality Attributes into Measurable Constraints
│   │
│   ├── Lesson 2.3 — Workload and Access Pattern Analysis
│   │   ├── 2.3.1 — Read-Heavy and Write-Heavy Workloads
│   │   ├── 2.3.2 — Interactive and Batch Workloads
│   │   ├── 2.3.3 — Sequential and Random Data Access
│   │   ├── 2.3.4 — Traffic Variability and Peak Demand
│   │   └── 2.3.5 — Identifying Hot Resources and Access Skew
│   │
│   ├── Lesson 2.4 — Domain and Data Modeling
│   │   ├── 2.4.1 — Domain Entities and Relationships
│   │   ├── 2.4.2 — State Transitions and Entity Lifecycles
│   │   ├── 2.4.3 — Business Invariants
│   │   ├── 2.4.4 — Data Ownership and System Boundaries
│   │   └── 2.4.5 — Mapping User Operations to Data Access Patterns
│   │
│   └── Lesson 2.5 — End-to-End Design Methodology
│       ├── 2.5.1 — Clarifying Requirements and Assumptions
│       ├── 2.5.2 — Estimating System Scale
│       ├── 2.5.3 — Establishing the Initial Architecture
│       ├── 2.5.4 — Identifying Bottlenecks and Failure Points
│       └── 2.5.5 — Iterative Design Refinement and Validation
│
├── 03. Back-of-the-Envelope Estimation and Capacity Planning
│   │
│   ├── Lesson 3.1 — Computing and Measurement Fundamentals
│   │   ├── 3.1.1 — Bits, Bytes and Storage Units
│   │   ├── 3.1.2 — Decimal and Binary Storage Measurements
│   │   ├── 3.1.3 — Time Units and Operation Durations
│   │   ├── 3.1.4 — Bandwidth and Transfer Rate Conversions
│   │   └── 3.1.5 — Order-of-Magnitude Estimation
│   │
│   ├── Lesson 3.2 — Traffic and Request Volume Estimation
│   │   ├── 3.2.1 — Daily and Monthly Active Users
│   │   ├── 3.2.2 — Requests per User and Daily Requests
│   │   ├── 3.2.3 — Queries and Requests per Second
│   │   ├── 3.2.4 — Peak-to-Average Traffic Ratios
│   │   └── 3.2.5 — Read and Write Traffic Estimation
│   │
│   ├── Lesson 3.3 — Storage and Network Capacity Estimation
│   │   ├── 3.3.1 — Record Size and Daily Data Growth
│   │   ├── 3.3.2 — Data Retention and Total Storage
│   │   ├── 3.3.3 — Index, Replication and Backup Overhead
│   │   ├── 3.3.4 — Inbound and Outbound Bandwidth Requirements
│   │   └── 3.3.5 — Estimating Media and Large-Object Storage
│   │
│   ├── Lesson 3.4 — Compute and Memory Capacity Estimation
│   │   ├── 3.4.1 — Request Processing Time
│   │   ├── 3.4.2 — CPU Demand and Utilization Targets
│   │   ├── 3.4.3 — Concurrent Requests and Little's Law
│   │   ├── 3.4.4 — Working Set and Cache Memory Requirements
│   │   └── 3.4.5 — Estimating Service Instance Counts
│   │
│   └── Lesson 3.5 — Latency and Availability Budgeting
│       ├── 3.5.1 — Network, Compute and Storage Latency
│       ├── 3.5.2 — Sequential and Parallel Request Latency
│       ├── 3.5.3 — Percentile Latency and Tail Effects
│       ├── 3.5.4 — Availability Calculations and Downtime Budgets
│       └── 3.5.5 — Capacity Headroom and Assumption Validation
│
├── 04. Low-Level System Design
│   │
│   ├── Lesson 4.1 — Object-Oriented Modeling
│   │   ├── 4.1.1 — Objects, Classes and Responsibilities
│   │   ├── 4.1.2 — Encapsulation and Abstraction
│   │   ├── 4.1.3 — Association, Aggregation and Composition
│   │   ├── 4.1.4 — Inheritance and Polymorphism
│   │   └── 4.1.5 — Mapping Domain Concepts to Code Structures
│   │
│   ├── Lesson 4.2 — SOLID Design Principles
│   │   ├── 4.2.1 — Single Responsibility Principle
│   │   ├── 4.2.2 — Open-Closed Principle
│   │   ├── 4.2.3 — Liskov Substitution Principle
│   │   ├── 4.2.4 — Interface Segregation Principle
│   │   └── 4.2.5 — Dependency Inversion Principle
│   │
│   ├── Lesson 4.3 — Design Patterns and Their Applications
│   │   ├── 4.3.1 — Factory and Builder Patterns
│   │   ├── 4.3.2 — Adapter, Facade and Decorator Patterns
│   │   ├── 4.3.3 — Strategy and State Patterns
│   │   ├── 4.3.4 — Observer and Command Patterns
│   │   └── 4.3.5 — Repository and Dependency Injection Patterns
│   │
│   ├── Lesson 4.4 — Component and State Machine Design
│   │   ├── 4.4.1 — Component Responsibilities and Interfaces
│   │   ├── 4.4.2 — Class and Sequence Diagrams
│   │   ├── 4.4.3 — Finite State Machines and Valid Transitions
│   │   ├── 4.4.4 — Concurrent Access to Shared State
│   │   └── 4.4.5 — Error Handling, Validation and Testability
│   │
│   └── Lesson 4.5 — Practical Low-Level Design Problems
│       ├── 4.5.1 — Designing a Parking Lot
│       ├── 4.5.2 — Designing an Elevator Controller
│       ├── 4.5.3 — Designing a Vending Machine
│       ├── 4.5.4 — Designing a Reservation Manager
│       └── 4.5.5 — Evaluating Extensibility and Implementation Correctness
│
├── 05. API Design and Service Interfaces
│   │
│   ├── Lesson 5.1 — API and Communication Fundamentals
│   │   ├── 5.1.1 — Service Interfaces and Contracts
│   │   ├── 5.1.2 — Request-Response Communication
│   │   ├── 5.1.3 — Synchronous and Asynchronous APIs
│   │   ├── 5.1.4 — HTTP, JSON and Serialization
│   │   └── 5.1.5 — Transport Errors Versus Application Errors
│   │
│   ├── Lesson 5.2 — REST API Design
│   │   ├── 5.2.1 — Resource Identification and URI Design
│   │   ├── 5.2.2 — HTTP Methods and Operation Semantics
│   │   ├── 5.2.3 — Status Codes and Error Responses
│   │   ├── 5.2.4 — Stateless Request Processing
│   │   └── 5.2.5 — REST Constraints and Resource Relationships
│   │
│   ├── Lesson 5.3 — API Contracts and Evolution
│   │   ├── 5.3.1 — API Request and Response Schemas
│   │   ├── 5.3.2 — Input Validation and Error Contracts
│   │   ├── 5.3.3 — OpenAPI and Interface Documentation
│   │   ├── 5.3.4 — API Versioning and Backward Compatibility
│   │   └── 5.3.5 — Contract Testing and Deprecation Strategies
│   │
│   ├── Lesson 5.4 — API Scalability and Data Retrieval
│   │   ├── 5.4.1 — Offset and Cursor Pagination
│   │   ├── 5.4.2 — Filtering, Sorting and Field Selection
│   │   ├── 5.4.3 — Batch Requests and Bulk Operations
│   │   ├── 5.4.4 — Idempotency Keys and Duplicate Submission Prevention
│   │   └── 5.4.5 — Conditional Requests, ETags and Response Caching
│   │
│   └── Lesson 5.5 — Selecting API Communication Technologies
│       ├── 5.5.1 — REST and Resource-Oriented Communication
│       ├── 5.5.2 — gRPC and Typed Service Contracts
│       ├── 5.5.3 — GraphQL and Client-Defined Queries
│       ├── 5.5.4 — WebSocket and Server-Sent Events
│       └── 5.5.5 — Webhooks and Asynchronous Operation Status APIs
│
├── 06. Database and Storage System Design
│   │
│   ├── Lesson 6.1 — Selecting Data Storage Technologies
│   │   ├── 6.1.1 — Relational Databases
│   │   ├── 6.1.2 — Document and Key-Value Databases
│   │   ├── 6.1.3 — Wide-Column and Graph Databases
│   │   ├── 6.1.4 — Time-Series and Analytical Databases
│   │   └── 6.1.5 — Selecting Databases Based on Access Patterns
│   │
│   ├── Lesson 6.2 — Database Schema and Index Design
│   │   ├── 6.2.1 — Primary and Foreign Keys
│   │   ├── 6.2.2 — Normalization and Denormalization
│   │   ├── 6.2.3 — B-Tree and Hash Indexes
│   │   ├── 6.2.4 — Composite and Covering Indexes
│   │   └── 6.2.5 — Query Patterns, Index Costs and Schema Evolution
│   │
│   ├── Lesson 6.3 — Database Replication and Read Scaling
│   │   ├── 6.3.1 — Primary and Read Replica Architecture
│   │   ├── 6.3.2 — Synchronous and Asynchronous Replication
│   │   ├── 6.3.3 — Read-Write Traffic Separation
│   │   ├── 6.3.4 — Replica Lag and Read Consistency
│   │   └── 6.3.5 — Database Failover and Recovery
│   │
│   ├── Lesson 6.4 — Database Partitioning and Sharding
│   │   ├── 6.4.1 — Horizontal and Vertical Partitioning
│   │   ├── 6.4.2 — Range and Hash Sharding
│   │   ├── 6.4.3 — Choosing Shard Keys
│   │   ├── 6.4.4 — Consistent Hashing and Rebalancing
│   │   └── 6.4.5 — Cross-Shard Queries and Hot Partitions
│   │
│   └── Lesson 6.5 — File, Object and Specialized Storage Design
│       ├── 6.5.1 — Block, File and Object Storage
│       ├── 6.5.2 — Object Metadata and Large Binary Objects
│       ├── 6.5.3 — Search Indexes and Secondary Data Stores
│       ├── 6.5.4 — Storage Lifecycle, Archival and Retention
│       └── 6.5.5 — Data Durability, Backups and Storage Selection
│
├── 07. Scalability, Load Balancing and Traffic Distribution
│   │
│   ├── Lesson 7.1 — Application Scaling
│   │   ├── 7.1.1 — Vertical Scaling
│   │   ├── 7.1.2 — Horizontal Scaling
│   │   ├── 7.1.3 — Stateless and Stateful Application Servers
│   │   ├── 7.1.4 — Session Externalization
│   │   └── 7.1.5 — Scaling Limits and Bottleneck Migration
│   │
│   ├── Lesson 7.2 — Load Balancer Architecture
│   │   ├── 7.2.1 — Client-to-Backend Request Distribution
│   │   ├── 7.2.2 — Layer 4 and Layer 7 Load Balancing
│   │   ├── 7.2.3 — Reverse Proxies and TLS Termination
│   │   ├── 7.2.4 — Health Checks and Backend Pool Management
│   │   └── 7.2.5 — Redundant Load Balancer Deployment
│   │
│   ├── Lesson 7.3 — Load Distribution Algorithms
│   │   ├── 7.3.1 — Round Robin and Weighted Round Robin
│   │   ├── 7.3.2 — Least Connections
│   │   ├── 7.3.3 — Least Response Time
│   │   ├── 7.3.4 — Consistent Hashing and Session Affinity
│   │   └── 7.3.5 — Power of Two Choices and Load-Aware Routing
│   │
│   ├── Lesson 7.4 — Global Traffic Distribution
│   │   ├── 7.4.1 — DNS-Based Traffic Routing
│   │   ├── 7.4.2 — Geographic and Latency-Based Routing
│   │   ├── 7.4.3 — Anycast and Edge Entry Points
│   │   ├── 7.4.4 — Regional Health Checks and Failover
│   │   └── 7.4.5 — Traffic Steering and User Locality
│   │
│   └── Lesson 7.5 — Autoscaling and Traffic Protection
│       ├── 7.5.1 — Scaling Metrics and Thresholds
│       ├── 7.5.2 — Reactive, Scheduled and Predictive Scaling
│       ├── 7.5.3 — Scaling Cooldowns and Stabilization
│       ├── 7.5.4 — Admission Control and Request Throttling
│       └── 7.5.5 — Capacity Headroom During Traffic Spikes
│
├── 08. Caching and Content Delivery Design
│   │
│   ├── Lesson 8.1 — Caching Fundamentals
│   │   ├── 8.1.1 — Eliminating Repeated Expensive Operations
│   │   ├── 8.1.2 — Cache Hits, Misses and Hit Ratios
│   │   ├── 8.1.3 — Local, Distributed and Edge Caches
│   │   ├── 8.1.4 — Cache Key and Value Design
│   │   └── 8.1.5 — Estimating Cache Capacity and Latency Benefits
│   │
│   ├── Lesson 8.2 — Cache Integration Strategies
│   │   ├── 8.2.1 — Cache-Aside Architecture
│   │   ├── 8.2.2 — Read-Through Caching
│   │   ├── 8.2.3 — Write-Through Caching
│   │   ├── 8.2.4 — Write-Back and Write-Around Caching
│   │   └── 8.2.5 — Selecting Read and Write Strategies
│   │
│   ├── Lesson 8.3 — Cache Invalidation and Eviction
│   │   ├── 8.3.1 — Time-to-Live Expiration
│   │   ├── 8.3.2 — Event-Driven Invalidation
│   │   ├── 8.3.3 — Version-Based Cache Keys
│   │   ├── 8.3.4 — LRU, LFU and Size-Based Eviction
│   │   └── 8.3.5 — Handling Stale Data and Invalidation Races
│   │
│   ├── Lesson 8.4 — Distributed Cache Reliability
│   │   ├── 8.4.1 — Cache Partitioning and Replication
│   │   ├── 8.4.2 — Cache Stampedes and Request Coalescing
│   │   ├── 8.4.3 — Negative Caching and Cache Penetration
│   │   ├── 8.4.4 — Hot Keys and Expiration Jitter
│   │   └── 8.4.5 — Cache Failure and Database Protection
│   │
│   └── Lesson 8.5 — Content Delivery Network Design
│       ├── 8.5.1 — Origin Servers and Edge Locations
│       ├── 8.5.2 — Pull-Based and Push-Based Content Distribution
│       ├── 8.5.3 — Cache-Control Directives and Cache Keys
│       ├── 8.5.4 — Content Purging and Origin Shielding
│       └── 8.5.5 — CDN Design for Static, Dynamic and Media Content
│
├── 09. Messaging, Event Processing and Background Workloads
│   │
│   ├── Lesson 9.1 — Asynchronous System Design
│   │   ├── 9.1.1 — Synchronous Request Bottlenecks
│   │   ├── 9.1.2 — Separating Request Acceptance from Processing
│   │   ├── 9.1.3 — Message Producers and Consumers
│   │   ├── 9.1.4 — Background Workers
│   │   └── 9.1.5 — Queue-Based Load Leveling
│   │
│   ├── Lesson 9.2 — Message Broker and Event Stream Selection
│   │   ├── 9.2.1 — Work Queues and Competing Consumers
│   │   ├── 9.2.2 — Publish-Subscribe Fan-Out
│   │   ├── 9.2.3 — Distributed Append-Only Event Logs
│   │   ├── 9.2.4 — Message Partitioning, Ordering and Retention
│   │   └── 9.2.5 — Comparing Queue-Based Brokers and Streaming Platforms
│   │
│   ├── Lesson 9.3 — Reliable Message Processing
│   │   ├── 9.3.1 — Acknowledgment and Visibility Timeouts
│   │   ├── 9.3.2 — At-Most-Once and At-Least-Once Delivery
│   │   ├── 9.3.3 — Idempotent Consumers and Duplicate Detection
│   │   ├── 9.3.4 — Retry Queues and Dead-Letter Queues
│   │   └── 9.3.5 — Transactional Outbox and Reliable Event Publication
│   │
│   ├── Lesson 9.4 — Event-Driven Data and Workflow Design
│   │   ├── 9.4.1 — Event Notification Versus Event-Carried State
│   │   ├── 9.4.2 — Event Sourcing and Materialized Views
│   │   ├── 9.4.3 — Command Query Responsibility Segregation
│   │   ├── 9.4.4 — Streaming Aggregations and Windowed Processing
│   │   └── 9.4.5 — Event Contracts and Schema Compatibility
│   │
│   └── Lesson 9.5 — Job Scheduling and Workflow Systems
│       ├── 9.5.1 — Immediate, Delayed and Recurring Jobs
│       ├── 9.5.2 — Job Priorities and Worker Pools
│       ├── 9.5.3 — Task Dependencies and Workflow Graphs
│       ├── 9.5.4 — Distributed Job Ownership and Heartbeats
│       └── 9.5.5 — Checkpointing, Retries and Workflow Recovery
│
├── 10. Distributed Coordination and Data Consistency Design
│   │
│   ├── Lesson 10.1 — Distributed System Constraints
│   │   ├── 10.1.1 — Independent Nodes and Partial Failures
│   │   ├── 10.1.2 — Network Partitions and Communication Delays
│   │   ├── 10.1.3 — CAP Theorem and Partition Trade-Offs
│   │   ├── 10.1.4 — PACELC and Normal-Operation Trade-Offs
│   │   └── 10.1.5 — Defining Correctness Requirements per Operation
│   │
│   ├── Lesson 10.2 — Consistency Model Selection
│   │   ├── 10.2.1 — Strong Consistency and Linearizability
│   │   ├── 10.2.2 — Eventual and Causal Consistency
│   │   ├── 10.2.3 — Read-Your-Writes and Session Guarantees
│   │   ├── 10.2.4 — Quorum-Based Read and Write Operations
│   │   └── 10.2.5 — Matching Consistency Guarantees to Business Needs
│   │
│   ├── Lesson 10.3 — Distributed Locks and Coordination
│   │   ├── 10.3.1 — Concurrent Resource Ownership
│   │   ├── 10.3.2 — Distributed Locks and Leases
│   │   ├── 10.3.3 — Fencing Tokens and Expired Lock Holders
│   │   ├── 10.3.4 — Leader Election and Consensus Services
│   │   └── 10.3.5 — Avoiding Unnecessary Distributed Coordination
│   │
│   ├── Lesson 10.4 — Distributed Transaction Design
│   │   ├── 10.4.1 — ACID Transactions and Business Invariants
│   │   ├── 10.4.2 — Optimistic and Pessimistic Concurrency
│   │   ├── 10.4.3 — Two-Phase Commit
│   │   ├── 10.4.4 — Saga Orchestration and Choreography
│   │   └── 10.4.5 — Compensation and Cross-Service Failure Recovery
│   │
│   └── Lesson 10.5 — Distributed Identifiers and Time Coordination
│       ├── 10.5.1 — Auto-Increment Identifiers and Centralized Generators
│       ├── 10.5.2 — UUIDs and Decentralized Identifiers
│       ├── 10.5.3 — Snowflake-Style Time-Based Identifiers
│       ├── 10.5.4 — Clock Skew and Ordering Limitations
│       └── 10.5.5 — Selecting Identifier and Versioning Strategies
│
├── 11. Service Architecture and High-Level Component Design
│   │
│   ├── Lesson 11.1 — Monolith and Modular Monolith Design
│   │   ├── 11.1.1 — Single Deployable Application Architecture
│   │   ├── 11.1.2 — Internal Module Boundaries
│   │   ├── 11.1.3 — Shared Database and Local Transactions
│   │   ├── 11.1.4 — Independent Module Responsibilities
│   │   └── 11.1.5 — Monolith Scalability and Maintainability Trade-Offs
│   │
│   ├── Lesson 11.2 — Microservice System Design
│   │   ├── 11.2.1 — Independently Deployable Services
│   │   ├── 11.2.2 — Business Capability-Based Decomposition
│   │   ├── 11.2.3 — Database Ownership per Service
│   │   ├── 11.2.4 — Service Contracts and Communication
│   │   └── 11.2.5 — Distributed Monolith Risks and Service Granularity
│   │
│   ├── Lesson 11.3 — API Gateway and BFF Architecture
│   │   ├── 11.3.1 — Centralized API Entry Points
│   │   ├── 11.3.2 — Request Routing and Authentication
│   │   ├── 11.3.3 — Backend-for-Frontend Pattern
│   │   ├── 11.3.4 — Response Aggregation and Protocol Translation
│   │   └── 11.3.5 — Gateway Scalability and Failure Isolation
│   │
│   ├── Lesson 11.4 — Internal Service Communication
│   │   ├── 11.4.1 — Service Discovery and Registry Design
│   │   ├── 11.4.2 — Direct and Proxied Communication
│   │   ├── 11.4.3 — Synchronous Calls Versus Event-Based Integration
│   │   ├── 11.4.4 — Service Mesh Architecture
│   │   └── 11.4.5 — Dependency Management and Communication Cost
│   │
│   └── Lesson 11.5 — System Migration and Architectural Evolution
│       ├── 11.5.1 — Evaluating Existing System Constraints
│       ├── 11.5.2 — Strangler Fig Migration
│       ├── 11.5.3 — Incremental Service Extraction
│       ├── 11.5.4 — Data Migration and Dual-Write Risks
│       └── 11.5.5 — Choosing Architecture Based on Growth and Complexity
│
├── 12. Reliability, Fault Tolerance and High Availability
│   │
│   ├── Lesson 12.1 — Designing for Failure
│   │   ├── 12.1.1 — Single Points of Failure
│   │   ├── 12.1.2 — Fault Domains and Blast Radius
│   │   ├── 12.1.3 — Independent Redundant Components
│   │   ├── 12.1.4 — Graceful Degradation
│   │   └── 12.1.5 — Failure Detection and Recovery Planning
│   │
│   ├── Lesson 12.2 — Resilient Request Handling
│   │   ├── 12.2.1 — Connection and Request Timeouts
│   │   ├── 12.2.2 — Deadline Propagation
│   │   ├── 12.2.3 — Exponential Backoff and Retry Jitter
│   │   ├── 12.2.4 — Circuit Breakers and Fallbacks
│   │   └── 12.2.5 — Bulkheads and Dependency Isolation
│   │
│   ├── Lesson 12.3 — Rate Limiting and Overload Protection
│   │   ├── 12.3.1 — Fixed and Sliding Window Algorithms
│   │   ├── 12.3.2 — Token Bucket and Leaky Bucket
│   │   ├── 12.3.3 — Distributed Rate Limiter Architecture
│   │   ├── 12.3.4 — Per-User, Per-Tenant and Global Limits
│   │   └── 12.3.5 — Backpressure, Load Shedding and Fairness
│   │
│   ├── Lesson 12.4 — High-Availability Architecture
│   │   ├── 12.4.1 — Active-Passive and Active-Active Deployment
│   │   ├── 12.4.2 — Multi-Availability-Zone Redundancy
│   │   ├── 12.4.3 — Multi-Region Service Architecture
│   │   ├── 12.4.4 — Automated Failover and Failback
│   │   └── 12.4.5 — Availability Versus Consistency During Failures
│   │
│   └── Lesson 12.5 — Disaster Recovery and Resilience Validation
│       ├── 12.5.1 — Recovery Point and Recovery Time Objectives
│       ├── 12.5.2 — Backup and Restore Strategies
│       ├── 12.5.3 — Cold, Warm and Hot Standby Approaches
│       ├── 12.5.4 — Fault Injection and Chaos Testing
│       └── 12.5.5 — Disaster Recovery Runbooks and Recovery Drills
│
├── 13. System Security, Privacy and Multitenancy
│   │
│   ├── Lesson 13.1 — Security Architecture and Threat Modeling
│   │   ├── 13.1.1 — Assets, Actors and Trust Boundaries
│   │   ├── 13.1.2 — System Attack Surface
│   │   ├── 13.1.3 — Threat Modeling and STRIDE
│   │   ├── 13.1.4 — Least Privilege and Defense in Depth
│   │   └── 13.1.5 — Designing Preventive and Detective Controls
│   │
│   ├── Lesson 13.2 — Authentication and Identity Design
│   │   ├── 13.2.1 — User Accounts and Identity Providers
│   │   ├── 13.2.2 — Password-Based and Passwordless Authentication
│   │   ├── 13.2.3 — Session-Based and Token-Based Authentication
│   │   ├── 13.2.4 — OAuth 2.0 and OpenID Connect
│   │   └── 13.2.5 — Session Expiration, Refresh and Revocation
│   │
│   ├── Lesson 13.3 — Authorization and Tenant Isolation
│   │   ├── 13.3.1 — Role-Based and Attribute-Based Access Control
│   │   ├── 13.3.2 — Resource-Level Permission Checks
│   │   ├── 13.3.3 — Shared, Isolated and Hybrid Tenant Storage
│   │   ├── 13.3.4 — Per-Tenant Resource Limits
│   │   └── 13.3.5 — Preventing Cross-Tenant Data Access
│   │
│   ├── Lesson 13.4 — Data Protection and Secure Communication
│   │   ├── 13.4.1 — Encryption in Transit and at Rest
│   │   ├── 13.4.2 — TLS and Mutual TLS
│   │   ├── 13.4.3 — Key Management and Envelope Encryption
│   │   ├── 13.4.4 — Secret Storage and Credential Rotation
│   │   └── 13.4.5 — Sensitive Data Handling and Audit Trails
│   │
│   └── Lesson 13.5 — Privacy and Security-Aware System Operations
│       ├── 13.5.1 — Data Classification and Collection Minimization
│       ├── 13.5.2 — Retention, Deletion and Data Residency
│       ├── 13.5.3 — Preventing Common Application Security Vulnerabilities
│       ├── 13.5.4 — Abuse Prevention and Security Monitoring
│       └── 13.5.5 — Security Validation and Incident Response Design
│
├── 14. Cloud Infrastructure and Deployment Design
│   │
│   ├── Lesson 14.1 — Cloud System Infrastructure
│   │   ├── 14.1.1 — Compute, Storage and Networking Services
│   │   ├── 14.1.2 — Virtual Machines and Managed Compute
│   │   ├── 14.1.3 — Containers and Serverless Execution
│   │   ├── 14.1.4 — Managed Databases and Messaging Services
│   │   └── 14.1.5 — Infrastructure Service Selection
│   │
│   ├── Lesson 14.2 — Network Infrastructure Design
│   │   ├── 14.2.1 — Virtual Private Networks and Subnets
│   │   ├── 14.2.2 — Public and Private Service Access
│   │   ├── 14.2.3 — Gateways and Network Routing
│   │   ├── 14.2.4 — Network Security Policies
│   │   └── 14.2.5 — Hybrid Cloud and Private Connectivity
│   │
│   ├── Lesson 14.3 — Container and Orchestration Design
│   │   ├── 14.3.1 — Container Images and Runtime Isolation
│   │   ├── 14.3.2 — Kubernetes Pods, Deployments and Services
│   │   ├── 14.3.3 — Resource Scheduling and Autoscaling
│   │   ├── 14.3.4 — Stateful Workloads and Persistent Volumes
│   │   └── 14.3.5 — Managed Kubernetes Versus Simpler Deployment Options
│   │
│   ├── Lesson 14.4 — Deployment and Infrastructure Automation
│   │   ├── 14.4.1 — Infrastructure as Code
│   │   ├── 14.4.2 — Build, Test and Deployment Pipelines
│   │   ├── 14.4.3 — Rolling and Blue-Green Deployments
│   │   ├── 14.4.4 — Canary Releases and Feature Flags
│   │   └── 14.4.5 — Backward-Compatible Database and Service Rollouts
│   │
│   └── Lesson 14.5 — Resource and Cost Optimization
│       ├── 14.5.1 — Compute Utilization and Resource Right-Sizing
│       ├── 14.5.2 — Storage Tiers and Retention Costs
│       ├── 14.5.3 — Network Egress and Data Transfer Costs
│       ├── 14.5.4 — Managed Service Versus Self-Hosted Total Cost
│       └── 14.5.5 — Balancing Cost, Reliability and Performance
│
├── 15. Observability, Performance and Production Readiness
│   │
│   ├── Lesson 15.1 — Observability Architecture
│   │   ├── 15.1.1 — Metrics, Logs and Distributed Traces
│   │   ├── 15.1.2 — Structured Logging and Correlation IDs
│   │   ├── 15.1.3 — Distributed Trace Context Propagation
│   │   ├── 15.1.4 — Telemetry Collection and Aggregation
│   │   └── 15.1.5 — Observability Storage, Retention and Sampling
│   │
│   ├── Lesson 15.2 — Service Reliability Objectives
│   │   ├── 15.2.1 — Service Level Indicators
│   │   ├── 15.2.2 — Service Level Objectives
│   │   ├── 15.2.3 — Service Level Agreements
│   │   ├── 15.2.4 — Error Budgets and Burn Rate Alerts
│   │   └── 15.2.5 — User-Centric Availability and Latency Measurements
│   │
│   ├── Lesson 15.3 — Performance Bottleneck Analysis
│   │   ├── 15.3.1 — CPU, Memory, Network and Storage Saturation
│   │   ├── 15.3.2 — Database Query and Connection Pool Bottlenecks
│   │   ├── 15.3.3 — Queueing Delays and Consumer Lag
│   │   ├── 15.3.4 — Request Fan-Out and Tail Latency
│   │   └── 15.3.5 — Profiling and Identifying the Actual Bottleneck
│   │
│   ├── Lesson 15.4 — System Testing and Capacity Validation
│   │   ├── 15.4.1 — Unit, Integration and End-to-End Testing
│   │   ├── 15.4.2 — Load and Stress Testing
│   │   ├── 15.4.3 — Spike, Soak and Capacity Testing
│   │   ├── 15.4.4 — Failure Simulation and Recovery Testing
│   │   └── 15.4.5 — Validating Performance and Correctness Targets
│   │
│   └── Lesson 15.5 — Production Readiness and System Operations
│       ├── 15.5.1 — Health Checks and Operational Dashboards
│       ├── 15.5.2 — Alerting and Incident Response
│       ├── 15.5.3 — Operational Runbooks and Ownership
│       ├── 15.5.4 — Change Management and Rollback Planning
│       └── 15.5.5 — Production Readiness Review and Continuous Improvement
│
├── 16. Foundational System Design Case Studies
│   │
│   ├── Lesson 16.1 — Designing a URL Shortener
│   │   ├── 16.1.1 — Shortening and Redirect Requirements
│   │   ├── 16.1.2 — Traffic and Storage Estimation
│   │   ├── 16.1.3 — Short Code Generation and Collision Handling
│   │   ├── 16.1.4 — URL Mapping Data Model and APIs
│   │   ├── 16.1.5 — Redirect Caching, Expiration and Popular Links
│   │   └── 16.1.6 — Scaling, Abuse Prevention and Reliability
│   │
│   ├── Lesson 16.2 — Designing a Distributed Rate Limiter
│   │   ├── 16.2.1 — Rate Limit Policies and Client Identification
│   │   ├── 16.2.2 — Algorithm and Counter Selection
│   │   ├── 16.2.3 — Distributed Counter Storage
│   │   ├── 16.2.4 — Atomic Counter Updates
│   │   ├── 16.2.5 — Local Versus Global Rate Limits
│   │   └── 16.2.6 — Fail-Open, Fail-Closed and Traffic Skew Handling
│   │
│   ├── Lesson 16.3 — Designing a Notification System
│   │   ├── 16.3.1 — Email, SMS, Push and In-App Notifications
│   │   ├── 16.3.2 — User Preferences and Notification APIs
│   │   ├── 16.3.3 — Notification Queues and Worker Architecture
│   │   ├── 16.3.4 — Templates, Routing and Provider Integration
│   │   ├── 16.3.5 — Deduplication, Retries and Delivery Tracking
│   │   └── 16.3.6 — Priority, Throttling and Large-Scale Fan-Out
│   │
│   ├── Lesson 16.4 — Designing a Distributed File Storage System
│   │   ├── 16.4.1 — Upload, Download and Sharing Requirements
│   │   ├── 16.4.2 — File Metadata and Object Storage Architecture
│   │   ├── 16.4.3 — Multipart and Resumable Uploads
│   │   ├── 16.4.4 — File Chunking, Checksums and Deduplication
│   │   ├── 16.4.5 — File Versioning and Device Synchronization
│   │   └── 16.4.6 — Access Control, Durability and Storage Scaling
│   │
│   └── Lesson 16.5 — Designing a Distributed Job Scheduler
│       ├── 16.5.1 — Job Submission and Scheduling Requirements
│       ├── 16.5.2 — Job Metadata and Execution State Model
│       ├── 16.5.3 — Scheduler, Queue and Worker Architecture
│       ├── 16.5.4 — Job Leasing and Duplicate Execution Prevention
│       ├── 16.5.5 — Recurring Jobs, Retries and Dependency Workflows
│       └── 16.5.6 — Worker Failure Recovery and Scheduler High Availability
│
├── 17. Consumer Applications and Real-Time System Design
│   │
│   ├── Lesson 17.1 — Designing a Social Media News Feed
│   │   ├── 17.1.1 — User, Follow and Post Data Models
│   │   ├── 17.1.2 — Feed Generation and Retrieval APIs
│   │   ├── 17.1.3 — Fan-Out-on-Write and Fan-Out-on-Read
│   │   ├── 17.1.4 — Hybrid Feed Generation for Popular Accounts
│   │   ├── 17.1.5 — Ranking, Pagination and Feed Freshness
│   │   └── 17.1.6 — Timeline Caching and High-Traffic Scaling
│   │
│   ├── Lesson 17.2 — Designing a Real-Time Messaging System
│   │   ├── 17.2.1 — Conversation and Message Data Models
│   │   ├── 17.2.2 — Persistent Connection and Gateway Architecture
│   │   ├── 17.2.3 — Message Routing and Durable Storage
│   │   ├── 17.2.4 — Delivery Acknowledgments and Message Ordering
│   │   ├── 17.2.5 — Presence, Group Messaging and Offline Synchronization
│   │   └── 17.2.6 — Reconnection, Duplicate Handling and Connection Scaling
│   │
│   ├── Lesson 17.3 — Designing a Video Streaming Platform
│   │   ├── 17.3.1 — Upload, Playback and Media Quality Requirements
│   │   ├── 17.3.2 — Video Ingestion and Transcoding Pipelines
│   │   ├── 17.3.3 — Media Segments and Adaptive Bitrate Streaming
│   │   ├── 17.3.4 — Object Storage and CDN Distribution
│   │   ├── 17.3.5 — Playback Metadata and Recommendation Integration
│   │   └── 17.3.6 — Live Streaming, Bandwidth Estimation and Reliability
│   │
│   ├── Lesson 17.4 — Designing a Search and Autocomplete System
│   │   ├── 17.4.1 — Search Requirements and Query Workloads
│   │   ├── 17.4.2 — Document Ingestion and Inverted Indexes
│   │   ├── 17.4.3 — Distributed Index Partitioning and Query Routing
│   │   ├── 17.4.4 — Relevance Ranking and Result Aggregation
│   │   ├── 17.4.5 — Prefix Indexes and Autocomplete Suggestions
│   │   └── 17.4.6 — Index Updates, Caching and Search Latency
│   │
│   └── Lesson 17.5 — Designing a Collaborative Document Editor
│       ├── 17.5.1 — Shared Documents and Concurrent Editing
│       ├── 17.5.2 — Real-Time Editing Session Architecture
│       ├── 17.5.3 — Operation Ordering and Operational Transformation
│       ├── 17.5.4 — Conflict-Free Replicated Data Types
│       ├── 17.5.5 — Offline Synchronization and Document History
│       └── 17.5.6 — Permissions, Presence and Collaborative Session Scaling
│
├── 18. Commerce, Transactional and Location-Based System Design
│   │
│   ├── Lesson 18.1 — Designing an E-Commerce Platform
│   │   ├── 18.1.1 — Product Catalog and Customer Requirements
│   │   ├── 18.1.2 — Catalog, Cart and Order Service Boundaries
│   │   ├── 18.1.3 — Product Search and Inventory Integration
│   │   ├── 18.1.4 — Cart Persistence and Checkout Workflow
│   │   ├── 18.1.5 — Order State Transitions and Asynchronous Fulfillment
│   │   └── 18.1.6 — Flash Sales, Caching and Traffic Spike Protection
│   │
│   ├── Lesson 18.2 — Designing a Payment Processing System
│   │   ├── 18.2.1 — Payment Intents and Transaction Lifecycles
│   │   ├── 18.2.2 — Payment Gateway and Provider Integration
│   │   ├── 18.2.3 — Authorization, Capture, Refund and Reversal
│   │   ├── 18.2.4 — Idempotency and Duplicate Payment Prevention
│   │   ├── 18.2.5 — Double-Entry Ledger and Reconciliation
│   │   └── 18.2.6 — Ambiguous Outcomes, Security and Auditability
│   │
│   ├── Lesson 18.3 — Designing a Booking and Reservation System
│   │   ├── 18.3.1 — Resource Availability and Reservation Requirements
│   │   ├── 18.3.2 — Availability Search and Reservation Data Model
│   │   ├── 18.3.3 — Temporary Holds and Expiration
│   │   ├── 18.3.4 — Preventing Double Booking
│   │   ├── 18.3.5 — Payment Confirmation and Reservation Cancellation
│   │   └── 18.3.6 — High-Demand Booking and Fair Admission Control
│   │
│   ├── Lesson 18.4 — Designing an Inventory Management System
│   │   ├── 18.4.1 — Products, Warehouses and Stock Records
│   │   ├── 18.4.2 — Available, Reserved and Committed Inventory
│   │   ├── 18.4.3 — Atomic Stock Updates and Version Checks
│   │   ├── 18.4.4 — Multi-Warehouse Stock Allocation
│   │   ├── 18.4.5 — Event-Based Inventory Synchronization
│   │   └── 18.4.6 — Overselling Prevention and Inventory Reconciliation
│   │
│   └── Lesson 18.5 — Designing a Ride-Hailing and Delivery System
│       ├── 18.5.1 — Rider, Driver and Delivery Requirements
│       ├── 18.5.2 — Real-Time Location Ingestion
│       ├── 18.5.3 — Geohashes, Spatial Indexes and Nearby Search
│       ├── 18.5.4 — Matching, Dispatch and Assignment Coordination
│       ├── 18.5.5 — Trip State, Route Updates and ETA Estimation
│       └── 18.5.6 — Geographic Partitioning, Hotspots and Real-Time Scaling
│
└── 19. Advanced System Design and Final Architecture Projects
    │
    ├── Lesson 19.1 — Designing a Distributed Analytics Platform
    │   ├── 19.1.1 — Event Collection and Analytical Requirements
    │   ├── 19.1.2 — Batch and Streaming Ingestion
    │   ├── 19.1.3 — Data Lake and Warehouse Architecture
    │   ├── 19.1.4 — Partitioned Processing and Aggregated Views
    │   ├── 19.1.5 — Analytical Query Serving and Data Freshness
    │   └── 19.1.6 — Pipeline Recovery, Data Quality and Cost Optimization
    │
    ├── Lesson 19.2 — Designing a Metrics and Logging Platform
    │   ├── 19.2.1 — Telemetry Ingestion and Retention Requirements
    │   ├── 19.2.2 — Agents, Collectors and Ingestion Gateways
    │   ├── 19.2.3 — Time-Series and Log Storage Architecture
    │   ├── 19.2.4 — Aggregation, Indexing and Query Execution
    │   ├── 19.2.5 — Alert Evaluation and Notification Routing
    │   └── 19.2.6 — High Cardinality, Sampling and Storage Lifecycle
    │
    ├── Lesson 19.3 — Designing a Multi-Tenant SaaS Platform
    │   ├── 19.3.1 — Tenant Onboarding and Configuration
    │   ├── 19.3.2 — Tenant Identity and Authorization
    │   ├── 19.3.3 — Shared and Isolated Data Models
    │   ├── 19.3.4 — Tenant-Aware Routing and Resource Allocation
    │   ├── 19.3.5 — Usage Metering and Subscription Management
    │   └── 19.3.6 — Tenant Isolation, Noisy Neighbors and Independent Scaling
    │
    ├── Lesson 19.4 — Designing a Production AI and RAG System
    │   ├── 19.4.1 — AI Application Requirements and Inference Workloads
    │   ├── 19.4.2 — Document Ingestion and Embedding Pipelines
    │   ├── 19.4.3 — Vector Indexes and Hybrid Retrieval
    │   ├── 19.4.4 — Model Serving, Request Batching and Caching
    │   ├── 19.4.5 — Access-Aware Retrieval and Output Validation
    │   └── 19.4.6 — Latency Budgets, Evaluation and Inference Cost
    │
    └── Lesson 19.5 — Complete System Design Evaluation and Capstone
        ├── 19.5.1 — Selecting a System and Defining Requirements
        ├── 19.5.2 — Performing Capacity and Latency Estimation
        ├── 19.5.3 — Designing APIs, Data Models and Component Boundaries
        ├── 19.5.4 — Drawing End-to-End Data Flow and Deployment Diagrams
        ├── 19.5.5 — Evaluating Failure Modes and Consistency Guarantees
        ├── 19.5.6 — Reviewing Security, Cost and Operational Readiness
        └── 19.5.7 — Defending Design Decisions and Refining the Architecture
```

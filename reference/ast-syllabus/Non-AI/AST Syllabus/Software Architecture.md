# Software Architecture — Syllabus

**AST-style hierarchical knowledge tree | Beginner → Advanced**

- **Category:** Computer Science & System Architecture
- **Sections:** 18
- **Lessons:** 90
- **Sublessons:** 455
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.
- Treat Software Architecture as an independent curriculum covering architectural principles, quality attributes, patterns, domain modeling, integration, testing, evolution and governance.

## Complete syllabus tree

```text
Software Architecture
│
├── 01. Software Architecture Foundations
│   │
│   ├── Lesson 1.1 — Introduction to Software Architecture
│   │   ├── 1.1.1 — What Is Software Architecture?
│   │   ├── 1.1.2 — Architectural Structures and Elements
│   │   ├── 1.1.3 — Components and Relationships
│   │   ├── 1.1.4 — Architecture Versus Software Design
│   │   └── 1.1.5 — Why Architectural Decisions Matter
│   │
│   ├── Lesson 1.2 — Software System Structure
│   │   ├── 1.2.1 — Applications, Modules and Components
│   │   ├── 1.2.2 — Interfaces and Implementation
│   │   ├── 1.2.3 — Components and Connectors
│   │   ├── 1.2.4 — Static Structure and Runtime Behavior
│   │   └── 1.2.5 — System Boundaries and Dependencies
│   │
│   ├── Lesson 1.3 — The Role of a Software Architect
│   │   ├── 1.3.1 — Architectural Responsibilities
│   │   ├── 1.3.2 — Technical and Business Alignment
│   │   ├── 1.3.3 — Collaboration with Development Teams
│   │   ├── 1.3.4 — Managing Technical Constraints
│   │   └── 1.3.5 — Architectural Decision Ownership
│   │
│   ├── Lesson 1.4 — Architectural Thinking
│   │   ├── 1.4.1 — Systems Thinking
│   │   ├── 1.4.2 — Decomposition and Composition
│   │   ├── 1.4.3 — Abstraction Levels
│   │   ├── 1.4.4 — Constraints and Trade-Offs
│   │   └── 1.4.5 — Recognizing Accidental Complexity
│   │
│   └── Lesson 1.5 — Architecture Development Lifecycle
│       ├── 1.5.1 — Architectural Discovery
│       ├── 1.5.2 — Architecture Definition
│       ├── 1.5.3 — Architecture Implementation
│       ├── 1.5.4 — Architecture Evaluation
│       └── 1.5.5 — Continuous Architectural Evolution
│
├── 02. Architectural Requirements and Quality Attributes
│   │
│   ├── Lesson 2.1 — Architectural Drivers
│   │   ├── 2.1.1 — Business Goals
│   │   ├── 2.1.2 — Functional Requirements
│   │   ├── 2.1.3 — Quality Attribute Requirements
│   │   ├── 2.1.4 — Technical and Organizational Constraints
│   │   └── 2.1.5 — Architecturally Significant Requirements
│   │
│   ├── Lesson 2.2 — Quality Attributes
│   │   ├── 2.2.1 — Maintainability and Modifiability
│   │   ├── 2.2.2 — Performance and Scalability
│   │   ├── 2.2.3 — Reliability and Availability
│   │   ├── 2.2.4 — Security and Interoperability
│   │   └── 2.2.5 — Testability, Deployability and Usability
│   │
│   ├── Lesson 2.3 — Quality Attribute Scenarios
│   │   ├── 2.3.1 — Stimulus and Stimulus Source
│   │   ├── 2.3.2 — System Environment and Artifact
│   │   ├── 2.3.3 — System Response
│   │   ├── 2.3.4 — Measurable Response Criteria
│   │   └── 2.3.5 — Writing Complete Quality Attribute Scenarios
│   │
│   ├── Lesson 2.4 — Architectural Tactics
│   │   ├── 2.4.1 — Modifiability Tactics
│   │   ├── 2.4.2 — Performance Tactics
│   │   ├── 2.4.3 — Availability Tactics
│   │   ├── 2.4.4 — Security Tactics
│   │   └── 2.4.5 — Selecting Tactics for Quality Attribute Goals
│   │
│   └── Lesson 2.5 — Architectural Trade-Off Analysis
│       ├── 2.5.1 — Conflicting Quality Attributes
│       ├── 2.5.2 — Cost and Complexity Trade-Offs
│       ├── 2.5.3 — Sensitivity Points and Trade-Off Points
│       ├── 2.5.4 — Risk Identification and Prioritization
│       └── 2.5.5 — Selecting Architecture Based on Evidence
│
├── 03. Modularity and Architectural Design Principles
│   │
│   ├── Lesson 3.1 — Separation of Concerns
│   │   ├── 3.1.1 — Identifying Distinct Responsibilities
│   │   ├── 3.1.2 — Separating Business and Technical Logic
│   │   ├── 3.1.3 — Cross-Cutting Concerns
│   │   ├── 3.1.4 — Avoiding Responsibility Leakage
│   │   └── 3.1.5 — Designing Clear Architectural Boundaries
│   │
│   ├── Lesson 3.2 — Coupling and Cohesion
│   │   ├── 3.2.1 — Understanding Component Coupling
│   │   ├── 3.2.2 — Understanding Functional Cohesion
│   │   ├── 3.2.3 — Temporal and Data Coupling
│   │   ├── 3.2.4 — Change Propagation Across Components
│   │   └── 3.2.5 — Achieving Loose Coupling and High Cohesion
│   │
│   ├── Lesson 3.3 — Abstraction and Encapsulation
│   │   ├── 3.3.1 — Information Hiding
│   │   ├── 3.3.2 — Public Interfaces and Private Implementation
│   │   ├── 3.3.3 — Stable Abstractions
│   │   ├── 3.3.4 — Leaky Abstractions
│   │   └── 3.3.5 — Designing Replaceable Components
│   │
│   ├── Lesson 3.4 — SOLID and Architectural Dependencies
│   │   ├── 3.4.1 — Single Responsibility Principle
│   │   ├── 3.4.2 — Open-Closed Principle
│   │   ├── 3.4.3 — Liskov Substitution Principle
│   │   ├── 3.4.4 — Interface Segregation Principle
│   │   └── 3.4.5 — Dependency Inversion Principle
│   │
│   └── Lesson 3.5 — Component Design and Dependency Management
│       ├── 3.5.1 — Component Composition
│       ├── 3.5.2 — Dependency Injection
│       ├── 3.5.3 — Acyclic Dependencies
│       ├── 3.5.4 — Stable Dependencies and Stable Abstractions
│       └── 3.5.5 — Designing Module Interfaces and Extension Points
│
├── 04. Architectural Modeling and Documentation
│   │
│   ├── Lesson 4.1 — Architectural Views and Viewpoints
│   │   ├── 4.1.1 — Stakeholders and Their Concerns
│   │   ├── 4.1.2 — Module Views
│   │   ├── 4.1.3 — Component-and-Connector Views
│   │   ├── 4.1.4 — Allocation Views
│   │   └── 4.1.5 — The 4+1 Architectural View Model
│   │
│   ├── Lesson 4.2 — C4 Architecture Modeling
│   │   ├── 4.2.1 — System Context Diagrams
│   │   ├── 4.2.2 — Container Diagrams
│   │   ├── 4.2.3 — Component Diagrams
│   │   ├── 4.2.4 — Code-Level Diagrams
│   │   └── 4.2.5 — Maintaining Consistency Across C4 Levels
│   │
│   ├── Lesson 4.3 — UML for Software Architecture
│   │   ├── 4.3.1 — Class and Package Diagrams
│   │   ├── 4.3.2 — Component and Deployment Diagrams
│   │   ├── 4.3.3 — Sequence and Communication Diagrams
│   │   ├── 4.3.4 — Activity and State Machine Diagrams
│   │   └── 4.3.5 — Selecting the Appropriate UML Diagram
│   │
│   ├── Lesson 4.4 — Architectural Decision Records
│   │   ├── 4.4.1 — Identifying Architectural Decisions
│   │   ├── 4.4.2 — Recording Context and Constraints
│   │   ├── 4.4.3 — Documenting Alternatives
│   │   ├── 4.4.4 — Recording Decisions and Consequences
│   │   └── 4.4.5 — Updating and Superseding Decisions
│   │
│   └── Lesson 4.5 — Architecture Documentation Practices
│       ├── 4.5.1 — Architecture Overview Documents
│       ├── 4.5.2 — Interface and Dependency Documentation
│       ├── 4.5.3 — Architectural Constraints and Assumptions
│       ├── 4.5.4 — Architecture-as-Code and Living Documentation
│       └── 4.5.5 — Communicating Architecture to Stakeholders
│
├── 05. Application Architecture Patterns
│   │
│   ├── Lesson 5.1 — Layered Architecture
│   │   ├── 5.1.1 — Presentation Layer
│   │   ├── 5.1.2 — Application and Business Layers
│   │   ├── 5.1.3 — Data Access Layer
│   │   ├── 5.1.4 — Open and Closed Layers
│   │   └── 5.1.5 — Layer Dependencies and Request Flow
│   │
│   ├── Lesson 5.2 — Presentation Architecture Patterns
│   │   ├── 5.2.1 — Model-View-Controller
│   │   ├── 5.2.2 — Model-View-Presenter
│   │   ├── 5.2.3 — Model-View-ViewModel
│   │   ├── 5.2.4 — Presentation State and Unidirectional Data Flow
│   │   └── 5.2.5 — Comparing Presentation Architecture Patterns
│   │
│   ├── Lesson 5.3 — Hexagonal Architecture
│   │   ├── 5.3.1 — Ports and Adapters
│   │   ├── 5.3.2 — Application Core
│   │   ├── 5.3.3 — Driving and Driven Ports
│   │   ├── 5.3.4 — Input and Output Adapters
│   │   └── 5.3.5 — Testing the Core Without Infrastructure
│   │
│   ├── Lesson 5.4 — Onion Architecture
│   │   ├── 5.4.1 — Domain-Centric Architecture
│   │   ├── 5.4.2 — Concentric Application Layers
│   │   ├── 5.4.3 — Inward Dependency Direction
│   │   ├── 5.4.4 — External Infrastructure Isolation
│   │   └── 5.4.5 — Implementing Domain and Infrastructure Boundaries
│   │
│   └── Lesson 5.5 — Clean Architecture
│       ├── 5.5.1 — Entities and Enterprise Business Rules
│       ├── 5.5.2 — Use Cases and Application Business Rules
│       ├── 5.5.3 — Interface Adapters
│       ├── 5.5.4 — Frameworks, Drivers and the Dependency Rule
│       └── 5.5.5 — Comparing Layered, Hexagonal, Onion and Clean Architecture
│
├── 06. Domain-Driven Design and Domain Architecture
│   │
│   ├── Lesson 6.1 — Domain-Driven Design Foundations
│   │   ├── 6.1.1 — Business Domains and Domain Models
│   │   ├── 6.1.2 — Ubiquitous Language
│   │   ├── 6.1.3 — Core, Supporting and Generic Subdomains
│   │   ├── 6.1.4 — Strategic and Tactical Design
│   │   └── 6.1.5 — Discovering Domain Knowledge Through Event Storming
│   │
│   ├── Lesson 6.2 — Bounded Contexts
│   │   ├── 6.2.1 — Identifying Domain Model Boundaries
│   │   ├── 6.2.2 — Context-Specific Language and Meaning
│   │   ├── 6.2.3 — Business Capability-Based Decomposition
│   │   ├── 6.2.4 — Data and Model Ownership
│   │   └── 6.2.5 — Mapping Bounded Contexts to Software Modules
│   │
│   ├── Lesson 6.3 — Context Mapping Patterns
│   │   ├── 6.3.1 — Upstream and Downstream Relationships
│   │   ├── 6.3.2 — Customer-Supplier and Partnership
│   │   ├── 6.3.3 — Shared Kernel and Conformist
│   │   ├── 6.3.4 — Anti-Corruption Layer
│   │   └── 6.3.5 — Open Host Service and Published Language
│   │
│   ├── Lesson 6.4 — Tactical Domain Modeling
│   │   ├── 6.4.1 — Entities and Value Objects
│   │   ├── 6.4.2 — Aggregates and Aggregate Roots
│   │   ├── 6.4.3 — Business Invariants and Consistency Boundaries
│   │   ├── 6.4.4 — Repositories and Factories
│   │   └── 6.4.5 — Domain Services and Domain Events
│   │
│   └── Lesson 6.5 — Implementing Domain-Centric Architecture
│       ├── 6.5.1 — Application Services and Use Cases
│       ├── 6.5.2 — Rich Domain Models Versus Anemic Domain Models
│       ├── 6.5.3 — Domain Events and Integration Events
│       ├── 6.5.4 — Persistence Independence
│       └── 6.5.5 — Coordinating Operations Across Bounded Contexts
│
├── 07. Structural and Service-Oriented Architectural Styles
│   │
│   ├── Lesson 7.1 — Monolithic and Modular Monolithic Architecture
│   │   ├── 7.1.1 — Single Deployable Applications
│   │   ├── 7.1.2 — Traditional Monolithic Structure
│   │   ├── 7.1.3 — Business-Oriented Module Boundaries
│   │   ├── 7.1.4 — In-Process Module Communication
│   │   └── 7.1.5 — Modular Monolith Benefits and Limitations
│   │
│   ├── Lesson 7.2 — Microkernel and Plugin Architecture
│   │   ├── 7.2.1 — Core System Responsibilities
│   │   ├── 7.2.2 — Plugin Interfaces and Extension Points
│   │   ├── 7.2.3 — Plugin Discovery and Registration
│   │   ├── 7.2.4 — Plugin Isolation and Compatibility
│   │   └── 7.2.5 — Extensible Product Architecture
│   │
│   ├── Lesson 7.3 — Pipeline and Data-Centric Architecture
│   │   ├── 7.3.1 — Pipes and Filters
│   │   ├── 7.3.2 — Composable Processing Stages
│   │   ├── 7.3.3 — Repository-Centric Architecture
│   │   ├── 7.3.4 — Blackboard Architecture
│   │   └── 7.3.5 — Selecting Data-Centric Architectural Styles
│   │
│   ├── Lesson 7.4 — Service-Oriented Architecture
│   │   ├── 7.4.1 — Services and Reusable Business Capabilities
│   │   ├── 7.4.2 — Service Contracts and Discoverability
│   │   ├── 7.4.3 — Enterprise Service Bus
│   │   ├── 7.4.4 — Service Composition and Orchestration
│   │   └── 7.4.5 — SOA Versus Service-Based Architecture
│   │
│   └── Lesson 7.5 — Microservices Architecture
│       ├── 7.5.1 — Independently Deployable Business Services
│       ├── 7.5.2 — Service Granularity and Ownership
│       ├── 7.5.3 — Independent Data and Release Lifecycles
│       ├── 7.5.4 — Distributed Monolith Anti-Pattern
│       └── 7.5.5 — Choosing Between Monoliths, SOA and Microservices
│
├── 08. Event-Driven and Reactive Architecture
│   │
│   ├── Lesson 8.1 — Event-Driven Architecture Foundations
│   │   ├── 8.1.1 — Events, Commands and Messages
│   │   ├── 8.1.2 — Event Producers and Consumers
│   │   ├── 8.1.3 — Event Channels and Brokers
│   │   ├── 8.1.4 — Broker and Mediator Topologies
│   │   └── 8.1.5 — Temporal Decoupling of Components
│   │
│   ├── Lesson 8.2 — Messaging Architecture Patterns
│   │   ├── 8.2.1 — Point-to-Point Messaging
│   │   ├── 8.2.2 — Publish-Subscribe
│   │   ├── 8.2.3 — Request-Reply Messaging
│   │   ├── 8.2.4 — Message Routing and Transformation
│   │   └── 8.2.5 — Message Ordering and Delivery Guarantees
│   │
│   ├── Lesson 8.3 — Event Sourcing Architecture
│   │   ├── 8.3.1 — State Changes as Immutable Events
│   │   ├── 8.3.2 — Event Stores and Event Streams
│   │   ├── 8.3.3 — Reconstructing Application State
│   │   ├── 8.3.4 — Snapshots and Event Schema Evolution
│   │   └── 8.3.5 — Event Sourcing Trade-Offs
│   │
│   ├── Lesson 8.4 — CQRS Architecture
│   │   ├── 8.4.1 — Command and Query Separation
│   │   ├── 8.4.2 — Independent Write and Read Models
│   │   ├── 8.4.3 — Materialized Views and Projections
│   │   ├── 8.4.4 — Synchronization and Read Model Lag
│   │   └── 8.4.5 — CQRS With and Without Event Sourcing
│   │
│   └── Lesson 8.5 — Reactive and Stream-Oriented Architecture
│       ├── 8.5.1 — Responsiveness, Resilience and Elasticity
│       ├── 8.5.2 — Asynchronous Message-Driven Components
│       ├── 8.5.3 — Actor-Based Architecture
│       ├── 8.5.4 — Backpressure and Reactive Streams
│       └── 8.5.5 — Stream Processing Topologies and Stateful Operators
│
├── 09. Component Integration and API Architecture
│   │
│   ├── Lesson 9.1 — Architectural Interface Design
│   │   ├── 9.1.1 — Provided and Required Interfaces
│   │   ├── 9.1.2 — Interface Contracts and Invariants
│   │   ├── 9.1.3 — Behavioral and Data Compatibility
│   │   ├── 9.1.4 — Interface Granularity and Ownership
│   │   └── 9.1.5 — Designing Stable Integration Boundaries
│   │
│   ├── Lesson 9.2 — Service Communication Architecture
│   │   ├── 9.2.1 — In-Process and Remote Communication
│   │   ├── 9.2.2 — Synchronous and Asynchronous Integration
│   │   ├── 9.2.3 — REST and RPC Interfaces
│   │   ├── 9.2.4 — GraphQL and Event-Based Interfaces
│   │   └── 9.2.5 — Communication Coupling and Failure Propagation
│   │
│   ├── Lesson 9.3 — API Composition Patterns
│   │   ├── 9.3.1 — API Gateway
│   │   ├── 9.3.2 — Backend for Frontend
│   │   ├── 9.3.3 — API Aggregation
│   │   ├── 9.3.4 — Service Discovery and Service Mesh
│   │   └── 9.3.5 — Gateway Responsibilities and Boundary Trade-Offs
│   │
│   ├── Lesson 9.4 — Enterprise Integration Patterns
│   │   ├── 9.4.1 — Message Translator
│   │   ├── 9.4.2 — Content-Based Router
│   │   ├── 9.4.3 — Splitter and Aggregator
│   │   ├── 9.4.4 — Adapter and Integration Facade
│   │   └── 9.4.5 — Canonical Data Models and Integration Coupling
│   │
│   └── Lesson 9.5 — Interface Evolution and Compatibility
│       ├── 9.5.1 — Backward and Forward Compatibility
│       ├── 9.5.2 — API and Event Contract Versioning
│       ├── 9.5.3 — Consumer-Driven Contracts
│       ├── 9.5.4 — Deprecation and Migration Strategies
│       └── 9.5.5 — Independent Component Evolution
│
├── 10. Data Architecture and Persistence Patterns
│   │
│   ├── Lesson 10.1 — Architectural Data Modeling
│   │   ├── 10.1.1 — Conceptual, Logical and Physical Data Models
│   │   ├── 10.1.2 — Operational and Analytical Data
│   │   ├── 10.1.3 — Business Entities and Data Relationships
│   │   ├── 10.1.4 — Sources of Truth
│   │   └── 10.1.5 — Data Lifecycle and Ownership
│   │
│   ├── Lesson 10.2 — Persistence Architecture Patterns
│   │   ├── 10.2.1 — Active Record
│   │   ├── 10.2.2 — Data Mapper
│   │   ├── 10.2.3 — Repository Pattern
│   │   ├── 10.2.4 — Unit of Work
│   │   └── 10.2.5 — Persistence Boundaries and Transaction Management
│   │
│   ├── Lesson 10.3 — Database Ownership Patterns
│   │   ├── 10.3.1 — Shared Database Architecture
│   │   ├── 10.3.2 — Schema per Module
│   │   ├── 10.3.3 — Database per Service
│   │   ├── 10.3.4 — Cross-Boundary Data Access
│   │   └── 10.3.5 — Managing Independent Data Models
│   │
│   ├── Lesson 10.4 — Polyglot Persistence and Storage Selection
│   │   ├── 10.4.1 — Relational Storage
│   │   ├── 10.4.2 — Document and Key-Value Storage
│   │   ├── 10.4.3 — Graph and Time-Series Storage
│   │   ├── 10.4.4 — Object Storage and Search Indexes
│   │   └── 10.4.5 — Selecting Persistence Based on Architectural Needs
│   │
│   └── Lesson 10.5 — Data Integration Architecture
│       ├── 10.5.1 — Batch Data Exchange
│       ├── 10.5.2 — Change Data Capture
│       ├── 10.5.3 — Event-Based Data Synchronization
│       ├── 10.5.4 — Data Projections and Read Replicas
│       └── 10.5.5 — Data Mesh and Decentralized Data Ownership
│
├── 11. Distributed Coordination and Workflow Architecture
│   │
│   ├── Lesson 11.1 — Distributed Architectural Constraints
│   │   ├── 11.1.1 — Local Calls Versus Network Calls
│   │   ├── 11.1.2 — Partial Failures and Uncertain Outcomes
│   │   ├── 11.1.3 — Network Partitions and Distributed Coordination
│   │   ├── 11.1.4 — CAP and Consistency-Availability Trade-Offs
│   │   └── 11.1.5 — Designing Boundaries Around Distributed Constraints
│   │
│   ├── Lesson 11.2 — Transaction and Consistency Boundaries
│   │   ├── 11.2.1 — Local ACID Transactions
│   │   ├── 11.2.2 — Business Invariants Across Components
│   │   ├── 11.2.3 — Strong and Eventual Consistency
│   │   ├── 11.2.4 — Two-Phase Commit
│   │   └── 11.2.5 — Choosing Appropriate Consistency Guarantees
│   │
│   ├── Lesson 11.3 — Saga Architecture
│   │   ├── 11.3.1 — Distributed Business Transactions
│   │   ├── 11.3.2 — Local Transaction Sequences
│   │   ├── 11.3.3 — Saga Orchestration
│   │   ├── 11.3.4 — Saga Choreography
│   │   └── 11.3.5 — Compensating Actions and Recovery
│   │
│   ├── Lesson 11.4 — Reliable Integration Patterns
│   │   ├── 11.4.1 — Dual-Write Failure Problem
│   │   ├── 11.4.2 — Transactional Outbox
│   │   ├── 11.4.3 — Transactional Inbox and Duplicate Detection
│   │   ├── 11.4.4 — Idempotent Message Processing
│   │   └── 11.4.5 — Reconciliation and Consistency Repair
│   │
│   └── Lesson 11.5 — Workflow and Process Architecture
│       ├── 11.5.1 — Business Process Modeling
│       ├── 11.5.2 — State Machines and Process Managers
│       ├── 11.5.3 — Durable Workflow Execution
│       ├── 11.5.4 — Long-Running and Human-in-the-Loop Processes
│       └── 11.5.5 — Workflow Ownership, Versioning and Failure Recovery
│
├── 12. Performance, Scalability and Resilience Architecture
│   │
│   ├── Lesson 12.1 — Performance-Oriented Architecture
│   │   ├── 12.1.1 — Architectural Sources of Latency
│   │   ├── 12.1.2 — Throughput and Resource Contention
│   │   ├── 12.1.3 — Critical Paths and Sequential Dependencies
│   │   ├── 12.1.4 — Concurrency and Parallel Processing
│   │   └── 12.1.5 — Performance Budgets Across Architectural Boundaries
│   │
│   ├── Lesson 12.2 — Scalable Architectural Structures
│   │   ├── 12.2.1 — Stateless Component Architecture
│   │   ├── 12.2.2 — Horizontal and Vertical Scaling
│   │   ├── 12.2.3 — Data Partitioning and Replication
│   │   ├── 12.2.4 — Cell-Based and Space-Based Architecture
│   │   └── 12.2.5 — Independent Scaling of Architectural Units
│   │
│   ├── Lesson 12.3 — Performance Optimization Patterns
│   │   ├── 12.3.1 — Caching and Precomputation
│   │   ├── 12.3.2 — Deferred and Asynchronous Processing
│   │   ├── 12.3.3 — Batching and Request Coalescing
│   │   ├── 12.3.4 — Connection and Resource Pooling
│   │   └── 12.3.5 — Comparing Optimization Benefits and Architectural Costs
│   │
│   ├── Lesson 12.4 — Resilience Architecture Patterns
│   │   ├── 12.4.1 — Timeouts and Deadline Propagation
│   │   ├── 12.4.2 — Retry Policies and Exponential Backoff
│   │   ├── 12.4.3 — Circuit Breaker
│   │   ├── 12.4.4 — Bulkhead and Fault Isolation
│   │   └── 12.4.5 — Fallback and Graceful Degradation
│   │
│   └── Lesson 12.5 — Availability and Failure Recovery Architecture
│       ├── 12.5.1 — Single Points of Failure and Fault Domains
│       ├── 12.5.2 — Redundant Components and Failover
│       ├── 12.5.3 — Load Shedding and Backpressure
│       ├── 12.5.4 — Recovery Time and Recovery Point Objectives
│       └── 12.5.5 — Recovery-Oriented Architecture and Failure Containment
│
├── 13. Security and Privacy Architecture
│   │
│   ├── Lesson 13.1 — Secure Architecture Foundations
│   │   ├── 13.1.1 — Security as an Architectural Quality Attribute
│   │   ├── 13.1.2 — Assets and Trust Boundaries
│   │   ├── 13.1.3 — Attack Surface and Entry Points
│   │   ├── 13.1.4 — Least Privilege and Defense in Depth
│   │   └── 13.1.5 — Secure-by-Design Principles
│   │
│   ├── Lesson 13.2 — Identity and Access Architecture
│   │   ├── 13.2.1 — Authentication Boundaries
│   │   ├── 13.2.2 — Identity Providers and Federation
│   │   ├── 13.2.3 — Role-Based and Attribute-Based Authorization
│   │   ├── 13.2.4 — Service Identity and Zero Trust
│   │   └── 13.2.5 — Policy Enforcement and Authorization Ownership
│   │
│   ├── Lesson 13.3 — Architectural Data Protection
│   │   ├── 13.3.1 — Encryption in Transit and at Rest
│   │   ├── 13.3.2 — Key Management Architecture
│   │   ├── 13.3.3 — Centralized Secret Management
│   │   ├── 13.3.4 — Sensitive Data Isolation and Tokenization
│   │   └── 13.3.5 — Data Protection Across Trust Boundaries
│   │
│   ├── Lesson 13.4 — Threat Modeling and Security Validation
│   │   ├── 13.4.1 — Security-Focused Data Flow Diagrams
│   │   ├── 13.4.2 — STRIDE Threat Categories
│   │   ├── 13.4.3 — Identifying Architectural Vulnerabilities
│   │   ├── 13.4.4 — Mapping Threats to Mitigating Controls
│   │   └── 13.4.5 — Architectural Security Reviews
│   │
│   └── Lesson 13.5 — Privacy and Multitenancy Architecture
│       ├── 13.5.1 — Privacy by Design and Data Minimization
│       ├── 13.5.2 — Tenant Isolation Models
│       ├── 13.5.3 — Data Residency, Retention and Deletion
│       ├── 13.5.4 — Auditability and Accountability
│       └── 13.5.5 — Balancing Privacy, Security and Architectural Complexity
│
├── 14. Deployment and Infrastructure Architecture
│   │
│   ├── Lesson 14.1 — Deployment Architecture Foundations
│   │   ├── 14.1.1 — Logical Architecture Versus Physical Architecture
│   │   ├── 14.1.2 — Deployable Units and Runtime Instances
│   │   ├── 14.1.3 — Processes, Virtual Machines and Containers
│   │   ├── 14.1.4 — Deployment Environments and Infrastructure Dependencies
│   │   └── 14.1.5 — Mapping Software Components to Infrastructure
│   │
│   ├── Lesson 14.2 — Cloud-Native Architecture
│   │   ├── 14.2.1 — Cloud-Native Design Principles
│   │   ├── 14.2.2 — Externalized Configuration and Twelve-Factor Practices
│   │   ├── 14.2.3 — Container Orchestration
│   │   ├── 14.2.4 — Managed Services and Infrastructure Abstraction
│   │   └── 14.2.5 — Portability, Vendor Dependence and Operational Trade-Offs
│   │
│   ├── Lesson 14.3 — Serverless and Edge Architecture
│   │   ├── 14.3.1 — Function-as-a-Service Architecture
│   │   ├── 14.3.2 — Backend-as-a-Service Architecture
│   │   ├── 14.3.3 — Event-Triggered Execution
│   │   ├── 14.3.4 — Edge and Hybrid Cloud Execution
│   │   └── 14.3.5 — Cold Starts, State Management and Execution Limits
│   │
│   ├── Lesson 14.4 — Continuous Delivery Architecture
│   │   ├── 14.4.1 — Independently Releasable Components
│   │   ├── 14.4.2 — Continuous Integration and Deployment Pipelines
│   │   ├── 14.4.3 — Rolling, Blue-Green and Canary Deployments
│   │   ├── 14.4.4 — Feature Flags and Progressive Delivery
│   │   └── 14.4.5 — Backward-Compatible Rollouts and Rollbacks
│   │
│   └── Lesson 14.5 — Operational and Observability Architecture
│       ├── 14.5.1 — Structured Logs and Centralized Logging
│       ├── 14.5.2 — Metrics and Service-Level Objectives
│       ├── 14.5.3 — Distributed Tracing and Correlation
│       ├── 14.5.4 — Health Checks and Operational Feedback Loops
│       └── 14.5.5 — Infrastructure Cost and Operability Trade-Offs
│
├── 15. Architecture Testing and Evaluation
│   │
│   ├── Lesson 15.1 — Designing for Testability
│   │   ├── 15.1.1 — Architectural Testability Requirements
│   │   ├── 15.1.2 — Dependency Isolation and Substitution
│   │   ├── 15.1.3 — Controllable Inputs and Observable Outputs
│   │   ├── 15.1.4 — Deterministic and Repeatable Testing
│   │   └── 15.1.5 — Designing Testable Component Boundaries
│   │
│   ├── Lesson 15.2 — Architecture-Level Testing Strategies
│   │   ├── 15.2.1 — Unit and Component Testing
│   │   ├── 15.2.2 — Integration and Contract Testing
│   │   ├── 15.2.3 — End-to-End and System Testing
│   │   ├── 15.2.4 — Performance and Resilience Testing
│   │   └── 15.2.5 — Balancing Test Coverage, Feedback Speed and Cost
│   │
│   ├── Lesson 15.3 — Architectural Conformance and Fitness Functions
│   │   ├── 15.3.1 — Architectural Rules and Constraints
│   │   ├── 15.3.2 — Automated Dependency Checks
│   │   ├── 15.3.3 — Detecting Layer and Module Boundary Violations
│   │   ├── 15.3.4 — Static and Runtime Fitness Functions
│   │   └── 15.3.5 — Continuous Architecture Validation in CI Pipelines
│   │
│   ├── Lesson 15.4 — Architecture Evaluation Methods
│   │   ├── 15.4.1 — Scenario-Based Architecture Analysis
│   │   ├── 15.4.2 — Software Architecture Analysis Method
│   │   ├── 15.4.3 — Architecture Tradeoff Analysis Method
│   │   ├── 15.4.4 — Cost Benefit Analysis Method
│   │   └── 15.4.5 — Comparing Architectural Alternatives and Risks
│   │
│   └── Lesson 15.5 — Architecture Measurement and Prototyping
│       ├── 15.5.1 — Architectural Experiments and Technical Spikes
│       ├── 15.5.2 — Proofs of Concept
│       ├── 15.5.3 — Coupling, Cohesion and Dependency Metrics
│       ├── 15.5.4 — Change Impact and Runtime Measurements
│       └── 15.5.5 — Validating Architectural Assumptions Through Evidence
│
├── 16. Evolutionary Architecture and Modernization
│   │
│   ├── Lesson 16.1 — Evolutionary Architecture
│   │   ├── 16.1.1 — Architecture as a Continuously Evolving Structure
│   │   ├── 16.1.2 — Incremental Architectural Change
│   │   ├── 16.1.3 — Reversible and Irreversible Decisions
│   │   ├── 16.1.4 — Designing for Likely Changes
│   │   └── 16.1.5 — Preserving Quality Attributes During Evolution
│   │
│   ├── Lesson 16.2 — Architectural Technical Debt
│   │   ├── 16.2.1 — Intentional and Unintentional Technical Debt
│   │   ├── 16.2.2 — Architectural Erosion and Architectural Drift
│   │   ├── 16.2.3 — Cyclic Dependencies and Excessive Coupling
│   │   ├── 16.2.4 — Assessing Debt Principal, Interest and Risk
│   │   └── 16.2.5 — Prioritizing Architectural Debt Reduction
│   │
│   ├── Lesson 16.3 — Legacy System Architecture Assessment
│   │   ├── 16.3.1 — Discovering Existing Architectural Structures
│   │   ├── 16.3.2 — Dependency and Runtime Analysis
│   │   ├── 16.3.3 — Identifying Business-Critical Components
│   │   ├── 16.3.4 — Assessing Legacy System Constraints and Risks
│   │   └── 16.3.5 — Selecting a Modernization Approach
│   │
│   ├── Lesson 16.4 — Architecture Refactoring and Migration Patterns
│   │   ├── 16.4.1 — Strangler Fig Pattern
│   │   ├── 16.4.2 — Branch by Abstraction
│   │   ├── 16.4.3 — Parallel Change and Expand-Contract
│   │   ├── 16.4.4 — Incremental Module and Service Extraction
│   │   └── 16.4.5 — Data Migration, Cutover and Rollback
│   │
│   └── Lesson 16.5 — Architectural Anti-Patterns and Simplification
│       ├── 16.5.1 — Big Ball of Mud
│       ├── 16.5.2 — God Components and Leaky Boundaries
│       ├── 16.5.3 — Distributed Monoliths and Chatty Interfaces
│       ├── 16.5.4 — Premature Abstraction and Overengineering
│       └── 16.5.5 — Removing Unnecessary Architectural Complexity
│
├── 17. Architecture Governance and Organizational Design
│   │
│   ├── Lesson 17.1 — Software Architecture Governance
│   │   ├── 17.1.1 — Architectural Principles and Policies
│   │   ├── 17.1.2 — Architecture Review Processes
│   │   ├── 17.1.3 — Technology Standards and Guardrails
│   │   ├── 17.1.4 — Exception Handling and Decision Accountability
│   │   └── 17.1.5 — Lightweight and Decentralized Governance
│   │
│   ├── Lesson 17.2 — Organizational Architecture and Team Boundaries
│   │   ├── 17.2.1 — Conway's Law
│   │   ├── 17.2.2 — Inverse Conway Maneuver
│   │   ├── 17.2.3 — Stream-Aligned, Platform and Enabling Teams
│   │   ├── 17.2.4 — Component Ownership and Team Cognitive Load
│   │   └── 17.2.5 — Aligning Organizational and Software Boundaries
│   │
│   ├── Lesson 17.3 — Reference Architecture and Platform Engineering
│   │   ├── 17.3.1 — Reusable Reference Architectures
│   │   ├── 17.3.2 — Shared Libraries and Platform Services
│   │   ├── 17.3.3 — Internal Developer Platforms
│   │   ├── 17.3.4 — Golden Paths and Self-Service Infrastructure
│   │   └── 17.3.5 — Balancing Standardization and Team Autonomy
│   │
│   ├── Lesson 17.4 — Architectural Economics and Strategy
│   │   ├── 17.4.1 — Build Versus Buy Decisions
│   │   ├── 17.4.2 — Total Cost of Ownership
│   │   ├── 17.4.3 — Vendor Dependence and Exit Strategies
│   │   ├── 17.4.4 — Architectural Investment and Business Value
│   │   └── 17.4.5 — Prioritizing Architectural Initiatives
│   │
│   └── Lesson 17.5 — Architectural Roadmaps and Communication
│       ├── 17.5.1 — Current-State and Target-State Architecture
│       ├── 17.5.2 — Architectural Gap Analysis
│       ├── 17.5.3 — Transitional Architectures and Migration Milestones
│       ├── 17.5.4 — Communicating Technical Risks to Stakeholders
│       └── 17.5.5 — Maintaining an Evidence-Based Architecture Roadmap
│
└── 18. Practical Software Architecture and Capstone Projects
    │
    ├── Lesson 18.1 — Architecting a Modular E-Commerce Application
    │   ├── 18.1.1 — Business Domains and Architectural Drivers
    │   ├── 18.1.2 — Catalog, Inventory, Cart and Order Boundaries
    │   ├── 18.1.3 — Modular Monolith and Dependency Structure
    │   ├── 18.1.4 — Domain Events and Module Integration
    │   ├── 18.1.5 — Persistence and Transaction Boundaries
    │   └── 18.1.6 — Evaluating Future Service Extraction
    │
    ├── Lesson 18.2 — Architecting a Financial Transaction Application
    │   ├── 18.2.1 — Business Invariants and Quality Attribute Scenarios
    │   ├── 18.2.2 — Hexagonal Architecture and Domain Isolation
    │   ├── 18.2.3 — Transaction, Ledger and Account Boundaries
    │   ├── 18.2.4 — Consistency and Reliable Event Publication
    │   ├── 18.2.5 — Security, Auditability and Failure Recovery
    │   └── 18.2.6 — Architectural Risk and Conformance Testing
    │
    ├── Lesson 18.3 — Architecting an Event-Driven Logistics Platform
    │   ├── 18.3.1 — Shipment, Tracking and Fulfillment Domains
    │   ├── 18.3.2 — Service Boundaries and Event Contracts
    │   ├── 18.3.3 — Event-Driven Integration and Message Processing
    │   ├── 18.3.4 — Distributed Workflows and Saga Coordination
    │   ├── 18.3.5 — Eventual Consistency and Read Projections
    │   └── 18.3.6 — Evaluating Reliability and Operational Complexity
    │
    ├── Lesson 18.4 — Architecting a Multi-Tenant SaaS Application
    │   ├── 18.4.1 — Tenant Requirements and Architectural Constraints
    │   ├── 18.4.2 — Core Components and Plugin Extension Points
    │   ├── 18.4.3 — Tenant Identity, Authorization and Data Isolation
    │   ├── 18.4.4 — Customization and Configuration Architecture
    │   ├── 18.4.5 — Deployment, Observability and Independent Scaling
    │   └── 18.4.6 — Extensibility, Cost and Maintainability Evaluation
    │
    └── Lesson 18.5 — Complete Software Architecture Capstone
        ├── 18.5.1 — Identifying Architectural Drivers and Constraints
        ├── 18.5.2 — Selecting Architectural Styles and Patterns
        ├── 18.5.3 — Designing Components, Domains and Interfaces
        ├── 18.5.4 — Creating Architectural Views and Decision Records
        ├── 18.5.5 — Evaluating Quality Attributes and Architectural Risks
        └── 18.5.6 — Producing an Architecture Evolution Roadmap
```

# Software Design and Architecture — Syllabus

**AST-style hierarchical knowledge tree**

- **Category:** Computer Science & System Architecture
- **Sections:** 10
- **Lessons:** 100
- **Sublessons:** 500
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Level:** 1 — Beginner Friendly
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.

## Complete syllabus tree

## Part 1 — Software Design Foundations, Requirements and Modeling

### 01. Software Design and Architecture Foundations

```text
01. Software Design and Architecture Foundations
│
├── Lesson 1.1 — Introduction to Software Design
│   ├── 1.1.1 — What Is Software Design?
│   ├── 1.1.2 — Transforming Requirements into Software Solutions
│   ├── 1.1.3 — Design versus Implementation
│   ├── 1.1.4 — High-Level and Low-Level Design
│   └── 1.1.5 — Characteristics of Good Software Design
│
├── Lesson 1.2 — Introduction to Software Architecture
│   ├── 1.2.1 — What Is Software Architecture?
│   ├── 1.2.2 — Components, Connectors and Relationships
│   ├── 1.2.3 — Architectural Structures
│   ├── 1.2.4 — Architecturally Significant Decisions
│   └── 1.2.5 — Software Design versus Software Architecture
│
├── Lesson 1.3 — Software Development Lifecycle
│   ├── 1.3.1 — Requirements Analysis
│   ├── 1.3.2 — Design and Architecture
│   ├── 1.3.3 — Implementation and Testing
│   ├── 1.3.4 — Deployment and Maintenance
│   └── 1.3.5 — Iterative and Incremental Development
│
├── Lesson 1.4 — Requirements Engineering
│   ├── 1.4.1 — Identifying Stakeholders
│   ├── 1.4.2 — Gathering Software Requirements
│   ├── 1.4.3 — Functional Requirements
│   ├── 1.4.4 — Requirements Validation and Prioritization
│   └── 1.4.5 — Requirements Traceability
│
├── Lesson 1.5 — Non-Functional Requirements
│   ├── 1.5.1 — Performance Requirements
│   ├── 1.5.2 — Reliability and Availability Requirements
│   ├── 1.5.3 — Security Requirements
│   ├── 1.5.4 — Maintainability and Scalability Requirements
│   └── 1.5.5 — Defining Measurable Quality Targets
│
├── Lesson 1.6 — Understanding the Problem Domain
│   ├── 1.6.1 — Business Domains
│   ├── 1.6.2 — Business Rules and Constraints
│   ├── 1.6.3 — Domain Terminology
│   ├── 1.6.4 — Business Processes and Workflows
│   └── 1.6.5 — Translating Domain Knowledge into Software Models
│
├── Lesson 1.7 — System Boundaries and Context
│   ├── 1.7.1 — Defining System Responsibilities
│   ├── 1.7.2 — Internal and External Components
│   ├── 1.7.3 — System Actors
│   ├── 1.7.4 — External System Dependencies
│   └── 1.7.5 — Designing System Context Diagrams
│
├── Lesson 1.8 — Software Decomposition
│   ├── 1.8.1 — Breaking Problems into Smaller Components
│   ├── 1.8.2 — Functional Decomposition
│   ├── 1.8.3 — Responsibility-Based Decomposition
│   ├── 1.8.4 — Hierarchical System Structures
│   └── 1.8.5 — Choosing Appropriate Component Granularity
│
├── Lesson 1.9 — Architectural Constraints and Trade-offs
│   ├── 1.9.1 — Technical and Business Constraints
│   ├── 1.9.2 — Budget and Delivery Constraints
│   ├── 1.9.3 — Conflicting Quality Requirements
│   ├── 1.9.4 — Evaluating Alternative Designs
│   └── 1.9.5 — Making Context-Appropriate Design Decisions
│
└── Lesson 1.10 — Software Design Process
    ├── 1.10.1 — Analyzing Requirements
    ├── 1.10.2 — Creating Conceptual Designs
    ├── 1.10.3 — Refining Component Responsibilities
    ├── 1.10.4 — Validating Design Alternatives
    └── 1.10.5 — Translating Design into Implementation Plans
```

---

### 02. Software Modeling and Architectural Visualization

```text
02. Software Modeling and Architectural Visualization
│
├── Lesson 2.1 — Software Modeling Fundamentals
│   ├── 2.1.1 — Purpose of Software Models
│   ├── 2.1.2 — Abstract versus Concrete Models
│   ├── 2.1.3 — Structural and Behavioral Modeling
│   ├── 2.1.4 — Modeling at Different Abstraction Levels
│   └── 2.1.5 — Maintaining Consistency Between Models
│
├── Lesson 2.2 — Unified Modeling Language
│   ├── 2.2.1 — What Is UML?
│   ├── 2.2.2 — UML Elements and Relationships
│   ├── 2.2.3 — Structural Diagrams
│   ├── 2.2.4 — Behavioral Diagrams
│   └── 2.2.5 — Selecting Appropriate UML Diagrams
│
├── Lesson 2.3 — Use Case Diagrams
│   ├── 2.3.1 — System Actors
│   ├── 2.3.2 — Use Cases and User Goals
│   ├── 2.3.3 — System Boundary Representation
│   ├── 2.3.4 — Include, Extend and Generalization Relationships
│   └── 2.3.5 — Modeling Functional Requirements
│
├── Lesson 2.4 — Class Diagrams
│   ├── 2.4.1 — Classes, Attributes and Operations
│   ├── 2.4.2 — Associations and Multiplicity
│   ├── 2.4.3 — Aggregation and Composition
│   ├── 2.4.4 — Inheritance and Realization
│   └── 2.4.5 — Modeling Object-Oriented Software Structure
│
├── Lesson 2.5 — Sequence and Communication Diagrams
│   ├── 2.5.1 — Objects and Lifelines
│   ├── 2.5.2 — Synchronous and Asynchronous Messages
│   ├── 2.5.3 — Execution and Return Messages
│   ├── 2.5.4 — Alternative and Loop Fragments
│   └── 2.5.5 — Tracing Interactions Between Components
│
├── Lesson 2.6 — Activity Diagrams
│   ├── 2.6.1 — Activities and Actions
│   ├── 2.6.2 — Control Flow and Data Flow
│   ├── 2.6.3 — Decision and Merge Nodes
│   ├── 2.6.4 — Fork, Join and Swimlane Structures
│   └── 2.6.5 — Modeling Business and Software Workflows
│
├── Lesson 2.7 — State Machine Diagrams
│   ├── 2.7.1 — States and Events
│   ├── 2.7.2 — State Transitions
│   ├── 2.7.3 — Guards and Transition Actions
│   ├── 2.7.4 — Initial and Final States
│   └── 2.7.5 — Modeling Stateful Business Objects
│
├── Lesson 2.8 — Component and Deployment Diagrams
│   ├── 2.8.1 — Software Components
│   ├── 2.8.2 — Provided and Required Interfaces
│   ├── 2.8.3 — Component Dependencies
│   ├── 2.8.4 — Deployment Nodes and Artifacts
│   └── 2.8.5 — Mapping Software Components to Infrastructure
│
├── Lesson 2.9 — Data Flow Diagrams
│   ├── 2.9.1 — External Entities
│   ├── 2.9.2 — Processes and Data Stores
│   ├── 2.9.3 — Data Flow Connections
│   ├── 2.9.4 — Context and Decomposed Data Flow Diagrams
│   └── 2.9.5 — Tracing Data Transformation Through Systems
│
└── Lesson 2.10 — C4 Architectural Modeling
    ├── 2.10.1 — System Context Diagrams
    ├── 2.10.2 — Container Diagrams
    ├── 2.10.3 — Component Diagrams
    ├── 2.10.4 — Code-Level Diagrams
    └── 2.10.5 — Visualizing Architecture at Multiple Levels
```

---

## Part 2 — Design Principles and Software Design Patterns

### 03. Software Design Principles and Modular Design

```text
03. Software Design Principles and Modular Design
│
├── Lesson 3.1 — Abstraction and Encapsulation
│   ├── 3.1.1 — Hiding Implementation Details
│   ├── 3.1.2 — Essential versus Incidental Complexity
│   ├── 3.1.3 — Public Interfaces and Internal State
│   ├── 3.1.4 — Information Hiding
│   └── 3.1.5 — Designing Stable Abstraction Boundaries
│
├── Lesson 3.2 — Separation of Concerns
│   ├── 3.2.1 — Identifying Distinct Responsibilities
│   ├── 3.2.2 — Separating Presentation and Business Logic
│   ├── 3.2.3 — Separating Data Access and Domain Logic
│   ├── 3.2.4 — Cross-Cutting Concerns
│   └── 3.2.5 — Preventing Responsibility Leakage
│
├── Lesson 3.3 — Coupling and Cohesion
│   ├── 3.3.1 — Dependencies Between Components
│   ├── 3.3.2 — Tight and Loose Coupling
│   ├── 3.3.3 — Functional Cohesion
│   ├── 3.3.4 — Identifying Unrelated Responsibilities
│   └── 3.3.5 — Designing Highly Cohesive and Loosely Coupled Modules
│
├── Lesson 3.4 — Single Responsibility Principle
│   ├── 3.4.1 — Reasons for Software Components to Change
│   ├── 3.4.2 — Identifying Mixed Responsibilities
│   ├── 3.4.3 — Separating Unrelated Behavior
│   ├── 3.4.4 — Refactoring Responsibility Boundaries
│   └── 3.4.5 — Avoiding Excessive Component Fragmentation
│
├── Lesson 3.5 — Open-Closed Principle
│   ├── 3.5.1 — Extending Existing Behavior
│   ├── 3.5.2 — Designing Stable Extension Points
│   ├── 3.5.3 — Polymorphic Extensions
│   ├── 3.5.4 — Avoiding Repeated Conditional Modifications
│   └── 3.5.5 — Balancing Extensibility and Simplicity
│
├── Lesson 3.6 — Liskov Substitution Principle
│   ├── 3.6.1 — Behavioral Subtyping
│   ├── 3.6.2 — Interface and Inheritance Contracts
│   ├── 3.6.3 — Preconditions and Postconditions
│   ├── 3.6.4 — Identifying Substitution Violations
│   └── 3.6.5 — Designing Compatible Implementations
│
├── Lesson 3.7 — Interface Segregation Principle
│   ├── 3.7.1 — Client-Specific Interfaces
│   ├── 3.7.2 — Problems with Large Interfaces
│   ├── 3.7.3 — Separating Interface Responsibilities
│   ├── 3.7.4 — Reducing Unnecessary Dependencies
│   └── 3.7.5 — Designing Focused Software Contracts
│
├── Lesson 3.8 — Dependency Inversion Principle
│   ├── 3.8.1 — High-Level and Low-Level Modules
│   ├── 3.8.2 — Depending on Abstractions
│   ├── 3.8.3 — Dependency Injection
│   ├── 3.8.4 — Inversion of Control
│   └── 3.8.5 — Reversing Unwanted Dependency Directions
│
├── Lesson 3.9 — Practical Software Design Principles
│   ├── 3.9.1 — DRY: Don't Repeat Yourself
│   ├── 3.9.2 — KISS: Keep It Simple
│   ├── 3.9.3 — YAGNI: You Aren't Gonna Need It
│   ├── 3.9.4 — Composition over Inheritance
│   └── 3.9.5 — Principle of Least Knowledge
│
└── Lesson 3.10 — Modular Software Design
    ├── 3.10.1 — Defining Module Responsibilities
    ├── 3.10.2 — Module Interfaces and Contracts
    ├── 3.10.3 — Managing Dependency Graphs
    ├── 3.10.4 — Detecting Circular Dependencies
    └── 3.10.5 — Building Independently Maintainable Modules
```

---

### 04. Software Design Patterns

```text
04. Software Design Patterns
│
├── Lesson 4.1 — Introduction to Design Patterns
│   ├── 4.1.1 — Recurring Software Design Problems
│   ├── 4.1.2 — Pattern Intent and Structure
│   ├── 4.1.3 — Creational Patterns
│   ├── 4.1.4 — Structural and Behavioral Patterns
│   └── 4.1.5 — Choosing Patterns Without Overengineering
│
├── Lesson 4.2 — Factory and Abstract Factory Patterns
│   ├── 4.2.1 — Object Creation Dependencies
│   ├── 4.2.2 — Simple Factory Concepts
│   ├── 4.2.3 — Factory Method Pattern
│   ├── 4.2.4 — Abstract Factory Pattern
│   └── 4.2.5 — Creating Related Object Families
│
├── Lesson 4.3 — Builder, Prototype and Singleton Patterns
│   ├── 4.3.1 — Constructing Complex Objects
│   ├── 4.3.2 — Builder Pattern
│   ├── 4.3.3 — Prototype Pattern and Object Copying
│   ├── 4.3.4 — Singleton Pattern and Shared Instance Management
│   └── 4.3.5 — Object Lifecycle, Global State and Testability
│
├── Lesson 4.4 — Adapter, Bridge and Facade Patterns
│   ├── 4.4.1 — Interface Compatibility Problems
│   ├── 4.4.2 — Adapter Pattern
│   ├── 4.4.3 — Bridge Pattern
│   ├── 4.4.4 — Facade Pattern
│   └── 4.4.5 — Simplifying and Integrating Software Interfaces
│
├── Lesson 4.5 — Composite, Decorator, Proxy and Flyweight Patterns
│   ├── 4.5.1 — Composite Pattern and Tree Structures
│   ├── 4.5.2 — Decorator Pattern and Dynamic Behavior
│   ├── 4.5.3 — Proxy Pattern and Controlled Access
│   ├── 4.5.4 — Flyweight Pattern and Shared Object State
│   └── 4.5.5 — Comparing Structural Pattern Trade-offs
│
├── Lesson 4.6 — Strategy, State and Template Method Patterns
│   ├── 4.6.1 — Encapsulating Interchangeable Algorithms
│   ├── 4.6.2 — Strategy Pattern
│   ├── 4.6.3 — State Pattern
│   ├── 4.6.4 — Template Method Pattern
│   └── 4.6.5 — Choosing Between Behavior Extension Mechanisms
│
├── Lesson 4.7 — Observer, Mediator and Chain of Responsibility
│   ├── 4.7.1 — Communication Between Software Objects
│   ├── 4.7.2 — Observer Pattern
│   ├── 4.7.3 — Mediator Pattern
│   ├── 4.7.4 — Chain of Responsibility Pattern
│   └── 4.7.5 — Reducing Direct Communication Dependencies
│
├── Lesson 4.8 — Command, Memento and Iterator Patterns
│   ├── 4.8.1 — Representing Operations as Objects
│   ├── 4.8.2 — Command Pattern
│   ├── 4.8.3 — Memento Pattern
│   ├── 4.8.4 — Iterator Pattern
│   └── 4.8.5 — Undoable Operations and Controlled Object Traversal
│
├── Lesson 4.9 — Visitor and Interpreter Patterns
│   ├── 4.9.1 — Separating Operations from Object Structures
│   ├── 4.9.2 — Visitor Pattern
│   ├── 4.9.3 — Representing Grammar and Expressions
│   ├── 4.9.4 — Interpreter Pattern
│   └── 4.9.5 — Processing Structured Objects and Expression Trees
│
└── Lesson 4.10 — Enterprise Application Design Patterns
    ├── 4.10.1 — Repository Pattern
    ├── 4.10.2 — Unit of Work Pattern
    ├── 4.10.3 — Data Mapper Pattern
    ├── 4.10.4 — Service Layer Pattern
    └── 4.10.5 — Combining Patterns Within Application Boundaries
```

---

## Part 3 — Application Architecture and Data Architecture

### 05. Application Architecture and Domain-Driven Design

```text
05. Application Architecture and Domain-Driven Design
│
├── Lesson 5.1 — Architectural Styles and Patterns
│   ├── 5.1.1 — Architectural Style versus Design Pattern
│   ├── 5.1.2 — Component Organization
│   ├── 5.1.3 — Communication and Dependency Rules
│   ├── 5.1.4 — Deployment and Runtime Structures
│   └── 5.1.5 — Selecting an Architectural Style
│
├── Lesson 5.2 — Layered Architecture
│   ├── 5.2.1 — Presentation Layer
│   ├── 5.2.2 — Application and Business Logic Layers
│   ├── 5.2.3 — Data Access Layer
│   ├── 5.2.4 — Dependency Rules Between Layers
│   └── 5.2.5 — Layered Architecture Benefits and Limitations
│
├── Lesson 5.3 — MVC, MVP and MVVM Architecture
│   ├── 5.3.1 — Separating User Interfaces and Application State
│   ├── 5.3.2 — Model-View-Controller
│   ├── 5.3.3 — Model-View-Presenter
│   ├── 5.3.4 — Model-View-ViewModel
│   └── 5.3.5 — Comparing Presentation Architecture Patterns
│
├── Lesson 5.4 — Hexagonal Architecture
│   ├── 5.4.1 — Ports and Adapters
│   ├── 5.4.2 — Application Core
│   ├── 5.4.3 — Inbound and Outbound Ports
│   ├── 5.4.4 — Infrastructure Adapter Implementation
│   └── 5.4.5 — Isolating Business Logic from External Systems
│
├── Lesson 5.5 — Onion and Clean Architecture
│   ├── 5.5.1 — Concentric Architectural Layers
│   ├── 5.5.2 — Entities and Use Cases
│   ├── 5.5.3 — Interface Adapters
│   ├── 5.5.4 — The Dependency Rule
│   └── 5.5.5 — Comparing Clean, Onion and Hexagonal Architectures
│
├── Lesson 5.6 — Monolithic and Modular Monolithic Architecture
│   ├── 5.6.1 — Single-Deployment Applications
│   ├── 5.6.2 — Traditional Monolithic Structures
│   ├── 5.6.3 — Independent Internal Modules
│   ├── 5.6.4 — Enforcing Module Boundaries
│   └── 5.6.5 — Modular Monolith Deployment and Evolution
│
├── Lesson 5.7 — Introduction to Domain-Driven Design
│   ├── 5.7.1 — Business-Driven Software Modeling
│   ├── 5.7.2 — Domain Experts and Ubiquitous Language
│   ├── 5.7.3 — Core, Supporting and Generic Subdomains
│   ├── 5.7.4 — Strategic and Tactical Design
│   └── 5.7.5 — Aligning Software Structure with Business Domains
│
├── Lesson 5.8 — Strategic Domain-Driven Design
│   ├── 5.8.1 — Bounded Contexts
│   ├── 5.8.2 — Context Maps
│   ├── 5.8.3 — Upstream and Downstream Relationships
│   ├── 5.8.4 — Shared Kernel and Published Language
│   └── 5.8.5 — Anti-Corruption Layer
│
├── Lesson 5.9 — Tactical Domain-Driven Design
│   ├── 5.9.1 — Entities and Value Objects
│   ├── 5.9.2 — Aggregates and Aggregate Roots
│   ├── 5.9.3 — Domain Services
│   ├── 5.9.4 — Repositories and Factories
│   └── 5.9.5 — Domain Events and Business Invariants
│
└── Lesson 5.10 — Feature-Oriented and Vertical Slice Architecture
    ├── 5.10.1 — Layer-Based versus Feature-Based Organization
    ├── 5.10.2 — Organizing Software Around Use Cases
    ├── 5.10.3 — Vertical Feature Slices
    ├── 5.10.4 — Isolating Feature Dependencies
    └── 5.10.5 — Combining Feature Slices with Domain Boundaries
```

---

### 06. Data Architecture and System Integration

```text
06. Data Architecture and System Integration
│
├── Lesson 6.1 — Data Architecture Fundamentals
│   ├── 6.1.1 — Data Entities and Relationships
│   ├── 6.1.2 — Conceptual, Logical and Physical Data Models
│   ├── 6.1.3 — Data Ownership
│   ├── 6.1.4 — Data Lifecycle Management
│   └── 6.1.5 — Aligning Data Architecture with Application Architecture
│
├── Lesson 6.2 — Database Design and Persistence
│   ├── 6.2.1 — Relational and Non-Relational Data Models
│   ├── 6.2.2 — Entity Relationships and Constraints
│   ├── 6.2.3 — Normalization and Denormalization
│   ├── 6.2.4 — Object-Relational Mapping
│   └── 6.2.5 — Selecting Appropriate Persistence Technologies
│
├── Lesson 6.3 — Transaction Design and Data Consistency
│   ├── 6.3.1 — ACID Properties
│   ├── 6.3.2 — Transaction Boundaries
│   ├── 6.3.3 — Concurrent Data Access and Isolation
│   ├── 6.3.4 — Optimistic and Pessimistic Concurrency Control
│   └── 6.3.5 — Maintaining Business Data Integrity
│
├── Lesson 6.4 — API Architecture and Contract Design
│   ├── 6.4.1 — Application Programming Interfaces
│   ├── 6.4.2 — Resource and Operation-Oriented Interfaces
│   ├── 6.4.3 — Request and Response Contracts
│   ├── 6.4.4 — API Versioning and Backward Compatibility
│   └── 6.4.5 — OpenAPI and Contract Documentation
│
├── Lesson 6.5 — System Communication Protocols
│   ├── 6.5.1 — Synchronous and Asynchronous Communication
│   ├── 6.5.2 — REST and HTTP-Based Communication
│   ├── 6.5.3 — GraphQL
│   ├── 6.5.4 — RPC and gRPC
│   └── 6.5.5 — WebSockets and Server-Sent Events
│
├── Lesson 6.6 — Messaging Architecture
│   ├── 6.6.1 — Message Producers and Consumers
│   ├── 6.6.2 — Message Queues
│   ├── 6.6.3 — Publish-Subscribe Communication
│   ├── 6.6.4 — Message Brokers and Routing
│   └── 6.6.5 — Message Delivery and Acknowledgment Semantics
│
├── Lesson 6.7 — Caching Architecture
│   ├── 6.7.1 — Application and Distributed Caches
│   ├── 6.7.2 — Cache-Aside Pattern
│   ├── 6.7.3 — Read-Through and Write-Through Caching
│   ├── 6.7.4 — Cache Invalidation and Expiration
│   └── 6.7.5 — Cache Consistency and Performance Trade-offs
│
├── Lesson 6.8 — Command Query Responsibility Segregation
│   ├── 6.8.1 — Commands and Queries
│   ├── 6.8.2 — Separating Write and Read Models
│   ├── 6.8.3 — Independent Read and Write Optimization
│   ├── 6.8.4 — Synchronizing Separate Data Models
│   └── 6.8.5 — CQRS Use Cases and Complexity
│
├── Lesson 6.9 — Event Sourcing
│   ├── 6.9.1 — State-Based versus Event-Based Persistence
│   ├── 6.9.2 — Immutable Domain Events
│   ├── 6.9.3 — Event Stores and Event Replay
│   ├── 6.9.4 — Snapshots and Materialized Views
│   └── 6.9.5 — Combining Event Sourcing with CQRS
│
└── Lesson 6.10 — Enterprise Integration Patterns
    ├── 6.10.1 — Message Transformation
    ├── 6.10.2 — Content-Based Routing
    ├── 6.10.3 — Splitter and Aggregator Patterns
    ├── 6.10.4 — Dead Letter Channels and Idempotent Consumers
    └── 6.10.5 — Integrating Independent Enterprise Applications
```

---

## Part 4 — Distributed Architecture and Quality Attributes

### 07. Distributed Systems and Modern Architectural Styles

```text
07. Distributed Systems and Modern Architectural Styles
│
├── Lesson 7.1 — Client-Server and Multi-Tier Architecture
│   ├── 7.1.1 — Client and Server Responsibilities
│   ├── 7.1.2 — Two-Tier Architecture
│   ├── 7.1.3 — Three-Tier Architecture
│   ├── 7.1.4 — N-Tier Architecture
│   └── 7.1.5 — Logical Layers versus Physical Tiers
│
├── Lesson 7.2 — Service-Oriented and Microservices Architecture
│   ├── 7.2.1 — Service-Oriented Architecture
│   ├── 7.2.2 — Microservices Principles
│   ├── 7.2.3 — Independent Deployment
│   ├── 7.2.4 — Service Autonomy and Data Ownership
│   └── 7.2.5 — Monolith versus Service-Based Architecture
│
├── Lesson 7.3 — Microservice Decomposition
│   ├── 7.3.1 — Decomposition by Business Capability
│   ├── 7.3.2 — Decomposition by Subdomain
│   ├── 7.3.3 — Defining Service Responsibilities
│   ├── 7.3.4 — Managing Inter-Service Dependencies
│   └── 7.3.5 — Avoiding the Distributed Monolith
│
├── Lesson 7.4 — Microservice Communication Architecture
│   ├── 7.4.1 — Service-to-Service Communication
│   ├── 7.4.2 — API Gateways
│   ├── 7.4.3 — Backend for Frontend Pattern
│   ├── 7.4.4 — Service Discovery and Load Balancing
│   └── 7.4.5 — Service Mesh Fundamentals
│
├── Lesson 7.5 — Event-Driven Architecture
│   ├── 7.5.1 — Commands, Events and Messages
│   ├── 7.5.2 — Event Producers and Consumers
│   ├── 7.5.3 — Event Notification and Event-Carried State Transfer
│   ├── 7.5.4 — Event Ordering and Duplicate Handling
│   └── 7.5.5 — Designing Loosely Coupled Event-Driven Systems
│
├── Lesson 7.6 — Distributed Transactions and Saga Pattern
│   ├── 7.6.1 — Challenges of Cross-Service Transactions
│   ├── 7.6.2 — Local Transactions and Eventual Consistency
│   ├── 7.6.3 — Choreographed Sagas
│   ├── 7.6.4 — Orchestrated Sagas and Compensating Actions
│   └── 7.6.5 — Transactional Outbox and Idempotent Processing
│
├── Lesson 7.7 — Serverless Architecture
│   ├── 7.7.1 — Functions as a Service
│   ├── 7.7.2 — Event-Triggered Function Execution
│   ├── 7.7.3 — Managed Backend Services
│   ├── 7.7.4 — Stateless Execution and Cold Starts
│   └── 7.7.5 — Serverless Architectural Trade-offs
│
├── Lesson 7.8 — Pipeline and Dataflow Architecture
│   ├── 7.8.1 — Pipes and Filters Pattern
│   ├── 7.8.2 — Processing Stages and Transformations
│   ├── 7.8.3 — Batch and Streaming Pipelines
│   ├── 7.8.4 — Backpressure and Flow Control
│   └── 7.8.5 — Coordinating Distributed Data Processing Stages
│
├── Lesson 7.9 — Plugin and Microkernel Architecture
│   ├── 7.9.1 — Core Systems and Extension Points
│   ├── 7.9.2 — Plugin Interfaces
│   ├── 7.9.3 — Plugin Discovery and Registration
│   ├── 7.9.4 — Plugin Isolation and Compatibility
│   └── 7.9.5 — Designing Extensible Software Platforms
│
└── Lesson 7.10 — Architectural Composition and Hybrid Systems
    ├── 7.10.1 — Combining Architectural Styles
    ├── 7.10.2 — Integrating Modular Monoliths and Microservices
    ├── 7.10.3 — Combining Event-Driven and Synchronous Communication
    ├── 7.10.4 — Hybrid Cloud and Edge Architecture
    └── 7.10.5 — Selecting Architecture According to Workload Characteristics
```

---

### 08. Quality Attributes and Dependable Software Architecture

```text
08. Quality Attributes and Dependable Software Architecture
│
├── Lesson 8.1 — Software Quality Attribute Scenarios
│   ├── 8.1.1 — Software Quality Models
│   ├── 8.1.2 — Quality Attribute Stimuli and Sources
│   ├── 8.1.3 — Architectural Responses
│   ├── 8.1.4 — Measurable Response Criteria
│   └── 8.1.5 — Mapping Quality Requirements to Architectural Tactics
│
├── Lesson 8.2 — Performance-Oriented Architecture
│   ├── 8.2.1 — Latency and Throughput
│   ├── 8.2.2 — Resource Utilization and Bottlenecks
│   ├── 8.2.3 — Concurrency and Asynchronous Processing
│   ├── 8.2.4 — Reducing Computational and Network Overhead
│   └── 8.2.5 — Performance Budgets and Capacity Estimation
│
├── Lesson 8.3 — Scalability-Oriented Architecture
│   ├── 8.3.1 — Vertical and Horizontal Scaling
│   ├── 8.3.2 — Stateless Service Design
│   ├── 8.3.3 — Data Partitioning and Sharding
│   ├── 8.3.4 — Load Distribution and Autoscaling
│   └── 8.3.5 — Identifying Scalability Constraints
│
├── Lesson 8.4 — Reliability and Availability
│   ├── 8.4.1 — Reliability versus Availability
│   ├── 8.4.2 — Failure Domains and Single Points of Failure
│   ├── 8.4.3 — Redundancy and Replication
│   ├── 8.4.4 — Health Checking and Failover
│   └── 8.4.5 — Calculating Availability and Downtime
│
├── Lesson 8.5 — Resilient Architecture
│   ├── 8.5.1 — Timeouts and Bounded Retries
│   ├── 8.5.2 — Circuit Breaker Pattern
│   ├── 8.5.3 — Bulkhead Pattern
│   ├── 8.5.4 — Rate Limiting and Load Shedding
│   └── 8.5.5 — Graceful Degradation and Failure Containment
│
├── Lesson 8.6 — Security Architecture
│   ├── 8.6.1 — Trust Boundaries and Threat Modeling
│   ├── 8.6.2 — Authentication and Authorization Architecture
│   ├── 8.6.3 — Least Privilege and Defense in Depth
│   ├── 8.6.4 — Data Protection and Secrets Management
│   └── 8.6.5 — Secure-by-Design Architectural Principles
│
├── Lesson 8.7 — Observability Architecture
│   ├── 8.7.1 — Logs, Metrics and Traces
│   ├── 8.7.2 — Structured Logging and Correlation Identifiers
│   ├── 8.7.3 — Distributed Tracing
│   ├── 8.7.4 — Service-Level Indicators and Objectives
│   └── 8.7.5 — Designing Diagnosable Software Systems
│
├── Lesson 8.8 — Maintainability and Evolvability
│   ├── 8.8.1 — Modifiability and Change Impact
│   ├── 8.8.2 — Extensibility and Replaceability
│   ├── 8.8.3 — Dependency Stability
│   ├── 8.8.4 — Testability and Component Isolation
│   └── 8.8.5 — Designing for Long-Term Software Evolution
│
├── Lesson 8.9 — Interoperability, Portability and Usability
│   ├── 8.9.1 — Cross-System Interoperability
│   ├── 8.9.2 — Technology and Platform Independence
│   ├── 8.9.3 — Standardized Interfaces and Data Formats
│   ├── 8.9.4 — Accessibility and Usability by Design
│   └── 8.9.5 — Balancing User Experience and Architectural Constraints
│
└── Lesson 8.10 — Disaster Recovery and Operational Continuity
    ├── 8.10.1 — Backup and Replication Strategies
    ├── 8.10.2 — Recovery Point Objective
    ├── 8.10.3 — Recovery Time Objective
    ├── 8.10.4 — Multi-Region and Disaster Recovery Architecture
    └── 8.10.5 — Testing Recovery and Business Continuity
```

---

## Part 5 — Architectural Evaluation, Evolution and Practical Projects

### 09. Architecture Evaluation, Governance and Evolution

```text
09. Architecture Evaluation, Governance and Evolution
│
├── Lesson 9.1 — Software Architecture Documentation
│   ├── 9.1.1 — Architecture Documentation Purpose
│   ├── 9.1.2 — Stakeholders and Architectural Concerns
│   ├── 9.1.3 — Architectural Views and Viewpoints
│   ├── 9.1.4 — The 4+1 Architectural View Model
│   └── 9.1.5 — Maintaining Living Architecture Documentation
│
├── Lesson 9.2 — Architecture Decision Records
│   ├── 9.2.1 — Capturing Architectural Decisions
│   ├── 9.2.2 — Decision Context and Constraints
│   ├── 9.2.3 — Evaluating Considered Alternatives
│   ├── 9.2.4 — Recording Consequences and Trade-offs
│   └── 9.2.5 — Maintaining Decision History
│
├── Lesson 9.3 — Architecture Evaluation Methods
│   ├── 9.3.1 — Scenario-Based Architecture Evaluation
│   ├── 9.3.2 — Software Architecture Analysis Method
│   ├── 9.3.3 — Architecture Tradeoff Analysis Method
│   ├── 9.3.4 — Sensitivity Points and Trade-off Points
│   └── 9.3.5 — Identifying and Prioritizing Architectural Risks
│
├── Lesson 9.4 — Design and Architecture Testing
│   ├── 9.4.1 — Unit and Component Testing Boundaries
│   ├── 9.4.2 — Integration and Contract Testing
│   ├── 9.4.3 — End-to-End Architecture Validation
│   ├── 9.4.4 — Dependency and Layer Conformance Tests
│   └── 9.4.5 — Architectural Fitness Functions
│
├── Lesson 9.5 — Software Refactoring
│   ├── 9.5.1 — Improving Internal Structure Without Changing Behavior
│   ├── 9.5.2 — Identifying Code and Design Smells
│   ├── 9.5.3 — Extracting Methods, Classes and Modules
│   ├── 9.5.4 — Refactoring Dependencies and Interfaces
│   └── 9.5.5 — Using Automated Tests to Support Safe Refactoring
│
├── Lesson 9.6 — Architectural Technical Debt
│   ├── 9.6.1 — Intentional and Unintentional Technical Debt
│   ├── 9.6.2 — Architectural Erosion and Drift
│   ├── 9.6.3 — Measuring Change and Maintenance Costs
│   ├── 9.6.4 — Prioritizing Architectural Debt
│   └── 9.6.5 — Planning Incremental Remediation
│
├── Lesson 9.7 — Legacy System Modernization
│   ├── 9.7.1 — Understanding Existing System Dependencies
│   ├── 9.7.2 — Rehosting, Replatforming and Refactoring
│   ├── 9.7.3 — Strangler Fig Pattern
│   ├── 9.7.4 — Incremental Service Extraction and Data Migration
│   └── 9.7.5 — Maintaining Compatibility During Modernization
│
├── Lesson 9.8 — Deployment Architecture and Continuous Delivery
│   ├── 9.8.1 — Build and Deployment Boundaries
│   ├── 9.8.2 — Containers and Deployment Units
│   ├── 9.8.3 — Infrastructure as Code and Environment Configuration
│   ├── 9.8.4 — Rolling, Blue-Green and Canary Deployments
│   └── 9.8.5 — Designing Independently Deployable Software Components
│
├── Lesson 9.9 — Architecture Governance and Organizational Design
│   ├── 9.9.1 — Architecture Standards and Guardrails
│   ├── 9.9.2 — Architecture Reviews
│   ├── 9.9.3 — Conway's Law
│   ├── 9.9.4 — Team Ownership and Organizational Boundaries
│   └── 9.9.5 — Balancing Architectural Consistency and Team Autonomy
│
└── Lesson 9.10 — Evolutionary Software Architecture
    ├── 9.10.1 — Architecture as an Evolving System
    ├── 9.10.2 — Reversible and Irreversible Decisions
    ├── 9.10.3 — Incremental Architectural Changes
    ├── 9.10.4 — Measuring Architecture Against Fitness Functions
    └── 9.10.5 — Adapting Architecture to Changing Business Requirements
```

---

### 10. Practical Software Design and Architecture Projects

```text
10. Practical Software Design and Architecture Projects
│
├── Lesson 10.1 — Project: Library Management System
│   ├── 10.1.1 — Identifying Functional Requirements and Actors
│   ├── 10.1.2 — Designing Book, Member and Loan Entities
│   ├── 10.1.3 — Modeling Borrowing and Return Workflows
│   ├── 10.1.4 — Designing Interfaces and Persistence Responsibilities
│   └── 10.1.5 — Creating UML Models and Architecture Documentation
│
├── Lesson 10.2 — Project: E-Commerce Modular Monolith
│   ├── 10.2.1 — Identifying Commerce Business Domains
│   ├── 10.2.2 — Designing Catalog, Cart, Order and Inventory Modules
│   ├── 10.2.3 — Establishing Module Interfaces and Data Ownership
│   ├── 10.2.4 — Modeling Checkout and Order Processing
│   └── 10.2.5 — Validating Module Isolation and Maintainability
│
├── Lesson 10.3 — Project: Banking and Transaction Architecture
│   ├── 10.3.1 — Modeling Accounts and Financial Transactions
│   ├── 10.3.2 — Defining Transaction Boundaries
│   ├── 10.3.3 — Designing Ledger and Balance Consistency
│   ├── 10.3.4 — Applying Security and Audit Requirements
│   └── 10.3.5 — Evaluating Failure and Recovery Scenarios
│
├── Lesson 10.4 — Project: Notification Delivery Platform
│   ├── 10.4.1 — Designing Notification Service Interfaces
│   ├── 10.4.2 — Applying Strategy and Adapter Patterns
│   ├── 10.4.3 — Designing Asynchronous Message Processing
│   ├── 10.4.4 — Implementing Retry and Duplicate Prevention Strategies
│   └── 10.4.5 — Modeling Multi-Channel Notification Delivery
│
├── Lesson 10.5 — Project: Multi-Tenant SaaS Architecture
│   ├── 10.5.1 — Tenant and User Domain Modeling
│   ├── 10.5.2 — Tenant Identity and Access Boundaries
│   ├── 10.5.3 — Shared and Dedicated Data Isolation Strategies
│   ├── 10.5.4 — Tenant Configuration and Resource Limits
│   └── 10.5.5 — Evaluating Security, Scalability and Operational Costs
│
├── Lesson 10.6 — Project: Food Delivery Microservices Architecture
│   ├── 10.6.1 — Identifying Service Bounded Contexts
│   ├── 10.6.2 — Designing Restaurant, Order and Delivery Services
│   ├── 10.6.3 — Coordinating Orders with Distributed Sagas
│   ├── 10.6.4 — Designing Service Communication and Data Ownership
│   └── 10.6.5 — Validating End-to-End Distributed Workflows
│
├── Lesson 10.7 — Project: Event-Driven Order Processing System
│   ├── 10.7.1 — Designing Commands and Domain Events
│   ├── 10.7.2 — Modeling Event Producers and Consumers
│   ├── 10.7.3 — Implementing Transactional Outbox Workflows
│   ├── 10.7.4 — Handling Event Ordering, Failures and Retries
│   └── 10.7.5 — Designing Eventual Consistency and Read Models
│
├── Lesson 10.8 — Project: Real-Time Collaborative Application
│   ├── 10.8.1 — Modeling Users, Sessions and Shared Documents
│   ├── 10.8.2 — Designing Real-Time Client-Server Communication
│   ├── 10.8.3 — Managing Concurrent Updates and Conflict Resolution
│   ├── 10.8.4 — Designing Presence and Synchronization Services
│   └── 10.8.5 — Evaluating Scalability and Data Consistency
│
├── Lesson 10.9 — Project: Legacy Application Modernization
│   ├── 10.9.1 — Mapping Existing Software Dependencies
│   ├── 10.9.2 — Identifying Refactoring and Extraction Boundaries
│   ├── 10.9.3 — Designing Incremental Migration Stages
│   ├── 10.9.4 — Preserving Existing Contracts and Data Integrity
│   └── 10.9.5 — Evaluating Modernization Results and Operational Risk
│
└── Lesson 10.10 — Capstone: Enterprise Software Architecture
    ├── 10.10.1 — Analyzing Business Requirements and Quality Attributes
    ├── 10.10.2 — Designing Domain Models and Architectural Boundaries
    ├── 10.10.3 — Selecting Architectural Styles and Integration Patterns
    ├── 10.10.4 — Designing Security, Resilience and Deployment Architecture
    └── 10.10.5 — Documenting, Evaluating and Presenting Architectural Decisions
```

---

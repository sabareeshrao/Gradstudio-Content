# Graph Databases — Syllabus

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
- Treat Graph Databases as an independent, vendor-neutral curriculum, covering property graphs and RDF with platform-specific implementation lessons where indicated.

## Complete syllabus tree

```text
Graph Databases
│
├── 01. Introduction to Graph Databases
│   │
│   ├── Lesson 1.1 — Graph Database Fundamentals
│   │   ├── 1.1.1 — What Is a Graph Database?
│   │   ├── 1.1.2 — Entities and Relationships
│   │   ├── 1.1.3 — Nodes, Edges and Properties
│   │   ├── 1.1.4 — Connected Data and Relationship-Based Queries
│   │   └── 1.1.5 — Real-World Graph Database Use Cases
│   │
│   ├── Lesson 1.2 — Graph Databases Versus Other Databases
│   │   ├── 1.2.1 — Relational Data and Foreign Keys
│   │   ├── 1.2.2 — Document-Oriented Data Models
│   │   ├── 1.2.3 — Graph Relationships Versus SQL Joins
│   │   ├── 1.2.4 — Graph Versus Vector Databases
│   │   └── 1.2.5 — Selecting a Database for Connected Data
│   │
│   ├── Lesson 1.3 — Graph Data Models
│   │   ├── 1.3.1 — Labeled Property Graphs
│   │   ├── 1.3.2 — Resource Description Framework Graphs
│   │   ├── 1.3.3 — Triple Stores
│   │   ├── 1.3.4 — Hypergraphs and Multi-Entity Relationships
│   │   └── 1.3.5 — Comparing Graph Model Capabilities
│   │
│   ├── Lesson 1.4 — Graph Database Architecture
│   │   ├── 1.4.1 — Graph Storage Layer
│   │   ├── 1.4.2 — Node and Relationship Indexes
│   │   ├── 1.4.3 — Query Processing Layer
│   │   ├── 1.4.4 — Traversal and Transaction Engines
│   │   └── 1.4.5 — End-to-End Graph Query Execution
│   │
│   └── Lesson 1.5 — Graph Database Ecosystem
│       ├── 1.5.1 — Native Graph Database Engines
│       ├── 1.5.2 — Graph Layers on General-Purpose Databases
│       ├── 1.5.3 — Graph Query Languages
│       ├── 1.5.4 — Graph Analytics Engines
│       └── 1.5.5 — Local, Distributed and Managed Graph Systems
│
├── 02. Graph Theory and Mathematical Foundations
│   │
│   ├── Lesson 2.1 — Graph Components and Graph Types
│   │   ├── 2.1.1 — Vertices and Edges
│   │   ├── 2.1.2 — Directed and Undirected Graphs
│   │   ├── 2.1.3 — Weighted and Unweighted Graphs
│   │   ├── 2.1.4 — Simple Graphs and Multigraphs
│   │   └── 2.1.5 — Self-Loops and Parallel Edges
│   │
│   ├── Lesson 2.2 — Graph Representations
│   │   ├── 2.2.1 — Edge Lists
│   │   ├── 2.2.2 — Adjacency Lists
│   │   ├── 2.2.3 — Adjacency Matrices
│   │   ├── 2.2.4 — Incidence Matrices
│   │   └── 2.2.5 — Storage and Lookup Complexity
│   │
│   ├── Lesson 2.3 — Graph Connectivity
│   │   ├── 2.3.1 — Adjacent Vertices and Neighborhoods
│   │   ├── 2.3.2 — Node Degree, In-Degree and Out-Degree
│   │   ├── 2.3.3 — Connected and Disconnected Graphs
│   │   ├── 2.3.4 — Strong and Weak Connectivity
│   │   └── 2.3.5 — Graph Density and Sparsity
│   │
│   ├── Lesson 2.4 — Walks, Paths and Cycles
│   │   ├── 2.4.1 — Graph Walks
│   │   ├── 2.4.2 — Trails and Simple Paths
│   │   ├── 2.4.3 — Path Length and Path Weight
│   │   ├── 2.4.4 — Cycles and Reachability
│   │   └── 2.4.5 — Graph Distance and Diameter
│   │
│   └── Lesson 2.5 — Specialized Graph Structures
│       ├── 2.5.1 — Trees and Forests
│       ├── 2.5.2 — Directed Acyclic Graphs
│       ├── 2.5.3 — Bipartite Graphs
│       ├── 2.5.4 — Complete Graphs and Cliques
│       └── 2.5.5 — Small-World and Scale-Free Networks
│
├── 03. Property Graph Data Modeling
│   │
│   ├── Lesson 3.1 — Nodes, Labels and Properties
│   │   ├── 3.1.1 — Identifying Domain Entities
│   │   ├── 3.1.2 — Node Labels
│   │   ├── 3.1.3 — Property Names and Data Types
│   │   ├── 3.1.4 — Unique Business Identifiers
│   │   └── 3.1.5 — Designing Meaningful Node Structures
│   │
│   ├── Lesson 3.2 — Relationship Modeling
│   │   ├── 3.2.1 — Relationship Types
│   │   ├── 3.2.2 — Relationship Direction
│   │   ├── 3.2.3 — Relationship Properties
│   │   ├── 3.2.4 — One-to-One, One-to-Many and Many-to-Many Relations
│   │   └── 3.2.5 — Designing Traversable Relationships
│   │
│   ├── Lesson 3.3 — Graph Schema and Constraints
│   │   ├── 3.3.1 — Flexible and Explicit Graph Schemas
│   │   ├── 3.3.2 — Node Uniqueness Constraints
│   │   ├── 3.3.3 — Property Existence and Type Constraints
│   │   ├── 3.3.4 — Node and Relationship Keys
│   │   └── 3.3.5 — Enforcing Graph Data Integrity
│   │
│   ├── Lesson 3.4 — Advanced Graph Modeling Patterns
│   │   ├── 3.4.1 — Intermediate Nodes and Reified Relationships
│   │   ├── 3.4.2 — Modeling Events and Transactions
│   │   ├── 3.4.3 — Hierarchies and Taxonomies
│   │   ├── 3.4.4 — Temporal and Versioned Relationships
│   │   └── 3.4.5 — Avoiding Supernodes and Modeling Anti-Patterns
│   │
│   └── Lesson 3.5 — Graph Modeling Methodology
│       ├── 3.5.1 — Gathering Domain Requirements
│       ├── 3.5.2 — Identifying Target Query Patterns
│       ├── 3.5.3 — Designing a Conceptual Graph Model
│       ├── 3.5.4 — Converting Models into Implementation Schemas
│       └── 3.5.5 — Testing and Refining Graph Models
│
├── 04. Graph Storage and Database Operations
│   │
│   ├── Lesson 4.1 — Graph Database Setup
│   │   ├── 4.1.1 — Selecting a Practice Graph Database
│   │   ├── 4.1.2 — Local and Container-Based Installation
│   │   ├── 4.1.3 — Browser and Graph Query Consoles
│   │   ├── 4.1.4 — Database Connections and Authentication
│   │   └── 4.1.5 — Creating a First Graph Dataset
│   │
│   ├── Lesson 4.2 — Physical Graph Storage
│   │   ├── 4.2.1 — Node Records and Internal Identifiers
│   │   ├── 4.2.2 — Relationship Records
│   │   ├── 4.2.3 — Property Storage
│   │   ├── 4.2.4 — Adjacency-Based Storage
│   │   └── 4.2.5 — Index-Free Adjacency in Native Graph Engines
│   │
│   ├── Lesson 4.3 — Graph Indexes and Lookup Operations
│   │   ├── 4.3.1 — Purpose of Graph Indexes
│   │   ├── 4.3.2 — Label and Relationship Type Lookups
│   │   ├── 4.3.3 — Property Indexes
│   │   ├── 4.3.4 — Composite and Specialized Indexes
│   │   └── 4.3.5 — Index Lookup Versus Graph Traversal
│   │
│   ├── Lesson 4.4 — Graph Transactions
│   │   ├── 4.4.1 — Transaction Boundaries
│   │   ├── 4.4.2 — ACID Properties
│   │   ├── 4.4.3 — Commit and Rollback
│   │   ├── 4.4.4 — Concurrency Control and Isolation
│   │   └── 4.4.5 — Locks, Deadlocks and Transaction Retries
│   │
│   └── Lesson 4.5 — Graph Storage Lifecycle
│       ├── 4.5.1 — Writing and Updating Graph Records
│       ├── 4.5.2 — Transaction Logs and Durable Storage
│       ├── 4.5.3 — Checkpoints and Crash Recovery
│       ├── 4.5.4 — Record Deletion and Space Reclamation
│       └── 4.5.5 — Online and Offline Database Maintenance
│
├── 05. Cypher Query Language Fundamentals
│   │
│   ├── Lesson 5.1 — Introduction to Cypher
│   │   ├── 5.1.1 — Declarative Graph Querying
│   │   ├── 5.1.2 — Node Pattern Syntax
│   │   ├── 5.1.3 — Relationship Pattern Syntax
│   │   ├── 5.1.4 — Variables, Labels and Property Expressions
│   │   └── 5.1.5 — Reading Cypher Graph Patterns
│   │
│   ├── Lesson 5.2 — Creating Graph Data
│   │   ├── 5.2.1 — CREATE Nodes
│   │   ├── 5.2.2 — CREATE Relationships
│   │   ├── 5.2.3 — Assigning Labels and Properties
│   │   ├── 5.2.4 — Creating Connected Graph Patterns
│   │   └── 5.2.5 — MERGE and Idempotent Graph Writes
│   │
│   ├── Lesson 5.3 — Reading Graph Data
│   │   ├── 5.3.1 — MATCH Clauses
│   │   ├── 5.3.2 — Matching Nodes and Relationships
│   │   ├── 5.3.3 — WHERE Conditions
│   │   ├── 5.3.4 — RETURN and Result Projection
│   │   └── 5.3.5 — OPTIONAL MATCH and Missing Relationships
│   │
│   ├── Lesson 5.4 — Updating and Deleting Graph Data
│   │   ├── 5.4.1 — SET Properties and Labels
│   │   ├── 5.4.2 — REMOVE Properties and Labels
│   │   ├── 5.4.3 — DELETE Relationships
│   │   ├── 5.4.4 — DELETE and DETACH DELETE Nodes
│   │   └── 5.4.5 — Conditional Updates with MERGE
│   │
│   └── Lesson 5.5 — Cypher Expressions and Result Processing
│       ├── 5.5.1 — Comparison and Boolean Operators
│       ├── 5.5.2 — CASE Expressions and Null Handling
│       ├── 5.5.3 — Lists, Maps and Built-In Functions
│       ├── 5.5.4 — DISTINCT and ORDER BY
│       └── 5.5.5 — SKIP and LIMIT
│
├── 06. Advanced Cypher and Graph Pattern Matching
│   │
│   ├── Lesson 6.1 — Multi-Hop Graph Queries
│   │   ├── 6.1.1 — Traversing Multiple Relationships
│   │   ├── 6.1.2 — Fixed-Length Path Patterns
│   │   ├── 6.1.3 — Variable-Length and Quantified Path Patterns
│   │   ├── 6.1.4 — Restricting Path Length and Relationship Types
│   │   └── 6.1.5 — Returning Path Objects
│   │
│   ├── Lesson 6.2 — Aggregations and Query Pipelines
│   │   ├── 6.2.1 — COUNT, SUM and AVG
│   │   ├── 6.2.2 — MIN and MAX
│   │   ├── 6.2.3 — COLLECT and Grouped Results
│   │   ├── 6.2.4 — WITH and Intermediate Result Processing
│   │   └── 6.2.5 — Filtering Aggregated Graph Results
│   │
│   ├── Lesson 6.3 — List Processing and Subqueries
│   │   ├── 6.3.1 — UNWIND and List Expansion
│   │   ├── 6.3.2 — List and Pattern Comprehensions
│   │   ├── 6.3.3 — EXISTS and COUNT Subqueries
│   │   ├── 6.3.4 — CALL Subqueries
│   │   └── 6.3.5 — UNION and Combining Query Results
│   │
│   ├── Lesson 6.4 — Path Search and Pattern Predicates
│   │   ├── 6.4.1 — Shortest Path Patterns
│   │   ├── 6.4.2 — Multiple Shortest Paths
│   │   ├── 6.4.3 — Node and Relationship Predicates
│   │   ├── 6.4.4 — Filtering Relationships Along Paths
│   │   └── 6.4.5 — Path Uniqueness and Cycle Control
│   │
│   └── Lesson 6.5 — Cypher Procedures and Application Queries
│       ├── 6.5.1 — Procedure Execution
│       ├── 6.5.2 — CALL and YIELD
│       ├── 6.5.3 — APOC Procedures and Utility Functions
│       ├── 6.5.4 — Parameterized Queries
│       └── 6.5.5 — Building Reusable Graph Query Workflows
│
├── 07. RDF and Semantic Graph Modeling
│   │
│   ├── Lesson 7.1 — RDF Fundamentals
│   │   ├── 7.1.1 — Resource Description Framework
│   │   ├── 7.1.2 — Subjects, Predicates and Objects
│   │   ├── 7.1.3 — RDF Triples
│   │   ├── 7.1.4 — Connecting Triples into RDF Graphs
│   │   └── 7.1.5 — RDF Versus Property Graph Modeling
│   │
│   ├── Lesson 7.2 — RDF Identifiers and Values
│   │   ├── 7.2.1 — URIs and IRIs
│   │   ├── 7.2.2 — Named Resources
│   │   ├── 7.2.3 — Literals and Typed Values
│   │   ├── 7.2.4 — Language-Tagged Literals
│   │   └── 7.2.5 — Blank Nodes and Anonymous Resources
│   │
│   ├── Lesson 7.3 — RDF Serialization Formats
│   │   ├── 7.3.1 — Turtle Syntax
│   │   ├── 7.3.2 — N-Triples
│   │   ├── 7.3.3 — RDF/XML
│   │   ├── 7.3.4 — JSON-LD
│   │   └── 7.3.5 — TriG, N-Quads and Named Graph Serialization
│   │
│   ├── Lesson 7.4 — RDF Schema
│   │   ├── 7.4.1 — Classes and Instances
│   │   ├── 7.4.2 — Subclass and Subproperty Relationships
│   │   ├── 7.4.3 — Domain and Range Semantics
│   │   ├── 7.4.4 — RDF Schema Vocabularies
│   │   └── 7.4.5 — Basic RDFS Entailment
│   │
│   └── Lesson 7.5 — RDF Datasets and Triple Stores
│       ├── 7.5.1 — Default and Named Graphs
│       ├── 7.5.2 — Triple and Quad Storage
│       ├── 7.5.3 — Dictionary Encoding of RDF Terms
│       ├── 7.5.4 — Triple Permutation Indexes
│       └── 7.5.5 — Organizing and Loading RDF Datasets
│
├── 08. SPARQL Query Language
│   │
│   ├── Lesson 8.1 — Introduction to SPARQL
│   │   ├── 8.1.1 — SPARQL Endpoints
│   │   ├── 8.1.2 — PREFIX Declarations
│   │   ├── 8.1.3 — Variables and Triple Patterns
│   │   ├── 8.1.4 — Basic Graph Patterns
│   │   └── 8.1.5 — SELECT Queries and Variable Bindings
│   │
│   ├── Lesson 8.2 — SPARQL Filtering and Result Processing
│   │   ├── 8.2.1 — FILTER Expressions
│   │   ├── 8.2.2 — OPTIONAL Patterns
│   │   ├── 8.2.3 — UNION and Alternative Patterns
│   │   ├── 8.2.4 — BIND and VALUES
│   │   └── 8.2.5 — DISTINCT, ORDER BY, LIMIT and OFFSET
│   │
│   ├── Lesson 8.3 — SPARQL Query Forms
│   │   ├── 8.3.1 — SELECT and Tabular Results
│   │   ├── 8.3.2 — ASK and Boolean Results
│   │   ├── 8.3.3 — CONSTRUCT and Graph Transformations
│   │   ├── 8.3.4 — DESCRIBE and Resource Information
│   │   └── 8.3.5 — Selecting the Appropriate Query Form
│   │
│   ├── Lesson 8.4 — Advanced SPARQL Queries
│   │   ├── 8.4.1 — Property Paths
│   │   ├── 8.4.2 — Aggregation, GROUP BY and HAVING
│   │   ├── 8.4.3 — Subqueries
│   │   ├── 8.4.4 — GRAPH Clauses and Named Graph Queries
│   │   └── 8.4.5 — Federated Queries with SERVICE
│   │
│   └── Lesson 8.5 — SPARQL Update Operations
│       ├── 8.5.1 — INSERT DATA
│       ├── 8.5.2 — DELETE DATA
│       ├── 8.5.3 — DELETE and INSERT with WHERE
│       ├── 8.5.4 — LOAD, CLEAR and DROP Graph Operations
│       └── 8.5.5 — Maintaining RDF Dataset Consistency
│
├── 09. Apache TinkerPop and Gremlin Traversals
│   │
│   ├── Lesson 9.1 — Gremlin Fundamentals
│   │   ├── 9.1.1 — Apache TinkerPop Architecture
│   │   ├── 9.1.2 — Graph Traversal Sources
│   │   ├── 9.1.3 — Vertices and Edges in Gremlin
│   │   ├── 9.1.4 — Traversal Steps and Traversers
│   │   └── 9.1.5 — Imperative and Declarative Traversal Styles
│   │
│   ├── Lesson 9.2 — Gremlin Navigation
│   │   ├── 9.2.1 — V and E Starting Steps
│   │   ├── 9.2.2 — out, in and both Traversal Steps
│   │   ├── 9.2.3 — Edge and Vertex Navigation
│   │   ├── 9.2.4 — has and hasLabel Filters
│   │   └── 9.2.5 — values, valueMap and Element Projection
│   │
│   ├── Lesson 9.3 — Gremlin Graph Mutations
│   │   ├── 9.3.1 — addV for Vertex Creation
│   │   ├── 9.3.2 — addE for Edge Creation
│   │   ├── 9.3.3 — Updating Properties
│   │   ├── 9.3.4 — Removing Graph Elements with drop
│   │   └── 9.3.5 — Merge and Idempotent Mutation Patterns
│   │
│   ├── Lesson 9.4 — Advanced Gremlin Traversals
│   │   ├── 9.4.1 — repeat, until and emit
│   │   ├── 9.4.2 — path and simplePath
│   │   ├── 9.4.3 — as and select
│   │   ├── 9.4.4 — choose, coalesce and union
│   │   └── 9.4.5 — Declarative Patterns with match
│   │
│   └── Lesson 9.5 — Aggregations and Traversal Execution
│       ├── 9.5.1 — count, sum and Mean Operations
│       ├── 9.5.2 — group and groupCount
│       ├── 9.5.3 — order, limit and dedup
│       ├── 9.5.4 — Side Effects, Barriers and Traversal Strategies
│       └── 9.5.5 — Profiling and Optimizing Gremlin Traversals
│
├── 10. Graph Traversal and Pathfinding Algorithms
│   │
│   ├── Lesson 10.1 — Breadth-First Search
│   │   ├── 10.1.1 — Level-by-Level Graph Exploration
│   │   ├── 10.1.2 — Queue-Based Traversal
│   │   ├── 10.1.3 — Tracking Visited Vertices
│   │   ├── 10.1.4 — Unweighted Shortest Path Discovery
│   │   └── 10.1.5 — BFS Complexity and Applications
│   │
│   ├── Lesson 10.2 — Depth-First Search
│   │   ├── 10.2.1 — Depth-Oriented Graph Exploration
│   │   ├── 10.2.2 — Stack-Based and Recursive Traversal
│   │   ├── 10.2.3 — Backtracking
│   │   ├── 10.2.4 — Cycle Detection
│   │   └── 10.2.5 — Comparing BFS and DFS
│   │
│   ├── Lesson 10.3 — Weighted Shortest Path Algorithms
│   │   ├── 10.3.1 — Edge Relaxation
│   │   ├── 10.3.2 — Dijkstra's Algorithm
│   │   ├── 10.3.3 — Bellman-Ford Algorithm
│   │   ├── 10.3.4 — A-Star Search and Heuristics
│   │   └── 10.3.5 — Selecting an Appropriate Pathfinding Algorithm
│   │
│   ├── Lesson 10.4 — Advanced Path and Spanning Tree Algorithms
│   │   ├── 10.4.1 — All-Pairs Shortest Paths
│   │   ├── 10.4.2 — Floyd-Warshall Algorithm
│   │   ├── 10.4.3 — K-Shortest Paths and Yen's Algorithm
│   │   ├── 10.4.4 — Minimum Spanning Trees
│   │   └── 10.4.5 — Prim's and Kruskal's Algorithms
│   │
│   └── Lesson 10.5 — Graph Connectivity and Dependency Algorithms
│       ├── 10.5.1 — Connected Component Detection
│       ├── 10.5.2 — Weakly Connected Components
│       ├── 10.5.3 — Strongly Connected Components
│       ├── 10.5.4 — Topological Sorting
│       └── 10.5.5 — Bridges, Articulation Points and Dependency Analysis
│
├── 11. Graph Analytics and Network Science
│   │
│   ├── Lesson 11.1 — Graph Analytics Workflows
│   │   ├── 11.1.1 — Transactional Versus Analytical Graph Processing
│   │   ├── 11.1.2 — Selecting Nodes and Relationships for Analysis
│   │   ├── 11.1.3 — Graph Projection
│   │   ├── 11.1.4 — Memory-Resident Analytical Graphs
│   │   └── 11.1.5 — Streaming and Persisting Algorithm Results
│   │
│   ├── Lesson 11.2 — Centrality Algorithms
│   │   ├── 11.2.1 — Degree Centrality
│   │   ├── 11.2.2 — Closeness Centrality
│   │   ├── 11.2.3 — Betweenness Centrality
│   │   ├── 11.2.4 — Eigenvector Centrality
│   │   └── 11.2.5 — PageRank and Iterative Importance Scoring
│   │
│   ├── Lesson 11.3 — Community Detection
│   │   ├── 11.3.1 — Communities and Modularity
│   │   ├── 11.3.2 — Label Propagation
│   │   ├── 11.3.3 — Louvain Community Detection
│   │   ├── 11.3.4 — Leiden Community Detection
│   │   └── 11.3.5 — Interpreting Community Structures
│   │
│   ├── Lesson 11.4 — Node Similarity and Link Prediction
│   │   ├── 11.4.1 — Common Neighbor Similarity
│   │   ├── 11.4.2 — Jaccard and Overlap Coefficients
│   │   ├── 11.4.3 — Adamic-Adar and Resource Allocation
│   │   ├── 11.4.4 — Preferential Attachment
│   │   └── 11.4.5 — Predicting Potential Graph Relationships
│   │
│   └── Lesson 11.5 — Graph Structure and Pattern Analysis
│       ├── 11.5.1 — Triangle Counting
│       ├── 11.5.2 — Local and Global Clustering Coefficients
│       ├── 11.5.3 — K-Core Decomposition
│       ├── 11.5.4 — Graph Motifs and Subgraph Patterns
│       └── 11.5.5 — Evaluating and Visualizing Graph Analytics
│
├── 12. Data Ingestion and Graph Integration
│   │
│   ├── Lesson 12.1 — Graph Data Import Fundamentals
│   │   ├── 12.1.1 — Preparing Node and Relationship Datasets
│   │   ├── 12.1.2 — CSV and JSON Data Formats
│   │   ├── 12.1.3 — Mapping Source Identifiers
│   │   ├── 12.1.4 — Importing Nodes Before Relationships
│   │   └── 12.1.5 — Validating Imported Graph Structures
│   │
│   ├── Lesson 12.2 — Relational-to-Graph Migration
│   │   ├── 12.2.1 — Mapping Tables to Node Types
│   │   ├── 12.2.2 — Converting Foreign Keys into Relationships
│   │   ├── 12.2.3 — Mapping Join Tables and Associative Entities
│   │   ├── 12.2.4 — Converting Hierarchical Relational Data
│   │   └── 12.2.5 — Validating Graph Migration Results
│   │
│   ├── Lesson 12.3 — Bulk Loading and Incremental Updates
│   │   ├── 12.3.1 — Online Versus Offline Graph Imports
│   │   ├── 12.3.2 — Bulk Loader Operations
│   │   ├── 12.3.3 — Batching Graph Write Transactions
│   │   ├── 12.3.4 — Incremental Upserts and Duplicate Prevention
│   │   └── 12.3.5 — Handling Invalid and Missing Relationships
│   │
│   ├── Lesson 12.4 — Streaming and Database Synchronization
│   │   ├── 12.4.1 — Change Data Capture
│   │   ├── 12.4.2 — Event-Based Node and Edge Updates
│   │   ├── 12.4.3 — Integrating Message Brokers
│   │   ├── 12.4.4 — Event Ordering and Idempotent Processing
│   │   └── 12.4.5 — Reconciling Graph Data with Source Systems
│   │
│   └── Lesson 12.5 — Graph APIs and Application Integration
│       ├── 12.5.1 — Native Graph Protocols and Driver Libraries
│       ├── 12.5.2 — Connection Pools and Database Sessions
│       ├── 12.5.3 — Transaction Functions and Retry Handling
│       ├── 12.5.4 — REST APIs and GraphQL Integration
│       └── 12.5.5 — Building Graph Data Access Services
│
├── 13. Graph Query Performance and Optimization
│   │
│   ├── Lesson 13.1 — Graph Query Execution Plans
│   │   ├── 13.1.1 — Query Parsing and Planning
│   │   ├── 13.1.2 — Cardinality Estimation
│   │   ├── 13.1.3 — Node Scans and Index Seeks
│   │   ├── 13.1.4 — Relationship Expansion and Join Operators
│   │   └── 13.1.5 — EXPLAIN and PROFILE
│   │
│   ├── Lesson 13.2 — Index Optimization
│   │   ├── 13.2.1 — Choosing Selective Properties
│   │   ├── 13.2.2 — Composite Index Selection
│   │   ├── 13.2.3 — Full-Text and Text Indexes
│   │   ├── 13.2.4 — Spatial and Vector Indexes
│   │   └── 13.2.5 — Index Maintenance and Write Overhead
│   │
│   ├── Lesson 13.3 — Traversal Optimization
│   │   ├── 13.3.1 — Selecting Efficient Starting Nodes
│   │   ├── 13.3.2 — Early Filtering and Branch Pruning
│   │   ├── 13.3.3 — Limiting Traversal Depth
│   │   ├── 13.3.4 — Avoiding Unnecessary Path Enumeration
│   │   └── 13.3.5 — Handling High-Degree Nodes
│   │
│   ├── Lesson 13.4 — Memory and Storage Optimization
│   │   ├── 13.4.1 — Heap Memory and Page Cache
│   │   ├── 13.4.2 — Graph Data Locality
│   │   ├── 13.4.3 — Transaction Memory Consumption
│   │   ├── 13.4.4 — Disk I/O and Storage Bottlenecks
│   │   └── 13.4.5 — Memory Requirements for Graph Algorithms
│   │
│   └── Lesson 13.5 — Graph Database Benchmarking
│       ├── 13.5.1 — Designing Representative Graph Workloads
│       ├── 13.5.2 — Measuring Query Latency and Throughput
│       ├── 13.5.3 — Measuring Import and Write Performance
│       ├── 13.5.4 — LDBC Social Network Benchmark
│       └── 13.5.5 — Comparing Modeling and Optimization Strategies
│
├── 14. Distributed Architecture and Reliability
│   │
│   ├── Lesson 14.1 — Distributed Graph Storage
│   │   ├── 14.1.1 — Scaling Beyond a Single Node
│   │   ├── 14.1.2 — Vertex-Based and Edge-Based Partitioning
│   │   ├── 14.1.3 — Edge Cuts and Vertex Cuts
│   │   ├── 14.1.4 — Cross-Partition Relationships
│   │   └── 14.1.5 — Partition Locality and Communication Costs
│   │
│   ├── Lesson 14.2 — Replication and Cluster Coordination
│   │   ├── 14.2.1 — Graph Data Replication
│   │   ├── 14.2.2 — Leader and Follower Nodes
│   │   ├── 14.2.3 — Consensus and Quorum
│   │   ├── 14.2.4 — Read Replicas and Causal Consistency
│   │   └── 14.2.5 — Failover and Replica Recovery
│   │
│   ├── Lesson 14.3 — Distributed Graph Query Execution
│   │   ├── 14.3.1 — Distributed Query Planning
│   │   ├── 14.3.2 — Local and Remote Traversals
│   │   ├── 14.3.3 — Cross-Partition Pattern Matching
│   │   ├── 14.3.4 — Distributed Result Coordination
│   │   └── 14.3.5 — Network Overhead and Query Optimization
│   │
│   ├── Lesson 14.4 — Distributed Graph Processing
│   │   ├── 14.4.1 — Vertex-Centric Graph Computation
│   │   ├── 14.4.2 — Bulk Synchronous Parallel Processing
│   │   ├── 14.4.3 — Pregel and Message Passing
│   │   ├── 14.4.4 — Supersteps and Global Synchronization
│   │   └── 14.4.5 — Distributed Graph Analytics Workloads
│   │
│   └── Lesson 14.5 — Production Monitoring and Disaster Recovery
│       ├── 14.5.1 — Cluster Health and Resource Monitoring
│       ├── 14.5.2 — Transaction Logs and Slow Query Diagnostics
│       ├── 14.5.3 — Online and Offline Backups
│       ├── 14.5.4 — Database Restoration and Recovery Objectives
│       └── 14.5.5 — Rolling Maintenance and Fault Recovery
│
├── 15. Security, Privacy and Graph Governance
│   │
│   ├── Lesson 15.1 — Graph Database Security Fundamentals
│   │   ├── 15.1.1 — Graph Database Security Boundaries
│   │   ├── 15.1.2 — Authentication and Authorization
│   │   ├── 15.1.3 — User Accounts and Service Identities
│   │   ├── 15.1.4 — Encrypted Connections and Storage
│   │   └── 15.1.5 — Secure Database Network Configuration
│   │
│   ├── Lesson 15.2 — Roles and Graph Access Control
│   │   ├── 15.2.1 — Role-Based Access Control
│   │   ├── 15.2.2 — Database-Level Permissions
│   │   ├── 15.2.3 — Node and Relationship Access Policies
│   │   ├── 15.2.4 — Property-Level Read and Write Restrictions
│   │   └── 15.2.5 — Applying Least-Privilege Principles
│   │
│   ├── Lesson 15.3 — Multi-Tenancy and Data Isolation
│   │   ├── 15.3.1 — Shared Graph and Separate Database Models
│   │   ├── 15.3.2 — Tenant-Specific Nodes and Relationships
│   │   ├── 15.3.3 — Tenant-Aware Query Constraints
│   │   ├── 15.3.4 — Preventing Cross-Tenant Traversal
│   │   └── 15.3.5 — Validating Graph Isolation Boundaries
│   │
│   ├── Lesson 15.4 — Graph Privacy and Application Security
│   │   ├── 15.4.1 — Sensitive Information in Graph Relationships
│   │   ├── 15.4.2 — Re-Identification Through Connected Data
│   │   ├── 15.4.3 — Graph Data Anonymization
│   │   ├── 15.4.4 — Preventing Query Injection
│   │   └── 15.4.5 — Limiting Expensive and Unauthorized Traversals
│   │
│   └── Lesson 15.5 — Graph Data Governance
│       ├── 15.5.1 — Data Ownership and Source Provenance
│       ├── 15.5.2 — Schema Evolution and Data Stewardship
│       ├── 15.5.3 — Data Retention and Cascading Deletion
│       ├── 15.5.4 — Audit Logs and Access Reviews
│       └── 15.5.5 — Graph Data Quality and Governance Policies
│
├── 16. Graph Database Platforms and Standards
│   │
│   ├── Lesson 16.1 — Neo4j
│   │   ├── 16.1.1 — Neo4j Property Graph Architecture
│   │   ├── 16.1.2 — Databases, Labels and Relationship Types
│   │   ├── 16.1.3 — Cypher and the Bolt Protocol
│   │   ├── 16.1.4 — Graph Data Science and APOC
│   │   └── 16.1.5 — Building Applications with Neo4j
│   │
│   ├── Lesson 16.2 — Amazon Neptune and Managed Graph Services
│   │   ├── 16.2.1 — Amazon Neptune Architecture
│   │   ├── 16.2.2 — Property Graphs with Gremlin and openCypher
│   │   ├── 16.2.3 — RDF Queries with SPARQL
│   │   ├── 16.2.4 — Managed Graph Storage and Scaling
│   │   └── 16.2.5 — Evaluating Managed Graph Services
│   │
│   ├── Lesson 16.3 — Distributed and Multi-Model Graph Databases
│   │   ├── 16.3.1 — JanusGraph and Pluggable Storage Backends
│   │   ├── 16.3.2 — TigerGraph and GSQL
│   │   ├── 16.3.3 — ArangoDB Graphs and AQL
│   │   ├── 16.3.4 — Memgraph and In-Memory Graph Processing
│   │   └── 16.3.5 — Comparing Graph Platform Architectures
│   │
│   ├── Lesson 16.4 — RDF Database Platforms
│   │   ├── 16.4.1 — Apache Jena and Fuseki
│   │   ├── 16.4.2 — Eclipse RDF4J
│   │   ├── 16.4.3 — GraphDB and Semantic Reasoning
│   │   ├── 16.4.4 — Stardog and Knowledge Graph Management
│   │   └── 16.4.5 — Selecting an RDF Database Platform
│   │
│   └── Lesson 16.5 — Graph Query Standards and Interoperability
│       ├── 16.5.1 — ISO GQL Graph Query Standard
│       ├── 16.5.2 — SQL/PGQ and Property Graph Queries
│       ├── 16.5.3 — PostgreSQL Graph Extensions and Apache AGE
│       ├── 16.5.4 — GraphML, GraphSON and Graph Data Exchange
│       └── 16.5.5 — Language Compatibility and Platform Selection
│
├── 17. Knowledge Graphs and Semantic Reasoning
│   │
│   ├── Lesson 17.1 — Knowledge Graph Fundamentals
│   │   ├── 17.1.1 — What Is a Knowledge Graph?
│   │   ├── 17.1.2 — Entities, Concepts and Facts
│   │   ├── 17.1.3 — Typed Semantic Relationships
│   │   ├── 17.1.4 — Knowledge Graphs Versus General Graph Databases
│   │   └── 17.1.5 — Enterprise Knowledge Graph Architecture
│   │
│   ├── Lesson 17.2 — Ontologies and Knowledge Representation
│   │   ├── 17.2.1 — Taxonomies and Ontologies
│   │   ├── 17.2.2 — Web Ontology Language
│   │   ├── 17.2.3 — Classes, Individuals and Properties
│   │   ├── 17.2.4 — Property Characteristics and Class Restrictions
│   │   └── 17.2.5 — Designing Domain Ontologies
│   │
│   ├── Lesson 17.3 — Knowledge Graph Construction
│   │   ├── 17.3.1 — Extracting Entities from Source Data
│   │   ├── 17.3.2 — Relationship and Fact Extraction
│   │   ├── 17.3.3 — Entity Resolution and Linking
│   │   ├── 17.3.4 — Mapping Facts to Ontologies
│   │   └── 17.3.5 — Maintaining Fact Provenance and Confidence
│   │
│   ├── Lesson 17.4 — Semantic Inference and Reasoning
│   │   ├── 17.4.1 — Explicit and Inferred Knowledge
│   │   ├── 17.4.2 — Open-World and Closed-World Assumptions
│   │   ├── 17.4.3 — Transitive and Symmetric Relations
│   │   ├── 17.4.4 — Rule-Based Reasoning
│   │   └── 17.4.5 — Materialized Inference and Query-Time Reasoning
│   │
│   └── Lesson 17.5 — Knowledge Graph Validation
│       ├── 17.5.1 — Semantic Consistency and Contradictions
│       ├── 17.5.2 — SHACL Shapes
│       ├── 17.5.3 — Cardinality and Property Constraints
│       ├── 17.5.4 — Validating RDF Data Against Shapes
│       └── 17.5.5 — Knowledge Quality and Ontology Evolution
│
├── 18. Graph Machine Learning and GraphRAG
│   │
│   ├── Lesson 18.1 — Graph Embeddings
│   │   ├── 18.1.1 — Representing Graph Nodes as Vectors
│   │   ├── 18.1.2 — Random Walk-Based Embeddings
│   │   ├── 18.1.3 — DeepWalk and Node2Vec
│   │   ├── 18.1.4 — Knowledge Graph Embeddings and TransE
│   │   └── 18.1.5 — Combining Structural and Semantic Similarity
│   │
│   ├── Lesson 18.2 — Graph Neural Networks
│   │   ├── 18.2.1 — Graph Features and Neural Representations
│   │   ├── 18.2.2 — Neighbor Aggregation and Message Passing
│   │   ├── 18.2.3 — Graph Convolutional Networks
│   │   ├── 18.2.4 — GraphSAGE and Graph Attention Networks
│   │   └── 18.2.5 — Node, Edge and Graph-Level Predictions
│   │
│   ├── Lesson 18.3 — Graph Machine Learning Pipelines
│   │   ├── 18.3.1 — Preparing Graph Features and Labels
│   │   ├── 18.3.2 — Node Classification
│   │   ├── 18.3.3 — Learned Link Prediction
│   │   ├── 18.3.4 — Graph-Aware Dataset Splitting and Data Leakage
│   │   └── 18.3.5 — Evaluating and Deploying Graph Models
│   │
│   ├── Lesson 18.4 — Graph-Based Information Retrieval
│   │   ├── 18.4.1 — Entity-Based Search
│   │   ├── 18.4.2 — Neighborhood and Subgraph Retrieval
│   │   ├── 18.4.3 — Path-Based and Multi-Hop Retrieval
│   │   ├── 18.4.4 — Combining Graph and Vector Search
│   │   └── 18.4.5 — Ranking Retrieved Graph Context
│   │
│   └── Lesson 18.5 — GraphRAG Architecture
│       ├── 18.5.1 — Traditional RAG Versus GraphRAG
│       ├── 18.5.2 — Constructing Graphs from Document Collections
│       ├── 18.5.3 — Local, Global and Community-Based Retrieval
│       ├── 18.5.4 — Text-to-Cypher and Graph-Grounded Generation
│       └── 18.5.5 — Evaluating Graph Retrieval and Answer Grounding
│
└── 19. Real-World Projects and Production Architecture
    │
    ├── Lesson 19.1 — Social Network Analysis Project
    │   ├── 19.1.1 — Modeling Users and Social Relationships
    │   ├── 19.1.2 — Finding Mutual Connections
    │   ├── 19.1.3 — Identifying Influential Users
    │   ├── 19.1.4 — Detecting Social Communities
    │   └── 19.1.5 — Building Connection Recommendations
    │
    ├── Lesson 19.2 — Fraud Detection Graph Project
    │   ├── 19.2.1 — Modeling Accounts, Devices and Transactions
    │   ├── 19.2.2 — Identifying Shared Entities and Relationships
    │   ├── 19.2.3 — Detecting Suspicious Transaction Patterns
    │   ├── 19.2.4 — Combining Rules and Graph Analytics
    │   └── 19.2.5 — Evaluating Fraud Alerts and False Positives
    │
    ├── Lesson 19.3 — Supply Chain and Dependency Graph Project
    │   ├── 19.3.1 — Modeling Suppliers, Products and Locations
    │   ├── 19.3.2 — Tracing Multi-Tier Supply Dependencies
    │   ├── 19.3.3 — Calculating Routes and Network Paths
    │   ├── 19.3.4 — Identifying Dependency Bottlenecks
    │   └── 19.3.5 — Performing Disruption Impact Analysis
    │
    ├── Lesson 19.4 — Enterprise Knowledge Graph and GraphRAG Project
    │   ├── 19.4.1 — Building a Domain Ontology
    │   ├── 19.4.2 — Integrating Documents and Structured Data
    │   ├── 19.4.3 — Resolving Entities and Constructing Relationships
    │   ├── 19.4.4 — Implementing Graph-Based AI Retrieval
    │   └── 19.4.5 — Evaluating Knowledge Accuracy and Answer Quality
    │
    └── Lesson 19.5 — Production Graph Database Capstone
        ├── 19.5.1 — Defining Requirements and Graph Architecture
        ├── 19.5.2 — Designing Data Models and Ingestion Pipelines
        ├── 19.5.3 — Implementing Graph Queries and Analytics
        ├── 19.5.4 — Planning Security, Performance and Reliability
        └── 19.5.5 — End-to-End Testing and Production Readiness
```

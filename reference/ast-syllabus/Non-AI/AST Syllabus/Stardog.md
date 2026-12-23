# Stardog — Syllabus

**AST-style hierarchical knowledge tree | Beginner → Advanced**

- **Category:** Graph Databases and Semantic Technologies
- **Sections:** 14
- **Lessons:** 85
- **Sublessons:** 510
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.
- Level 1 Beginner friendly only: build the idea, teach jargon as it arises, avoid textbook filler and childish analogies; use concise, static visual explanations.
- Teach Stardog independently, beginning with data and graph foundations and progressing through RDF, SPARQL, OWL, administration, ingestion, reasoning, virtualization, validation, integration and knowledge-grounded AI. Verify version-, edition- and deployment-specific features, commands, APIs, license requirements and limits against official documentation. Use synthetic data, isolated databases and authorized read-only connections; distinguish standard SPARQL/RDF from Stardog extensions, inference from validation, and graph facts from LLM claims.

## Section allocation

| Section | Lessons |
|---|---:|
| 01. Stardog Fundamentals | 5 |
| 02. Knowledge Graph Foundations | 6 |
| 03. RDF and Triple Stores | 6 |
| 04. SPARQL Query Language | 10 |
| 05. Ontology Engineering and OWL | 7 |
| 06. Stardog Installation and Administration | 5 |
| 07. Data Modeling and Ingestion | 6 |
| 08. Semantic Reasoning and Inference | 7 |
| 09. Virtual Graphs and Data Federation | 8 |
| 10. SHACL and Data Validation | 5 |
| 11. APIs and Application Integration | 5 |
| 12. Knowledge Graphs for LLMs and GraphRAG | 6 |
| 13. Security Performance and Deployment | 5 |
| 14. Enterprise Knowledge Graph Projects | 4 |
| **Total** | **85** |

## Complete syllabus tree

```text
Stardog
│
├── 01. Stardog Fundamentals
│   │
│   ├── Lesson 1.1 — Introduction to Stardog
│   │   ├── 1.1.1 — What Stardog is
│   │   ├── 1.1.2 — Graph database and semantic platform
│   │   ├── 1.1.3 — Stored versus virtual data
│   │   ├── 1.1.4 — Knowledge graph use cases
│   │   ├── 1.1.5 — Stardog Server and client tools
│   │   └── 1.1.6 — Following an enterprise question through the platform
│   │
│   ├── Lesson 1.2 — Data and Relationships
│   │   ├── 1.2.1 — Records and identifiers
│   │   ├── 1.2.2 — Entities and attributes
│   │   ├── 1.2.3 — Relationships and direction
│   │   ├── 1.2.4 — Multiple relationships between entities
│   │   ├── 1.2.5 — Representing an employee and department
│   │   └── 1.2.6 — Answering relationship questions
│   │
│   ├── Lesson 1.3 — Database Models
│   │   ├── 1.3.1 — Relational rows and keys
│   │   ├── 1.3.2 — Document nesting
│   │   ├── 1.3.3 — Property graph nodes and edges
│   │   ├── 1.3.4 — RDF statements and graph datasets
│   │   ├── 1.3.5 — Tradeoffs between graph and table queries
│   │   └── 1.3.6 — Choosing a model for connected data
│   │
│   ├── Lesson 1.4 — Enterprise Semantic Layers
│   │   ├── 1.4.1 — Disconnected source systems
│   │   ├── 1.4.2 — Shared business vocabulary
│   │   ├── 1.4.3 — Source-to-concept mapping
│   │   ├── 1.4.4 — Semantic query abstraction
│   │   ├── 1.4.5 — Data lineage and ownership
│   │   └── 1.4.6 — Tracing an integrated customer view
│   │
│   └── Lesson 1.5 — Stardog Architecture
│       ├── 1.5.1 — Server processes and client connections
│       ├── 1.5.2 — Databases and stored datasets
│       ├── 1.5.3 — Query execution and query plans
│       ├── 1.5.4 — Inference and virtual graphs as services
│       ├── 1.5.5 — Studio and CLI roles
│       └── 1.5.6 — Distinguishing deployment and product options
│
├── 02. Knowledge Graph Foundations
│   │
│   ├── Lesson 2.1 — Graph Structure
│   │   ├── 2.1.1 — Vertices and directed edges
│   │   ├── 2.1.2 — Edge labels and meaning
│   │   ├── 2.1.3 — Paths and neighborhoods
│   │   ├── 2.1.4 — Graph connectivity
│   │   ├── 2.1.5 — Cycles and multiple paths
│   │   └── 2.1.6 — Drawing a supplier dependency graph
│   │
│   ├── Lesson 2.2 — Entities and Identity
│   │   ├── 2.2.1 — Real-world entities versus source records
│   │   ├── 2.2.2 — Stable identifiers
│   │   ├── 2.2.3 — Identifier namespaces
│   │   ├── 2.2.4 — Duplicate entity candidates
│   │   ├── 2.2.5 — Identity versus similarity
│   │   └── 2.2.6 — Choosing identity rules for customer data
│   │
│   ├── Lesson 2.3 — Vocabulary and Types
│   │   ├── 2.3.1 — Classes and individuals
│   │   ├── 2.3.2 — Predicates and attributes
│   │   ├── 2.3.3 — Type assertions
│   │   ├── 2.3.4 — Class specialization
│   │   ├── 2.3.5 — Vocabulary reuse
│   │   └── 2.3.6 — Reading a typed knowledge graph
│   │
│   ├── Lesson 2.4 — Semantic Modeling for Questions
│   │   ├── 2.4.1 — Business questions as requirements
│   │   ├── 2.4.2 — Competency questions
│   │   ├── 2.4.3 — Identifying necessary entities
│   │   ├── 2.4.4 — Relationship cardinality and event nodes
│   │   ├── 2.4.5 — Testing query answerability
│   │   └── 2.4.6 — Converting requirements into a graph design
│   │
│   ├── Lesson 2.5 — Graph Boundaries and Provenance
│   │   ├── 2.5.1 — Dataset scope
│   │   ├── 2.5.2 — Named graph concept
│   │   ├── 2.5.3 — Source labels and timestamps
│   │   ├── 2.5.4 — Fact versus claim
│   │   ├── 2.5.5 — Conflicting assertions
│   │   └── 2.5.6 — Representing evidence from two systems
│   │
│   └── Lesson 2.6 — Knowledge Graph Lifecycle
│       ├── 2.6.1 — Source discovery
│       ├── 2.6.2 — Model definition
│       ├── 2.6.3 — Data mapping
│       ├── 2.6.4 — Loading and validation
│       ├── 2.6.5 — Querying and maintenance
│       └── 2.6.6 — Reviewing a small product graph
│
├── 03. RDF and Triple Stores
│   │
│   ├── Lesson 3.1 — RDF Statements
│   │   ├── 3.1.1 — Subject and predicate
│   │   ├── 3.1.2 — Object as resource or literal
│   │   ├── 3.1.3 — Directed labeled triples
│   │   ├── 3.1.4 — Shared nodes across triples
│   │   ├── 3.1.5 — Valid RDF term positions
│   │   └── 3.1.6 — Constructing six RDF statements
│   │
│   ├── Lesson 3.2 — IRIs Literals and Blank Nodes
│   │   ├── 3.2.1 — IRIs and stable identity
│   │   ├── 3.2.2 — Relative versus absolute IRIs
│   │   ├── 3.2.3 — Typed and language-tagged literals
│   │   ├── 3.2.4 — Blank node scope
│   │   ├── 3.2.5 — Comparing term identity and values
│   │   └── 3.2.6 — Modeling people without accidental collisions
│   │
│   ├── Lesson 3.3 — Turtle Syntax
│   │   ├── 3.3.1 — Prefix declarations
│   │   ├── 3.3.2 — Full IRIs and abbreviations
│   │   ├── 3.3.3 — The a shorthand for rdf:type
│   │   ├── 3.3.4 — Semicolon and comma grouping
│   │   ├── 3.3.5 — Literal datatypes and escapes
│   │   └── 3.3.6 — Writing a valid Turtle dataset
│   │
│   ├── Lesson 3.4 — RDF Serialization Formats
│   │   ├── 3.4.1 — N-Triples line structure
│   │   ├── 3.4.2 — Turtle compact statements
│   │   ├── 3.4.3 — RDF/XML basics
│   │   ├── 3.4.4 — JSON-LD contexts
│   │   ├── 3.4.5 — TriG and N-Quads for datasets
│   │   └── 3.4.6 — Converting equivalent sample statements
│   │
│   ├── Lesson 3.5 — RDF Datasets and Named Graphs
│   │   ├── 3.5.1 — Default graph
│   │   ├── 3.5.2 — Named graph identifiers
│   │   ├── 3.5.3 — Graph membership versus assertion identity
│   │   ├── 3.5.4 — Graph-level provenance
│   │   ├── 3.5.5 — Graph selection at query time
│   │   └── 3.5.6 — Organizing two source snapshots
│   │
│   └── Lesson 3.6 — RDF Storage and Triple Indexes
│       ├── 3.6.1 — Dictionary encoding concepts
│       ├── 3.6.2 — Subject-predicate-object lookup
│       ├── 3.6.3 — Alternative index orderings
│       ├── 3.6.4 — Graph-aware lookup
│       ├── 3.6.5 — Transaction concepts
│       └── 3.6.6 — Tracing pattern matching over indexed triples
│
├── 04. SPARQL Query Language
│   │
│   ├── Lesson 4.1 — First SPARQL SELECT Query
│   │   ├── 4.1.1 — PREFIX and namespace resolution
│   │   ├── 4.1.2 — Variables and constants
│   │   ├── 4.1.3 — WHERE triple patterns
│   │   ├── 4.1.4 — SELECT projection
│   │   ├── 4.1.5 — Solution bindings
│   │   └── 4.1.6 — Reading a query result table
│   │
│   ├── Lesson 4.2 — Basic Graph Patterns and Joins
│   │   ├── 4.2.1 — Multiple triple patterns
│   │   ├── 4.2.2 — Shared variables
│   │   ├── 4.2.3 — Join compatibility
│   │   ├── 4.2.4 — Cartesian product pitfalls
│   │   ├── 4.2.5 — Unbound versus absent solution
│   │   └── 4.2.6 — Tracing joins over a product graph
│   │
│   ├── Lesson 4.3 — Filtering and Expressions
│   │   ├── 4.3.1 — FILTER syntax
│   │   ├── 4.3.2 — Numeric and string comparison
│   │   ├── 4.3.3 — Boolean operators
│   │   ├── 4.3.4 — Datatype compatibility
│   │   ├── 4.3.5 — BOUND and expression errors
│   │   └── 4.3.6 — Testing a filtered query against sample data
│   │
│   ├── Lesson 4.4 — Optional and Alternative Patterns
│   │   ├── 4.4.1 — OPTIONAL left-join behavior
│   │   ├── 4.4.2 — UNION alternatives
│   │   ├── 4.4.3 — Absent optional values
│   │   ├── 4.4.4 — FILTER placement
│   │   ├── 4.4.5 — Removing unintended duplicates
│   │   └── 4.4.6 — Querying customers with incomplete profiles
│   │
│   ├── Lesson 4.5 — Result Shaping and Pagination
│   │   ├── 4.5.1 — DISTINCT versus duplicate solutions
│   │   ├── 4.5.2 — ORDER BY
│   │   ├── 4.5.3 — LIMIT and OFFSET
│   │   ├── 4.5.4 — Stable sort keys
│   │   ├── 4.5.5 — SELECT expressions and aliases
│   │   └── 4.5.6 — Designing predictable results
│   │
│   ├── Lesson 4.6 — Aggregates and Grouping
│   │   ├── 4.6.1 — COUNT and distinct count
│   │   ├── 4.6.2 — SUM and AVG
│   │   ├── 4.6.3 — MIN and MAX
│   │   ├── 4.6.4 — GROUP BY and HAVING
│   │   ├── 4.6.5 — Handling empty or missing values
│   │   └── 4.6.6 — Calculating department statistics
│   │
│   ├── Lesson 4.7 — Property Paths and Path Queries
│   │   ├── 4.7.1 — Single-hop and inverse paths
│   │   ├── 4.7.2 — Sequence and alternative paths
│   │   ├── 4.7.3 — Zero-or-more and one-or-more paths
│   │   ├── 4.7.4 — Endpoint reachability versus enumerated routes
│   │   ├── 4.7.5 — Stardog PATHS extension and version checks
│   │   └── 4.7.6 — Discovering dependency chains
│   │
│   ├── Lesson 4.8 — ASK CONSTRUCT and DESCRIBE
│   │   ├── 4.8.1 — Boolean existence queries
│   │   ├── 4.8.2 — Creating triples from a template
│   │   ├── 4.8.3 — Blank nodes in templates
│   │   ├── 4.8.4 — DESCRIBE implementation-defined output
│   │   ├── 4.8.5 — Result formats
│   │   └── 4.8.6 — Selecting the correct query form
│   │
│   ├── Lesson 4.9 — Subqueries Graphs and Values
│   │   ├── 4.9.1 — Nested SELECT scope
│   │   ├── 4.9.2 — VALUES inline bindings
│   │   ├── 4.9.3 — GRAPH selection
│   │   ├── 4.9.4 — Dataset clauses
│   │   ├── 4.9.5 — EXISTS and NOT EXISTS
│   │   └── 4.9.6 — Building a scoped anti-join query
│   │
│   └── Lesson 4.10 — SPARQL Update
│       ├── 4.10.1 — INSERT DATA and DELETE DATA
│       ├── 4.10.2 — DELETE INSERT WHERE
│       ├── 4.10.3 — Graph creation and clearing concepts
│       ├── 4.10.4 — Transaction boundaries
│       ├── 4.10.5 — Previewing affected bindings
│       └── 4.10.6 — Safely modifying an isolated sample
│
├── 05. Ontology Engineering and OWL
│   │
│   ├── Lesson 5.1 — RDFS Class Hierarchies
│   │   ├── 5.1.1 — rdfs:Class
│   │   ├── 5.1.2 — rdf:type
│   │   ├── 5.1.3 — rdfs:subClassOf
│   │   ├── 5.1.4 — Inherited class membership
│   │   ├── 5.1.5 — Multiple parent classes
│   │   └── 5.1.6 — Designing a product taxonomy
│   │
│   ├── Lesson 5.2 — Properties and Schema Semantics
│   │   ├── 5.2.1 — Object-valued versus literal-valued properties
│   │   ├── 5.2.2 — rdfs:subPropertyOf
│   │   ├── 5.2.3 — Domain as type inference
│   │   ├── 5.2.4 — Range as type inference
│   │   ├── 5.2.5 — Why domain and range are not validation rules
│   │   └── 5.2.6 — Modeling employment relationships
│   │
│   ├── Lesson 5.3 — OWL Classes and Individuals
│   │   ├── 5.3.1 — OWL vocabulary overview
│   │   ├── 5.3.2 — Named classes and individuals
│   │   ├── 5.3.3 — Equivalent classes
│   │   ├── 5.3.4 — Disjoint classes
│   │   ├── 5.3.5 — Class expressions
│   │   └── 5.3.6 — Checking class modeling choices
│   │
│   ├── Lesson 5.4 — OWL Property Characteristics
│   │   ├── 5.4.1 — Inverse properties
│   │   ├── 5.4.2 — Symmetric properties
│   │   ├── 5.4.3 — Transitive properties
│   │   ├── 5.4.4 — Functional and inverse-functional properties
│   │   ├── 5.4.5 — Semantic limits of cardinality
│   │   └── 5.4.6 — Deriving reachable and inverse relations
│   │
│   ├── Lesson 5.5 — OWL Restrictions
│   │   ├── 5.5.1 — Existential restrictions
│   │   ├── 5.5.2 — Universal restrictions
│   │   ├── 5.5.3 — Minimum and maximum cardinality
│   │   ├── 5.5.4 — Open-world implications
│   │   ├── 5.5.5 — Restrictions versus database constraints
│   │   └── 5.5.6 — Modeling a required qualification concept
│   │
│   ├── Lesson 5.6 — Identity and Ontology Alignment
│   │   ├── 5.6.1 — owl:sameAs implications
│   │   ├── 5.6.2 — Different individuals
│   │   ├── 5.6.3 — Equivalent properties
│   │   ├── 5.6.4 — Cross-vocabulary mapping
│   │   ├── 5.6.5 — Risks of incorrect equivalence
│   │   └── 5.6.6 — Aligning two controlled catalogs
│   │
│   └── Lesson 5.7 — Ontology Design and Evolution
│       ├── 5.7.1 — Competency-question checklist
│       ├── 5.7.2 — Modular vocabulary design
│       ├── 5.7.3 — Naming and version policy
│       ├── 5.7.4 — Backward compatibility
│       ├── 5.7.5 — Test instances and ontology documentation
│       └── 5.7.6 — Reviewing a schema change
│
├── 06. Stardog Installation and Administration
│   │
│   ├── Lesson 6.1 — Installation and Access
│   │   ├── 6.1.1 — Deployment modes and edition requirements
│   │   ├── 6.1.2 — System prerequisites and licensing
│   │   ├── 6.1.3 — Installing an approved current distribution
│   │   ├── 6.1.4 — Configuring a sandbox data directory
│   │   ├── 6.1.5 — Starting and stopping the service
│   │   └── 6.1.6 — Checking server health and access
│   │
│   ├── Lesson 6.2 — First Database
│   │   ├── 6.2.1 — Stardog CLI and administration CLI
│   │   ├── 6.2.2 — Database naming and configuration
│   │   ├── 6.2.3 — Creating an empty database
│   │   ├── 6.2.4 — Adding a Turtle sample
│   │   ├── 6.2.5 — Executing a basic SELECT
│   │   └── 6.2.6 — Checking database state
│   │
│   ├── Lesson 6.3 — Studio and Explorer Workflows
│   │   ├── 6.3.1 — Connecting to an authorized server
│   │   ├── 6.3.2 — Viewing database resources
│   │   ├── 6.3.3 — Editing and running queries
│   │   ├── 6.3.4 — Inspecting result formats
│   │   ├── 6.3.5 — Exploring graph relationships
│   │   └── 6.3.6 — Comparing UI and CLI workflows
│   │
│   ├── Lesson 6.4 — Database Configuration
│   │   ├── 6.4.1 — Server settings versus database options
│   │   ├── 6.4.2 — Configuration scope and defaults
│   │   ├── 6.4.3 — Reasoning schema settings overview
│   │   ├── 6.4.4 — Transaction and resource limits
│   │   ├── 6.4.5 — Safe configuration changes
│   │   └── 6.4.6 — Inspecting effective configuration
│   │
│   └── Lesson 6.5 — Database Lifecycle and Recovery
│       ├── 6.5.1 — Database metadata and status
│       ├── 6.5.2 — Offline versus online operations
│       ├── 6.5.3 — Backup planning
│       ├── 6.5.4 — Restore to isolated environment
│       ├── 6.5.5 — Export versus backup
│       └── 6.5.6 — Verifying recovery with known queries
│
├── 07. Data Modeling and Ingestion
│   │
│   ├── Lesson 7.1 — Bulk Loading RDF
│   │   ├── 7.1.1 — Selecting a compatible RDF format
│   │   ├── 7.1.2 — Input file and graph selection
│   │   ├── 7.1.3 — Bulk import and incremental add
│   │   ├── 7.1.4 — Parsing and encoding errors
│   │   ├── 7.1.5 — Counting triples after load
│   │   └── 7.1.6 — Testing repeatable imports
│   │
│   ├── Lesson 7.2 — CSV to RDF Mapping
│   │   ├── 7.2.1 — Headers and row identifiers
│   │   ├── 7.2.2 — Constructing IRIs from keys
│   │   ├── 7.2.3 — Converting datatypes and missing cells
│   │   ├── 7.2.4 — Mapping relationships from foreign keys
│   │   ├── 7.2.5 — Generating valid Turtle
│   │   └── 7.2.6 — Reconciling source and graph counts
│   │
│   ├── Lesson 7.3 — JSON and Hierarchical Source Mapping
│   │   ├── 7.3.1 — Nested objects and arrays
│   │   ├── 7.3.2 — Parent-child identity
│   │   ├── 7.3.3 — Uncertain or missing fields
│   │   ├── 7.3.4 — Flattening versus preserving structure
│   │   ├── 7.3.5 — JSON-LD or mapped transformation choices
│   │   └── 7.3.6 — Validating a converted document
│   │
│   ├── Lesson 7.4 — Named Graph Ingestion
│   │   ├── 7.4.1 — Separating data by source
│   │   ├── 7.4.2 — Assigning graph identifiers
│   │   ├── 7.4.3 — Loading snapshots
│   │   ├── 7.4.4 — Updating individual graph partitions
│   │   ├── 7.4.5 — Tracking graph metadata
│   │   └── 7.4.6 — Querying an imported graph independently
│   │
│   ├── Lesson 7.5 — Data Quality and Entity Resolution
│   │   ├── 7.5.1 — Normalizing source fields
│   │   ├── 7.5.2 — Stable key matching
│   │   ├── 7.5.3 — Candidate similarity versus identity
│   │   ├── 7.5.4 — Merge review and reversible decisions
│   │   ├── 7.5.5 — Preserving source claims
│   │   └── 7.5.6 — Testing false merges and missed matches
│   │
│   └── Lesson 7.6 — Incremental Data Pipelines
│       ├── 7.6.1 — Change capture concepts
│       ├── 7.6.2 — Insert update and delete mapping
│       ├── 7.6.3 — Idempotent batches
│       ├── 7.6.4 — Transaction grouping
│       ├── 7.6.5 — Checkpoints and replay
│       └── 7.6.6 — Reconciling source updates against RDF
│
├── 08. Semantic Reasoning and Inference
│   │
│   ├── Lesson 8.1 — Inference Fundamentals
│   │   ├── 8.1.1 — Asserted versus entailed facts
│   │   ├── 8.1.2 — Rules and premises
│   │   ├── 8.1.3 — Logical entailment
│   │   ├── 8.1.4 — Soundness and completeness concepts
│   │   ├── 8.1.5 — Open-world assumptions
│   │   └── 8.1.6 — Reading explicit and inferred graph statements
│   │
│   ├── Lesson 8.2 — Reasoning in Stardog
│   │   ├── 8.2.1 — Inference schema configuration
│   │   ├── 8.2.2 — Reasoning-enabled queries
│   │   ├── 8.2.3 — Query rewriting approach
│   │   ├── 8.2.4 — Stored data versus inferred answers
│   │   ├── 8.2.5 — Comparing query results with reasoning off and on
│   │   └── 8.2.6 — Interpreting version-specific reasoning support
│   │
│   ├── Lesson 8.3 — Class and Property Inference
│   │   ├── 8.3.1 — Subclass inference
│   │   ├── 8.3.2 — Subproperty inference
│   │   ├── 8.3.3 — Domain and range typing
│   │   ├── 8.3.4 — Inverse relationship inference
│   │   ├── 8.3.5 — Transitive relationships
│   │   └── 8.3.6 — Tracing a chained derivation
│   │
│   ├── Lesson 8.4 — Rules and Derived Relationships
│   │   ├── 8.4.1 — Rule premises and conclusions
│   │   ├── 8.4.2 — Variables and shared bindings
│   │   ├── 8.4.3 — Safe rule construction
│   │   ├── 8.4.4 — Stardog rule support and restrictions
│   │   ├── 8.4.5 — Avoiding ambiguous business rules
│   │   └── 8.4.6 — Testing a derived eligibility relationship
│   │
│   ├── Lesson 8.5 — Open World and Consistency
│   │   ├── 8.5.1 — Unknown versus false
│   │   ├── 8.5.2 — Absence of evidence
│   │   ├── 8.5.3 — Unique-name assumption caveat
│   │   ├── 8.5.4 — Inconsistent assertions
│   │   ├── 8.5.5 — Distinguishing consistency from data completeness
│   │   └── 8.5.6 — Evaluating a contradictory toy ontology
│   │
│   ├── Lesson 8.6 — Reasoning Profiles and Tradeoffs
│   │   ├── 8.6.1 — OWL profile concepts
│   │   ├── 8.6.2 — Expressiveness versus query complexity
│   │   ├── 8.6.3 — Supported profile verification
│   │   ├── 8.6.4 — Schema size and rule interactions
│   │   ├── 8.6.5 — Choosing a minimal schema
│   │   └── 8.6.6 — Comparing result coverage and latency
│   │
│   └── Lesson 8.7 — Debugging and Explaining Inference
│       ├── 8.7.1 — Unexpected inferred answers
│       ├── 8.7.2 — Missing inferred answers
│       ├── 8.7.3 — Schema graph selection
│       ├── 8.7.4 — Inspecting supporting axioms
│       ├── 8.7.5 — Reducing to minimal reproducible examples
│       └── 8.7.6 — Documenting why a result follows
│
├── 09. Virtual Graphs and Data Federation
│   │
│   ├── Lesson 9.1 — Virtual Graph Architecture
│   │   ├── 9.1.1 — Stored versus virtual graphs
│   │   ├── 9.1.2 — Data source connection
│   │   ├── 9.1.3 — Mapping declaration
│   │   ├── 9.1.4 — Native query rewriting
│   │   ├── 9.1.5 — Remote results as RDF bindings
│   │   └── 9.1.6 — Tracing a virtual graph request
│   │
│   ├── Lesson 9.2 — Relational Source Setup
│   │   ├── 9.2.1 — Tables and foreign keys
│   │   ├── 9.2.2 — JDBC driver and connection settings
│   │   ├── 9.2.3 — Read-only source account
│   │   ├── 9.2.4 — Data-source registration
│   │   ├── 9.2.5 — Connectivity tests
│   │   └── 9.2.6 — Keeping connection secrets outside source code
│   │
│   ├── Lesson 9.3 — Mapping Relational Rows
│   │   ├── 9.3.1 — Table-to-class mapping
│   │   ├── 9.3.2 — Key-to-IRI templates
│   │   ├── 9.3.3 — Column-to-predicate mappings
│   │   ├── 9.3.4 — Foreign-key relationship mapping
│   │   ├── 9.3.5 — Null and datatype handling
│   │   └── 9.3.6 — Checking the RDF view of source rows
│   │
│   ├── Lesson 9.4 — Stardog Mapping Languages
│   │   ├── 9.4.1 — Automatic mappings
│   │   ├── 9.4.2 — Stardog Mapping Syntax
│   │   ├── 9.4.3 — R2RML mapping concepts
│   │   ├── 9.4.4 — SMS2 hierarchical mapping concepts
│   │   ├── 9.4.5 — Mappings as versioned assets
│   │   └── 9.4.6 — Comparing generated and explicit mappings
│   │
│   ├── Lesson 9.5 — Registering and Querying Virtual Graphs
│   │   ├── 9.5.1 — Source and mapping registration
│   │   ├── 9.5.2 — Virtual graph identifiers
│   │   ├── 9.5.3 — GRAPH clause and virtual URI
│   │   ├── 9.5.4 — Testing mapped triple patterns
│   │   ├── 9.5.5 — Diagnosing empty results
│   │   └── 9.5.6 — Running a controlled query
│   │
│   ├── Lesson 9.6 — Joining Stored and Virtual Data
│   │   ├── 9.6.1 — Shared entity keys
│   │   ├── 9.6.2 — Joining a stored graph with remote bindings
│   │   ├── 9.6.3 — Multi-source federation
│   │   ├── 9.6.4 — Filter pushdown concepts
│   │   ├── 9.6.5 — Cross-source datatype compatibility
│   │   └── 9.6.6 — Tracing an integrated query result
│   │
│   ├── Lesson 9.7 — Virtual Graph Performance
│   │   ├── 9.7.1 — Mapping selectivity
│   │   ├── 9.7.2 — Native query plans
│   │   ├── 9.7.3 — Remote indexes
│   │   ├── 9.7.4 — Network and transfer costs
│   │   ├── 9.7.5 — Reducing unnecessary cross-source joins
│   │   └── 9.7.6 — Measuring representative workload latency
│   │
│   └── Lesson 9.8 — Virtualization versus Materialization
│       ├── 9.8.1 — Live source dependence
│       ├── 9.8.2 — Freshness and snapshot semantics
│       ├── 9.8.3 — Replication and storage tradeoffs
│       ├── 9.8.4 — Hybrid architectures
│       ├── 9.8.5 — Failure and recovery planning
│       └── 9.8.6 — Selecting an approach for a reporting workload
│
├── 10. SHACL and Data Validation
│   │
│   ├── Lesson 10.1 — Data Quality versus Logical Inference
│   │   ├── 10.1.1 — Validation as checking requirements
│   │   ├── 10.1.2 — Closed-world validation expectations
│   │   ├── 10.1.3 — Open-world reasoning contrast
│   │   ├── 10.1.4 — Shape targets and focus nodes
│   │   ├── 10.1.5 — Constraint violations
│   │   └── 10.1.6 — Comparing validation and inference results
│   │
│   ├── Lesson 10.2 — Node Shapes and Property Shapes
│   │   ├── 10.2.1 — SHACL vocabulary
│   │   ├── 10.2.2 — Target class
│   │   ├── 10.2.3 — Property paths
│   │   ├── 10.2.4 — Minimum and maximum count
│   │   ├── 10.2.5 — Datatype constraints
│   │   └── 10.2.6 — Writing a basic person shape
│   │
│   ├── Lesson 10.3 — Value and Relationship Constraints
│   │   ├── 10.3.1 — Allowed values
│   │   ├── 10.3.2 — Node kind and class constraints
│   │   ├── 10.3.3 — String patterns and lengths
│   │   ├── 10.3.4 — Numeric bounds
│   │   ├── 10.3.5 — Nested shapes
│   │   └── 10.3.6 — Validating an order against a shape
│   │
│   ├── Lesson 10.4 — Validation Reports and Remediation
│   │   ├── 10.4.1 — Conformance status
│   │   ├── 10.4.2 — Focus node and result path
│   │   ├── 10.4.3 — Severity and message
│   │   ├── 10.4.4 — Finding source data responsibility
│   │   ├── 10.4.5 — Correcting rather than suppressing errors
│   │   └── 10.4.6 — Rechecking a repaired dataset
│   │
│   └── Lesson 10.5 — Stardog Constraints and Quality Gates
│       ├── 10.5.1 — Supported SHACL configuration
│       ├── 10.5.2 — Validation execution and version checks
│       ├── 10.5.3 — Pre-import versus post-import checks
│       ├── 10.5.4 — Handling virtual source limitations
│       ├── 10.5.5 — Release acceptance criteria
│       └── 10.5.6 — Building a repeatable validation gate
│
├── 11. APIs and Application Integration
│   │
│   ├── Lesson 11.1 — HTTP and SPARQL Protocol
│   │   ├── 11.1.1 — HTTP requests and methods
│   │   ├── 11.1.2 — Endpoint and database selection
│   │   ├── 11.1.3 — Authentication
│   │   ├── 11.1.4 — Content negotiation
│   │   ├── 11.1.5 — Result parsing
│   │   └── 11.1.6 — Making an authorized read-only query
│   │
│   ├── Lesson 11.2 — Programmatic Access with Python
│   │   ├── 11.2.1 — Installing a supported client or HTTP library
│   │   ├── 11.2.2 — Connection and secrets configuration
│   │   ├── 11.2.3 — Parameterized value handling
│   │   ├── 11.2.4 — Executing and parsing SELECT
│   │   ├── 11.2.5 — Transactions and error handling
│   │   └── 11.2.6 — Building a small query client
│   │
│   ├── Lesson 11.3 — Java and RDF Framework Integration
│   │   ├── 11.3.1 — JVM client dependencies
│   │   ├── 11.3.2 — Connection lifecycle
│   │   ├── 11.3.3 — RDF term objects
│   │   ├── 11.3.4 — Executing read and write operations
│   │   ├── 11.3.5 — Transaction cleanup
│   │   └── 11.3.6 — Testing integration with an isolated graph
│   │
│   ├── Lesson 11.4 — Graph Exploration and Application Queries
│   │   ├── 11.4.1 — Entity search
│   │   ├── 11.4.2 — Neighborhood expansion
│   │   ├── 11.4.3 — Path results
│   │   ├── 11.4.4 — Pagination and resource limits
│   │   ├── 11.4.5 — Mapping RDF result to application objects
│   │   └── 11.4.6 — Building an entity detail view
│   │
│   └── Lesson 11.5 — BI and Semantic Analytics Integration
│       ├── 11.5.1 — Business metrics and dimensions
│       ├── 11.5.2 — Shared semantic definitions
│       ├── 11.5.3 — Graph query results as tables
│       ├── 11.5.4 — Supported SQL or BI connectivity verification
│       ├── 11.5.5 — Access-controlled reporting
│       └── 11.5.6 — Validating a cross-source report
│
├── 12. Knowledge Graphs for LLMs and GraphRAG
│   │
│   ├── Lesson 12.1 — LLMs and External Knowledge
│   │   ├── 12.1.1 — Language models and token context
│   │   ├── 12.1.2 — Model parameters versus retrieved facts
│   │   ├── 12.1.3 — Grounding and hallucination
│   │   ├── 12.1.4 — Knowledge graph evidence
│   │   ├── 12.1.5 — Provenance and freshness
│   │   └── 12.1.6 — Answering from retrieved facts
│   │
│   ├── Lesson 12.2 — Text-to-SPARQL and Semantic Search
│   │   ├── 12.2.1 — User intent and entity extraction
│   │   ├── 12.2.2 — Schema and vocabulary context
│   │   ├── 12.2.3 — Generating SPARQL with an LLM
│   │   ├── 12.2.4 — Validating read-only queries
│   │   ├── 12.2.5 — Execution and result interpretation
│   │   └── 12.2.6 — Handling unsupported questions safely
│   │
│   ├── Lesson 12.3 — Graph Retrieval and Evidence Selection
│   │   ├── 12.3.1 — Entity linking to graph identifiers
│   │   ├── 12.3.2 — Neighbor and path retrieval
│   │   ├── 12.3.3 — Selecting relevant subgraphs
│   │   ├── 12.3.4 — Ranking graph evidence
│   │   ├── 12.3.5 — Token-budgeted serialization
│   │   └── 12.3.6 — Inspecting multi-hop evidence
│   │
│   ├── Lesson 12.4 — GraphRAG Pipeline with Stardog
│   │   ├── 12.4.1 — Document and structured sources
│   │   ├── 12.4.2 — Mapping entities to graph identifiers
│   │   ├── 12.4.3 — Query planning and retrieval
│   │   ├── 12.4.4 — Combining graph and text results
│   │   ├── 12.4.5 — Grounded answer and citations
│   │   └── 12.4.6 — Tracing retrieval to final response
│   │
│   ├── Lesson 12.5 — Context Engineering with Semantic Layers
│   │   ├── 12.5.1 — Context components and constraints
│   │   ├── 12.5.2 — Ontology as schema context
│   │   ├── 12.5.3 — Selecting facts rather than dumping graphs
│   │   ├── 12.5.4 — Dynamic graph retrieval
│   │   ├── 12.5.5 — Evidence ordering and conflict handling
│   │   └── 12.5.6 — Comparing context with and without semantic facts
│   │
│   └── Lesson 12.6 — Evaluating Knowledge-Grounded AI
│       ├── 12.6.1 — Question and reference dataset
│       ├── 12.6.2 — Entity-link accuracy
│       ├── 12.6.3 — Query correctness
│       ├── 12.6.4 — Evidence coverage and attribution
│       ├── 12.6.5 — Answer groundedness and abstention
│       └── 12.6.6 — Measuring latency and access-control failures
│
├── 13. Security Performance and Deployment
│   │
│   ├── Lesson 13.1 — Authentication and Authorization
│   │   ├── 13.1.1 — Server identity and user accounts
│   │   ├── 13.1.2 — Roles and permissions
│   │   ├── 13.1.3 — Least privilege
│   │   ├── 13.1.4 — Database and named graph access verification
│   │   ├── 13.1.5 — Virtual source and graph permissions
│   │   └── 13.1.6 — Testing allowed and denied operations
│   │
│   ├── Lesson 13.2 — Connection and Data Protection
│   │   ├── 13.2.1 — TLS and trusted endpoints
│   │   ├── 13.2.2 — Secret management
│   │   ├── 13.2.3 — Read-only source credentials
│   │   ├── 13.2.4 — Sensitive data in graph and query results
│   │   ├── 13.2.5 — Logging and audit considerations
│   │   └── 13.2.6 — Protecting a sandbox integration
│   │
│   ├── Lesson 13.3 — Query Optimization and Monitoring
│   │   ├── 13.3.1 — Query explain plans
│   │   ├── 13.3.2 — Cardinality and selectivity
│   │   ├── 13.3.3 — Join order concepts
│   │   ├── 13.3.4 — Reasoning effect on execution
│   │   ├── 13.3.5 — Query timeouts and workload metrics
│   │   └── 13.3.6 — Diagnosing a slow query
│   │
│   ├── Lesson 13.4 — Deployment and Scaling
│   │   ├── 13.4.1 — Single-server topology
│   │   ├── 13.4.2 — Managed versus self-managed deployment
│   │   ├── 13.4.3 — Storage and memory sizing
│   │   ├── 13.4.4 — High availability options and compatibility
│   │   ├── 13.4.5 — Load and failover testing
│   │   └── 13.4.6 — Designing an operational checklist
│   │
│   └── Lesson 13.5 — Backups Upgrades and Incident Recovery
│       ├── 13.5.1 — Recovery-point and recovery-time objectives
│       ├── 13.5.2 — Backup scheduling and encryption
│       ├── 13.5.3 — Restore rehearsals
│       ├── 13.5.4 — Compatibility and migration checks
│       ├── 13.5.5 — Rollback planning
│       └── 13.5.6 — Responding to service or source failure
│
└── 14. Enterprise Knowledge Graph Projects
    │
    ├── Lesson 14.1 — Product Catalog Knowledge Graph
    │   ├── 14.1.1 — Business questions and vocabulary
    │   ├── 14.1.2 — Sample catalog RDF
    │   ├── 14.1.3 — Category reasoning
    │   ├── 14.1.4 — SPARQL product queries
    │   ├── 14.1.5 — SHACL validation
    │   └── 14.1.6 — Project acceptance checks
    │
    ├── Lesson 14.2 — Supply Chain Virtual Knowledge Graph
    │   ├── 14.2.1 — Supplier and component model
    │   ├── 14.2.2 — Two sample relational sources
    │   ├── 14.2.3 — Mappings and virtual graph setup
    │   ├── 14.2.4 — Cross-source dependency query
    │   ├── 14.2.5 — Freshness and performance tests
    │   └── 14.2.6 — Provenance-based findings
    │
    ├── Lesson 14.3 — Enterprise Semantic Analytics Project
    │   ├── 14.3.1 — Metric definitions and ontology
    │   ├── 14.3.2 — Source identity alignment
    │   ├── 14.3.3 — Hybrid stored and virtual model
    │   ├── 14.3.4 — Permission-scoped queries
    │   ├── 14.3.5 — Report reconciliation
    │   └── 14.3.6 — Schema and mapping evolution plan
    │
    └── Lesson 14.4 — Knowledge Graph AI Assistant Capstone
        ├── 14.4.1 — Designing allowed user questions
        ├── 14.4.2 — Building a small validated graph
        ├── 14.4.3 — Read-only retrieval and context assembly
        ├── 14.4.4 — Evidence-grounded answer generation
        ├── 14.4.5 — Security and evaluation harness
        └── 14.4.6 — Deployment and reproducibility checklist
```

## Reference documentation

- https://docs.stardog.com/
- https://docs.stardog.com/query-stardog/
- https://docs.stardog.com/inference-engine/
- https://docs.stardog.com/virtual-graphs/
- https://www.w3.org/TR/rdf11-concepts/
- https://www.w3.org/TR/sparql11-query/
- https://www.w3.org/TR/owl2-overview/
- https://www.w3.org/TR/shacl/

# Elasticsearch — Syllabus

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
- Treat Elasticsearch as an independent curriculum.
- Some advanced features depend on the Elasticsearch version, deployment type and subscription.

## Complete syllabus tree

```text
Elasticsearch
│
├── 01. Elasticsearch and Search Engine Foundations
│   │
│   ├── Lesson 1.1 — Introduction to Elasticsearch
│   │   ├── 1.1.1 — What Is Elasticsearch?
│   │   ├── 1.1.2 — Search Engines and Databases
│   │   ├── 1.1.3 — Document-Oriented Storage
│   │   ├── 1.1.4 — Search and Analytics Capabilities
│   │   └── 1.1.5 — Real-World Elasticsearch Use Cases
│   │
│   ├── Lesson 1.2 — Full-Text Search Fundamentals
│   │   ├── 1.2.1 — Structured and Unstructured Data
│   │   ├── 1.2.2 — Exact Matching and Text Search
│   │   ├── 1.2.3 — Words, Terms and Tokens
│   │   ├── 1.2.4 — Matching Documents to Queries
│   │   └── 1.2.5 — Introduction to Search Relevance
│   │
│   ├── Lesson 1.3 — Apache Lucene and Inverted Indexes
│   │   ├── 1.3.1 — What Is Apache Lucene?
│   │   ├── 1.3.2 — Forward and Inverted Indexes
│   │   ├── 1.3.3 — Term Dictionaries
│   │   ├── 1.3.4 — Posting Lists and Document References
│   │   └── 1.3.5 — Retrieving Documents Using an Inverted Index
│   │
│   ├── Lesson 1.4 — Elasticsearch Core Building Blocks
│   │   ├── 1.4.1 — Clusters and Nodes
│   │   ├── 1.4.2 — Indexes and Documents
│   │   ├── 1.4.3 — Fields and Document Identifiers
│   │   ├── 1.4.4 — Primary and Replica Shards
│   │   └── 1.4.5 — Relationships Between Core Components
│   │
│   └── Lesson 1.5 — Elasticsearch Ecosystem
│       ├── 1.5.1 — Elasticsearch as the Search Engine
│       ├── 1.5.2 — Kibana and Data Exploration
│       ├── 1.5.3 — Logstash and Data Processing
│       ├── 1.5.4 — Elastic Agent and Data Collection
│       └── 1.5.5 — End-to-End Elastic Stack Data Flow
│
├── 02. Installation, Configuration and Developer Tools
│   │
│   ├── Lesson 2.1 — Setting Up Elasticsearch
│   │   ├── 2.1.1 — Local and Cloud Deployment Options
│   │   ├── 2.1.2 — Operating System and Resource Requirements
│   │   ├── 2.1.3 — Running Elasticsearch Locally
│   │   ├── 2.1.4 — Running Elasticsearch Using Docker
│   │   └── 2.1.5 — Verifying a Running Instance
│   │
│   ├── Lesson 2.2 — Elasticsearch Configuration
│   │   ├── 2.2.1 — Configuration Files and Settings
│   │   ├── 2.2.2 — Cluster and Node Names
│   │   ├── 2.2.3 — Network Interfaces and Ports
│   │   ├── 2.2.4 — Data and Log Directories
│   │   └── 2.2.5 — Static and Dynamic Settings
│   │
│   ├── Lesson 2.3 — Elasticsearch REST API
│   │   ├── 2.3.1 — HTTP Requests and Responses
│   │   ├── 2.3.2 — REST API Endpoints
│   │   ├── 2.3.3 — JSON Request Bodies
│   │   ├── 2.3.4 — Authentication and HTTPS Requests
│   │   └── 2.3.5 — Understanding API Response Codes
│   │
│   ├── Lesson 2.4 — Kibana and Developer Tools
│   │   ├── 2.4.1 — Connecting Kibana to Elasticsearch
│   │   ├── 2.4.2 — Navigating the Kibana Interface
│   │   ├── 2.4.3 — Using the Dev Tools Console
│   │   ├── 2.4.4 — Executing and Inspecting API Requests
│   │   └── 2.4.5 — Exploring Sample Data
│   │
│   └── Lesson 2.5 — Inspecting Cluster Information
│       ├── 2.5.1 — Elasticsearch Info API
│       ├── 2.5.2 — Cluster Health API
│       ├── 2.5.3 — CAT APIs
│       ├── 2.5.4 — Node and Index Statistics
│       └── 2.5.5 — Diagnosing Basic Connection Problems
│
├── 03. Indexes and Document Operations
│   │
│   ├── Lesson 3.1 — Creating and Managing Indexes
│   │   ├── 3.1.1 — Index Naming Conventions
│   │   ├── 3.1.2 — Creating an Index
│   │   ├── 3.1.3 — Index Settings and Mappings
│   │   ├── 3.1.4 — Checking Whether an Index Exists
│   │   └── 3.1.5 — Opening, Closing and Deleting Indexes
│   │
│   ├── Lesson 3.2 — Indexing Documents
│   │   ├── 3.2.1 — JSON Document Structure
│   │   ├── 3.2.2 — Automatically Generated Document IDs
│   │   ├── 3.2.3 — Explicit Document IDs
│   │   ├── 3.2.4 — Creating and Replacing Documents
│   │   └── 3.2.5 — Reading Indexing Responses
│   │
│   ├── Lesson 3.3 — Retrieving Documents
│   │   ├── 3.3.1 — The Get Document API
│   │   ├── 3.3.2 — Retrieving Documents by ID
│   │   ├── 3.3.3 — Understanding the _source Field
│   │   ├── 3.3.4 — Selecting Specific Source Fields
│   │   └── 3.3.5 — Retrieving Multiple Documents
│   │
│   ├── Lesson 3.4 — Updating and Deleting Documents
│   │   ├── 3.4.1 — Full Document Replacement
│   │   ├── 3.4.2 — Partial Document Updates
│   │   ├── 3.4.3 — Upsert Operations
│   │   ├── 3.4.4 — Deleting Individual Documents
│   │   └── 3.4.5 — Document Versioning and Update Conflicts
│   │
│   └── Lesson 3.5 — Bulk Document Operations
│       ├── 3.5.1 — Why Batch Operations Matter
│       ├── 3.5.2 — NDJSON Request Format
│       ├── 3.5.3 — Bulk Index, Create, Update and Delete Actions
│       ├── 3.5.4 — Processing Bulk Operation Results
│       └── 3.5.5 — Handling Partial Failures and Retries
│
├── 04. Mapping and Field Types
│   │
│   ├── Lesson 4.1 — Elasticsearch Mapping Fundamentals
│   │   ├── 4.1.1 — What Is a Mapping?
│   │   ├── 4.1.2 — Dynamic Mapping
│   │   ├── 4.1.3 — Explicit Mapping
│   │   ├── 4.1.4 — Field Type Inference
│   │   └── 4.1.5 — Mapping Conflicts and Schema Evolution
│   │
│   ├── Lesson 4.2 — Text and Keyword Fields
│   │   ├── 4.2.1 — Analyzed Text Fields
│   │   ├── 4.2.2 — Non-Analyzed Keyword Fields
│   │   ├── 4.2.3 — Multi-Fields
│   │   ├── 4.2.4 — Search, Sorting and Aggregation Differences
│   │   └── 4.2.5 — Choosing Between Text and Keyword
│   │
│   ├── Lesson 4.3 — Numeric, Boolean and Date Fields
│   │   ├── 4.3.1 — Integer and Long Fields
│   │   ├── 4.3.2 — Floating-Point and Scaled Float Fields
│   │   ├── 4.3.3 — Boolean Fields
│   │   ├── 4.3.4 — Date Fields and Date Formats
│   │   └── 4.3.5 — Selecting Appropriate Scalar Field Types
│   │
│   ├── Lesson 4.4 — Objects, Arrays and Nested Fields
│   │   ├── 4.4.1 — JSON Objects and Properties
│   │   ├── 4.4.2 — Arrays of Scalar Values
│   │   ├── 4.4.3 — Flattening Arrays of Objects
│   │   ├── 4.4.4 — Nested Field Relationships
│   │   └── 4.4.5 — Object and Nested Mapping Trade-Offs
│   │
│   └── Lesson 4.5 — Advanced Mapping Parameters
│       ├── 4.5.1 — Index and Store Parameters
│       ├── 4.5.2 — Doc Values
│       ├── 4.5.3 — Null Values and Missing Fields
│       ├── 4.5.4 — Dynamic Templates
│       └── 4.5.5 — Controlling Mapping Growth
│
├── 05. Text Analysis and Tokenization
│   │
│   ├── Lesson 5.1 — Text Analysis Fundamentals
│   │   ├── 5.1.1 — Purpose of Text Analysis
│   │   ├── 5.1.2 — Character Filters
│   │   ├── 5.1.3 — Tokenizers
│   │   ├── 5.1.4 — Token Filters
│   │   └── 5.1.5 — The Complete Analysis Pipeline
│   │
│   ├── Lesson 5.2 — Built-In Analyzers
│   │   ├── 5.2.1 — Standard Analyzer
│   │   ├── 5.2.2 — Simple and Whitespace Analyzers
│   │   ├── 5.2.3 — Keyword Analyzer
│   │   ├── 5.2.4 — Stop and Language Analyzers
│   │   └── 5.2.5 — Comparing Analyzer Outputs
│   │
│   ├── Lesson 5.3 — Custom Analyzers
│   │   ├── 5.3.1 — Defining Custom Analysis Settings
│   │   ├── 5.3.2 — Combining Analysis Components
│   │   ├── 5.3.3 — Lowercasing and ASCII Folding
│   │   ├── 5.3.4 — Field-Level Analyzer Configuration
│   │   └── 5.3.5 — Testing Analyzers with the Analyze API
│   │
│   ├── Lesson 5.4 — Stemming, Stop Words and Synonyms
│   │   ├── 5.4.1 — Word Variants and Stemming
│   │   ├── 5.4.2 — Stop Word Removal
│   │   ├── 5.4.3 — Synonym Expansion
│   │   ├── 5.4.4 — Multi-Word Synonyms
│   │   └── 5.4.5 — Managing Synonym Rules
│   │
│   └── Lesson 5.5 — Index-Time and Search-Time Analysis
│       ├── 5.5.1 — Analyzing Documents During Indexing
│       ├── 5.5.2 — Analyzing Incoming Search Queries
│       ├── 5.5.3 — Search Analyzer Configuration
│       ├── 5.5.4 — Keyword Normalizers
│       └── 5.5.5 — Diagnosing Analysis Mismatches
│
├── 06. Query DSL and Essential Search Operations
│   │
│   ├── Lesson 6.1 — Search API Fundamentals
│   │   ├── 6.1.1 — The Search API
│   │   ├── 6.1.2 — Searching an Index
│   │   ├── 6.1.3 — Searching Multiple Indexes
│   │   ├── 6.1.4 — Search Hits and Total Results
│   │   └── 6.1.5 — Understanding Search Responses
│   │
│   ├── Lesson 6.2 — Query DSL Structure
│   │   ├── 6.2.1 — JSON-Based Query Expressions
│   │   ├── 6.2.2 — Leaf Queries
│   │   ├── 6.2.3 — Compound Queries
│   │   ├── 6.2.4 — Query and Filter Contexts
│   │   └── 6.2.5 — Match-All and Match-None Queries
│   │
│   ├── Lesson 6.3 — Term-Level Queries
│   │   ├── 6.3.1 — Term Queries
│   │   ├── 6.3.2 — Terms Queries
│   │   ├── 6.3.3 — Range Queries
│   │   ├── 6.3.4 — Exists Queries
│   │   └── 6.3.5 — ID-Based Queries
│   │
│   ├── Lesson 6.4 — Full-Text Queries
│   │   ├── 6.4.1 — Match Queries
│   │   ├── 6.4.2 — Match Phrase Queries
│   │   ├── 6.4.3 — Multi-Match Queries
│   │   ├── 6.4.4 — Match Operators and Minimum Should Match
│   │   └── 6.4.5 — Selecting Full-Text Query Types
│   │
│   └── Lesson 6.5 — Boolean Queries
│       ├── 6.5.1 — Must Clauses
│       ├── 6.5.2 — Should Clauses
│       ├── 6.5.3 — Filter Clauses
│       ├── 6.5.4 — Must-Not Clauses
│       └── 6.5.5 — Building Combined Search Conditions
│
├── 07. Search Relevance and Scoring
│   │
│   ├── Lesson 7.1 — Search Relevance Fundamentals
│   │   ├── 7.1.1 — What Makes a Search Result Relevant?
│   │   ├── 7.1.2 — The Search Score
│   │   ├── 7.1.3 — Term Frequency
│   │   ├── 7.1.4 — Inverse Document Frequency
│   │   └── 7.1.5 — Document Length Normalization
│   │
│   ├── Lesson 7.2 — BM25 Scoring
│   │   ├── 7.2.1 — Introduction to BM25
│   │   ├── 7.2.2 — Term Frequency Saturation
│   │   ├── 7.2.3 — BM25 k1 and b Parameters
│   │   ├── 7.2.4 — Calculating Example Relevance Scores
│   │   └── 7.2.5 — Ranking Documents by BM25
│   │
│   ├── Lesson 7.3 — Boosting and Custom Ranking
│   │   ├── 7.3.1 — Query Boosting
│   │   ├── 7.3.2 — Field-Level Boosting
│   │   ├── 7.3.3 — Constant Score Queries
│   │   ├── 7.3.4 — Function Score Queries
│   │   └── 7.3.5 — Combining Relevance and Business Signals
│   │
│   ├── Lesson 7.4 — Fuzzy and Partial Matching
│   │   ├── 7.4.1 — Edit Distance
│   │   ├── 7.4.2 — Fuzzy Queries and Fuzziness
│   │   ├── 7.4.3 — Prefix Queries
│   │   ├── 7.4.4 — Wildcard and Regular Expression Queries
│   │   └── 7.4.5 — Accuracy and Performance Trade-Offs
│   │
│   └── Lesson 7.5 — Evaluating Search Quality
│       ├── 7.5.1 — Explaining Document Scores
│       ├── 7.5.2 — Relevance Judgments
│       ├── 7.5.3 — Precision and Recall
│       ├── 7.5.4 — MRR and NDCG Ranking Metrics
│       └── 7.5.5 — Ranking Evaluation and Relevance Tuning
│
├── 08. Advanced Search Features
│   │
│   ├── Lesson 8.1 — Sorting and Field Selection
│   │   ├── 8.1.1 — Sorting by Relevance Score
│   │   ├── 8.1.2 — Sorting by Field Values
│   │   ├── 8.1.3 — Multi-Field Sorting
│   │   ├── 8.1.4 — Handling Missing Sort Values
│   │   └── 8.1.5 — Returning Selected Fields and Metadata
│   │
│   ├── Lesson 8.2 — Pagination and Large Result Sets
│   │   ├── 8.2.1 — From and Size Parameters
│   │   ├── 8.2.2 — Deep Pagination Limitations
│   │   ├── 8.2.3 — Search After Pagination
│   │   ├── 8.2.4 — Point-in-Time Search
│   │   └── 8.2.5 — Scroll API and Bulk Retrieval
│   │
│   ├── Lesson 8.3 — Highlighting and Autocomplete
│   │   ├── 8.3.1 — Search Result Highlighting
│   │   ├── 8.3.2 — Highlight Fragments and Matching Terms
│   │   ├── 8.3.3 — N-Grams and Edge N-Grams
│   │   ├── 8.3.4 — Search-as-You-Type Fields
│   │   └── 8.3.5 — Building Autocomplete Search
│   │
│   ├── Lesson 8.4 — Search Suggestions
│   │   ├── 8.4.1 — Search Suggestion Fundamentals
│   │   ├── 8.4.2 — Term Suggesters
│   │   ├── 8.4.3 — Phrase Suggesters
│   │   ├── 8.4.4 — Completion Suggesters
│   │   └── 8.4.5 — Context-Based Completion
│   │
│   └── Lesson 8.5 — Advanced Query Composition
│       ├── 8.5.1 — Query String and Simple Query String
│       ├── 8.5.2 — Disjunction Max Queries
│       ├── 8.5.3 — Field Collapsing and Grouped Results
│       ├── 8.5.4 — Multi-Search Requests
│       └── 8.5.5 — Reusable Search Templates
│
├── 09. Aggregations and Search Analytics
│   │
│   ├── Lesson 9.1 — Aggregation Fundamentals
│   │   ├── 9.1.1 — Searching Versus Aggregating
│   │   ├── 9.1.2 — Aggregation Request Structure
│   │   ├── 9.1.3 — Metric Aggregations
│   │   ├── 9.1.4 — Bucket Aggregations
│   │   └── 9.1.5 — Pipeline Aggregations
│   │
│   ├── Lesson 9.2 — Metric Aggregations
│   │   ├── 9.2.1 — Minimum and Maximum
│   │   ├── 9.2.2 — Sum and Average
│   │   ├── 9.2.3 — Value Count and Cardinality
│   │   ├── 9.2.4 — Stats and Extended Stats
│   │   └── 9.2.5 — Percentiles and Percentile Ranks
│   │
│   ├── Lesson 9.3 — Bucket Aggregations
│   │   ├── 9.3.1 — Terms Aggregations
│   │   ├── 9.3.2 — Range Aggregations
│   │   ├── 9.3.3 — Histogram Aggregations
│   │   ├── 9.3.4 — Date Histogram Aggregations
│   │   └── 9.3.5 — Filter and Filters Aggregations
│   │
│   ├── Lesson 9.4 — Nested and Pipeline Aggregations
│   │   ├── 9.4.1 — Aggregations Within Buckets
│   │   ├── 9.4.2 — Sibling and Parent Pipelines
│   │   ├── 9.4.3 — Derivative and Cumulative Sum
│   │   ├── 9.4.4 — Bucket Script and Bucket Selector
│   │   └── 9.4.5 — Moving Window Calculations
│   │
│   └── Lesson 9.5 — Advanced Analytics Patterns
│       ├── 9.5.1 — Composite Aggregations and Bucket Pagination
│       ├── 9.5.2 — Top Hits and Top Metrics
│       ├── 9.5.3 — Distributed Aggregation Accuracy
│       ├── 9.5.4 — Faceted Search
│       └── 9.5.5 — Building Analytical Dashboards
│
├── 10. Data Modeling and Specialized Fields
│   │
│   ├── Lesson 10.1 — Designing Search-Oriented Documents
│   │   ├── 10.1.1 — Understanding Application Search Requirements
│   │   ├── 10.1.2 — Document Granularity
│   │   ├── 10.1.3 — Denormalization
│   │   ├── 10.1.4 — Duplicated Data and Consistency
│   │   └── 10.1.5 — Designing Documents Around Queries
│   │
│   ├── Lesson 10.2 — Nested Document Searches
│   │   ├── 10.2.1 — Preserving Object Relationships
│   │   ├── 10.2.2 — Nested Queries
│   │   ├── 10.2.3 — Nested Query Score Modes
│   │   ├── 10.2.4 — Inner Hits
│   │   └── 10.2.5 — Nested and Reverse Nested Aggregations
│   │
│   ├── Lesson 10.3 — Parent-Child Relationships
│   │   ├── 10.3.1 — Join Field Mapping
│   │   ├── 10.3.2 — Indexing Parent and Child Documents
│   │   ├── 10.3.3 — Has-Child and Has-Parent Queries
│   │   ├── 10.3.4 — Routing Related Documents
│   │   └── 10.3.5 — Denormalization Versus Parent-Child Models
│   │
│   ├── Lesson 10.4 — Geospatial Search
│   │   ├── 10.4.1 — Geographic Coordinates and Geo-Point Fields
│   │   ├── 10.4.2 — Geo-Distance Queries
│   │   ├── 10.4.3 — Geographic Bounding Boxes
│   │   ├── 10.4.4 — Geo-Shape Fields and Spatial Relations
│   │   └── 10.4.5 — Geographic Grid Aggregations
│   │
│   └── Lesson 10.5 — Specialized and Runtime Fields
│       ├── 10.5.1 — IP Address Fields
│       ├── 10.5.2 — Range and Flattened Fields
│       ├── 10.5.3 — Wildcard and Rank Feature Fields
│       ├── 10.5.4 — Runtime Fields
│       └── 10.5.5 — Indexed Fields Versus Computed Fields
│
├── 11. Data Ingestion, Transformation and Scripting
│   │
│   ├── Lesson 11.1 — Data Ingestion Fundamentals
│   │   ├── 11.1.1 — Data Sources and Ingestion Workflows
│   │   ├── 11.1.2 — Batch and Streaming Ingestion
│   │   ├── 11.1.3 — Transforming Data into JSON Documents
│   │   ├── 11.1.4 — Duplicate Prevention and Idempotency
│   │   └── 11.1.5 — Ingestion Error Handling
│   │
│   ├── Lesson 11.2 — Ingest Pipelines
│   │   ├── 11.2.1 — Ingest Nodes and Pipelines
│   │   ├── 11.2.2 — Processor Execution Order
│   │   ├── 11.2.3 — Set, Rename and Remove Processors
│   │   ├── 11.2.4 — Date, Convert and JSON Processors
│   │   └── 11.2.5 — Pipeline Simulation and Testing
│   │
│   ├── Lesson 11.3 — Advanced Ingest Processing
│   │   ├── 11.3.1 — Grok and Dissect Processors
│   │   ├── 11.3.2 — GeoIP and Enrichment Processors
│   │   ├── 11.3.3 — Conditional Processor Execution
│   │   ├── 11.3.4 — Handling Pipeline Failures
│   │   └── 11.3.5 — Default and Final Pipelines
│   │
│   ├── Lesson 11.4 — Painless Scripting
│   │   ├── 11.4.1 — Introduction to Painless
│   │   ├── 11.4.2 — Variables and Script Parameters
│   │   ├── 11.4.3 — Accessing Document and Source Fields
│   │   ├── 11.4.4 — Scripted Updates and Calculations
│   │   └── 11.4.5 — Script Contexts and Performance
│   │
│   └── Lesson 11.5 — Mass Updates and Data Migration
│       ├── 11.5.1 — Update by Query
│       ├── 11.5.2 — Delete by Query
│       ├── 11.5.3 — Reindex API
│       ├── 11.5.4 — Throttling, Slicing and Task Monitoring
│       └── 11.5.5 — Transforming Documents During Migration
│
├── 12. Distributed Elasticsearch Architecture
│   │
│   ├── Lesson 12.1 — Nodes and Cluster Coordination
│   │   ├── 12.1.1 — Node Discovery
│   │   ├── 12.1.2 — Master-Eligible and Data Nodes
│   │   ├── 12.1.3 — Ingest and Coordinating Nodes
│   │   ├── 12.1.4 — Cluster State and Master Election
│   │   └── 12.1.5 — Designing Multi-Node Clusters
│   │
│   ├── Lesson 12.2 — Sharding and Document Routing
│   │   ├── 12.2.1 — Why Indexes Are Partitioned
│   │   ├── 12.2.2 — Primary Shard Distribution
│   │   ├── 12.2.3 — Hash-Based Document Routing
│   │   ├── 12.2.4 — Custom Routing
│   │   └── 12.2.5 — Shard Allocation and Rebalancing
│   │
│   ├── Lesson 12.3 — Distributed Writes and Replication
│   │   ├── 12.3.1 — Routing a Write to the Primary Shard
│   │   ├── 12.3.2 — Primary-to-Replica Replication
│   │   ├── 12.3.3 — Write Acknowledgments and Active Shards
│   │   ├── 12.3.4 — Sequence Numbers and Primary Terms
│   │   └── 12.3.5 — Optimistic Concurrency Control
│   │
│   ├── Lesson 12.4 — Distributed Search Execution
│   │   ├── 12.4.1 — Coordinating Search Requests
│   │   ├── 12.4.2 — Scatter-Gather Execution
│   │   ├── 12.4.3 — Query and Fetch Phases
│   │   ├── 12.4.4 — Merging Ranked Shard Results
│   │   └── 12.4.5 — Distributed Term Statistics and Scoring
│   │
│   └── Lesson 12.5 — Lucene Segments and Near Real-Time Search
│       ├── 12.5.1 — Immutable Lucene Segments
│       ├── 12.5.2 — Indexing Buffers and Transaction Logs
│       ├── 12.5.3 — Refresh and Search Visibility
│       ├── 12.5.4 — Flush and Durable Lucene Commits
│       └── 12.5.5 — Segment Merging and Deleted Documents
│
├── 13. Index Lifecycle and Time-Series Data
│   │
│   ├── Lesson 13.1 — Index Templates
│   │   ├── 13.1.1 — Reusable Index Configurations
│   │   ├── 13.1.2 — Component Templates
│   │   ├── 13.1.3 — Composable Index Templates
│   │   ├── 13.1.4 — Index Patterns and Template Priorities
│   │   └── 13.1.5 — Simulating and Testing Templates
│   │
│   ├── Lesson 13.2 — Index Aliases and Rollover
│   │   ├── 13.2.1 — Index Alias Fundamentals
│   │   ├── 13.2.2 — Read and Write Aliases
│   │   ├── 13.2.3 — Filtered Aliases
│   │   ├── 13.2.4 — Atomic Alias Switching
│   │   └── 13.2.5 — Index Rollover Conditions
│   │
│   ├── Lesson 13.3 — Data Streams
│   │   ├── 13.3.1 — Append-Oriented Time-Series Data
│   │   ├── 13.3.2 — Data Stream Templates and Timestamps
│   │   ├── 13.3.3 — Backing Indexes
│   │   ├── 13.3.4 — Writing and Searching Data Streams
│   │   └── 13.3.5 — Data Stream Lifecycle Management
│   │
│   ├── Lesson 13.4 — Index Lifecycle Management
│   │   ├── 13.4.1 — Lifecycle Policies
│   │   ├── 13.4.2 — Hot, Warm and Cold Phases
│   │   ├── 13.4.3 — Frozen and Delete Phases
│   │   ├── 13.4.4 — Lifecycle Actions and Transitions
│   │   └── 13.4.5 — Monitoring ILM Policy Execution
│   │
│   └── Lesson 13.5 — Time-Series Storage Optimization
│       ├── 13.5.1 — Time-Series Data Streams
│       ├── 13.5.2 — Dimensions, Metrics and Timestamps
│       ├── 13.5.3 — Data Tier Allocation
│       ├── 13.5.4 — Downsampling Historical Metrics
│       └── 13.5.5 — Balancing Retention and Storage Costs
│
├── 14. Performance Engineering and Optimization
│   │
│   ├── Lesson 14.1 — Shard and Cluster Capacity Planning
│   │   ├── 14.1.1 — Search and Indexing Workloads
│   │   ├── 14.1.2 — Shard Size and Shard Counts
│   │   ├── 14.1.3 — Oversharding and Resource Overhead
│   │   ├── 14.1.4 — Replica Count and Capacity Trade-Offs
│   │   └── 14.1.5 — Scaling Vertically and Horizontally
│   │
│   ├── Lesson 14.2 — Memory, JVM and Storage
│   │   ├── 14.2.1 — JVM Heap and Garbage Collection
│   │   ├── 14.2.2 — Operating System Filesystem Cache
│   │   ├── 14.2.3 — Fielddata and Doc Values Memory
│   │   ├── 14.2.4 — Circuit Breakers and Memory Protection
│   │   └── 14.2.5 — Disk Throughput and Storage Pressure
│   │
│   ├── Lesson 14.3 — Improving Indexing Performance
│   │   ├── 14.3.1 — Bulk Request Size and Concurrency
│   │   ├── 14.3.2 — Refresh Interval Tuning
│   │   ├── 14.3.3 — Indexing Pressure and Backpressure
│   │   ├── 14.3.4 — Managing Segment Merge Costs
│   │   └── 14.3.5 — Benchmarking Indexing Throughput
│   │
│   ├── Lesson 14.4 — Improving Search Performance
│   │   ├── 14.4.1 — Efficient Filters and Query Selection
│   │   ├── 14.4.2 — Query Cache and Shard Request Cache
│   │   ├── 14.4.3 — Index Sorting
│   │   ├── 14.4.4 — Query Profiling and Expensive Queries
│   │   └── 14.4.5 — Reducing Search Latency
│   │
│   └── Lesson 14.5 — Performance Testing and Benchmarking
│       ├── 14.5.1 — Throughput and Latency Measurements
│       ├── 14.5.2 — Percentile Latency and Tail Performance
│       ├── 14.5.3 — Elasticsearch Rally
│       ├── 14.5.4 — Designing Representative Benchmark Workloads
│       └── 14.5.5 — Identifying Resource Bottlenecks
│
├── 15. Monitoring, Reliability and Disaster Recovery
│   │
│   ├── Lesson 15.1 — Cluster Monitoring
│   │   ├── 15.1.1 — Green, Yellow and Red Cluster Health
│   │   ├── 15.1.2 — Node Resource Utilization
│   │   ├── 15.1.3 — Indexing and Search Statistics
│   │   ├── 15.1.4 — Thread Pools, Queues and Rejections
│   │   └── 15.1.5 — Slow Logs and Operational Alerts
│   │
│   ├── Lesson 15.2 — Cluster Fault Tolerance
│   │   ├── 15.2.1 — Node and Shard Failures
│   │   ├── 15.2.2 — Replica Promotion
│   │   ├── 15.2.3 — Shard Recovery
│   │   ├── 15.2.4 — Allocation Awareness and Failure Domains
│   │   └── 15.2.5 — Maintaining Quorum and Availability
│   │
│   ├── Lesson 15.3 — Snapshots and Restoration
│   │   ├── 15.3.1 — Snapshots Versus Replicas
│   │   ├── 15.3.2 — Snapshot Repositories
│   │   ├── 15.3.3 — Incremental Snapshot Storage
│   │   ├── 15.3.4 — Restoring Indexes and Cluster Data
│   │   └── 15.3.5 — Snapshot Lifecycle Management
│   │
│   ├── Lesson 15.4 — Troubleshooting Elasticsearch
│   │   ├── 15.4.1 — Unassigned Shards
│   │   ├── 15.4.2 — Disk Watermarks and Write Blocks
│   │   ├── 15.4.3 — Out-of-Memory and Circuit Breaker Errors
│   │   ├── 15.4.4 — Search Timeouts and Request Rejections
│   │   └── 15.4.5 — Using Allocation Explain and Diagnostic APIs
│   │
│   └── Lesson 15.5 — Multi-Cluster Operations and Maintenance
│       ├── 15.5.1 — Remote Cluster Connections
│       ├── 15.5.2 — Cross-Cluster Search
│       ├── 15.5.3 — Cross-Cluster Replication
│       ├── 15.5.4 — Recovery Objectives and Disaster Recovery Planning
│       └── 15.5.5 — Rolling Upgrades and Compatibility Checks
│
├── 16. Elasticsearch Security
│   │
│   ├── Lesson 16.1 — Security Architecture
│   │   ├── 16.1.1 — Elasticsearch Security Boundaries
│   │   ├── 16.1.2 — Authentication and Authorization
│   │   ├── 16.1.3 — HTTP and Transport Layer Security
│   │   ├── 16.1.4 — TLS Certificates and Trust
│   │   └── 16.1.5 — Secure Network Exposure
│   │
│   ├── Lesson 16.2 — Authentication
│   │   ├── 16.2.1 — Built-In and Native Users
│   │   ├── 16.2.2 — Authentication Realms
│   │   ├── 16.2.3 — API Keys
│   │   ├── 16.2.4 — Service Accounts and Tokens
│   │   └── 16.2.5 — External Identity Provider Integration
│   │
│   ├── Lesson 16.3 — Roles and Authorization
│   │   ├── 16.3.1 — Role-Based Access Control
│   │   ├── 16.3.2 — Cluster Privileges
│   │   ├── 16.3.3 — Index Privileges
│   │   ├── 16.3.4 — Role Mapping
│   │   └── 16.3.5 — Applying Least-Privilege Access
│   │
│   ├── Lesson 16.4 — Data-Level Security
│   │   ├── 16.4.1 — Index-Level Data Isolation
│   │   ├── 16.4.2 — Document-Level Security
│   │   ├── 16.4.3 — Field-Level Security
│   │   ├── 16.4.4 — Multi-Tenant Access Models
│   │   └── 16.4.5 — Protecting Sensitive Indexed Data
│   │
│   └── Lesson 16.5 — Production Security Management
│       ├── 16.5.1 — Secrets and Secure Settings
│       ├── 16.5.2 — Credential and Certificate Rotation
│       ├── 16.5.3 — Audit Logging
│       ├── 16.5.4 — Security Monitoring and Patch Management
│       └── 16.5.5 — Production Security Validation
│
├── 17. Vector Search, Semantic Search and RAG
│   │
│   ├── Lesson 17.1 — Semantic Search Fundamentals
│   │   ├── 17.1.1 — Lexical Search Versus Semantic Search
│   │   ├── 17.1.2 — Text Embeddings
│   │   ├── 17.1.3 — Vector Dimensions
│   │   ├── 17.1.4 — Semantic Similarity
│   │   └── 17.1.5 — Embedding-Based Retrieval
│   │
│   ├── Lesson 17.2 — Dense Vector Search
│   │   ├── 17.2.1 — Dense Vector Field Mapping
│   │   ├── 17.2.2 — Cosine Similarity
│   │   ├── 17.2.3 — Dot Product and Euclidean Distance
│   │   ├── 17.2.4 — Exact k-Nearest Neighbor Search
│   │   └── 17.2.5 — Approximate k-Nearest Neighbor Search
│   │
│   ├── Lesson 17.3 — Vector Indexing and Retrieval
│   │   ├── 17.3.1 — HNSW Graph Fundamentals
│   │   ├── 17.3.2 — Graph Construction and Traversal
│   │   ├── 17.3.3 — Candidate Selection and Metadata Filtering
│   │   ├── 17.3.4 — Vector Quantization
│   │   └── 17.3.5 — Retrieval Recall, Latency and Memory Trade-Offs
│   │
│   ├── Lesson 17.4 — Sparse and Hybrid Search
│   │   ├── 17.4.1 — Sparse Vector Representations
│   │   ├── 17.4.2 — Learned Sparse Retrieval and ELSER
│   │   ├── 17.4.3 — Combining Lexical and Vector Results
│   │   ├── 17.4.4 — Reciprocal Rank Fusion
│   │   └── 17.4.5 — Semantic Reranking
│   │
│   └── Lesson 17.5 — Elasticsearch for RAG Applications
│       ├── 17.5.1 — Document Chunking and Metadata Design
│       ├── 17.5.2 — Inference Endpoints and Semantic Text Fields
│       ├── 17.5.3 — Indexing and Retrieving Knowledge Chunks
│       ├── 17.5.4 — Passing Retrieved Context to Language Models
│       └── 17.5.5 — Evaluating Retrieval and Answer Grounding
│
└── 18. Integrations and Real-World Applications
    │
    ├── Lesson 18.1 — Application Integration
    │   ├── 18.1.1 — Elasticsearch Client Libraries
    │   ├── 18.1.2 — Connecting Applications to Elasticsearch
    │   ├── 18.1.3 — Building Indexing and Search Services
    │   ├── 18.1.4 — Connection Pools, Timeouts and Retries
    │   └── 18.1.5 — Synchronizing Primary Database Changes
    │
    ├── Lesson 18.2 — E-Commerce Search Project
    │   ├── 18.2.1 — Product Catalog Mapping
    │   ├── 18.2.2 — Product Search and Attribute Filtering
    │   ├── 18.2.3 — Categories, Facets and Price Ranges
    │   ├── 18.2.4 — Popularity and Availability Ranking
    │   └── 18.2.5 — Designing the Complete Product Search Flow
    │
    ├── Lesson 18.3 — Centralized Logging Project
    │   ├── 18.3.1 — Collecting Application and System Logs
    │   ├── 18.3.2 — Parsing Logs into Structured Events
    │   ├── 18.3.3 — Elastic Common Schema
    │   ├── 18.3.4 — Searching and Aggregating Log Events
    │   └── 18.3.5 — Creating Operational Dashboards and Alerts
    │
    ├── Lesson 18.4 — Real-Time Analytics Project
    │   ├── 18.4.1 — Designing Event and Metric Documents
    │   ├── 18.4.2 — Streaming Events into Elasticsearch
    │   ├── 18.4.3 — Time-Window Aggregations
    │   ├── 18.4.4 — Elasticsearch Transforms and Entity Summaries
    │   └── 18.4.5 — Building a Real-Time Analytics Dashboard
    │
    └── Lesson 18.5 — Production Search System Capstone
        ├── 18.5.1 — Defining Search Requirements and Architecture
        ├── 18.5.2 — Designing Indexes and Ingestion Pipelines
        ├── 18.5.3 — Implementing and Evaluating Search
        ├── 18.5.4 — Security, Scaling and Recovery Planning
        └── 18.5.5 — End-to-End Testing and Production Readiness
```

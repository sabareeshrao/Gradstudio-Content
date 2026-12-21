# Vector Databases — Syllabus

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
- Treat Vector Databases as an independent, platform-independent curriculum, with product-specific implementation lessons where indicated.

## Complete syllabus tree

```text
Vector Databases
│
├── 01. Introduction to Vector Databases
│   │
│   ├── Lesson 1.1 — Vector Database Fundamentals
│   │   ├── 1.1.1 — What Is a Vector Database?
│   │   ├── 1.1.2 — Representing Information as Vectors
│   │   ├── 1.1.3 — Storing and Retrieving Vector Data
│   │   ├── 1.1.4 — Similarity-Based Information Retrieval
│   │   └── 1.1.5 — Real-World Vector Database Use Cases
│   │
│   ├── Lesson 1.2 — Traditional Databases Versus Vector Databases
│   │   ├── 1.2.1 — Relational Database Searches
│   │   ├── 1.2.2 — Document and Keyword Searches
│   │   ├── 1.2.3 — Exact Matching Versus Similarity Matching
│   │   ├── 1.2.4 — Structured and Unstructured Information
│   │   └── 1.2.5 — Choosing a Database for Retrieval
│   │
│   ├── Lesson 1.3 — Semantic Search Fundamentals
│   │   ├── 1.3.1 — Meaning-Based Retrieval
│   │   ├── 1.3.2 — Word and Sentence Representations
│   │   ├── 1.3.3 — Semantic Similarity Between Documents
│   │   ├── 1.3.4 — Semantic Search Request Flow
│   │   └── 1.3.5 — Strengths and Limitations of Semantic Search
│   │
│   ├── Lesson 1.4 — Vector Database Architecture
│   │   ├── 1.4.1 — Vector Storage Layer
│   │   ├── 1.4.2 — Metadata Storage
│   │   ├── 1.4.3 — Vector Indexing Layer
│   │   ├── 1.4.4 — Query Processing and Ranking
│   │   └── 1.4.5 — End-to-End Vector Retrieval Architecture
│   │
│   └── Lesson 1.5 — Vector Retrieval Ecosystem
│       ├── 1.5.1 — Embedding Models
│       ├── 1.5.2 — Vector Search Libraries
│       ├── 1.5.3 — Dedicated Vector Databases
│       ├── 1.5.4 — Vector-Enabled General-Purpose Databases
│       └── 1.5.5 — Managed and Self-Hosted Deployment Models
│
├── 02. Vector Mathematics and Geometric Foundations
│   │
│   ├── Lesson 2.1 — Understanding Vectors
│   │   ├── 2.1.1 — Scalars and Vectors
│   │   ├── 2.1.2 — Vector Components and Coordinates
│   │   ├── 2.1.3 — Two-Dimensional and Three-Dimensional Vectors
│   │   ├── 2.1.4 — High-Dimensional Vectors
│   │   └── 2.1.5 — Visualizing Vector Representations
│   │
│   ├── Lesson 2.2 — Basic Vector Operations
│   │   ├── 2.2.1 — Vector Addition
│   │   ├── 2.2.2 — Vector Subtraction
│   │   ├── 2.2.3 — Scalar Multiplication
│   │   ├── 2.2.4 — Element-Wise Operations
│   │   └── 2.2.5 — Calculating Vector Centroids
│   │
│   ├── Lesson 2.3 — Vector Magnitude and Normalization
│   │   ├── 2.3.1 — Vector Length and Magnitude
│   │   ├── 2.3.2 — L1 and L2 Norms
│   │   ├── 2.3.3 — Unit Vectors
│   │   ├── 2.3.4 — Calculating Normalized Vectors
│   │   └── 2.3.5 — Effects of Normalization on Retrieval
│   │
│   ├── Lesson 2.4 — Dot Products and Vector Angles
│   │   ├── 2.4.1 — Calculating the Dot Product
│   │   ├── 2.4.2 — Geometric Meaning of Dot Products
│   │   ├── 2.4.3 — Angles Between Vectors
│   │   ├── 2.4.4 — Parallel, Orthogonal and Opposite Vectors
│   │   └── 2.4.5 — Connecting Vector Angles to Similarity
│   │
│   └── Lesson 2.5 — High-Dimensional Vector Spaces
│       ├── 2.5.1 — Dimensions and Feature Spaces
│       ├── 2.5.2 — Clustering and Neighborhoods
│       ├── 2.5.3 — Curse of Dimensionality
│       ├── 2.5.4 — Distance Concentration
│       └── 2.5.5 — PCA and Low-Dimensional Visualization
│
├── 03. Embeddings and Vector Representation
│   │
│   ├── Lesson 3.1 — Embedding Fundamentals
│   │   ├── 3.1.1 — What Is an Embedding?
│   │   ├── 3.1.2 — Features and Learned Representations
│   │   ├── 3.1.3 — Embedding Dimensions
│   │   ├── 3.1.4 — Semantic Relationships in Embedding Spaces
│   │   └── 3.1.5 — Embedding Generation Workflow
│   │
│   ├── Lesson 3.2 — Sparse and Dense Representations
│   │   ├── 3.2.1 — One-Hot Encoding
│   │   ├── 3.2.2 — Bag-of-Words Vectors
│   │   ├── 3.2.3 — TF-IDF Representations
│   │   ├── 3.2.4 — Dense Learned Embeddings
│   │   └── 3.2.5 — Sparse Versus Dense Vector Retrieval
│   │
│   ├── Lesson 3.3 — Text Embedding Models
│   │   ├── 3.3.1 — Word Embeddings
│   │   ├── 3.3.2 — Contextual Token Embeddings
│   │   ├── 3.3.3 — Sentence and Document Embeddings
│   │   ├── 3.3.4 — Pooling and Embedding Generation
│   │   └── 3.3.5 — Bi-Encoders and Query-Document Representations
│   │
│   ├── Lesson 3.4 — Image, Audio and Multimodal Embeddings
│   │   ├── 3.4.1 — Image Feature Embeddings
│   │   ├── 3.4.2 — Audio and Speech Embeddings
│   │   ├── 3.4.3 — Video and Temporal Representations
│   │   ├── 3.4.4 — Shared Multimodal Embedding Spaces
│   │   └── 3.4.5 — Cross-Modal Similarity Search
│   │
│   └── Lesson 3.5 — Selecting and Generating Embeddings
│       ├── 3.5.1 — Open-Source and Hosted Embedding Models
│       ├── 3.5.2 — Domain and Language Requirements
│       ├── 3.5.3 — Token Limits and Input Preparation
│       ├── 3.5.4 — Batch Embedding Generation
│       └── 3.5.5 — Model Compatibility and Embedding Versioning
│
├── 04. Similarity Metrics and Nearest Neighbor Search
│   │
│   ├── Lesson 4.1 — Distance and Similarity Fundamentals
│   │   ├── 4.1.1 — Distance Versus Similarity
│   │   ├── 4.1.2 — Comparing Query and Stored Vectors
│   │   ├── 4.1.3 — Distance-Based Ranking
│   │   ├── 4.1.4 — Similarity-Based Ranking
│   │   └── 4.1.5 — Interpreting Retrieval Scores
│   │
│   ├── Lesson 4.2 — Euclidean and Manhattan Distance
│   │   ├── 4.2.1 — Euclidean Distance Formula
│   │   ├── 4.2.2 — Calculating L2 Distance
│   │   ├── 4.2.3 — Squared Euclidean Distance
│   │   ├── 4.2.4 — Manhattan Distance and L1 Distance
│   │   └── 4.2.5 — Comparing Distance Metric Geometry
│   │
│   ├── Lesson 4.3 — Cosine Similarity
│   │   ├── 4.3.1 — Cosine Similarity Formula
│   │   ├── 4.3.2 — Direction-Based Vector Comparison
│   │   ├── 4.3.3 — Calculating Cosine Similarity
│   │   ├── 4.3.4 — Cosine Distance
│   │   └── 4.3.5 — Normalization and Zero-Vector Handling
│   │
│   ├── Lesson 4.4 — Inner Product and Specialized Metrics
│   │   ├── 4.4.1 — Maximum Inner Product Search
│   │   ├── 4.4.2 — Magnitude Effects on Dot-Product Ranking
│   │   ├── 4.4.3 — Hamming Distance for Binary Vectors
│   │   ├── 4.4.4 — Jaccard Similarity for Set Representations
│   │   └── 4.4.5 — Selecting Metrics for Different Embedding Models
│   │
│   └── Lesson 4.5 — Exact Nearest Neighbor Search
│       ├── 4.5.1 — Nearest Neighbor Search
│       ├── 4.5.2 — k-Nearest Neighbor Retrieval
│       ├── 4.5.3 — Brute-Force Distance Computation
│       ├── 4.5.4 — Top-K Selection and Ranking
│       └── 4.5.5 — Range Search and Similarity Thresholds
│
├── 05. Vector Data Modeling and Storage
│   │
│   ├── Lesson 5.1 — Anatomy of a Vector Record
│   │   ├── 5.1.1 — Unique Vector Identifiers
│   │   ├── 5.1.2 — Dense and Sparse Vector Fields
│   │   ├── 5.1.3 — Payload and Metadata Fields
│   │   ├── 5.1.4 — References to Original Source Data
│   │   └── 5.1.5 — Designing Complete Vector Records
│   │
│   ├── Lesson 5.2 — Collections and Logical Organization
│   │   ├── 5.2.1 — Collections, Indexes and Tables
│   │   ├── 5.2.2 — Namespaces and Partitions
│   │   ├── 5.2.3 — Defining Vector Dimensions and Metrics
│   │   ├── 5.2.4 — Fixed and Flexible Metadata Schemas
│   │   └── 5.2.5 — Organizing Data Around Search Requirements
│   │
│   ├── Lesson 5.3 — Vector Storage Formats
│   │   ├── 5.3.1 — Floating-Point Vector Storage
│   │   ├── 5.3.2 — Float32 and Float16 Representations
│   │   ├── 5.3.3 — Sparse Vector Storage Formats
│   │   ├── 5.3.4 — Integer and Binary Vector Representations
│   │   └── 5.3.5 — Calculating Vector Storage Requirements
│   │
│   ├── Lesson 5.4 — Metadata and Multi-Vector Modeling
│   │   ├── 5.4.1 — Categories, Tags and Attributes
│   │   ├── 5.4.2 — Numeric and Temporal Metadata
│   │   ├── 5.4.3 — Multiple Named Vectors per Record
│   │   ├── 5.4.4 — Token-Level Multi-Vector Representations
│   │   └── 5.4.5 — Designing Parent and Child Vector Records
│   │
│   └── Lesson 5.5 — Index and Collection Lifecycle
│       ├── 5.5.1 — Creating Vector Collections
│       ├── 5.5.2 — Index Configuration
│       ├── 5.5.3 — Inspecting Collection Statistics
│       ├── 5.5.4 — Schema and Index Configuration Changes
│       └── 5.5.5 — Rebuilding and Retiring Collections
│
├── 06. Vector Database Operations and Ingestion
│   │
│   ├── Lesson 6.1 — Setting Up a Vector Database
│   │   ├── 6.1.1 — Local and Hosted Vector Databases
│   │   ├── 6.1.2 — Installation and Container-Based Setup
│   │   ├── 6.1.3 — REST APIs and Client SDKs
│   │   ├── 6.1.4 — Authentication and Connection Configuration
│   │   └── 6.1.5 — Creating a First Vector Collection
│   │
│   ├── Lesson 6.2 — Vector CRUD Operations
│   │   ├── 6.2.1 — Inserting Vector Records
│   │   ├── 6.2.2 — Retrieving Vectors by Identifier
│   │   ├── 6.2.3 — Updating Vectors and Metadata
│   │   ├── 6.2.4 — Upserting Vector Records
│   │   └── 6.2.5 — Deleting Vector Records
│   │
│   ├── Lesson 6.3 — Building Vector Ingestion Pipelines
│   │   ├── 6.3.1 — Collecting Source Documents
│   │   ├── 6.3.2 — Cleaning and Preparing Source Data
│   │   ├── 6.3.3 — Splitting Documents into Retrievable Units
│   │   ├── 6.3.4 — Generating Vectors and Attaching Metadata
│   │   └── 6.3.5 — Batch Insertion and Index Construction
│   │
│   ├── Lesson 6.4 — Executing Vector Search Queries
│   │   ├── 6.4.1 — Constructing Query Vectors
│   │   ├── 6.4.2 — Specifying Top-K Results
│   │   ├── 6.4.3 — Applying Similarity Thresholds
│   │   ├── 6.4.4 — Retrieving Payloads and Scores
│   │   └── 6.4.5 — Batch Query Execution
│   │
│   └── Lesson 6.5 — Maintaining Vector Data Consistency
│       ├── 6.5.1 — Stable Identifiers and Idempotent Writes
│       ├── 6.5.2 — Duplicate Detection
│       ├── 6.5.3 — Synchronizing Source Data Changes
│       ├── 6.5.4 — Handling Partial Ingestion Failures
│       └── 6.5.5 — Validating Vector and Metadata Integrity
│
├── 07. Approximate Nearest Neighbor Search
│   │
│   ├── Lesson 7.1 — Approximate Search Fundamentals
│   │   ├── 7.1.1 — Limitations of Exhaustive Vector Search
│   │   ├── 7.1.2 — Approximate Nearest Neighbor Search
│   │   ├── 7.1.3 — Candidate Generation
│   │   ├── 7.1.4 — Search Space Reduction
│   │   └── 7.1.5 — Accuracy and Latency Trade-Offs
│   │
│   ├── Lesson 7.2 — KD-Trees
│   │   ├── 7.2.1 — Spatial Partitioning
│   │   ├── 7.2.2 — Splitting Vectors by Dimensions
│   │   ├── 7.2.3 — Constructing KD-Trees
│   │   ├── 7.2.4 — Nearest Neighbor Tree Traversal
│   │   └── 7.2.5 — High-Dimensional Search Limitations
│   │
│   ├── Lesson 7.3 — Ball Trees and Metric Trees
│   │   ├── 7.3.1 — Hyperspheres and Spatial Boundaries
│   │   ├── 7.3.2 — Constructing Ball Trees
│   │   ├── 7.3.3 — Triangle Inequality and Branch Pruning
│   │   ├── 7.3.4 — Searching Metric Trees
│   │   └── 7.3.5 — Comparing Ball Trees and KD-Trees
│   │
│   ├── Lesson 7.4 — Locality-Sensitive Hashing
│   │   ├── 7.4.1 — Conventional Hashing Versus Similarity Hashing
│   │   ├── 7.4.2 — Random Hyperplane Hashing
│   │   ├── 7.4.3 — Hash Buckets and Collision Probability
│   │   ├── 7.4.4 — Multi-Table and Multi-Probe Search
│   │   └── 7.4.5 — Locality-Sensitive Hashing Trade-Offs
│   │
│   └── Lesson 7.5 — Random Projection Forests
│       ├── 7.5.1 — Random Projection Fundamentals
│       ├── 7.5.2 — Hyperplane-Based Vector Partitioning
│       ├── 7.5.3 — Building Multiple Search Trees
│       ├── 7.5.4 — Candidate Retrieval Using Annoy
│       └── 7.5.5 — Comparing Tree-Based and Hash-Based ANN
│
├── 08. Graph-Based Vector Indexing and HNSW
│   │
│   ├── Lesson 8.1 — Navigable Vector Graphs
│   │   ├── 8.1.1 — Vectors as Graph Nodes
│   │   ├── 8.1.2 — Connecting Similar Vectors
│   │   ├── 8.1.3 — Greedy Graph Traversal
│   │   ├── 8.1.4 — Small-World Network Properties
│   │   └── 8.1.5 — Local Minima and Graph Connectivity
│   │
│   ├── Lesson 8.2 — HNSW Architecture
│   │   ├── 8.2.1 — Hierarchical Navigable Small World
│   │   ├── 8.2.2 — Multiple Graph Layers
│   │   ├── 8.2.3 — Sparse Upper and Dense Lower Layers
│   │   ├── 8.2.4 — Randomized Node Level Assignment
│   │   └── 8.2.5 — Hierarchical Navigation
│   │
│   ├── Lesson 8.3 — HNSW Index Construction
│   │   ├── 8.3.1 — Inserting a New Vector Node
│   │   ├── 8.3.2 — Finding Candidate Neighbors
│   │   ├── 8.3.3 — Selecting and Connecting Neighbors
│   │   ├── 8.3.4 — Understanding the M Parameter
│   │   └── 8.3.5 — Understanding efConstruction
│   │
│   ├── Lesson 8.4 — HNSW Search Execution
│   │   ├── 8.4.1 — Starting from the Graph Entry Point
│   │   ├── 8.4.2 — Traversing Upper Layers
│   │   ├── 8.4.3 — Exploring the Base Layer
│   │   ├── 8.4.4 — Candidate Queues and efSearch
│   │   └── 8.4.5 — Selecting the Final Top-K Neighbors
│   │
│   └── Lesson 8.5 — HNSW Tuning and Maintenance
│       ├── 8.5.1 — Graph Connectivity and Memory Consumption
│       ├── 8.5.2 — Index Construction Time
│       ├── 8.5.3 — Search Breadth and Recall
│       ├── 8.5.4 — Updates, Deletions and Graph Maintenance
│       └── 8.5.5 — Evaluating HNSW Configurations
│
├── 09. Inverted File Indexes and Vector Compression
│   │
│   ├── Lesson 9.1 — Inverted File Index Fundamentals
│   │   ├── 9.1.1 — Clustering Vectors with K-Means
│   │   ├── 9.1.2 — Centroids and Vector Assignment
│   │   ├── 9.1.3 — Constructing Inverted Lists
│   │   ├── 9.1.4 — Training an IVF Index
│   │   └── 9.1.5 — Understanding the nlist Parameter
│   │
│   ├── Lesson 9.2 — IVF Search Execution
│   │   ├── 9.2.1 — Finding Nearby Cluster Centroids
│   │   ├── 9.2.2 — Selecting Candidate Inverted Lists
│   │   ├── 9.2.3 — Understanding the nprobe Parameter
│   │   ├── 9.2.4 — Ranking Candidates Within Selected Lists
│   │   └── 9.2.5 — Recall and Search Cost in IVF
│   │
│   ├── Lesson 9.3 — Scalar and Binary Quantization
│   │   ├── 9.3.1 — Purpose of Vector Quantization
│   │   ├── 9.3.2 — Mapping Floating-Point Values to Discrete Levels
│   │   ├── 9.3.3 — Scalar Quantization
│   │   ├── 9.3.4 — Binary Quantization and Bit Packing
│   │   └── 9.3.5 — Compression Ratio and Quantization Error
│   │
│   ├── Lesson 9.4 — Product Quantization
│   │   ├── 9.4.1 — Splitting Vectors into Subvectors
│   │   ├── 9.4.2 — Training Subvector Codebooks
│   │   ├── 9.4.3 — Encoding Vectors as Compact Codes
│   │   ├── 9.4.4 — Distance Lookup Tables
│   │   └── 9.4.5 — IVF-PQ and Optimized Product Quantization
│   │
│   └── Lesson 9.5 — Composite and Disk-Based ANN Indexes
│       ├── 9.5.1 — Combining Graph and Quantized Indexes
│       ├── 9.5.2 — Memory-Resident Versus Disk-Based Indexes
│       ├── 9.5.3 — DiskANN and SSD-Based Graph Search
│       ├── 9.5.4 — Candidate Rescoring with Original Vectors
│       └── 9.5.5 — Selecting Indexes for Scale and Hardware
│
├── 10. Metadata Filtering and Hybrid Retrieval
│   │
│   ├── Lesson 10.1 — Metadata Filtering
│   │   ├── 10.1.1 — Combining Search and Structured Constraints
│   │   ├── 10.1.2 — Equality and Set-Membership Filters
│   │   ├── 10.1.3 — Numeric and Date Range Filters
│   │   ├── 10.1.4 — Boolean Filter Expressions
│   │   └── 10.1.5 — Filtering by Tags and Nested Attributes
│   │
│   ├── Lesson 10.2 — Filtered Vector Search Execution
│   │   ├── 10.2.1 — Pre-Filtering
│   │   ├── 10.2.2 — Post-Filtering
│   │   ├── 10.2.3 — Integrated Index Filtering
│   │   ├── 10.2.4 — Metadata Indexes and Filter Selectivity
│   │   └── 10.2.5 — Filter Effects on Recall and Latency
│   │
│   ├── Lesson 10.3 — Lexical and Sparse Retrieval
│   │   ├── 10.3.1 — Keyword Matching
│   │   ├── 10.3.2 — Inverted Indexes and Posting Lists
│   │   ├── 10.3.3 — Term Frequency and Inverse Document Frequency
│   │   ├── 10.3.4 — BM25 Ranking
│   │   └── 10.3.5 — Learned Sparse Retrieval
│   │
│   ├── Lesson 10.4 — Hybrid Search and Rank Fusion
│   │   ├── 10.4.1 — Complementary Lexical and Semantic Retrieval
│   │   ├── 10.4.2 — Generating Independent Candidate Lists
│   │   ├── 10.4.3 — Score Normalization
│   │   ├── 10.4.4 — Weighted Score Fusion
│   │   └── 10.4.5 — Reciprocal Rank Fusion
│   │
│   └── Lesson 10.5 — Reranking and Result Diversity
│       ├── 10.5.1 — Two-Stage Retrieval Architecture
│       ├── 10.5.2 — Cross-Encoder Reranking
│       ├── 10.5.3 — Late Interaction and ColBERT
│       ├── 10.5.4 — Maximum Marginal Relevance
│       └── 10.5.5 — Balancing Relevance, Diversity and Latency
│
├── 11. Retrieval Evaluation and Benchmarking
│   │
│   ├── Lesson 11.1 — Retrieval Evaluation Fundamentals
│   │   ├── 11.1.1 — Query and Corpus Test Datasets
│   │   ├── 11.1.2 — Ground-Truth Nearest Neighbors
│   │   ├── 11.1.3 — Human Relevance Judgments
│   │   ├── 11.1.4 — ANN Accuracy Versus Semantic Relevance
│   │   └── 11.1.5 — Designing Repeatable Evaluation Workflows
│   │
│   ├── Lesson 11.2 — Precision and Recall
│   │   ├── 11.2.1 — Relevant and Retrieved Documents
│   │   ├── 11.2.2 — Precision at K
│   │   ├── 11.2.3 — Recall at K
│   │   ├── 11.2.4 — F1 Score and Hit Rate
│   │   └── 11.2.5 — Calculating Retrieval Metrics
│   │
│   ├── Lesson 11.3 — Ranking Quality Metrics
│   │   ├── 11.3.1 — Reciprocal Rank and MRR
│   │   ├── 11.3.2 — Average Precision and MAP
│   │   ├── 11.3.3 — Discounted Cumulative Gain
│   │   ├── 11.3.4 — Normalized Discounted Cumulative Gain
│   │   └── 11.3.5 — Evaluating Alternative Ranked Result Lists
│   │
│   ├── Lesson 11.4 — Vector Search Performance Metrics
│   │   ├── 11.4.1 — Queries per Second
│   │   ├── 11.4.2 — Median and Tail Latency
│   │   ├── 11.4.3 — Index Construction and Ingestion Throughput
│   │   ├── 11.4.4 — Memory and Disk Consumption
│   │   └── 11.4.5 — Recall-Latency Trade-Off Curves
│   │
│   └── Lesson 11.5 — Comparing Retrieval Configurations
│       ├── 11.5.1 — Establishing Exact Search Baselines
│       ├── 11.5.2 — Comparing Embedding Models
│       ├── 11.5.3 — Evaluating Index Hyperparameters
│       ├── 11.5.4 — Benchmarking Filtered and Hybrid Search
│       └── 11.5.5 — Online Experiments and Retrieval Feedback
│
├── 12. Distributed Vector Database Architecture
│   │
│   ├── Lesson 12.1 — Distributed Storage and Sharding
│   │   ├── 12.1.1 — Limitations of Single-Node Vector Storage
│   │   ├── 12.1.2 — Horizontal Data Partitioning
│   │   ├── 12.1.3 — Hash-Based and Range-Based Sharding
│   │   ├── 12.1.4 — Tenant and Custom Shard Routing
│   │   └── 12.1.5 — Balancing Vector Distribution Across Nodes
│   │
│   ├── Lesson 12.2 — Replication and Data Consistency
│   │   ├── 12.2.1 — Replicating Vector Data and Indexes
│   │   ├── 12.2.2 — Leader-Based and Leaderless Replication
│   │   ├── 12.2.3 — Strong and Eventual Consistency
│   │   ├── 12.2.4 — Read and Write Quorum Concepts
│   │   └── 12.2.5 — Consistency and Availability Trade-Offs
│   │
│   ├── Lesson 12.3 — Distributed Vector Search
│   │   ├── 12.3.1 — Query Coordinators
│   │   ├── 12.3.2 — Scatter-Gather Search Execution
│   │   ├── 12.3.3 — Shard-Level Candidate Retrieval
│   │   ├── 12.3.4 — Global Top-K Result Merging
│   │   └── 12.3.5 — Distributed Search Accuracy and Latency
│   │
│   ├── Lesson 12.4 — Distributed Write and Index Pipelines
│   │   ├── 12.4.1 — Write-Ahead Logging
│   │   ├── 12.4.2 — Mutable and Immutable Vector Segments
│   │   ├── 12.4.3 — Background Index Construction
│   │   ├── 12.4.4 — Tombstones and Segment Compaction
│   │   └── 12.4.5 — Search Visibility After Writes
│   │
│   └── Lesson 12.5 — Distributed Scaling and Resource Allocation
│       ├── 12.5.1 — Compute and Storage Separation
│       ├── 12.5.2 — Read and Write Workload Separation
│       ├── 12.5.3 — Shard Rebalancing
│       ├── 12.5.4 — Hot Partitions and Load Skew
│       └── 12.5.5 — Designing Large-Scale Vector Clusters
│
├── 13. Performance Engineering and Optimization
│   │
│   ├── Lesson 13.1 — Vector Database Capacity Planning
│   │   ├── 13.1.1 — Estimating Dataset Size
│   │   ├── 13.1.2 — Vector and Metadata Storage Calculations
│   │   ├── 13.1.3 — Index Memory Overhead
│   │   ├── 13.1.4 — Query Concurrency and Throughput Requirements
│   │   └── 13.1.5 — Choosing Compute and Storage Resources
│   │
│   ├── Lesson 13.2 — Optimizing Vector Ingestion
│   │   ├── 13.2.1 — Batch Size and Parallel Ingestion
│   │   ├── 13.2.2 — Embedding Generation Bottlenecks
│   │   ├── 13.2.3 — Bulk Loading Versus Online Indexing
│   │   ├── 13.2.4 — Backpressure and Queue Management
│   │   └── 13.2.5 — Measuring End-to-End Ingestion Throughput
│   │
│   ├── Lesson 13.3 — Optimizing Vector Search
│   │   ├── 13.3.1 — Tuning Top-K and Candidate Counts
│   │   ├── 13.3.2 — Tuning Graph Search Parameters
│   │   ├── 13.3.3 — Tuning IVF Search Parameters
│   │   ├── 13.3.4 — Query Batching and Payload Selection
│   │   └── 13.3.5 — Reducing End-to-End Retrieval Latency
│   │
│   ├── Lesson 13.4 — Memory and Hardware Optimization
│   │   ├── 13.4.1 — CPU Vector Distance Computation
│   │   ├── 13.4.2 — SIMD-Based Numerical Operations
│   │   ├── 13.4.3 — GPU-Accelerated Vector Search
│   │   ├── 13.4.4 — Memory Mapping and SSD Access
│   │   └── 13.4.5 — Hardware Selection and Resource Trade-Offs
│   │
│   └── Lesson 13.5 — Cost and Efficiency Optimization
│       ├── 13.5.1 — Embedding Generation Costs
│       ├── 13.5.2 — Storage and Compute Costs
│       ├── 13.5.3 — Quantization and Dimensionality Trade-Offs
│       ├── 13.5.4 — Query Caching and Repeated Retrieval
│       └── 13.5.5 — Measuring Cost per Successful Retrieval
│
├── 14. Production Operations and Reliability
│   │
│   ├── Lesson 14.1 — Vector Database Deployment
│   │   ├── 14.1.1 — Single-Node Deployment
│   │   ├── 14.1.2 — Containerized Deployment
│   │   ├── 14.1.3 — Distributed Cluster Deployment
│   │   ├── 14.1.4 — Kubernetes-Based Deployment
│   │   └── 14.1.5 — Managed Service Deployment
│   │
│   ├── Lesson 14.2 — Monitoring and Observability
│   │   ├── 14.2.1 — Collection and Index Health
│   │   ├── 14.2.2 — CPU, Memory and Disk Metrics
│   │   ├── 14.2.3 — Search Latency and Error Rates
│   │   ├── 14.2.4 — Ingestion Lag and Index Build Progress
│   │   └── 14.2.5 — Dashboards, Logs and Operational Alerts
│   │
│   ├── Lesson 14.3 — High Availability and Fault Tolerance
│   │   ├── 14.3.1 — Node and Network Failures
│   │   ├── 14.3.2 — Replica Recovery
│   │   ├── 14.3.3 — Health Checks and Failover
│   │   ├── 14.3.4 — Partial Results and Degraded Operation
│   │   └── 14.3.5 — Availability Across Failure Domains
│   │
│   ├── Lesson 14.4 — Backup and Disaster Recovery
│   │   ├── 14.4.1 — Collection and Index Snapshots
│   │   ├── 14.4.2 — Backing Up Vectors and Metadata
│   │   ├── 14.4.3 — Restoring Collections and Rebuilding Indexes
│   │   ├── 14.4.4 — Recovery Point and Recovery Time Objectives
│   │   └── 14.4.5 — Testing Backup and Recovery Procedures
│   │
│   └── Lesson 14.5 — Troubleshooting and Maintenance
│       ├── 14.5.1 — Vector Dimension and Metric Mismatches
│       ├── 14.5.2 — Missing, Stale and Duplicate Search Results
│       ├── 14.5.3 — Memory Exhaustion and Slow Queries
│       ├── 14.5.4 — Index Corruption and Rebuild Strategies
│       └── 14.5.5 — Rolling Upgrades and Collection Migration
│
├── 15. Security, Privacy and Data Governance
│   │
│   ├── Lesson 15.1 — Vector Database Security Fundamentals
│   │   ├── 15.1.1 — Vector Database Trust Boundaries
│   │   ├── 15.1.2 — Authentication and Authorization
│   │   ├── 15.1.3 — API Keys and Service Identities
│   │   ├── 15.1.4 — Encryption in Transit and at Rest
│   │   └── 15.1.5 — Secure Network Configuration
│   │
│   ├── Lesson 15.2 — Multi-Tenancy and Access Isolation
│   │   ├── 15.2.1 — Shared and Dedicated Collections
│   │   ├── 15.2.2 — Namespace-Based Data Isolation
│   │   ├── 15.2.3 — Tenant-Aware Metadata Filtering
│   │   ├── 15.2.4 — Document-Level Authorization
│   │   └── 15.2.5 — Preventing Cross-Tenant Data Exposure
│   │
│   ├── Lesson 15.3 — Embedding Privacy
│   │   ├── 15.3.1 — Sensitive Information in Source Data
│   │   ├── 15.3.2 — Information Leakage Through Embeddings
│   │   ├── 15.3.3 — Embedding Reconstruction Risks
│   │   ├── 15.3.4 — Redaction and Data Minimization
│   │   └── 15.3.5 — Protecting Embedding Generation Workflows
│   │
│   ├── Lesson 15.4 — Retrieval Security and Data Integrity
│   │   ├── 15.4.1 — Unauthorized Retrieval Risks
│   │   ├── 15.4.2 — Vector and Metadata Poisoning
│   │   ├── 15.4.3 — Malicious Content in Retrieved Documents
│   │   ├── 15.4.4 — Source Validation and Provenance
│   │   └── 15.4.5 — Secure Retrieval and Content Validation
│   │
│   └── Lesson 15.5 — Data Governance and Lifecycle Policies
│       ├── 15.5.1 — Vector Ownership and Data Lineage
│       ├── 15.5.2 — Retention and Expiration Policies
│       ├── 15.5.3 — Source and Derived Vector Deletion
│       ├── 15.5.4 — Audit Logging and Access Reviews
│       └── 15.5.5 — Governing Production Vector Datasets
│
├── 16. Vector Database Platforms and Libraries
│   │
│   ├── Lesson 16.1 — FAISS, HNSWlib and Local Vector Stores
│   │   ├── 16.1.1 — FAISS Index Architecture
│   │   ├── 16.1.2 — Creating Flat and ANN Indexes with FAISS
│   │   ├── 16.1.3 — HNSWlib Graph-Based Search
│   │   ├── 16.1.4 — Chroma Collections and Local Retrieval
│   │   └── 16.1.5 — Libraries Versus Database Services
│   │
│   ├── Lesson 16.2 — PostgreSQL and pgvector
│   │   ├── 16.2.1 — Installing the pgvector Extension
│   │   ├── 16.2.2 — Vector Columns and SQL Storage
│   │   ├── 16.2.3 — Similarity Operators and Ordering
│   │   ├── 16.2.4 — HNSW and IVFFlat Indexes
│   │   └── 16.2.5 — Combining SQL Filters and Vector Search
│   │
│   ├── Lesson 16.3 — Qdrant and Weaviate
│   │   ├── 16.3.1 — Qdrant Collections, Points and Payloads
│   │   ├── 16.3.2 — Qdrant Filtering and Vector Queries
│   │   ├── 16.3.3 — Weaviate Collections and Object Properties
│   │   ├── 16.3.4 — Weaviate Vectorization and Hybrid Search
│   │   └── 16.3.5 — Comparing Qdrant and Weaviate Workflows
│   │
│   ├── Lesson 16.4 — Milvus and Pinecone
│   │   ├── 16.4.1 — Milvus Distributed Architecture
│   │   ├── 16.4.2 — Milvus Collections, Partitions and Indexes
│   │   ├── 16.4.3 — Pinecone Managed Vector Indexes
│   │   ├── 16.4.4 — Pinecone Namespaces and Metadata Filtering
│   │   └── 16.4.5 — Managed Versus Self-Hosted Vector Retrieval
│   │
│   └── Lesson 16.5 — Vector-Enabled Databases
│       ├── 16.5.1 — Elasticsearch Vector and Hybrid Search
│       ├── 16.5.2 — Redis Vector Search
│       ├── 16.5.3 — MongoDB Atlas Vector Search
│       ├── 16.5.4 — Cloud-Native Vector Search Services
│       └── 16.5.5 — Evaluating Vector Database Platform Requirements
│
├── 17. Vector Databases for Retrieval-Augmented Generation
│   │
│   ├── Lesson 17.1 — RAG Architecture
│   │   ├── 17.1.1 — Limitations of Standalone Language Models
│   │   ├── 17.1.2 — Retrieval-Augmented Generation
│   │   ├── 17.1.3 — Knowledge Base and Retriever
│   │   ├── 17.1.4 — Context-Augmented Generation
│   │   └── 17.1.5 — End-to-End RAG Data Flow
│   │
│   ├── Lesson 17.2 — Advanced Document Chunking
│   │   ├── 17.2.1 — Fixed-Size and Overlapping Chunks
│   │   ├── 17.2.2 — Sentence and Paragraph Chunking
│   │   ├── 17.2.3 — Recursive and Structure-Aware Chunking
│   │   ├── 17.2.4 — Semantic Chunking
│   │   └── 17.2.5 — Hierarchical Parent-Child Chunking
│   │
│   ├── Lesson 17.3 — Retrieval Strategies for RAG
│   │   ├── 17.3.1 — Direct Semantic Retrieval
│   │   ├── 17.3.2 — Query Rewriting and Expansion
│   │   ├── 17.3.3 — Multi-Query Retrieval
│   │   ├── 17.3.4 — Hypothetical Document Embeddings
│   │   └── 17.3.5 — Multi-Step Retrieval and Query Decomposition
│   │
│   ├── Lesson 17.4 — Context Assembly and Grounding
│   │   ├── 17.4.1 — Retrieving Original Source Content
│   │   ├── 17.4.2 — Deduplicating Overlapping Chunks
│   │   ├── 17.4.3 — Reranking and Contextual Compression
│   │   ├── 17.4.4 — Context Window and Token Budget Management
│   │   └── 17.4.5 — Source Citations and Answer Grounding
│   │
│   └── Lesson 17.5 — Evaluating and Maintaining RAG Retrieval
│       ├── 17.5.1 — Context Precision and Context Recall
│       ├── 17.5.2 — Answer Faithfulness and Relevance
│       ├── 17.5.3 — Detecting Retrieval and Generation Failures
│       ├── 17.5.4 — Updating Knowledge Base Content
│       └── 17.5.5 — Continuous RAG Retrieval Evaluation
│
├── 18. Specialized Retrieval and Advanced Techniques
│   │
│   ├── Lesson 18.1 — Recommendation Systems
│   │   ├── 18.1.1 — User and Item Embeddings
│   │   ├── 18.1.2 — Similar-Item Recommendations
│   │   ├── 18.1.3 — Personalized Candidate Generation
│   │   ├── 18.1.4 — Cold-Start and Popularity Challenges
│   │   └── 18.1.5 — Recommendation Filtering and Ranking
│   │
│   ├── Lesson 18.2 — Multimodal Search Systems
│   │   ├── 18.2.1 — Image-to-Image Retrieval
│   │   ├── 18.2.2 — Text-to-Image Retrieval
│   │   ├── 18.2.3 — Audio and Video Segment Retrieval
│   │   ├── 18.2.4 — Combining Multiple Modality Scores
│   │   └── 18.2.5 — Building Cross-Modal Search Pipelines
│   │
│   ├── Lesson 18.3 — Duplicate Detection and Anomaly Search
│   │   ├── 18.3.1 — Exact and Near-Duplicate Detection
│   │   ├── 18.3.2 — Similarity Threshold Calibration
│   │   ├── 18.3.3 — Clustering Similar Records
│   │   ├── 18.3.4 — Nearest Neighbor-Based Anomaly Detection
│   │   └── 18.3.5 — Evaluating False Matches and Missed Detections
│   │
│   ├── Lesson 18.4 — Vector Memory for AI Agents
│   │   ├── 18.4.1 — Short-Term and Long-Term Agent Memory
│   │   ├── 18.4.2 — Storing Conversations and Experiences
│   │   ├── 18.4.3 — Combining Semantic Relevance and Recency
│   │   ├── 18.4.4 — Memory Consolidation and Forgetting
│   │   └── 18.4.5 — Retrieving Task-Relevant Agent Memory
│   │
│   └── Lesson 18.5 — Embedding Evolution and Index Migration
│       ├── 18.5.1 — Embedding Drift and Model Changes
│       ├── 18.5.2 — Dimensionality Reduction and Matryoshka Embeddings
│       ├── 18.5.3 — Re-Embedding Existing Datasets
│       ├── 18.5.4 — Parallel Indexes and Shadow Search
│       └── 18.5.5 — Validating and Switching Embedding Versions
│
└── 19. Real-World Projects and Production Architecture
    │
    ├── Lesson 19.1 — Semantic Document Search Project
    │   ├── 19.1.1 — Preparing a Searchable Document Corpus
    │   ├── 19.1.2 — Generating Document Embeddings
    │   ├── 19.1.3 — Creating a Vector Index
    │   ├── 19.1.4 — Building a Semantic Search API
    │   └── 19.1.5 — Evaluating Search Quality
    │
    ├── Lesson 19.2 — E-Commerce Product Discovery Project
    │   ├── 19.2.1 — Modeling Product Records and Attributes
    │   ├── 19.2.2 — Generating Product Text and Image Embeddings
    │   ├── 19.2.3 — Combining Keyword and Vector Retrieval
    │   ├── 19.2.4 — Applying Inventory and Price Filters
    │   └── 19.2.5 — Evaluating Product Discovery and Recommendations
    │
    ├── Lesson 19.3 — Enterprise RAG Knowledge Base Project
    │   ├── 19.3.1 — Ingesting Enterprise Documents
    │   ├── 19.3.2 — Designing Document Chunks and Access Metadata
    │   ├── 19.3.3 — Building Permission-Aware Retrieval
    │   ├── 19.3.4 — Generating Grounded Answers with Citations
    │   └── 19.3.5 — Evaluating Reliability and Information Security
    │
    ├── Lesson 19.4 — Large-Scale Vector Search Project
    │   ├── 19.4.1 — Estimating Million-Scale Vector Requirements
    │   ├── 19.4.2 — Selecting Indexes and Compression Strategies
    │   ├── 19.4.3 — Designing Distributed Ingestion and Search
    │   ├── 19.4.4 — Benchmarking Recall, Throughput and Latency
    │   └── 19.4.5 — Scaling and Optimizing the Retrieval Service
    │
    └── Lesson 19.5 — Production Vector Database Capstone
        ├── 19.5.1 — Designing the Complete Vector Data Architecture
        ├── 19.5.2 — Integrating Embedding, Storage and Retrieval Services
        ├── 19.5.3 — Implementing Security and Lifecycle Management
        ├── 19.5.4 — Monitoring Performance, Availability and Costs
        └── 19.5.5 — End-to-End Testing and Production Readiness
```

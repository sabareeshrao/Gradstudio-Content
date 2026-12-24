# LlamaIndex — Mini Syllabus

**AST-style hierarchical knowledge tree | Beginner-friendly → Applied implementation**

- **Category:** Retrieval-Augmented Generation
- **Sections:** 7
- **Lessons:** 35
- **Sublessons:** 210
- **Structure:** Framework / Library → Section → Lesson → Numbered sublesson
- **Official documentation:** https://developers.llamaindex.ai/python/framework/

## Learning progression

Understand what the tool is, why it exists, what problem it solves, where it fits in the ecosystem, how its mechanism works and how a developer would design a solution around it. No installation or API-first teaching in the opening section. Then progress into setup, a first working example, implementation patterns, constraints and applied projects. Introduce prerequisites where they are first needed; do not assume prior familiarity with the tool.

## Lesson generation rules

- Generate one lesson group per `Lesson <section.lesson ID> —` node; include all six numbered sublessons in order and preserve exact IDs.
- Level 1 Beginner friendly only. Build the idea; teach jargon on the go. No textbook filler, childish analogies or unexplained API names.
- Explain what each concept is, why it matters and where it fits before demonstrating how.
- Opening section: conceptual explanation, architectural illustrations, meaningful comparisons and realistic input/output examples; no setup, boilerplate or code-first teaching.
- Later sections: runnable examples when appropriate, clear inputs, expected outputs, common errors and verification; explain prerequisites before using them.
- Verify version-sensitive packages, APIs, capabilities and deployment options against the official documentation.
- Trace authorized synthetic documents through transformations, retrieval and evidence-backed generation. Distinguish index, vector store, retriever and model. Treat retrieved content as untrusted data.
- Provide static, legible SVG diagrams of real mechanisms; use clear labels and generous spacing without overlaps.

## Section allocation

| Section | Lessons |
|---|---:|
| 01. Understanding LlamaIndex | 5 |
| 02. First document index | 5 |
| 03. Managing ingestion and storage | 5 |
| 04. Retrieval and relevance | 5 |
| 05. Answer generation and context | 5 |
| 06. Conversational and agent workflows | 5 |
| 07. Evaluation and production | 5 |
| **Total** | **35** |

## Complete syllabus tree

```text
LlamaIndex
│
├── 01. Understanding LlamaIndex
│   │
│   ├── Lesson 1.1 — What Is LlamaIndex?
│   │   ├── 1.1.1 — What language models know
│   │   ├── 1.1.2 — Private data outside the model
│   │   ├── 1.1.3 — LlamaIndex as a data-centric AI framework
│   │   ├── 1.1.4 — Retrieval and context augmentation
│   │   ├── 1.1.5 — Agents that use indexes
│   │   └── 1.1.6 — Real knowledge assistant examples
│   │
│   ├── Lesson 1.2 — Why Do We Need LlamaIndex?
│   │   ├── 1.2.1 — Large documents and context limits
│   │   ├── 1.2.2 — Stale model knowledge
│   │   ├── 1.2.3 — Manual ingestion and search code
│   │   ├── 1.2.4 — Reusable retrieval interfaces
│   │   ├── 1.2.5 — Evidence-based answers
│   │   └── 1.2.6 — When simple search is sufficient
│   │
│   ├── Lesson 1.3 — Where LlamaIndex Fits
│   │   ├── 1.3.1 — Document loaders and parsers
│   │   ├── 1.3.2 — Embedding models
│   │   ├── 1.3.3 — Vector databases
│   │   ├── 1.3.4 — Language models
│   │   ├── 1.3.5 — LlamaIndex versus general agent frameworks
│   │   └── 1.3.6 — Mapping the RAG stack
│   │
│   ├── Lesson 1.4 — How LlamaIndex Works
│   │   ├── 1.4.1 — Raw documents
│   │   ├── 1.4.2 — Nodes and metadata
│   │   ├── 1.4.3 — Transformation pipeline
│   │   ├── 1.4.4 — Index and retriever
│   │   ├── 1.4.5 — Response synthesis
│   │   └── 1.4.6 — Follow one question through the system
│   │
│   └── Lesson 1.5 — Designing a Knowledge Application
│       ├── 1.5.1 — User question types
│       ├── 1.5.2 — Authorized source selection
│       ├── 1.5.3 — Retrieval requirements
│       ├── 1.5.4 — Response and source contract
│       ├── 1.5.5 — Quality criteria
│       └── 1.5.6 — Plan update strategy
│
├── 02. First document index
│   │
│   ├── Lesson 2.1 — Install and Run LlamaIndex
│   │   ├── 2.1.1 — Python environment
│   │   ├── 2.1.2 — Core and provider packages
│   │   ├── 2.1.3 — Credentials or local models
│   │   ├── 2.1.4 — Import checks
│   │   ├── 2.1.5 — Read small text files
│   │   └── 2.1.6 — Run first query
│   │
│   ├── Lesson 2.2 — Documents and Readers
│   │   ├── 2.2.1 — Document object
│   │   ├── 2.2.2 — Text and metadata
│   │   ├── 2.2.3 — Directory reader
│   │   ├── 2.2.4 — Supported file readers
│   │   ├── 2.2.5 — Source identity
│   │   └── 2.2.6 — Inspect loaded records
│   │
│   ├── Lesson 2.3 — Nodes and Chunking
│   │   ├── 2.3.1 — Why chunks are useful
│   │   ├── 2.3.2 — Source node links
│   │   ├── 2.3.3 — Chunk size
│   │   ├── 2.3.4 — Overlap
│   │   ├── 2.3.5 — SentenceSplitter
│   │   └── 2.3.6 — Inspect boundaries
│   │
│   ├── Lesson 2.4 — Embeddings and Settings
│   │   ├── 2.4.1 — Text-to-vector representation
│   │   ├── 2.4.2 — Embedding provider
│   │   ├── 2.4.3 — LLM settings
│   │   ├── 2.4.4 — Vector dimension
│   │   ├── 2.4.5 — Consistent model choice
│   │   └── 2.4.6 — Compare similarity scores
│   │
│   └── Lesson 2.5 — Building a Vector Index
│       ├── 2.5.1 — Nodes to vectors
│       ├── 2.5.2 — VectorStoreIndex
│       ├── 2.5.3 — Similarity retrieval
│       ├── 2.5.4 — top_k
│       ├── 2.5.5 — Query engine
│       └── 2.5.6 — Inspect source nodes
│   ────────────────────────────────────────
│
├── 03. Managing ingestion and storage
│   │
│   ├── Lesson 3.1 — Ingestion Pipelines
│   │   ├── 3.1.1 — Transformation stages
│   │   ├── 3.1.2 — Chunk generation
│   │   ├── 3.1.3 — Metadata extraction
│   │   ├── 3.1.4 — Embedding stage
│   │   ├── 3.1.5 — Ingestion cache
│   │   └── 3.1.6 — Inspect results
│   │
│   ├── Lesson 3.2 — Storage Architecture
│   │   ├── 3.2.1 — Document store
│   │   ├── 3.2.2 — Index store
│   │   ├── 3.2.3 — Vector store
│   │   ├── 3.2.4 — StorageContext
│   │   ├── 3.2.5 — Persistence directory
│   │   └── 3.2.6 — Reload index
│   │
│   ├── Lesson 3.3 — External Vector Databases
│   │   ├── 3.3.1 — Backend integration
│   │   ├── 3.3.2 — Collection setup
│   │   ├── 3.3.3 — Embedding dimensions
│   │   ├── 3.3.4 — Metadata mapping
│   │   ├── 3.3.5 — Insert records
│   │   └── 3.3.6 — Retrieve saved vectors
│   │
│   ├── Lesson 3.4 — Incremental Document Updates
│   │   ├── 3.4.1 — Stable source IDs
│   │   ├── 3.4.2 — Content fingerprints
│   │   ├── 3.4.3 — Detect changed data
│   │   ├── 3.4.4 — Update or delete nodes
│   │   ├── 3.4.5 — Avoid stale chunks
│   │   └── 3.4.6 — Test refreshed queries
│   │
│   └── Lesson 3.5 — Metadata and Access Boundaries
│       ├── 3.5.1 — Metadata fields
│       ├── 3.5.2 — Filter syntax
│       ├── 3.5.3 — Tenant identity
│       ├── 3.5.4 — Authorized retrieval
│       ├── 3.5.5 — Missing filter test
│       └── 3.5.6 — Verify isolation
│
├── 04. Retrieval and relevance
│   │
│   ├── Lesson 4.1 — Using Retrievers
│   │   ├── 4.1.1 — Query representation
│   │   ├── 4.1.2 — as_retriever
│   │   ├── 4.1.3 — NodeWithScore
│   │   ├── 4.1.4 — Candidate list
│   │   ├── 4.1.5 — Similarity score limits
│   │   └── 4.1.6 — Inspect evidence
│   │
│   ├── Lesson 4.2 — Keyword and Vector Retrieval
│   │   ├── 4.2.1 — Exact matching
│   │   ├── 4.2.2 — Semantic matching
│   │   ├── 4.2.3 — Hybrid approaches
│   │   ├── 4.2.4 — Fusion
│   │   ├── 4.2.5 — Backend prerequisites
│   │   └── 4.2.6 — Compare query cases
│   │
│   ├── Lesson 4.3 — Reranking Candidates
│   │   ├── 4.3.1 — Why initial ranking may fail
│   │   ├── 4.3.2 — Candidate set
│   │   ├── 4.3.3 — Reranker model
│   │   ├── 4.3.4 — Top-N selection
│   │   ├── 4.3.5 — Latency tradeoff
│   │   └── 4.3.6 — Compare selected evidence
│   │
│   ├── Lesson 4.4 — Hierarchical Retrieval
│   │   ├── 4.4.1 — Small child chunks
│   │   ├── 4.4.2 — Larger parent context
│   │   ├── 4.4.3 — Node relationships
│   │   ├── 4.4.4 — Auto-merging pattern
│   │   ├── 4.4.5 — Context budget
│   │   └── 4.4.6 — Coverage example
│   │
│   └── Lesson 4.5 — Evaluating Retrieval Quality
│       ├── 4.5.1 — Labeled document relevance
│       ├── 4.5.2 — Hit rate
│       ├── 4.5.3 — MRR
│       ├── 4.5.4 — Recall at k
│       ├── 4.5.5 — Failure categories
│       └── 4.5.6 — Compare configurations
│   ────────────────────────────────────────
│
├── 05. Answer generation and context
│   │
│   ├── Lesson 5.1 — Query Engine Architecture
│   │   ├── 5.1.1 — Retriever call
│   │   ├── 5.1.2 — Retrieved nodes
│   │   ├── 5.1.3 — Prompt assembly
│   │   ├── 5.1.4 — LLM synthesis
│   │   ├── 5.1.5 — Response object
│   │   └── 5.1.6 — Source references
│   │
│   ├── Lesson 5.2 — Response Synthesis Strategies
│   │   ├── 5.2.1 — Compact context
│   │   ├── 5.2.2 — Refine sequence
│   │   ├── 5.2.3 — Long evidence sets
│   │   ├── 5.2.4 — Token limits
│   │   ├── 5.2.5 — Order sensitivity
│   │   └── 5.2.6 — Compare outputs
│   │
│   ├── Lesson 5.3 — Prompt Templates
│   │   ├── 5.3.1 — System versus task instructions
│   │   ├── 5.3.2 — Template variables
│   │   ├── 5.3.3 — Retrieved context placement
│   │   ├── 5.3.4 — Missing evidence handling
│   │   ├── 5.3.5 — Injection boundary
│   │   └── 5.3.6 — Test prompts
│   │
│   ├── Lesson 5.4 — Citations and Grounding
│   │   ├── 5.4.1 — Source-node provenance
│   │   ├── 5.4.2 — Citation query engine
│   │   ├── 5.4.3 — Supporting excerpts
│   │   ├── 5.4.4 — Claim-source matching
│   │   ├── 5.4.5 — Unanswerable question
│   │   └── 5.4.6 — Citation verification
│   │
│   └── Lesson 5.5 — Structured Responses
│       ├── 5.5.1 — Expected fields
│       ├── 5.5.2 — Supported structured output mechanism
│       ├── 5.5.3 — Parse and validate
│       ├── 5.5.4 — Missing values
│       ├── 5.5.5 — Evidence per field
│       └── 5.5.6 — Test result shape
│
├── 06. Conversational and agent workflows
│   │
│   ├── Lesson 6.1 — Conversational Querying
│   │   ├── 6.1.1 — Follow-up context
│   │   ├── 6.1.2 — Chat engine or supported equivalent
│   │   ├── 6.1.3 — Session history
│   │   ├── 6.1.4 — Retrieval reformulation
│   │   ├── 6.1.5 — Reset
│   │   └── 6.1.6 — Compare single-turn query
│   │
│   ├── Lesson 6.2 — Memory and User Isolation
│   │   ├── 6.2.1 — Conversation context
│   │   ├── 6.2.2 — Current memory APIs
│   │   ├── 6.2.3 — Token bounds
│   │   ├── 6.2.4 — Stored facts
│   │   ├── 6.2.5 — User namespace
│   │   └── 6.2.6 — Privacy-aware test
│   │
│   ├── Lesson 6.3 — Query Engines as Tools
│   │   ├── 6.3.1 — Tool abstraction
│   │   ├── 6.3.2 — Description
│   │   ├── 6.3.3 — Query input
│   │   ├── 6.3.4 — Tool result
│   │   ├── 6.3.5 — Agent calls
│   │   └── 6.3.6 — Trace authorized lookup
│   │
│   ├── Lesson 6.4 — Multi-Index Routing
│   │   ├── 6.4.1 — Separate knowledge collections
│   │   ├── 6.4.2 — Tool or index descriptions
│   │   ├── 6.4.3 — Router decision
│   │   ├── 6.4.4 — Fallback
│   │   ├── 6.4.5 — Cross-index limits
│   │   └── 6.4.6 — Evaluate routing
│   │
│   └── Lesson 6.5 — Event-Driven Workflows
│       ├── 6.5.1 — Workflow events
│       ├── 6.5.2 — Start and stop events
│       ├── 6.5.3 — Step functions
│       ├── 6.5.4 — Shared context
│       ├── 6.5.5 — Async execution
│       └── 6.5.6 — Trace document process
│   ────────────────────────────────────────
│
└── 07. Evaluation and production
    │
    ├── Lesson 7.1 — Answer Quality Evaluation
    │   ├── 7.1.1 — Groundedness
    │   ├── 7.1.2 — Relevance
    │   ├── 7.1.3 — Completeness
    │   ├── 7.1.4 — Reference responses
    │   ├── 7.1.5 — Evaluator uncertainty
    │   └── 7.1.6 — Regression suite
    │
    ├── Lesson 7.2 — Tracing and Debugging
    │   ├── 7.2.1 — Instrumentation events
    │   ├── 7.2.2 — Retrieval inspection
    │   ├── 7.2.3 — Token usage
    │   ├── 7.2.4 — Timing
    │   ├── 7.2.5 — Redacted traces
    │   └── 7.2.6 — Diagnose failure
    │
    ├── Lesson 7.3 — Serving a RAG Application
    │   ├── 7.3.1 — Startup and index loading
    │   ├── 7.3.2 — Authenticated endpoint
    │   ├── 7.3.3 — Input validation
    │   ├── 7.3.4 — Streaming support
    │   ├── 7.3.5 — Response with sources
    │   └── 7.3.6 — Health checks
    │
    ├── Lesson 7.4 — Document Assistant Capstone
    │   ├── 7.4.1 — Authorized sample corpus
    │   ├── 7.4.2 — Ingestion
    │   ├── 7.4.3 — Retrieval pipeline
    │   ├── 7.4.4 — Source-backed response
    │   ├── 7.4.5 — Evaluation questions
    │   └── 7.4.6 — Deploy local service
    │
    └── Lesson 7.5 — Enterprise Search Capstone
        ├── 7.5.1 — Multiple repositories
        ├── 7.5.2 — Access-filtered indexes
        ├── 7.5.3 — Routing and reranking
        ├── 7.5.4 — Freshness checks
        ├── 7.5.5 — Evaluation report
        └── 7.5.6 — Update and monitoring plan
```

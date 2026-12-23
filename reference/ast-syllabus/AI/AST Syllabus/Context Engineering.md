# Context Engineering — Syllabus

**AST-style hierarchical knowledge tree | Beginner → Advanced**

- **Category:** AI Engineering
- **Sections:** 15
- **Lessons:** 90
- **Sublessons:** 540
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.
- Level 1 Beginner friendly only: build the idea, teach jargon as it arises, avoid textbook filler and childish analogies; use concise, static visual explanations.
- Teach context engineering as an independent provider-neutral curriculum spanning language models, tokens, instructions, data sources, retrieval, RAG, compression, memory, tools, agents, multimodal context, security, evaluation and production operations. Distinguish model inputs from persistent application state and model behavior from runtime execution. Verify provider-specific APIs, message roles, tool schemas, token limits, pricing and caching behavior against current official documentation. Use synthetic data, authorized sources and controlled tools.

## Section allocation

| Section | Lessons |
|---|---:|
| 01. Context Engineering Foundations | 6 |
| 02. Tokens Context Windows and Model Behavior | 6 |
| 03. Instructions Templates and Output Contracts | 6 |
| 04. Context Sources and Data Preparation | 6 |
| 05. Retrieval and Evidence Selection | 6 |
| 06. RAG and Grounded Generation | 6 |
| 07. Context Assembly Compression and Optimization | 6 |
| 08. Conversation State and Memory | 6 |
| 09. Tools APIs and Dynamic Context | 6 |
| 10. Agents and Long-Horizon Context | 6 |
| 11. Multimodal and Domain-Specific Context | 6 |
| 12. Context Security Privacy and Governance | 6 |
| 13. Evaluation and Debugging | 6 |
| 14. Production Context Infrastructure | 6 |
| 15. Practical Context Engineering Capstones | 6 |
| **Total** | **90** |

## Complete syllabus tree

```text
Context Engineering
│
├── 01. Context Engineering Foundations
│   │
│   ├── Lesson 1.1 — What Is Context Engineering?
│   │   ├── 1.1.1 — Context supplied to a model
│   │   ├── 1.1.2 — Instructions versus external knowledge
│   │   ├── 1.1.3 — Context engineering versus prompt engineering
│   │   ├── 1.1.4 — Static versus runtime context
│   │   ├── 1.1.5 — Context quality and response behavior
│   │   └── 1.1.6 — Tracing a user request through a context pipeline
│   │
│   ├── Lesson 1.2 — Language Model Fundamentals
│   │   ├── 1.2.1 — Inputs and generated outputs
│   │   ├── 1.2.2 — Model parameters as learned patterns
│   │   ├── 1.2.3 — Next-token prediction at a high level
│   │   ├── 1.2.4 — Model inference versus training
│   │   ├── 1.2.5 — Limitations of parametric knowledge
│   │   └── 1.2.6 — Comparing closed-book and evidence-grounded responses
│   │
│   ├── Lesson 1.3 — Anatomy of an AI Request
│   │   ├── 1.3.1 — Messages and roles
│   │   ├── 1.3.2 — System and developer instructions
│   │   ├── 1.3.3 — User input
│   │   ├── 1.3.4 — Assistant history
│   │   ├── 1.3.5 — Tool calls and tool results
│   │   └── 1.3.6 — Inspecting a serialized example request
│   │
│   ├── Lesson 1.4 — The Context Lifecycle
│   │   ├── 1.4.1 — Collecting sources
│   │   ├── 1.4.2 — Filtering candidates
│   │   ├── 1.4.3 — Transforming and packaging
│   │   ├── 1.4.4 — Submitting to a model
│   │   ├── 1.4.5 — Persisting state separately
│   │   └── 1.4.6 — Refreshing stale context between requests
│   │
│   ├── Lesson 1.5 — Designing for User Intent
│   │   ├── 1.5.1 — Identifying requested outcomes
│   │   ├── 1.5.2 — Explicit requirements
│   │   ├── 1.5.3 — Reliable inferred preferences
│   │   ├── 1.5.4 — Unknowns and clarification
│   │   ├── 1.5.5 — Task success criteria
│   │   └── 1.5.6 — Mapping intent to information requirements
│   │
│   └── Lesson 1.6 — Context Quality and Failure Modes
│       ├── 1.6.1 — Insufficient evidence
│       ├── 1.6.2 — Irrelevant context
│       ├── 1.6.3 — Contradictory evidence
│       ├── 1.6.4 — Outdated information
│       ├── 1.6.5 — Untrusted content and injection
│       └── 1.6.6 — Diagnosing a poorly grounded answer
│
├── 02. Tokens Context Windows and Model Behavior
│   │
│   ├── Lesson 2.1 — Tokens and Tokenization
│   │   ├── 2.1.1 — Text segmentation
│   │   ├── 2.1.2 — Tokens versus words
│   │   ├── 2.1.3 — Special tokens and formatting
│   │   ├── 2.1.4 — Language and code token counts
│   │   ├── 2.1.5 — Using a model tokenizer
│   │   └── 2.1.6 — Measuring an example request
│   │
│   ├── Lesson 2.2 — Context Windows and Limits
│   │   ├── 2.2.1 — Maximum sequence length
│   │   ├── 2.2.2 — Input versus output budget
│   │   ├── 2.2.3 — Provider-specific limit checks
│   │   ├── 2.2.4 — Truncation and rejection behavior
│   │   ├── 2.2.5 — Reserving response space
│   │   └── 2.2.6 — Planning a request within a fixed window
│   │
│   ├── Lesson 2.3 — Attention and Information Access
│   │   ├── 2.3.1 — Token representations and positions
│   │   ├── 2.3.2 — Attention as contextual interaction
│   │   ├── 2.3.3 — Dense sequence interaction concept
│   │   ├── 2.3.4 — Long-context information retrieval difficulty
│   │   ├── 2.3.5 — Attention is not guaranteed recall
│   │   └── 2.3.6 — Testing facts placed at different positions
│   │
│   ├── Lesson 2.4 — Context Budget Allocation
│   │   ├── 2.4.1 — Fixed instruction overhead
│   │   ├── 2.4.2 — Task-specific evidence allowance
│   │   ├── 2.4.3 — Conversation and tool budget
│   │   ├── 2.4.4 — Output reserve
│   │   ├── 2.4.5 — Cost and quality constraints
│   │   └── 2.4.6 — Worked token-budget calculation
│   │
│   ├── Lesson 2.5 — Ordering and Placement Effects
│   │   ├── 2.5.1 — Position sensitivity
│   │   ├── 2.5.2 — Beginning and end placement experiments
│   │   ├── 2.5.3 — Grouping related evidence
│   │   ├── 2.5.4 — Separating examples from source data
│   │   ├── 2.5.5 — Ordering by relevance and precedence
│   │   └── 2.5.6 — Comparing two prompt arrangements
│   │
│   └── Lesson 2.6 — Measuring Context Cost and Latency
│       ├── 2.6.1 — Input and output token accounting
│       ├── 2.6.2 — Cached input versus ordinary input
│       ├── 2.6.3 — Latency components
│       ├── 2.6.4 — Provider-specific pricing lookup
│       ├── 2.6.5 — Cost per completed task calculation
│       └── 2.6.6 — Benchmarking context length against task success
│
├── 03. Instructions Templates and Output Contracts
│   │
│   ├── Lesson 3.1 — Instruction Hierarchy
│   │   ├── 3.1.1 — Higher-priority control messages
│   │   ├── 3.1.2 — User goals and task data
│   │   ├── 3.1.3 — Explicit role boundaries
│   │   ├── 3.1.4 — Conflicting instructions
│   │   ├── 3.1.5 — Model-specific role support
│   │   └── 3.1.6 — Resolving a controlled instruction conflict
│   │
│   ├── Lesson 3.2 — Task Instructions That Work
│   │   ├── 3.2.1 — Task objective
│   │   ├── 3.2.2 — Scope and exclusions
│   │   ├── 3.2.3 — Required input and output
│   │   ├── 3.2.4 — Acceptance criteria
│   │   ├── 3.2.5 — Ambiguity reduction
│   │   └── 3.2.6 — Rewriting a vague task into a precise instruction
│   │
│   ├── Lesson 3.3 — Prompt Templates and Variables
│   │   ├── 3.3.1 — Static template sections
│   │   ├── 3.3.2 — Typed dynamic parameters
│   │   ├── 3.3.3 — Separating values from instructions
│   │   ├── 3.3.4 — Escaping delimiters
│   │   ├── 3.3.5 — Missing-value defaults
│   │   └── 3.3.6 — Rendering and testing a reusable template
│   │
│   ├── Lesson 3.4 — Few-Shot Demonstrations
│   │   ├── 3.4.1 — Selecting representative examples
│   │   ├── 3.4.2 — Matching input-output format
│   │   ├── 3.4.3 — Positive and counterexamples
│   │   ├── 3.4.4 — Example diversity
│   │   ├── 3.4.5 — Token cost versus benefit
│   │   └── 3.4.6 — Testing zero-shot and few-shot behavior
│   │
│   ├── Lesson 3.5 — Structured Output Contracts
│   │   ├── 3.5.1 — JSON objects and arrays
│   │   ├── 3.5.2 — JSON Schema concepts
│   │   ├── 3.5.3 — Required and optional fields
│   │   ├── 3.5.4 — Constrained output availability
│   │   ├── 3.5.5 — Parsing and validation
│   │   └── 3.5.6 — Handling malformed and incomplete outputs
│   │
│   └── Lesson 3.6 — Instruction Versioning and Testing
│       ├── 3.6.1 — Naming and identifying versions
│       ├── 3.6.2 — Change review
│       ├── 3.6.3 — Template regression fixtures
│       ├── 3.6.4 — Testing rule conflicts
│       ├── 3.6.5 — Deploying and rolling back prompt versions
│       └── 3.6.6 — Tracking performance by version
│
├── 04. Context Sources and Data Preparation
│   │
│   ├── Lesson 4.1 — Information Source Inventory
│   │   ├── 4.1.1 — First-party application state
│   │   ├── 4.1.2 — User-provided content
│   │   ├── 4.1.3 — Documents and search systems
│   │   ├── 4.1.4 — Structured databases and APIs
│   │   ├── 4.1.5 — Source authority and permissions
│   │   └── 4.1.6 — Creating a source registry
│   │
│   ├── Lesson 4.2 — Document Parsing and Normalization
│   │   ├── 4.2.1 — Plain text and markup
│   │   ├── 4.2.2 — PDF extraction and OCR concepts
│   │   ├── 4.2.3 — Preserving heading hierarchy
│   │   ├── 4.2.4 — Tables and code blocks
│   │   ├── 4.2.5 — Cleaning repeated page artifacts
│   │   └── 4.2.6 — Validating normalized documents
│   │
│   ├── Lesson 4.3 — Metadata and Provenance
│   │   ├── 4.3.1 — Document and chunk IDs
│   │   ├── 4.3.2 — Source URLs and locations
│   │   ├── 4.3.3 — Version and timestamp
│   │   ├── 4.3.4 — Author and authority metadata
│   │   ├── 4.3.5 — Citation anchors
│   │   └── 4.3.6 — Building an evidence record
│   │
│   ├── Lesson 4.4 — Context Chunking Strategies
│   │   ├── 4.4.1 — Fixed-size token chunks
│   │   ├── 4.4.2 — Sentence and paragraph boundaries
│   │   ├── 4.4.3 — Structure-aware splitting
│   │   ├── 4.4.4 — Overlap tradeoffs
│   │   ├── 4.4.5 — Parent-child chunk relationships
│   │   └── 4.4.6 — Comparing retrieval units
│   │
│   ├── Lesson 4.5 — Structured Data Context
│   │   ├── 4.5.1 — Rows columns and keys
│   │   ├── 4.5.2 — Selecting fields and records
│   │   ├── 4.5.3 — Units and null values
│   │   ├── 4.5.4 — JSON or table representations
│   │   ├── 4.5.5 — Aggregating without losing necessary qualifiers
│   │   └── 4.5.6 — Packaging a small database query result
│   │
│   └── Lesson 4.6 — Data Freshness and Authority
│       ├── 4.6.1 — Source update intervals
│       ├── 4.6.2 — Version precedence
│       ├── 4.6.3 — Effective dates
│       ├── 4.6.4 — Detecting stale facts
│       ├── 4.6.5 — Handling disagreement across sources
│       └── 4.6.6 — Designing a freshness policy
│
├── 05. Retrieval and Evidence Selection
│   │
│   ├── Lesson 5.1 — Retrieval Foundations
│   │   ├── 5.1.1 — Information need versus search query
│   │   ├── 5.1.2 — Candidate retrieval
│   │   ├── 5.1.3 — Relevance scoring concepts
│   │   ├── 5.1.4 — Top-k results
│   │   ├── 5.1.5 — Recall versus precision
│   │   └── 5.1.6 — Tracing a question to a candidate list
│   │
│   ├── Lesson 5.2 — Lexical Search and Filters
│   │   ├── 5.2.1 — Term matching
│   │   ├── 5.2.2 — Inverted index concept
│   │   ├── 5.2.3 — BM25 intuition
│   │   ├── 5.2.4 — Metadata filters
│   │   ├── 5.2.5 — Keyword query construction
│   │   └── 5.2.6 — Testing exact identifiers and rare terms
│   │
│   ├── Lesson 5.3 — Semantic Retrieval
│   │   ├── 5.3.1 — Text embeddings
│   │   ├── 5.3.2 — Vector similarity
│   │   ├── 5.3.3 — Cosine similarity intuition
│   │   ├── 5.3.4 — Vector indexing concept
│   │   ├── 5.3.5 — Selecting similarity thresholds
│   │   └── 5.3.6 — Comparing meaning-based and exact matches
│   │
│   ├── Lesson 5.4 — Hybrid Retrieval and Reranking
│   │   ├── 5.4.1 — Combining lexical and semantic candidates
│   │   ├── 5.4.2 — Deduplication
│   │   ├── 5.4.3 — Reciprocal rank fusion concept
│   │   ├── 5.4.4 — Cross-encoder or model reranking
│   │   ├── 5.4.5 — Ranking latency tradeoffs
│   │   └── 5.4.6 — Tracing a reranked evidence list
│   │
│   ├── Lesson 5.5 — Query Reformulation and Decomposition
│   │   ├── 5.5.1 — Clarifying ambiguous references
│   │   ├── 5.5.2 — Expanding search terms
│   │   ├── 5.5.3 — Subquestions for multi-hop tasks
│   │   ├── 5.5.4 — Parallel versus iterative queries
│   │   ├── 5.5.5 — Avoiding drift from user intent
│   │   └── 5.5.6 — Comparing query variants on retrieval quality
│   │
│   └── Lesson 5.6 — Evidence Selection and Coverage
│       ├── 5.6.1 — Relevance versus actual support
│       ├── 5.6.2 — Redundant passages
│       ├── 5.6.3 — Diversity across necessary facets
│       ├── 5.6.4 — Contradiction and uncertainty
│       ├── 5.6.5 — Checking coverage of subquestions
│       └── 5.6.6 — Selecting a minimal supporting set
│
├── 06. RAG and Grounded Generation
│   │
│   ├── Lesson 6.1 — RAG Pipeline Architecture
│   │   ├── 6.1.1 — External knowledge corpus
│   │   ├── 6.1.2 — Retriever and generator roles
│   │   ├── 6.1.3 — Index-time versus query-time work
│   │   ├── 6.1.4 — Context assembly boundary
│   │   ├── 6.1.5 — Answer generation and citation
│   │   └── 6.1.6 — Tracing a complete retrieval-augmented request
│   │
│   ├── Lesson 6.2 — Evidence Formatting
│   │   ├── 6.2.1 — Passage identifiers
│   │   ├── 6.2.2 — Delimiting retrieved content
│   │   ├── 6.2.3 — Source headings and metadata
│   │   ├── 6.2.4 — Quoted text versus summary
│   │   ├── 6.2.5 — Ordering and grouping related snippets
│   │   └── 6.2.6 — Creating a model-ready evidence bundle
│   │
│   ├── Lesson 6.3 — Grounded Answer Instructions
│   │   ├── 6.3.1 — Scope of available sources
│   │   ├── 6.3.2 — Separating known from unknown
│   │   ├── 6.3.3 — Using sources to support claims
│   │   ├── 6.3.4 — Citation placement and verification
│   │   ├── 6.3.5 — Handling gaps and abstention
│   │   └── 6.3.6 — Comparing grounded and unsupported answers
│   │
│   ├── Lesson 6.4 — Multi-Hop RAG
│   │   ├── 6.4.1 — Question dependency graph
│   │   ├── 6.4.2 — Retrieving intermediate facts
│   │   ├── 6.4.3 — Chaining subsequent search requests
│   │   ├── 6.4.4 — Joining evidence across sources
│   │   ├── 6.4.5 — Stopping when coverage is sufficient
│   │   └── 6.4.6 — Verifying each link of a composed answer
│   │
│   ├── Lesson 6.5 — GraphRAG and Structured Knowledge
│   │   ├── 6.5.1 — Entities and relations
│   │   ├── 6.5.2 — Entity linking
│   │   ├── 6.5.3 — Graph path and neighborhood retrieval
│   │   ├── 6.5.4 — Text and graph evidence combination
│   │   ├── 6.5.5 — Using ontology as schema context
│   │   └── 6.5.6 — Answering a linked business question
│   │
│   └── Lesson 6.6 — Adaptive RAG and Retrieval Decisions
│       ├── 6.6.1 — When retrieval is unnecessary
│       ├── 6.6.2 — Fresh facts and domain-specific triggers
│       ├── 6.6.3 — Routing between sources
│       ├── 6.6.4 — Retrieval quality checks
│       ├── 6.6.5 — Fallback and abstention
│       └── 6.6.6 — Comparing fixed and adaptive retrieval
│
├── 07. Context Assembly Compression and Optimization
│   │
│   ├── Lesson 7.1 — Context Assembly Pipeline
│   │   ├── 7.1.1 — Candidate data representation
│   │   ├── 7.1.2 — Filtering and transformations
│   │   ├── 7.1.3 — Token-aware ranking
│   │   ├── 7.1.4 — Instruction-evidence separation
│   │   ├── 7.1.5 — Deterministic serialization
│   │   └── 7.1.6 — Building a context assembler
│   │
│   ├── Lesson 7.2 — Context Pruning and Deduplication
│   │   ├── 7.2.1 — Detecting identical content
│   │   ├── 7.2.2 — Near-duplicate passages
│   │   ├── 7.2.3 — Irrelevant field removal
│   │   ├── 7.2.4 — Preserving evidence boundaries
│   │   ├── 7.2.5 — Maintaining source coverage
│   │   └── 7.2.6 — Measuring compression and retrieval loss
│   │
│   ├── Lesson 7.3 — Extractive Compression
│   │   ├── 7.3.1 — Selecting exact sentences
│   │   ├── 7.3.2 — Keeping necessary surrounding context
│   │   ├── 7.3.3 — Preserving citation anchors
│   │   ├── 7.3.4 — Handling tables and code
│   │   ├── 7.3.5 — Maintaining exceptions and caveats
│   │   └── 7.3.6 — Comparing extractive outputs with originals
│   │
│   ├── Lesson 7.4 — Abstractive Summarization
│   │   ├── 7.4.1 — Generating condensed descriptions
│   │   ├── 7.4.2 — Fact preservation requirements
│   │   ├── 7.4.3 — Retaining names dates and values
│   │   ├── 7.4.4 — Linking summaries to sources
│   │   ├── 7.4.5 — Testing hallucinations and omissions
│   │   └── 7.4.6 — Comparing summary versus raw passages
│   │
│   ├── Lesson 7.5 — Hierarchical Context and Progressive Disclosure
│   │   ├── 7.5.1 — Document summaries as navigation
│   │   ├── 7.5.2 — Parent section retrieval
│   │   ├── 7.5.3 — Lightweight pointers to detailed sources
│   │   ├── 7.5.4 — Escalating details on demand
│   │   ├── 7.5.5 — Stopping conditions
│   │   └── 7.5.6 — Tracing a multi-stage document query
│   │
│   └── Lesson 7.6 — Budget-Aware Context Packing
│       ├── 7.6.1 — Estimating per-item token cost
│       ├── 7.6.2 — Relevance and coverage objectives
│       ├── 7.6.3 — Priority slots and reserved tokens
│       ├── 7.6.4 — Greedy packing and marginal value
│       ├── 7.6.5 — Handling overflow
│       └── 7.6.6 — Evaluating quality at three budgets
│
├── 08. Conversation State and Memory
│   │
│   ├── Lesson 8.1 — Session State Fundamentals
│   │   ├── 8.1.1 — Request-scoped versus session-scoped data
│   │   ├── 8.1.2 — Conversation transcript
│   │   ├── 8.1.3 — Application variables
│   │   ├── 8.1.4 — Session boundaries
│   │   ├── 8.1.5 — Persistence responsibilities
│   │   └── 8.1.6 — Tracing state across turns
│   │
│   ├── Lesson 8.2 — Conversation History Selection
│   │   ├── 8.2.1 — Chronological message order
│   │   ├── 8.2.2 — Recent-turn selection
│   │   ├── 8.2.3 — Preserving unresolved questions
│   │   ├── 8.2.4 — Keeping user corrections
│   │   ├── 8.2.5 — Skipping obsolete history
│   │   └── 8.2.6 — Testing a follow-up with truncated history
│   │
│   ├── Lesson 8.3 — Conversation Compaction
│   │   ├── 8.3.1 — Summarizing prior turns
│   │   ├── 8.3.2 — Keeping explicit constraints
│   │   ├── 8.3.3 — Capturing decisions and open tasks
│   │   ├── 8.3.4 — Preserving source references
│   │   ├── 8.3.5 — Avoiding summary drift
│   │   └── 8.3.6 — Verifying a compacted conversation
│   │
│   ├── Lesson 8.4 — Long-Term Memory Design
│   │   ├── 8.4.1 — Durable preferences and facts
│   │   ├── 8.4.2 — Episodic versus semantic memory concepts
│   │   ├── 8.4.3 — Explicit save and correction workflows
│   │   ├── 8.4.4 — Retrieval triggers
│   │   ├── 8.4.5 — Expiration and deletion
│   │   └── 8.4.6 — Designing a memory record
│   │
│   ├── Lesson 8.5 — Memory Retrieval and Update
│   │   ├── 8.5.1 — Identity and user scoping
│   │   ├── 8.5.2 — Matching memory to present tasks
│   │   ├── 8.5.3 — Recency and importance weighting
│   │   ├── 8.5.4 — Conflict resolution
│   │   ├── 8.5.5 — Updating or removing outdated items
│   │   └── 8.5.6 — Testing personalized behavior against current input
│   │
│   └── Lesson 8.6 — External Working Memory
│       ├── 8.6.1 — Files and structured notes
│       ├── 8.6.2 — Task checkpoints
│       ├── 8.6.3 — References instead of full content
│       ├── 8.6.4 — Read-write permissions
│       ├── 8.6.5 — Resuming interrupted work
│       └── 8.6.6 — Reconstructing state from a checkpoint
│
├── 09. Tools APIs and Dynamic Context
│   │
│   ├── Lesson 9.1 — Tool Calling Fundamentals
│   │   ├── 9.1.1 — Tool definitions and capabilities
│   │   ├── 9.1.2 — Model-generated arguments
│   │   ├── 9.1.3 — Runtime validation and execution
│   │   ├── 9.1.4 — Tool responses as context
│   │   ├── 9.1.5 — Separating requests from side effects
│   │   └── 9.1.6 — Tracing a complete read-only tool call
│   │
│   ├── Lesson 9.2 — Designing Tool Interfaces
│   │   ├── 9.2.1 — Clear names and descriptions
│   │   ├── 9.2.2 — Input schemas
│   │   ├── 9.2.3 — Required parameters and defaults
│   │   ├── 9.2.4 — Output contracts
│   │   ├── 9.2.5 — Error responses
│   │   └── 9.2.6 — Testing ambiguous and invalid calls
│   │
│   ├── Lesson 9.3 — Packaging Tool Results
│   │   ├── 9.3.1 — Result fields and metadata
│   │   ├── 9.3.2 — Removing irrelevant fields
│   │   ├── 9.3.3 — Keeping provenance and pagination
│   │   ├── 9.3.4 — Structured versus text responses
│   │   ├── 9.3.5 — Preserving errors and uncertainty
│   │   └── 9.3.6 — Converting a large API result into concise context
│   │
│   ├── Lesson 9.4 — Just-in-Time Context Retrieval
│   │   ├── 9.4.1 — References versus preloaded contents
│   │   ├── 9.4.2 — Deciding when information is needed
│   │   ├── 9.4.3 — Fetching current state on demand
│   │   ├── 9.4.4 — Iterative targeted lookups
│   │   ├── 9.4.5 — Stopping before tool overuse
│   │   └── 9.4.6 — Comparing eager and lazy context loading
│   │
│   ├── Lesson 9.5 — Tool Orchestration and Result Dependencies
│   │   ├── 9.5.1 — Independent calls and parallelism
│   │   ├── 9.5.2 — Dependent calls and sequencing
│   │   ├── 9.5.3 — Handling partial failures
│   │   ├── 9.5.4 — Retries and idempotent reads
│   │   ├── 9.5.5 — Consent for side-effecting operations
│   │   └── 9.5.6 — Tracing a tool dependency graph
│   │
│   └── Lesson 9.6 — Model Context Protocol Concepts
│       ├── 9.6.1 — Client and server roles
│       ├── 9.6.2 — Tools resources and prompts
│       ├── 9.6.3 — Capability discovery
│       ├── 9.6.4 — Transport and authorization verification
│       ├── 9.6.5 — Treating returned content as untrusted data
│       └── 9.6.6 — Designing a permission-scoped context connector
│
├── 10. Agents and Long-Horizon Context
│   │
│   ├── Lesson 10.1 — Agent Architecture
│   │   ├── 10.1.1 — Agent goal and state
│   │   ├── 10.1.2 — Model decisions and tool execution
│   │   ├── 10.1.3 — Observation feedback
│   │   ├── 10.1.4 — Task loop and termination
│   │   ├── 10.1.5 — Workflow versus autonomous agent
│   │   └── 10.1.6 — Tracing a limited agent loop
│   │
│   ├── Lesson 10.2 — Planning and Task Decomposition
│   │   ├── 10.2.1 — Breaking goals into subtasks
│   │   ├── 10.2.2 — Dependencies and prerequisites
│   │   ├── 10.2.3 — Representing plan state
│   │   ├── 10.2.4 — Replanning from observations
│   │   ├── 10.2.5 — Defining completion criteria
│   │   └── 10.2.6 — Maintaining a plan across several steps
│   │
│   ├── Lesson 10.3 — Agent Scratchpads and Progress
│   │   ├── 10.3.1 — Observable task notes
│   │   ├── 10.3.2 — Distinguishing notes from hidden model reasoning
│   │   ├── 10.3.3 — Structured action records
│   │   ├── 10.3.4 — Recording results and blockers
│   │   ├── 10.3.5 — Updating next-step state
│   │   └── 10.3.6 — Building a resumable task log
│   │
│   ├── Lesson 10.4 — Long-Horizon Compaction and Handoffs
│   │   ├── 10.4.1 — Detecting context growth
│   │   ├── 10.4.2 — Selecting handoff facts
│   │   ├── 10.4.3 — Artifacts and pointers
│   │   ├── 10.4.4 — Separating verified results from assumptions
│   │   ├── 10.4.5 — Restoring state after compaction
│   │   └── 10.4.6 — Testing a resumed task
│   │
│   ├── Lesson 10.5 — Multi-Agent Context Boundaries
│   │   ├── 10.5.1 — Specialist roles
│   │   ├── 10.5.2 — Scoped task packets
│   │   ├── 10.5.3 — Shared versus private working state
│   │   ├── 10.5.4 — Evidence and artifact handoff
│   │   ├── 10.5.5 — Merge conflicts and independent verification
│   │   └── 10.5.6 — Designing a small delegated workflow
│   │
│   └── Lesson 10.6 — Agent Loop Controls
│       ├── 10.6.1 — Step and tool budgets
│       ├── 10.6.2 — Repeated action detection
│       ├── 10.6.3 — Timeout and cancellation
│       ├── 10.6.4 — Human review gates
│       ├── 10.6.5 — Failure escalation and safe stopping
│       └── 10.6.6 — Testing loops against missing results
│
├── 11. Multimodal and Domain-Specific Context
│   │
│   ├── Lesson 11.1 — Images as Context
│   │   ├── 11.1.1 — Pixel input and model capability
│   │   ├── 11.1.2 — Image regions and crops
│   │   ├── 11.1.3 — Resolution and token tradeoffs
│   │   ├── 11.1.4 — Image labels and metadata
│   │   ├── 11.1.5 — Visual evidence limitations
│   │   └── 11.1.6 — Tracing a document image question
│   │
│   ├── Lesson 11.2 — Audio and Video Context
│   │   ├── 11.2.1 — Transcription and timestamps
│   │   ├── 11.2.2 — Frames and temporal segmentation
│   │   ├── 11.2.3 — Speaker labels and uncertainty
│   │   ├── 11.2.4 — Selecting relevant segments
│   │   ├── 11.2.5 — Linking claims to time locations
│   │   └── 11.2.6 — Building a time-aware evidence bundle
│   │
│   ├── Lesson 11.3 — Codebase Context
│   │   ├── 11.3.1 — Repository tree and entry points
│   │   ├── 11.3.2 — Symbols and dependency relationships
│   │   ├── 11.3.3 — Search and targeted file reads
│   │   ├── 11.3.4 — Tests and build diagnostics
│   │   ├── 11.3.5 — Version-specific code context
│   │   └── 11.3.6 — Assembling context for a small bug fix
│   │
│   ├── Lesson 11.4 — Numerical and Analytical Context
│   │   ├── 11.4.1 — Schemas and data dictionaries
│   │   ├── 11.4.2 — Units and aggregation levels
│   │   ├── 11.4.3 — Selecting relevant observations
│   │   ├── 11.4.4 — Derived statistics and reproducibility
│   │   ├── 11.4.5 — Result uncertainty
│   │   └── 11.4.6 — Formatting evidence for an analytical question
│   │
│   ├── Lesson 11.5 — Domain-Specific Ontology Context
│   │   ├── 11.5.1 — Controlled vocabulary
│   │   ├── 11.5.2 — Concept and relationship definitions
│   │   ├── 11.5.3 — Business rules as versioned data
│   │   ├── 11.5.4 — Mapping user terms to domain entities
│   │   ├── 11.5.5 — Disambiguation and evidence selection
│   │   └── 11.5.6 — Testing semantic context in a domain query
│   │
│   └── Lesson 11.6 — User and Environment Context
│       ├── 11.6.1 — Explicit user preferences
│       ├── 11.6.2 — Locale and time references
│       ├── 11.6.3 — Current application state
│       ├── 11.6.4 — Consent and purpose limitation
│       ├── 11.6.5 — Avoiding irrelevant personal context
│       └── 11.6.6 — Selecting task-appropriate personalization
│
├── 12. Context Security Privacy and Governance
│   │
│   ├── Lesson 12.1 — Trust Boundaries in Context
│   │   ├── 12.1.1 — Control instructions versus source data
│   │   ├── 12.1.2 — Identity and authorization
│   │   ├── 12.1.3 — Trusted transport versus trusted content
│   │   ├── 12.1.4 — External content as untrusted input
│   │   ├── 12.1.5 — Authority-preserving serialization
│   │   └── 12.1.6 — Tracing a trust boundary in an AI request
│   │
│   ├── Lesson 12.2 — Prompt Injection Awareness
│   │   ├── 12.2.1 — Direct versus indirect injection
│   │   ├── 12.2.2 — Instructions embedded in documents
│   │   ├── 12.2.3 — Tool result manipulation
│   │   ├── 12.2.4 — Unexpected role or delimiter text
│   │   ├── 12.2.5 — Detection limitations
│   │   └── 12.2.6 — Testing resistance with harmless synthetic inputs
│   │
│   ├── Lesson 12.3 — Least-Privilege Retrieval
│   │   ├── 12.3.1 — User entitlement checks
│   │   ├── 12.3.2 — Tenant-scoped filtering
│   │   ├── 12.3.3 — Document and row-level access
│   │   ├── 12.3.4 — Authorization before retrieval or disclosure
│   │   ├── 12.3.5 — Preventing cross-user cache leakage
│   │   └── 12.3.6 — Testing allowed and denied evidence
│   │
│   ├── Lesson 12.4 — Sensitive Data Minimization
│   │   ├── 12.4.1 — Recognizing personal and confidential fields
│   │   ├── 12.4.2 — Purpose-based selection
│   │   ├── 12.4.3 — Redaction and masking
│   │   ├── 12.4.4 — Secrets versus task information
│   │   ├── 12.4.5 — Avoiding sensitive logs
│   │   └── 12.4.6 — Auditing a context payload
│   │
│   ├── Lesson 12.5 — Consent Retention and Memory Controls
│   │   ├── 12.5.1 — Purpose notification
│   │   ├── 12.5.2 — Explicit user retention preferences
│   │   ├── 12.5.3 — Data lifetimes
│   │   ├── 12.5.4 — Correction and deletion
│   │   ├── 12.5.5 — Handling revoked permissions
│   │   └── 12.5.6 — Designing a deletion verification workflow
│   │
│   └── Lesson 12.6 — Secure Agent Actions and Governance
│       ├── 12.6.1 — Separating read from write tools
│       ├── 12.6.2 — Argument and policy validation
│       ├── 12.6.3 — Human approval for consequential actions
│       ├── 12.6.4 — Auditable action records
│       ├── 12.6.5 — Safe failure behavior
│       └── 12.6.6 — Reviewing a permission-controlled workflow
│
├── 13. Evaluation and Debugging
│   │
│   ├── Lesson 13.1 — Context Evaluation Datasets
│   │   ├── 13.1.1 — Task families and representative questions
│   │   ├── 13.1.2 — Reference answers and supporting sources
│   │   ├── 13.1.3 — Normal and adversarial examples
│   │   ├── 13.1.4 — Train-test contamination avoidance
│   │   ├── 13.1.5 — Versioned fixtures
│   │   └── 13.1.6 — Creating a small reproducible benchmark
│   │
│   ├── Lesson 13.2 — Retrieval Evaluation Metrics
│   │   ├── 13.2.1 — Relevant evidence labels
│   │   ├── 13.2.2 — Precision at k
│   │   ├── 13.2.3 — Recall at k
│   │   ├── 13.2.4 — Mean reciprocal rank
│   │   ├── 13.2.5 — Coverage for multi-hop questions
│   │   └── 13.2.6 — Worked metric calculation
│   │
│   ├── Lesson 13.3 — Generation Quality Evaluation
│   │   ├── 13.3.1 — Correctness versus groundedness
│   │   ├── 13.3.2 — Citation accuracy and completeness
│   │   ├── 13.3.3 — Instruction adherence
│   │   ├── 13.3.4 — Abstention quality
│   │   ├── 13.3.5 — Human and model-judge limitations
│   │   └── 13.3.6 — Scoring a small response set
│   │
│   ├── Lesson 13.4 — Context Ablation Experiments
│   │   ├── 13.4.1 — Establishing a baseline
│   │   ├── 13.4.2 — Removing one component at a time
│   │   ├── 13.4.3 — Controlling model and sampling settings
│   │   ├── 13.4.4 — Comparing token counts and outcomes
│   │   ├── 13.4.5 — Detecting interactions
│   │   └── 13.4.6 — Reporting experiment limitations
│   │
│   ├── Lesson 13.5 — Tracing and Error Attribution
│   │   ├── 13.5.1 — Request and source identifiers
│   │   ├── 13.5.2 — Candidate and ranked evidence snapshots
│   │   ├── 13.5.3 — Serialized context inspection
│   │   ├── 13.5.4 — Tool results and output validation
│   │   ├── 13.5.5 — Identifying stage-specific failures
│   │   └── 13.5.6 — Debugging a wrong answer end to end
│   │
│   └── Lesson 13.6 — Regression and Red-Team Testing
│       ├── 13.6.1 — Known failure cases
│       ├── 13.6.2 — Stale and contradictory evidence fixtures
│       ├── 13.6.3 — Harmless injection fixtures
│       ├── 13.6.4 — Access-control regression checks
│       ├── 13.6.5 — Pass-fail thresholds
│       └── 13.6.6 — Building a repeatable CI evaluation gate
│
├── 14. Production Context Infrastructure
│   │
│   ├── Lesson 14.1 — Context Service Architecture
│   │   ├── 14.1.1 — Application and model boundary
│   │   ├── 14.1.2 — Source connectors
│   │   ├── 14.1.3 — Selection and assembly services
│   │   ├── 14.1.4 — State and memory storage
│   │   ├── 14.1.5 — Policy and observability interfaces
│   │   └── 14.1.6 — Drawing a production request path
│   │
│   ├── Lesson 14.2 — Caching Context and Retrieval
│   │   ├── 14.2.1 — Cache keys and versioning
│   │   ├── 14.2.2 — Embedding and retrieval caches
│   │   ├── 14.2.3 — Prompt prefix caching concepts
│   │   ├── 14.2.4 — Invalidation on updates and permissions
│   │   ├── 14.2.5 — Cost and latency measurement
│   │   └── 14.2.6 — Designing a safe caching policy
│   │
│   ├── Lesson 14.3 — Concurrency Reliability and Fallbacks
│   │   ├── 14.3.1 — Parallel retrieval
│   │   ├── 14.3.2 — Timeout budgets
│   │   ├── 14.3.3 — Partial-result handling
│   │   ├── 14.3.4 — Retry and circuit-breaker concepts
│   │   ├── 14.3.5 — Graceful degradation
│   │   └── 14.3.6 — Testing an unavailable source
│   │
│   ├── Lesson 14.4 — Provider Adaptation and Portability
│   │   ├── 14.4.1 — Provider-specific message schemas
│   │   ├── 14.4.2 — Model capabilities and context limits
│   │   ├── 14.4.3 — Tokenizer differences
│   │   ├── 14.4.4 — Tool and structured-output adapters
│   │   ├── 14.4.5 — Keeping canonical internal context state
│   │   └── 14.4.6 — Testing equivalent requests across providers
│   │
│   ├── Lesson 14.5 — Monitoring and Spend Control
│   │   ├── 14.5.1 — Latency percentiles
│   │   ├── 14.5.2 — Token and cache accounting
│   │   ├── 14.5.3 — Task-success indicators
│   │   ├── 14.5.4 — Source freshness alerts
│   │   ├── 14.5.5 — Privacy-safe traces
│   │   └── 14.5.6 — Building operational thresholds
│   │
│   └── Lesson 14.6 — Deployment and Change Management
│       ├── 14.6.1 — Configuration versioning
│       ├── 14.6.2 — Staging environment
│       ├── 14.6.3 — Canary evaluation
│       ├── 14.6.4 — Comparing changes against baseline
│       ├── 14.6.5 — Rollback procedure
│       └── 14.6.6 — Reviewing a production readiness checklist
│
└── 15. Practical Context Engineering Capstones
    │
    ├── Lesson 15.1 — Context-Aware Document Assistant
    │   ├── 15.1.1 — Preparing a small document corpus
    │   ├── 15.1.2 — Chunking and metadata
    │   ├── 15.1.3 — Hybrid evidence retrieval
    │   ├── 15.1.4 — Budgeted assembly
    │   ├── 15.1.5 — Grounded citations and abstention
    │   └── 15.1.6 — Measuring retrieval and answer quality
    │
    ├── Lesson 15.2 — Customer Support Assistant
    │   ├── 15.2.1 — Policy and product source inventory
    │   ├── 15.2.2 — Current customer state with authorization
    │   ├── 15.2.3 — Relevant conversation memory
    │   ├── 15.2.4 — Structured issue outputs
    │   ├── 15.2.5 — Handling policy conflicts
    │   └── 15.2.6 — Evaluating privacy and accuracy
    │
    ├── Lesson 15.3 — Knowledge Graph Context Assistant
    │   ├── 15.3.1 — Modeling entities and relationships
    │   ├── 15.3.2 — Selecting graph query and text sources
    │   ├── 15.3.3 — Retrieving a scoped subgraph
    │   ├── 15.3.4 — Serializing paths and source evidence
    │   ├── 15.3.5 — Generating grounded answers
    │   └── 15.3.6 — Testing multi-hop and access constraints
    │
    ├── Lesson 15.4 — Codebase Assistant
    │   ├── 15.4.1 — Indexing a sandbox repository
    │   ├── 15.4.2 — Task instructions and code search
    │   ├── 15.4.3 — Fetching targeted context
    │   ├── 15.4.4 — Running controlled tests
    │   ├── 15.4.5 — Compacting task state
    │   └── 15.4.6 — Checking evidence and correct modifications
    │
    ├── Lesson 15.5 — Tool-Using Research Agent
    │   ├── 15.5.1 — Defining source and tool boundaries
    │   ├── 15.5.2 — Dynamic retrieval and planning
    │   ├── 15.5.3 — Tracking evidence and open questions
    │   ├── 15.5.4 — Compacting notes and preserving citations
    │   ├── 15.5.5 — Handling contradictory sources
    │   └── 15.5.6 — Evaluating completion and cost
    │
    └── Lesson 15.6 — Production Context Engineering Portfolio
        ├── 15.6.1 — Selecting a realistic user task
        ├── 15.6.2 — Designing baseline and optimized context
        ├── 15.6.3 — Implementing retrieval memory and policies
        ├── 15.6.4 — Evaluating quality cost and latency
        ├── 15.6.5 — Testing failures and security
        └── 15.6.6 — Documenting architecture and reproducible results
```

## Reference documentation

- https://www.anthropic.com/research/effective-context-engineering-for-ai-agents
- https://platform.openai.com/docs/
- https://modelcontextprotocol.io/

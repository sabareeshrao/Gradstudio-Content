# Prompt Engineering — Syllabus

**AST-style hierarchical knowledge tree | Independent, model-agnostic curriculum | Beginner to advanced**

**Status:** Complete — all four parts.

- Sections: 16
- Lessons: 80
- Sublessons: 400

| Part | Sections | Lessons | Sublessons |
|---|---|---:|---:|
| I — Language Model Foundations, Prompt Anatomy and Essential Prompting Techniques | 01–04 | 20 | 100 |
| II — Task-Specific Prompting, Structured Outputs, Reasoning and Multi-Step Workflows | 05–08 | 20 | 100 |
| III — Context Engineering, Retrieval-Augmented Prompting, Multimodal Prompting and Software Development | 09–12 | 20 | 100 |
| IV — Tool Calling, Agentic Prompting, Evaluation, Security and Production Engineering | 13–16 | 20 | 100 |
| Total | 16 | 80 | 400 |

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent lesson group, in tree order.
- Do not skip, merge, split or renumber lesson IDs.
- Treat Prompt Engineering as an independent curriculum.

## Part I — Language Model Foundations, Prompt Anatomy and Essential Prompting Techniques

```text
Prompt Engineering
│
├── 01. Introduction to Prompt Engineering and Generative AI
│   │
│   ├── Lesson 1.1 — Artificial Intelligence and Generative Model Foundations
│   │   ├── 1.1.1 — Artificial Intelligence and Machine Learning
│   │   ├── 1.1.2 — Discriminative versus Generative Models
│   │   ├── 1.1.3 — Foundation Models and Large Language Models
│   │   ├── 1.1.4 — Text, Image, Audio and Multimodal Generation
│   │   └── 1.1.5 — Generative Model Capabilities and Limitations
│   │
│   ├── Lesson 1.2 — Understanding Prompt Engineering
│   │   ├── 1.2.1 — What Is a Prompt?
│   │   ├── 1.2.2 — What Is Prompt Engineering?
│   │   ├── 1.2.3 — Natural Language as a Model Programming Interface
│   │   ├── 1.2.4 — Prompt Engineering versus Traditional Programming
│   │   └── 1.2.5 — Prompt Engineering versus Fine-Tuning and Context Engineering
│   │
│   ├── Lesson 1.3 — How Language Models Process Instructions
│   │   ├── 1.3.1 — Text Sequences and Tokenization
│   │   ├── 1.3.2 — Token Embeddings and Contextual Representations
│   │   ├── 1.3.3 — Transformer Attention and Context Relationships
│   │   ├── 1.3.4 — Next-Token Prediction and Autoregressive Generation
│   │   └── 1.3.5 — How Prompt Changes Influence Generated Responses
│   │
│   ├── Lesson 1.4 — Language Model Training and Instruction Following
│   │   ├── 1.4.1 — Pretraining and Learned Statistical Patterns
│   │   ├── 1.4.2 — Supervised Instruction Fine-Tuning
│   │   ├── 1.4.3 — Preference Alignment and Reinforcement Learning
│   │   ├── 1.4.4 — Base Models versus Instruction-Tuned Models
│   │   └── 1.4.5 — Instruction-Following Reliability and Behavioral Limitations
│   │
│   └── Lesson 1.5 — The Prompt Engineering Development Lifecycle
│       ├── 1.5.1 — Identifying the Task and Desired Outcome
│       ├── 1.5.2 — Designing an Initial Prompt
│       ├── 1.5.3 — Executing Prompts and Collecting Responses
│       ├── 1.5.4 — Evaluating Results and Identifying Failure Patterns
│       └── 1.5.5 — Iterative Prompt Improvement and Deployment
│
├── 02. Model Configuration, Tokenization and API Fundamentals
│   │
│   ├── Lesson 2.1 — Tokens and Vocabulary Representation
│   │   ├── 2.1.1 — Characters, Words and Subword Tokens
│   │   ├── 2.1.2 — Vocabulary Construction and Token Identifiers
│   │   ├── 2.1.3 — Input Tokens and Generated Output Tokens
│   │   ├── 2.1.4 — Tokenization Differences across Models
│   │   └── 2.1.5 — Estimating and Measuring Prompt Token Consumption
│   │
│   ├── Lesson 2.2 — Context Windows and Generation Limits
│   │   ├── 2.2.1 — Understanding the Model Context Window
│   │   ├── 2.2.2 — Instructions, Conversation History and External Context
│   │   ├── 2.2.3 — Input, Output and Reasoning Token Budgets
│   │   ├── 2.2.4 — Context Truncation and Incomplete Responses
│   │   └── 2.2.5 — Planning Context Allocation for Different Tasks
│   │
│   ├── Lesson 2.3 — Probability and Language Model Sampling
│   │   ├── 2.3.1 — Logits and Token Probability Distributions
│   │   ├── 2.3.2 — Softmax and Probability Normalization
│   │   ├── 2.3.3 — Temperature and Sampling Behavior
│   │   ├── 2.3.4 — Top-K and Top-P Token Selection
│   │   └── 2.3.5 — Response Diversity and Reproducibility Limitations
│   │
│   ├── Lesson 2.4 — Model Selection and Generation Configuration
│   │   ├── 2.4.1 — General-Purpose, Specialized and Reasoning Models
│   │   ├── 2.4.2 — Maximum Output Length and Stop Conditions
│   │   ├── 2.4.3 — Reasoning Effort and Computational Budgets
│   │   ├── 2.4.4 — Model Capability and Parameter Compatibility
│   │   └── 2.4.5 — Balancing Response Quality, Latency and Cost
│   │
│   └── Lesson 2.5 — Programmatic Prompt Execution
│       ├── 2.5.1 — HTTP Requests, JSON and Model API Fundamentals
│       ├── 2.5.2 — Python Functions and Model Client Libraries
│       ├── 2.5.3 — API Authentication and Secure Credential Management
│       ├── 2.5.4 — Constructing Model Requests and Reading Responses
│       └── 2.5.5 — Handling Usage Metadata, API Errors and Rate Limits
│
├── 03. Prompt Anatomy and Instruction Design
│   │
│   ├── Lesson 3.1 — Fundamental Components of a Prompt
│   │   ├── 3.1.1 — Task Instructions and Desired Objectives
│   │   ├── 3.1.2 — Background Information and Relevant Context
│   │   ├── 3.1.3 — Input Data and Reference Materials
│   │   ├── 3.1.4 — Constraints and Output Requirements
│   │   └── 3.1.5 — Examples and Response Quality Criteria
│   │
│   ├── Lesson 3.2 — Message Roles and Instruction Hierarchies
│   │   ├── 3.2.1 — System and Developer-Level Instructions
│   │   ├── 3.2.2 — User Messages and Task-Specific Requests
│   │   ├── 3.2.3 — Assistant Messages and Conversation History
│   │   ├── 3.2.4 — Tool Messages and External Information
│   │   └── 3.2.5 — Instruction Priority and Provider-Specific Role Behavior
│   │
│   ├── Lesson 3.3 — Writing Clear and Unambiguous Instructions
│   │   ├── 3.3.1 — Defining Explicit Task Objectives
│   │   ├── 3.3.2 — Replacing Vague Instructions with Observable Requirements
│   │   ├── 3.3.3 — Specifying Scope and Assumptions
│   │   ├── 3.3.4 — Resolving Conflicting Instructions
│   │   └── 3.3.5 — Defining Measurable Completion Conditions
│   │
│   ├── Lesson 3.4 — Prompt Structure and Information Organization
│   │   ├── 3.4.1 — Organizing Prompts into Logical Sections
│   │   ├── 3.4.2 — Markdown Headings and Structured Instructions
│   │   ├── 3.4.3 — XML Tags and Input Delimiters
│   │   ├── 3.4.4 — Separating Instructions from Reference Content
│   │   └── 3.4.5 — Evaluating Prompt Readability and Structural Consistency
│   │
│   └── Lesson 3.5 — Constraints and Response Behavior
│       ├── 3.5.1 — Content Scope and Exclusion Requirements
│       ├── 3.5.2 — Response Length and Level of Detail
│       ├── 3.5.3 — Tone, Audience and Communication Style
│       ├── 3.5.4 — Handling Missing Information and Uncertainty
│       └── 3.5.5 — Prioritizing Constraints without Overengineering Prompts
│
└── 04. Essential Prompting Techniques and In-Context Learning
    │
    ├── Lesson 4.1 — Zero-Shot Prompting
    │   ├── 4.1.1 — Performing Tasks without Demonstration Examples
    │   ├── 4.1.2 — Using Direct Task Instructions
    │   ├── 4.1.3 — Zero-Shot Classification and Extraction
    │   ├── 4.1.4 — Zero-Shot Generation and Transformation
    │   └── 4.1.5 — Evaluating Zero-Shot Performance and Failure Conditions
    │
    ├── Lesson 4.2 — One-Shot and Few-Shot Prompting
    │   ├── 4.2.1 — Learning Task Patterns from Prompt Examples
    │   ├── 4.2.2 — Constructing Input-Output Demonstrations
    │   ├── 4.2.3 — Selecting Relevant and Diverse Examples
    │   ├── 4.2.4 — Example Ordering and Unintended Pattern Bias
    │   └── 4.2.5 — Evaluating Few-Shot Improvements against Zero-Shot Baselines
    │
    ├── Lesson 4.3 — Role-Based and Audience-Aware Prompting
    │   ├── 4.3.1 — Assigning Task-Relevant Roles to Language Models
    │   ├── 4.3.2 — Defining Domain Responsibilities and Expertise Expectations
    │   ├── 4.3.3 — Adapting Responses to Audience Knowledge Levels
    │   ├── 4.3.4 — Combining Roles with Explicit Task Requirements
    │   └── 4.3.5 — Avoiding Unsupported Authority and Persona-Based Hallucinations
    │
    ├── Lesson 4.4 — Instruction and Constraint-Based Prompting
    │   ├── 4.4.1 — Direct Instructions and Sequential Task Requirements
    │   ├── 4.4.2 — Positive Requirements versus Negative Restrictions
    │   ├── 4.4.3 — Formatting Constraints and Content Boundaries
    │   ├── 4.4.4 — Conditional Instructions and Exception Cases
    │   └── 4.4.5 — Testing Instruction Adherence across Diverse Inputs
    │
    └── Lesson 4.5 — Dynamic Examples and Advanced In-Context Learning
        ├── 4.5.1 — Static versus Dynamically Selected Demonstrations
        ├── 4.5.2 — Semantic Similarity-Based Example Retrieval
        ├── 4.5.3 — Diversity-Aware and Representative Example Selection
        ├── 4.5.4 — Allocating Example Space within Token Budgets
        └── 4.5.5 — Preventing Example Leakage and Measuring Generalization
```

## Part II — Task-Specific Prompting, Structured Outputs, Reasoning and Multi-Step Workflows

```text
Prompt Engineering
│
├── 05. Task-Specific Prompting and Information Transformation
│   │
│   ├── Lesson 5.1 — Text Generation and Content Creation
│   │   ├── 5.1.1 — Defining Content Objectives and Target Audiences
│   │   ├── 5.1.2 — Specifying Tone, Structure and Communication Style
│   │   ├── 5.1.3 — Generating Outlines and Expanding Content
│   │   ├── 5.1.4 — Controlling Creativity and Factual Consistency
│   │   └── 5.1.5 — Reviewing Generated Content against Quality Requirements
│   │
│   ├── Lesson 5.2 — Summarization and Information Compression
│   │   ├── 5.2.1 — Extractive versus Abstractive Summarization
│   │   ├── 5.2.2 — Defining Summary Scope and Compression Requirements
│   │   ├── 5.2.3 — Preserving Important Facts and Source Meaning
│   │   ├── 5.2.4 — Query-Focused and Multi-Document Summarization
│   │   └── 5.2.5 — Evaluating Summary Completeness and Faithfulness
│   │
│   ├── Lesson 5.3 — Classification and Intent Recognition
│   │   ├── 5.3.1 — Binary, Multiclass and Multilabel Classification
│   │   ├── 5.3.2 — Defining Label Taxonomies and Decision Boundaries
│   │   ├── 5.3.3 — Sentiment Analysis and Intent Classification
│   │   ├── 5.3.4 — Handling Ambiguous and Out-of-Scope Inputs
│   │   └── 5.3.5 — Evaluating Classification Accuracy and Error Patterns
│   │
│   ├── Lesson 5.4 — Information Extraction and Data Normalization
│   │   ├── 5.4.1 — Identifying Entities and Relevant Attributes
│   │   ├── 5.4.2 — Extracting Relationships and Structured Records
│   │   ├── 5.4.3 — Normalizing Dates, Measurements and Terminology
│   │   ├── 5.4.4 — Handling Missing, Conflicting and Ambiguous Values
│   │   └── 5.4.5 — Validating Extracted Information against Source Evidence
│   │
│   └── Lesson 5.5 — Text Transformation and Multilingual Prompting
│       ├── 5.5.1 — Rewriting and Paraphrasing without Changing Meaning
│       ├── 5.5.2 — Translating Text across Languages
│       ├── 5.5.3 — Adapting Terminology and Cultural Context
│       ├── 5.5.4 — Preserving Formatting, Named Entities and Technical Precision
│       └── 5.5.5 — Evaluating Semantic Preservation and Translation Quality
│
├── 06. Structured Outputs and Schema-Driven Prompting
│   │
│   ├── Lesson 6.1 — Structured Response Fundamentals
│   │   ├── 6.1.1 — Free-Form Text versus Machine-Readable Responses
│   │   ├── 6.1.2 — JSON Objects, Arrays and Primitive Data Types
│   │   ├── 6.1.3 — Data Contracts and Downstream Application Requirements
│   │   ├── 6.1.4 — Prompt-Based Formatting versus Constrained Generation
│   │   └── 6.1.5 — Selecting an Appropriate Response Representation
│   │
│   ├── Lesson 6.2 — JSON Schema and Output Contract Design
│   │   ├── 6.2.1 — Defining Object Properties and Data Types
│   │   ├── 6.2.2 — Required Fields and Optional Values
│   │   ├── 6.2.3 — Enumerations and Allowed Value Constraints
│   │   ├── 6.2.4 — Nested Objects and Collections of Records
│   │   └── 6.2.5 — Designing Schemas for Missing and Uncertain Information
│   │
│   ├── Lesson 6.3 — Native Structured Output Generation
│   │   ├── 6.3.1 — Provider-Native Structured Output Capabilities
│   │   ├── 6.3.2 — JSON Mode versus Schema-Constrained Responses
│   │   ├── 6.3.3 — Defining Typed Response Models with Pydantic
│   │   ├── 6.3.4 — Grammar-Constrained Generation and Schema Restrictions
│   │   └── 6.3.5 — Handling Refusals, Truncation and Unsupported Schemas
│   │
│   ├── Lesson 6.4 — Output Parsing and Validation
│   │   ├── 6.4.1 — Parsing Generated JSON and Structured Text
│   │   ├── 6.4.2 — Structural Validation versus Semantic Validation
│   │   ├── 6.4.3 — Checking Business Rules and Cross-Field Consistency
│   │   ├── 6.4.4 — Controlled Repair and Schema Validation Retries
│   │   └── 6.4.5 — Preventing Invalid Model Outputs from Reaching Downstream Systems
│   │
│   └── Lesson 6.5 — Production Structured Output Engineering
│       ├── 6.5.1 — Schema Versioning and Backward Compatibility
│       ├── 6.5.2 — Streaming and Incremental Structured Responses
│       ├── 6.5.3 — Batch Extraction and Record-Level Error Handling
│       ├── 6.5.4 — Evidence Attribution and Field-Level Confidence Limitations
│       └── 6.5.5 — Measuring Structural Validity and Semantic Accuracy
│
├── 07. Reasoning-Oriented Prompting and Complex Problem Solving
│   │
│   ├── Lesson 7.1 — Reasoning in Large Language Models
│   │   ├── 7.1.1 — Pattern Completion versus Multi-Step Problem Solving
│   │   ├── 7.1.2 — Deductive, Inductive and Abductive Reasoning
│   │   ├── 7.1.3 — Mathematical, Logical and Causal Reasoning Tasks
│   │   ├── 7.1.4 — Reasoning Models and Inference-Time Computation
│   │   └── 7.1.5 — Reasoning Limitations and the Need for Independent Verification
│   │
│   ├── Lesson 7.2 — Chain-of-Thought Prompting Concepts
│   │   ├── 7.2.1 — Intermediate Reasoning Steps in Problem Solving
│   │   ├── 7.2.2 — Zero-Shot and Few-Shot Reasoning Demonstrations
│   │   ├── 7.2.3 — Requesting Concise Explanations and Verifiable Calculations
│   │   ├── 7.2.4 — Generated Explanations versus Private Model Reasoning
│   │   └── 7.2.5 — Choosing Reasoning Instructions Based on Model Architecture
│   │
│   ├── Lesson 7.3 — Problem Decomposition and Least-to-Most Prompting
│   │   ├── 7.3.1 — Breaking Complex Problems into Smaller Subproblems
│   │   ├── 7.3.2 — Identifying Dependencies between Subproblem Solutions
│   │   ├── 7.3.3 — Sequentially Solving Increasingly Complex Subproblems
│   │   ├── 7.3.4 — Combining Intermediate Results into Final Solutions
│   │   └── 7.3.5 — Detecting Error Propagation across Reasoning Stages
│   │
│   ├── Lesson 7.4 — Self-Consistency and Search-Based Reasoning
│   │   ├── 7.4.1 — Generating Multiple Independent Candidate Solutions
│   │   ├── 7.4.2 — Answer Aggregation and Self-Consistency Voting
│   │   ├── 7.4.3 — Tree-of-Thoughts and Candidate State Exploration
│   │   ├── 7.4.4 — Graph-of-Thoughts and Dependency-Based Reasoning Concepts
│   │   └── 7.4.5 — Evaluating Search Cost, Agreement and Actual Correctness
│   │
│   └── Lesson 7.5 — Verification, Critique and Reasoning Improvement
│       ├── 7.5.1 — Generating Solutions with Explicit Assumptions
│       ├── 7.5.2 — Self-Critique and Iterative Revision
│       ├── 7.5.3 — Independent Verification with Rules and External Tools
│       ├── 7.5.4 — Counterexample Testing and Alternative Solution Comparison
│       └── 7.5.5 — Avoiding Unbounded Reflection and False Confidence
│
└── 08. Prompt Chaining and Multi-Step Workflow Design
    │
    ├── Lesson 8.1 — Prompt Chaining Fundamentals
    │   ├── 8.1.1 — Single-Prompt versus Multi-Prompt Execution
    │   ├── 8.1.2 — Defining Independent Workflow Stages
    │   ├── 8.1.3 — Passing Intermediate Results between Prompts
    │   ├── 8.1.4 — Establishing Stage-Level Input and Output Contracts
    │   └── 8.1.5 — Evaluating When Prompt Chaining Improves Reliability
    │
    ├── Lesson 8.2 — Sequential Prompt Workflow Patterns
    │   ├── 8.2.1 — Extract-Transform-Generate Workflows
    │   ├── 8.2.2 — Plan-Execute-Verify Workflows
    │   ├── 8.2.3 — Draft-Review-Revise Workflows
    │   ├── 8.2.4 — Research-Synthesize-Cite Workflows
    │   └── 8.2.5 — Validating Intermediate Results before Subsequent Execution
    │
    ├── Lesson 8.3 — Conditional Prompt Routing
    │   ├── 8.3.1 — Intent-Based Workflow Selection
    │   ├── 8.3.2 — Classification-Driven Prompt Routing
    │   ├── 8.3.3 — Selecting Specialized Prompts for Different Input Types
    │   ├── 8.3.4 — Conditional Fallbacks and Exception Paths
    │   └── 8.3.5 — Evaluating Routing Accuracy and Workflow Coverage
    │
    ├── Lesson 8.4 — Parallel and Aggregated Prompt Workflows
    │   ├── 8.4.1 — Identifying Independent Language Model Tasks
    │   ├── 8.4.2 — Parallel Analysis and Candidate Generation
    │   ├── 8.4.3 — Map-Reduce Processing for Large Input Collections
    │   ├── 8.4.4 — Combining, Deduplicating and Reconciling Results
    │   └── 8.4.5 — Managing Concurrency, Cost and Conflicting Outputs
    │
    └── Lesson 8.5 — Reliable Prompt Workflow Orchestration
        ├── 8.5.1 — Workflow State and Intermediate Artifact Storage
        ├── 8.5.2 — Retry Policies and Recoverable Stage Failures
        ├── 8.5.3 — Checkpoints, Resumption and Duplicate Execution Prevention
        ├── 8.5.4 — Termination Conditions and Human Review Gates
        └── 8.5.5 — End-to-End Workflow Evaluation and Failure Diagnosis
```

## Part III — Context Engineering, Retrieval-Augmented Prompting, Multimodal Prompting and Software Development

```text
Prompt Engineering
│
├── 09. Context Engineering and Conversational Prompt Design
│   │
│   ├── Lesson 9.1 — Context Engineering Fundamentals
│   │   ├── 9.1.1 — Prompt Engineering versus Context Engineering
│   │   ├── 9.1.2 — Static Instructions and Dynamic Runtime Context
│   │   ├── 9.1.3 — Relevant Evidence, Examples and Application State
│   │   ├── 9.1.4 — Context Relevance, Freshness and Provenance
│   │   └── 9.1.5 — Designing Context Assembly Pipelines
│   │
│   ├── Lesson 9.2 — Long-Context Prompting
│   │   ├── 9.2.1 — Processing Long Documents and Large Information Collections
│   │   ├── 9.2.2 — Context Ordering and Position-Dependent Retrieval Behavior
│   │   ├── 9.2.3 — Lost-in-the-Middle Effects and Context Distractors
│   │   ├── 9.2.4 — Document Segmentation and Selective Evidence Inclusion
│   │   └── 9.2.5 — Evaluating Long-Context Comprehension and Evidence Recall
│   │
│   ├── Lesson 9.3 — Multi-Turn Conversation Design
│   │   ├── 9.3.1 — Stateless Models and Stateful Conversations
│   │   ├── 9.3.2 — Maintaining Message Roles and Conversation History
│   │   ├── 9.3.3 — Resolving Follow-Up Questions and Contextual References
│   │   ├── 9.3.4 — Preserving User Constraints and Updated Requirements
│   │   └── 9.3.5 — Managing Conversation Topic Changes and Conflicting Context
│   │
│   ├── Lesson 9.4 — Context Compression and Memory Management
│   │   ├── 9.4.1 — Message Trimming and Relevance-Based History Selection
│   │   ├── 9.4.2 — Conversation Summarization and Context Compaction
│   │   ├── 9.4.3 — Short-Term and Long-Term Application Memory
│   │   ├── 9.4.4 — External Memory Retrieval and Context Offloading
│   │   └── 9.4.5 — Preventing Information Loss, Stale Memory and Privacy Violations
│   │
│   └── Lesson 9.5 — Context Budgeting and Adaptive Context Construction
│       ├── 9.5.1 — Allocating Tokens to Instructions, Evidence and Responses
│       ├── 9.5.2 — Prioritizing Relevant Information under Context Constraints
│       ├── 9.5.3 — Deduplicating and Compressing Retrieved Content
│       ├── 9.5.4 — Adapting Context Size to Task Complexity
│       └── 9.5.5 — Measuring Context Effectiveness, Latency and Cost
│
├── 10. Retrieval-Augmented Generation and Grounded Prompting
│   │
│   ├── Lesson 10.1 — External Knowledge and Grounded Generation
│   │   ├── 10.1.1 — Parametric Knowledge and External Information Sources
│   │   ├── 10.1.2 — Knowledge Cutoffs and Unsupported Model Claims
│   │   ├── 10.1.3 — Retrieval-Augmented Generation Architecture
│   │   ├── 10.1.4 — Document Chunking, Embeddings and Semantic Retrieval
│   │   └── 10.1.5 — RAG versus Long-Context Prompting and Fine-Tuning
│   │
│   ├── Lesson 10.2 — Designing Retrieval-Augmented Prompts
│   │   ├── 10.2.1 — Separating User Queries from Retrieved Documents
│   │   ├── 10.2.2 — Formatting Retrieved Passages and Source Metadata
│   │   ├── 10.2.3 — Defining Evidence-Based Answer Requirements
│   │   ├── 10.2.4 — Handling Insufficient and Irrelevant Retrieved Context
│   │   └── 10.2.5 — Preventing Unsupported Knowledge Substitution
│   │
│   ├── Lesson 10.3 — Query Engineering and Retrieval Optimization
│   │   ├── 10.3.1 — Query Normalization and Search Intent Identification
│   │   ├── 10.3.2 — Query Rewriting and Contextual Question Reformulation
│   │   ├── 10.3.3 — Multi-Query Expansion and Query Decomposition
│   │   ├── 10.3.4 — Hypothetical Document Embeddings and Retrieval Guidance
│   │   └── 10.3.5 — Evaluating Retrieval Improvements and Query Drift
│   │
│   ├── Lesson 10.4 — Citation and Evidence Attribution Prompting
│   │   ├── 10.4.1 — Assigning Stable Identifiers to Source Documents
│   │   ├── 10.4.2 — Connecting Generated Claims to Supporting Passages
│   │   ├── 10.4.3 — Direct Quotations, Paraphrasing and Source Fidelity
│   │   ├── 10.4.4 — Resolving Conflicting Evidence and Source Uncertainty
│   │   └── 10.4.5 — Independently Verifying Citation Accuracy
│   │
│   └── Lesson 10.5 — Advanced Grounding and RAG Evaluation
│       ├── 10.5.1 — Multi-Step Evidence Retrieval and Information Synthesis
│       ├── 10.5.2 — Evidence Sufficiency and Answer Abstention
│       ├── 10.5.3 — Corrective Retrieval and Context Relevance Checks
│       ├── 10.5.4 — Retrieval Precision, Recall and Answer Faithfulness
│       └── 10.5.5 — Diagnosing Retrieval Failures versus Generation Failures
│
├── 11. Multimodal Prompt Engineering
│   │
│   ├── Lesson 11.1 — Multimodal Model Foundations
│   │   ├── 11.1.1 — Text, Image, Audio and Video Modalities
│   │   ├── 11.1.2 — Modality Encoders and Shared Representations
│   │   ├── 11.1.3 — Combining Multiple Modalities in Model Requests
│   │   ├── 11.1.4 — Multimodal Context and Token Consumption
│   │   └── 11.1.5 — Modality-Specific Model Capabilities and Limitations
│   │
│   ├── Lesson 11.2 — Image Understanding and Visual Analysis Prompts
│   │   ├── 11.2.1 — Referencing Image Content in Text Instructions
│   │   ├── 11.2.2 — Object Recognition and Visual Attribute Extraction
│   │   ├── 11.2.3 — Spatial Relationships and Visual Question Answering
│   │   ├── 11.2.4 — Comparing Multiple Images and Visual Evidence
│   │   └── 11.2.5 — Handling Ambiguous Visual Details and Uncertain Identification
│   │
│   ├── Lesson 11.3 — Document, Table and Diagram Understanding
│   │   ├── 11.3.1 — Optical Character Recognition and Document Layout
│   │   ├── 11.3.2 — Extracting Information from Scanned Documents
│   │   ├── 11.3.3 — Interpreting Tables, Charts and Graphical Relationships
│   │   ├── 11.3.4 — Combining Textual and Visual Document Evidence
│   │   └── 11.3.5 — Validating Extracted Values and Diagram Interpretations
│   │
│   ├── Lesson 11.4 — Image Generation and Visual Editing Prompts
│   │   ├── 11.4.1 — Defining Subjects, Scenes and Visual Composition
│   │   ├── 11.4.2 — Specifying Style, Lighting, Color and Perspective
│   │   ├── 11.4.3 — Reference Images and Targeted Image Editing
│   │   ├── 11.4.4 — Preserving Subject Identity and Unchanged Visual Elements
│   │   └── 11.4.5 — Evaluating Generated Images and Iteratively Refining Prompts
│   │
│   └── Lesson 11.5 — Audio, Speech and Video Prompting
│       ├── 11.5.1 — Audio Transcription and Speech Understanding
│       ├── 11.5.2 — Speaker Attribution and Audio Content Summarization
│       ├── 11.5.3 — Speech Generation and Voice Style Instructions
│       ├── 11.5.4 — Video Frame Sequences and Temporal Understanding
│       └── 11.5.5 — Evaluating Multimodal Accuracy, Consent and Privacy
│
└── 12. Prompt Engineering for Software Development and Data Analysis
    │
    ├── Lesson 12.1 — Code Generation and Implementation Prompting
    │   ├── 12.1.1 — Defining Functional Requirements and Code Objectives
    │   ├── 12.1.2 — Specifying Programming Languages and Runtime Constraints
    │   ├── 12.1.3 — Providing Interfaces, Data Models and Existing Code Context
    │   ├── 12.1.4 — Requesting Maintainable Implementations and Acceptance Tests
    │   └── 12.1.5 — Compiling, Executing and Independently Verifying Generated Code
    │
    ├── Lesson 12.2 — Debugging and Code Review Prompting
    │   ├── 12.2.1 — Providing Reproduction Steps and Expected Behavior
    │   ├── 12.2.2 — Supplying Error Logs and Relevant Source Files
    │   ├── 12.2.3 — Requesting Evidence-Based Root-Cause Analysis
    │   ├── 12.2.4 — Specifying Minimal Fixes and Regression Requirements
    │   └── 12.2.5 — Validating Review Findings and Corrected Implementations
    │
    ├── Lesson 12.3 — Software Architecture and Technical Documentation Prompts
    │   ├── 12.3.1 — Translating Requirements into Architecture Specifications
    │   ├── 12.3.2 — Defining Component Responsibilities and Data Flows
    │   ├── 12.3.3 — Comparing Architecture Alternatives and Trade-Offs
    │   ├── 12.3.4 — Generating API Documentation and Technical Diagrams
    │   └── 12.3.5 — Verifying Technical Claims against Actual System Behavior
    │
    ├── Lesson 12.4 — Data Analysis and Numerical Reasoning Prompts
    │   ├── 12.4.1 — Defining Analytical Questions and Dataset Context
    │   ├── 12.4.2 — Specifying Data Cleaning and Transformation Requirements
    │   ├── 12.4.3 — Generating SQL Queries and Data Analysis Code
    │   ├── 12.4.4 — Requesting Statistical Calculations and Appropriate Visualizations
    │   └── 12.4.5 — Verifying Numerical Results and Avoiding Unsupported Conclusions
    │
    └── Lesson 12.5 — Educational and Technical Explanation Prompting
        ├── 12.5.1 — Defining Learner Knowledge Levels and Learning Objectives
        ├── 12.5.2 — Establishing Concept Dependencies and Learning Progression
        ├── 12.5.3 — Generating Worked Examples and Mechanism-Based Explanations
        ├── 12.5.4 — Specifying Accurate Diagrams and Visual Learning Requirements
        └── 12.5.5 — Evaluating Technical Accuracy, Clarity and Educational Completeness
```

## Part IV — Tool Calling, Agentic Prompting, Evaluation, Security and Production Engineering

```text
Prompt Engineering
│
├── 13. Tool Calling and Agentic Prompt Engineering
│   │
│   ├── Lesson 13.1 — Language Model Tool Calling Fundamentals
│   │   ├── 13.1.1 — Limitations of Standalone Language Model Generation
│   │   ├── 13.1.2 — External Functions and Tool-Based Capabilities
│   │   ├── 13.1.3 — Tool Names, Descriptions and Argument Schemas
│   │   ├── 13.1.4 — Model-Requested Tool Calls versus Actual Tool Execution
│   │   └── 13.1.5 — Returning Tool Results to Language Models
│   │
│   ├── Lesson 13.2 — Tool Description and Schema Engineering
│   │   ├── 13.2.1 — Writing Clear and Distinct Tool Descriptions
│   │   ├── 13.2.2 — Defining Argument Types and Required Parameters
│   │   ├── 13.2.3 — Communicating Tool Preconditions and Execution Limitations
│   │   ├── 13.2.4 — Designing Machine-Readable Tool Responses and Errors
│   │   └── 13.2.5 — Evaluating Tool Selection and Argument Accuracy
│   │
│   ├── Lesson 13.3 — Agent Instructions and ReAct-Style Workflows
│   │   ├── 13.3.1 — Agents, Objectives, Observations and Actions
│   │   ├── 13.3.2 — Reasoning and Acting with External Tools
│   │   ├── 13.3.3 — Designing Agent System Instructions and Operating Boundaries
│   │   ├── 13.3.4 — Iterative Tool Execution and Observation Integration
│   │   └── 13.3.5 — Agent Termination Conditions and Execution Budgets
│   │
│   ├── Lesson 13.4 — Planning, Delegation and Multi-Agent Prompt Design
│   │   ├── 13.4.1 — Planner-Executor Agent Architectures
│   │   ├── 13.4.2 — Defining Specialized Agent Roles and Responsibilities
│   │   ├── 13.4.3 — Supervisor Instructions and Subagent Task Delegation
│   │   ├── 13.4.4 — Agent Handoffs and Structured Communication Contracts
│   │   └── 13.4.5 — Preventing Coordination Loops and Conflicting Agent Objectives
│   │
│   └── Lesson 13.5 — Reliable Agentic Prompting and Human Oversight
│       ├── 13.5.1 — Defining Autonomy Boundaries and Allowed Operations
│       ├── 13.5.2 — Prompting Agents to Request Missing Information
│       ├── 13.5.3 — Independent Permission Enforcement and Human Approval
│       ├── 13.5.4 — Handling Tool Failures and Incomplete Task Execution
│       └── 13.5.5 — Evaluating Agent Outcomes, Side Effects and Task Reliability
│
├── 14. Prompt Evaluation, Experimentation and Automated Optimization
│   │
│   ├── Lesson 14.1 — Prompt Evaluation Fundamentals
│   │   ├── 14.1.1 — Defining Prompt Quality and Task Success
│   │   ├── 14.1.2 — Establishing Baseline Prompts and Expected Outcomes
│   │   ├── 14.1.3 — Constructing Representative Evaluation Datasets
│   │   ├── 14.1.4 — Separating Development and Held-Out Evaluation Examples
│   │   └── 14.1.5 — Defining Acceptance Thresholds and Failure Categories
│   │
│   ├── Lesson 14.2 — Quantitative and Qualitative Evaluation Methods
│   │   ├── 14.2.1 — Exact Match and Rule-Based Validation
│   │   ├── 14.2.2 — Classification Accuracy, Precision, Recall and F1 Score
│   │   ├── 14.2.3 — Semantic Similarity and Reference-Based Evaluation
│   │   ├── 14.2.4 — Factual Accuracy, Completeness and Instruction Adherence
│   │   └── 14.2.5 — Human Evaluation and Consistent Scoring Rubrics
│   │
│   ├── Lesson 14.3 — LLM-as-a-Judge Evaluation
│   │   ├── 14.3.1 — Using Language Models as Response Evaluators
│   │   ├── 14.3.2 — Designing Explicit Evaluation Criteria and Rating Scales
│   │   ├── 14.3.3 — Pointwise, Pairwise and Reference-Based Judgments
│   │   ├── 14.3.4 — Position Bias, Verbosity Bias and Evaluator Calibration
│   │   └── 14.3.5 — Measuring Agreement with Human and Deterministic Evaluators
│   │
│   ├── Lesson 14.4 — Controlled Prompt Experiments and A/B Testing
│   │   ├── 14.4.1 — Formulating Prompt Improvement Hypotheses
│   │   ├── 14.4.2 — Isolating Prompt Variables and Controlling Model Settings
│   │   ├── 14.4.3 — Repeated Sampling and Response Variability
│   │   ├── 14.4.4 — Comparing Performance with Statistical Uncertainty
│   │   └── 14.4.5 — Selecting Prompt Variants Based on Quality and Resource Trade-Offs
│   │
│   └── Lesson 14.5 — Automated Prompt Optimization
│       ├── 14.5.1 — Meta-Prompting and Model-Assisted Prompt Generation
│       ├── 14.5.2 — Error-Driven Instruction and Example Refinement
│       ├── 14.5.3 — Candidate Prompt Search and Automated Selection
│       ├── 14.5.4 — Declarative Prompt Optimization with Frameworks such as DSPy
│       └── 14.5.5 — Preventing Evaluation Overfitting and Validating Generalization
│
├── 15. Prompt Security, Robustness and Responsible AI
│   │
│   ├── Lesson 15.1 — Prompt Security and Threat Modeling
│   │   ├── 15.1.1 — Trusted Instructions and Untrusted Input Boundaries
│   │   ├── 15.1.2 — Language Model Application Attack Surfaces
│   │   ├── 15.1.3 — Confidentiality, Integrity and Availability Risks
│   │   ├── 15.1.4 — Prompt-Level Controls versus Application-Level Security
│   │   └── 15.1.5 — Defense-in-Depth for Prompt-Driven Applications
│   │
│   ├── Lesson 15.2 — Prompt Injection and Jailbreak Resistance
│   │   ├── 15.2.1 — Direct Prompt Injection and Instruction Manipulation
│   │   ├── 15.2.2 — Indirect Injection through Documents and Tool Responses
│   │   ├── 15.2.3 — Jailbreak Attempts and Model Safety Limitations
│   │   ├── 15.2.4 — Separating Instructions, External Data and Execution Authority
│   │   └── 15.2.5 — Authorized Defensive Testing and Layered Mitigation Strategies
│   │
│   ├── Lesson 15.3 — Sensitive Information and Privacy-Aware Prompting
│   │   ├── 15.3.1 — Identifying Personal and Confidential Information
│   │   ├── 15.3.2 — Data Minimization and Input Redaction
│   │   ├── 15.3.3 — Protecting Credentials and Internal Application Configuration
│   │   ├── 15.3.4 — Preventing Cross-User and Cross-Tenant Information Exposure
│   │   └── 15.3.5 — Privacy-Aware Prompt Logging and Data Retention
│   │
│   ├── Lesson 15.4 — Hallucination, Bias and Responsible Response Design
│   │   ├── 15.4.1 — Sources and Types of Language Model Hallucination
│   │   ├── 15.4.2 — Evidence Requirements and Uncertainty Communication
│   │   ├── 15.4.3 — Stereotypes, Representation Bias and Fairness
│   │   ├── 15.4.4 — High-Stakes Task Limitations and Human Escalation
│   │   └── 15.4.5 — Evaluating Responsible Behavior across Diverse User Scenarios
│   │
│   └── Lesson 15.5 — Prompt Robustness and Security Regression Testing
│       ├── 15.5.1 — Testing Paraphrased, Noisy and Unexpected Inputs
│       ├── 15.5.2 — Evaluating Conflicting Instructions and Boundary Conditions
│       ├── 15.5.3 — Testing Unauthorized Tool Requests and Data Access
│       ├── 15.5.4 — Independent Output Validation and Safety Regression Suites
│       └── 15.5.5 — Security Incident Analysis and Controlled Prompt Remediation
│
└── 16. Production Prompt Engineering and End-to-End Projects
    │
    ├── Lesson 16.1 — Prompt Templates, Registries and Lifecycle Management
    │   ├── 16.1.1 — Static Prompts and Parameterized Prompt Templates
    │   ├── 16.1.2 — Input Variables, Template Rendering and Validation
    │   ├── 16.1.3 — Prompt Registries and Reusable Component Libraries
    │   ├── 16.1.4 — Prompt Versioning, Change History and Environment Configuration
    │   └── 16.1.5 — Model Migration, Compatibility Testing and Prompt Rollback
    │
    ├── Lesson 16.2 — Production Performance and Prompt Observability
    │   ├── 16.2.1 — Measuring Token Usage, Latency and Request Costs
    │   ├── 16.2.2 — Prompt Prefix Caching and Cache-Aware Context Organization
    │   ├── 16.2.3 — Model Routing, Batch Processing and Response Streaming
    │   ├── 16.2.4 — Prompt Tracing, Error Monitoring and User Feedback
    │   └── 16.2.5 — Continuous Evaluation and Production Quality Regression Detection
    │
    ├── Lesson 16.3 — Project: Intelligent Document Extraction System
    │   ├── 16.3.1 — Defining Extraction Requirements and Structured Output Schemas
    │   ├── 16.3.2 — Designing Zero-Shot and Few-Shot Extraction Prompts
    │   ├── 16.3.3 — Integrating Document Context and Multimodal Processing
    │   ├── 16.3.4 — Implementing Schema Validation and Source Evidence Verification
    │   └── 16.3.5 — Evaluating Extraction Accuracy, Robustness and Processing Costs
    │
    ├── Lesson 16.4 — Project: Grounded Conversational Knowledge Assistant
    │   ├── 16.4.1 — Defining Assistant Objectives and Knowledge Boundaries
    │   ├── 16.4.2 — Designing Retrieval-Augmented and Citation-Based Prompts
    │   ├── 16.4.3 — Implementing Conversation State and Adaptive Context Management
    │   ├── 16.4.4 — Integrating Evidence Validation, Abstention and Security Controls
    │   └── 16.4.5 — Evaluating Grounded Responses and Multi-Turn Reliability
    │
    └── Lesson 16.5 — Project: Production-Grade Agentic Prompt Engineering Platform
        ├── 16.5.1 — Designing Versioned Prompts and Modular Workflow Architecture
        ├── 16.5.2 — Integrating Structured Outputs, Tool Calling and Agent Instructions
        ├── 16.5.3 — Building Automated Evaluation and Prompt Optimization Pipelines
        ├── 16.5.4 — Implementing Independent Security Controls and Human Approval Gates
        └── 16.5.5 — End-to-End Validation of Quality, Security, Cost and Operational Reliability
```

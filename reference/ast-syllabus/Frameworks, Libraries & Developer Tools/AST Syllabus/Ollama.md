# Ollama — Mini Syllabus

**AST-style hierarchical knowledge tree | Beginner-friendly → Applied implementation**

- **Category:** Local LLM Inference
- **Sections:** 4
- **Lessons:** 20
- **Sublessons:** 120
- **Structure:** Framework / Library → Section → Lesson → Numbered sublesson
- **Official documentation:** https://docs.ollama.com/

## Learning progression

Understand what the tool is, why it exists, what problem it solves, where it fits in the ecosystem, how its mechanism works and how a developer would design a solution around it. No installation or API-first teaching in the opening section. Then progress into setup, a first working example, implementation patterns, constraints and applied projects. Introduce prerequisites where they are first needed; do not assume prior familiarity with the tool.

## Lesson generation rules

- Generate one lesson group per `Lesson <section.lesson ID> —` node; include all six numbered sublessons in order and preserve exact IDs.
- Level 1 Beginner friendly only. Build the idea; teach jargon on the go. No textbook filler, childish analogies or unexplained API names.
- Explain what each concept is, why it matters and where it fits before demonstrating how.
- Opening section: conceptual explanation, architectural illustrations, meaningful comparisons and realistic input/output examples; no setup, boilerplate or code-first teaching.
- Later sections: runnable examples when appropriate, clear inputs, expected outputs, common errors and verification; explain prerequisites before using them.
- Verify version-sensitive packages, APIs, capabilities and deployment options against the official documentation.
- Explain local inference, hardware, model variants and the model-runtime boundary. Use licensed models and a local or access-controlled service.
- Provide static, legible SVG diagrams of real mechanisms; use clear labels and generous spacing without overlaps.

## Section allocation

| Section | Lessons |
|---|---:|
| 01. Understanding Ollama | 5 |
| 02. Running the first model | 5 |
| 03. Building local AI applications | 5 |
| 04. Performance and deployment | 5 |
| **Total** | **20** |

## Complete syllabus tree

```text
Ollama
│
├── 01. Understanding Ollama
│   │
│   ├── Lesson 1.1 — What Is Ollama?
│   │   ├── 1.1.1 — What a large language model is
│   │   ├── 1.1.2 — Inference versus training
│   │   ├── 1.1.3 — Ollama as a local model runtime and manager
│   │   ├── 1.1.4 — Model files and runtime
│   │   ├── 1.1.5 — Local API clients
│   │   └── 1.1.6 — Examples of local AI applications
│   │
│   ├── Lesson 1.2 — Why Run Models Locally?
│   │   ├── 1.2.1 — Cloud API dependence
│   │   ├── 1.2.2 — Data privacy considerations
│   │   ├── 1.2.3 — Offline use
│   │   ├── 1.2.4 — Latency and cost tradeoffs
│   │   ├── 1.2.5 — Hardware limitations
│   │   └── 1.2.6 — When a hosted model is preferable
│   │
│   ├── Lesson 1.3 — Ollama in the LLM Ecosystem
│   │   ├── 1.3.1 — Open-weight models
│   │   ├── 1.3.2 — Model licenses
│   │   ├── 1.3.3 — Runtime versus model framework
│   │   ├── 1.3.4 — Model registry
│   │   ├── 1.3.5 — Application frameworks and clients
│   │   └── 1.3.6 — Relationship to other local runtimes
│   │
│   ├── Lesson 1.4 — How Ollama Executes a Model
│   │   ├── 1.4.1 — Request arrives at service
│   │   ├── 1.4.2 — Model loading
│   │   ├── 1.4.3 — Quantized weights and device memory
│   │   ├── 1.4.4 — Tokenizing input
│   │   ├── 1.4.5 — Token generation and streaming
│   │   └── 1.4.6 — Model unloading
│   │
│   └── Lesson 1.5 — Choosing a Local Model
│       ├── 1.5.1 — Task capabilities
│       ├── 1.5.2 — Parameter count
│       ├── 1.5.3 — Quantization
│       ├── 1.5.4 — Context length
│       ├── 1.5.5 — CPU and GPU constraints
│       └── 1.5.6 — Verify license and benchmark
│
├── 02. Running the first model
│   │
│   ├── Lesson 2.1 — Install and Start Ollama
│   │   ├── 2.1.1 — Operating system requirements
│   │   ├── 2.1.2 — Installer
│   │   ├── 2.1.3 — Service process
│   │   ├── 2.1.4 — CLI commands
│   │   ├── 2.1.5 — Local endpoint health
│   │   └── 2.1.6 — Verify detected hardware
│   │
│   ├── Lesson 2.2 — Manage Models
│   │   ├── 2.2.1 — Find appropriate model
│   │   ├── 2.2.2 — Tags and variants
│   │   ├── 2.2.3 — pull
│   │   ├── 2.2.4 — list
│   │   ├── 2.2.5 — show metadata
│   │   └── 2.2.6 — Remove unused models
│   │
│   ├── Lesson 2.3 — First Conversation
│   │   ├── 2.3.1 — run command
│   │   ├── 2.3.2 — Prompt and generated tokens
│   │   ├── 2.3.3 — System setting
│   │   ├── 2.3.4 — Chat history
│   │   ├── 2.3.5 — Stop generation
│   │   └── 2.3.6 — Compare responses
│   │
│   ├── Lesson 2.4 — Customize a Model
│   │   ├── 2.4.1 — Purpose of Modelfile
│   │   ├── 2.4.2 — FROM
│   │   ├── 2.4.3 — SYSTEM
│   │   ├── 2.4.4 — PARAMETER
│   │   ├── 2.4.5 — Create named model
│   │   └── 2.4.6 — Verify behavior
│   │
│   └── Lesson 2.5 — Work with Local APIs
│       ├── 2.5.1 — Client-server requests
│       ├── 2.5.2 — Generate endpoint
│       ├── 2.5.3 — Chat messages
│       ├── 2.5.4 — Streaming response objects
│       ├── 2.5.5 — Completion fields
│       └── 2.5.6 — Handle API error
│   ────────────────────────────────────────
│
├── 03. Building local AI applications
│   │
│   ├── Lesson 3.1 — Python and Compatible Clients
│   │   ├── 3.1.1 — Python package
│   │   ├── 3.1.2 — Host configuration
│   │   ├── 3.1.3 — Chat client
│   │   ├── 3.1.4 — Generate call
│   │   ├── 3.1.5 — OpenAI-compatible subset
│   │   └── 3.1.6 — Inspect returned message
│   │
│   ├── Lesson 3.2 — Embeddings
│   │   ├── 3.2.1 — Embedding model versus chat model
│   │   ├── 3.2.2 — Embedding endpoint
│   │   ├── 3.2.3 — Vector dimensions
│   │   ├── 3.2.4 — Batch inputs
│   │   ├── 3.2.5 — Similarity calculation
│   │   └── 3.2.6 — Validate same model space
│   │
│   ├── Lesson 3.3 — Structured Output
│   │   ├── 3.3.1 — JSON response option
│   │   ├── 3.3.2 — JSON schema support
│   │   ├── 3.3.3 — Capability check
│   │   ├── 3.3.4 — Parse and validate
│   │   ├── 3.3.5 — Retry on invalid result
│   │   └── 3.3.6 — Test required fields
│   │
│   ├── Lesson 3.4 — Tool-Calling and Vision Models
│   │   ├── 3.4.1 — Supported model capabilities
│   │   ├── 3.4.2 — Tool definitions
│   │   ├── 3.4.3 — Function-call responses
│   │   ├── 3.4.4 — Tool result loop
│   │   ├── 3.4.5 — Image input
│   │   └── 3.4.6 — Limitations and test
│   │
│   └── Lesson 3.5 — Local Retrieval-Augmented Generation
│       ├── 3.5.1 — Authorized documents
│       ├── 3.5.2 — Chunking
│       ├── 3.5.3 — Embedding index
│       ├── 3.5.4 — Similarity retrieval
│       ├── 3.5.5 — Context prompt
│       └── 3.5.6 — Verify citations
│
└── 04. Performance and deployment
    │
    ├── Lesson 4.1 — Resource Management
    │   ├── 4.1.1 — Loaded model lifecycle
    │   ├── 4.1.2 — keep_alive
    │   ├── 4.1.3 — Context memory
    │   ├── 4.1.4 — GPU offload
    │   ├── 4.1.5 — Concurrency and queue limits
    │   └── 4.1.6 — Measure throughput
    │
    ├── Lesson 4.2 — Importing Supported Model Files
    │   ├── 4.2.1 — GGUF concept
    │   ├── 4.2.2 — Compatibility checks
    │   ├── 4.2.3 — Model license
    │   ├── 4.2.4 — Local FROM reference
    │   ├── 4.2.5 — Create model
    │   └── 4.2.6 — Verify output
    │
    ├── Lesson 4.3 — Secure Local Runtime
    │   ├── 4.3.1 — Local bind address
    │   ├── 4.3.2 — Network exposure risks
    │   ├── 4.3.3 — Access-controlled proxy
    │   ├── 4.3.4 — Secrets and private prompts
    │   ├── 4.3.5 — Request limits
    │   └── 4.3.6 — Test unauthorized access
    │
    ├── Lesson 4.4 — Local Agent Project
    │   ├── 4.4.1 — Select tool-capable model
    │   ├── 4.4.2 — Define read-only tools
    │   ├── 4.4.3 — Validate tool requests
    │   ├── 4.4.4 — Bound agent loop
    │   ├── 4.4.5 — Mock failure
    │   └── 4.4.6 — Trace completion
    │
    └── Lesson 4.5 — Offline Inference Service Project
        ├── 4.5.1 — Pin model variants
        ├── 4.5.2 — Start runtime
        ├── 4.5.3 — Request interface
        ├── 4.5.4 — Timeout and resource monitoring
        ├── 4.5.5 — Restart recovery
        └── 4.5.6 — Reproducible benchmark
```

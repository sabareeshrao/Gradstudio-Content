# LangGraph — Mini Syllabus

**AST-style hierarchical knowledge tree | Beginner-friendly → Applied implementation**

- **Category:** Agentic AI
- **Sections:** 7
- **Lessons:** 35
- **Sublessons:** 210
- **Structure:** Framework / Library → Section → Lesson → Numbered sublesson
- **Official documentation:** https://docs.langchain.com/oss/python/langgraph/overview

## Learning progression

Understand what the tool is, why it exists, what problem it solves, where it fits in the ecosystem, how its mechanism works and how a developer would design a solution around it. No installation or API-first teaching in the opening section. Then progress into setup, a first working example, implementation patterns, constraints and applied projects. Introduce prerequisites where they are first needed; do not assume prior familiarity with the tool.

## Lesson generation rules

- Generate one lesson group per `Lesson <section.lesson ID> —` node; include all six numbered sublessons in order and preserve exact IDs.
- Level 1 Beginner friendly only. Build the idea; teach jargon on the go. No textbook filler, childish analogies or unexplained API names.
- Explain what each concept is, why it matters and where it fits before demonstrating how.
- Opening section: conceptual explanation, architectural illustrations, meaningful comparisons and realistic input/output examples; no setup, boilerplate or code-first teaching.
- Later sections: runnable examples when appropriate, clear inputs, expected outputs, common errors and verification; explain prerequisites before using them.
- Verify version-sensitive packages, APIs, capabilities and deployment options against the official documentation.
- Use explicit graph states, typed updates, and traces. Distinguish deterministic and model-driven steps; use authorized read-only tools and bound loops.
- Provide static, legible SVG diagrams of real mechanisms; use clear labels and generous spacing without overlaps.

## Section allocation

| Section | Lessons |
|---|---:|
| 01. Understanding LangGraph | 5 |
| 02. Your first graphs | 5 |
| 03. Agent loops and tools | 5 |
| 04. Graph composition and state | 5 |
| 05. Persistence and human oversight | 5 |
| 06. Reliable graph applications | 5 |
| 07. Applied agent workflows | 5 |
| **Total** | **35** |

## Complete syllabus tree

```text
LangGraph
│
├── 01. Understanding LangGraph
│   │
│   ├── Lesson 1.1 — What Is LangGraph?
│   │   ├── 1.1.1 — What an AI agent does
│   │   ├── 1.1.2 — What orchestration means
│   │   ├── 1.1.3 — LangGraph as a stateful graph runtime
│   │   ├── 1.1.4 — Nodes and edges idea
│   │   ├── 1.1.5 — Long-running agent use cases
│   │   └── 1.1.6 — Workflow example without code
│   │
│   ├── Lesson 1.2 — Why Do Agents Need LangGraph?
│   │   ├── 1.2.1 — Limitations of one model call
│   │   ├── 1.2.2 — Unpredictable agent loops
│   │   ├── 1.2.3 — Explicit state and control flow
│   │   ├── 1.2.4 — Recovering interrupted work
│   │   ├── 1.2.5 — Human review
│   │   └── 1.2.6 — When a simple script is enough
│   │
│   ├── Lesson 1.3 — LangGraph in the Agent Ecosystem
│   │   ├── 1.3.1 — Model provider API
│   │   ├── 1.3.2 — LangChain model and tool integrations
│   │   ├── 1.3.3 — LangGraph execution runtime
│   │   ├── 1.3.4 — Higher-level agent frameworks
│   │   ├── 1.3.5 — LangSmith observability
│   │   └── 1.3.6 — Choosing the appropriate abstraction
│   │
│   ├── Lesson 1.4 — How a State Graph Executes
│   │   ├── 1.4.1 — Graph state
│   │   ├── 1.4.2 — Node reads and updates
│   │   ├── 1.4.3 — Edges and routers
│   │   ├── 1.4.4 — State merging
│   │   ├── 1.4.5 — Execution until terminal condition
│   │   └── 1.4.6 — Walk through an example graph
│   │
│   └── Lesson 1.5 — Designing an Agent Workflow
│       ├── 1.5.1 — Deterministic versus model-driven steps
│       ├── 1.5.2 — Task input and output
│       ├── 1.5.3 — State schema
│       ├── 1.5.4 — Tool boundaries
│       ├── 1.5.5 — Failure and termination plan
│       └── 1.5.6 — Sketch a complete graph
│
├── 02. Your first graphs
│   │
│   ├── Lesson 2.1 — Set Up and Run LangGraph
│   │   ├── 2.1.1 — Install and version check
│   │   ├── 2.1.2 — StateGraph import
│   │   ├── 2.1.3 — Simple state definition
│   │   ├── 2.1.4 — First node
│   │   ├── 2.1.5 — Compile graph
│   │   └── 2.1.6 — Invoke with sample input
│   │
│   ├── Lesson 2.2 — Understanding Graph State
│   │   ├── 2.2.1 — TypedDict and field types
│   │   ├── 2.2.2 — State channels
│   │   ├── 2.2.3 — Partial updates
│   │   ├── 2.2.4 — Input and output schemas
│   │   ├── 2.2.5 — Inspect returned state
│   │   └── 2.2.6 — Validate boundaries
│   │
│   ├── Lesson 2.3 — Nodes and Sequential Edges
│   │   ├── 2.3.1 — Node contract
│   │   ├── 2.3.2 — State input
│   │   ├── 2.3.3 — Return updates
│   │   ├── 2.3.4 — START and END
│   │   ├── 2.3.5 — add_edge
│   │   └── 2.3.6 — Trace execution
│   │
│   ├── Lesson 2.4 — Conditional Edges
│   │   ├── 2.4.1 — Router function
│   │   ├── 2.4.2 — Routing labels
│   │   ├── 2.4.3 — Mapping to nodes
│   │   ├── 2.4.4 — Default path
│   │   ├── 2.4.5 — Termination
│   │   └── 2.4.6 — Test all branches
│   │
│   └── Lesson 2.5 — Messages and Chat State
│       ├── 2.5.1 — Human and AI messages
│       ├── 2.5.2 — Tool messages
│       ├── 2.5.3 — MessagesState
│       ├── 2.5.4 — add_messages reducer
│       ├── 2.5.5 — Message IDs
│       └── 2.5.6 — Inspect conversation
│   ────────────────────────────────────────
│
├── 03. Agent loops and tools
│   │
│   ├── Lesson 3.1 — Adding a Language Model
│   │   ├── 3.1.1 — Provider choice
│   │   ├── 3.1.2 — Model initialization
│   │   ├── 3.1.3 — Instructions
│   │   ├── 3.1.4 — Messages input
│   │   ├── 3.1.5 — Model response
│   │   └── 3.1.6 — Mock invocation
│   │
│   ├── Lesson 3.2 — Defining Tools
│   │   ├── 3.2.1 — Typed function arguments
│   │   ├── 3.2.2 — Tool name and description
│   │   ├── 3.2.3 — Tool schema
│   │   ├── 3.2.4 — Model binding
│   │   ├── 3.2.5 — Return values
│   │   └── 3.2.6 — Validate arguments
│   │
│   ├── Lesson 3.3 — Executing Tool Calls
│   │   ├── 3.3.1 — Tool call request
│   │   ├── 3.3.2 — ToolNode
│   │   ├── 3.3.3 — ToolMessage
│   │   ├── 3.3.4 — Conditional tool routing
│   │   ├── 3.3.5 — Repeat model call
│   │   └── 3.3.6 — Stop condition
│   │
│   ├── Lesson 3.4 — Structured Model Output
│   │   ├── 3.4.1 — Required fields
│   │   ├── 3.4.2 — Schema representation
│   │   ├── 3.4.3 — Supported model methods
│   │   ├── 3.4.4 — Parse result
│   │   ├── 3.4.5 — Validation errors
│   │   └── 3.4.6 — Route invalid data
│   │
│   └── Lesson 3.5 — Bounding Agent Behavior
│       ├── 3.5.1 — Recursion limit
│       ├── 3.5.2 — Maximum tool calls
│       ├── 3.5.3 — Tool permissions
│       ├── 3.5.4 — Read-only tools
│       ├── 3.5.5 — Fallback branch
│       └── 3.5.6 — Test endless-loop prevention
│
├── 04. Graph composition and state
│   │
│   ├── Lesson 4.1 — State Reducers
│   │   ├── 4.1.1 — Default overwrite semantics
│   │   ├── 4.1.2 — Annotated reducers
│   │   ├── 4.1.3 — Multiple updates
│   │   ├── 4.1.4 — Append versus replace
│   │   ├── 4.1.5 — Deterministic merges
│   │   └── 4.1.6 — Test concurrent updates
│   │
│   ├── Lesson 4.2 — Parallel Graph Branches
│   │   ├── 4.2.1 — Fan-out
│   │   ├── 4.2.2 — Independent work
│   │   ├── 4.2.3 — Fan-in
│   │   ├── 4.2.4 — Aggregation
│   │   ├── 4.2.5 — Shared state conflict
│   │   └── 4.2.6 — Trace parallel output
│   │
│   ├── Lesson 4.3 — Dynamic Work Distribution
│   │   ├── 4.3.1 — Work-item lists
│   │   ├── 4.3.2 — Send objects
│   │   ├── 4.3.3 — Per-item state
│   │   ├── 4.3.4 — Worker node
│   │   ├── 4.3.5 — Aggregation reducer
│   │   └── 4.3.6 — Limit work size
│   │
│   ├── Lesson 4.4 — Command-Based Routing
│   │   ├── 4.4.1 — Command updates
│   │   ├── 4.4.2 — Dynamic goto
│   │   ├── 4.4.3 — Return type
│   │   ├── 4.4.4 — Edge interaction
│   │   ├── 4.4.5 — Branch correctness
│   │   └── 4.4.6 — Inspect route trace
│   │
│   └── Lesson 4.5 — Subgraphs and Reuse
│       ├── 4.5.1 — Parent graph
│       ├── 4.5.2 — Child state
│       ├── 4.5.3 — Shared keys
│       ├── 4.5.4 — Wrapper node
│       ├── 4.5.5 — Compile subgraph
│       └── 4.5.6 — Test nested execution
│   ────────────────────────────────────────
│
├── 05. Persistence and human oversight
│   │
│   ├── Lesson 5.1 — Checkpointing
│   │   ├── 5.1.1 — Why execution needs durable state
│   │   ├── 5.1.2 — Checkpointer
│   │   ├── 5.1.3 — Thread identifier
│   │   ├── 5.1.4 — Snapshot contents
│   │   ├── 5.1.5 — Inspect history
│   │   └── 5.1.6 — Persistent backend choice
│   │
│   ├── Lesson 5.2 — Resume and Recover
│   │   ├── 5.2.1 — Run interruption
│   │   ├── 5.2.2 — Load checkpoint
│   │   ├── 5.2.3 — Restore state
│   │   ├── 5.2.4 — Node restart
│   │   ├── 5.2.5 — Idempotent operations
│   │   └── 5.2.6 — Simulate a crash
│   │
│   ├── Lesson 5.3 — Dynamic Interrupts
│   │   ├── 5.3.1 — interrupt payload
│   │   ├── 5.3.2 — Persistent execution prerequisite
│   │   ├── 5.3.3 — Pause for external response
│   │   ├── 5.3.4 — Command resume
│   │   ├── 5.3.5 — Node replay
│   │   └── 5.3.6 — Verify safe continuation
│   │
│   ├── Lesson 5.4 — Human Approval Flow
│   │   ├── 5.4.1 — Show proposed action
│   │   ├── 5.4.2 — Role and authorization
│   │   ├── 5.4.3 — Approve or reject
│   │   ├── 5.4.4 — Revised inputs
│   │   ├── 5.4.5 — Audit state
│   │   └── 5.4.6 — Denial test
│   │
│   └── Lesson 5.5 — Conversation and Long-Term Memory
│       ├── 5.5.1 — Thread-local messages
│       ├── 5.5.2 — Cross-thread store
│       ├── 5.5.3 — Scoped namespaces
│       ├── 5.5.4 — Retrieval
│       ├── 5.5.5 — Context trimming
│       └── 5.5.6 — User isolation
│
├── 06. Reliable graph applications
│   │
│   ├── Lesson 6.1 — Streaming Graph Events
│   │   ├── 6.1.1 — State updates
│   │   ├── 6.1.2 — Full values
│   │   ├── 6.1.3 — Model tokens
│   │   ├── 6.1.4 — Event iteration
│   │   ├── 6.1.5 — Progress display
│   │   └── 6.1.6 — Error handling
│   │
│   ├── Lesson 6.2 — Async Execution
│   │   ├── 6.2.1 — Async node functions
│   │   ├── 6.2.2 — ainvoke and astream
│   │   ├── 6.2.3 — Concurrent I/O
│   │   ├── 6.2.4 — Timeout
│   │   ├── 6.2.5 — Cancellation
│   │   └── 6.2.6 — Test delayed tools
│   │
│   ├── Lesson 6.3 — Handling Failures
│   │   ├── 6.3.1 — Transient versus permanent error
│   │   ├── 6.3.2 — Supported retry configuration
│   │   ├── 6.3.3 — Fallback node
│   │   ├── 6.3.4 — Retry limit
│   │   ├── 6.3.5 — Side-effect safety
│   │   └── 6.3.6 — Failure fixture
│   │
│   ├── Lesson 6.4 — Testing Graph Logic
│   │   ├── 6.4.1 — Node unit test
│   │   ├── 6.4.2 — Fake chat model
│   │   ├── 6.4.3 — Fixture state
│   │   ├── 6.4.4 — Route assertions
│   │   ├── 6.4.5 — Integration test
│   │   └── 6.4.6 — Regression traces
│   │
│   └── Lesson 6.5 — Observing Agent Runs
│       ├── 6.5.1 — Graph diagram
│       ├── 6.5.2 — Trace identifiers
│       ├── 6.5.3 — Node timing
│       ├── 6.5.4 — Tool call costs
│       ├── 6.5.5 — Sensitive-state redaction
│       └── 6.5.6 — Diagnose a failed run
│   ────────────────────────────────────────
│
└── 07. Applied agent workflows
    │
    ├── Lesson 7.1 — Retrieval Agent
    │   ├── 7.1.1 — Retriever node
    │   ├── 7.1.2 — Evidence state
    │   ├── 7.1.3 — Relevance decision
    │   ├── 7.1.4 — Grounded generation
    │   ├── 7.1.5 — Unsupported questions
    │   └── 7.1.6 — Evaluation examples
    │
    ├── Lesson 7.2 — Planner and Executor
    │   ├── 7.2.1 — Task decomposition
    │   ├── 7.2.2 — Plan representation
    │   ├── 7.2.3 — Worker step
    │   ├── 7.2.4 — Progress state
    │   ├── 7.2.5 — Bounded replanning
    │   └── 7.2.6 — Verify completion
    │
    ├── Lesson 7.3 — Multi-Agent Coordinator
    │   ├── 7.3.1 — Specialist graphs
    │   ├── 7.3.2 — Supervisor routing
    │   ├── 7.3.3 — Shared result contract
    │   ├── 7.3.4 — State isolation
    │   ├── 7.3.5 — Stop condition
    │   └── 7.3.6 — Compare outcomes
    │
    ├── Lesson 7.4 — Production Graph Service
    │   ├── 7.4.1 — Request validation
    │   ├── 7.4.2 — Thread storage
    │   ├── 7.4.3 — Authentication
    │   ├── 7.4.4 — Concurrent execution
    │   ├── 7.4.5 — Durable checkpoint recovery
    │   └── 7.4.6 — Health checks
    │
    └── Lesson 7.5 — Capstone Approval-Based Research Agent
        ├── 7.5.1 — Input question
        ├── 7.5.2 — Parallel search tools
        ├── 7.5.3 — Source aggregation
        ├── 7.5.4 — Review interrupt
        ├── 7.5.5 — Grounded report
        └── 7.5.6 — Recovery and evaluation
```

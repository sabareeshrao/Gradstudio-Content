# Microsoft Agent Framework — Mini Syllabus

**AST-style hierarchical knowledge tree | Beginner-friendly → Applied implementation**

- **Category:** AI Agents
- **Sections:** 7
- **Lessons:** 35
- **Sublessons:** 210
- **Structure:** Framework / Library → Section → Lesson → Numbered sublesson
- **Official documentation:** https://learn.microsoft.com/en-us/agent-framework/

## Learning progression

Understand what the tool is, why it exists, what problem it solves, where it fits in the ecosystem, how its mechanism works and how a developer would design a solution around it. No installation or API-first teaching in the opening section. Then progress into setup, a first working example, implementation patterns, constraints and applied projects. Introduce prerequisites where they are first needed; do not assume prior familiarity with the tool.

## Lesson generation rules

- Generate one lesson group per `Lesson <section.lesson ID> —` node; include all six numbered sublessons in order and preserve exact IDs.
- Level 1 Beginner friendly only. Build the idea; teach jargon on the go. No textbook filler, childish analogies or unexplained API names.
- Explain what each concept is, why it matters and where it fits before demonstrating how.
- Opening section: conceptual explanation, architectural illustrations, meaningful comparisons and realistic input/output examples; no setup, boilerplate or code-first teaching.
- Later sections: runnable examples when appropriate, clear inputs, expected outputs, common errors and verification; explain prerequisites before using them.
- Verify version-sensitive packages, APIs, capabilities and deployment options against the official documentation.
- Use the supported Python SDK for implementation. Explain the agent, model client, session, context provider, tool, middleware and workflow boundaries. Mock external tools; check permissions before actions.
- Provide static, legible SVG diagrams of real mechanisms; use clear labels and generous spacing without overlaps.

## Section allocation

| Section | Lessons |
|---|---:|
| 01. Understanding Microsoft Agent Framework | 5 |
| 02. Creating the first agent | 5 |
| 03. Tools and interaction | 5 |
| 04. Sessions and context providers | 5 |
| 05. Workflow construction | 5 |
| 06. Multi-agent orchestration and assurance | 5 |
| 07. Delivery and applied work | 5 |
| **Total** | **35** |

## Complete syllabus tree

```text
Microsoft Agent Framework
│
├── 01. Understanding Microsoft Agent Framework
│   │
│   ├── Lesson 1.1 — What Is Microsoft Agent Framework?
│   │   ├── 1.1.1 — AI agent definition
│   │   ├── 1.1.2 — Agent framework versus language model
│   │   ├── 1.1.3 — Framework purpose
│   │   ├── 1.1.4 — Agents and workflows
│   │   ├── 1.1.5 — Supported implementation ecosystems
│   │   └── 1.1.6 — Example enterprise assistant
│   │
│   ├── Lesson 1.2 — Why Use an Agent Framework?
│   │   ├── 1.2.1 — Manual model and tool coordination
│   │   ├── 1.2.2 — State across turns
│   │   ├── 1.2.3 — Multi-step tasks
│   │   ├── 1.2.4 — Reliable control flow
│   │   ├── 1.2.5 — Integration and operational needs
│   │   └── 1.2.6 — When ordinary automation is sufficient
│   │
│   ├── Lesson 1.3 — Microsoft Agent Framework in the Ecosystem
│   │   ├── 1.3.1 — Relationship to Semantic Kernel and AutoGen lineage
│   │   ├── 1.3.2 — Model provider independence
│   │   ├── 1.3.3 — Microsoft Foundry and other providers
│   │   ├── 1.3.4 — Python and C# SDK paths
│   │   ├── 1.3.5 — MCP integration role
│   │   └── 1.3.6 — Comparing general agent runtimes
│   │
│   ├── Lesson 1.4 — How an Agent Works Internally
│   │   ├── 1.4.1 — Model client
│   │   ├── 1.4.2 — Agent instructions
│   │   ├── 1.4.3 — Tool registry
│   │   ├── 1.4.4 — Session and context providers
│   │   ├── 1.4.5 — Middleware and execution loop
│   │   └── 1.4.6 — Trace a user request
│   │
│   └── Lesson 1.5 — Agents Versus Workflows
│       ├── 1.5.1 — Model-selected action
│       ├── 1.5.2 — Deterministic execution path
│       ├── 1.5.3 — Agent as a workflow component
│       ├── 1.5.4 — Executors and messages
│       ├── 1.5.5 — Human decision boundaries
│       └── 1.5.6 — Choose a suitable design
│
├── 02. Creating the first agent
│   │
│   ├── Lesson 2.1 — Development Setup
│   │   ├── 2.1.1 — Python environment
│   │   ├── 2.1.2 — Current supported SDK
│   │   ├── 2.1.3 — Install package
│   │   ├── 2.1.4 — Provider configuration
│   │   ├── 2.1.5 — Test model connection
│   │   └── 2.1.6 — Verify release and capabilities
│   │
│   ├── Lesson 2.2 — Model Client Fundamentals
│   │   ├── 2.2.1 — Provider endpoint
│   │   ├── 2.2.2 — Model identifier
│   │   ├── 2.2.3 — Messages and roles
│   │   ├── 2.2.4 — Inference settings
│   │   ├── 2.2.5 — Returned response
│   │   └── 2.2.6 — Model-client mock
│   │
│   ├── Lesson 2.3 — Agent Definition
│   │   ├── 2.3.1 — Agent name and purpose
│   │   ├── 2.3.2 — Instructions
│   │   ├── 2.3.3 — Model attachment
│   │   ├── 2.3.4 — Create agent
│   │   ├── 2.3.5 — Run a question
│   │   └── 2.3.6 — Inspect return value
│   │
│   ├── Lesson 2.4 — Understanding Agent Runs
│   │   ├── 2.4.1 — Input message
│   │   ├── 2.4.2 — Context assembly
│   │   ├── 2.4.3 — Model invocation
│   │   ├── 2.4.4 — Returned text
│   │   ├── 2.4.5 — Streaming updates
│   │   └── 2.4.6 — Inspect error events
│   │
│   └── Lesson 2.5 — Structured Agent Output
│       ├── 2.5.1 — Required fields
│       ├── 2.5.2 — Schema options
│       ├── 2.5.3 — Provider compatibility
│       ├── 2.5.4 — Parsing response
│       ├── 2.5.5 — Validate fields
│       └── 2.5.6 — Test invalid response
│   ────────────────────────────────────────
│
├── 03. Tools and interaction
│   │
│   ├── Lesson 3.1 — Function Tools
│   │   ├── 3.1.1 — Why agents need external functions
│   │   ├── 3.1.2 — Typed parameters
│   │   ├── 3.1.3 — Descriptions
│   │   ├── 3.1.4 — Registration
│   │   ├── 3.1.5 — Invocation
│   │   └── 3.1.6 — Trace synthetic result
│   │
│   ├── Lesson 3.2 — Tool Calling Lifecycle
│   │   ├── 3.2.1 — Model proposes call
│   │   ├── 3.2.2 — Framework validates arguments
│   │   ├── 3.2.3 — Function dispatch
│   │   ├── 3.2.4 — Tool result
│   │   ├── 3.2.5 — Follow-up model request
│   │   └── 3.2.6 — Bound loop
│   │
│   ├── Lesson 3.3 — Tool Approval and Permissions
│   │   ├── 3.3.1 — Authorized action scope
│   │   ├── 3.3.2 — Approval request
│   │   ├── 3.3.3 — User response
│   │   ├── 3.3.4 — Resume run
│   │   ├── 3.3.5 — Rejected action
│   │   └── 3.3.6 — Prevent duplicate execution
│   │
│   ├── Lesson 3.4 — MCP Connections
│   │   ├── 3.4.1 — MCP protocol role
│   │   ├── 3.4.2 — Server and client
│   │   ├── 3.4.3 — Tool discovery
│   │   ├── 3.4.4 — Scoped configuration
│   │   ├── 3.4.5 — Read-only invocation
│   │   └── 3.4.6 — Handle disconnected server
│   │
│   └── Lesson 3.5 — Tool Error Handling
│       ├── 3.5.1 — Invalid argument
│       ├── 3.5.2 — Permission denial
│       ├── 3.5.3 — Timeout
│       ├── 3.5.4 — Safe error payload
│       ├── 3.5.5 — Retry limits
│       └── 3.5.6 — Mock negative tests
│
├── 04. Sessions and context providers
│   │
│   ├── Lesson 4.1 — Managing Agent Sessions
│   │   ├── 4.1.1 — Session identity
│   │   ├── 4.1.2 — User identity
│   │   ├── 4.1.3 — Multi-turn history
│   │   ├── 4.1.4 — Session reuse
│   │   ├── 4.1.5 — Reset
│   │   └── 4.1.6 — Test two isolated users
│   │
│   ├── Lesson 4.2 — Building Context Providers
│   │   ├── 4.2.1 — Relevant external context
│   │   ├── 4.2.2 — Provider lifecycle
│   │   ├── 4.2.3 — Retrieval hook
│   │   ├── 4.2.4 — Instruction placement
│   │   ├── 4.2.5 — Evidence provenance
│   │   └── 4.2.6 — Inspect assembled context
│   │
│   ├── Lesson 4.3 — Persistent State and Memory
│   │   ├── 4.3.1 — Session state versus memory
│   │   ├── 4.3.2 — Serialization
│   │   ├── 4.3.3 — Storage choice
│   │   ├── 4.3.4 — Namespaces
│   │   ├── 4.3.5 — Retention
│   │   └── 4.3.6 — Restore a session
│   │
│   ├── Lesson 4.4 — Controlling Context Growth
│   │   ├── 4.4.1 — Token limits
│   │   ├── 4.4.2 — Preserve important facts
│   │   ├── 4.4.3 — Supported compaction mechanisms
│   │   ├── 4.4.4 — Tool-history consistency
│   │   ├── 4.4.5 — Compare request lengths
│   │   └── 4.4.6 — Evaluate answer quality
│   │
│   └── Lesson 4.5 — Model Selection and Routing
│       ├── 4.5.1 — Task requirements
│       ├── 4.5.2 — Model capabilities
│       ├── 4.5.3 — Runtime model routing
│       ├── 4.5.4 — State compatibility
│       ├── 4.5.5 — Fallback limitations
│       └── 4.5.6 — Test decision policy
│   ────────────────────────────────────────
│
├── 05. Workflow construction
│   │
│   ├── Lesson 5.1 — Workflow Graph Fundamentals
│   │   ├── 5.1.1 — Executors
│   │   ├── 5.1.2 — Messages
│   │   ├── 5.1.3 — Edges
│   │   ├── 5.1.4 — Start and terminal nodes
│   │   ├── 5.1.5 — Builder interface
│   │   └── 5.1.6 — Run a fixed route
│   │
│   ├── Lesson 5.2 — Writing Custom Executors
│   │   ├── 5.2.1 — Input type
│   │   ├── 5.2.2 — Executor handler
│   │   ├── 5.2.3 — Output contract
│   │   ├── 5.2.4 — State update
│   │   ├── 5.2.5 — Error case
│   │   └── 5.2.6 — Unit test
│   │
│   ├── Lesson 5.3 — Sequential and Conditional Workflows
│   │   ├── 5.3.1 — Stage ordering
│   │   ├── 5.3.2 — Typed result transfer
│   │   ├── 5.3.3 — Route predicate
│   │   ├── 5.3.4 — Alternate path
│   │   ├── 5.3.5 — Termination
│   │   └── 5.3.6 — Trace both outcomes
│   │
│   ├── Lesson 5.4 — Parallel Workflow Execution
│   │   ├── 5.4.1 — Independent tasks
│   │   ├── 5.4.2 — Fan-out
│   │   ├── 5.4.3 — Aggregating results
│   │   ├── 5.4.4 — State conflicts
│   │   ├── 5.4.5 — Timeout
│   │   └── 5.4.6 — Compare durations
│   │
│   └── Lesson 5.5 — Workflow Checkpoint and Resume
│       ├── 5.5.1 — Execution boundaries
│       ├── 5.5.2 — Checkpoint contents
│       ├── 5.5.3 — Storage backend
│       ├── 5.5.4 — Restore
│       ├── 5.5.5 — Idempotent actions
│       └── 5.5.6 — Simulate interruption
│
├── 06. Multi-agent orchestration and assurance
│   │
│   ├── Lesson 6.1 — Specialist Agent Handoff
│   │   ├── 6.1.1 — Agent responsibilities
│   │   ├── 6.1.2 — Delegation request
│   │   ├── 6.1.3 — Context transfer
│   │   ├── 6.1.4 — Handoff rules
│   │   ├── 6.1.5 — Escalation
│   │   └── 6.1.6 — Test routing
│   │
│   ├── Lesson 6.2 — Coordinated Agent Teams
│   │   ├── 6.2.1 — Coordinator
│   │   ├── 6.2.2 — Independent workers
│   │   ├── 6.2.3 — Shared output contract
│   │   ├── 6.2.4 — Bounded iterations
│   │   ├── 6.2.5 — Result synthesis
│   │   └── 6.2.6 — Compare agent contributions
│   │
│   ├── Lesson 6.3 — External Review in Workflows
│   │   ├── 6.3.1 — Review payload
│   │   ├── 6.3.2 — Pause execution
│   │   ├── 6.3.3 — User authorization
│   │   ├── 6.3.4 — Resume with response
│   │   ├── 6.3.5 — Denial route
│   │   └── 6.3.6 — Audit records
│   │
│   ├── Lesson 6.4 — Middleware Layers
│   │   ├── 6.4.1 — Agent-level interception
│   │   ├── 6.4.2 — Chat-model interception
│   │   ├── 6.4.3 — Function interception
│   │   ├── 6.4.4 — Pre and post hooks
│   │   ├── 6.4.5 — Redaction and permissions
│   │   └── 6.4.6 — Test chain
│   │
│   └── Lesson 6.5 — Testing and Evaluating Agents
│       ├── 6.5.1 — Model mocks
│       ├── 6.5.2 — Tool fixtures
│       ├── 6.5.3 — Workflow route tests
│       ├── 6.5.4 — Expected behavior
│       ├── 6.5.5 — Trace review
│       └── 6.5.6 — Regression cases
│   ────────────────────────────────────────
│
└── 07. Delivery and applied work
    │
    ├── Lesson 7.1 — Observability
    │   ├── 7.1.1 — Correlation ID
    │   ├── 7.1.2 — Agent and workflow spans
    │   ├── 7.1.3 — Tool timing
    │   ├── 7.1.4 — Token use
    │   ├── 7.1.5 — Sensitive data filters
    │   └── 7.1.6 — Analyze failure
    │
    ├── Lesson 7.2 — Production Service Configuration
    │   ├── 7.2.1 — Environment settings
    │   ├── 7.2.2 — Credentials
    │   ├── 7.2.3 — Session persistence
    │   ├── 7.2.4 — Concurrency
    │   ├── 7.2.5 — Health checks
    │   └── 7.2.6 — Secure deployment
    │
    ├── Lesson 7.3 — Resilience and Recovery
    │   ├── 7.3.1 — Rate-limit errors
    │   ├── 7.3.2 — Bounded retries
    │   ├── 7.3.3 — Timeouts
    │   ├── 7.3.4 — Circuit breaking
    │   ├── 7.3.5 — State recovery
    │   └── 7.3.6 — Idempotency tests
    │
    ├── Lesson 7.4 — Enterprise Knowledge Assistant
    │   ├── 7.4.1 — Authorized evidence lookup
    │   ├── 7.4.2 — Agent setup
    │   ├── 7.4.3 — Session context
    │   ├── 7.4.4 — Tool approval
    │   ├── 7.4.5 — Evaluation cases
    │   └── 7.4.6 — Service deployment
    │
    └── Lesson 7.5 — Multi-Agent Document Workflow
        ├── 7.5.1 — Input document
        ├── 7.5.2 — Classification executor
        ├── 7.5.3 — Parallel specialist analysis
        ├── 7.5.4 — Review gate
        ├── 7.5.5 — Checkpoint restart
        └── 7.5.6 — Deliver trace
```

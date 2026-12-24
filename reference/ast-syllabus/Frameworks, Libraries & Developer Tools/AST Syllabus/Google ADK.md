# Google ADK — Mini Syllabus

**AST-style hierarchical knowledge tree | Beginner-friendly → Applied implementation**

- **Category:** AI Agents
- **Sections:** 7
- **Lessons:** 35
- **Sublessons:** 210
- **Structure:** Framework / Library → Section → Lesson → Numbered sublesson
- **Official documentation:** https://google.github.io/adk-docs/

## Learning progression

Understand what the tool is, why it exists, what problem it solves, where it fits in the ecosystem, how its mechanism works and how a developer would design a solution around it. No installation or API-first teaching in the opening section. Then progress into setup, a first working example, implementation patterns, constraints and applied projects. Introduce prerequisites where they are first needed; do not assume prior familiarity with the tool.

## Lesson generation rules

- Generate one lesson group per `Lesson <section.lesson ID> —` node; include all six numbered sublessons in order and preserve exact IDs.
- Level 1 Beginner friendly only. Build the idea; teach jargon on the go. No textbook filler, childish analogies or unexplained API names.
- Explain what each concept is, why it matters and where it fits before demonstrating how.
- Opening section: conceptual explanation, architectural illustrations, meaningful comparisons and realistic input/output examples; no setup, boilerplate or code-first teaching.
- Later sections: runnable examples when appropriate, clear inputs, expected outputs, common errors and verification; explain prerequisites before using them.
- Verify version-sensitive packages, APIs, capabilities and deployment options against the official documentation.
- Use the Python SDK and synthetic events. Explain runner, agent, model, tools and session boundaries. Identify provider-specific features and manage tool permissions.
- Provide static, legible SVG diagrams of real mechanisms; use clear labels and generous spacing without overlaps.

## Section allocation

| Section | Lessons |
|---|---:|
| 01. Understanding Google ADK | 5 |
| 02. Getting the first agent running | 5 |
| 03. Tools and model interaction | 5 |
| 04. Sessions, state, memory and artifacts | 5 |
| 05. Agent and workflow composition | 5 |
| 06. Safety, testing and observability | 5 |
| 07. Applied and deployed agents | 5 |
| **Total** | **35** |

## Complete syllabus tree

```text
Google ADK
│
├── 01. Understanding Google ADK
│   │
│   ├── Lesson 1.1 — What Is Google Agent Development Kit?
│   │   ├── 1.1.1 — Meaning of AI agent
│   │   ├── 1.1.2 — ADK as an agent application framework
│   │   ├── 1.1.3 — LLM-driven agents
│   │   ├── 1.1.4 — Workflow agents
│   │   ├── 1.1.5 — Tools and runtime
│   │   └── 1.1.6 — Practical assistant example
│   │
│   ├── Lesson 1.2 — Why Was ADK Created?
│   │   ├── 1.2.1 — Complexity of model-tool loops
│   │   ├── 1.2.2 — Consistent agent components
│   │   ├── 1.2.3 — Multi-agent coordination
│   │   ├── 1.2.4 — Session and state needs
│   │   ├── 1.2.5 — Evaluation and deployment
│   │   └── 1.2.6 — When a single prompt suffices
│   │
│   ├── Lesson 1.3 — ADK in Google's AI Ecosystem
│   │   ├── 1.3.1 — Gemini models
│   │   ├── 1.3.2 — Google AI and cloud model access
│   │   ├── 1.3.3 — Vertex AI Agent Engine relationship
│   │   ├── 1.3.4 — ADK runtime
│   │   ├── 1.3.5 — Alternative model support
│   │   └── 1.3.6 — Distinguish framework from managed hosting
│   │
│   ├── Lesson 1.4 — How ADK Runs an Agent
│   │   ├── 1.4.1 — User message
│   │   ├── 1.4.2 — Runner
│   │   ├── 1.4.3 — Agent instructions and model
│   │   ├── 1.4.4 — Tool calls
│   │   ├── 1.4.5 — Event stream
│   │   └── 1.4.6 — Session updates and final response
│   │
│   └── Lesson 1.5 — Designing an ADK Application
│       ├── 1.5.1 — Agent responsibility
│       ├── 1.5.2 — Inputs and outputs
│       ├── 1.5.3 — Tools and permissions
│       ├── 1.5.4 — State requirements
│       ├── 1.5.5 — Workflow versus agent delegation
│       └── 1.5.6 — Success conditions
│
├── 02. Getting the first agent running
│   │
│   ├── Lesson 2.1 — ADK Development Setup
│   │   ├── 2.1.1 — Python environment
│   │   ├── 2.1.2 — Install SDK
│   │   ├── 2.1.3 — Configure model access
│   │   ├── 2.1.4 — Agent project structure
│   │   ├── 2.1.5 — Import test
│   │   └── 2.1.6 — Check package version
│   │
│   ├── Lesson 2.2 — Defining an LLM Agent
│   │   ├── 2.2.1 — Agent identity
│   │   ├── 2.2.2 — Description
│   │   ├── 2.2.3 — Model identifier
│   │   ├── 2.2.4 — Instructions
│   │   ├── 2.2.5 — Tool configuration
│   │   └── 2.2.6 — Root agent
│   │
│   ├── Lesson 2.3 — Running Requests
│   │   ├── 2.3.1 — Runner initialization
│   │   ├── 2.3.2 — Session service
│   │   ├── 2.3.3 — User and session identity
│   │   ├── 2.3.4 — Send content
│   │   ├── 2.3.5 — Consume events
│   │   └── 2.3.6 — Extract final message
│   │
│   ├── Lesson 2.4 — Local Development Tools
│   │   ├── 2.4.1 — Command-line runner
│   │   ├── 2.4.2 — Local development interface
│   │   ├── 2.4.3 — Try a prompt
│   │   ├── 2.4.4 — Inspect event history
│   │   ├── 2.4.5 — Change instructions
│   │   └── 2.4.6 — Debug configuration
│   │
│   └── Lesson 2.5 — Structured Model Responses
│       ├── 2.5.1 — Output field definitions
│       ├── 2.5.2 — Supported schemas
│       ├── 2.5.3 — Model constraints
│       ├── 2.5.4 — Parsing and validation
│       ├── 2.5.5 — Store useful output
│       └── 2.5.6 — Test failure
│   ────────────────────────────────────────
│
├── 03. Tools and model interaction
│   │
│   ├── Lesson 3.1 — Function Tools
│   │   ├── 3.1.1 — External capability
│   │   ├── 3.1.2 — Function signature
│   │   ├── 3.1.3 — Descriptive docstring
│   │   ├── 3.1.4 — Argument schema
│   │   ├── 3.1.5 — Register tool
│   │   └── 3.1.6 — Examine returned data
│   │
│   ├── Lesson 3.2 — Tool Calling Events
│   │   ├── 3.2.1 — Model function-call event
│   │   ├── 3.2.2 — Tool dispatch
│   │   ├── 3.2.3 — Function-response event
│   │   ├── 3.2.4 — Subsequent model decision
│   │   ├── 3.2.5 — Final response
│   │   └── 3.2.6 — Trace event sequence
│   │
│   ├── Lesson 3.3 — ToolContext
│   │   ├── 3.3.1 — Execution context
│   │   ├── 3.3.2 — State access
│   │   ├── 3.3.3 — Invocation information
│   │   ├── 3.3.4 — Scoped writes
│   │   ├── 3.3.5 — Artifact access where supported
│   │   └── 3.3.6 — Mock context test
│   │
│   ├── Lesson 3.4 — Agent as a Tool
│   │   ├── 3.4.1 — AgentTool wrapper
│   │   ├── 3.4.2 — Specialist instruction
│   │   ├── 3.4.3 — Input transfer
│   │   ├── 3.4.4 — Result boundary
│   │   ├── 3.4.5 — Avoid uncontrolled delegation
│   │   └── 3.4.6 — Inspect trace
│   │
│   └── Lesson 3.5 — MCP and Integrated Tools
│       ├── 3.5.1 — External MCP servers
│       ├── 3.5.2 — Tool discovery
│       ├── 3.5.3 — Allowed tool filtering
│       ├── 3.5.4 — Authentication
│       ├── 3.5.5 — Read-only example
│       └── 3.5.6 — Connection errors
│
├── 04. Sessions, state, memory and artifacts
│   │
│   ├── Lesson 4.1 — Session Lifecycle
│   │   ├── 4.1.1 — Application identity
│   │   ├── 4.1.2 — User identity
│   │   ├── 4.1.3 — Session ID
│   │   ├── 4.1.4 — Create and retrieve session
│   │   ├── 4.1.5 — Event history
│   │   └── 4.1.6 — Isolation test
│   │
│   ├── Lesson 4.2 — State and Output Keys
│   │   ├── 4.2.1 — State dictionary
│   │   ├── 4.2.2 — output_key
│   │   ├── 4.2.3 — Scoped key prefixes
│   │   ├── 4.2.4 — Event deltas
│   │   ├── 4.2.5 — Persisting values
│   │   └── 4.2.6 — Validate state changes
│   │
│   ├── Lesson 4.3 — Memory Services
│   │   ├── 4.3.1 — Session history versus long-lived memory
│   │   ├── 4.3.2 — Add authorized sessions
│   │   ├── 4.3.3 — Search memory
│   │   ├── 4.3.4 — Context retrieval
│   │   ├── 4.3.5 — User isolation
│   │   └── 4.3.6 — Retention test
│   │
│   ├── Lesson 4.4 — Artifact Services
│   │   ├── 4.4.1 — Named files and artifacts
│   │   ├── 4.4.2 — Media types
│   │   ├── 4.4.3 — Versioned save
│   │   ├── 4.4.4 — Load by name
│   │   ├── 4.4.5 — Lifecycle
│   │   └── 4.4.6 — Verify persisted content
│   │
│   └── Lesson 4.5 — Managing Context
│       ├── 4.5.1 — Instruction placeholders
│       ├── 4.5.2 — Relevant state
│       ├── 4.5.3 — Long histories
│       ├── 4.5.4 — Supported context compaction
│       ├── 4.5.5 — Token budget
│       └── 4.5.6 — Check context isolation
│   ────────────────────────────────────────
│
├── 05. Agent and workflow composition
│   │
│   ├── Lesson 5.1 — Agent Hierarchy and Delegation
│   │   ├── 5.1.1 — Parent agent
│   │   ├── 5.1.2 — Child agent
│   │   ├── 5.1.3 — Descriptions for routing
│   │   ├── 5.1.4 — Transfer behavior
│   │   ├── 5.1.5 — Shared context boundaries
│   │   └── 5.1.6 — Test delegation
│   │
│   ├── Lesson 5.2 — SequentialAgent
│   │   ├── 5.2.1 — Fixed child order
│   │   ├── 5.2.2 — Intermediate state
│   │   ├── 5.2.3 — Output keys
│   │   ├── 5.2.4 — Downstream input
│   │   ├── 5.2.5 — Failure behavior
│   │   └── 5.2.6 — Trace sequence
│   │
│   ├── Lesson 5.3 — ParallelAgent
│   │   ├── 5.3.1 — Concurrent children
│   │   ├── 5.3.2 — Independent work
│   │   ├── 5.3.3 — Separate result keys
│   │   ├── 5.3.4 — Merge logic
│   │   ├── 5.3.5 — Timing
│   │   └── 5.3.6 — Shared-state conflict test
│   │
│   ├── Lesson 5.4 — LoopAgent
│   │   ├── 5.4.1 — Iterative workflow
│   │   ├── 5.4.2 — Maximum iterations
│   │   ├── 5.4.3 — Progress state
│   │   ├── 5.4.4 — Completion signal
│   │   ├── 5.4.5 — Stop on failure
│   │   └── 5.4.6 — Verify termination
│   │
│   └── Lesson 5.5 — Custom Workflow Agents
│       ├── 5.5.1 — BaseAgent role
│       ├── 5.5.2 — Execution lifecycle
│       ├── 5.5.3 — Event generation
│       ├── 5.5.4 — Invoke subagents
│       ├── 5.5.5 — Programmatic conditions
│       └── 5.5.6 — Test custom orchestration
│
├── 06. Safety, testing and observability
│   │
│   ├── Lesson 6.1 — Agent Callbacks
│   │   ├── 6.1.1 — Before and after agent hooks
│   │   ├── 6.1.2 — Callback context
│   │   ├── 6.1.3 — State inspection
│   │   ├── 6.1.4 — Short-circuit behavior
│   │   ├── 6.1.5 — Redacted logs
│   │   └── 6.1.6 — Test intercepted run
│   │
│   ├── Lesson 6.2 — Model and Tool Callbacks
│   │   ├── 6.2.1 — Inspect model request
│   │   ├── 6.2.2 — Inspect tool arguments
│   │   ├── 6.2.3 — Validate authorization
│   │   ├── 6.2.4 — Modify or deny tool execution
│   │   ├── 6.2.5 — Filter output safely
│   │   └── 6.2.6 — Test denial
│   │
│   ├── Lesson 6.3 — Human Confirmation
│   │   ├── 6.3.1 — Proposed action payload
│   │   ├── 6.3.2 — Supported confirmation mechanism
│   │   ├── 6.3.3 — User identity
│   │   ├── 6.3.4 — Approve and reject paths
│   │   ├── 6.3.5 — Safe resume
│   │   └── 6.3.6 — Audit test
│   │
│   ├── Lesson 6.4 — Evaluation Datasets
│   │   ├── 6.4.1 — Test conversations
│   │   ├── 6.4.2 — Expected response
│   │   ├── 6.4.3 — Expected tool trajectory
│   │   ├── 6.4.4 — Evaluation metrics
│   │   ├── 6.4.5 — Review failures
│   │   └── 6.4.6 — Regression report
│   │
│   └── Lesson 6.5 — Tracing and Runtime Failures
│       ├── 6.5.1 — Invocation IDs
│       ├── 6.5.2 — Event traces
│       ├── 6.5.3 — Model latency
│       ├── 6.5.4 — Tool timeouts
│       ├── 6.5.5 — Bounded retries
│       └── 6.5.6 — Failure fixture
│   ────────────────────────────────────────
│
└── 07. Applied and deployed agents
    │
    ├── Lesson 7.1 — Service Runtime Configuration
    │   ├── 7.1.1 — Model settings
    │   ├── 7.1.2 — Service identity
    │   ├── 7.1.3 — Session backend
    │   ├── 7.1.4 — Environment secrets
    │   ├── 7.1.5 — Startup validation
    │   └── 7.1.6 — Health test
    │
    ├── Lesson 7.2 — Deployment to a Supported Runtime
    │   ├── 7.2.1 — Package the agent
    │   ├── 7.2.2 — Choose local or managed hosting
    │   ├── 7.2.3 — Configure authentication
    │   ├── 7.2.4 — Persistent state
    │   ├── 7.2.5 — Observe deployment
    │   └── 7.2.6 — Smoke test
    │
    ├── Lesson 7.3 — Knowledge Assistant Project
    │   ├── 7.3.1 — Question instructions
    │   ├── 7.3.2 — Authorized retrieval tool
    │   ├── 7.3.3 — Source-backed responses
    │   ├── 7.3.4 — Session context
    │   ├── 7.3.5 — Evaluation
    │   └── 7.3.6 — Deploy locally
    │
    ├── Lesson 7.4 — Support Team Project
    │   ├── 7.4.1 — Triage agent
    │   ├── 7.4.2 — Specialist branches
    │   ├── 7.4.3 — State keys
    │   ├── 7.4.4 — Escalation
    │   ├── 7.4.5 — Tool callbacks
    │   └── 7.4.6 — Evaluate routing
    │
    └── Lesson 7.5 — Document Processing Workflow Project
        ├── 7.5.1 — File input
        ├── 7.5.2 — Sequential extraction
        ├── 7.5.3 — Parallel review
        ├── 7.5.4 — Artifact result
        ├── 7.5.5 — Human approval
        └── 7.5.6 — Reliability test
```

# Parallel Computing — Syllabus

**AST-style hierarchical knowledge tree | Beginner → Advanced**

- **Category:** Hardware & Advanced Computing
- **Sections:** 16
- **Lessons:** 80
- **Sublessons:** 568
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.
- Treat Parallel Computing as an independent curriculum covering mathematical foundations, hardware architecture, concurrent programming, shared-memory and distributed-memory parallelism, OpenMP, MPI, GPU and heterogeneous computing, parallel algorithms, numerical methods, performance engineering and practical projects.

## Complete syllabus tree

```text
Parallel Computing
│
├── 01. Introduction to Parallel Computing
│
│   ├── Lesson 1.1 — Computing and Parallel Execution Fundamentals
│   │   ├── 1.1.1 — What Is Computation?
│   │   ├── 1.1.2 — Sequential Program Execution
│   │   ├── 1.1.3 — What Is Parallel Computing?
│   │   ├── 1.1.4 — Sequential Versus Parallel Problem Solving
│   │   ├── 1.1.5 — Concurrency Versus Parallelism
│   │   └── 1.1.6 — Scientific, Engineering and Commercial Applications
│   │
│   ├── Lesson 1.2 — Motivation and Evolution of Parallel Computing
│   │   ├── 1.2.1 — Computational Workload Growth
│   │   ├── 1.2.2 — Processor Frequency and Power Limitations
│   │   ├── 1.2.3 — Instruction-Level Parallelism
│   │   ├── 1.2.4 — Multicore Processor Evolution
│   │   ├── 1.2.5 — Many-Core Accelerators and Computing Clusters
│   │   └── 1.2.6 — Modern Heterogeneous Computing Systems
│   │
│   ├── Lesson 1.3 — Forms of Parallelism
│   │   ├── 1.3.1 — Bit-Level Parallelism
│   │   ├── 1.3.2 — Instruction-Level Parallelism
│   │   ├── 1.3.3 — Data-Level Parallelism
│   │   ├── 1.3.4 — Task-Level Parallelism
│   │   ├── 1.3.5 — Pipeline Parallelism
│   │   ├── 1.3.6 — Functional and Domain Decomposition
│   │   └── 1.3.7 — Combining Multiple Forms of Parallelism
│   │
│   ├── Lesson 1.4 — Parallel Computational Models
│   │   ├── 1.4.1 — Flynn's Taxonomy
│   │   ├── 1.4.2 — Single Instruction Single Data (SISD)
│   │   ├── 1.4.3 — Single Instruction Multiple Data (SIMD)
│   │   ├── 1.4.4 — Multiple Instruction Single Data (MISD)
│   │   ├── 1.4.5 — Multiple Instruction Multiple Data (MIMD)
│   │   ├── 1.4.6 — Single Program Multiple Data (SPMD)
│   │   └── 1.4.7 — Multiple Program Multiple Data (MPMD)
│   │
│   └── Lesson 1.5 — Parallel Computing Terminology and Workloads
│       ├── 1.5.1 — Processing Elements and Compute Resources
│       ├── 1.5.2 — Processes, Threads and Tasks
│       ├── 1.5.3 — Granularity and Task Size
│       ├── 1.5.4 — Latency, Throughput and Execution Time
│       ├── 1.5.5 — Communication and Synchronization Overhead
│       └── 1.5.6 — Embarrassingly Parallel and Dependent Workloads
│
├── 02. Mathematical Foundations and Parallel Performance Models
│
│   ├── Lesson 2.1 — Computational Complexity Foundations
│   │   ├── 2.1.1 — Algorithm Inputs and Computational Work
│   │   ├── 2.1.2 — Time and Space Complexity
│   │   ├── 2.1.3 — Asymptotic Notation
│   │   ├── 2.1.4 — Sequential Algorithm Complexity
│   │   ├── 2.1.5 — Parallel Algorithm Complexity
│   │   └── 2.1.6 — Work-Efficient Parallel Algorithms
│   │
│   ├── Lesson 2.2 — Work, Span and Dependency Graphs
│   │   ├── 2.2.1 — Computation as a Directed Acyclic Graph
│   │   ├── 2.2.2 — Tasks and Dependency Edges
│   │   ├── 2.2.3 — Total Work and Sequential Execution Time
│   │   ├── 2.2.4 — Span and Critical Path Length
│   │   ├── 2.2.5 — Available Parallelism
│   │   ├── 2.2.6 — Work and Span Lower Bounds
│   │   └── 2.2.7 — Brent's Theorem and Parallel Scheduling Bounds
│   │
│   ├── Lesson 2.3 — Speedup and Parallel Efficiency
│   │   ├── 2.3.1 — Sequential and Parallel Execution Time
│   │   ├── 2.3.2 — Speedup Calculation
│   │   ├── 2.3.3 — Parallel Efficiency Calculation
│   │   ├── 2.3.4 — Ideal and Sublinear Speedup
│   │   ├── 2.3.5 — Superlinear Speedup and Cache Effects
│   │   └── 2.3.6 — Total Parallel Cost and Processor Utilization
│   │
│   ├── Lesson 2.4 — Amdahl's Law and Gustafson's Law
│   │   ├── 2.4.1 — Sequential and Parallelizable Program Fractions
│   │   ├── 2.4.2 — Deriving Amdahl's Law
│   │   ├── 2.4.3 — Maximum Achievable Speedup
│   │   ├── 2.4.4 — Fixed-Size Problem Scaling
│   │   ├── 2.4.5 — Deriving Gustafson's Law
│   │   ├── 2.4.6 — Scaled Problem Size and Available Resources
│   │   └── 2.4.7 — Comparing Assumptions and Limitations of Both Laws
│   │
│   └── Lesson 2.5 — Scalability and Communication Cost Models
│       ├── 2.5.1 — Strong Scaling and Weak Scaling
│       ├── 2.5.2 — Parallel Overhead and Scaling Limits
│       ├── 2.5.3 — Communication Latency and Bandwidth
│       ├── 2.5.4 — Alpha-Beta Communication Model
│       ├── 2.5.5 — Parallel Overhead Functions
│       ├── 2.5.6 — Isoefficiency and Scalable Problem Sizes
│       └── 2.5.7 — Predicting Parallel Application Performance
│
├── 03. Processor and Multicore Hardware Architecture
│
│   ├── Lesson 3.1 — Processor Architecture Foundations
│   │   ├── 3.1.1 — CPU Registers and Arithmetic Logic Units
│   │   ├── 3.1.2 — Control Units and Instruction Decoding
│   │   ├── 3.1.3 — Fetch, Decode and Execute Cycle
│   │   ├── 3.1.4 — Clock Frequency and Clock Cycles
│   │   ├── 3.1.5 — Instructions per Cycle
│   │   └── 3.1.6 — Instruction Execution and Processor Performance
│   │
│   ├── Lesson 3.2 — Instruction-Level Parallelism
│   │   ├── 3.2.1 — Instruction Dependencies
│   │   ├── 3.2.2 — Instruction Pipelining
│   │   ├── 3.2.3 — Pipeline Hazards and Stalls
│   │   ├── 3.2.4 — Superscalar Execution
│   │   ├── 3.2.5 — Out-of-Order Execution
│   │   ├── 3.2.6 — Register Renaming
│   │   └── 3.2.7 — Branch Prediction and Speculative Execution
│   │
│   ├── Lesson 3.3 — Multicore and Multithreaded Processors
│   │   ├── 3.3.1 — Single-Core and Multicore Processors
│   │   ├── 3.3.2 — Physical Cores and Logical Processors
│   │   ├── 3.3.3 — Simultaneous Multithreading
│   │   ├── 3.3.4 — Shared and Private Processor Resources
│   │   ├── 3.3.5 — Symmetric and Asymmetric Multiprocessing
│   │   └── 3.3.6 — Core Affinity and Processor Topology
│   │
│   ├── Lesson 3.4 — Vector Processing and SIMD Architecture
│   │   ├── 3.4.1 — Scalar and Vector Instructions
│   │   ├── 3.4.2 — Vector Registers and Execution Lanes
│   │   ├── 3.4.3 — Packed Integer and Floating-Point Data
│   │   ├── 3.4.4 — SIMD Instruction Sets
│   │   ├── 3.4.5 — Vector Loads and Stores
│   │   ├── 3.4.6 — Predication and Masked Operations
│   │   └── 3.4.7 — SIMD Throughput and Vectorization Constraints
│   │
│   └── Lesson 3.5 — Many-Core and Accelerator Architectures
│       ├── 3.5.1 — Many-Core Processor Organization
│       ├── 3.5.2 — CPU Versus GPU Processing
│       ├── 3.5.3 — GPU Streaming Multiprocessors and Compute Units
│       ├── 3.5.4 — Digital Signal Processing and Specialized Accelerators
│       ├── 3.5.5 — Matrix and Tensor Processing Units
│       ├── 3.5.6 — FPGA-Based Parallel Execution
│       └── 3.5.7 — Hardware Selection for Parallel Workloads
│
├── 04. Memory Architecture, Coherence and Interconnection Networks
│
│   ├── Lesson 4.1 — Memory Hierarchy and Data Locality
│   │   ├── 4.1.1 — Registers, Cache and Main Memory
│   │   ├── 4.1.2 — Memory Latency and Bandwidth
│   │   ├── 4.1.3 — Temporal and Spatial Locality
│   │   ├── 4.1.4 — Cache Lines and Cache Hits
│   │   ├── 4.1.5 — Cache Misses and Cache Replacement
│   │   ├── 4.1.6 — Translation Lookaside Buffers
│   │   └── 4.1.7 — Data Locality in Parallel Programs
│   │
│   ├── Lesson 4.2 — Shared and Distributed Memory Architectures
│   │   ├── 4.2.1 — Shared Address Spaces
│   │   ├── 4.2.2 — Distributed Address Spaces
│   │   ├── 4.2.3 — Uniform Memory Access
│   │   ├── 4.2.4 — Non-Uniform Memory Access
│   │   ├── 4.2.5 — Local and Remote Memory Access Costs
│   │   ├── 4.2.6 — Distributed Shared Memory
│   │   └── 4.2.7 — Hybrid Shared and Distributed Memory Systems
│   │
│   ├── Lesson 4.3 — Cache Coherence and Memory Consistency
│   │   ├── 4.3.1 — Shared Data and Private Processor Caches
│   │   ├── 4.3.2 — Cache Coherence Problem
│   │   ├── 4.3.3 — Write-Invalidate and Write-Update Protocols
│   │   ├── 4.3.4 — MSI and MESI Coherence Protocols
│   │   ├── 4.3.5 — Snooping and Directory-Based Coherence
│   │   ├── 4.3.6 — Cache Coherence Versus Memory Consistency
│   │   └── 4.3.7 — False Sharing and Cache-Line Contention
│   │
│   ├── Lesson 4.4 — Parallel Interconnection Networks
│   │   ├── 4.4.1 — Communication Links, Switches and Routers
│   │   ├── 4.4.2 — Bus and Crossbar Interconnects
│   │   ├── 4.4.3 — Ring and Mesh Networks
│   │   ├── 4.4.4 — Torus and Hypercube Networks
│   │   ├── 4.4.5 — Tree and Fat-Tree Topologies
│   │   ├── 4.4.6 — Network Diameter, Bisection Bandwidth and Contention
│   │   └── 4.4.7 — On-Chip and Inter-Node Network Trade-Offs
│   │
│   └── Lesson 4.5 — Advanced Memory and Communication Technologies
│       ├── 4.5.1 — Memory Channels and Parallel Memory Banks
│       ├── 4.5.2 — Memory Interleaving and Bandwidth Saturation
│       ├── 4.5.3 — High-Bandwidth Memory
│       ├── 4.5.4 — PCIe and Accelerator Interconnects
│       ├── 4.5.5 — InfiniBand and High-Speed Ethernet
│       ├── 4.5.6 — Remote Direct Memory Access
│       └── 4.5.7 — Memory and Interconnect Bottleneck Analysis
│
├── 05. Programming Foundations for Parallel Computing
│
│   ├── Lesson 5.1 — C and C++ Essentials
│   │   ├── 5.1.1 — Variables, Data Types and Operators
│   │   ├── 5.1.2 — Conditional Statements and Loops
│   │   ├── 5.1.3 — Functions and Parameter Passing
│   │   ├── 5.1.4 — Arrays, Pointers and References
│   │   ├── 5.1.5 — Structures, Classes and Standard Containers
│   │   ├── 5.1.6 — Dynamic Memory Allocation and Resource Ownership
│   │   └── 5.1.7 — Compiler Toolchains and Program Execution
│   │
│   ├── Lesson 5.2 — Operating System Processes and Threads
│   │   ├── 5.2.1 — Programs and Running Processes
│   │   ├── 5.2.2 — Process Address Spaces
│   │   ├── 5.2.3 — Thread Execution Contexts
│   │   ├── 5.2.4 — Shared Process Resources
│   │   ├── 5.2.5 — Operating System Scheduling
│   │   ├── 5.2.6 — Context Switching and Thread States
│   │   └── 5.2.7 — User-Level and Kernel-Level Threads
│   │
│   ├── Lesson 5.3 — Thread Creation with POSIX Threads
│   │   ├── 5.3.1 — POSIX Threads Programming Model
│   │   ├── 5.3.2 — Creating Threads with pthread_create
│   │   ├── 5.3.3 — Passing Data to Thread Functions
│   │   ├── 5.3.4 — Waiting for Threads with pthread_join
│   │   ├── 5.3.5 — Joinable and Detached Threads
│   │   └── 5.3.6 — Thread Attributes and Resource Cleanup
│   │
│   ├── Lesson 5.4 — Modern C++ Concurrency
│   │   ├── 5.4.1 — Thread Creation with std::thread
│   │   ├── 5.4.2 — Thread Arguments and Lambda Functions
│   │   ├── 5.4.3 — Thread Joining and RAII
│   │   ├── 5.4.4 — Managed Thread Lifetime with std::jthread
│   │   ├── 5.4.5 — Futures, Promises and std::async
│   │   └── 5.4.6 — Cooperative Cancellation and Task Completion
│   │
│   └── Lesson 5.5 — Python Parallel Computing Foundations
│       ├── 5.5.1 — Python Functions and Iterable Data Structures
│       ├── 5.5.2 — I/O-Bound and CPU-Bound Workloads
│       ├── 5.5.3 — Python Threads and the Global Interpreter Lock
│       ├── 5.5.4 — Multiprocessing and Process-Based Parallelism
│       ├── 5.5.5 — Thread and Process Executors
│       ├── 5.5.6 — Inter-Process Data Transfer and Serialization
│       └── 5.5.7 — Parallel Execution Through NumPy and Native Libraries
│
├── 06. Parallel Synchronization, Memory Models and Correctness
│
│   ├── Lesson 6.1 — Shared State and Race Conditions
│   │   ├── 6.1.1 — Shared and Thread-Local Variables
│   │   ├── 6.1.2 — Concurrent Reads and Writes
│   │   ├── 6.1.3 — Race Conditions and Data Races
│   │   ├── 6.1.4 — Lost Updates and Nonatomic Operations
│   │   ├── 6.1.5 — Critical Sections
│   │   └── 6.1.6 — Nondeterministic Thread Interleavings
│   │
│   ├── Lesson 6.2 — Locks and Mutual Exclusion
│   │   ├── 6.2.1 — Mutual Exclusion Principle
│   │   ├── 6.2.2 — Mutex Acquisition and Release
│   │   ├── 6.2.3 — Spinlocks and Blocking Locks
│   │   ├── 6.2.4 — Read-Write Locks
│   │   ├── 6.2.5 — Lock Guards and Scoped Locking
│   │   ├── 6.2.6 — Lock Granularity and Contention
│   │   └── 6.2.7 — Protecting Shared Data Structures
│   │
│   ├── Lesson 6.3 — Synchronization Primitives and Coordination
│   │   ├── 6.3.1 — Binary and Counting Semaphores
│   │   ├── 6.3.2 — Condition Variables and Predicate-Based Waiting
│   │   ├── 6.3.3 — Barriers and Phase-Based Computation
│   │   ├── 6.3.4 — Latches and One-Time Coordination
│   │   ├── 6.3.5 — Producer-Consumer Synchronization
│   │   ├── 6.3.6 — Bounded Buffers and Blocking Queues
│   │   └── 6.3.7 — Selecting Synchronization Mechanisms
│   │
│   ├── Lesson 6.4 — Atomic Operations and Memory Ordering
│   │   ├── 6.4.1 — Atomicity, Visibility and Ordering
│   │   ├── 6.4.2 — Atomic Reads, Writes and Read-Modify-Write
│   │   ├── 6.4.3 — Fetch-and-Add and Compare-and-Swap
│   │   ├── 6.4.4 — Happens-Before Relationships
│   │   ├── 6.4.5 — Sequentially Consistent Memory Ordering
│   │   ├── 6.4.6 — Relaxed and Acquire-Release Ordering
│   │   ├── 6.4.7 — Memory Fences and Compiler Reordering
│   │   └── 6.4.8 — C++ Atomic Types and Safe Shared-State Design
│   │
│   └── Lesson 6.5 — Concurrency Failures and Program Correctness
│       ├── 6.5.1 — Deadlock and Circular Wait
│       ├── 6.5.2 — Deadlock Prevention with Lock Ordering
│       ├── 6.5.3 — Livelock and Starvation
│       ├── 6.5.4 — Fairness and Scheduler-Induced Delays
│       ├── 6.5.5 — Lock-Free and Wait-Free Progress Guarantees
│       ├── 6.5.6 — ABA Problem and Safe Memory Reclamation
│       ├── 6.5.7 — Linearizability and Concurrent Operations
│       └── 6.5.8 — Testing and Detecting Concurrency Defects
│
├── 07. Shared-Memory Parallel Programming with OpenMP
│
│   ├── Lesson 7.1 — OpenMP Programming Model
│   │   ├── 7.1.1 — Introduction to OpenMP
│   │   ├── 7.1.2 — Compiler Directives and Runtime Support
│   │   ├── 7.1.3 — Fork-Join Parallelism
│   │   ├── 7.1.4 — Parallel Regions and Thread Teams
│   │   ├── 7.1.5 — OpenMP Runtime Functions
│   │   └── 7.1.6 — Environment Variables and Thread Configuration
│   │
│   ├── Lesson 7.2 — Work Sharing and Loop Parallelism
│   │   ├── 7.2.1 — Identifying Parallelizable Loops
│   │   ├── 7.2.2 — Parallel For Directives
│   │   ├── 7.2.3 — Loop Iteration Distribution
│   │   ├── 7.2.4 — Static, Dynamic and Guided Scheduling
│   │   ├── 7.2.5 — Chunk Size and Load Balancing
│   │   ├── 7.2.6 — Loop Collapsing and Nested Loops
│   │   └── 7.2.7 — Sections, Single and Masked Constructs
│   │
│   ├── Lesson 7.3 — OpenMP Data-Sharing Attributes
│   │   ├── 7.3.1 — Shared and Private Variables
│   │   ├── 7.3.2 — firstprivate and lastprivate Variables
│   │   ├── 7.3.3 — Threadprivate Storage
│   │   ├── 7.3.4 — Variable Scope in Parallel Regions
│   │   ├── 7.3.5 — Reduction Clauses
│   │   └── 7.3.6 — Data-Sharing Errors and Correctness Verification
│   │
│   ├── Lesson 7.4 — OpenMP Synchronization
│   │   ├── 7.4.1 — Implicit and Explicit Barriers
│   │   ├── 7.4.2 — nowait and Synchronization Elimination
│   │   ├── 7.4.3 — Critical Constructs
│   │   ├── 7.4.4 — Atomic Constructs
│   │   ├── 7.4.5 — Ordered Loop Execution
│   │   ├── 7.4.6 — OpenMP Locks
│   │   └── 7.4.7 — Memory Visibility and Synchronization Costs
│   │
│   └── Lesson 7.5 — Advanced OpenMP Performance
│       ├── 7.5.1 — Nested Parallel Regions
│       ├── 7.5.2 — OpenMP Task Creation
│       ├── 7.5.3 — Taskwait, Taskgroup and Task Dependencies
│       ├── 7.5.4 — Taskloop and Task Granularity
│       ├── 7.5.5 — Thread Placement and Processor Binding
│       ├── 7.5.6 — NUMA-Aware Data Allocation
│       └── 7.5.7 — Profiling and Optimizing OpenMP Applications
│
├── 08. Task Parallelism, Scheduling and Vectorization
│
│   ├── Lesson 8.1 — Task Decomposition and Execution Graphs
│   │   ├── 8.1.1 — Functions and Tasks as Computational Units
│   │   ├── 8.1.2 — Recursive Task Decomposition
│   │   ├── 8.1.3 — Independent and Dependent Tasks
│   │   ├── 8.1.4 — Task Dependency Graph Construction
│   │   ├── 8.1.5 — Granularity and Task Creation Overhead
│   │   └── 8.1.6 — Task Fusion and Task Splitting Trade-Offs
│   │
│   ├── Lesson 8.2 — Task Scheduling and Thread Pools
│   │   ├── 8.2.1 — Static and Dynamic Task Assignment
│   │   ├── 8.2.2 — Worker Thread Pools
│   │   ├── 8.2.3 — Task Queues and Scheduling Policies
│   │   ├── 8.2.4 — Work Sharing and Work Stealing
│   │   ├── 8.2.5 — Task Affinity and Locality-Aware Scheduling
│   │   └── 8.2.6 — Oversubscription and Worker Resource Management
│   │
│   ├── Lesson 8.3 — High-Level Parallel Programming Libraries
│   │   ├── 8.3.1 — Task-Based Runtime Systems
│   │   ├── 8.3.2 — oneTBB Parallel Algorithms
│   │   ├── 8.3.3 — Parallel For and Parallel Reduce Patterns
│   │   ├── 8.3.4 — C++ Standard Parallel Execution Policies
│   │   ├── 8.3.5 — Flow Graphs and Task Dependencies
│   │   └── 8.3.6 — Composing Parallel Libraries Without Oversubscription
│   │
│   ├── Lesson 8.4 — SIMD Programming and Automatic Vectorization
│   │   ├── 8.4.1 — Vectorizable Computation Patterns
│   │   ├── 8.4.2 — Loop-Carried Dependencies
│   │   ├── 8.4.3 — Compiler Automatic Vectorization
│   │   ├── 8.4.4 — OpenMP SIMD Directives
│   │   ├── 8.4.5 — SIMD Intrinsics and Vector Operations
│   │   ├── 8.4.6 — Alignment, Gather and Scatter Operations
│   │   └── 8.4.7 — Vectorization Reports and Generated Assembly
│   │
│   └── Lesson 8.5 — Memory-Aware Shared-Memory Optimization
│       ├── 8.5.1 — Array of Structures and Structure of Arrays
│       ├── 8.5.2 — Contiguous Data Access and Stride
│       ├── 8.5.3 — Cache Blocking and Loop Tiling
│       ├── 8.5.4 — Loop Interchange, Fusion and Fission
│       ├── 8.5.5 — Padding and False Sharing Prevention
│       ├── 8.5.6 — NUMA First-Touch Placement
│       └── 8.5.7 — Combining Thread-Level and Data-Level Parallelism
│
├── 09. Distributed-Memory Parallel Programming with MPI
│
│   ├── Lesson 9.1 — Distributed-Memory Computing Foundations
│   │   ├── 9.1.1 — Autonomous Processing Nodes
│   │   ├── 9.1.2 — Private Address Spaces
│   │   ├── 9.1.3 — Explicit Message Passing
│   │   ├── 9.1.4 — Single Program Multiple Data Execution
│   │   ├── 9.1.5 — Domain Decomposition Across Nodes
│   │   └── 9.1.6 — Communication and Synchronization Costs
│   │
│   ├── Lesson 9.2 — MPI Programming Environment
│   │   ├── 9.2.1 — Message Passing Interface Standard
│   │   ├── 9.2.2 — Open MPI and MPICH Implementations
│   │   ├── 9.2.3 — Compiling and Launching MPI Programs
│   │   ├── 9.2.4 — MPI Initialization and Finalization
│   │   ├── 9.2.5 — Process Ranks and Communicator Size
│   │   ├── 9.2.6 — MPI_COMM_WORLD and Process Addressing
│   │   └── 9.2.7 — Implementing a First Distributed MPI Program
│   │
│   ├── Lesson 9.3 — Point-to-Point Communication
│   │   ├── 9.3.1 — Message Buffers and MPI Data Types
│   │   ├── 9.3.2 — Blocking Send and Receive
│   │   ├── 9.3.3 — Source, Destination and Message Tags
│   │   ├── 9.3.4 — Message Matching and Receive Status
│   │   ├── 9.3.5 — Standard, Synchronous and Buffered Send Modes
│   │   ├── 9.3.6 — Sendrecv and Safe Communication Ordering
│   │   └── 9.3.7 — Communication Deadlocks and Their Prevention
│   │
│   ├── Lesson 9.4 — Nonblocking Communication
│   │   ├── 9.4.1 — Blocking Versus Nonblocking Operations
│   │   ├── 9.4.2 — MPI_Isend and MPI_Irecv
│   │   ├── 9.4.3 — Request Handles and Communication Completion
│   │   ├── 9.4.4 — MPI_Wait and MPI_Test
│   │   ├── 9.4.5 — Managing Multiple Outstanding Requests
│   │   ├── 9.4.6 — Communication Buffer Lifetime and Ownership
│   │   └── 9.4.7 — Overlapping Communication with Computation
│   │
│   └── Lesson 9.5 — Collective Communication
│       ├── 9.5.1 — Collective Operations and Participation Rules
│       ├── 9.5.2 — Process Synchronization with MPI_Barrier
│       ├── 9.5.3 — Data Broadcasting
│       ├── 9.5.4 — Scatter and Gather Operations
│       ├── 9.5.5 — Allgather and All-to-All Communication
│       ├── 9.5.6 — Reduce and Allreduce Operations
│       ├── 9.5.7 — Scan and Reduce-Scatter Operations
│       └── 9.5.8 — Collective Communication Complexity and Performance
│
├── 10. Advanced MPI and Distributed Parallel Runtime Systems
│
│   ├── Lesson 10.1 — MPI Data Types, Groups and Communicators
│   │   ├── 10.1.1 — Contiguous and Noncontiguous Message Data
│   │   ├── 10.1.2 — Derived MPI Data Types
│   │   ├── 10.1.3 — Vector, Indexed and Structured Data Types
│   │   ├── 10.1.4 — Data Type Extent and Memory Layout
│   │   ├── 10.1.5 — MPI Process Groups
│   │   ├── 10.1.6 — Communicator Splitting and Duplication
│   │   └── 10.1.7 — Communication Isolation and Subgroup Computation
│   │
│   ├── Lesson 10.2 — Process Topologies and Domain Communication
│   │   ├── 10.2.1 — Logical Process Topologies
│   │   ├── 10.2.2 — Cartesian Process Grids
│   │   ├── 10.2.3 — Graph Communicators
│   │   ├── 10.2.4 — Neighbor Collective Communication
│   │   ├── 10.2.5 — Ghost Cells and Halo Exchanges
│   │   ├── 10.2.6 — Boundary Conditions and Inter-Process Dependencies
│   │   └── 10.2.7 — Topology-Aware Process Mapping
│   │
│   ├── Lesson 10.3 — Advanced Communication Mechanisms
│   │   ├── 10.3.1 — Nonblocking Collective Operations
│   │   ├── 10.3.2 — Persistent Communication Requests
│   │   ├── 10.3.3 — Partitioned Communication
│   │   ├── 10.3.4 — One-Sided Remote Memory Access
│   │   ├── 10.3.5 — MPI Windows and Put, Get and Accumulate
│   │   ├── 10.3.6 — Active and Passive Target Synchronization
│   │   └── 10.3.7 — Selecting Communication Strategies by Workload
│   │
│   ├── Lesson 10.4 — Parallel I/O and Distributed Data Management
│   │   ├── 10.4.1 — Distributed Data Partitioning
│   │   ├── 10.4.2 — Independent and Collective File Access
│   │   ├── 10.4.3 — MPI File Handles and File Views
│   │   ├── 10.4.4 — Reading and Writing Noncontiguous File Regions
│   │   ├── 10.4.5 — Collective Buffering and I/O Aggregation
│   │   ├── 10.4.6 — Parallel HDF5 and Scientific Data Formats
│   │   └── 10.4.7 — Distributed Checkpoint Data and Restart
│   │
│   └── Lesson 10.5 — Distributed Runtime Systems and Programming Models
│       ├── 10.5.1 — MPI-Based Versus Runtime-Managed Parallelism
│       ├── 10.5.2 — Partitioned Global Address Space Models
│       ├── 10.5.3 — OpenSHMEM and Remote Memory Communication
│       ├── 10.5.4 — Distributed Task Graphs
│       ├── 10.5.5 — Python MPI Programming with mpi4py
│       ├── 10.5.6 — Distributed Task Execution with Dask and Ray
│       └── 10.5.7 — Runtime Scheduling, Data Placement and Communication Costs
│
├── 11. GPU Parallel Computing and CUDA Programming
│
│   ├── Lesson 11.1 — GPU Computing Architecture
│   │   ├── 11.1.1 — GPU Throughput-Oriented Processing
│   │   ├── 11.1.2 — Host CPU and Accelerator Device
│   │   ├── 11.1.3 — Streaming Multiprocessors and GPU Execution Units
│   │   ├── 11.1.4 — Single Instruction Multiple Threads (SIMT)
│   │   ├── 11.1.5 — Warps and Wavefronts
│   │   ├── 11.1.6 — GPU Thread Scheduling and Latency Hiding
│   │   └── 11.1.7 — GPU Workload Suitability and Architectural Limitations
│   │
│   ├── Lesson 11.2 — CUDA Programming and Kernel Execution
│   │   ├── 11.2.1 — CUDA Host and Device Code
│   │   ├── 11.2.2 — Device Functions and Global Kernels
│   │   ├── 11.2.3 — Thread Blocks and Execution Grids
│   │   ├── 11.2.4 — Thread and Block Index Calculation
│   │   ├── 11.2.5 — Mapping One-Dimensional and Multidimensional Data
│   │   ├── 11.2.6 — Kernel Launch Configuration and Bounds Checking
│   │   └── 11.2.7 — Implementing a Basic Data-Parallel CUDA Kernel
│   │
│   ├── Lesson 11.3 — GPU Memory Hierarchy and Transfer
│   │   ├── 11.3.1 — Host Memory and Device Memory
│   │   ├── 11.3.2 — GPU Global Memory
│   │   ├── 11.3.3 — Registers and Thread-Local Memory
│   │   ├── 11.3.4 — Shared Memory and Block-Level Data Reuse
│   │   ├── 11.3.5 — Constant and Read-Only Memory
│   │   ├── 11.3.6 — Device Allocation and Host-Device Copy Operations
│   │   ├── 11.3.7 — Pinned Host Memory and Unified Memory
│   │   └── 11.3.8 — Coalesced Memory Access and Bandwidth Utilization
│   │
│   ├── Lesson 11.4 — GPU Synchronization and Execution Control
│   │   ├── 11.4.1 — Independent Thread Execution and Data Dependencies
│   │   ├── 11.4.2 — Thread-Block Synchronization
│   │   ├── 11.4.3 — Warp-Level Synchronization
│   │   ├── 11.4.4 — Device Atomics and Memory Ordering
│   │   ├── 11.4.5 — Branch Divergence
│   │   ├── 11.4.6 — CUDA Streams and Events
│   │   └── 11.4.7 — Concurrent Kernels and Asynchronous Data Transfer
│   │
│   └── Lesson 11.5 — GPU Performance Optimization and Libraries
│       ├── 11.5.1 — Occupancy and Active Warp Counts
│       ├── 11.5.2 — Register Pressure and Shared Memory Usage
│       ├── 11.5.3 — Shared Memory Bank Conflicts
│       ├── 11.5.4 — Tiled GPU Computation
│       ├── 11.5.5 — Warp Shuffle and Cooperative Groups
│       ├── 11.5.6 — cuBLAS, cuFFT and CUB Libraries
│       ├── 11.5.7 — CuPy and Python-Based GPU Computing
│       └── 11.5.8 — GPU Profiling and Kernel Performance Measurement
│
├── 12. Heterogeneous and Multi-Accelerator Parallel Computing
│
│   ├── Lesson 12.1 — Heterogeneous Computing Architecture
│   │   ├── 12.1.1 — CPU, GPU and Specialized Accelerator Cooperation
│   │   ├── 12.1.2 — Host-Device Workload Partitioning
│   │   ├── 12.1.3 — Computational Intensity and Offload Suitability
│   │   ├── 12.1.4 — Data Transfer and Accelerator Launch Overheads
│   │   ├── 12.1.5 — Shared and Unified Memory Models
│   │   └── 12.1.6 — Balancing Computation Across Different Devices
│   │
│   ├── Lesson 12.2 — Portable Accelerator Programming Models
│   │   ├── 12.2.1 — Hardware-Specific Versus Portable Parallel Programming
│   │   ├── 12.2.2 — OpenCL Platform, Device and Context Model
│   │   ├── 12.2.3 — OpenCL Kernels, Work-Items and Work-Groups
│   │   ├── 12.2.4 — AMD ROCm and HIP Programming
│   │   ├── 12.2.5 — SYCL Queues, Kernels and Unified Shared Memory
│   │   ├── 12.2.6 — Device Selection and Backend Compatibility
│   │   └── 12.2.7 — Portability and Device-Specific Optimization
│   │
│   ├── Lesson 12.3 — Directive-Based and Abstraction-Based Offloading
│   │   ├── 12.3.1 — Accelerator Offloading Through Compiler Directives
│   │   ├── 12.3.2 — OpenMP Target Regions
│   │   ├── 12.3.3 — OpenMP Data Mapping and Device Data Environments
│   │   ├── 12.3.4 — OpenMP Teams and Distribute Constructs
│   │   ├── 12.3.5 — OpenACC Compute and Data Directives
│   │   ├── 12.3.6 — Kokkos Execution and Memory Spaces
│   │   └── 12.3.7 — Performance Portability and Backend Abstractions
│   │
│   ├── Lesson 12.4 — Hybrid Parallel Computing
│   │   ├── 12.4.1 — Hybrid Shared and Distributed Memory Models
│   │   ├── 12.4.2 — Combining MPI and OpenMP
│   │   ├── 12.4.3 — MPI Thread Support Levels
│   │   ├── 12.4.4 — Process and Thread Placement in Hybrid Programs
│   │   ├── 12.4.5 — Combining MPI and GPU Kernels
│   │   ├── 12.4.6 — Device-Aware MPI Communication
│   │   └── 12.4.7 — Hybrid Workload Decomposition and Load Balancing
│   │
│   └── Lesson 12.5 — Multi-GPU and Accelerator Communication
│       ├── 12.5.1 — Multi-GPU Device Topology
│       ├── 12.5.2 — GPU Device Selection and Data Partitioning
│       ├── 12.5.3 — Peer-to-Peer Device Memory Transfer
│       ├── 12.5.4 — GPU-to-GPU and Inter-Node Communication
│       ├── 12.5.5 — Accelerator Collective Communication with NCCL
│       ├── 12.5.6 — Ring and Tree-Based Collective Algorithms
│       ├── 12.5.7 — Overlapping Multi-Device Computation and Communication
│       └── 12.5.8 — Multi-Accelerator Scaling and Bottleneck Analysis
│
├── 13. Parallel Algorithm Design and Fundamental Patterns
│
│   ├── Lesson 13.1 — Parallel Algorithm Design Principles
│   │   ├── 13.1.1 — Identifying Independent Computations
│   │   ├── 13.1.2 — True, Anti and Output Dependencies
│   │   ├── 13.1.3 — Task and Domain Decomposition
│   │   ├── 13.1.4 — Recursive Decomposition Strategies
│   │   ├── 13.1.5 — Communication and Synchronization Minimization
│   │   ├── 13.1.6 — Work Efficiency and Critical Path Optimization
│   │   └── 13.1.7 — Parallel Random Access Machine Models
│   │
│   ├── Lesson 13.2 — Map, Reduction and Prefix Scan
│   │   ├── 13.2.1 — Elementwise Parallel Map
│   │   ├── 13.2.2 — Associative and Commutative Operations
│   │   ├── 13.2.3 — Tree-Based Parallel Reduction
│   │   ├── 13.2.4 — Inclusive and Exclusive Prefix Scans
│   │   ├── 13.2.5 — Hillis-Steele Scan
│   │   ├── 13.2.6 — Work-Efficient Blelloch Scan
│   │   ├── 13.2.7 — Segmented Reduction and Scan
│   │   └── 13.2.8 — Parallel Compaction and Stream Filtering
│   │
│   ├── Lesson 13.3 — Parallel Sorting, Searching and Partitioning
│   │   ├── 13.3.1 — Parallel Search and Partitioning
│   │   ├── 13.3.2 — Parallel Merge Sort
│   │   ├── 13.3.3 — Parallel Quicksort
│   │   ├── 13.3.4 — Bitonic Sorting Networks
│   │   ├── 13.3.5 — Parallel Radix Sort
│   │   ├── 13.3.6 — Sample Sort and Distributed Sorting
│   │   └── 13.3.7 — Sorting Scalability and Data Movement Costs
│   │
│   ├── Lesson 13.4 — Parallel Data Structures
│   │   ├── 13.4.1 — Shared and Partitioned Data Structures
│   │   ├── 13.4.2 — Concurrent Counters and Histograms
│   │   ├── 13.4.3 — Concurrent Queues and Deques
│   │   ├── 13.4.4 — Concurrent Hash Tables
│   │   ├── 13.4.5 — Fine-Grained Locking and Lock Striping
│   │   ├── 13.4.6 — Lock-Free Data Structure Fundamentals
│   │   └── 13.4.7 — Data Structure Contention and Throughput Evaluation
│   │
│   └── Lesson 13.5 — Parallel Programming Patterns and Composition
│       ├── 13.5.1 — Master-Worker and Task Farm Patterns
│       ├── 13.5.2 — Fork-Join and Divide-and-Conquer
│       ├── 13.5.3 — Producer-Consumer Pipelines
│       ├── 13.5.4 — Scatter-Gather Patterns
│       ├── 13.5.5 — Bulk Synchronous Parallel Computing
│       ├── 13.5.6 — MapReduce and Distributed Aggregation
│       ├── 13.5.7 — Actor-Based Parallel Computation
│       └── 13.5.8 — Composing Parallel Patterns into Application Workflows
│
├── 14. Parallel Numerical, Scientific and Graph Algorithms
│
│   ├── Lesson 14.1 — Parallel Dense Linear Algebra
│   │   ├── 14.1.1 — Vectors, Matrices and Numerical Representations
│   │   ├── 14.1.2 — Parallel Vector Addition and Dot Products
│   │   ├── 14.1.3 — Parallel Matrix-Vector Multiplication
│   │   ├── 14.1.4 — Parallel Matrix-Matrix Multiplication
│   │   ├── 14.1.5 — Blocked and Tiled Matrix Multiplication
│   │   ├── 14.1.6 — Cannon's Algorithm and SUMMA
│   │   ├── 14.1.7 — Parallel LU, QR and Cholesky Factorization
│   │   └── 14.1.8 — Parallel BLAS and ScaLAPACK Fundamentals
│   │
│   ├── Lesson 14.2 — Sparse Linear Algebra and Iterative Solvers
│   │   ├── 14.2.1 — Sparse Matrices and Nonzero Elements
│   │   ├── 14.2.2 — COO, CSR and CSC Storage Formats
│   │   ├── 14.2.3 — Sparse Matrix Partitioning
│   │   ├── 14.2.4 — Parallel Sparse Matrix-Vector Multiplication
│   │   ├── 14.2.5 — Parallel Conjugate Gradient
│   │   ├── 14.2.6 — Krylov Subspace Methods and Preconditioning
│   │   ├── 14.2.7 — Communication-Avoiding Solver Techniques
│   │   └── 14.2.8 — PETSc and Distributed Solver Libraries
│   │
│   ├── Lesson 14.3 — Stencil Computation and Scientific Simulation
│   │   ├── 14.3.1 — Numerical Grids and Discretization
│   │   ├── 14.3.2 — Finite Difference Approximation
│   │   ├── 14.3.3 — One-Dimensional and Multidimensional Stencils
│   │   ├── 14.3.4 — Grid Partitioning and Halo Regions
│   │   ├── 14.3.5 — Parallel Jacobi and Gauss-Seidel Methods
│   │   ├── 14.3.6 — Red-Black Ordering and Dependency Management
│   │   ├── 14.3.7 — Spatial and Temporal Blocking
│   │   └── 14.3.8 — Parallel Differential Equation Simulation
│   │
│   ├── Lesson 14.4 — Parallel Transforms and Particle Simulation
│   │   ├── 14.4.1 — Discrete and Fast Fourier Transforms
│   │   ├── 14.4.2 — Parallel FFT Butterfly Computations
│   │   ├── 14.4.3 — Multidimensional FFT and Data Transposition
│   │   ├── 14.4.4 — Distributed FFT Communication
│   │   ├── 14.4.5 — N-Body Simulation and Particle Interactions
│   │   ├── 14.4.6 — Parallel Direct Particle Interaction
│   │   ├── 14.4.7 — Barnes-Hut and Hierarchical Approximation
│   │   └── 14.4.8 — Parallel Monte Carlo and Independent Random Streams
│   │
│   └── Lesson 14.5 — Parallel Graph Processing
│       ├── 14.5.1 — Graph Representations and Adjacency Structures
│       ├── 14.5.2 — Vertex and Edge Partitioning
│       ├── 14.5.3 — Frontier-Based Graph Processing
│       ├── 14.5.4 — Parallel Breadth-First Search
│       ├── 14.5.5 — Parallel Shortest-Path Algorithms
│       ├── 14.5.6 — Distributed Connected Components
│       ├── 14.5.7 — Parallel PageRank
│       └── 14.5.8 — Irregular Memory Access and Graph Load Balancing
│
├── 15. Parallel Performance Engineering, Debugging and Reliability
│
│   ├── Lesson 15.1 — Performance Measurement and Benchmarking
│   │   ├── 15.1.1 — Wall-Clock and CPU Execution Time
│   │   ├── 15.1.2 — Floating-Point Operations and FLOPS
│   │   ├── 15.1.3 — Effective Memory Bandwidth
│   │   ├── 15.1.4 — Hardware Performance Counters
│   │   ├── 15.1.5 — Benchmark Warm-Up and Repeated Measurements
│   │   ├── 15.1.6 — Sequential Baselines and Parallel Speedup
│   │   ├── 15.1.7 — Strong and Weak Scaling Experiments
│   │   └── 15.1.8 — Statistical Variability and Reproducible Benchmarking
│   │
│   ├── Lesson 15.2 — Roofline Model and Bottleneck Analysis
│   │   ├── 15.2.1 — Peak Computational Throughput
│   │   ├── 15.2.2 — Sustained Memory Bandwidth
│   │   ├── 15.2.3 — Arithmetic Intensity Calculation
│   │   ├── 15.2.4 — Constructing the Roofline Model
│   │   ├── 15.2.5 — Compute-Bound and Memory-Bound Workloads
│   │   ├── 15.2.6 — Ridge Point and Attainable Performance
│   │   ├── 15.2.7 — Hierarchical Roofline and Communication Bottlenecks
│   │   └── 15.2.8 — Identifying Optimization Opportunities from Performance Data
│   │
│   ├── Lesson 15.3 — Profiling and Tracing Parallel Programs
│   │   ├── 15.3.1 — Sampling and Instrumentation-Based Profiling
│   │   ├── 15.3.2 — Function-Level and Thread-Level Profiling
│   │   ├── 15.3.3 — Profiling with Linux perf and PAPI
│   │   ├── 15.3.4 — Thread Timeline and Synchronization Analysis
│   │   ├── 15.3.5 — MPI Communication Profiling with mpiP
│   │   ├── 15.3.6 — Distributed Tracing with Score-P and Vampir
│   │   ├── 15.3.7 — GPU Profiling with Nsight Systems and Nsight Compute
│   │   └── 15.3.8 — Diagnosing Load Imbalance and Resource Underutilization
│   │
│   ├── Lesson 15.4 — Debugging and Numerical Correctness
│   │   ├── 15.4.1 — Reproducing Parallel Execution Failures
│   │   ├── 15.4.2 — Detecting Race Conditions with ThreadSanitizer
│   │   ├── 15.4.3 — Memory Errors and AddressSanitizer
│   │   ├── 15.4.4 — MPI Communication Correctness with MUST
│   │   ├── 15.4.5 — GPU Error Detection with Compute Sanitizer
│   │   ├── 15.4.6 — Floating-Point Nonassociativity and Reduction Order
│   │   ├── 15.4.7 — Numerical Stability and Reproducible Reductions
│   │   └── 15.4.8 — Parallel Testing and Result Verification
│   │
│   └── Lesson 15.5 — Parallel Reliability and Resource Optimization
│       ├── 15.5.1 — Processor, Memory and Network Failure Modes
│       ├── 15.5.2 — Fail-Stop Processes and Partial Failures
│       ├── 15.5.3 — Checkpoint and Restart Architecture
│       ├── 15.5.4 — Coordinated and Uncoordinated Checkpointing
│       ├── 15.5.5 — Task Retry and Algorithm-Based Fault Tolerance
│       ├── 15.5.6 — Energy Consumption and Performance per Watt
│       ├── 15.5.7 — Resource Allocation and Performance-Energy Trade-Offs
│       └── 15.5.8 — End-to-End Parallel Performance Tuning
│
└── 16. Production Parallel Computing and Applied Projects
    │
    ├── Lesson 16.1 — Running Parallel Applications on Computing Clusters
    │   ├── 16.1.1 — Compute Nodes, Login Nodes and Storage Systems
    │   ├── 16.1.2 — Parallel Software Environment and Modules
    │   ├── 16.1.3 — Job Schedulers and Batch Execution
    │   ├── 16.1.4 — Submitting Parallel Jobs with Slurm
    │   ├── 16.1.5 — Requesting CPU, Memory and Accelerator Resources
    │   ├── 16.1.6 — Process Mapping and Thread Binding
    │   ├── 16.1.7 — Shared Filesystems and Application I/O
    │   └── 16.1.8 — Capturing Reproducible Job and Performance Results
    │
    ├── Lesson 16.2 — Project: Multicore Data Processing Engine
    │   ├── 16.2.1 — Defining a Sequential Data Processing Baseline
    │   ├── 16.2.2 — Identifying Independent Processing Stages
    │   ├── 16.2.3 — Implementing Parallel Loops with OpenMP
    │   ├── 16.2.4 — Implementing Task-Based Processing
    │   ├── 16.2.5 — Applying SIMD Vectorization
    │   ├── 16.2.6 — Managing Shared Buffers and Synchronization
    │   ├── 16.2.7 — Optimizing Cache Locality and Memory Access
    │   └── 16.2.8 — Evaluating Multicore Speedup and Efficiency
    │
    ├── Lesson 16.3 — Project: Distributed Numerical Simulation
    │   ├── 16.3.1 — Formulating a Numerical Heat Diffusion Problem
    │   ├── 16.3.2 — Constructing the Sequential Grid Solver
    │   ├── 16.3.3 — Partitioning the Computational Domain
    │   ├── 16.3.4 — Implementing MPI Halo Exchanges
    │   ├── 16.3.5 — Computing Global Convergence with Collective Operations
    │   ├── 16.3.6 — Overlapping Boundary Communication and Computation
    │   ├── 16.3.7 — Saving Distributed Simulation Results
    │   └── 16.3.8 — Verifying Accuracy and Multi-Node Scalability
    │
    ├── Lesson 16.4 — Project: GPU-Accelerated Numerical and AI Workloads
    │   ├── 16.4.1 — Selecting a Data-Parallel Numerical Workload
    │   ├── 16.4.2 — Implementing a Baseline CUDA Kernel
    │   ├── 16.4.3 — Applying Shared Memory Tiling
    │   ├── 16.4.4 — Comparing Custom Kernels with Optimized Libraries
    │   ├── 16.4.5 — Data Parallelism in Neural Network Training
    │   ├── 16.4.6 — Model, Tensor and Pipeline Parallelism
    │   ├── 16.4.7 — Multi-GPU Communication and Gradient Aggregation
    │   └── 16.4.8 — Evaluating Numerical Accuracy, Throughput and Scaling
    │
    └── Lesson 16.5 — End-to-End Parallel Computing Capstone
        ├── 16.5.1 — Defining a Computationally Intensive Problem
        ├── 16.5.2 — Establishing a Correct Sequential Reference
        ├── 16.5.3 — Analyzing Dependencies, Work and Span
        ├── 16.5.4 — Selecting Hardware and Parallel Programming Models
        ├── 16.5.5 — Designing Data and Task Decomposition
        ├── 16.5.6 — Implementing a Hybrid Parallel Application
        ├── 16.5.7 — Profiling and Optimizing Computation and Communication
        ├── 16.5.8 — Testing Numerical Correctness and Failure Recovery
        ├── 16.5.9 — Measuring Strong Scaling, Weak Scaling and Efficiency
        └── 16.5.10 — Documenting and Deploying the Parallel Application
```

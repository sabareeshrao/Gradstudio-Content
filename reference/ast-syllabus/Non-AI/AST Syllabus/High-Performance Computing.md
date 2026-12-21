# High-Performance Computing (HPC) — Syllabus

**AST-style hierarchical knowledge tree**

- **Category:** Hardware & Advanced Computing
- **Sections:** 9
- **Lessons:** 90
- **Sublessons:** 450
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Level:** 1 — Beginner Friendly
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.

## Complete syllabus tree

## Part 1 — HPC Foundations, Parallel Algorithms and Shared Memory Computing

### 01. High-Performance Computing Foundations

```text
01. High-Performance Computing Foundations
│
├── Lesson 1.1 — Introduction to High-Performance Computing
│   ├── 1.1.1 — What Is High-Performance Computing?
│   ├── 1.1.2 — Computationally Intensive Problems
│   ├── 1.1.3 — Traditional Computing versus HPC
│   ├── 1.1.4 — Supercomputers and Computing Clusters
│   └── 1.1.5 — Scientific, Engineering and AI Applications
│
├── Lesson 1.2 — HPC System Architecture
│   ├── 1.2.1 — Compute Nodes
│   ├── 1.2.2 — Login and Management Nodes
│   ├── 1.2.3 — High-Speed Interconnects
│   ├── 1.2.4 — Shared Storage Infrastructure
│   └── 1.2.5 — End-to-End HPC System Architecture
│
├── Lesson 1.3 — Processor Architecture
│   ├── 1.3.1 — CPU Cores and Threads
│   ├── 1.3.2 — Instruction Execution and Pipelining
│   ├── 1.3.3 — Superscalar Execution
│   ├── 1.3.4 — Simultaneous Multithreading
│   └── 1.3.5 — Multi-Socket Processor Systems
│
├── Lesson 1.4 — Memory Hierarchy
│   ├── 1.4.1 — Processor Registers
│   ├── 1.4.2 — L1, L2 and L3 Caches
│   ├── 1.4.3 — Main Memory and Storage
│   ├── 1.4.4 — Memory Latency and Bandwidth
│   └── 1.4.5 — Data Movement Across the Memory Hierarchy
│
├── Lesson 1.5 — Shared and Distributed Memory Architectures
│   ├── 1.5.1 — Shared Memory Systems
│   ├── 1.5.2 — Distributed Memory Systems
│   ├── 1.5.3 — Uniform Memory Access
│   ├── 1.5.4 — Non-Uniform Memory Access
│   └── 1.5.5 — Hybrid Memory Architectures
│
├── Lesson 1.6 — Vector Processing and SIMD
│   ├── 1.6.1 — Scalar versus Vector Operations
│   ├── 1.6.2 — Single Instruction Multiple Data
│   ├── 1.6.3 — Vector Registers
│   ├── 1.6.4 — Vectorized Arithmetic
│   └── 1.6.5 — SIMD Instruction Set Extensions
│
├── Lesson 1.7 — HPC Performance Measurement
│   ├── 1.7.1 — Execution Time and Throughput
│   ├── 1.7.2 — Floating-Point Operations
│   ├── 1.7.3 — FLOPS and Performance Units
│   ├── 1.7.4 — Peak versus Sustained Performance
│   └── 1.7.5 — Measuring Resource Utilization
│
├── Lesson 1.8 — High-Speed Networking
│   ├── 1.8.1 — Network Latency and Bandwidth
│   ├── 1.8.2 — Ethernet and InfiniBand
│   ├── 1.8.3 — Remote Direct Memory Access
│   ├── 1.8.4 — Network Topologies
│   └── 1.8.5 — Interconnect Performance and Scalability
│
├── Lesson 1.9 — Floating-Point Computing
│   ├── 1.9.1 — Integer versus Floating-Point Arithmetic
│   ├── 1.9.2 — Single and Double Precision
│   ├── 1.9.3 — Floating-Point Representation
│   ├── 1.9.4 — Rounding Errors and Numerical Precision
│   └── 1.9.5 — Precision and Performance Trade-offs
│
└── Lesson 1.10 — HPC Programming Environment
    ├── 1.10.1 — Linux-Based Computing Environments
    ├── 1.10.2 — C, C++, Fortran and Python
    ├── 1.10.3 — Compilers and Numerical Libraries
    ├── 1.10.4 — Building and Executing Computational Programs
    └── 1.10.5 — Establishing a Sequential Performance Baseline
```

---

### 02. Parallel Computing and Algorithm Foundations

```text
02. Parallel Computing and Algorithm Foundations
│
├── Lesson 2.1 — Introduction to Parallel Computing
│   ├── 2.1.1 — Sequential versus Parallel Execution
│   ├── 2.1.2 — Concurrency versus Parallelism
│   ├── 2.1.3 — Independent Computational Tasks
│   ├── 2.1.4 — Parallel Processing Resources
│   └── 2.1.5 — Opportunities and Limitations of Parallelism
│
├── Lesson 2.2 — Parallel Computing Models
│   ├── 2.2.1 — Flynn's Taxonomy
│   ├── 2.2.2 — SISD and SIMD
│   ├── 2.2.3 — MISD and MIMD
│   ├── 2.2.4 — Single Program Multiple Data
│   └── 2.2.5 — Multiple Program Multiple Data
│
├── Lesson 2.3 — Types of Parallelism
│   ├── 2.3.1 — Data Parallelism
│   ├── 2.3.2 — Task Parallelism
│   ├── 2.3.3 — Pipeline Parallelism
│   ├── 2.3.4 — Instruction-Level Parallelism
│   └── 2.3.5 — Combining Parallelism Models
│
├── Lesson 2.4 — Problem Decomposition
│   ├── 2.4.1 — Dividing Computational Problems
│   ├── 2.4.2 — Domain Decomposition
│   ├── 2.4.3 — Functional Decomposition
│   ├── 2.4.4 — Recursive Decomposition
│   └── 2.4.5 — Selecting Appropriate Task Granularity
│
├── Lesson 2.5 — Task Dependencies and Scheduling
│   ├── 2.5.1 — Independent and Dependent Tasks
│   ├── 2.5.2 — Directed Acyclic Graphs
│   ├── 2.5.3 — Critical Paths
│   ├── 2.5.4 — Static and Dynamic Scheduling
│   └── 2.5.5 — Scheduling Tasks Across Processing Resources
│
├── Lesson 2.6 — Parallel Speedup and Efficiency
│   ├── 2.6.1 — Sequential and Parallel Execution Times
│   ├── 2.6.2 — Calculating Parallel Speedup
│   ├── 2.6.3 — Calculating Parallel Efficiency
│   ├── 2.6.4 — Parallel Execution Overhead
│   └── 2.6.5 — Ideal versus Actual Performance
│
├── Lesson 2.7 — Amdahl's Law and Gustafson's Law
│   ├── 2.7.1 — Serial and Parallel Work Fractions
│   ├── 2.7.2 — Amdahl's Law Calculation
│   ├── 2.7.3 — Maximum Theoretical Speedup
│   ├── 2.7.4 — Gustafson's Law Calculation
│   └── 2.7.5 — Comparing Fixed and Scaled Problem Sizes
│
├── Lesson 2.8 — Strong and Weak Scaling
│   ├── 2.8.1 — Fixed-Size Problem Scaling
│   ├── 2.8.2 — Increasing Problem Sizes with Resources
│   ├── 2.8.3 — Strong Scaling Efficiency
│   ├── 2.8.4 — Weak Scaling Efficiency
│   └── 2.8.5 — Interpreting Scalability Curves
│
├── Lesson 2.9 — Parallel Communication and Synchronization
│   ├── 2.9.1 — Communication Between Parallel Tasks
│   ├── 2.9.2 — Communication Latency Models
│   ├── 2.9.3 — Synchronization Points and Barriers
│   ├── 2.9.4 — Computation-to-Communication Ratio
│   └── 2.9.5 — Reducing Communication Overhead
│
└── Lesson 2.10 — Fundamental Parallel Algorithms
    ├── 2.10.1 — Parallel Map Operations
    ├── 2.10.2 — Parallel Reductions
    ├── 2.10.3 — Parallel Prefix Sums
    ├── 2.10.4 — Parallel Sorting
    └── 2.10.5 — Load Balancing and Work Distribution
```

---

### 03. Shared Memory Programming with OpenMP

```text
03. Shared Memory Programming with OpenMP
│
├── Lesson 3.1 — Shared Memory Parallel Programming
│   ├── 3.1.1 — Processes and Threads
│   ├── 3.1.2 — Shared Address Space
│   ├── 3.1.3 — Thread Creation and Execution
│   ├── 3.1.4 — Shared and Private Data
│   └── 3.1.5 — Thread-Based Parallelism
│
├── Lesson 3.2 — Introduction to OpenMP
│   ├── 3.2.1 — What Is OpenMP?
│   ├── 3.2.2 — Compiler Directives
│   ├── 3.2.3 — OpenMP Runtime Library
│   ├── 3.2.4 — Fork-Join Execution Model
│   └── 3.2.5 — Compiling and Running OpenMP Programs
│
├── Lesson 3.3 — Parallel Regions
│   ├── 3.3.1 — The parallel Directive
│   ├── 3.3.2 — Thread Teams
│   ├── 3.3.3 — Thread Identifiers
│   ├── 3.3.4 — Configuring Thread Counts
│   └── 3.3.5 — Entering and Exiting Parallel Regions
│
├── Lesson 3.4 — Parallel Loops and Work Sharing
│   ├── 3.4.1 — Parallelizing Independent Loop Iterations
│   ├── 3.4.2 — OpenMP for and do Directives
│   ├── 3.4.3 — Distributing Iterations Across Threads
│   ├── 3.4.4 — Parallel Sections
│   └── 3.4.5 — Collapsing Nested Loops
│
├── Lesson 3.5 — OpenMP Data Sharing
│   ├── 3.5.1 — shared Variables
│   ├── 3.5.2 — private Variables
│   ├── 3.5.3 — firstprivate and lastprivate
│   ├── 3.5.4 — Default Data-Sharing Attributes
│   └── 3.5.5 — Managing Thread-Local Data
│
├── Lesson 3.6 — Race Conditions and Thread Synchronization
│   ├── 3.6.1 — Concurrent Access to Shared Data
│   ├── 3.6.2 — Race Conditions
│   ├── 3.6.3 — Critical Regions
│   ├── 3.6.4 — Atomic Operations
│   └── 3.6.5 — Barriers, Locks and Memory Visibility
│
├── Lesson 3.7 — OpenMP Reductions
│   ├── 3.7.1 — Thread-Local Accumulation
│   ├── 3.7.2 — Reduction Variables
│   ├── 3.7.3 — Sum, Minimum and Maximum Reductions
│   ├── 3.7.4 — Combining Partial Results
│   └── 3.7.5 — Floating-Point Reduction Reproducibility
│
├── Lesson 3.8 — OpenMP Scheduling Strategies
│   ├── 3.8.1 — Static Scheduling
│   ├── 3.8.2 — Dynamic Scheduling
│   ├── 3.8.3 — Guided Scheduling
│   ├── 3.8.4 — Chunk Size Configuration
│   └── 3.8.5 — Scheduling Overhead and Load Balance
│
├── Lesson 3.9 — OpenMP Task Parallelism
│   ├── 3.9.1 — Task Creation
│   ├── 3.9.2 — Task Scheduling
│   ├── 3.9.3 — Task Dependencies
│   ├── 3.9.4 — taskwait and taskgroup
│   └── 3.9.5 — Recursive and Irregular Parallel Workloads
│
└── Lesson 3.10 — OpenMP Performance Optimization
    ├── 3.10.1 — Thread Affinity and Processor Binding
    ├── 3.10.2 — NUMA-Aware Memory Placement
    ├── 3.10.3 — False Sharing and Cache Coherence
    ├── 3.10.4 — OpenMP SIMD Vectorization
    └── 3.10.5 — Measuring Multithreaded Scaling Performance
```

---

## Part 2 — Distributed Computing, Accelerators and HPC Clusters

### 04. Distributed Memory Programming with MPI

```text
04. Distributed Memory Programming with MPI
│
├── Lesson 4.1 — Distributed Memory Programming
│   ├── 4.1.1 — Independent Process Address Spaces
│   ├── 4.1.2 — Computation Across Multiple Nodes
│   ├── 4.1.3 — Explicit Message Passing
│   ├── 4.1.4 — Distributed Data Ownership
│   └── 4.1.5 — Shared Memory versus Message Passing
│
├── Lesson 4.2 — Introduction to MPI
│   ├── 4.2.1 — Message Passing Interface
│   ├── 4.2.2 — MPI Implementations
│   ├── 4.2.3 — MPI Initialization and Finalization
│   ├── 4.2.4 — Compiling MPI Programs
│   └── 4.2.5 — Launching Distributed MPI Processes
│
├── Lesson 4.3 — MPI Processes and Communicators
│   ├── 4.3.1 — Process Ranks
│   ├── 4.3.2 — Communicator Size
│   ├── 4.3.3 — MPI_COMM_WORLD
│   ├── 4.3.4 — Process Groups
│   └── 4.3.5 — Creating Subcommunicators
│
├── Lesson 4.4 — Point-to-Point Communication
│   ├── 4.4.1 — MPI_Send
│   ├── 4.4.2 — MPI_Recv
│   ├── 4.4.3 — Source and Destination Ranks
│   ├── 4.4.4 — Message Tags and Data Types
│   └── 4.4.5 — Message Matching and Receive Status
│
├── Lesson 4.5 — Blocking and Non-Blocking Communication
│   ├── 4.5.1 — Blocking Communication Semantics
│   ├── 4.5.2 — MPI_Isend and MPI_Irecv
│   ├── 4.5.3 — MPI_Wait and MPI_Test
│   ├── 4.5.4 — Send and Receive Buffer Lifetimes
│   └── 4.5.5 — Overlapping Communication with Computation
│
├── Lesson 4.6 — MPI Collective Communication
│   ├── 4.6.1 — Broadcast
│   ├── 4.6.2 — Scatter and Gather
│   ├── 4.6.3 — Allgather and All-to-All Communication
│   ├── 4.6.4 — Collective Communication Patterns
│   └── 4.6.5 — Collective Communication Costs
│
├── Lesson 4.7 — MPI Reduction and Synchronization
│   ├── 4.7.1 — MPI_Reduce
│   ├── 4.7.2 — MPI_Allreduce
│   ├── 4.7.3 — Built-In and Custom Reduction Operations
│   ├── 4.7.4 — MPI_Scan and Prefix Reductions
│   └── 4.7.5 — MPI_Barrier and Process Synchronization
│
├── Lesson 4.8 — MPI Data Types and Complex Data Structures
│   ├── 4.8.1 — Built-In MPI Data Types
│   ├── 4.8.2 — Contiguous Data Types
│   ├── 4.8.3 — Vector and Structured Data Types
│   ├── 4.8.4 — Communicating Non-Contiguous Memory
│   └── 4.8.5 — Creating and Releasing Derived Data Types
│
├── Lesson 4.9 — MPI Domain Decomposition
│   ├── 4.9.1 — Dividing Arrays Across Processes
│   ├── 4.9.2 — Cartesian Process Topologies
│   ├── 4.9.3 — Halo and Ghost Regions
│   ├── 4.9.4 — Neighbor Data Exchange
│   └── 4.9.5 — Distributed Stencil Computations
│
└── Lesson 4.10 — MPI Correctness and Hybrid Parallelism
    ├── 4.10.1 — Communication Deadlocks
    ├── 4.10.2 — Safe Message Ordering and Matching
    ├── 4.10.3 — Debugging Distributed Programs
    ├── 4.10.4 — Hybrid MPI and OpenMP Programming
    └── 4.10.5 — MPI Thread Support and Hybrid Resource Mapping
```

---

### 05. GPU and Heterogeneous Computing

```text
05. GPU and Heterogeneous Computing
│
├── Lesson 5.1 — Introduction to Accelerated Computing
│   ├── 5.1.1 — CPU versus Accelerator Architecture
│   ├── 5.1.2 — Graphics Processing Units
│   ├── 5.1.3 — Highly Parallel Computational Workloads
│   ├── 5.1.4 — Heterogeneous Computing Systems
│   └── 5.1.5 — Appropriate Workloads for Hardware Acceleration
│
├── Lesson 5.2 — GPU Architecture
│   ├── 5.2.1 — GPU Compute Units
│   ├── 5.2.2 — Streaming Multiprocessors
│   ├── 5.2.3 — SIMT Execution
│   ├── 5.2.4 — Warps and Wavefronts
│   └── 5.2.5 — GPU Hierarchical Parallelism
│
├── Lesson 5.3 — GPU Programming Fundamentals
│   ├── 5.3.1 — Host and Device Execution
│   ├── 5.3.2 — GPU Kernels
│   ├── 5.3.3 — Threads, Blocks and Grids
│   ├── 5.3.4 — Mapping Data to GPU Threads
│   └── 5.3.5 — Kernel Launch and Execution Lifecycle
│
├── Lesson 5.4 — GPU Computing Frameworks
│   ├── 5.4.1 — NVIDIA CUDA
│   ├── 5.4.2 — AMD ROCm and HIP
│   ├── 5.4.3 — OpenCL and SYCL
│   ├── 5.4.4 — Accelerator Programming Portability
│   └── 5.4.5 — Selecting a GPU Programming Model
│
├── Lesson 5.5 — GPU Memory Architecture
│   ├── 5.5.1 — Global Memory
│   ├── 5.5.2 — Shared and Local Memory
│   ├── 5.5.3 — Registers and Cache Memory
│   ├── 5.5.4 — Constant and Read-Only Memory
│   └── 5.5.5 — GPU Memory Access Patterns
│
├── Lesson 5.6 — Host-to-Device Data Transfer
│   ├── 5.6.1 — Allocating Device Memory
│   ├── 5.6.2 — Transferring Input Data to the GPU
│   ├── 5.6.3 — Retrieving Computation Results
│   ├── 5.6.4 — Pinned and Unified Memory
│   └── 5.6.5 — PCIe and Accelerator Interconnect Costs
│
├── Lesson 5.7 — GPU Execution and Memory Optimization
│   ├── 5.7.1 — Coalesced Memory Access
│   ├── 5.7.2 — Shared Memory Tiling
│   ├── 5.7.3 — Branch Divergence
│   ├── 5.7.4 — Register Usage and Occupancy
│   └── 5.7.5 — Asynchronous Streams and Overlapping Data Transfers
│
├── Lesson 5.8 — Directive-Based Accelerator Programming
│   ├── 5.8.1 — OpenACC Fundamentals
│   ├── 5.8.2 — OpenMP Target Offloading
│   ├── 5.8.3 — Accelerator Compute Regions
│   ├── 5.8.4 — Data Mapping and Device Residency
│   └── 5.8.5 — Incrementally Accelerating Existing Applications
│
├── Lesson 5.9 — Multi-GPU and Distributed GPU Computing
│   ├── 5.9.1 — Distributing Work Across Accelerators
│   ├── 5.9.2 — GPU-to-GPU Communication
│   ├── 5.9.3 — Collective Communication Libraries
│   ├── 5.9.4 — GPU-Aware MPI
│   └── 5.9.5 — Multi-GPU Computation and Communication Patterns
│
└── Lesson 5.10 — GPU-Accelerated Numerical Computing
    ├── 5.10.1 — Parallel Vector Arithmetic
    ├── 5.10.2 — GPU Matrix Multiplication
    ├── 5.10.3 — Parallel Reduction Kernels
    ├── 5.10.4 — GPU-Accelerated Numerical Libraries
    └── 5.10.5 — Measuring CPU-to-GPU Performance Improvements
```

---

### 06. HPC Clusters and Workload Management

```text
06. HPC Clusters and Workload Management
│
├── Lesson 6.1 — HPC Cluster Organization
│   ├── 6.1.1 — Login Nodes and Compute Nodes
│   ├── 6.1.2 — Homogeneous and Heterogeneous Clusters
│   ├── 6.1.3 — Cluster Partitions and Resource Groups
│   ├── 6.1.4 — Shared Cluster Resources
│   └── 6.1.5 — Multi-User Computing Environments
│
├── Lesson 6.2 — Accessing HPC Systems
│   ├── 6.2.1 — SSH-Based Cluster Access
│   ├── 6.2.2 — Remote Terminal Operations
│   ├── 6.2.3 — File Transfer with SCP and Rsync
│   ├── 6.2.4 — Home, Project and Scratch Directories
│   └── 6.2.5 — Cluster Usage Policies and Best Practices
│
├── Lesson 6.3 — Environment Modules and Software Management
│   ├── 6.3.1 — Environment Variables
│   ├── 6.3.2 — Environment Modules and Lmod
│   ├── 6.3.3 — Loading Compilers and Libraries
│   ├── 6.3.4 — Managing Software Dependencies with Spack
│   └── 6.3.5 — Reproducible HPC Software Environments
│
├── Lesson 6.4 — HPC Job Scheduling Fundamentals
│   ├── 6.4.1 — Interactive versus Batch Computing
│   ├── 6.4.2 — Job Queues and Resource Requests
│   ├── 6.4.3 — Scheduling Priorities
│   ├── 6.4.4 — Fair-Share Scheduling and Backfilling
│   └── 6.4.5 — Job Scheduling and Resource Allocation Lifecycle
│
├── Lesson 6.5 — Slurm Workload Manager
│   ├── 6.5.1 — Slurm Architecture
│   ├── 6.5.2 — Slurm Controller and Compute Node Daemons
│   ├── 6.5.3 — Partitions and Job Allocation
│   ├── 6.5.4 — Job and Job Step Identifiers
│   └── 6.5.5 — Understanding Cluster Resource Availability
│
├── Lesson 6.6 — Slurm Job Submission
│   ├── 6.6.1 — Batch Job Scripts
│   ├── 6.6.2 — SBATCH Directives
│   ├── 6.6.3 — Submitting Jobs with sbatch
│   ├── 6.6.4 — Interactive Allocation with salloc
│   └── 6.6.5 — Launching Parallel Tasks with srun
│
├── Lesson 6.7 — HPC Resource Allocation
│   ├── 6.7.1 — Requesting Compute Nodes
│   ├── 6.7.2 — Tasks and CPUs Per Task
│   ├── 6.7.3 — Memory and Wall-Time Limits
│   ├── 6.7.4 — GPU Resource Requests
│   └── 6.7.5 — Mapping MPI Processes and OpenMP Threads
│
├── Lesson 6.8 — Job Monitoring and Troubleshooting
│   ├── 6.8.1 — Inspecting Pending and Running Jobs
│   ├── 6.8.2 — squeue and sinfo Commands
│   ├── 6.8.3 — Job Accounting with sacct
│   ├── 6.8.4 — Cancelling and Diagnosing Failed Jobs
│   └── 6.8.5 — Identifying Memory, Time and Resource Limit Failures
│
├── Lesson 6.9 — Job Arrays and Workflow Scheduling
│   ├── 6.9.1 — Independent Computational Jobs
│   ├── 6.9.2 — Slurm Job Arrays
│   ├── 6.9.3 — Parameter Sweep Workloads
│   ├── 6.9.4 — Job Dependencies
│   └── 6.9.5 — Coordinating Multi-Stage HPC Pipelines
│
└── Lesson 6.10 — Containerized and Cloud HPC
    ├── 6.10.1 — Containerized Scientific Applications
    ├── 6.10.2 — Apptainer and HPC Containers
    ├── 6.10.3 — MPI and GPU Access from Containers
    ├── 6.10.4 — Cloud-Based HPC Clusters
    └── 6.10.5 — On-Premises versus Cloud HPC Trade-offs
```

---

## Part 3 — Scientific Computing, Performance Engineering and Projects

### 07. Scientific Computing and Parallel Storage

```text
07. Scientific Computing and Parallel Storage
│
├── Lesson 7.1 — Scientific Computing Fundamentals
│   ├── 7.1.1 — Computational Modeling
│   ├── 7.1.2 — Mathematical Models and Numerical Solutions
│   ├── 7.1.3 — Discretization of Continuous Problems
│   ├── 7.1.4 — Numerical Error and Convergence
│   └── 7.1.5 — Scientific Simulation Workflows
│
├── Lesson 7.2 — Dense Numerical Linear Algebra
│   ├── 7.2.1 — Vectors and Matrices
│   ├── 7.2.2 — Dot Products and Matrix-Vector Operations
│   ├── 7.2.3 — Matrix Multiplication
│   ├── 7.2.4 — Matrix Factorization
│   └── 7.2.5 — Computational Complexity of Matrix Operations
│
├── Lesson 7.3 — Sparse Linear Algebra
│   ├── 7.3.1 — Dense versus Sparse Matrices
│   ├── 7.3.2 — Coordinate Storage Format
│   ├── 7.3.3 — Compressed Sparse Row and Column Formats
│   ├── 7.3.4 — Sparse Matrix-Vector Multiplication
│   └── 7.3.5 — Memory Efficiency and Irregular Data Access
│
├── Lesson 7.4 — High-Performance Numerical Libraries
│   ├── 7.4.1 — BLAS and LAPACK
│   ├── 7.4.2 — OpenBLAS and Vendor-Optimized Libraries
│   ├── 7.4.3 — ScaLAPACK and Distributed Linear Algebra
│   ├── 7.4.4 — PETSc and Trilinos
│   └── 7.4.5 — Integrating Optimized Scientific Libraries
│
├── Lesson 7.5 — Numerical Solvers and Iterative Methods
│   ├── 7.5.1 — Solving Systems of Linear Equations
│   ├── 7.5.2 — Direct versus Iterative Solvers
│   ├── 7.5.3 — Jacobi and Conjugate Gradient Methods
│   ├── 7.5.4 — Residuals and Convergence Criteria
│   └── 7.5.5 — Parallelizing Numerical Solver Operations
│
├── Lesson 7.6 — Simulation and Computational Methods
│   ├── 7.6.1 — Monte Carlo Methods
│   ├── 7.6.2 — Finite Difference Methods
│   ├── 7.6.3 — Finite Volume and Finite Element Concepts
│   ├── 7.6.4 — Fast Fourier Transform
│   └── 7.6.5 — Parallel Scientific Simulation Patterns
│
├── Lesson 7.7 — HPC Storage Architecture
│   ├── 7.7.1 — Local and Shared Storage
│   ├── 7.7.2 — Parallel File Systems
│   ├── 7.7.3 — Lustre and BeeGFS
│   ├── 7.7.4 — Metadata Servers and Storage Targets
│   └── 7.7.5 — File Striping and Parallel Storage Throughput
│
├── Lesson 7.8 — Parallel Input and Output
│   ├── 7.8.1 — Serial versus Parallel I/O
│   ├── 7.8.2 — Independent and Collective I/O
│   ├── 7.8.3 — MPI-IO
│   ├── 7.8.4 — Parallel File Access Patterns
│   └── 7.8.5 — Reducing I/O Bottlenecks
│
├── Lesson 7.9 — Scientific Data Formats and Visualization
│   ├── 7.9.1 — Scientific Binary Data Formats
│   ├── 7.9.2 — HDF5
│   ├── 7.9.3 — NetCDF and ADIOS2
│   ├── 7.9.4 — Scientific Metadata and Multidimensional Arrays
│   └── 7.9.5 — Parallel and In-Situ Scientific Visualization
│
└── Lesson 7.10 — Checkpointing and Scientific Workflow Reliability
    ├── 7.10.1 — Saving Computational State
    ├── 7.10.2 — Checkpoint and Restart Mechanisms
    ├── 7.10.3 — Choosing Checkpoint Intervals
    ├── 7.10.4 — Recovering Interrupted Simulations
    └── 7.10.5 — Scientific Reproducibility and Data Provenance
```

---

### 08. HPC Performance Engineering and Optimization

```text
08. HPC Performance Engineering and Optimization
│
├── Lesson 8.1 — Performance Engineering Fundamentals
│   ├── 8.1.1 — Performance Analysis Workflow
│   ├── 8.1.2 — Establishing Baseline Measurements
│   ├── 8.1.3 — Identifying Computational Bottlenecks
│   ├── 8.1.4 — Isolating Performance Variables
│   └── 8.1.5 — Validating Optimization Improvements
│
├── Lesson 8.2 — Profiling and Tracing HPC Applications
│   ├── 8.2.1 — Profiling versus Tracing
│   ├── 8.2.2 — Function-Level Execution Measurements
│   ├── 8.2.3 — Sampling and Instrumentation
│   ├── 8.2.4 — Hardware Performance Counters
│   └── 8.2.5 — Interpreting Timelines and Performance Profiles
│
├── Lesson 8.3 — HPC Performance Analysis Tools
│   ├── 8.3.1 — Linux perf
│   ├── 8.3.2 — PAPI Performance Counters
│   ├── 8.3.3 — Score-P and Scalasca
│   ├── 8.3.4 — Intel VTune and NVIDIA Nsight
│   └── 8.3.5 — Selecting CPU, GPU and Distributed Profilers
│
├── Lesson 8.4 — Compiler Optimization
│   ├── 8.4.1 — Compiler Optimization Levels
│   ├── 8.4.2 — Automatic Vectorization
│   ├── 8.4.3 — Function Inlining
│   ├── 8.4.4 — Loop Unrolling and Loop Transformation
│   └── 8.4.5 — Compiler Optimization Reports and Numerical Correctness
│
├── Lesson 8.5 — Cache and Memory Optimization
│   ├── 8.5.1 — Temporal and Spatial Locality
│   ├── 8.5.2 — Cache Hits and Cache Misses
│   ├── 8.5.3 — Array Layout and Memory Alignment
│   ├── 8.5.4 — Loop Blocking and Cache Tiling
│   └── 8.5.5 — Improving Memory Bandwidth Utilization
│
├── Lesson 8.6 — Arithmetic Intensity and Roofline Model
│   ├── 8.6.1 — Floating-Point Work and Data Movement
│   ├── 8.6.2 — Calculating Arithmetic Intensity
│   ├── 8.6.3 — Memory-Bound and Compute-Bound Workloads
│   ├── 8.6.4 — Constructing a Roofline Performance Model
│   └── 8.6.5 — Identifying Optimization Opportunities from Roofline Analysis
│
├── Lesson 8.7 — Distributed Communication Optimization
│   ├── 8.7.1 — Measuring MPI Communication Costs
│   ├── 8.7.2 — Message Aggregation
│   ├── 8.7.3 — Communication-Computation Overlap
│   ├── 8.7.4 — Topology-Aware Process Placement
│   └── 8.7.5 — Reducing Global Synchronization Overhead
│
├── Lesson 8.8 — Load Balancing and Scalability Optimization
│   ├── 8.8.1 — Identifying Workload Imbalance
│   ├── 8.8.2 — Static and Dynamic Load Balancing
│   ├── 8.8.3 — Work Stealing
│   ├── 8.8.4 — Adaptive Domain Decomposition
│   └── 8.8.5 — Finding Resource Saturation and Scaling Limits
│
├── Lesson 8.9 — HPC Benchmarking
│   ├── 8.9.1 — Benchmark Design and Reproducibility
│   ├── 8.9.2 — High-Performance Linpack
│   ├── 8.9.3 — High-Performance Conjugate Gradients
│   ├── 8.9.4 — STREAM and OSU Micro-Benchmarks
│   └── 8.9.5 — Comparing System and Application Benchmark Results
│
└── Lesson 8.10 — Energy-Efficient High-Performance Computing
    ├── 8.10.1 — Power versus Energy Consumption
    ├── 8.10.2 — Performance Per Watt
    ├── 8.10.3 — Processor Frequency and Power Management
    ├── 8.10.4 — Computational Resource Efficiency
    └── 8.10.5 — Balancing Performance, Energy and Computing Costs
```

---

### 09. Modern HPC Applications and Practical Projects

```text
09. Modern HPC Applications and Practical Projects
│
├── Lesson 9.1 — HPC in Science and Engineering
│   ├── 9.1.1 — Weather and Climate Modeling
│   ├── 9.1.2 — Computational Fluid Dynamics
│   ├── 9.1.3 — Molecular Dynamics and Materials Science
│   ├── 9.1.4 — Astrophysics and Large-Scale Simulations
│   └── 9.1.5 — Genomics and Bioinformatics
│
├── Lesson 9.2 — HPC and Artificial Intelligence
│   ├── 9.2.1 — Large-Scale AI Computational Requirements
│   ├── 9.2.2 — GPU-Accelerated Model Training
│   ├── 9.2.3 — Distributed Data and Model Parallelism
│   ├── 9.2.4 — Gradient Synchronization and Collective Communication
│   └── 9.2.5 — Combining Scientific Simulations with AI Models
│
├── Lesson 9.3 — Exascale Computing and Emerging Architectures
│   ├── 9.3.1 — Petascale and Exascale Performance
│   ├── 9.3.2 — Heterogeneous Supercomputer Architectures
│   ├── 9.3.3 — High-Bandwidth Memory and Advanced Packaging
│   ├── 9.3.4 — Performance-Portability Frameworks
│   └── 9.3.5 — Exascale Reliability, Energy and Data Movement Challenges
│
├── Lesson 9.4 — Project: Parallel Vector and Matrix Operations
│   ├── 9.4.1 — Implementing Sequential Vector Operations
│   ├── 9.4.2 — Parallelizing Matrix Multiplication
│   ├── 9.4.3 — Applying OpenMP and SIMD
│   ├── 9.4.4 — Comparing Optimization Strategies
│   └── 9.4.5 — Measuring Speedup and Parallel Efficiency
│
├── Lesson 9.5 — Project: Distributed Monte Carlo Simulation
│   ├── 9.5.1 — Defining a Monte Carlo Estimation Problem
│   ├── 9.5.2 — Generating Independent Random Samples
│   ├── 9.5.3 — Distributing Simulation Work with MPI
│   ├── 9.5.4 — Combining Partial Statistical Results
│   └── 9.5.5 — Evaluating Accuracy and Parallel Scalability
│
├── Lesson 9.6 — Project: Parallel Heat Diffusion Simulation
│   ├── 9.6.1 — Representing a Two-Dimensional Temperature Grid
│   ├── 9.6.2 — Applying Finite Difference Updates
│   ├── 9.6.3 — Decomposing the Grid Across MPI Processes
│   ├── 9.6.4 — Exchanging Halo Data Between Neighbors
│   └── 9.6.5 — Visualizing Simulation Results and Measuring Performance
│
├── Lesson 9.7 — Project: GPU-Accelerated Scientific Application
│   ├── 9.7.1 — Identifying a Computational Bottleneck
│   ├── 9.7.2 — Implementing a GPU Kernel
│   ├── 9.7.3 — Optimizing Device Memory Access
│   ├── 9.7.4 — Profiling Kernel and Data Transfer Performance
│   └── 9.7.5 — Comparing CPU and GPU Numerical Results
│
├── Lesson 9.8 — Project: Hybrid MPI and OpenMP Application
│   ├── 9.8.1 — Designing a Distributed Computational Problem
│   ├── 9.8.2 — Partitioning Data Between MPI Processes
│   ├── 9.8.3 — Parallelizing Node-Level Tasks with OpenMP
│   ├── 9.8.4 — Configuring Process and Thread Affinity
│   └── 9.8.5 — Evaluating Hybrid Parallel Scaling
│
├── Lesson 9.9 — Project: HPC Cluster Benchmarking Workflow
│   ├── 9.9.1 — Preparing a Reproducible Benchmark Environment
│   ├── 9.9.2 — Submitting Benchmark Jobs with Slurm
│   ├── 9.9.3 — Measuring Compute, Memory and Network Performance
│   ├── 9.9.4 — Conducting Strong and Weak Scaling Experiments
│   └── 9.9.5 — Producing a System Performance Analysis Report
│
└── Lesson 9.10 — Capstone: End-to-End HPC Scientific Computing Pipeline
    ├── 9.10.1 — Designing a Scalable Scientific Computing Architecture
    ├── 9.10.2 — Integrating Parallel CPU and GPU Computation
    ├── 9.10.3 — Configuring Cluster Jobs and Parallel Storage
    ├── 9.10.4 — Implementing Checkpointing, Profiling and Optimization
    └── 9.10.5 — Validating Scientific Accuracy, Scalability and Reproducibility
```

---

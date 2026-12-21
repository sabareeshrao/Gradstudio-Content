# Site Reliability Engineering (SRE) — Syllabus

**AST-style hierarchical knowledge tree | Beginner → Advanced**

- **Category:** DevOps, Reliability & Testing
- **Sections:** 18
- **Lessons:** 90
- **Sublessons:** 546
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.
- Treat Site Reliability Engineering (SRE) as an independent curriculum covering computing prerequisites, reliability mathematics, SLOs, observability, incident response, toil reduction, resilient infrastructure and production engineering.

## Complete syllabus tree

```text
Site Reliability Engineering (SRE)
│
├── 01. Site Reliability Engineering Foundations
│
│   ├── Lesson 1.1 — Introduction to Site Reliability Engineering
│   │   ├── 1.1.1 — What Is Site Reliability Engineering?
│   │   ├── 1.1.2 — Production Software Systems
│   │   ├── 1.1.3 — Software Engineering Applied to Operations
│   │   ├── 1.1.4 — Balancing Reliability and Development Velocity
│   │   ├── 1.1.5 — Origins and Evolution of SRE
│   │   └── 1.1.6 — Responsibilities of a Site Reliability Engineer
│   │
│   ├── Lesson 1.2 — SRE, DevOps and IT Operations
│   │   ├── 1.2.1 — Traditional IT Operations
│   │   ├── 1.2.2 — DevOps Principles and Practices
│   │   ├── 1.2.3 — Development and Operations Collaboration
│   │   ├── 1.2.4 — SRE Versus DevOps
│   │   └── 1.2.5 — SRE Versus Platform Engineering
│   │
│   ├── Lesson 1.3 — Production Service Architecture
│   │   ├── 1.3.1 — Clients, Servers and Service Endpoints
│   │   ├── 1.3.2 — Frontend, Backend and Data Components
│   │   ├── 1.3.3 — Service Dependencies
│   │   ├── 1.3.4 — Control Plane and Data Plane
│   │   ├── 1.3.5 — Production Request Lifecycle
│   │   └── 1.3.6 — Service Ownership and Operational Boundaries
│   │
│   ├── Lesson 1.4 — Understanding Production Reliability
│   │   ├── 1.4.1 — Reliability and Correct Service Behavior
│   │   ├── 1.4.2 — Availability and Service Accessibility
│   │   ├── 1.4.3 — Durability and Data Preservation
│   │   ├── 1.4.4 — Maintainability and Recoverability
│   │   ├── 1.4.5 — Resilience and Fault Tolerance
│   │   └── 1.4.6 — Reliability Trade-Offs
│   │
│   └── Lesson 1.5 — Core SRE Principles
│       ├── 1.5.1 — Measuring Reliability from the User Perspective
│       ├── 1.5.2 — Accepting Controlled Risk
│       ├── 1.5.3 — Service Objectives and Error Budgets
│       ├── 1.5.4 — Eliminating Operational Toil
│       ├── 1.5.5 — Automating Repetitive Operations
│       └── 1.5.6 — Learning from Production Failures
│
├── 02. Computing, Networking and Distributed Systems Foundations
│
│   ├── Lesson 2.1 — Linux and System Resources
│   │   ├── 2.1.1 — Operating Systems and Processes
│   │   ├── 2.1.2 — CPU and Process Scheduling
│   │   ├── 2.1.3 — Physical Memory and Virtual Memory
│   │   ├── 2.1.4 — Disk Storage and Filesystems
│   │   ├── 2.1.5 — System Services and Process Limits
│   │   └── 2.1.6 — Basic Resource Inspection Commands
│   │
│   ├── Lesson 2.2 — Networking Fundamentals for SRE
│   │   ├── 2.2.1 — IP Addresses, Ports and Sockets
│   │   ├── 2.2.2 — TCP and UDP Communication
│   │   ├── 2.2.3 — DNS Resolution
│   │   ├── 2.2.4 — HTTP Requests and Responses
│   │   ├── 2.2.5 — TLS and Secure Communication
│   │   └── 2.2.6 — Network Latency, Packet Loss and Timeouts
│   │
│   ├── Lesson 2.3 — Distributed Systems Fundamentals
│   │   ├── 2.3.1 — Distributed Nodes and Communication
│   │   ├── 2.3.2 — Remote Procedure Calls and Network APIs
│   │   ├── 2.3.3 — Partial Failures
│   │   ├── 2.3.4 — Network Partitions
│   │   ├── 2.3.5 — Distributed Clocks and Event Ordering
│   │   └── 2.3.6 — Consistency and Coordination Challenges
│   │
│   ├── Lesson 2.4 — Storage and Data Reliability
│   │   ├── 2.4.1 — Databases and Persistent Storage
│   │   ├── 2.4.2 — Transactions and Atomic Operations
│   │   ├── 2.4.3 — Replication and Replication Lag
│   │   ├── 2.4.4 — Strong and Eventual Consistency
│   │   ├── 2.4.5 — Data Partitioning and Sharding
│   │   └── 2.4.6 — Caching and Data Freshness
│   │
│   └── Lesson 2.5 — Cloud and Infrastructure Foundations
│       ├── 2.5.1 — Physical Servers and Virtual Machines
│       ├── 2.5.2 — Containers and Container Orchestration
│       ├── 2.5.3 — Cloud Regions and Availability Zones
│       ├── 2.5.4 — Load Balancers and Traffic Distribution
│       ├── 2.5.5 — Managed Infrastructure and Shared Responsibility
│       └── 2.5.6 — Infrastructure Dependencies and Failure Domains
│
├── 03. Reliability Mathematics and Performance Measurements
│
│   ├── Lesson 3.1 — Availability Calculations
│   │   ├── 3.1.1 — Uptime and Downtime
│   │   ├── 3.1.2 — Time-Based Availability Formula
│   │   ├── 3.1.3 — Request-Based Availability Formula
│   │   ├── 3.1.4 — Understanding Availability Nines
│   │   ├── 3.1.5 — Converting Availability Targets into Downtime
│   │   └── 3.1.6 — Measurement Windows and Partial Outages
│   │
│   ├── Lesson 3.2 — Failure and Recovery Measurements
│   │   ├── 3.2.1 — Failure Events and Failure Rates
│   │   ├── 3.2.2 — Mean Time to Failure (MTTF)
│   │   ├── 3.2.3 — Mean Time Between Failures (MTBF)
│   │   ├── 3.2.4 — Mean Time to Detect (MTTD)
│   │   ├── 3.2.5 — Mean Time to Recover or Restore (MTTR)
│   │   └── 3.2.6 — Limitations of Mean-Based Reliability Metrics
│   │
│   ├── Lesson 3.3 — Component and System Reliability
│   │   ├── 3.3.1 — Failure Probability and Reliability Functions
│   │   ├── 3.3.2 — Reliability of Series Components
│   │   ├── 3.3.3 — Reliability of Parallel Components
│   │   ├── 3.3.4 — Redundancy and Availability Calculations
│   │   ├── 3.3.5 — Independent Versus Correlated Failures
│   │   └── 3.3.6 — Common-Cause Failures and Model Assumptions
│   │
│   ├── Lesson 3.4 — Latency Distributions and Percentiles
│   │   ├── 3.4.1 — Response Time and Latency
│   │   ├── 3.4.2 — Mean, Median and Percentiles
│   │   ├── 3.4.3 — Understanding p50, p95 and p99
│   │   ├── 3.4.4 — Histograms and Latency Distributions
│   │   ├── 3.4.5 — Tail Latency in Distributed Systems
│   │   └── 3.4.6 — Aggregation Errors and Percentile Interpretation
│   │
│   └── Lesson 3.5 — Throughput, Utilization and Queuing
│       ├── 3.5.1 — Request Rate and Throughput
│       ├── 3.5.2 — Resource Utilization
│       ├── 3.5.3 — Concurrency and In-Flight Requests
│       ├── 3.5.4 — Queues and Waiting Time
│       ├── 3.5.5 — Little's Law and Its Assumptions
│       └── 3.5.6 — Saturation and Nonlinear Latency Growth
│
├── 04. Service Level Indicators (SLIs)
│
│   ├── Lesson 4.1 — Introduction to Service Level Indicators
│   │   ├── 4.1.1 — What Is an SLI?
│   │   ├── 4.1.2 — Service Health Versus User Experience
│   │   ├── 4.1.3 — Quantitative Reliability Measurements
│   │   ├── 4.1.4 — Good Events and Total Eligible Events
│   │   ├── 4.1.5 — Event-Based SLI Calculations
│   │   └── 4.1.6 — Selecting Meaningful SLIs
│   │
│   ├── Lesson 4.2 — User-Centric Reliability Indicators
│   │   ├── 4.2.1 — Request Success Rate
│   │   ├── 4.2.2 — Request Latency Thresholds
│   │   ├── 4.2.3 — Functional Correctness
│   │   ├── 4.2.4 — Transaction Completion
│   │   ├── 4.2.5 — User Journey Success
│   │   └── 4.2.6 — Multi-Step User Journey SLIs
│   │
│   ├── Lesson 4.3 — SLIs for Different Service Architectures
│   │   ├── 4.3.1 — HTTP and API Service SLIs
│   │   ├── 4.3.2 — Database Query SLIs
│   │   ├── 4.3.3 — Asynchronous Message Processing SLIs
│   │   ├── 4.3.4 — Batch Job Completion SLIs
│   │   ├── 4.3.5 — Data Pipeline Freshness and Completeness
│   │   └── 4.3.6 — Storage Durability and Data Integrity SLIs
│   │
│   ├── Lesson 4.4 — SLI Measurement and Instrumentation
│   │   ├── 4.4.1 — Client-Side and Server-Side Measurements
│   │   ├── 4.4.2 — Load Balancer and Gateway Measurements
│   │   ├── 4.4.3 — Request Counters and Histograms
│   │   ├── 4.4.4 — Synthetic SLI Measurements
│   │   ├── 4.4.5 — Measurement Coverage and Sampling
│   │   └── 4.4.6 — Handling Missing Data and Zero-Traffic Periods
│   │
│   └── Lesson 4.5 — Designing and Validating SLIs
│       ├── 4.5.1 — Identifying Critical User Journeys
│       ├── 4.5.2 — Defining Eligible Events and Exclusions
│       ├── 4.5.3 — Selecting Measurement Thresholds
│       ├── 4.5.4 — Documenting SLI Specifications
│       ├── 4.5.5 — Validating SLIs Against Real Incidents
│       └── 4.5.6 — SLI Data Quality and Continuous Improvement
│
├── 05. Service Level Objectives, Agreements and Error Budgets
│
│   ├── Lesson 5.1 — Service Level Objectives (SLOs)
│   │   ├── 5.1.1 — What Is an SLO?
│   │   ├── 5.1.2 — SLI and SLO Relationships
│   │   ├── 5.1.3 — Reliability Target Selection
│   │   ├── 5.1.4 — Rolling and Calendar-Based Windows
│   │   ├── 5.1.5 — Multiple SLOs for a Single Service
│   │   └── 5.1.6 — Customer Expectations and Business Requirements
│   │
│   ├── Lesson 5.2 — Service Level Agreements (SLAs)
│   │   ├── 5.2.1 — What Is an SLA?
│   │   ├── 5.2.2 — Contractual Service Commitments
│   │   ├── 5.2.3 — SLA Measurement and Exclusion Terms
│   │   ├── 5.2.4 — SLA Violations and Service Credits
│   │   ├── 5.2.5 — Differences Between SLI, SLO and SLA
│   │   └── 5.2.6 — Internal Objectives Versus External Commitments
│   │
│   ├── Lesson 5.3 — Error Budget Fundamentals
│   │   ├── 5.3.1 — What Is an Error Budget?
│   │   ├── 5.3.2 — Error Budget Percentage Calculation
│   │   ├── 5.3.3 — Request-Based Error Budget Calculation
│   │   ├── 5.3.4 — Time-Based Error Budget Calculation
│   │   ├── 5.3.5 — Consumed and Remaining Error Budget
│   │   └── 5.3.6 — Error Budget Exhaustion
│   │
│   ├── Lesson 5.4 — Error Budget Burn Rates
│   │   ├── 5.4.1 — Understanding Error Budget Consumption Rate
│   │   ├── 5.4.2 — Actual Error Rate Versus Allowed Error Rate
│   │   ├── 5.4.3 — Calculating Normalized Burn Rate
│   │   ├── 5.4.4 — Fast-Burning and Slow-Burning Failures
│   │   ├── 5.4.5 — Estimating Time to Budget Exhaustion
│   │   └── 5.4.6 — Multi-Window Burn Rate Analysis
│   │
│   └── Lesson 5.5 — SLO Governance and Error Budget Policies
│       ├── 5.5.1 — Collaborative Reliability Target Definition
│       ├── 5.5.2 — Creating an Error Budget Policy
│       ├── 5.5.3 — Release Decisions Based on Reliability
│       ├── 5.5.4 — Prioritizing Reliability Improvement Work
│       ├── 5.5.5 — Dependency SLOs and Service Composition
│       └── 5.5.6 — Reviewing and Revising Service Objectives
│
├── 06. Monitoring and Observability Foundations
│
│   ├── Lesson 6.1 — Monitoring Versus Observability
│   │   ├── 6.1.1 — What Is Monitoring?
│   │   ├── 6.1.2 — What Is Observability?
│   │   ├── 6.1.3 — Known Failure Conditions and Unknown Failures
│   │   ├── 6.1.4 — Black-Box and White-Box Monitoring
│   │   ├── 6.1.5 — Telemetry Collection
│   │   └── 6.1.6 — Connecting Internal System Behavior to External Symptoms
│   │
│   ├── Lesson 6.2 — Observability Signals
│   │   ├── 6.2.1 — Metrics and Numerical Measurements
│   │   ├── 6.2.2 — Logs and Event Records
│   │   ├── 6.2.3 — Distributed Traces and Spans
│   │   ├── 6.2.4 — Continuous Profiling
│   │   ├── 6.2.5 — Correlating Observability Signals
│   │   └── 6.2.6 — Selecting Signals for Diagnostic Questions
│   │
│   ├── Lesson 6.3 — The Four Golden Signals
│   │   ├── 6.3.1 — Latency
│   │   ├── 6.3.2 — Traffic
│   │   ├── 6.3.3 — Errors
│   │   ├── 6.3.4 — Saturation
│   │   ├── 6.3.5 — Relationships Between the Golden Signals
│   │   └── 6.3.6 — Building Golden Signal Dashboards
│   │
│   ├── Lesson 6.4 — RED, USE and Monitoring Methodologies
│   │   ├── 6.4.1 — RED: Rate, Errors and Duration
│   │   ├── 6.4.2 — USE: Utilization, Saturation and Errors
│   │   ├── 6.4.3 — Service-Level Versus Resource-Level Monitoring
│   │   ├── 6.4.4 — Dependency and Infrastructure Monitoring
│   │   ├── 6.4.5 — Selecting Appropriate Monitoring Methods
│   │   └── 6.4.6 — Symptom-Based Diagnostic Workflows
│   │
│   └── Lesson 6.5 — Telemetry Collection and OpenTelemetry
│       ├── 6.5.1 — Application Instrumentation
│       ├── 6.5.2 — Agents, Exporters and Collectors
│       ├── 6.5.3 — OpenTelemetry API and SDK
│       ├── 6.5.4 — OTLP Telemetry Transport
│       ├── 6.5.5 — Collector Receivers, Processors and Exporters
│       └── 6.5.6 — Vendor-Neutral Observability Pipelines
│
├── 07. Metrics, Prometheus and Reliability Dashboards
│
│   ├── Lesson 7.1 — Time-Series Metrics Fundamentals
│   │   ├── 7.1.1 — Time-Series Data and Timestamps
│   │   ├── 7.1.2 — Counter Metrics
│   │   ├── 7.1.3 — Gauge Metrics
│   │   ├── 7.1.4 — Histogram and Summary Metrics
│   │   ├── 7.1.5 — Metric Labels and Dimensions
│   │   └── 7.1.6 — Metric Cardinality and Collection Overhead
│   │
│   ├── Lesson 7.2 — Prometheus Architecture and Collection
│   │   ├── 7.2.1 — Prometheus Monitoring Architecture
│   │   ├── 7.2.2 — Pull-Based Metric Collection
│   │   ├── 7.2.3 — Scrape Targets and Scrape Intervals
│   │   ├── 7.2.4 — Metric Exporters and Application Endpoints
│   │   ├── 7.2.5 — Service Discovery and Relabeling
│   │   └── 7.2.6 — Time-Series Storage and Retention
│   │
│   ├── Lesson 7.3 — PromQL for Reliability Engineering
│   │   ├── 7.3.1 — Instant Vectors and Range Vectors
│   │   ├── 7.3.2 — Metric Selection and Label Matchers
│   │   ├── 7.3.3 — Counter Rates and Counter Resets
│   │   ├── 7.3.4 — Aggregation Operators
│   │   ├── 7.3.5 — Histogram Quantile Calculations
│   │   ├── 7.3.6 — Vector Matching and Ratio Calculations
│   │   └── 7.3.7 — Calculating SLIs and Error Budget Burn Rates
│   │
│   ├── Lesson 7.4 — Grafana Dashboards
│   │   ├── 7.4.1 — Grafana Data Sources
│   │   ├── 7.4.2 — Time-Series and Statistical Panels
│   │   ├── 7.4.3 — Dashboard Variables and Filtering
│   │   ├── 7.4.4 — Time Ranges and Query Resolution
│   │   ├── 7.4.5 — Thresholds and Deployment Annotations
│   │   └── 7.4.6 — Designing Actionable SRE Dashboards
│   │
│   └── Lesson 7.5 — Large-Scale Metrics Infrastructure
│       ├── 7.5.1 — Prometheus Recording Rules
│       ├── 7.5.2 — Metrics Federation
│       ├── 7.5.3 — Remote Write and Long-Term Storage
│       ├── 7.5.4 — Distributed Metrics Backends
│       ├── 7.5.5 — Controlling High-Cardinality Metrics
│       └── 7.5.6 — Monitoring the Monitoring Infrastructure
│
├── 08. Logging, Distributed Tracing and Advanced Diagnostics
│
│   ├── Lesson 8.1 — Production Logging Fundamentals
│   │   ├── 8.1.1 — Application and Infrastructure Logs
│   │   ├── 8.1.2 — Log Levels and Severity
│   │   ├── 8.1.3 — Structured JSON Logging
│   │   ├── 8.1.4 — Timestamps and Clock Synchronization
│   │   ├── 8.1.5 — Request Identifiers and Correlation IDs
│   │   └── 8.1.6 — Sensitive Data Redaction
│   │
│   ├── Lesson 8.2 — Centralized Logging Architecture
│   │   ├── 8.2.1 — Log Collection and Shipping
│   │   ├── 8.2.2 — Log Parsing and Enrichment
│   │   ├── 8.2.3 — Log Indexing and Storage
│   │   ├── 8.2.4 — Fluent Bit and Log Collection Agents
│   │   ├── 8.2.5 — Elasticsearch and Loki Logging Backends
│   │   └── 8.2.6 — Log Retention, Search and Cost Management
│   │
│   ├── Lesson 8.3 — Distributed Tracing Fundamentals
│   │   ├── 8.3.1 — Traces and Spans
│   │   ├── 8.3.2 — Trace IDs and Span IDs
│   │   ├── 8.3.3 — Parent-Child Span Relationships
│   │   ├── 8.3.4 — Trace Context Propagation
│   │   ├── 8.3.5 — Span Attributes, Events and Status
│   │   └── 8.3.6 — Distributed Request Latency Analysis
│   │
│   ├── Lesson 8.4 — Trace Collection and Analysis
│   │   ├── 8.4.1 — Automatic and Manual Trace Instrumentation
│   │   ├── 8.4.2 — Head-Based and Tail-Based Sampling
│   │   ├── 8.4.3 — Jaeger and Tempo Tracing Backends
│   │   ├── 8.4.4 — Service Dependency Graphs
│   │   ├── 8.4.5 — Critical Path and Slow Span Analysis
│   │   └── 8.4.6 — Correlating Traces with Metrics and Logs
│   │
│   └── Lesson 8.5 — Advanced Production Diagnostics
│       ├── 8.5.1 — CPU and Memory Profiling
│       ├── 8.5.2 — Stack Traces and Flame Graphs
│       ├── 8.5.3 — Continuous Profiling
│       ├── 8.5.4 — System Call Tracing
│       ├── 8.5.5 — eBPF-Based Observability
│       └── 8.5.6 — Selecting Appropriate Diagnostic Techniques
│
├── 09. Alerting, On-Call Operations and Incident Detection
│
│   ├── Lesson 9.1 — Alerting Fundamentals
│   │   ├── 9.1.1 — Events, Alerts and Incidents
│   │   ├── 9.1.2 — Threshold-Based Alerts
│   │   ├── 9.1.3 — Symptoms Versus Causes
│   │   ├── 9.1.4 — Actionable and Non-Actionable Alerts
│   │   ├── 9.1.5 — Warning and Critical Severity Levels
│   │   └── 9.1.6 — Alert Precision, Recall and False Positives
│   │
│   ├── Lesson 9.2 — SLO-Based Alerting
│   │   ├── 9.2.1 — Alerting on User-Visible Reliability
│   │   ├── 9.2.2 — Error Budget Burn Rate Thresholds
│   │   ├── 9.2.3 — Single-Window Burn Rate Alerts
│   │   ├── 9.2.4 — Multi-Window and Multi-Burn-Rate Alerts
│   │   ├── 9.2.5 — Fast Paging Versus Slow-Burn Notifications
│   │   └── 9.2.6 — Low-Traffic Services and Alert Sensitivity
│   │
│   ├── Lesson 9.3 — Prometheus Alerting and Alertmanager
│   │   ├── 9.3.1 — Prometheus Alerting Rules
│   │   ├── 9.3.2 — Pending and Firing Alert States
│   │   ├── 9.3.3 — Alert Labels and Annotations
│   │   ├── 9.3.4 — Alertmanager Routing and Receivers
│   │   ├── 9.3.5 — Alert Grouping and Deduplication
│   │   └── 9.3.6 — Silences, Inhibition and Maintenance Windows
│   │
│   ├── Lesson 9.4 — On-Call Engineering
│   │   ├── 9.4.1 — On-Call Responsibilities
│   │   ├── 9.4.2 — Primary and Secondary Responders
│   │   ├── 9.4.3 — On-Call Rotations and Escalation Policies
│   │   ├── 9.4.4 — Paging System Integration
│   │   ├── 9.4.5 — Shift Handoffs and Operational Context
│   │   └── 9.4.6 — Sustainable On-Call Workloads
│   │
│   └── Lesson 9.5 — Alert Quality and Continuous Improvement
│       ├── 9.5.1 — Alert Fatigue and Notification Overload
│       ├── 9.5.2 — Flapping Alerts and Stabilization Windows
│       ├── 9.5.3 — Correlating Related Alerts
│       ├── 9.5.4 — Alert Ownership and Runbook Integration
│       ├── 9.5.5 — Synthetic Alert Testing
│       └── 9.5.6 — Reviewing Alert Effectiveness After Incidents
│
├── 10. Incident Response and Post-Incident Learning
│
│   ├── Lesson 10.1 — Incident Management Lifecycle
│   │   ├── 10.1.1 — What Constitutes a Production Incident?
│   │   ├── 10.1.2 — Incident Detection and Declaration
│   │   ├── 10.1.3 — Severity and Business Impact Assessment
│   │   ├── 10.1.4 — Triage and Initial Mitigation
│   │   ├── 10.1.5 — Service Restoration and Validation
│   │   └── 10.1.6 — Incident Closure and Follow-Up
│   │
│   ├── Lesson 10.2 — Incident Command and Communication
│   │   ├── 10.2.1 — Incident Commander Responsibilities
│   │   ├── 10.2.2 — Operations and Communications Roles
│   │   ├── 10.2.3 — Establishing an Incident Communication Channel
│   │   ├── 10.2.4 — Maintaining Incident Timelines
│   │   ├── 10.2.5 — Stakeholder Updates and Status Pages
│   │   └── 10.2.6 — Escalation and Incident Handoff
│   │
│   ├── Lesson 10.3 — Structured Production Troubleshooting
│   │   ├── 10.3.1 — Identifying Symptoms and Affected Components
│   │   ├── 10.3.2 — Establishing the Incident Blast Radius
│   │   ├── 10.3.3 — Forming and Testing Hypotheses
│   │   ├── 10.3.4 — Correlating Recent Changes with Failures
│   │   ├── 10.3.5 — Isolating Dependencies and Resource Bottlenecks
│   │   └── 10.3.6 — Evidence-Based Troubleshooting Decisions
│   │
│   ├── Lesson 10.4 — Incident Mitigation and Recovery
│   │   ├── 10.4.1 — Mitigation Versus Permanent Resolution
│   │   ├── 10.4.2 — Traffic Shifting and Load Reduction
│   │   ├── 10.4.3 — Emergency Rollback and Feature Disabling
│   │   ├── 10.4.4 — Restoring Failed Components
│   │   ├── 10.4.5 — Validating Service and Data Recovery
│   │   └── 10.4.6 — Avoiding Secondary Failures During Recovery
│   │
│   └── Lesson 10.5 — Blameless Postmortems and Learning
│       ├── 10.5.1 — Purpose of a Blameless Postmortem
│       ├── 10.5.2 — Incident Impact and Timeline Reconstruction
│       ├── 10.5.3 — Contributing Factors and Systemic Causes
│       ├── 10.5.4 — Five Whys and Causal Analysis Limitations
│       ├── 10.5.5 — Corrective and Preventive Action Items
│       ├── 10.5.6 — Assigning Ownership and Tracking Completion
│       └── 10.5.7 — Sharing Lessons and Preventing Recurrence
│
├── 11. Operational Toil and Reliability Automation
│
│   ├── Lesson 11.1 — Identifying and Measuring Toil
│   │   ├── 11.1.1 — What Is Operational Toil?
│   │   ├── 11.1.2 — Manual and Repetitive Operations
│   │   ├── 11.1.3 — Reactive Work Versus Engineering Work
│   │   ├── 11.1.4 — Measuring Toil Frequency and Duration
│   │   ├── 11.1.5 — Estimating Operational Scaling Problems
│   │   └── 11.1.6 — Prioritizing Toil Reduction Opportunities
│   │
│   ├── Lesson 11.2 — Scripting and Operational Tooling
│   │   ├── 11.2.1 — Shell Scripting for System Operations
│   │   ├── 11.2.2 — Python-Based Operational Automation
│   │   ├── 11.2.3 — API-Driven Infrastructure Operations
│   │   ├── 11.2.4 — Command-Line Tool Design
│   │   ├── 11.2.5 — Input Validation and Error Handling
│   │   └── 11.2.6 — Testing and Distributing Operational Tools
│   │
│   ├── Lesson 11.3 — Infrastructure and Configuration Automation
│   │   ├── 11.3.1 — Infrastructure as Code
│   │   ├── 11.3.2 — Declarative and Imperative Automation
│   │   ├── 11.3.3 — Terraform State, Planning and Provisioning
│   │   ├── 11.3.4 — Configuration Management with Ansible
│   │   ├── 11.3.5 — Idempotence and Configuration Drift
│   │   └── 11.3.6 — Automated Compliance and Configuration Validation
│   │
│   ├── Lesson 11.4 — Automated Remediation and Self-Healing
│   │   ├── 11.4.1 — Health Checks and Failure Detection
│   │   ├── 11.4.2 — Event-Driven Remediation
│   │   ├── 11.4.3 — Automatic Service Restarts
│   │   ├── 11.4.4 — Replacing Unhealthy Infrastructure
│   │   ├── 11.4.5 — Remediation Guardrails and Circuit Breakers
│   │   └── 11.4.6 — Preventing Runaway Automation and Remediation Loops
│   │
│   └── Lesson 11.5 — Runbooks, Playbooks and Operational Knowledge
│       ├── 11.5.1 — Operational Runbook Structure
│       ├── 11.5.2 — Diagnostic and Remediation Procedures
│       ├── 11.5.3 — Decision-Based Incident Playbooks
│       ├── 11.5.4 — Runbook Automation and Safe Execution
│       ├── 11.5.5 — Human Approval and Audit Trails
│       └── 11.5.6 — Testing, Reviewing and Maintaining Runbooks
│
├── 12. Release Engineering and Safe Production Changes
│
│   ├── Lesson 12.1 — Release Engineering Fundamentals
│   │   ├── 12.1.1 — Source Control and Release Versioning
│   │   ├── 12.1.2 — Reproducible Software Builds
│   │   ├── 12.1.3 — CI/CD Pipeline Architecture
│   │   ├── 12.1.4 — Build Artifacts and Release Provenance
│   │   ├── 12.1.5 — Development, Staging and Production Environments
│   │   └── 12.1.6 — Separating Build, Release and Deployment
│   │
│   ├── Lesson 12.2 — Reliable Deployment Strategies
│   │   ├── 12.2.1 — Recreate Deployments
│   │   ├── 12.2.2 — Rolling Deployments
│   │   ├── 12.2.3 — Blue-Green Deployments
│   │   ├── 12.2.4 — Canary Deployments
│   │   ├── 12.2.5 — Progressive Delivery and Traffic Shifting
│   │   └── 12.2.6 — Deployment Strategy Trade-Offs
│   │
│   ├── Lesson 12.3 — Release Verification and Automated Analysis
│   │   ├── 12.3.1 — Pre-Deployment Validation
│   │   ├── 12.3.2 — Smoke Tests and Synthetic Transactions
│   │   ├── 12.3.3 — Baseline and Canary Metric Comparison
│   │   ├── 12.3.4 — Automated Canary Analysis
│   │   ├── 12.3.5 — SLO-Based Deployment Gates
│   │   └── 12.3.6 — Accept, Pause or Rollback Decisions
│   │
│   ├── Lesson 12.4 — Feature Flags and Backward-Compatible Changes
│   │   ├── 12.4.1 — Feature Flags and Runtime Configuration
│   │   ├── 12.4.2 — Decoupling Deployment from Feature Release
│   │   ├── 12.4.3 — Gradual Feature Exposure
│   │   ├── 12.4.4 — Kill Switches and Flag Lifecycle Management
│   │   ├── 12.4.5 — Backward-Compatible API Changes
│   │   └── 12.4.6 — Expand-and-Contract Database Migrations
│   │
│   └── Lesson 12.5 — Change Management and Deployment Recovery
│       ├── 12.5.1 — Change Risk Assessment
│       ├── 12.5.2 — Change Windows and Maintenance Coordination
│       ├── 12.5.3 — Deployment Audit Trails
│       ├── 12.5.4 — Rollback Versus Roll-Forward Recovery
│       ├── 12.5.5 — Configuration and Database Recovery Constraints
│       └── 12.5.6 — Measuring Change Failure and Deployment Recovery
│
├── 13. Capacity Planning and Performance Engineering
│
│   ├── Lesson 13.1 — Capacity Planning Fundamentals
│   │   ├── 13.1.1 — Workload Demand and Resource Capacity
│   │   ├── 13.1.2 — Peak and Average Traffic Patterns
│   │   ├── 13.1.3 — Seasonal Demand and Growth Trends
│   │   ├── 13.1.4 — Capacity Headroom and Safety Margins
│   │   ├── 13.1.5 — Forecasting Resource Requirements
│   │   └── 13.1.6 — Capacity Planning Under Failure Conditions
│   │
│   ├── Lesson 13.2 — Load Testing and Performance Validation
│   │   ├── 13.2.1 — Performance Testing Objectives
│   │   ├── 13.2.2 — Load, Stress and Spike Testing
│   │   ├── 13.2.3 — Endurance and Soak Testing
│   │   ├── 13.2.4 — Open and Closed Load Models
│   │   ├── 13.2.5 — Load Testing with k6 and Locust
│   │   └── 13.2.6 — Coordinated Omission and Measurement Bias
│   │
│   ├── Lesson 13.3 — Resource Bottleneck Analysis
│   │   ├── 13.3.1 — CPU Utilization and Scheduling Contention
│   │   ├── 13.3.2 — Memory Pressure and Garbage Collection
│   │   ├── 13.3.3 — Disk I/O Latency and Saturation
│   │   ├── 13.3.4 — Network Bandwidth and Packet Loss
│   │   ├── 13.3.5 — Thread Pools and Connection Pool Exhaustion
│   │   └── 13.3.6 — Correlating Bottlenecks with Service Latency
│   │
│   ├── Lesson 13.4 — Scaling and Autoscaling
│   │   ├── 13.4.1 — Vertical Scaling
│   │   ├── 13.4.2 — Horizontal Scaling
│   │   ├── 13.4.3 — Reactive and Predictive Autoscaling
│   │   ├── 13.4.4 — Metric-Based Scaling Decisions
│   │   ├── 13.4.5 — Scaling Thresholds, Cooldowns and Stabilization
│   │   └── 13.4.6 — Scaling Delays and Capacity Shortfalls
│   │
│   └── Lesson 13.5 — Performance Optimization and Capacity Validation
│       ├── 13.5.1 — Establishing Performance Baselines
│       ├── 13.5.2 — Identifying Critical Execution Paths
│       ├── 13.5.3 — Caching and Request Batching
│       ├── 13.5.4 — Database Query and Connection Optimization
│       ├── 13.5.5 — Measuring Performance Improvement
│       └── 13.5.6 — Validating Capacity Against Reliability Objectives
│
├── 14. Resilient Distributed Systems and Failure Isolation
│
│   ├── Lesson 14.1 — Redundancy and High Availability
│   │   ├── 14.1.1 — Eliminating Single Points of Failure
│   │   ├── 14.1.2 — Active-Active Architectures
│   │   ├── 14.1.3 — Active-Passive Architectures
│   │   ├── 14.1.4 — Health-Based Traffic Routing
│   │   ├── 14.1.5 — Automatic Failover and Failback
│   │   └── 14.1.6 — Redundancy Across Failure Domains
│   │
│   ├── Lesson 14.2 — Timeouts, Retries and Circuit Breakers
│   │   ├── 14.2.1 — Connection and Request Timeouts
│   │   ├── 14.2.2 — Deadline Propagation
│   │   ├── 14.2.3 — Transient Failures and Retry Policies
│   │   ├── 14.2.4 — Exponential Backoff and Random Jitter
│   │   ├── 14.2.5 — Retry Budgets and Retry Amplification
│   │   └── 14.2.6 — Circuit Breaker States and Recovery
│   │
│   ├── Lesson 14.3 — Overload Protection and Graceful Degradation
│   │   ├── 14.3.1 — Resource Exhaustion and Cascading Failures
│   │   ├── 14.3.2 — Rate Limiting and Admission Control
│   │   ├── 14.3.3 — Concurrency Limits
│   │   ├── 14.3.4 — Backpressure and Bounded Queues
│   │   ├── 14.3.5 — Load Shedding and Request Prioritization
│   │   └── 14.3.6 — Graceful Degradation and Fallback Responses
│   │
│   ├── Lesson 14.4 — Failure Isolation and Blast Radius Reduction
│   │   ├── 14.4.1 — Bulkhead Isolation Pattern
│   │   ├── 14.4.2 — Independent Resource Pools
│   │   ├── 14.4.3 — Cell-Based Architecture
│   │   ├── 14.4.4 — Tenant and Workload Isolation
│   │   ├── 14.4.5 — Shuffle Sharding
│   │   └── 14.4.6 — Containing Correlated and Cascading Failures
│   │
│   └── Lesson 14.5 — Reliable State and Distributed Coordination
│       ├── 14.5.1 — Quorums and Distributed Consensus
│       ├── 14.5.2 — Leader Election and Split-Brain Prevention
│       ├── 14.5.3 — Idempotent Operations and Duplicate Requests
│       ├── 14.5.4 — Message Delivery Guarantees
│       ├── 14.5.5 — Dead-Letter Queues and Safe Replay
│       ├── 14.5.6 — Transactional Outbox and Compensation
│       └── 14.5.7 — Preserving Data Correctness During Failures
│
├── 15. Disaster Recovery, Reliability Testing and Chaos Engineering
│
│   ├── Lesson 15.1 — Disaster Recovery Fundamentals
│   │   ├── 15.1.1 — Failure, Outage and Disaster Classification
│   │   ├── 15.1.2 — Business Impact and Critical Service Dependencies
│   │   ├── 15.1.3 — Recovery Time Objective (RTO)
│   │   ├── 15.1.4 — Recovery Point Objective (RPO)
│   │   ├── 15.1.5 — Recovery Objectives Versus Actual Recovery Results
│   │   └── 15.1.6 — Business Continuity and Disaster Recovery Planning
│   │
│   ├── Lesson 15.2 — Backup and Data Recovery Engineering
│   │   ├── 15.2.1 — Full, Incremental and Differential Backups
│   │   ├── 15.2.2 — Snapshots and Point-in-Time Recovery
│   │   ├── 15.2.3 — Application-Consistent Backups
│   │   ├── 15.2.4 — Offsite and Immutable Backup Storage
│   │   ├── 15.2.5 — Replication Versus Backup
│   │   └── 15.2.6 — Restore Verification and Data Integrity Testing
│   │
│   ├── Lesson 15.3 — Regional Recovery and Failover Planning
│   │   ├── 15.3.1 — Backup-and-Restore Recovery
│   │   ├── 15.3.2 — Pilot Light and Warm Standby
│   │   ├── 15.3.3 — Multi-Region Active-Active Recovery
│   │   ├── 15.3.4 — DNS and Global Traffic Failover
│   │   ├── 15.3.5 — Recovery Sequencing and Dependency Restoration
│   │   └── 15.3.6 — Regional Disaster Recovery Drills
│   │
│   ├── Lesson 15.4 — Chaos Engineering Principles
│   │   ├── 15.4.1 — What Is Chaos Engineering?
│   │   ├── 15.4.2 — Defining Steady-State Behavior
│   │   ├── 15.4.3 — Formulating Failure Hypotheses
│   │   ├── 15.4.4 — Controlled Fault Injection
│   │   ├── 15.4.5 — Experiment Blast Radius and Abort Conditions
│   │   └── 15.4.6 — Comparing Expected and Observed System Behavior
│   │
│   └── Lesson 15.5 — Resilience Experiments and Game Days
│       ├── 15.5.1 — Designing Safe Reliability Experiments
│       ├── 15.5.2 — CPU, Memory and Network Failure Simulation
│       ├── 15.5.3 — Dependency Failure and Service Termination
│       ├── 15.5.4 — Chaos Mesh, LitmusChaos and Cloud Fault Injection
│       ├── 15.5.5 — Operational Game Days and Incident Simulations
│       └── 15.5.6 — Measuring Resilience and Tracking Improvements
│
├── 16. Cloud-Native and Kubernetes Reliability Engineering
│
│   ├── Lesson 16.1 — Cloud Infrastructure Reliability
│   │   ├── 16.1.1 — Cloud Service Dependencies and Failure Domains
│   │   ├── 16.1.2 — Regional and Zonal Infrastructure Design
│   │   ├── 16.1.3 — Load Balancer and DNS Reliability
│   │   ├── 16.1.4 — Cloud Service Quotas and Resource Limits
│   │   ├── 16.1.5 — Managed Service Reliability and Shared Responsibility
│   │   └── 16.1.6 — Monitoring Cloud Provider Service Health
│   │
│   ├── Lesson 16.2 — Kubernetes Service Reliability
│   │   ├── 16.2.1 — Pods, Deployments and Kubernetes Services
│   │   ├── 16.2.2 — Kubernetes Desired-State Reconciliation
│   │   ├── 16.2.3 — Liveness Probes
│   │   ├── 16.2.4 — Readiness and Startup Probes
│   │   ├── 16.2.5 — Replica Management and Pod Replacement
│   │   └── 16.2.6 — Graceful Pod Termination and Traffic Draining
│   │
│   ├── Lesson 16.3 — Kubernetes Resource and Scheduling Reliability
│   │   ├── 16.3.1 — CPU and Memory Requests and Limits
│   │   ├── 16.3.2 — Quality of Service Classes
│   │   ├── 16.3.3 — CPU Throttling and Out-of-Memory Termination
│   │   ├── 16.3.4 — Node Affinity and Pod Anti-Affinity
│   │   ├── 16.3.5 — Topology Spread Constraints
│   │   └── 16.3.6 — Pod Disruption Budgets and Node Maintenance
│   │
│   ├── Lesson 16.4 — Kubernetes Scaling and Observability
│   │   ├── 16.4.1 — Horizontal Pod Autoscaling
│   │   ├── 16.4.2 — Vertical Pod Autoscaling
│   │   ├── 16.4.3 — Cluster and Node Autoscaling
│   │   ├── 16.4.4 — Event-Driven Autoscaling with KEDA
│   │   ├── 16.4.5 — Kubernetes Metrics and kube-state-metrics
│   │   └── 16.4.6 — Monitoring Pods, Nodes and Control Plane Components
│   │
│   └── Lesson 16.5 — Kubernetes Troubleshooting and GitOps
│       ├── 16.5.1 — Kubernetes Events and Pod Logs
│       ├── 16.5.2 — Diagnosing CrashLoopBackOff
│       ├── 16.5.3 — Diagnosing Pending Pods and Image Pull Failures
│       ├── 16.5.4 — Service Discovery and Network Troubleshooting
│       ├── 16.5.5 — GitOps Reconciliation with Argo CD or Flux
│       └── 16.5.6 — Detecting Configuration Drift and Recovering Workloads
│
├── 17. Operational Security, Cost and Reliability Governance
│
│   ├── Lesson 17.1 — Security as a Reliability Requirement
│   │   ├── 17.1.1 — Availability, Integrity and Confidentiality
│   │   ├── 17.1.2 — Authentication and Authorization
│   │   ├── 17.1.3 — Least Privilege and Role-Based Access
│   │   ├── 17.1.4 — Network Segmentation and Service Isolation
│   │   ├── 17.1.5 — Secure Service-to-Service Communication
│   │   └── 17.1.6 — Preventing Security Failures from Causing Outages
│   │
│   ├── Lesson 17.2 — Secrets, Certificates and Operational Access
│   │   ├── 17.2.1 — Secrets and Credential Management
│   │   ├── 17.2.2 — Short-Lived Credentials and Workload Identity
│   │   ├── 17.2.3 — Automated Secret Rotation
│   │   ├── 17.2.4 — TLS Certificate Lifecycle and Expiration
│   │   ├── 17.2.5 — Emergency Break-Glass Access
│   │   └── 17.2.6 — Access Auditing and Credential Recovery
│   │
│   ├── Lesson 17.3 — Vulnerability and Dependency Risk Management
│   │   ├── 17.3.1 — Operating System and Dependency Vulnerabilities
│   │   ├── 17.3.2 — Vulnerability Severity and Exploitability
│   │   ├── 17.3.3 — Patch Management and Staged Updates
│   │   ├── 17.3.4 — Software Supply Chain Risks
│   │   ├── 17.3.5 — Dependency Lifecycle and End-of-Life Planning
│   │   └── 17.3.6 — Balancing Security Remediation and Service Availability
│   │
│   ├── Lesson 17.4 — Cost-Aware Reliability and FinOps
│   │   ├── 17.4.1 — Infrastructure Cost Drivers
│   │   ├── 17.4.2 — Resource Utilization and Overprovisioning
│   │   ├── 17.4.3 — Right-Sizing and Capacity Efficiency
│   │   ├── 17.4.4 — Redundancy Costs and Reliability Trade-Offs
│   │   ├── 17.4.5 — Observability and Telemetry Storage Costs
│   │   └── 17.4.6 — Cost per Request and Reliability-Constrained Optimization
│   │
│   └── Lesson 17.5 — Operational Risk and Reliability Governance
│       ├── 17.5.1 — Identifying and Classifying Operational Risks
│       ├── 17.5.2 — Risk Probability and Impact Assessment
│       ├── 17.5.3 — Reliability Risk Registers
│       ├── 17.5.4 — Third-Party Service and Dependency Risks
│       ├── 17.5.5 — Operational Controls and Audit Evidence
│       └── 17.5.6 — Periodic Risk Review and Mitigation Planning
│
└── 18. SRE Organizational Practices and Production Projects

    ├── Lesson 18.1 — Production Readiness and Service Onboarding
    │   ├── 18.1.1 — Production Readiness Review (PRR)
    │   ├── 18.1.2 — Service Architecture and Dependency Documentation
    │   ├── 18.1.3 — SLI, SLO and Error Budget Readiness
    │   ├── 18.1.4 — Monitoring, Alerting and Runbook Readiness
    │   ├── 18.1.5 — Capacity, Security and Recovery Validation
    │   └── 18.1.6 — Service Ownership Transfer and Launch Readiness
    │
    ├── Lesson 18.2 — Building and Operating an SRE Team
    │   ├── 18.2.1 — Centralized and Embedded SRE Teams
    │   ├── 18.2.2 — Service Ownership and Accountability
    │   ├── 18.2.3 — SRE Engagement Models
    │   ├── 18.2.4 — Balancing Engineering and Operational Work
    │   ├── 18.2.5 — Reliability Roadmaps and Technical Debt
    │   └── 18.2.6 — Collaboration with Developers and Platform Teams
    │
    ├── Lesson 18.3 — Measuring SRE Effectiveness
    │   ├── 18.3.1 — SLO Achievement and Error Budget Trends
    │   ├── 18.3.2 — Incident Frequency and Recovery Distributions
    │   ├── 18.3.3 — Operational Toil and Automation Coverage
    │   ├── 18.3.4 — DORA Software Delivery Metrics
    │   ├── 18.3.5 — Reliability Improvement Outcomes
    │   └── 18.3.6 — Avoiding Metric Gaming and Misleading Comparisons
    │
    ├── Lesson 18.4 — Practical SRE Engineering Projects
    │   ├── 18.4.1 — Instrument a Production-Style Web Service
    │   ├── 18.4.2 — Build an SLI and SLO Monitoring Dashboard
    │   ├── 18.4.3 — Implement Error Budget Burn Rate Alerts
    │   ├── 18.4.4 — Diagnose a Simulated Distributed Service Outage
    │   ├── 18.4.5 — Build an Automated Remediation Workflow
    │   ├── 18.4.6 — Design a Resilient Kubernetes Deployment
    │   └── 18.4.7 — Simulate Failover and Validate Disaster Recovery
    │
    └── Lesson 18.5 — End-to-End SRE Capstone
        ├── 18.5.1 — Design a Production-Ready Distributed Application
        ├── 18.5.2 — Define Critical User Journeys and Reliability Objectives
        ├── 18.5.3 — Implement Metrics, Logs and Distributed Traces
        ├── 18.5.4 — Configure Alerting and Incident Response
        ├── 18.5.5 — Automate Safe Releases and Rollbacks
        ├── 18.5.6 — Perform Load Testing and Capacity Planning
        ├── 18.5.7 — Validate Fault Tolerance and Disaster Recovery
        ├── 18.5.8 — Conduct an Incident Simulation and Postmortem
        └── 18.5.9 — Deliver a Complete Production Reliability Engineering System
```

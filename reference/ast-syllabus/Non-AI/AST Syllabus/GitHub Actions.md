# GitHub Actions — Syllabus

**AST-style hierarchical knowledge tree | Beginner → Advanced**

- **Category:** DevOps, Reliability & Testing
- **Sections:** 12
- **Lessons:** 60
- **Sublessons:** 381
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.
- Treat GitHub Actions as an independent curriculum covering workflow foundations, CI, reusable automation, delivery, security, runner infrastructure and production engineering.

## Complete syllabus tree

```text
GitHub Actions
│
├── 01. Software Automation and GitHub Actions Foundations
│
│   ├── Lesson 1.1 — Introduction to Software Automation
│   │   ├── 1.1.1 — Software Development Lifecycle
│   │   ├── 1.1.2 — Source Code, Builds and Artifacts
│   │   ├── 1.1.3 — Manual Build and Deployment Workflows
│   │   ├── 1.1.4 — Repetitive Development Operations
│   │   ├── 1.1.5 — Event-Driven Automation
│   │   └── 1.1.6 — Automated Software Delivery
│   │
│   ├── Lesson 1.2 — Continuous Integration and Continuous Delivery
│   │   ├── 1.2.1 — Continuous Integration (CI)
│   │   ├── 1.2.2 — Continuous Delivery
│   │   ├── 1.2.3 — Continuous Deployment
│   │   ├── 1.2.4 — Build, Test and Deployment Stages
│   │   ├── 1.2.5 — Automated Feedback and Quality Gates
│   │   └── 1.2.6 — CI/CD Workflow Design
│   │
│   ├── Lesson 1.3 — Introduction to GitHub Actions
│   │   ├── 1.3.1 — What Is GitHub Actions?
│   │   ├── 1.3.2 — Repository-Integrated Automation
│   │   ├── 1.3.3 — Workflows and Workflow Runs
│   │   ├── 1.3.4 — Events, Jobs and Steps
│   │   ├── 1.3.5 — Actions and Runners
│   │   └── 1.3.6 — GitHub Actions Use Cases and Limitations
│   │
│   ├── Lesson 1.4 — Git and GitHub Prerequisites
│   │   ├── 1.4.1 — Git Repository Fundamentals
│   │   ├── 1.4.2 — Commits and Commit Identifiers
│   │   ├── 1.4.3 — Branches, Tags and References
│   │   ├── 1.4.4 — Remote Repositories and Push Operations
│   │   ├── 1.4.5 — Pull Requests and Merge Operations
│   │   └── 1.4.6 — GitHub Repository Settings and Permissions
│   │
│   └── Lesson 1.5 — GitHub Actions Execution Architecture
│       ├── 1.5.1 — GitHub Event Processing
│       ├── 1.5.2 — Workflow Definition and Job Scheduling
│       ├── 1.5.3 — Runner Allocation
│       ├── 1.5.4 — Execution Environment Preparation
│       ├── 1.5.5 — Step Execution and Result Collection
│       └── 1.5.6 — Workflow Completion and Status Reporting
│
├── 02. YAML and Workflow Configuration
│
│   ├── Lesson 2.1 — YAML Fundamentals
│   │   ├── 2.1.1 — What Is YAML?
│   │   ├── 2.1.2 — Key-Value Pairs and Scalar Values
│   │   ├── 2.1.3 — Lists and Sequences
│   │   ├── 2.1.4 — Nested Mappings and Indentation
│   │   ├── 2.1.5 — Quoted and Unquoted Values
│   │   ├── 2.1.6 — Multi-Line Block Scalars
│   │   └── 2.1.7 — YAML Parsing and Common Syntax Errors
│   │
│   ├── Lesson 2.2 — GitHub Actions Workflow File Structure
│   │   ├── 2.2.1 — The .github/workflows Directory
│   │   ├── 2.2.2 — Workflow File Naming
│   │   ├── 2.2.3 — Workflow Name and Run Name
│   │   ├── 2.2.4 — Trigger Configuration with on
│   │   ├── 2.2.5 — Job Configuration with jobs
│   │   └── 2.2.6 — Workflow-Level Properties and Schema
│   │
│   ├── Lesson 2.3 — Creating the First Workflow
│   │   ├── 2.3.1 — Creating a Workflow YAML File
│   │   ├── 2.3.2 — Selecting a Triggering Event
│   │   ├── 2.3.3 — Defining a Job Identifier
│   │   ├── 2.3.4 — Selecting a Runner with runs-on
│   │   ├── 2.3.5 — Running Commands with steps and run
│   │   └── 2.3.6 — Committing and Executing the Workflow
│   │
│   ├── Lesson 2.4 — Workflow Runs and GitHub Actions Interface
│   │   ├── 2.4.1 — Navigating the Actions Tab
│   │   ├── 2.4.2 — Workflow Run History
│   │   ├── 2.4.3 — Job Graph and Step Status
│   │   ├── 2.4.4 — Viewing Execution Logs
│   │   ├── 2.4.5 — Cancelling and Re-Running Workflows
│   │   └── 2.4.6 — Understanding Success, Failure and Skipped Statuses
│   │
│   └── Lesson 2.5 — Using Existing Actions
│       ├── 2.5.1 — Actions as Reusable Automation Components
│       ├── 2.5.2 — GitHub Marketplace and Action Repositories
│       ├── 2.5.3 — Referencing Actions with uses
│       ├── 2.5.4 — Action Versions, Tags and Commit SHAs
│       ├── 2.5.5 — Passing Action Inputs with with
│       └── 2.5.6 — Reading Action Documentation and Metadata
│
├── 03. Workflow Events and Trigger Configuration
│
│   ├── Lesson 3.1 — Repository Events
│   │   ├── 3.1.1 — GitHub Event Payloads
│   │   ├── 3.1.2 — Triggering Workflows on push
│   │   ├── 3.1.3 — Triggering Workflows on pull_request
│   │   ├── 3.1.4 — Tag and Release Events
│   │   ├── 3.1.5 — Branch Creation and Deletion Events
│   │   └── 3.1.6 — Event Activity Types
│   │
│   ├── Lesson 3.2 — Branch, Tag and Path Filters
│   │   ├── 3.2.1 — Branch Selection with branches
│   │   ├── 3.2.2 — Branch Exclusion with branches-ignore
│   │   ├── 3.2.3 — Tag-Based Workflow Filtering
│   │   ├── 3.2.4 — File Path Filtering with paths
│   │   ├── 3.2.5 — Excluding Paths with paths-ignore
│   │   └── 3.2.6 — Combining Event Filters and Pattern Matching
│   │
│   ├── Lesson 3.3 — Manual and Scheduled Workflows
│   │   ├── 3.3.1 — Manual Execution with workflow_dispatch
│   │   ├── 3.3.2 — Defining Workflow Inputs
│   │   ├── 3.3.3 — Input Types and Default Values
│   │   ├── 3.3.4 — Scheduled Workflows with schedule
│   │   ├── 3.3.5 — Cron Expressions and Scheduling Time
│   │   └── 3.3.6 — Scheduled Workflow Constraints and Reliability
│   │
│   ├── Lesson 3.4 — External and Workflow Lifecycle Events
│   │   ├── 3.4.1 — External Events with repository_dispatch
│   │   ├── 3.4.2 — Custom Event Types and Client Payloads
│   │   ├── 3.4.3 — Triggering Workflows Through the GitHub API
│   │   ├── 3.4.4 — Workflow Completion Events with workflow_run
│   │   ├── 3.4.5 — Merging Queue Validation with merge_group
│   │   └── 3.4.6 — Avoiding Recursive and Duplicate Workflow Triggers
│   │
│   └── Lesson 3.5 — Pull Request Events and Trigger Security
│       ├── 3.5.1 — Pull Request Source and Target Branches
│       ├── 3.5.2 — Pull Request Merge References
│       ├── 3.5.3 — pull_request Versus pull_request_target
│       ├── 3.5.4 — Fork Contributions and Approval Requirements
│       ├── 3.5.5 — Trust Boundaries of Event Payloads
│       └── 3.5.6 — Selecting Safe and Appropriate Trigger Events
│
├── 04. Jobs, Steps and Runner Environments
│
│   ├── Lesson 4.1 — Job Structure and Dependencies
│   │   ├── 4.1.1 — Job Identifiers and Display Names
│   │   ├── 4.1.2 — Independent Jobs and Parallel Execution
│   │   ├── 4.1.3 — Job Dependencies with needs
│   │   ├── 4.1.4 — Directed Acyclic Job Graphs
│   │   ├── 4.1.5 — Dependency Failure and Skipped Jobs
│   │   └── 4.1.6 — Designing Multi-Stage Workflow Pipelines
│   │
│   ├── Lesson 4.2 — Runner Selection and Execution Environments
│   │   ├── 4.2.1 — GitHub-Hosted Runners
│   │   ├── 4.2.2 — Self-Hosted Runners
│   │   ├── 4.2.3 — Runner Labels and Operating Systems
│   │   ├── 4.2.4 — CPU Architecture and Tool Availability
│   │   ├── 4.2.5 — Runner Filesystem and Workspace
│   │   └── 4.2.6 — Selecting Appropriate Runner Environments
│   │
│   ├── Lesson 4.3 — Workflow Step Execution
│   │   ├── 4.3.1 — Step Execution Order
│   │   ├── 4.3.2 — Executing Commands with run
│   │   ├── 4.3.3 — Executing Actions with uses
│   │   ├── 4.3.4 — Step Identifiers and Display Names
│   │   ├── 4.3.5 — Working Directory Configuration
│   │   └── 4.3.6 — Shell Configuration and Step Process Isolation
│   │
│   ├── Lesson 4.4 — Source Checkout and Toolchain Setup
│   │   ├── 4.4.1 — Checking Out Source Code with actions/checkout
│   │   ├── 4.4.2 — Fetch Depth and Repository History
│   │   ├── 4.4.3 — Checking Out Specific Branches and Revisions
│   │   ├── 4.4.4 — Git Submodules and Additional Repositories
│   │   ├── 4.4.5 — Runtime Setup Actions
│   │   └── 4.4.6 — Pinning Toolchain and Dependency Versions
│   │
│   └── Lesson 4.5 — Job Containers and Service Containers
│       ├── 4.5.1 — Containerized Job Environments
│       ├── 4.5.2 — Configuring Container Images
│       ├── 4.5.3 — Private Container Registry Authentication
│       ├── 4.5.4 — Service Containers for Databases and Dependencies
│       ├── 4.5.5 — Container Networking and Port Mapping
│       └── 4.5.6 — Service Readiness and Container Lifecycle
│
├── 05. Contexts, Expressions and Workflow Data
│
│   ├── Lesson 5.1 — GitHub Actions Contexts
│   │   ├── 5.1.1 — Context Objects and Runtime Information
│   │   ├── 5.1.2 — Repository and Event Information with github
│   │   ├── 5.1.3 — Runner and Job Contexts
│   │   ├── 5.1.4 — Step Results with steps
│   │   ├── 5.1.5 — Dependency Information with needs
│   │   └── 5.1.6 — Context Availability and Evaluation Scope
│   │
│   ├── Lesson 5.2 — Expression Syntax and Built-In Functions
│   │   ├── 5.2.1 — Expression Evaluation Syntax
│   │   ├── 5.2.2 — Literals and Property Access
│   │   ├── 5.2.3 — Comparison and Logical Operators
│   │   ├── 5.2.4 — Type Coercion and Truthy Values
│   │   ├── 5.2.5 — String Functions and Collection Filtering
│   │   ├── 5.2.6 — JSON Conversion with toJSON and fromJSON
│   │   └── 5.2.7 — Creating File Hashes with hashFiles
│   │
│   ├── Lesson 5.3 — Environment Variables and Configuration
│   │   ├── 5.3.1 — Built-In GitHub Actions Environment Variables
│   │   ├── 5.3.2 — Workflow-Level Environment Variables
│   │   ├── 5.3.3 — Job-Level and Step-Level Variables
│   │   ├── 5.3.4 — Variable Scope and Precedence
│   │   ├── 5.3.5 — Repository and Organization Variables
│   │   ├── 5.3.6 — Using the vars Context
│   │   └── 5.3.7 — Distinguishing Context Expressions from Shell Variables
│   │
│   ├── Lesson 5.4 — Inputs, Outputs and Environment Files
│   │   ├── 5.4.1 — Action Inputs and Workflow Inputs
│   │   ├── 5.4.2 — Producing Step Outputs with GITHUB_OUTPUT
│   │   ├── 5.4.3 — Referencing Outputs from Previous Steps
│   │   ├── 5.4.4 — Exposing Job Outputs
│   │   ├── 5.4.5 — Passing Outputs Between Dependent Jobs
│   │   ├── 5.4.6 — Setting Environment Variables with GITHUB_ENV
│   │   └── 5.4.7 — Updating Executable Search Paths with GITHUB_PATH
│   │
│   └── Lesson 5.5 — Conditional Workflow Execution
│       ├── 5.5.1 — Job-Level and Step-Level if Conditions
│       ├── 5.5.2 — Branch and Event-Based Conditions
│       ├── 5.5.3 — Input and Output-Based Conditions
│       ├── 5.5.4 — Status Functions: success and failure
│       ├── 5.5.5 — Cancellation and Cleanup Conditions
│       └── 5.5.6 — Status Propagation and Conditional Dependency Execution
│
├── 06. Build Automation and Continuous Integration
│
│   ├── Lesson 6.1 — Designing a Continuous Integration Workflow
│   │   ├── 6.1.1 — Source Checkout and Environment Preparation
│   │   ├── 6.1.2 — Dependency Installation
│   │   ├── 6.1.3 — Compilation and Build Execution
│   │   ├── 6.1.4 — Automated Test Execution
│   │   ├── 6.1.5 — Build Status and Feedback
│   │   └── 6.1.6 — Constructing a Complete CI Workflow
│   │
│   ├── Lesson 6.2 — CI Across Programming Languages
│   │   ├── 6.2.1 — Java CI with Maven and Gradle
│   │   ├── 6.2.2 — JavaScript and TypeScript CI with npm
│   │   ├── 6.2.3 — Python CI with pip and pytest
│   │   ├── 6.2.4 — .NET CI with the dotnet CLI
│   │   ├── 6.2.5 — Go and Rust Build Workflows
│   │   └── 6.2.6 — Reproducible Dependency Installation
│   │
│   ├── Lesson 6.3 — Automated Testing Workflows
│   │   ├── 6.3.1 — Unit, Integration and End-to-End Testing
│   │   ├── 6.3.2 — Running Tests in Workflow Jobs
│   │   ├── 6.3.3 — Testing Against Service Containers
│   │   ├── 6.3.4 — Browser-Based Testing with Playwright
│   │   ├── 6.3.5 — Collecting Test Reports and Failure Evidence
│   │   └── 6.3.6 — Isolated Testing and Test Data Management
│   │
│   ├── Lesson 6.4 — Code Quality and Pull Request Validation
│   │   ├── 6.4.1 — Linting and Formatting Checks
│   │   ├── 6.4.2 — Static Code Analysis
│   │   ├── 6.4.3 — Code Coverage Reporting
│   │   ├── 6.4.4 — Pull Request Status Checks
│   │   ├── 6.4.5 — Branch Protection and Required Checks
│   │   └── 6.4.6 — Automated Quality Gates and Merge Validation
│   │
│   └── Lesson 6.5 — Matrix Builds and Parallel Testing
│       ├── 6.5.1 — Matrix Strategy Fundamentals
│       ├── 6.5.2 — Defining Operating System and Runtime Axes
│       ├── 6.5.3 — Generating Job Combinations
│       ├── 6.5.4 — Custom Matrix Entries with include
│       ├── 6.5.5 — Excluding Unsupported Combinations
│       ├── 6.5.6 — Fail-Fast Behavior and Maximum Parallel Jobs
│       └── 6.5.7 — Dynamic Matrices from Job Outputs
│
├── 07. Artifacts, Caching and Workflow Optimization
│
│   ├── Lesson 7.1 — Workflow Artifact Management
│   │   ├── 7.1.1 — Build Artifacts and Temporary Workflow Files
│   │   ├── 7.1.2 — Uploading Artifacts with upload-artifact
│   │   ├── 7.1.3 — Downloading Artifacts with download-artifact
│   │   ├── 7.1.4 — Sharing Files Between Workflow Jobs
│   │   ├── 7.1.5 — Artifact Naming and Retention
│   │   └── 7.1.6 — Artifact Storage and Integrity Verification
│   │
│   ├── Lesson 7.2 — Dependency Caching
│   │   ├── 7.2.1 — Cache Fundamentals and Cache Hits
│   │   ├── 7.2.2 — Dependency Caching with actions/cache
│   │   ├── 7.2.3 — Cache Paths and Cache Keys
│   │   ├── 7.2.4 — Generating Keys from Lock Files
│   │   ├── 7.2.5 — Partial Matching with Restore Keys
│   │   ├── 7.2.6 — Cache Scope and Invalidation
│   │   └── 7.2.7 — Cache Versus Artifact Storage
│   │
│   ├── Lesson 7.3 — Workflow Execution Control
│   │   ├── 7.3.1 — Workflow and Job Concurrency Groups
│   │   ├── 7.3.2 — Cancelling Outdated Workflow Runs
│   │   ├── 7.3.3 — Job and Step Execution Timeouts
│   │   ├── 7.3.4 — Failure Tolerance with continue-on-error
│   │   ├── 7.3.5 — Handling Transient Failures and Retries
│   │   └── 7.3.6 — Designing Reliable Failure Recovery Paths
│   │
│   ├── Lesson 7.4 — Workflow Performance and Cost Optimization
│   │   ├── 7.4.1 — Execution Time and Queue Time
│   │   ├── 7.4.2 — Runner Usage and Billing Fundamentals
│   │   ├── 7.4.3 — Selecting Appropriate Runner Capacity
│   │   ├── 7.4.4 — Reducing Redundant Dependency Installation
│   │   ├── 7.4.5 — Selective Builds and Conditional Jobs
│   │   └── 7.4.6 — Balancing Parallelism, Runtime and Resource Usage
│   │
│   └── Lesson 7.5 — Workflow Logs, Reports and Diagnostics
│       ├── 7.5.1 — Workflow Log Structure
│       ├── 7.5.2 — Grouping and Organizing Log Output
│       ├── 7.5.3 — Debug, Notice, Warning and Error Annotations
│       ├── 7.5.4 — Markdown Reports with GITHUB_STEP_SUMMARY
│       ├── 7.5.5 — Enabling Step and Runner Diagnostic Logging
│       └── 7.5.6 — Collecting Diagnostics Without Exposing Secrets
│
├── 08. Reusable Workflows and Custom Actions
│
│   ├── Lesson 8.1 — Reusable Workflow Fundamentals
│   │   ├── 8.1.1 — Duplication in Workflow Configurations
│   │   ├── 8.1.2 — Reusable Workflows with workflow_call
│   │   ├── 8.1.3 — Calling Workflows from Jobs
│   │   ├── 8.1.4 — Calling Workflows Across Repositories
│   │   ├── 8.1.5 — Defining Typed Workflow Inputs
│   │   └── 8.1.6 — Versioning Reusable Workflows
│   │
│   ├── Lesson 8.2 — Reusable Workflow Data and Composition
│   │   ├── 8.2.1 — Passing Secrets to Called Workflows
│   │   ├── 8.2.2 — Secret Inheritance and Its Limitations
│   │   ├── 8.2.3 — Exposing Reusable Workflow Outputs
│   │   ├── 8.2.4 — Nested Reusable Workflow Calls
│   │   ├── 8.2.5 — Permission Propagation and Caller Context
│   │   └── 8.2.6 — Designing Standardized Organization Workflows
│   │
│   ├── Lesson 8.3 — Composite Actions
│   │   ├── 8.3.1 — Composite Action Architecture
│   │   ├── 8.3.2 — Action Metadata with action.yml
│   │   ├── 8.3.3 — Declaring Inputs and Outputs
│   │   ├── 8.3.4 — Combining Shell Commands and Existing Actions
│   │   ├── 8.3.5 — Referencing Local Composite Actions
│   │   └── 8.3.6 — Composite Actions Versus Reusable Workflows
│   │
│   ├── Lesson 8.4 — JavaScript and Docker Container Actions
│   │   ├── 8.4.1 — JavaScript Action Execution Model
│   │   ├── 8.4.2 — Action Metadata and Runtime Configuration
│   │   ├── 8.4.3 — GitHub Actions Toolkit Fundamentals
│   │   ├── 8.4.4 — Reading Inputs and Setting Outputs
│   │   ├── 8.4.5 — Docker Container Action Architecture
│   │   ├── 8.4.6 — Container Entrypoints and Workspace Access
│   │   └── 8.4.7 — Choosing Between Composite, JavaScript and Docker Actions
│   │
│   └── Lesson 8.5 — Developing and Maintaining Reusable Actions
│       ├── 8.5.1 — Designing Stable Action Interfaces
│       ├── 8.5.2 — Validating Action Inputs and Handling Errors
│       ├── 8.5.3 — Testing Custom Actions
│       ├── 8.5.4 — Packaging JavaScript Action Dependencies
│       ├── 8.5.5 — Action Releases and Semantic Versioning
│       ├── 8.5.6 — Action Documentation and Marketplace Publication
│       └── 8.5.7 — Maintaining Compatibility and Supply Chain Security
│
├── 09. Continuous Delivery and Deployment Automation
│
│   ├── Lesson 9.1 — Release Engineering and Package Publishing
│   │   ├── 9.1.1 — Software Versioning and Release Lifecycle
│   │   ├── 9.1.2 — Semantic Versioning and Git Tags
│   │   ├── 9.1.3 — Creating GitHub Releases
│   │   ├── 9.1.4 — Packaging and Publishing Release Assets
│   │   ├── 9.1.5 — Publishing Packages to Package Registries
│   │   └── 9.1.6 — Immutable Release Artifacts and Promotion
│   │
│   ├── Lesson 9.2 — Deployment Environments and Approval Gates
│   │   ├── 9.2.1 — Development, Staging and Production Environments
│   │   ├── 9.2.2 — Configuring GitHub Environments
│   │   ├── 9.2.3 — Environment Variables and Environment Secrets
│   │   ├── 9.2.4 — Required Reviewers and Approval Gates
│   │   ├── 9.2.5 — Deployment Branch and Tag Restrictions
│   │   └── 9.2.6 — Deployment History and Environment Protection
│   │
│   ├── Lesson 9.3 — Docker Build and Registry Workflows
│   │   ├── 9.3.1 — Docker Images and Dockerfile Fundamentals
│   │   ├── 9.3.2 — Building Container Images in Workflows
│   │   ├── 9.3.3 — Docker Buildx and Multi-Architecture Builds
│   │   ├── 9.3.4 — Container Registry Authentication
│   │   ├── 9.3.5 — Publishing Images to GitHub Container Registry
│   │   ├── 9.3.6 — Image Metadata, Tags and Digests
│   │   └── 9.3.7 — Container Build Caching and Image Verification
│   │
│   ├── Lesson 9.4 — Application and Infrastructure Deployment
│   │   ├── 9.4.1 — Static Website Deployment with GitHub Pages
│   │   ├── 9.4.2 — Remote Server Deployment with SSH
│   │   ├── 9.4.3 — Cloud Deployment Workflow Architecture
│   │   ├── 9.4.4 — Kubernetes Deployment with kubectl and Helm
│   │   ├── 9.4.5 — Infrastructure as Code with Terraform
│   │   ├── 9.4.6 — Infrastructure Plan and Apply Approval Workflows
│   │   └── 9.4.7 — Deployment Verification and Smoke Testing
│   │
│   └── Lesson 9.5 — Deployment Strategies and Recovery
│       ├── 9.5.1 — Build Once and Promote Across Environments
│       ├── 9.5.2 — Recreate and Rolling Deployments
│       ├── 9.5.3 — Blue-Green Deployments
│       ├── 9.5.4 — Canary Releases and Progressive Delivery
│       ├── 9.5.5 — Deployment Concurrency and Environment Protection
│       ├── 9.5.6 — Rollback Workflows and Previous Release Recovery
│       └── 9.5.7 — Database Migration Compatibility and Deployment Safety
│
├── 10. GitHub Actions Security and Supply Chain Protection
│
│   ├── Lesson 10.1 — Workflow Authentication and Authorization
│   │   ├── 10.1.1 — Authentication Versus Authorization
│   │   ├── 10.1.2 — Automatic Workflow Authentication with GITHUB_TOKEN
│   │   ├── 10.1.3 — Workflow-Level and Job-Level Permissions
│   │   ├── 10.1.4 — Read and Write Permission Scopes
│   │   ├── 10.1.5 — Token Restrictions for Fork Contributions
│   │   ├── 10.1.6 — Personal Access Tokens and GitHub App Tokens
│   │   └── 10.1.7 — Least-Privilege Workflow Authorization
│   │
│   ├── Lesson 10.2 — Secrets and Sensitive Data Management
│   │   ├── 10.2.1 — Repository, Organization and Environment Secrets
│   │   ├── 10.2.2 — Accessing Secrets Through the secrets Context
│   │   ├── 10.2.3 — Secret Injection into Workflow Steps
│   │   ├── 10.2.4 — Automatic Masking and Masking Limitations
│   │   ├── 10.2.5 — Secrets in Reusable Workflows and Custom Actions
│   │   └── 10.2.6 — Credential Rotation and Exposure Prevention
│   │
│   ├── Lesson 10.3 — OpenID Connect and Cloud Authentication
│   │   ├── 10.3.1 — Limitations of Long-Lived Cloud Credentials
│   │   ├── 10.3.2 — OpenID Connect (OIDC) Fundamentals
│   │   ├── 10.3.3 — Identity Tokens and Token Claims
│   │   ├── 10.3.4 — GitHub Actions OIDC Provider
│   │   ├── 10.3.5 — Cloud Trust Policies and Identity Federation
│   │   ├── 10.3.6 — Short-Lived Cloud Credentials and id-token Permissions
│   │   └── 10.3.7 — Secure AWS, Azure and Google Cloud Authentication
│   │
│   ├── Lesson 10.4 — Workflow Attack Surface and Hardening
│   │   ├── 10.4.1 — Trusted and Untrusted Workflow Inputs
│   │   ├── 10.4.2 — Script Injection Through Context Expressions
│   │   ├── 10.4.3 — Safe Environment Variable and Argument Handling
│   │   ├── 10.4.4 — Pull Request and Fork Execution Boundaries
│   │   ├── 10.4.5 — Third-Party Action Supply Chain Risks
│   │   ├── 10.4.6 — Pinning Actions to Full Commit SHAs
│   │   └── 10.4.7 — Cache Poisoning and Untrusted Artifact Risks
│   │
│   └── Lesson 10.5 — Automated Security and Artifact Provenance
│       ├── 10.5.1 — Static Application Security Testing
│       ├── 10.5.2 — CodeQL Analysis Workflows
│       ├── 10.5.3 — Dependency Review and Vulnerability Scanning
│       ├── 10.5.4 — Secret Scanning and Container Image Scanning
│       ├── 10.5.5 — Software Bills of Materials (SBOMs)
│       ├── 10.5.6 — Artifact Attestations and Build Provenance
│       └── 10.5.7 — Artifact Signing and Verification Before Deployment
│
├── 11. Self-Hosted Runners and Scalable Build Infrastructure
│
│   ├── Lesson 11.1 — Self-Hosted Runner Architecture
│   │   ├── 11.1.1 — Self-Hosted Runner Responsibilities
│   │   ├── 11.1.2 — Runner Registration and Communication
│   │   ├── 11.1.3 — Repository, Organization and Enterprise Runners
│   │   ├── 11.1.4 — Persistent and Ephemeral Runner Lifecycles
│   │   ├── 11.1.5 — Build Network and Filesystem Access
│   │   └── 11.1.6 — Hosted Versus Self-Hosted Runner Trade-Offs
│   │
│   ├── Lesson 11.2 — Self-Hosted Runner Installation and Configuration
│   │   ├── 11.2.1 — Preparing the Host Operating System
│   │   ├── 11.2.2 — Downloading and Configuring the Runner
│   │   ├── 11.2.3 — Runner Registration and Authentication
│   │   ├── 11.2.4 — Running the Runner as a Service
│   │   ├── 11.2.5 — Configuring Runner Labels
│   │   └── 11.2.6 — Runner Connectivity and Health Verification
│   │
│   ├── Lesson 11.3 — Runner Groups and Execution Isolation
│   │   ├── 11.3.1 — Runner Group Fundamentals
│   │   ├── 11.3.2 — Repository Access Policies
│   │   ├── 11.3.3 — Job Routing with Runner Labels and Groups
│   │   ├── 11.3.4 — Separating Trusted and Untrusted Workloads
│   │   ├── 11.3.5 — Machine and Workspace Isolation
│   │   └── 11.3.6 — Network, Filesystem and Credential Boundaries
│   │
│   ├── Lesson 11.4 — Dynamic Runners and Autoscaling
│   │   ├── 11.4.1 — On-Demand Runner Provisioning
│   │   ├── 11.4.2 — Ephemeral Runner Registration
│   │   ├── 11.4.3 — Runner Scaling Based on Queued Jobs
│   │   ├── 11.4.4 — Actions Runner Controller (ARC)
│   │   ├── 11.4.5 — Kubernetes-Based Runner Scale Sets
│   │   ├── 11.4.6 — Custom Runner Images and Resource Limits
│   │   └── 11.4.7 — Scaling Down and Cleaning Up Runner Resources
│   │
│   └── Lesson 11.5 — Runner Administration and Reliability
│       ├── 11.5.1 — Runner Software Updates
│       ├── 11.5.2 — Runner Logs and Connectivity Diagnostics
│       ├── 11.5.3 — Monitoring Runner Capacity and Utilization
│       ├── 11.5.4 — Disk Space and Workspace Cleanup
│       ├── 11.5.5 — Handling Interrupted and Failed Runner Jobs
│       └── 11.5.6 — Secure Runner Maintenance and Capacity Planning
│
└── 12. Production Workflow Engineering and Practical Projects

    ├── Lesson 12.1 — Repository and Organization Automation
    │   ├── 12.1.1 — GitHub REST API and GraphQL API Fundamentals
    │   ├── 12.1.2 — GitHub CLI Integration in Workflows
    │   ├── 12.1.3 — Automated Issue Triage and Labeling
    │   ├── 12.1.4 — Pull Request Comments and Review Automation
    │   ├── 12.1.5 — Scheduled Repository Maintenance
    │   └── 12.1.6 — Automating Dependency Updates with Dependabot
    │
    ├── Lesson 12.2 — Scalable Workflow Organization and Governance
    │   ├── 12.2.1 — Monorepo Workflow Architecture
    │   ├── 12.2.2 — Detecting Changed Components
    │   ├── 12.2.3 — Selective Builds and Dependency-Aware Testing
    │   ├── 12.2.4 — Cross-Repository Workflow Coordination
    │   ├── 12.2.5 — Organization Workflow Templates
    │   ├── 12.2.6 — Action Allowlisting and Organization Policies
    │   └── 12.2.7 — Repository Rulesets and Required Organization Checks
    │
    ├── Lesson 12.3 — Workflow Testing and Operational Observability
    │   ├── 12.3.1 — Validating Workflow YAML with actionlint
    │   ├── 12.3.2 — Testing Workflow Logic and Shell Scripts
    │   ├── 12.3.3 — Local Workflow Execution and Its Limitations
    │   ├── 12.3.4 — Tracking Workflow Duration and Failure Rates
    │   ├── 12.3.5 — Monitoring Runner Queue and Capacity Metrics
    │   ├── 12.3.6 — Workflow Usage and Billing Reports
    │   └── 12.3.7 — Production Incident Diagnosis and Runbooks
    │
    ├── Lesson 12.4 — End-to-End CI/CD Projects
    │   ├── 12.4.1 — Build a Multi-Version Application CI Workflow
    │   ├── 12.4.2 — Build an Automated Testing and Quality Gate Workflow
    │   ├── 12.4.3 — Build a Pull Request Validation Pipeline
    │   ├── 12.4.4 — Build a Versioned Package Release Workflow
    │   ├── 12.4.5 — Build a Docker Image Publishing Pipeline
    │   ├── 12.4.6 — Build a Kubernetes Deployment Workflow
    │   └── 12.4.7 — Build an Infrastructure Deployment Approval Workflow
    │
    └── Lesson 12.5 — Production GitHub Actions Capstone
        ├── 12.5.1 — Designing a Multi-Environment Delivery Architecture
        ├── 12.5.2 — Creating Reusable Organization-Level Workflows
        ├── 12.5.3 — Integrating Automated Quality and Security Gates
        ├── 12.5.4 — Configuring Secure OIDC-Based Cloud Deployment
        ├── 12.5.5 — Automating Artifact Verification and Release Promotion
        ├── 12.5.6 — Implementing Deployment Recovery and Rollback
        ├── 12.5.7 — Monitoring Workflow Reliability and Resource Usage
        └── 12.5.8 — Capstone: Build a Production-Ready GitHub Actions Platform
```

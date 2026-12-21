# Jenkins — Syllabus

**AST-style hierarchical knowledge tree | Beginner → Advanced**

- **Category:** DevOps, Reliability & Testing
- **Sections:** 13
- **Lessons:** 65
- **Sublessons:** 399
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.
- Treat Jenkins as an independent curriculum covering CI/CD foundations, builds, pipeline as code, testing, delivery, distributed builds, security and production administration.

## Complete syllabus tree

```text
Jenkins
│
├── 01. Continuous Integration and Jenkins Foundations
│
│   ├── Lesson 1.1 — Introduction to Software Delivery
│   │   ├── 1.1.1 — Software Development Lifecycle
│   │   ├── 1.1.2 — Source Code, Builds and Executable Artifacts
│   │   ├── 1.1.3 — Development, Testing and Production Environments
│   │   ├── 1.1.4 — Manual Software Delivery Workflows
│   │   ├── 1.1.5 — Challenges of Manual Integration
│   │   └── 1.1.6 — Automated Software Delivery
│   │
│   ├── Lesson 1.2 — Continuous Integration and Continuous Delivery
│   │   ├── 1.2.1 — Continuous Integration (CI)
│   │   ├── 1.2.2 — Continuous Delivery
│   │   ├── 1.2.3 — Continuous Deployment
│   │   ├── 1.2.4 — CI/CD Pipeline Stages
│   │   ├── 1.2.5 — Automated Feedback Loops
│   │   └── 1.2.6 — Differences Between CI, Delivery and Deployment
│   │
│   ├── Lesson 1.3 — Introduction to Jenkins
│   │   ├── 1.3.1 — What Is Jenkins?
│   │   ├── 1.3.2 — Jenkins as an Automation Server
│   │   ├── 1.3.3 — Jobs, Builds and Pipelines
│   │   ├── 1.3.4 — Jenkins Plugin Architecture
│   │   ├── 1.3.5 — Jenkins Integration Ecosystem
│   │   └── 1.3.6 — Jenkins Software Delivery Workflows
│   │
│   ├── Lesson 1.4 — Jenkins System Architecture
│   │   ├── 1.4.1 — Jenkins Controller
│   │   ├── 1.4.2 — Jenkins Agents
│   │   ├── 1.4.3 — Nodes and Executors
│   │   ├── 1.4.4 — Build Queue and Scheduling
│   │   ├── 1.4.5 — Job Configuration and Workspaces
│   │   └── 1.4.6 — Controller-Agent Communication and Build Lifecycle
│   │
│   └── Lesson 1.5 — Software Delivery Prerequisites
│       ├── 1.5.1 — Version Control and Source Repositories
│       ├── 1.5.2 — Branches, Commits and Merge Requests
│       ├── 1.5.3 — Command-Line and Shell Script Basics
│       ├── 1.5.4 — Build Tools and Dependency Management
│       ├── 1.5.5 — Automated Testing Fundamentals
│       └── 1.5.6 — Build Artifacts and Deployment Targets
│
├── 02. Jenkins Installation and Initial Configuration
│
│   ├── Lesson 2.1 — Preparing a Jenkins Environment
│   │   ├── 2.1.1 — Hardware and Software Requirements
│   │   ├── 2.1.2 — Java Runtime and Jenkins Compatibility
│   │   ├── 2.1.3 — Long-Term Support and Weekly Releases
│   │   ├── 2.1.4 — Local and Remote Jenkins Installations
│   │   └── 2.1.5 — Network Ports and Storage Requirements
│   │
│   ├── Lesson 2.2 — Installing Jenkins
│   │   ├── 2.2.1 — Package-Based Installation on Linux
│   │   ├── 2.2.2 — Windows-Based Installation
│   │   ├── 2.2.3 — Running Jenkins with a WAR File
│   │   ├── 2.2.4 — Running Jenkins in a Docker Container
│   │   ├── 2.2.5 — Starting and Stopping Jenkins
│   │   └── 2.2.6 — Verifying Installation and Service Health
│   │
│   ├── Lesson 2.3 — Initial Jenkins Setup
│   │   ├── 2.3.1 — Accessing the Jenkins Web Interface
│   │   ├── 2.3.2 — Initial Administrator Password
│   │   ├── 2.3.3 — Setup Wizard and Initial Plugins
│   │   ├── 2.3.4 — Creating an Administrator Account
│   │   ├── 2.3.5 — Configuring the Jenkins URL
│   │   └── 2.3.6 — Completing Initial Security Configuration
│   │
│   ├── Lesson 2.4 — Navigating the Jenkins Dashboard
│   │   ├── 2.4.1 — Dashboard and Job Overview
│   │   ├── 2.4.2 — Build Status and Build History
│   │   ├── 2.4.3 — Build Queue and Executor Status
│   │   ├── 2.4.4 — Job Configuration Interface
│   │   ├── 2.4.5 — Build Console Output
│   │   └── 2.4.6 — Jenkins Management and System Information
│   │
│   └── Lesson 2.5 — Global Configuration and Tools
│       ├── 2.5.1 — System Configuration
│       ├── 2.5.2 — Global Environment Variables
│       ├── 2.5.3 — JDK Tool Configuration
│       ├── 2.5.4 — Git, Maven and Gradle Tool Configuration
│       ├── 2.5.5 — Automatic and Manual Tool Installation
│       └── 2.5.6 — JENKINS_HOME and Persistent Configuration
│
├── 03. Jenkins Jobs and Build Execution
│
│   ├── Lesson 3.1 — Jenkins Job Types
│   │   ├── 3.1.1 — Freestyle Projects
│   │   ├── 3.1.2 — Pipeline Projects
│   │   ├── 3.1.3 — Multibranch Pipeline Projects
│   │   ├── 3.1.4 — Organization Folders
│   │   ├── 3.1.5 — Plugin-Provided Job Types
│   │   └── 3.1.6 — Selecting an Appropriate Job Type
│   │
│   ├── Lesson 3.2 — Creating Freestyle Build Jobs
│   │   ├── 3.2.1 — Job Creation and Configuration
│   │   ├── 3.2.2 — Configuring Source Code Management
│   │   ├── 3.2.3 — Build Environment Configuration
│   │   ├── 3.2.4 — Executing Shell and Batch Commands
│   │   ├── 3.2.5 — Post-Build Actions
│   │   └── 3.2.6 — Running and Validating a Freestyle Job
│   │
│   ├── Lesson 3.3 — Jenkins Build Lifecycle
│   │   ├── 3.3.1 — Build Requests and Queue Entry
│   │   ├── 3.3.2 — Agent and Executor Assignment
│   │   ├── 3.3.3 — Workspace Allocation and Source Checkout
│   │   ├── 3.3.4 — Build Step Execution
│   │   ├── 3.3.5 — Build Result Classification
│   │   └── 3.3.6 — Build Completion and Resource Release
│   │
│   ├── Lesson 3.4 — Build Parameters and Environment Variables
│   │   ├── 3.4.1 — Parameterized Build Jobs
│   │   ├── 3.4.2 — String and Text Parameters
│   │   ├── 3.4.3 — Boolean and Choice Parameters
│   │   ├── 3.4.4 — Default Parameter Values
│   │   ├── 3.4.5 — Built-In Jenkins Environment Variables
│   │   └── 3.4.6 — Passing Parameters into Build Commands
│   │
│   └── Lesson 3.5 — Build Workspaces and Job Organization
│       ├── 3.5.1 — Workspace Directory Structure
│       ├── 3.5.2 — Build Numbers and Build Identifiers
│       ├── 3.5.3 — Workspace Persistence and Cleanup
│       ├── 3.5.4 — Organizing Jobs with Folders
│       ├── 3.5.5 — Jenkins Views and Job Grouping
│       └── 3.5.6 — Job Naming and Build Retention Policies
│
├── 04. Source Control Integration and Automated Build Triggers
│
│   ├── Lesson 4.1 — Git Fundamentals for Jenkins
│   │   ├── 4.1.1 — Local and Remote Git Repositories
│   │   ├── 4.1.2 — Git Commits and Commit Identifiers
│   │   ├── 4.1.3 — Git Branches and Tags
│   │   ├── 4.1.4 — Cloning and Fetching Repositories
│   │   ├── 4.1.5 — Checking Out Specific Revisions
│   │   └── 4.1.6 — Source Code Reproducibility
│   │
│   ├── Lesson 4.2 — Integrating Git Repositories
│   │   ├── 4.2.1 — Jenkins Git Plugin
│   │   ├── 4.2.2 — Repository URL Configuration
│   │   ├── 4.2.3 — Public and Private Repositories
│   │   ├── 4.2.4 — HTTPS and SSH Repository Authentication
│   │   ├── 4.2.5 — Branch and Refspec Configuration
│   │   └── 4.2.6 — Checkout Strategies and Verification
│   │
│   ├── Lesson 4.3 — Build Scheduling and SCM Polling
│   │   ├── 4.3.1 — Manual Build Triggers
│   │   ├── 4.3.2 — Scheduled Build Triggers
│   │   ├── 4.3.3 — Jenkins Cron Expressions
│   │   ├── 4.3.4 — Load Distribution with Hashed Scheduling
│   │   ├── 4.3.5 — SCM Polling and Change Detection
│   │   └── 4.3.6 — Scheduled Builds Versus Event-Driven Builds
│   │
│   ├── Lesson 4.4 — Webhooks and Event-Driven Builds
│   │   ├── 4.4.1 — What Is a Webhook?
│   │   ├── 4.4.2 — Repository Push Events
│   │   ├── 4.4.3 — GitHub Webhook Integration
│   │   ├── 4.4.4 — GitLab and Bitbucket Event Integration
│   │   ├── 4.4.5 — Webhook Authentication and Validation
│   │   └── 4.4.6 — Diagnosing Webhook Delivery Failures
│   │
│   └── Lesson 4.5 — Job Dependencies and Trigger Chains
│       ├── 4.5.1 — Upstream and Downstream Jobs
│       ├── 4.5.2 — Triggering Builds After Successful Jobs
│       ├── 4.5.3 — Passing Build Parameters Between Jobs
│       ├── 4.5.4 — Managing Build Dependencies
│       ├── 4.5.5 — Preventing Circular Trigger Relationships
│       └── 4.5.6 — Coordinating Multi-Job Build Workflows
│
├── 05. Pipeline as Code and Declarative Pipelines
│
│   ├── Lesson 5.1 — Jenkins Pipeline Foundations
│   │   ├── 5.1.1 — Limitations of Freestyle Build Jobs
│   │   ├── 5.1.2 — Pipeline as Code
│   │   ├── 5.1.3 — Jenkinsfile Structure and Purpose
│   │   ├── 5.1.4 — Pipeline Stages and Steps
│   │   ├── 5.1.5 — Declarative Versus Scripted Pipelines
│   │   └── 5.1.6 — Versioning Pipelines in Source Control
│   │
│   ├── Lesson 5.2 — Declarative Pipeline Syntax
│   │   ├── 5.2.1 — The pipeline Block
│   │   ├── 5.2.2 — The agent Directive
│   │   ├── 5.2.3 — The stages Block
│   │   ├── 5.2.4 — Individual stage Blocks
│   │   ├── 5.2.5 — The steps Block
│   │   └── 5.2.6 — Creating and Executing a Declarative Pipeline
│   │
│   ├── Lesson 5.3 — Pipeline Steps and Build Commands
│   │   ├── 5.3.1 — Printing Messages with echo
│   │   ├── 5.3.2 — Executing Shell Commands with sh
│   │   ├── 5.3.3 — Executing Windows Commands with bat and PowerShell
│   │   ├── 5.3.4 — Source Checkout with checkout and git
│   │   ├── 5.3.5 — Directory and Workspace Operations with dir and ws
│   │   └── 5.3.6 — Generating Pipeline Steps with the Snippet Generator
│   │
│   ├── Lesson 5.4 — Declarative Pipeline Configuration
│   │   ├── 5.4.1 — Environment Variables with environment
│   │   ├── 5.4.2 — Build Inputs with parameters
│   │   ├── 5.4.3 — Tool Selection with tools
│   │   ├── 5.4.4 — Pipeline Settings with options
│   │   ├── 5.4.5 — Pipeline Triggers with triggers
│   │   └── 5.4.6 — Global and Stage-Level Configuration Scope
│   │
│   └── Lesson 5.5 — Post-Build Actions and Pipeline Results
│       ├── 5.5.1 — The post Block
│       ├── 5.5.2 — Successful and Failed Pipeline Conditions
│       ├── 5.5.3 — Unstable and Aborted Pipeline Results
│       ├── 5.5.4 — Always and Changed Conditions
│       ├── 5.5.5 — Cleanup Actions
│       └── 5.5.6 — Recording Results and Sending Notifications
│
├── 06. Groovy and Scripted Pipelines
│
│   ├── Lesson 6.1 — Groovy Fundamentals for Jenkins
│   │   ├── 6.1.1 — What Is Groovy?
│   │   ├── 6.1.2 — Variables and Dynamic Typing
│   │   ├── 6.1.3 — Strings and String Interpolation
│   │   ├── 6.1.4 — Operators and Expressions
│   │   ├── 6.1.5 — Lists and Maps
│   │   └── 6.1.6 — Using Groovy in Jenkinsfiles
│   │
│   ├── Lesson 6.2 — Groovy Control Flow and Functions
│   │   ├── 6.2.1 — Conditional Statements
│   │   ├── 6.2.2 — Iteration and Loops
│   │   ├── 6.2.3 — Methods and Return Values
│   │   ├── 6.2.4 — Closures and Closure Parameters
│   │   ├── 6.2.5 — Collection Processing
│   │   └── 6.2.6 — Exception Handling with try and catch
│   │
│   ├── Lesson 6.3 — Scripted Pipeline Structure
│   │   ├── 6.3.1 — Scripted Pipeline Execution Model
│   │   ├── 6.3.2 — Allocating Execution with node
│   │   ├── 6.3.3 — Defining Stages
│   │   ├── 6.3.4 — Organizing Build Steps Programmatically
│   │   ├── 6.3.5 — Environment Management with withEnv
│   │   └── 6.3.6 — Implementing a Scripted Build Pipeline
│   │
│   ├── Lesson 6.4 — Combining Declarative and Scripted Logic
│   │   ├── 6.4.1 — Declarative Syntax Constraints
│   │   ├── 6.4.2 — The script Block
│   │   ├── 6.4.3 — Reading Parameters with params
│   │   ├── 6.4.4 — Accessing Variables with env
│   │   ├── 6.4.5 — Inspecting Build State with currentBuild
│   │   └── 6.4.6 — Keeping Complex Logic Outside Jenkinsfiles
│   │
│   └── Lesson 6.5 — Jenkins Pipeline Execution Internals
│       ├── 6.5.1 — Pipeline Steps and Groovy Method Calls
│       ├── 6.5.2 — Pipeline Continuation-Passing Style (CPS)
│       ├── 6.5.3 — Pipeline State Serialization
│       ├── 6.5.4 — Pausing and Resuming Pipeline Execution
│       ├── 6.5.5 — Non-Serializable Objects and CPS Limitations
│       └── 6.5.6 — Appropriate Use and Limitations of @NonCPS
│
├── 07. Advanced Pipeline Control and Reusability
│
│   ├── Lesson 7.1 — Conditional Pipeline Execution
│   │   ├── 7.1.1 — Conditional Stages with when
│   │   ├── 7.1.2 — Branch-Based Conditions
│   │   ├── 7.1.3 — Environment-Based Conditions
│   │   ├── 7.1.4 — Change Request and Tag Conditions
│   │   ├── 7.1.5 — Expression-Based Conditions
│   │   └── 7.1.6 — Combining Conditions with allOf, anyOf and not
│   │
│   ├── Lesson 7.2 — Parallel and Matrix Pipelines
│   │   ├── 7.2.1 — Sequential and Parallel Pipeline Execution
│   │   ├── 7.2.2 — Parallel Stage Configuration
│   │   ├── 7.2.3 — Fail-Fast Behavior
│   │   ├── 7.2.4 — Matrix Pipeline Axes and Combinations
│   │   ├── 7.2.5 — Matrix Exclusions and Agent Selection
│   │   └── 7.2.6 — Cross-Platform and Multi-Version Testing
│   │
│   ├── Lesson 7.3 — Pipeline Failure and Execution Control
│   │   ├── 7.3.1 — Pipeline Errors and Exit Status
│   │   ├── 7.3.2 — Retrying Operations with retry
│   │   ├── 7.3.3 — Limiting Execution with timeout
│   │   ├── 7.3.4 — Error Handling with catchError
│   │   ├── 7.3.5 — Handling Unstable Results with warnError
│   │   └── 7.3.6 — Controlling Pipeline Failures and Recovery
│   │
│   ├── Lesson 7.4 — Pipeline Approvals and Resource Coordination
│   │   ├── 7.4.1 — Manual Approval Gates with input
│   │   ├── 7.4.2 — Approval Authorization and Timeouts
│   │   ├── 7.4.3 — Preventing Concurrent Builds
│   │   ├── 7.4.4 — Locking Shared Resources
│   │   ├── 7.4.5 — Preventing Outdated Deployments with milestone
│   │   └── 7.4.6 — Coordinating Environment Access Across Pipelines
│   │
│   └── Lesson 7.5 — Jenkins Shared Libraries
│       ├── 7.5.1 — Reusable Pipeline Components
│       ├── 7.5.2 — Shared Library Repository Structure
│       ├── 7.5.3 — Global Variables and Steps in vars
│       ├── 7.5.4 — Groovy Classes in src
│       ├── 7.5.5 — Static Files in resources
│       ├── 7.5.6 — Loading and Versioning Libraries
│       └── 7.5.7 — Designing Maintainable Shared Pipeline Templates
│
├── 08. Automated Builds, Testing and Artifact Management
│
│   ├── Lesson 8.1 — Build Automation Across Technology Stacks
│   │   ├── 8.1.1 — Build Tool Integration Principles
│   │   ├── 8.1.2 — Java Builds with Maven and Gradle
│   │   ├── 8.1.3 — JavaScript Builds with npm
│   │   ├── 8.1.4 — Python Dependency and Package Builds
│   │   ├── 8.1.5 — .NET Builds with the dotnet CLI
│   │   └── 8.1.6 — Reproducible Builds and Dependency Locking
│   │
│   ├── Lesson 8.2 — Automated Testing in Jenkins
│   │   ├── 8.2.1 — Unit, Integration and End-to-End Tests
│   │   ├── 8.2.2 — Executing Test Suites in Pipelines
│   │   ├── 8.2.3 — Test Exit Codes and Pipeline Results
│   │   ├── 8.2.4 — Publishing JUnit XML Test Reports
│   │   ├── 8.2.5 — Test History and Failure Trends
│   │   └── 8.2.6 — Isolated Test Environments and Test Data
│   │
│   ├── Lesson 8.3 — Code Quality and Security Checks
│   │   ├── 8.3.1 — Static Code Analysis
│   │   ├── 8.3.2 — Linting and Formatting Checks
│   │   ├── 8.3.3 — Code Coverage and Coverage Reports
│   │   ├── 8.3.4 — SonarQube Integration
│   │   ├── 8.3.5 — Dependency Vulnerability and Secret Scanning
│   │   └── 8.3.6 — Quality Gates and Automated Build Policies
│   │
│   ├── Lesson 8.4 — Build Artifacts and Pipeline Data Transfer
│   │   ├── 8.4.1 — Artifact Creation and Identification
│   │   ├── 8.4.2 — Archiving Files with archiveArtifacts
│   │   ├── 8.4.3 — Artifact Fingerprinting
│   │   ├── 8.4.4 — Temporary Stage Data with stash and unstash
│   │   ├── 8.4.5 — Sharing Artifacts Between Jobs
│   │   └── 8.4.6 — Artifact Retention and Storage Trade-Offs
│   │
│   └── Lesson 8.5 — External Artifact Repositories
│       ├── 8.5.1 — Artifact Repository Fundamentals
│       ├── 8.5.2 — Package and Binary Repository Types
│       ├── 8.5.3 — Nexus Repository and Artifactory Integration
│       ├── 8.5.4 — Publishing Versioned Build Artifacts
│       ├── 8.5.5 — Artifact Checksums and Provenance
│       └── 8.5.6 — Immutable Artifacts and Release Promotion
│
├── 09. Continuous Delivery and Deployment Automation
│
│   ├── Lesson 9.1 — Designing Continuous Delivery Pipelines
│   │   ├── 9.1.1 — Build, Test, Package and Deploy Stages
│   │   ├── 9.1.2 — Development, Staging and Production Environments
│   │   ├── 9.1.3 — Build Once and Promote the Same Artifact
│   │   ├── 9.1.4 — Environment-Specific Configuration
│   │   ├── 9.1.5 — Automated and Manual Promotion Gates
│   │   └── 9.1.6 — Designing End-to-End Delivery Workflows
│   │
│   ├── Lesson 9.2 — Server-Based Application Deployment
│   │   ├── 9.2.1 — Remote Deployment Architecture
│   │   ├── 9.2.2 — Secure Deployment with SSH
│   │   ├── 9.2.3 — Transferring Build Artifacts
│   │   ├── 9.2.4 — Running Remote Deployment Commands
│   │   ├── 9.2.5 — Starting and Updating Application Services
│   │   └── 9.2.6 — Deployment Verification and Smoke Testing
│   │
│   ├── Lesson 9.3 — Docker Image Build and Delivery
│   │   ├── 9.3.1 — Container Images and Dockerfiles
│   │   ├── 9.3.2 — Building Container Images in Jenkins
│   │   ├── 9.3.3 — Image Tags and Immutable Image Digests
│   │   ├── 9.3.4 — Container Registry Authentication
│   │   ├── 9.3.5 — Image Scanning and Publishing
│   │   └── 9.3.6 — Deploying Versioned Container Images
│   │
│   ├── Lesson 9.4 — Kubernetes and Cloud Deployments
│   │   ├── 9.4.1 — Kubernetes Deployment Fundamentals
│   │   ├── 9.4.2 — Kubernetes Manifests and Configuration
│   │   ├── 9.4.3 — Cluster Authentication and Deployment Permissions
│   │   ├── 9.4.4 — Deployment Automation with kubectl
│   │   ├── 9.4.5 — Helm-Based Application Delivery
│   │   ├── 9.4.6 — Cloud Deployment CLI Integration
│   │   └── 9.4.7 — Rollout Monitoring and Deployment Verification
│   │
│   └── Lesson 9.5 — Release Strategies and Rollback
│       ├── 9.5.1 — Release Versioning and Git Tags
│       ├── 9.5.2 — Recreate and Rolling Deployments
│       ├── 9.5.3 — Blue-Green Deployments
│       ├── 9.5.4 — Canary Releases and Progressive Delivery
│       ├── 9.5.5 — Deployment Health Checks and Acceptance Criteria
│       ├── 9.5.6 — Automated and Manual Rollback Strategies
│       └── 9.5.7 — Database Migration Compatibility and Recovery
│
├── 10. Multibranch Pipelines and Repository Workflows
│
│   ├── Lesson 10.1 — Branch-Aware CI/CD Workflows
│   │   ├── 10.1.1 — Branching Strategies and Integration Workflows
│   │   ├── 10.1.2 — Feature Branch Builds
│   │   ├── 10.1.3 — Main Branch Integration Builds
│   │   ├── 10.1.4 — Release Branch and Tag-Based Builds
│   │   ├── 10.1.5 — Trunk-Based Development and GitFlow
│   │   └── 10.1.6 — Mapping Git Events to Pipeline Behavior
│   │
│   ├── Lesson 10.2 — Multibranch Pipeline Configuration
│   │   ├── 10.2.1 — Multibranch Pipeline Architecture
│   │   ├── 10.2.2 — Branch Source Configuration
│   │   ├── 10.2.3 — Automatic Branch Discovery
│   │   ├── 10.2.4 — Jenkinsfile Discovery Per Branch
│   │   ├── 10.2.5 — Repository Scanning and Branch Indexing
│   │   └── 10.2.6 — Orphaned Branch Handling and Cleanup
│   │
│   ├── Lesson 10.3 — Pull Request and Merge Request Validation
│   │   ├── 10.3.1 — Pull Request Build Workflows
│   │   ├── 10.3.2 — Source Branch and Target Branch Validation
│   │   ├── 10.3.3 — Head Revision and Merge Revision Builds
│   │   ├── 10.3.4 — Reporting Commit and Pull Request Status
│   │   ├── 10.3.5 — Required Checks and Branch Protection
│   │   └── 10.3.6 — Safely Handling Untrusted Fork Contributions
│   │
│   ├── Lesson 10.4 — Organization Folders and Repository Scaling
│   │   ├── 10.4.1 — Organization Folder Architecture
│   │   ├── 10.4.2 — Automatic Repository Discovery
│   │   ├── 10.4.3 — Repository Filtering and Naming Conventions
│   │   ├── 10.4.4 — Organization-Level Pipeline Configuration
│   │   ├── 10.4.5 — Shared Library Adoption Across Repositories
│   │   └── 10.4.6 — Managing Large Multi-Repository CI Environments
│   │
│   └── Lesson 10.5 — Multi-Project and Monorepo Pipelines
│       ├── 10.5.1 — Monorepo and Multi-Repository Architectures
│       ├── 10.5.2 — Changed File and Directory Detection
│       ├── 10.5.3 — Selective Component Builds
│       ├── 10.5.4 — Shared Dependency Build Coordination
│       ├── 10.5.5 — Independent Service Release Pipelines
│       └── 10.5.6 — Coordinating Cross-Repository Integration Tests
│
├── 11. Distributed Builds and Dynamic Build Infrastructure
│
│   ├── Lesson 11.1 — Jenkins Distributed Build Architecture
│   │   ├── 11.1.1 — Controller and Agent Responsibilities
│   │   ├── 11.1.2 — Permanent and Ephemeral Agents
│   │   ├── 11.1.3 — Node Labels and Agent Selection
│   │   ├── 11.1.4 — Executor Capacity and Build Scheduling
│   │   ├── 11.1.5 — Agent Workspaces and Tool Availability
│   │   └── 11.1.6 — Isolating Build Execution from the Controller
│   │
│   ├── Lesson 11.2 — Configuring Jenkins Agents
│   │   ├── 11.2.1 — Creating and Configuring Agent Nodes
│   │   ├── 11.2.2 — Remote Agent Launching with SSH
│   │   ├── 11.2.3 — Inbound Agent Connections
│   │   ├── 11.2.4 — Agent Communication with WebSocket
│   │   ├── 11.2.5 — Jenkins Remoting and Agent Connectivity
│   │   └── 11.2.6 — Diagnosing Offline and Disconnected Agents
│   │
│   ├── Lesson 11.3 — Docker-Based Build Agents
│   │   ├── 11.3.1 — Containerized Build Environments
│   │   ├── 11.3.2 — Docker Agent Configuration in Pipelines
│   │   ├── 11.3.3 — Custom Build Images from Dockerfiles
│   │   ├── 11.3.4 — Container Workspace and Volume Management
│   │   ├── 11.3.5 — Dependency Caching Across Container Builds
│   │   └── 11.3.6 — Container Isolation and Docker Access Risks
│   │
│   ├── Lesson 11.4 — Dynamic Kubernetes Build Agents
│   │   ├── 11.4.1 — Jenkins Kubernetes Plugin
│   │   ├── 11.4.2 — Kubernetes Cloud Configuration
│   │   ├── 11.4.3 — Agent Pod Templates
│   │   ├── 11.4.4 — Multi-Container Build Pods
│   │   ├── 11.4.5 — Dynamic Agent Provisioning and Lifecycle
│   │   ├── 11.4.6 — Pod Resource Requests and Limits
│   │   └── 11.4.7 — Workspace Volumes and Agent Pod Cleanup
│   │
│   └── Lesson 11.5 — Build Scalability and Resource Optimization
│       ├── 11.5.1 — Build Queue Bottlenecks
│       ├── 11.5.2 — Agent Capacity Planning
│       ├── 11.5.3 — Cloud-Based Agent Provisioning
│       ├── 11.5.4 — Parallelism and Resource Contention
│       ├── 11.5.5 — Build Caching and Workspace Optimization
│       └── 11.5.6 — Balancing Build Throughput, Reliability and Cost
│
├── 12. Jenkins Security and Credential Management
│
│   ├── Lesson 12.1 — Authentication and Authorization
│   │   ├── 12.1.1 — Jenkins Security Architecture
│   │   ├── 12.1.2 — Security Realms and User Authentication
│   │   ├── 12.1.3 — Local Jenkins User Management
│   │   ├── 12.1.4 — LDAP and Single Sign-On Integration
│   │   ├── 12.1.5 — Matrix-Based Authorization
│   │   └── 12.1.6 — Role-Based Access and Folder-Level Permissions
│   │
│   ├── Lesson 12.2 — Jenkins Credentials Management
│   │   ├── 12.2.1 — Credentials Store Architecture
│   │   ├── 12.2.2 — Credential IDs, Domains and Scopes
│   │   ├── 12.2.3 — Username and Password Credentials
│   │   ├── 12.2.4 — Secret Text and Secret File Credentials
│   │   ├── 12.2.5 — SSH Private Keys and Certificates
│   │   └── 12.2.6 — Credential Access Control and Rotation
│   │
│   ├── Lesson 12.3 — Secure Credential Usage in Pipelines
│   │   ├── 12.3.1 — Credentials Binding Plugin
│   │   ├── 12.3.2 — Declarative credentials Helper
│   │   ├── 12.3.3 — Scoped Credentials with withCredentials
│   │   ├── 12.3.4 — Secret Masking and Its Limitations
│   │   ├── 12.3.5 — Preventing Secret Exposure Through Interpolation
│   │   └── 12.3.6 — External Secret Manager Integration
│   │
│   ├── Lesson 12.4 — Pipeline and Build Environment Security
│   │   ├── 12.4.1 — Groovy Sandbox and Script Approval
│   │   ├── 12.4.2 — Trusted and Untrusted Shared Libraries
│   │   ├── 12.4.3 — Preventing Script Injection from Build Inputs
│   │   ├── 12.4.4 — Isolating Untrusted Build Workloads
│   │   ├── 12.4.5 — Least-Privilege Agent and Deployment Permissions
│   │   ├── 12.4.6 — Software Supply Chain and Artifact Security
│   │   └── 12.4.7 — Software Bills of Materials and Artifact Signing
│   │
│   └── Lesson 12.5 — Production Jenkins Hardening
│       ├── 12.5.1 — HTTPS and Reverse Proxy Configuration
│       ├── 12.5.2 — Cross-Site Request Forgery Protection
│       ├── 12.5.3 — API Token and Webhook Security
│       ├── 12.5.4 — Plugin Vulnerability and Security Updates
│       ├── 12.5.5 — Controller Filesystem and Network Restrictions
│       └── 12.5.6 — Security Auditing and Access Reviews
│
└── 13. Jenkins Administration and Production Engineering

    ├── Lesson 13.1 — Plugin Management and Jenkins Maintenance
    │   ├── 13.1.1 — Plugin Installation and Update Centers
    │   ├── 13.1.2 — Plugin Dependencies and Compatibility
    │   ├── 13.1.3 — Plugin Version Management
    │   ├── 13.1.4 — Jenkins Core and Plugin Upgrade Planning
    │   ├── 13.1.5 — Safe Restart and Maintenance Windows
    │   └── 13.1.6 — Upgrade Verification and Recovery
    │
    ├── Lesson 13.2 — Configuration as Code and Jenkins Automation
    │   ├── 13.2.1 — Manual Configuration Versus Configuration as Code
    │   ├── 13.2.2 — YAML Configuration Fundamentals
    │   ├── 13.2.3 — Jenkins Configuration as Code (JCasC)
    │   ├── 13.2.4 — Managing Configuration and Secrets Separately
    │   ├── 13.2.5 — Automated Job Creation with Job DSL
    │   ├── 13.2.6 — Jenkins REST API and CLI
    │   └── 13.2.7 — Reproducible Jenkins Controller Provisioning
    │
    ├── Lesson 13.3 — Monitoring and Troubleshooting Jenkins
    │   ├── 13.3.1 — Jenkins System Logs and Build Logs
    │   ├── 13.3.2 — Pipeline Visualization and Stage Diagnostics
    │   ├── 13.3.3 — Monitoring CPU, Memory and Disk Usage
    │   ├── 13.3.4 — Build Queue, Executor and Agent Metrics
    │   ├── 13.3.5 — Monitoring Integration with Prometheus
    │   ├── 13.3.6 — Diagnosing Stalled and Failed Pipelines
    │   └── 13.3.7 — Controller Performance and Pipeline Durability
    │
    ├── Lesson 13.4 — Backup, Recovery and Operational Reliability
    │   ├── 13.4.1 — Jenkins Persistent State and JENKINS_HOME
    │   ├── 13.4.2 — Backing Up Jobs, Configuration and Build Metadata
    │   ├── 13.4.3 — Protecting Credentials and Encryption Keys
    │   ├── 13.4.4 — Restoring a Jenkins Controller
    │   ├── 13.4.5 — Jenkins Migration and Disaster Recovery
    │   ├── 13.4.6 — Availability Limitations and Controller Failure
    │   └── 13.4.7 — Recovery Testing and Operational Runbooks
    │
    └── Lesson 13.5 — End-to-End Jenkins Engineering Projects
        ├── 13.5.1 — Build a Source-Controlled CI Pipeline
        ├── 13.5.2 — Build an Automated Testing and Quality Gate Pipeline
        ├── 13.5.3 — Build and Publish Docker Images
        ├── 13.5.4 — Deploy an Application Through Multiple Environments
        ├── 13.5.5 — Build Reusable Pipelines with Shared Libraries
        ├── 13.5.6 — Configure Dynamic Kubernetes Build Agents
        ├── 13.5.7 — Provision a Secure Jenkins Controller with JCasC
        └── 13.5.8 — Capstone: Build a Production-Ready CI/CD Platform
```

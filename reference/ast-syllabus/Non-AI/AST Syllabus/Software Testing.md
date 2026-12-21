# Software Testing — Syllabus

**AST-style hierarchical knowledge tree | Beginner → Advanced**

- **Category:** DevOps, Reliability & Testing
- **Sections:** 19
- **Lessons:** 95
- **Sublessons:** 575
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.
- Treat Software Testing as an independent curriculum covering testing foundations, test design, functional and non-functional testing, automation, CI/CD, specialized testing and production quality engineering.

## Complete syllabus tree

```text
Software Testing
│
├── 01. Software Testing and Quality Foundations
│
│   ├── Lesson 1.1 — Introduction to Software Testing
│   │   ├── 1.1.1 — What Is Software Testing?
│   │   ├── 1.1.2 — Why Software Testing Is Necessary
│   │   ├── 1.1.3 — Expected and Actual Software Behavior
│   │   ├── 1.1.4 — Errors, Defects and Failures
│   │   ├── 1.1.5 — Testing and Debugging
│   │   └── 1.1.6 — Benefits and Limitations of Testing
│   │
│   ├── Lesson 1.2 — Software Quality Fundamentals
│   │   ├── 1.2.1 — What Is Software Quality?
│   │   ├── 1.2.2 — Functional Suitability
│   │   ├── 1.2.3 — Reliability and Performance Efficiency
│   │   ├── 1.2.4 — Usability, Accessibility and Compatibility
│   │   ├── 1.2.5 — Security and Maintainability
│   │   └── 1.2.6 — Measuring Quality Against User Expectations
│   │
│   ├── Lesson 1.3 — Quality Assurance and Quality Control
│   │   ├── 1.3.1 — Quality Assurance (QA)
│   │   ├── 1.3.2 — Quality Control (QC)
│   │   ├── 1.3.3 — Verification and Validation
│   │   ├── 1.3.4 — Process-Oriented and Product-Oriented Quality
│   │   ├── 1.3.5 — Defect Prevention and Defect Detection
│   │   └── 1.3.6 — Responsibilities of Testing and Quality Engineers
│   │
│   ├── Lesson 1.4 — Fundamental Testing Principles
│   │   ├── 1.4.1 — Testing Shows the Presence of Defects
│   │   ├── 1.4.2 — Exhaustive Testing Is Impossible
│   │   ├── 1.4.3 — Early Testing and Defect Prevention
│   │   ├── 1.4.4 — Defect Clustering
│   │   ├── 1.4.5 — Tests Losing Their Effectiveness
│   │   ├── 1.4.6 — Context-Dependent Testing
│   │   └── 1.4.7 — Absence-of-Defects Fallacy
│   │
│   └── Lesson 1.5 — Testing Classification and Terminology
│       ├── 1.5.1 — Functional and Non-Functional Testing
│       ├── 1.5.2 — Static and Dynamic Testing
│       ├── 1.5.3 — Manual and Automated Testing
│       ├── 1.5.4 — Black-Box, White-Box and Gray-Box Testing
│       ├── 1.5.5 — Positive and Negative Testing
│       └── 1.5.6 — Test Levels Versus Test Types
│
├── 02. Software Development Lifecycle and Testing Processes
│
│   ├── Lesson 2.1 — Software Development Lifecycle
│   │   ├── 2.1.1 — Requirements and Planning
│   │   ├── 2.1.2 — Software Design and Implementation
│   │   ├── 2.1.3 — Testing and Deployment
│   │   ├── 2.1.4 — Maintenance and Software Evolution
│   │   ├── 2.1.5 — Waterfall and V-Model Development
│   │   └── 2.1.6 — Iterative and Incremental Development
│   │
│   ├── Lesson 2.2 — Software Testing Lifecycle
│   │   ├── 2.2.1 — Requirement Analysis
│   │   ├── 2.2.2 — Test Planning
│   │   ├── 2.2.3 — Test Analysis and Design
│   │   ├── 2.2.4 — Test Implementation and Environment Setup
│   │   ├── 2.2.5 — Test Execution and Defect Reporting
│   │   └── 2.2.6 — Test Completion and Evaluation
│   │
│   ├── Lesson 2.3 — Requirements Analysis for Testing
│   │   ├── 2.3.1 — Business and Functional Requirements
│   │   ├── 2.3.2 — Non-Functional Requirements
│   │   ├── 2.3.3 — User Stories and Acceptance Criteria
│   │   ├── 2.3.4 — Identifying Ambiguous and Missing Requirements
│   │   ├── 2.3.5 — Requirement Testability
│   │   └── 2.3.6 — Requirements Traceability
│   │
│   ├── Lesson 2.4 — Agile Testing
│   │   ├── 2.4.1 — Agile Development Principles
│   │   ├── 2.4.2 — Scrum Roles, Events and Iterations
│   │   ├── 2.4.3 — Testing Within a Sprint
│   │   ├── 2.4.4 — Agile Testing Quadrants
│   │   ├── 2.4.5 — Definition of Ready and Definition of Done
│   │   └── 2.4.6 — Continuous Collaboration and Feedback
│   │
│   └── Lesson 2.5 — Shift-Left and Shift-Right Testing
│       ├── 2.5.1 — Testing During Requirements and Design
│       ├── 2.5.2 — Early Automated Quality Checks
│       ├── 2.5.3 — Continuous Testing in DevOps
│       ├── 2.5.4 — Production Validation and Shift-Right Testing
│       ├── 2.5.5 — Feedback from Production Defects
│       └── 2.5.6 — Building Quality Across the Software Lifecycle
│
├── 03. Black-Box Test Design Techniques
│
│   ├── Lesson 3.1 — Test Conditions, Scenarios and Cases
│   │   ├── 3.1.1 — Identifying Test Conditions
│   │   ├── 3.1.2 — Test Scenarios and Test Objectives
│   │   ├── 3.1.3 — Test Case Preconditions
│   │   ├── 3.1.4 — Test Inputs and Execution Steps
│   │   ├── 3.1.5 — Expected Results and Test Oracles
│   │   └── 3.1.6 — Designing Effective Test Cases
│   │
│   ├── Lesson 3.2 — Equivalence Partitioning
│   │   ├── 3.2.1 — Input Domains and Validity Rules
│   │   ├── 3.2.2 — Valid Equivalence Partitions
│   │   ├── 3.2.3 — Invalid Equivalence Partitions
│   │   ├── 3.2.4 — Selecting Representative Input Values
│   │   ├── 3.2.5 — Equivalence Partition Coverage
│   │   └── 3.2.6 — Multi-Input Partitioning Limitations
│   │
│   ├── Lesson 3.3 — Boundary Value Analysis
│   │   ├── 3.3.1 — Input Ranges and Boundary Conditions
│   │   ├── 3.3.2 — Minimum and Maximum Accepted Values
│   │   ├── 3.3.3 — Values Immediately Inside and Outside Boundaries
│   │   ├── 3.3.4 — Two-Value Boundary Analysis
│   │   ├── 3.3.5 — Three-Value Boundary Analysis
│   │   └── 3.3.6 — Boundary Coverage and Off-by-One Defects
│   │
│   ├── Lesson 3.4 — Decision Table Testing
│   │   ├── 3.4.1 — Conditions and Business Rules
│   │   ├── 3.4.2 — Actions and Expected Outcomes
│   │   ├── 3.4.3 — Constructing Decision Tables
│   │   ├── 3.4.4 — Identifying Feasible Rule Combinations
│   │   ├── 3.4.5 — Simplifying Decision Tables
│   │   └── 3.4.6 — Generating Test Cases from Decision Rules
│   │
│   └── Lesson 3.5 — State Transition and Combinatorial Testing
│       ├── 3.5.1 — States, Events and Transitions
│       ├── 3.5.2 — State Transition Diagrams and Tables
│       ├── 3.5.3 — Valid and Invalid State Transitions
│       ├── 3.5.4 — State and Transition Coverage
│       ├── 3.5.5 — Combinatorial Input Explosion
│       └── 3.5.6 — Pairwise and Higher-Order Combination Testing
│
├── 04. White-Box, Static and Advanced Test Design
│
│   ├── Lesson 4.1 — White-Box Testing Fundamentals
│   │   ├── 4.1.1 — Internal Program Structure
│   │   ├── 4.1.2 — Statements, Conditions and Decisions
│   │   ├── 4.1.3 — Control Flow Graphs
│   │   ├── 4.1.4 — Execution Paths
│   │   ├── 4.1.5 — Structural Test Design
│   │   └── 4.1.6 — White-Box Versus Black-Box Coverage
│   │
│   ├── Lesson 4.2 — Code Coverage and Structural Measurements
│   │   ├── 4.2.1 — Statement Coverage
│   │   ├── 4.2.2 — Branch Coverage
│   │   ├── 4.2.3 — Condition Coverage
│   │   ├── 4.2.4 — Modified Condition/Decision Coverage
│   │   ├── 4.2.5 — Path Coverage and Cyclomatic Complexity
│   │   └── 4.2.6 — Coverage Measurement Limitations
│   │
│   ├── Lesson 4.3 — Static Testing and Software Reviews
│   │   ├── 4.3.1 — Testing Without Executing Software
│   │   ├── 4.3.2 — Informal Reviews
│   │   ├── 4.3.3 — Walkthroughs and Technical Reviews
│   │   ├── 4.3.4 — Formal Inspections
│   │   ├── 4.3.5 — Static Code Analysis
│   │   └── 4.3.6 — Detecting Defects in Requirements, Design and Code
│   │
│   ├── Lesson 4.4 — Experience-Based Testing Techniques
│   │   ├── 4.4.1 — Error Guessing
│   │   ├── 4.4.2 — Defect Taxonomies
│   │   ├── 4.4.3 — Checklist-Based Testing
│   │   ├── 4.4.4 — Risk-Based Test Design
│   │   ├── 4.4.5 — Heuristic Test Design
│   │   └── 4.4.6 — Combining Experience-Based and Systematic Techniques
│   │
│   └── Lesson 4.5 — Advanced Input and Behavioral Test Design
│       ├── 4.5.1 — Property-Based Testing Fundamentals
│       ├── 4.5.2 — Model-Based Testing
│       ├── 4.5.3 — Use Case and Scenario-Based Testing
│       ├── 4.5.4 — Metamorphic Testing
│       ├── 4.5.5 — Mutation Testing and Test Suite Effectiveness
│       └── 4.5.6 — Selecting Test Design Techniques by Risk
│
├── 05. Test Levels and Functional Testing Types
│
│   ├── Lesson 5.1 — Unit and Component Testing
│   │   ├── 5.1.1 — Units and Independently Testable Components
│   │   ├── 5.1.2 — Testing Functions and Methods
│   │   ├── 5.1.3 — Testing Classes and Module Behavior
│   │   ├── 5.1.4 — Isolating Dependencies
│   │   ├── 5.1.5 — Arrange-Act-Assert Pattern
│   │   └── 5.1.6 — Characteristics of Effective Unit Tests
│   │
│   ├── Lesson 5.2 — Integration Testing
│   │   ├── 5.2.1 — Component and System Integration
│   │   ├── 5.2.2 — Interface and Interaction Testing
│   │   ├── 5.2.3 — Top-Down Integration
│   │   ├── 5.2.4 — Bottom-Up Integration
│   │   ├── 5.2.5 — Incremental and Big-Bang Integration
│   │   └── 5.2.6 — Detecting Integration and Data Flow Defects
│   │
│   ├── Lesson 5.3 — System and End-to-End Testing
│   │   ├── 5.3.1 — Complete System Behavior
│   │   ├── 5.3.2 — Functional System Requirements
│   │   ├── 5.3.3 — End-to-End User Journeys
│   │   ├── 5.3.4 — Cross-System Business Workflows
│   │   ├── 5.3.5 — System-Level Error Handling
│   │   └── 5.3.6 — System Testing Scope and Limitations
│   │
│   ├── Lesson 5.4 — Acceptance Testing
│   │   ├── 5.4.1 — Business Acceptance Criteria
│   │   ├── 5.4.2 — User Acceptance Testing (UAT)
│   │   ├── 5.4.3 — Operational Acceptance Testing
│   │   ├── 5.4.4 — Contractual and Regulatory Acceptance
│   │   ├── 5.4.5 — Alpha and Beta Testing
│   │   └── 5.4.6 — Acceptance Evidence and Release Sign-Off
│   │
│   └── Lesson 5.5 — Smoke, Sanity and Regression Testing
│       ├── 5.5.1 — Build Verification and Smoke Testing
│       ├── 5.5.2 — Focused Sanity Testing
│       ├── 5.5.3 — Confirmation Testing and Defect Retesting
│       ├── 5.5.4 — Regression Testing
│       ├── 5.5.5 — Change Impact Analysis
│       └── 5.5.6 — Selecting and Prioritizing Regression Tests
│
├── 06. Test Planning, Environments and Test Data
│
│   ├── Lesson 6.1 — Test Strategy and Risk-Based Planning
│   │   ├── 6.1.1 — Test Strategy Versus Test Plan
│   │   ├── 6.1.2 — Defining Test Objectives and Scope
│   │   ├── 6.1.3 — Product and Project Risks
│   │   ├── 6.1.4 — Risk Probability and Impact Assessment
│   │   ├── 6.1.5 — Test Prioritization and Coverage
│   │   └── 6.1.6 — Selecting Test Levels, Types and Techniques
│   │
│   ├── Lesson 6.2 — Test Planning and Estimation
│   │   ├── 6.2.1 — Test Plan Components
│   │   ├── 6.2.2 — Test Effort and Resource Estimation
│   │   ├── 6.2.3 — Test Scheduling and Dependencies
│   │   ├── 6.2.4 — Entry and Exit Criteria
│   │   ├── 6.2.5 — Suspension and Resumption Criteria
│   │   └── 6.2.6 — Test Deliverables and Responsibilities
│   │
│   ├── Lesson 6.3 — Test Documentation and Traceability
│   │   ├── 6.3.1 — Test Conditions and Test Case Specifications
│   │   ├── 6.3.2 — Test Procedures and Test Scripts
│   │   ├── 6.3.3 — Test Suites and Test Execution Sets
│   │   ├── 6.3.4 — Requirements Traceability Matrix
│   │   ├── 6.3.5 — Test Case Versioning and Maintenance
│   │   └── 6.3.6 — Test Management Tools and Repositories
│   │
│   ├── Lesson 6.4 — Test Environment Management
│   │   ├── 6.4.1 — Development, Testing and Staging Environments
│   │   ├── 6.4.2 — Production-Like Configuration
│   │   ├── 6.4.3 — Environment Provisioning and Dependency Setup
│   │   ├── 6.4.4 — Containers and Disposable Test Environments
│   │   ├── 6.4.5 — Environment Isolation and Configuration Drift
│   │   └── 6.4.6 — Environment Readiness and Health Checks
│   │
│   └── Lesson 6.5 — Test Data Management
│       ├── 6.5.1 — Valid, Invalid and Boundary Test Data
│       ├── 6.5.2 — Synthetic Test Data Generation
│       ├── 6.5.3 — Test Fixtures and Data Factories
│       ├── 6.5.4 — Data Masking and Privacy Protection
│       ├── 6.5.5 — Data Seeding, Reset and Cleanup
│       └── 6.5.6 — Repeatable and Isolated Test Data Sets
│
├── 07. Manual Testing, Exploratory Testing and Defect Management
│
│   ├── Lesson 7.1 — Manual Test Execution
│   │   ├── 7.1.1 — Preparing Test Cases for Execution
│   │   ├── 7.1.2 — Verifying Preconditions and Test Data
│   │   ├── 7.1.3 — Executing Test Steps
│   │   ├── 7.1.4 — Comparing Expected and Actual Results
│   │   ├── 7.1.5 — Recording Passed, Failed and Blocked Tests
│   │   └── 7.1.6 — Capturing Test Execution Evidence
│   │
│   ├── Lesson 7.2 — Exploratory Testing
│   │   ├── 7.2.1 — Simultaneous Learning and Test Design
│   │   ├── 7.2.2 — Exploratory Testing Charters
│   │   ├── 7.2.3 — Session-Based Test Management
│   │   ├── 7.2.4 — Time-Boxed Exploration
│   │   ├── 7.2.5 — Recording Observations and Test Coverage
│   │   └── 7.2.6 — Combining Scripted and Exploratory Testing
│   │
│   ├── Lesson 7.3 — Defect Reporting and Classification
│   │   ├── 7.3.1 — Identifying and Reproducing Defects
│   │   ├── 7.3.2 — Writing Effective Defect Titles
│   │   ├── 7.3.3 — Reproduction Steps and Environment Details
│   │   ├── 7.3.4 — Expected Behavior and Actual Behavior
│   │   ├── 7.3.5 — Defect Severity and Priority
│   │   └── 7.3.6 — Screenshots, Logs and Diagnostic Evidence
│   │
│   ├── Lesson 7.4 — Defect Lifecycle and Triage
│   │   ├── 7.4.1 — Defect Creation and Assignment
│   │   ├── 7.4.2 — Defect Investigation and Resolution
│   │   ├── 7.4.3 — Defect Triage and Prioritization
│   │   ├── 7.4.4 — Duplicate, Deferred and Rejected Defects
│   │   ├── 7.4.5 — Confirmation Testing and Defect Reopening
│   │   └── 7.4.6 — Defect Closure and Regression Coverage
│   │
│   └── Lesson 7.5 — Practical Manual Testing Workflows
│       ├── 7.5.1 — Testing Registration and Login Workflows
│       ├── 7.5.2 — Testing Search, Filtering and Sorting
│       ├── 7.5.3 — Testing Shopping Cart and Checkout Workflows
│       ├── 7.5.4 — Testing File Upload and Download
│       ├── 7.5.5 — Testing Error Messages and Invalid Inputs
│       └── 7.5.6 — Building a Complete Manual Regression Suite
│
├── 08. API Testing and Service Interface Validation
│
│   ├── Lesson 8.1 — API and HTTP Fundamentals
│   │   ├── 8.1.1 — Clients, Servers and APIs
│   │   ├── 8.1.2 — HTTP Request and Response Structure
│   │   ├── 8.1.3 — HTTP Methods and Status Codes
│   │   ├── 8.1.4 — Headers, Query Parameters and Path Parameters
│   │   ├── 8.1.5 — JSON and XML Request Bodies
│   │   └── 8.1.6 — API Authentication and Session Fundamentals
│   │
│   ├── Lesson 8.2 — REST API Functional Testing
│   │   ├── 8.2.1 — Testing Resource Creation and Retrieval
│   │   ├── 8.2.2 — Testing Update and Delete Operations
│   │   ├── 8.2.3 — Response Status and Content Validation
│   │   ├── 8.2.4 — Request Input and Schema Validation
│   │   ├── 8.2.5 — Negative Testing and Error Responses
│   │   └── 8.2.6 — Pagination, Filtering and Sorting
│   │
│   ├── Lesson 8.3 — API Testing with Postman
│   │   ├── 8.3.1 — Creating and Executing API Requests
│   │   ├── 8.3.2 — Collections and Request Organization
│   │   ├── 8.3.3 — Environment and Collection Variables
│   │   ├── 8.3.4 — Authentication Configuration
│   │   ├── 8.3.5 — Pre-Request Scripts and Response Assertions
│   │   └── 8.3.6 — Collection Execution with Newman or Postman CLI
│   │
│   ├── Lesson 8.4 — Automated API Testing
│   │   ├── 8.4.1 — HTTP Clients and Programmatic Requests
│   │   ├── 8.4.2 — API Tests with Python Requests and pytest
│   │   ├── 8.4.3 — API Tests with REST Assured
│   │   ├── 8.4.4 — API Tests with JavaScript and TypeScript
│   │   ├── 8.4.5 — Chained Requests and Test Data Setup
│   │   └── 8.4.6 — Reusable API Test Clients and Assertions
│   │
│   └── Lesson 8.5 — API Contracts and Alternative Interface Types
│       ├── 8.5.1 — OpenAPI Specifications
│       ├── 8.5.2 — JSON Schema and Contract Validation
│       ├── 8.5.3 — API Versioning and Backward Compatibility
│       ├── 8.5.4 — GraphQL Queries, Mutations and Error Validation
│       ├── 8.5.5 — SOAP and XML-Based Service Testing
│       └── 8.5.6 — gRPC and Protocol-Based Interface Testing
│
├── 09. Database and Data Validation Testing
│
│   ├── Lesson 9.1 — Database Fundamentals for Testers
│   │   ├── 9.1.1 — Databases, Tables and Records
│   │   ├── 9.1.2 — Primary and Foreign Keys
│   │   ├── 9.1.3 — Relational and Non-Relational Databases
│   │   ├── 9.1.4 — Data Types and Constraints
│   │   ├── 9.1.5 — SQL Queries for Test Verification
│   │   └── 9.1.6 — Connecting Application Behavior to Stored Data
│   │
│   ├── Lesson 9.2 — Database Functional Testing
│   │   ├── 9.2.1 — CRUD Operation Verification
│   │   ├── 9.2.2 — Primary Key and Uniqueness Validation
│   │   ├── 9.2.3 — Referential Integrity Testing
│   │   ├── 9.2.4 — Nullability and Default Value Testing
│   │   ├── 9.2.5 — Stored Procedures, Functions and Triggers
│   │   └── 9.2.6 — Application and Database State Consistency
│   │
│   ├── Lesson 9.3 — Transaction and Concurrency Testing
│   │   ├── 9.3.1 — ACID Transaction Properties
│   │   ├── 9.3.2 — Commit and Rollback Verification
│   │   ├── 9.3.3 — Transaction Isolation Levels
│   │   ├── 9.3.4 — Dirty Reads, Lost Updates and Isolation Anomalies
│   │   ├── 9.3.5 — Locking and Deadlock Testing
│   │   └── 9.3.6 — Concurrent Data Modification Scenarios
│   │
│   ├── Lesson 9.4 — Data Migration and ETL Testing
│   │   ├── 9.4.1 — Extract, Transform and Load Workflows
│   │   ├── 9.4.2 — Source-to-Target Mapping Validation
│   │   ├── 9.4.3 — Record Count and Completeness Checks
│   │   ├── 9.4.4 — Data Transformation and Business Rule Validation
│   │   ├── 9.4.5 — Duplicate, Missing and Inconsistent Records
│   │   └── 9.4.6 — Reconciliation and Migration Rollback Testing
│   │
│   └── Lesson 9.5 — Automated Database and Data Quality Testing
│       ├── 9.5.1 — Database Test Fixtures and Seed Data
│       ├── 9.5.2 — Programmatic SQL Assertions
│       ├── 9.5.3 — Schema and Migration Testing
│       ├── 9.5.4 — Data Quality Rules and Constraints
│       ├── 9.5.5 — Automated Data Validation with Great Expectations
│       └── 9.5.6 — Database Test Isolation and Repeatability
│
├── 10. Web Application and Browser Testing
│
│   ├── Lesson 10.1 — Web Application Architecture for Testers
│   │   ├── 10.1.1 — Browsers and Web Servers
│   │   ├── 10.1.2 — HTML, CSS and JavaScript
│   │   ├── 10.1.3 — Document Object Model (DOM)
│   │   ├── 10.1.4 — Client-Side and Server-Side Rendering
│   │   ├── 10.1.5 — Cookies, Sessions and Browser Storage
│   │   └── 10.1.6 — Browser Network and Developer Tools
│   │
│   ├── Lesson 10.2 — User Interface Functional Testing
│   │   ├── 10.2.1 — Forms and Input Fields
│   │   ├── 10.2.2 — Buttons, Links and Navigation
│   │   ├── 10.2.3 — Dropdowns, Dialogs and Dynamic Elements
│   │   ├── 10.2.4 — Client-Side and Server-Side Validation
│   │   ├── 10.2.5 — Authentication and Session Expiration
│   │   └── 10.2.6 — Browser State and User Interaction Scenarios
│   │
│   ├── Lesson 10.3 — Browser Automation with Selenium
│   │   ├── 10.3.1 — Selenium WebDriver Architecture
│   │   ├── 10.3.2 — Browser Sessions and Driver Configuration
│   │   ├── 10.3.3 — Element Locators and DOM Selection
│   │   ├── 10.3.4 — Browser Actions and Assertions
│   │   ├── 10.3.5 — Implicit and Explicit Waits
│   │   └── 10.3.6 — Windows, Frames and Browser Session Cleanup
│   │
│   ├── Lesson 10.4 — Browser Automation with Playwright and Cypress
│   │   ├── 10.4.1 — Modern Browser Automation Architecture
│   │   ├── 10.4.2 — Playwright Browser Contexts and Pages
│   │   ├── 10.4.3 — Playwright Locators and Auto-Waiting
│   │   ├── 10.4.4 — Cypress Command Execution and Retryability
│   │   ├── 10.4.5 — Network Interception and Browser Assertions
│   │   └── 10.4.6 — Selecting an Appropriate Browser Testing Framework
│   │
│   └── Lesson 10.5 — Reliable End-to-End Browser Testing
│       ├── 10.5.1 — Stable Element Locators
│       ├── 10.5.2 — Page Object Model
│       ├── 10.5.3 — Reusable Page Components
│       ├── 10.5.4 — Independent Browser Sessions and Test Data
│       ├── 10.5.5 — Screenshots, Videos and Browser Traces
│       └── 10.5.6 — Deterministic Waiting and Flaky Test Prevention
│
├── 11. Mobile, Accessibility and Compatibility Testing
│
│   ├── Lesson 11.1 — Mobile Application Testing
│   │   ├── 11.1.1 — Native, Hybrid and Mobile Web Applications
│   │   ├── 11.1.2 — Android and iOS Application Lifecycles
│   │   ├── 11.1.3 — Physical Devices, Emulators and Simulators
│   │   ├── 11.1.4 — Touch, Gestures and Screen Orientation
│   │   ├── 11.1.5 — Permissions, Notifications and Interruptions
│   │   └── 11.1.6 — Installation, Updates and Offline Behavior
│   │
│   ├── Lesson 11.2 — Mobile Test Automation
│   │   ├── 11.2.1 — Appium Automation Architecture
│   │   ├── 11.2.2 — Device and Driver Configuration
│   │   ├── 11.2.3 — Mobile Element Identification
│   │   ├── 11.2.4 — Automating Touch and Gesture Interactions
│   │   ├── 11.2.5 — Espresso and XCUITest Fundamentals
│   │   └── 11.2.6 — Device Farms and Parallel Mobile Testing
│   │
│   ├── Lesson 11.3 — Accessibility Testing
│   │   ├── 11.3.1 — Digital Accessibility Fundamentals
│   │   ├── 11.3.2 — WCAG Principles and Conformance Levels
│   │   ├── 11.3.3 — Keyboard Navigation and Focus Management
│   │   ├── 11.3.4 — Screen Reader and Accessible Name Testing
│   │   ├── 11.3.5 — Color Contrast and Text Resizing
│   │   └── 11.3.6 — Automated Accessibility Checks with axe-core
│   │
│   ├── Lesson 11.4 — Compatibility and Responsive Testing
│   │   ├── 11.4.1 — Browser Compatibility Testing
│   │   ├── 11.4.2 — Operating System Compatibility
│   │   ├── 11.4.3 — Responsive Layouts and Viewport Sizes
│   │   ├── 11.4.4 — Device Capabilities and Browser Feature Support
│   │   ├── 11.4.5 — Compatibility Test Matrix Design
│   │   └── 11.4.6 — Cross-Browser and Cross-Device Testing Platforms
│   │
│   └── Lesson 11.5 — Usability, Localization and Visual Testing
│       ├── 11.5.1 — Usability Testing and User Task Completion
│       ├── 11.5.2 — Heuristic Evaluation of User Interfaces
│       ├── 11.5.3 — Internationalization and Localization Testing
│       ├── 11.5.4 — Date, Currency, Number and Text Direction Validation
│       ├── 11.5.5 — Screenshot-Based Visual Regression Testing
│       └── 11.5.6 — Managing Visual Baselines and Rendering Differences
│
├── 12. Test Automation and Framework Engineering
│
│   ├── Lesson 12.1 — Test Automation Fundamentals
│   │   ├── 12.1.1 — What Is Test Automation?
│   │   ├── 12.1.2 — Automation Benefits and Maintenance Costs
│   │   ├── 12.1.3 — Selecting Tests for Automation
│   │   ├── 12.1.4 — Test Automation Pyramid
│   │   ├── 12.1.5 — Test Trophy and Alternative Test Distributions
│   │   └── 12.1.6 — Balancing Manual and Automated Testing
│   │
│   ├── Lesson 12.2 — Programming Fundamentals for Automation
│   │   ├── 12.2.1 — Variables, Data Types and Expressions
│   │   ├── 12.2.2 — Conditions and Loops
│   │   ├── 12.2.3 — Functions and Reusable Modules
│   │   ├── 12.2.4 — Classes and Object-Oriented Design
│   │   ├── 12.2.5 — Exception and Error Handling
│   │   └── 12.2.6 — Reading Configuration and Structured Test Data
│   │
│   ├── Lesson 12.3 — Automated Test Frameworks
│   │   ├── 12.3.1 — Test Discovery and Test Execution
│   │   ├── 12.3.2 — Assertions and Assertion Libraries
│   │   ├── 12.3.3 — Setup and Teardown Hooks
│   │   ├── 12.3.4 — Python Testing with pytest
│   │   ├── 12.3.5 — Java Testing with JUnit and TestNG
│   │   └── 12.3.6 — JavaScript Testing with Jest and Vitest
│   │
│   ├── Lesson 12.4 — Test Doubles and Dependency Isolation
│   │   ├── 12.4.1 — Real Dependencies and Test Isolation
│   │   ├── 12.4.2 — Dummy Objects and Stubs
│   │   ├── 12.4.3 — Fakes and In-Memory Implementations
│   │   ├── 12.4.4 — Mocks and Interaction Verification
│   │   ├── 12.4.5 — Spies and Partial Behavior Replacement
│   │   └── 12.4.6 — Choosing Appropriate Test Doubles
│   │
│   └── Lesson 12.5 — Automation Framework Architecture
│       ├── 12.5.1 — Data-Driven Testing
│       ├── 12.5.2 — Keyword-Driven Testing
│       ├── 12.5.3 — Modular and Hybrid Framework Design
│       ├── 12.5.4 — Parameterized Tests and Reusable Fixtures
│       ├── 12.5.5 — Configuration, Logging and Reporting Layers
│       └── 12.5.6 — Maintainable Test Framework Structure
│
├── 13. Test-Driven Development and Continuous Testing
│
│   ├── Lesson 13.1 — Test-Driven Development (TDD)
│   │   ├── 13.1.1 — Writing Tests Before Implementation
│   │   ├── 13.1.2 — Red Phase: Failing Test
│   │   ├── 13.1.3 — Green Phase: Minimal Implementation
│   │   ├── 13.1.4 — Refactor Phase
│   │   ├── 13.1.5 — Incremental Design Through Tests
│   │   └── 13.1.6 — TDD Benefits and Practical Limitations
│   │
│   ├── Lesson 13.2 — Behavior-Driven and Acceptance Test-Driven Development
│   │   ├── 13.2.1 — Behavior-Driven Development (BDD)
│   │   ├── 13.2.2 — Acceptance Test-Driven Development (ATDD)
│   │   ├── 13.2.3 — Examples and Shared Understanding
│   │   ├── 13.2.4 — Gherkin Given-When-Then Syntax
│   │   ├── 13.2.5 — Feature Files and Step Definitions
│   │   └── 13.2.6 — Executable Specifications with Cucumber
│   │
│   ├── Lesson 13.3 — CI/CD Testing Workflows
│   │   ├── 13.3.1 — Continuous Integration Fundamentals
│   │   ├── 13.3.2 — Automated Build and Test Stages
│   │   ├── 13.3.3 — Running Tests with Jenkins and GitHub Actions
│   │   ├── 13.3.4 — Pull Request Validation
│   │   ├── 13.3.5 — Test Reports and Build Artifacts
│   │   └── 13.3.6 — Automated Quality Gates and Release Validation
│   │
│   ├── Lesson 13.4 — Parallel Testing and Test Suite Optimization
│   │   ├── 13.4.1 — Sequential and Parallel Test Execution
│   │   ├── 13.4.2 — Test Sharding and Distributed Execution
│   │   ├── 13.4.3 — Isolating Shared State and Resources
│   │   ├── 13.4.4 — Test Selection Based on Code Changes
│   │   ├── 13.4.5 — Fast Feedback and Execution Prioritization
│   │   └── 13.4.6 — Balancing Test Coverage and Execution Time
│   │
│   └── Lesson 13.5 — Automated Test Reliability and Maintenance
│       ├── 13.5.1 — Flaky and Non-Deterministic Tests
│       ├── 13.5.2 — Diagnosing Timing and Concurrency Failures
│       ├── 13.5.3 — Dependency and Environment-Related Failures
│       ├── 13.5.4 — Test Retries and Quarantine Policies
│       ├── 13.5.5 — Refactoring Fragile and Duplicated Tests
│       └── 13.5.6 — Maintaining Sustainable Automated Regression Suites
│
├── 14. Performance, Load and Scalability Testing
│
│   ├── Lesson 14.1 — Performance Testing Fundamentals
│   │   ├── 14.1.1 — Performance and Responsiveness Requirements
│   │   ├── 14.1.2 — Response Time and Latency
│   │   ├── 14.1.3 — Throughput and Requests per Second
│   │   ├── 14.1.4 — Concurrent Users and Active Requests
│   │   ├── 14.1.5 — Resource Utilization and Saturation
│   │   └── 14.1.6 — Performance Objectives and Acceptance Thresholds
│   │
│   ├── Lesson 14.2 — Performance Testing Types
│   │   ├── 14.2.1 — Baseline Performance Testing
│   │   ├── 14.2.2 — Load Testing
│   │   ├── 14.2.3 — Stress Testing
│   │   ├── 14.2.4 — Spike Testing
│   │   ├── 14.2.5 — Endurance and Soak Testing
│   │   └── 14.2.6 — Volume and Scalability Testing
│   │
│   ├── Lesson 14.3 — Workload Modeling and Performance Test Design
│   │   ├── 14.3.1 — Realistic User Journeys and Traffic Patterns
│   │   ├── 14.3.2 — Open and Closed Workload Models
│   │   ├── 14.3.3 — Ramp-Up, Steady-State and Ramp-Down Phases
│   │   ├── 14.3.4 — Think Time and Request Pacing
│   │   ├── 14.3.5 — Test Data and Environment Preparation
│   │   └── 14.3.6 — Avoiding Coordinated Omission and Measurement Bias
│   │
│   ├── Lesson 14.4 — Performance Testing Tools
│   │   ├── 14.4.1 — Apache JMeter Test Plans
│   │   ├── 14.4.2 — Thread Groups, Samplers and Assertions
│   │   ├── 14.4.3 — Script-Based Load Testing with k6
│   │   ├── 14.4.4 — User Behavior Simulation with Locust
│   │   ├── 14.4.5 — Distributed Load Generation
│   │   └── 14.4.6 — Monitoring Resource Usage During Load Tests
│   │
│   └── Lesson 14.5 — Performance Analysis and Regression Detection
│       ├── 14.5.1 — Average, Median and Percentile Latencies
│       ├── 14.5.2 — Latency Distribution and Tail Latency
│       ├── 14.5.3 — Identifying CPU, Memory and I/O Bottlenecks
│       ├── 14.5.4 — Throughput Versus Concurrency Analysis
│       ├── 14.5.5 — Comparing Performance Against Baselines
│       └── 14.5.6 — Automated Performance Regression Gates
│
├── 15. Security, Privacy and Application Protection Testing
│
│   ├── Lesson 15.1 — Software Security Testing Fundamentals
│   │   ├── 15.1.1 — Confidentiality, Integrity and Availability
│   │   ├── 15.1.2 — Security Requirements and Threat Modeling
│   │   ├── 15.1.3 — Attack Surfaces and Trust Boundaries
│   │   ├── 15.1.4 — Vulnerabilities, Threats and Risk
│   │   ├── 15.1.5 — OWASP Application Security Risks
│   │   └── 15.1.6 — Authorized Security Testing and Safe Test Environments
│   │
│   ├── Lesson 15.2 — Authentication and Authorization Testing
│   │   ├── 15.2.1 — Login and Identity Verification Tests
│   │   ├── 15.2.2 — Password Policy and Account Recovery Validation
│   │   ├── 15.2.3 — Multi-Factor Authentication Testing
│   │   ├── 15.2.4 — Session Management and Token Expiration
│   │   ├── 15.2.5 — Role-Based Access Control Testing
│   │   └── 15.2.6 — Object-Level and Function-Level Authorization Validation
│   │
│   ├── Lesson 15.3 — Application Security Control Validation
│   │   ├── 15.3.1 — Input Validation and Injection Prevention
│   │   ├── 15.3.2 — Output Encoding and Cross-Site Scripting Prevention
│   │   ├── 15.3.3 — Cross-Site Request Forgery Protection
│   │   ├── 15.3.4 — File Upload and Path Access Controls
│   │   ├── 15.3.5 — Secure HTTP Headers and CORS Policies
│   │   └── 15.3.6 — Security Error Handling and Information Disclosure
│   │
│   ├── Lesson 15.4 — Automated Security Testing
│   │   ├── 15.4.1 — Static Application Security Testing (SAST)
│   │   ├── 15.4.2 — Dynamic Application Security Testing (DAST)
│   │   ├── 15.4.3 — Interactive Application Security Testing (IAST)
│   │   ├── 15.4.4 — Software Composition Analysis (SCA)
│   │   ├── 15.4.5 — Secret Scanning and Dependency Validation
│   │   └── 15.4.6 — Security Scan Review and False Positive Assessment
│   │
│   └── Lesson 15.5 — Privacy and Security Regression Testing
│       ├── 15.5.1 — Personal and Sensitive Data Identification
│       ├── 15.5.2 — Consent and Data Access Controls
│       ├── 15.5.3 — Data Masking and Log Redaction Verification
│       ├── 15.5.4 — Encryption in Transit and at Rest Validation
│       ├── 15.5.5 — Security Defect Remediation and Retesting
│       └── 15.5.6 — Automated Security Regression Suites
│
├── 16. Reliability, Resilience and Recovery Testing
│
│   ├── Lesson 16.1 — Reliability Testing Fundamentals
│   │   ├── 16.1.1 — Reliability and Availability Requirements
│   │   ├── 16.1.2 — Failure Rates and Service Availability
│   │   ├── 16.1.3 — Mean Time Between Failures
│   │   ├── 16.1.4 — Mean Time to Recover
│   │   ├── 16.1.5 — Reliability Indicators and Service Objectives
│   │   └── 16.1.6 — Designing Reliability Acceptance Tests
│   │
│   ├── Lesson 16.2 — Fault Tolerance and Resilience Testing
│   │   ├── 16.2.1 — Partial Failures and Dependency Unavailability
│   │   ├── 16.2.2 — Timeout Behavior Verification
│   │   ├── 16.2.3 — Retry and Backoff Testing
│   │   ├── 16.2.4 — Circuit Breaker and Fallback Testing
│   │   ├── 16.2.5 — Graceful Degradation Testing
│   │   └── 16.2.6 — Overload Protection and Resource Isolation
│   │
│   ├── Lesson 16.3 — Failover and High Availability Testing
│   │   ├── 16.3.1 — Redundant Components and Failure Scenarios
│   │   ├── 16.3.2 — Load Balancer Health Check Validation
│   │   ├── 16.3.3 — Active-Passive Failover Testing
│   │   ├── 16.3.4 — Active-Active Availability Verification
│   │   ├── 16.3.5 — Network Partition and Connectivity Scenarios
│   │   └── 16.3.6 — Failback and Service Restoration Validation
│   │
│   ├── Lesson 16.4 — Backup and Disaster Recovery Testing
│   │   ├── 16.4.1 — Backup Integrity Verification
│   │   ├── 16.4.2 — Database and Application Restoration
│   │   ├── 16.4.3 — Recovery Time Objective Validation
│   │   ├── 16.4.4 — Recovery Point Objective Validation
│   │   ├── 16.4.5 — Data Consistency Following Recovery
│   │   └── 16.4.6 — Disaster Recovery Drills and Evidence Collection
│   │
│   └── Lesson 16.5 — Chaos Engineering and Production Validation
│       ├── 16.5.1 — Controlled Fault Injection Fundamentals
│       ├── 16.5.2 — Steady-State Behavior and Failure Hypotheses
│       ├── 16.5.3 — Safe Experiment Scope and Abort Conditions
│       ├── 16.5.4 — Synthetic Monitoring and Production Smoke Tests
│       ├── 16.5.5 — Canary Validation and Rollback Criteria
│       └── 16.5.6 — Learning from Production Reliability Experiments
│
├── 17. Distributed, Cloud-Native and Specialized Testing
│
│   ├── Lesson 17.1 — Microservices and Distributed System Testing
│   │   ├── 17.1.1 — Microservice Boundaries and Dependencies
│   │   ├── 17.1.2 — Component-Level Service Testing
│   │   ├── 17.1.3 — Service Integration Testing
│   │   ├── 17.1.4 — Distributed Transactions and Eventual Consistency
│   │   ├── 17.1.5 — Idempotency and Duplicate Request Testing
│   │   └── 17.1.6 — Cross-Service End-to-End Test Strategies
│   │
│   ├── Lesson 17.2 — Contract Testing and Service Virtualization
│   │   ├── 17.2.1 — Consumer and Provider Contracts
│   │   ├── 17.2.2 — Consumer-Driven Contract Testing
│   │   ├── 17.2.3 — Contract Definition and Provider Verification
│   │   ├── 17.2.4 — Pact and Contract Broker Workflows
│   │   ├── 17.2.5 — Simulating External Services with WireMock
│   │   └── 17.2.6 — Detecting Breaking Changes Between Services
│   │
│   ├── Lesson 17.3 — Asynchronous and Event-Driven Testing
│   │   ├── 17.3.1 — Message Queues and Event Streams
│   │   ├── 17.3.2 — Producer and Consumer Verification
│   │   ├── 17.3.3 — Message Schema and Serialization Testing
│   │   ├── 17.3.4 — Delivery Guarantees and Message Ordering
│   │   ├── 17.3.5 — Duplicate Events and Retry Scenarios
│   │   └── 17.3.6 — Dead-Letter Handling and Eventual Assertions
│   │
│   ├── Lesson 17.4 — Container, Cloud and Serverless Testing
│   │   ├── 17.4.1 — Container Image and Configuration Testing
│   │   ├── 17.4.2 — Disposable Dependencies with Testcontainers
│   │   ├── 17.4.3 — Kubernetes Workload and Service Validation
│   │   ├── 17.4.4 — Serverless Function and Trigger Testing
│   │   ├── 17.4.5 — Infrastructure as Code Validation
│   │   └── 17.4.6 — Cloud Integration and Environment Isolation
│   │
│   └── Lesson 17.5 — Testing AI and Machine Learning Applications
│       ├── 17.5.1 — Deterministic Versus Probabilistic Software
│       ├── 17.5.2 — Model Inputs, Outputs and Evaluation Data
│       ├── 17.5.3 — Model Accuracy and Behavioral Regression
│       ├── 17.5.4 — Robustness, Bias and Edge Case Evaluation
│       ├── 17.5.5 — LLM Response Quality and Groundedness
│       ├── 17.5.6 — Evaluating Non-Deterministic Outputs
│       └── 17.5.7 — AI Application Monitoring and Quality Drift
│
├── 18. Test Metrics, Quality Management and Engineering Practices
│
│   ├── Lesson 18.1 — Test Measurement and Coverage Metrics
│   │   ├── 18.1.1 — Test Execution Progress
│   │   ├── 18.1.2 — Test Pass, Fail and Blocked Rates
│   │   ├── 18.1.3 — Requirements and Risk Coverage
│   │   ├── 18.1.4 — Code and Structural Coverage
│   │   ├── 18.1.5 — Automation Coverage and Execution Time
│   │   └── 18.1.6 — Interpreting Coverage Without Misleading Conclusions
│   │
│   ├── Lesson 18.2 — Defect Metrics and Quality Analysis
│   │   ├── 18.2.1 — Defect Counts and Severity Distribution
│   │   ├── 18.2.2 — Defect Density
│   │   ├── 18.2.3 — Defect Discovery and Resolution Trends
│   │   ├── 18.2.4 — Escaped Defects and Defect Leakage
│   │   ├── 18.2.5 — Defect Removal Efficiency
│   │   └── 18.2.6 — Pareto Analysis and Defect Prevention
│   │
│   ├── Lesson 18.3 — Test Reporting and Release Decisions
│   │   ├── 18.3.1 — Test Progress and Status Reports
│   │   ├── 18.3.2 — Test Completion Reports
│   │   ├── 18.3.3 — Quality Dashboards and Trend Visualization
│   │   ├── 18.3.4 — Remaining Defects and Residual Product Risk
│   │   ├── 18.3.5 — Release Recommendation and Stakeholder Communication
│   │   └── 18.3.6 — Evidence-Based Release Readiness Decisions
│   │
│   ├── Lesson 18.4 — Testing Standards, Governance and Compliance
│   │   ├── 18.4.1 — Software Testing Standards and Terminology
│   │   ├── 18.4.2 — ISTQB Testing Knowledge Framework
│   │   ├── 18.4.3 — ISO/IEC 25010 Software Quality Models
│   │   ├── 18.4.4 — ISO/IEC/IEEE 29119 Testing Processes
│   │   ├── 18.4.5 — Audit Evidence and Requirements Traceability
│   │   └── 18.4.6 — Risk-Based Compliance and Documentation Practices
│   │
│   └── Lesson 18.5 — Continuous Quality Improvement
│       ├── 18.5.1 — Root Cause Analysis of Escaped Defects
│       ├── 18.5.2 — Test Process Reviews and Retrospectives
│       ├── 18.5.3 — Technical Debt in Test Systems
│       ├── 18.5.4 — Quality Ownership Across Engineering Teams
│       ├── 18.5.5 — Evaluating Testing Tools and Automation Investments
│       └── 18.5.6 — Building Sustainable Quality Engineering Practices
│
└── 19. End-to-End Software Testing Projects

    ├── Lesson 19.1 — Manual Testing and Test Management Project
    │   ├── 19.1.1 — Analyze Application Requirements and User Stories
    │   ├── 19.1.2 — Define Test Scope and Product Risks
    │   ├── 19.1.3 — Create a Test Plan and Traceability Matrix
    │   ├── 19.1.4 — Design Functional and Boundary Test Cases
    │   ├── 19.1.5 — Execute Tests and Report Defects
    │   └── 19.1.6 — Produce a Complete Test Completion Report
    │
    ├── Lesson 19.2 — API and Database Testing Project
    │   ├── 19.2.1 — Analyze API Contracts and Data Models
    │   ├── 19.2.2 — Create API Functional and Negative Tests
    │   ├── 19.2.3 — Verify Authentication and Authorization
    │   ├── 19.2.4 — Validate Persistent Database State
    │   ├── 19.2.5 — Automate Request Sequences and Data Cleanup
    │   └── 19.2.6 — Integrate the Automated API Test Suite with CI
    │
    ├── Lesson 19.3 — Web Automation Framework Project
    │   ├── 19.3.1 — Select the Browser Automation Framework
    │   ├── 19.3.2 — Design Reusable Page Objects and Fixtures
    │   ├── 19.3.3 — Automate Critical User Journeys
    │   ├── 19.3.4 — Add Parameterized and Cross-Browser Tests
    │   ├── 19.3.5 — Capture Failure Evidence and Test Reports
    │   └── 19.3.6 — Run Parallel Browser Tests in CI/CD
    │
    ├── Lesson 19.4 — Non-Functional Testing Project
    │   ├── 19.4.1 — Define Non-Functional Requirements and Acceptance Criteria
    │   ├── 19.4.2 — Build a Realistic Load Testing Scenario
    │   ├── 19.4.3 — Validate Accessibility and Compatibility
    │   ├── 19.4.4 — Verify Security Controls in an Authorized Environment
    │   ├── 19.4.5 — Test Recovery and Dependency Failure Scenarios
    │   └── 19.4.6 — Analyze Results and Recommend Quality Improvements
    │
    └── Lesson 19.5 — Software Quality Engineering Capstone
        ├── 19.5.1 — Design a Complete Risk-Based Testing Strategy
        ├── 19.5.2 — Build Unit, Integration and End-to-End Test Suites
        ├── 19.5.3 — Integrate API, Database and Contract Testing
        ├── 19.5.4 — Provision Isolated Test Environments and Data
        ├── 19.5.5 — Implement Performance and Security Validation
        ├── 19.5.6 — Automate Continuous Testing and Quality Gates
        ├── 19.5.7 — Build a Quality Reporting Dashboard
        ├── 19.5.8 — Evaluate Release Readiness and Residual Risk
        └── 19.5.9 — Deliver a Production-Ready Quality Engineering System
```

# Ansible — Syllabus

**AST-style hierarchical knowledge tree**

- **Category:** DevOps, Reliability & Testing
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

## Part 1 — Foundations, Inventory, Modules and Playbooks

### 01. Ansible Foundations and Environment Setup

```text
01. Ansible Foundations and Environment Setup
│
├── Lesson 1.1 — Introduction to Infrastructure Automation
│   ├── 1.1.1 — Manual Infrastructure Management
│   ├── 1.1.2 — Configuration Management
│   ├── 1.1.3 — Infrastructure as Code
│   ├── 1.1.4 — Infrastructure Provisioning and Orchestration
│   └── 1.1.5 — Benefits of Infrastructure Automation
│
├── Lesson 1.2 — Introduction to Ansible
│   ├── 1.2.1 — What Is Ansible?
│   ├── 1.2.2 — Problems Ansible Solves
│   ├── 1.2.3 — Agentless Automation
│   ├── 1.2.4 — Push-Based Automation
│   └── 1.2.5 — Common Ansible Use Cases
│
├── Lesson 1.3 — Ansible Architecture
│   ├── 1.3.1 — Control Node
│   ├── 1.3.2 — Managed Nodes
│   ├── 1.3.3 — Inventory and Connection Plugins
│   ├── 1.3.4 — Modules and Plugins
│   └── 1.3.5 — End-to-End Automation Execution
│
├── Lesson 1.4 — Ansible Automation Principles
│   ├── 1.4.1 — Desired State
│   ├── 1.4.2 — Declarative and Imperative Automation
│   ├── 1.4.3 — Idempotency
│   ├── 1.4.4 — Configuration Drift
│   └── 1.4.5 — Repeatable Infrastructure Changes
│
├── Lesson 1.5 — Installing Ansible
│   ├── 1.5.1 — Control Node Requirements
│   ├── 1.5.2 — Python and Virtual Environments
│   ├── 1.5.3 — ansible-core and Ansible Community Package
│   ├── 1.5.4 — Installing Ansible
│   └── 1.5.5 — Verifying the Installation
│
├── Lesson 1.6 — Connecting to Managed Nodes
│   ├── 1.6.1 — SSH Connection Fundamentals
│   ├── 1.6.2 — SSH Key-Based Authentication
│   ├── 1.6.3 — Remote Users and Ports
│   ├── 1.6.4 — Local Connection Mode
│   └── 1.6.5 — Testing Managed Node Connectivity
│
├── Lesson 1.7 — Ansible Configuration
│   ├── 1.7.1 — ansible.cfg Structure
│   ├── 1.7.2 — Configuration File Discovery
│   ├── 1.7.3 — Inventory and Connection Defaults
│   ├── 1.7.4 — Environment Variables
│   └── 1.7.5 — Configuration Precedence
│
├── Lesson 1.8 — Static Inventory
│   ├── 1.8.1 — What Is an Inventory?
│   ├── 1.8.2 — INI Inventory Format
│   ├── 1.8.3 — YAML Inventory Format
│   ├── 1.8.4 — Host Groups and Nested Groups
│   └── 1.8.5 — Inventory Host Aliases
│
├── Lesson 1.9 — Inventory Variables and Host Selection
│   ├── 1.9.1 — Host Variables
│   ├── 1.9.2 — Group Variables
│   ├── 1.9.3 — host_vars and group_vars Directories
│   ├── 1.9.4 — Host Patterns and Group Selection
│   └── 1.9.5 — Inspecting Inventory with ansible-inventory
│
└── Lesson 1.10 — Dynamic Inventory
    ├── 1.10.1 — Static versus Dynamic Inventory
    ├── 1.10.2 — Dynamic Inventory Sources
    ├── 1.10.3 — Inventory Plugins
    ├── 1.10.4 — Automated Host Discovery and Grouping
    └── 1.10.5 — Validating Dynamic Inventory Results
```

---

### 02. Ad Hoc Commands and Ansible Modules

```text
02. Ad Hoc Commands and Ansible Modules
│
├── Lesson 2.1 — Ansible Command-Line Fundamentals
│   ├── 2.1.1 — Ansible CLI Structure
│   ├── 2.1.2 — Selecting an Inventory
│   ├── 2.1.3 — Targeting Managed Hosts
│   ├── 2.1.4 — Passing Module Arguments
│   └── 2.1.5 — Understanding Command Output
│
├── Lesson 2.2 — Ad Hoc Commands
│   ├── 2.2.1 — What Is an Ad Hoc Command?
│   ├── 2.2.2 — Executing One-Time Operations
│   ├── 2.2.3 — Testing Hosts with the Ping Module
│   ├── 2.2.4 — Running Commands Across Host Groups
│   └── 2.2.5 — Ad Hoc Commands versus Playbooks
│
├── Lesson 2.3 — Ansible Module Fundamentals
│   ├── 2.3.1 — Module Responsibilities
│   ├── 2.3.2 — Module Inputs and Outputs
│   ├── 2.3.3 — Fully Qualified Collection Names
│   ├── 2.3.4 — Exploring Modules with ansible-doc
│   └── 2.3.5 — Module Idempotency
│
├── Lesson 2.4 — Executing System Commands
│   ├── 2.4.1 — command Module
│   ├── 2.4.2 — shell Module
│   ├── 2.4.3 — raw Module
│   ├── 2.4.4 — script Module
│   └── 2.4.5 — Choosing Safe and Appropriate Command Modules
│
├── Lesson 2.5 — File and Directory Management
│   ├── 2.5.1 — file Module
│   ├── 2.5.2 — Creating Files and Directories
│   ├── 2.5.3 — Ownership and Permissions
│   ├── 2.5.4 — Symbolic Links
│   └── 2.5.5 — Removing Files and Directories
│
├── Lesson 2.6 — File Transfer and Content Management
│   ├── 2.6.1 — copy Module
│   ├── 2.6.2 — fetch Module
│   ├── 2.6.3 — get_url Module
│   ├── 2.6.4 — unarchive Module
│   └── 2.6.5 — Local and Remote File Transfers
│
├── Lesson 2.7 — Configuration File Editing
│   ├── 2.7.1 — lineinfile Module
│   ├── 2.7.2 — blockinfile Module
│   ├── 2.7.3 — replace Module
│   ├── 2.7.4 — Configuration File Validation
│   └── 2.7.5 — Preserving Idempotent Configuration Changes
│
├── Lesson 2.8 — Package Management
│   ├── 2.8.1 — package Module
│   ├── 2.8.2 — apt Module
│   ├── 2.8.3 — dnf Module
│   ├── 2.8.4 — Installing, Updating and Removing Packages
│   └── 2.8.5 — Managing Package Versions and Repositories
│
├── Lesson 2.9 — Service and Process Management
│   ├── 2.9.1 — service Module
│   ├── 2.9.2 — systemd_service Module
│   ├── 2.9.3 — Starting and Stopping Services
│   ├── 2.9.4 — Enabling Services at Startup
│   └── 2.9.5 — Restarting and Reloading Services
│
└── Lesson 2.10 — User and System Management
    ├── 2.10.1 — user and group Modules
    ├── 2.10.2 — Managing Authorized SSH Keys
    ├── 2.10.3 — Managing Cron Jobs
    ├── 2.10.4 — Configuring Hostnames
    └── 2.10.5 — Gathering System Information
```

---

### 03. YAML and Ansible Playbooks

```text
03. YAML and Ansible Playbooks
│
├── Lesson 3.1 — YAML Fundamentals
│   ├── 3.1.1 — YAML Syntax and Indentation
│   ├── 3.1.2 — Scalars and Data Types
│   ├── 3.1.3 — Lists and Sequences
│   ├── 3.1.4 — Dictionaries and Mappings
│   └── 3.1.5 — Nested Structures and Multiline Values
│
├── Lesson 3.2 — Introduction to Ansible Playbooks
│   ├── 3.2.1 — What Is a Playbook?
│   ├── 3.2.2 — Plays and Tasks
│   ├── 3.2.3 — Managed Host Selection
│   ├── 3.2.4 — Module Invocation in YAML
│   └── 3.2.5 — Playbook Execution Structure
│
├── Lesson 3.3 — Creating the First Playbook
│   ├── 3.3.1 — Defining a Play
│   ├── 3.3.2 — Naming Automation Tasks
│   ├── 3.3.3 — Configuring Module Parameters
│   ├── 3.3.4 — Running ansible-playbook
│   └── 3.3.5 — Reading the Play Recap
│
├── Lesson 3.4 — Task Execution Lifecycle
│   ├── 3.4.1 — Play Initialization
│   ├── 3.4.2 — Host Matching
│   ├── 3.4.3 — Fact Gathering
│   ├── 3.4.4 — Task-by-Task Execution
│   └── 3.4.5 — Task Results and Completion
│
├── Lesson 3.5 — Playbook Task States
│   ├── 3.5.1 — OK and Changed States
│   ├── 3.5.2 — Failed and Unreachable States
│   ├── 3.5.3 — Skipped Tasks
│   ├── 3.5.4 — Ignored and Rescued Failures
│   └── 3.5.5 — Interpreting Idempotent Execution Results
│
├── Lesson 3.6 — Multi-Task and Multi-Play Playbooks
│   ├── 3.6.1 — Sequential Task Execution
│   ├── 3.6.2 — Multiple Plays in a Playbook
│   ├── 3.6.3 — Targeting Different Host Groups
│   ├── 3.6.4 — Task Dependencies
│   └── 3.6.5 — Building Multi-Tier Configurations
│
├── Lesson 3.7 — Privilege Escalation
│   ├── 3.7.1 — Remote User versus Effective User
│   ├── 3.7.2 — become and become_user
│   ├── 3.7.3 — Sudo-Based Privilege Escalation
│   ├── 3.7.4 — Privilege Escalation at Play and Task Levels
│   └── 3.7.5 — Least-Privilege Task Execution
│
├── Lesson 3.8 — Handlers and Notifications
│   ├── 3.8.1 — What Is a Handler?
│   ├── 3.8.2 — The notify Directive
│   ├── 3.8.3 — Triggering Handlers on Changes
│   ├── 3.8.4 — Handler Execution Order and Deduplication
│   └── 3.8.5 — Restarting Services After Configuration Changes
│
├── Lesson 3.9 — Playbook Tags and Execution Control
│   ├── 3.9.1 — Assigning Tags to Tasks
│   ├── 3.9.2 — Running Selected Tags
│   ├── 3.9.3 — Skipping Tagged Tasks
│   ├── 3.9.4 — Limiting Target Hosts
│   └── 3.9.5 — Starting Execution at a Specific Task
│
└── Lesson 3.10 — Playbook Validation and Dry Runs
    ├── 3.10.1 — Syntax Checking
    ├── 3.10.2 — Check Mode
    ├── 3.10.3 — Diff Mode
    ├── 3.10.4 — Listing Tasks, Tags and Hosts
    └── 3.10.5 — Understanding Dry-Run Limitations
```

---

## Part 2 — Variables, Templates, Roles and Orchestration

### 04. Variables, Facts and Jinja2 Templates

```text
04. Variables, Facts and Jinja2 Templates
│
├── Lesson 4.1 — Ansible Variables
│   ├── 4.1.1 — Purpose of Variables
│   ├── 4.1.2 — Defining Variables in Playbooks
│   ├── 4.1.3 — Referencing Variables
│   ├── 4.1.4 — Lists and Dictionary Variables
│   └── 4.1.5 — Variable Naming Conventions
│
├── Lesson 4.2 — Variable Sources and Scope
│   ├── 4.2.1 — Inventory Variables
│   ├── 4.2.2 — Play and Task Variables
│   ├── 4.2.3 — External Variable Files
│   ├── 4.2.4 — Prompted and Extra Variables
│   └── 4.2.5 — Host-Specific Variable Scope
│
├── Lesson 4.3 — Variable Precedence
│   ├── 4.3.1 — Multiple Variable Definitions
│   ├── 4.3.2 — Role Defaults and Role Variables
│   ├── 4.3.3 — Inventory and Play Variable Priority
│   ├── 4.3.4 — Extra Variable Overrides
│   └── 4.3.5 — Resolving Variable Conflicts
│
├── Lesson 4.4 — Ansible Facts
│   ├── 4.4.1 — Automatic Fact Gathering
│   ├── 4.4.2 — Operating System and Distribution Facts
│   ├── 4.4.3 — CPU, Memory and Network Facts
│   ├── 4.4.4 — setup Module and Selective Fact Gathering
│   └── 4.4.5 — Using Facts for Environment-Aware Automation
│
├── Lesson 4.5 — Registered Variables and Runtime Facts
│   ├── 4.5.1 — Capturing Task Results with register
│   ├── 4.5.2 — Standard Output and Return Codes
│   ├── 4.5.3 — Creating Variables with set_fact
│   ├── 4.5.4 — Fact Caching
│   └── 4.5.5 — Passing Results Between Tasks
│
├── Lesson 4.6 — Task Conditionals
│   ├── 4.6.1 — The when Directive
│   ├── 4.6.2 — Boolean Expressions
│   ├── 4.6.3 — Combining Multiple Conditions
│   ├── 4.6.4 — Conditional Execution Using Facts
│   └── 4.6.5 — Conditional Execution Using Registered Results
│
├── Lesson 4.7 — Task Loops
│   ├── 4.7.1 — The loop Directive
│   ├── 4.7.2 — Iterating Over Lists
│   ├── 4.7.3 — Iterating Over Dictionaries
│   ├── 4.7.4 — Loop Variables and loop_control
│   └── 4.7.5 — Combining Loops and Conditionals
│
├── Lesson 4.8 — Jinja2 Template Fundamentals
│   ├── 4.8.1 — Dynamic Text Generation
│   ├── 4.8.2 — Jinja2 Variable Expressions
│   ├── 4.8.3 — Template Conditionals
│   ├── 4.8.4 — Template Loops
│   └── 4.8.5 — Rendering Templates with the template Module
│
├── Lesson 4.9 — Filters, Tests and Lookups
│   ├── 4.9.1 — Transforming Values with Filters
│   ├── 4.9.2 — Default Values and Type Conversion
│   ├── 4.9.3 — Dictionary and List Transformations
│   ├── 4.9.4 — Testing Variable Conditions
│   └── 4.9.5 — Retrieving External Data with Lookup Plugins
│
└── Lesson 4.10 — Dynamic Configuration Generation
    ├── 4.10.1 — Gathering Host-Specific Values
    ├── 4.10.2 — Generating Configuration from Templates
    ├── 4.10.3 — Cross-Host Data with hostvars
    ├── 4.10.4 — Building Server Lists from Inventory Groups
    └── 4.10.5 — Validating Generated Configuration Files
```

---

### 05. Ansible Roles, Collections and Reusable Automation

```text
05. Ansible Roles, Collections and Reusable Automation
│
├── Lesson 5.1 — Reusable Automation Design
│   ├── 5.1.1 — Problems with Large Monolithic Playbooks
│   ├── 5.1.2 — Separating Automation Responsibilities
│   ├── 5.1.3 — Reusable Task Groups
│   ├── 5.1.4 — Parameterized Automation Components
│   └── 5.1.5 — Modularity and Maintainability
│
├── Lesson 5.2 — Importing and Including Tasks
│   ├── 5.2.1 — Separating Tasks into Files
│   ├── 5.2.2 — import_tasks
│   ├── 5.2.3 — include_tasks
│   ├── 5.2.4 — Static versus Dynamic Reuse
│   └── 5.2.5 — Conditional and Looped Task Inclusion
│
├── Lesson 5.3 — Ansible Role Fundamentals
│   ├── 5.3.1 — What Is an Ansible Role?
│   ├── 5.3.2 — Standard Role Directory Structure
│   ├── 5.3.3 — Tasks, Handlers and Templates
│   ├── 5.3.4 — Defaults, Variables and Metadata
│   └── 5.3.5 — Creating Roles with ansible-galaxy
│
├── Lesson 5.4 — Developing Ansible Roles
│   ├── 5.4.1 — Defining Role Responsibilities
│   ├── 5.4.2 — Organizing Role Tasks
│   ├── 5.4.3 — Adding Templates and Static Files
│   ├── 5.4.4 — Exposing Configurable Role Defaults
│   └── 5.4.5 — Documenting Role Usage and Requirements
│
├── Lesson 5.5 — Executing and Composing Roles
│   ├── 5.5.1 — Using the roles Directive
│   ├── 5.5.2 — import_role
│   ├── 5.5.3 — include_role
│   ├── 5.5.4 — Role Execution Order and Parameters
│   └── 5.5.5 — Role Dependencies
│
├── Lesson 5.6 — Ansible Galaxy
│   ├── 5.6.1 — Discovering Community Automation Content
│   ├── 5.6.2 — Evaluating Third-Party Roles
│   ├── 5.6.3 — Installing Roles and Collections
│   ├── 5.6.4 — Managing requirements.yml
│   └── 5.6.5 — Pinning Automation Dependencies
│
├── Lesson 5.7 — Ansible Collections
│   ├── 5.7.1 — Collection Namespaces
│   ├── 5.7.2 — Collection Directory Structure
│   ├── 5.7.3 — Modules, Plugins, Roles and Playbooks
│   ├── 5.7.4 — Fully Qualified Collection Names
│   └── 5.7.5 — Collection Installation and Version Management
│
├── Lesson 5.8 — Developing Custom Modules
│   ├── 5.8.1 — When Built-In Modules Are Insufficient
│   ├── 5.8.2 — Python AnsibleModule Interface
│   ├── 5.8.3 — Defining Module Arguments
│   ├── 5.8.4 — Returning Results and Errors
│   └── 5.8.5 — Supporting Idempotency and Check Mode
│
├── Lesson 5.9 — Ansible Plugin Architecture
│   ├── 5.9.1 — Modules versus Plugins
│   ├── 5.9.2 — Connection and Inventory Plugins
│   ├── 5.9.3 — Lookup and Filter Plugins
│   ├── 5.9.4 — Callback and Strategy Plugins
│   └── 5.9.5 — Extending Ansible Functionality
│
└── Lesson 5.10 — Structuring a Complete Ansible Project
    ├── 5.10.1 — Organizing Playbooks and Inventories
    ├── 5.10.2 — Separating Development and Production Environments
    ├── 5.10.3 — Sharing Roles Across Projects
    ├── 5.10.4 — Managing Collection Dependencies
    └── 5.10.5 — Version-Controlled Automation Repositories
```

---

### 06. Orchestration and Advanced Execution

```text
06. Orchestration and Advanced Execution
│
├── Lesson 6.1 — Distributed Execution Strategies
│   ├── 6.1.1 — Parallel Execution Across Hosts
│   ├── 6.1.2 — Linear Execution Strategy
│   ├── 6.1.3 — Free Execution Strategy
│   ├── 6.1.4 — Task Progression Across Managed Nodes
│   └── 6.1.5 — Choosing an Execution Strategy
│
├── Lesson 6.2 — Concurrency and Batch Execution
│   ├── 6.2.1 — Ansible Forks
│   ├── 6.2.2 — Serial Host Batches
│   ├── 6.2.3 — Task Throttling
│   ├── 6.2.4 — Calculating Batch Sizes
│   └── 6.2.5 — Balancing Concurrency and Reliability
│
├── Lesson 6.3 — Task Delegation
│   ├── 6.3.1 — Default Task Execution Location
│   ├── 6.3.2 — delegate_to
│   ├── 6.3.3 — Delegating Tasks to the Control Node
│   ├── 6.3.4 — Delegated Facts
│   └── 6.3.5 — Coordinating Operations Between Servers
│
├── Lesson 6.4 — Single-Execution Tasks
│   ├── 6.4.1 — Host-Level versus Global Tasks
│   ├── 6.4.2 — run_once
│   ├── 6.4.3 — Single Execution Within Host Batches
│   ├── 6.4.4 — Shared Initialization Operations
│   └── 6.4.5 — Avoiding Duplicate Infrastructure Changes
│
├── Lesson 6.5 — Asynchronous Tasks
│   ├── 6.5.1 — Long-Running Automation Tasks
│   ├── 6.5.2 — Asynchronous Execution
│   ├── 6.5.3 — Polling and Timeout Configuration
│   ├── 6.5.4 — Monitoring Tasks with async_status
│   └── 6.5.5 — Coordinating Concurrent Background Operations
│
├── Lesson 6.6 — Retries and Waiting Mechanisms
│   ├── 6.6.1 — Temporary Failures
│   ├── 6.6.2 — until, retries and delay
│   ├── 6.6.3 — Waiting for Ports and Services
│   ├── 6.6.4 — Waiting for Managed Node Connectivity
│   └── 6.6.5 — Service Readiness Verification
│
├── Lesson 6.7 — Error Handling with Blocks
│   ├── 6.7.1 — Grouping Tasks with block
│   ├── 6.7.2 — Recovering from Failures with rescue
│   ├── 6.7.3 — Guaranteed Cleanup Tasks with always
│   ├── 6.7.4 — Failure Recovery Workflows
│   └── 6.7.5 — Limitations of Block-Based Error Handling
│
├── Lesson 6.8 — Customizing Task Results and Failure Behavior
│   ├── 6.8.1 — Defining Failure Conditions with failed_when
│   ├── 6.8.2 — Defining Change Conditions with changed_when
│   ├── 6.8.3 — ignore_errors and ignore_unreachable
│   ├── 6.8.4 — Stopping Execution on Critical Failures
│   └── 6.8.5 — Configuring Acceptable Failure Thresholds
│
├── Lesson 6.9 — Rolling Deployment Strategies
│   ├── 6.9.1 — Rolling versus Simultaneous Updates
│   ├── 6.9.2 — Removing Servers from Load Balancers
│   ├── 6.9.3 — Updating Servers in Batches
│   ├── 6.9.4 — Health Checks and Traffic Restoration
│   └── 6.9.5 — Rollback and Failed Deployment Recovery
│
└── Lesson 6.10 — Multi-Tier Application Orchestration
    ├── 6.10.1 — Application Infrastructure Dependencies
    ├── 6.10.2 — Coordinating Database Initialization
    ├── 6.10.3 — Deploying Backend Services
    ├── 6.10.4 — Configuring Web Servers and Load Balancers
    └── 6.10.5 — Verifying End-to-End Application Availability
```

---

## Part 3 — Infrastructure Automation, Security and Production

### 07. Infrastructure and Application Automation

```text
07. Infrastructure and Application Automation
│
├── Lesson 7.1 — Linux Server Provisioning
│   ├── 7.1.1 — Initial Server Configuration
│   ├── 7.1.2 — Installing Required Packages
│   ├── 7.1.3 — Configuring Users and SSH Access
│   ├── 7.1.4 — Managing Time Synchronization and System Settings
│   └── 7.1.5 — Establishing a Consistent Server Baseline
│
├── Lesson 7.2 — Network and Firewall Configuration
│   ├── 7.2.1 — Network Interface Configuration
│   ├── 7.2.2 — DNS and Hostname Resolution
│   ├── 7.2.3 — Firewall Rules and Service Access
│   ├── 7.2.4 — Managing Network Configuration Safely
│   └── 7.2.5 — Verifying Network Connectivity
│
├── Lesson 7.3 — Storage and File System Automation
│   ├── 7.3.1 — Discovering Storage Devices
│   ├── 7.3.2 — Partitions and Logical Volumes
│   ├── 7.3.3 — Creating File Systems
│   ├── 7.3.4 — Managing Mount Points
│   └── 7.3.5 — Persistent Storage Configuration
│
├── Lesson 7.4 — Web Server Automation
│   ├── 7.4.1 — Installing Nginx and Apache HTTP Server
│   ├── 7.4.2 — Generating Virtual Host Configuration
│   ├── 7.4.3 — Deploying Static Website Content
│   ├── 7.4.4 — Configuring Reverse Proxies
│   └── 7.4.5 — Validating and Reloading Web Servers
│
├── Lesson 7.5 — Application Deployment Automation
│   ├── 7.5.1 — Retrieving Application Artifacts
│   ├── 7.5.2 — Installing Runtime Dependencies
│   ├── 7.5.3 — Generating Application Configuration
│   ├── 7.5.4 — Managing Application Services
│   └── 7.5.5 — Versioned Releases and Health Checks
│
├── Lesson 7.6 — Database Automation
│   ├── 7.6.1 — Installing Database Servers
│   ├── 7.6.2 — Creating Databases and Users
│   ├── 7.6.3 — Managing Database Access Permissions
│   ├── 7.6.4 — Automating Schema Initialization
│   └── 7.6.5 — Database Backup and Restore Workflows
│
├── Lesson 7.7 — Windows Automation
│   ├── 7.7.1 — Windows Managed Node Requirements
│   ├── 7.7.2 — WinRM and PSRP Connections
│   ├── 7.7.3 — Windows Files, Packages and Services
│   ├── 7.7.4 — PowerShell-Based Automation
│   └── 7.7.5 — Managing Cross-Platform Inventories
│
├── Lesson 7.8 — Network Device Automation
│   ├── 7.8.1 — Network Devices as Managed Nodes
│   ├── 7.8.2 — network_cli, NETCONF and HTTP API Connections
│   ├── 7.8.3 — Gathering Device Configuration
│   ├── 7.8.4 — Managing Interfaces and Network Settings
│   └── 7.8.5 — Configuration Backups and Compliance
│
├── Lesson 7.9 — Cloud Infrastructure Automation
│   ├── 7.9.1 — Cloud Provider Collections and Authentication
│   ├── 7.9.2 — Provisioning Compute and Network Resources
│   ├── 7.9.3 — Discovering Cloud Instances Dynamically
│   ├── 7.9.4 — Configuring Provisioned Cloud Servers
│   └── 7.9.5 — Ansible and Terraform Integration
│
└── Lesson 7.10 — Docker and Kubernetes Automation
    ├── 7.10.1 — Managing Docker Images and Containers
    ├── 7.10.2 — Docker Networks and Volumes
    ├── 7.10.3 — Connecting to Kubernetes Clusters
    ├── 7.10.4 — Applying Kubernetes Resource Definitions
    └── 7.10.5 — Validating Containerized Deployments
```

---

### 08. Security, Testing and Troubleshooting

```text
08. Security, Testing and Troubleshooting
│
├── Lesson 8.1 — Secure Ansible Architecture
│   ├── 8.1.1 — Control Node Security
│   ├── 8.1.2 — Managed Node Trust Boundaries
│   ├── 8.1.3 — SSH Host Key Verification
│   ├── 8.1.4 — Securing Remote Connections
│   └── 8.1.5 — Reducing Automation Access Privileges
│
├── Lesson 8.2 — Ansible Vault
│   ├── 8.2.1 — Protecting Sensitive Automation Data
│   ├── 8.2.2 — Creating Encrypted Files
│   ├── 8.2.3 — Encrypting Individual Variable Values
│   ├── 8.2.4 — Editing and Rekeying Vault Files
│   └── 8.2.5 — Using Encrypted Variables in Playbooks
│
├── Lesson 8.3 — Secrets and Credential Management
│   ├── 8.3.1 — Vault IDs and Password Sources
│   ├── 8.3.2 — External Secrets Managers
│   ├── 8.3.3 — Retrieving Secrets During Execution
│   ├── 8.3.4 — Protecting Sensitive Output with no_log
│   └── 8.3.5 — Credential Rotation and Lifecycle Management
│
├── Lesson 8.4 — Automated Server Hardening
│   ├── 8.4.1 — Security Configuration Baselines
│   ├── 8.4.2 — SSH Server Hardening
│   ├── 8.4.3 — Account and Permission Policies
│   ├── 8.4.4 — Automated Security Package Updates
│   └── 8.4.5 — Validating Security Configuration Changes
│
├── Lesson 8.5 — Playbook Quality with Ansible Lint
│   ├── 8.5.1 — Static Analysis of Automation Code
│   ├── 8.5.2 — Installing and Running ansible-lint
│   ├── 8.5.3 — Common Playbook Quality Rules
│   ├── 8.5.4 — Configuring Lint Profiles
│   └── 8.5.5 — Refactoring Automation Code
│
├── Lesson 8.6 — Testing Ansible Roles with Molecule
│   ├── 8.6.1 — Purpose of Infrastructure Testing
│   ├── 8.6.2 — Molecule Scenarios
│   ├── 8.6.3 — Creating Isolated Test Instances
│   ├── 8.6.4 — Converging and Verifying Roles
│   └── 8.6.5 — Cleaning Up Test Infrastructure
│
├── Lesson 8.7 — Idempotency and Infrastructure Verification
│   ├── 8.7.1 — Testing Initial and Repeated Execution
│   ├── 8.7.2 — Detecting Unnecessary Infrastructure Changes
│   ├── 8.7.3 — Assertions with the assert Module
│   ├── 8.7.4 — Collecting and Comparing System State
│   └── 8.7.5 — Detecting Configuration Drift
│
├── Lesson 8.8 — Debugging Ansible Playbooks
│   ├── 8.8.1 — Using the debug Module
│   ├── 8.8.2 — Increasing CLI Verbosity
│   ├── 8.8.3 — Inspecting Variables and Task Results
│   ├── 8.8.4 — Diagnosing YAML and Template Errors
│   └── 8.8.5 — Using the Ansible Task Debugger
│
├── Lesson 8.9 — Troubleshooting Managed Node Failures
│   ├── 8.9.1 — SSH and Authentication Failures
│   ├── 8.9.2 — Python Interpreter Discovery Issues
│   ├── 8.9.3 — Permission and Privilege Escalation Failures
│   ├── 8.9.4 — Package and Service Configuration Errors
│   └── 8.9.5 — Recovering Partially Configured Hosts
│
└── Lesson 8.10 — Automation Performance Optimization
    ├── 8.10.1 — SSH Connection Reuse
    ├── 8.10.2 — SSH Pipelining
    ├── 8.10.3 — Selective Fact Gathering and Caching
    ├── 8.10.4 — Reducing Unnecessary Tasks and Module Calls
    └── 8.10.5 — Measuring Automation Execution Performance
```

---

### 09. Production Ansible and Practical Projects

```text
09. Production Ansible and Practical Projects
│
├── Lesson 9.1 — Ansible Execution Environments
│   ├── 9.1.1 — Reproducible Automation Runtimes
│   ├── 9.1.2 — Containerized Execution Environments
│   ├── 9.1.3 — Python, System and Collection Dependencies
│   ├── 9.1.4 — Building Images with Ansible Builder
│   └── 9.1.5 — Executing Automation in Consistent Environments
│
├── Lesson 9.2 — AWX and Automation Controller
│   ├── 9.2.1 — Centralized Automation Management
│   ├── 9.2.2 — AWX and Red Hat Ansible Automation Platform
│   ├── 9.2.3 — Organizations, Projects and Inventories
│   ├── 9.2.4 — Credentials and Execution Environments
│   └── 9.2.5 — Job Templates and Automation Execution
│
├── Lesson 9.3 — Enterprise Automation Workflows
│   ├── 9.3.1 — Workflow Job Templates
│   ├── 9.3.2 — Scheduled Automation Jobs
│   ├── 9.3.3 — Approvals and Conditional Workflow Paths
│   ├── 9.3.4 — Role-Based Access Control
│   └── 9.3.5 — Automation Controller API and Job Auditing
│
├── Lesson 9.4 — Event-Driven Ansible
│   ├── 9.4.1 — Event-Triggered Automation
│   ├── 9.4.2 — Event Sources
│   ├── 9.4.3 — Rulebooks and Event Conditions
│   ├── 9.4.4 — Triggering Automation Actions
│   └── 9.4.5 — Automated Incident Remediation
│
├── Lesson 9.5 — Ansible in CI/CD Pipelines
│   ├── 9.5.1 — Git-Based Automation Workflows
│   ├── 9.5.2 — Automated Syntax and Lint Checks
│   ├── 9.5.3 — Testing Roles Before Deployment
│   ├── 9.5.4 — Integrating Jenkins and GitHub Actions
│   └── 9.5.5 — Environment Promotion and Approval Gates
│
├── Lesson 9.6 — Project: Automated Linux Server Baseline
│   ├── 9.6.1 — Building the Managed Node Inventory
│   ├── 9.6.2 — Creating System Configuration Roles
│   ├── 9.6.3 — Configuring Packages, Users and Services
│   ├── 9.6.4 — Applying Security Baselines
│   └── 9.6.5 — Verifying Repeatable Server Configuration
│
├── Lesson 9.7 — Project: Multi-Tier Web Application
│   ├── 9.7.1 — Designing Web, Application and Database Groups
│   ├── 9.7.2 — Creating Reusable Infrastructure Roles
│   ├── 9.7.3 — Deploying Application Services
│   ├── 9.7.4 — Configuring Reverse Proxies and Databases
│   └── 9.7.5 — Validating Complete Application Functionality
│
├── Lesson 9.8 — Project: Cloud Infrastructure Automation
│   ├── 9.8.1 — Provisioning Cloud Resources
│   ├── 9.8.2 — Configuring Dynamic Inventory
│   ├── 9.8.3 — Applying Environment-Specific Configuration
│   ├── 9.8.4 — Implementing Secure Credential Management
│   └── 9.8.5 — Validating Infrastructure and Cleaning Up Resources
│
├── Lesson 9.9 — Project: Automated Patch Management
│   ├── 9.9.1 — Discovering Servers and Package Updates
│   ├── 9.9.2 — Planning Maintenance Batches
│   ├── 9.9.3 — Applying Updates and Controlled Reboots
│   ├── 9.9.4 — Performing Post-Patch Health Checks
│   └── 9.9.5 — Generating Patch Compliance Reports
│
└── Lesson 9.10 — Capstone: Enterprise Automation Platform
    ├── 9.10.1 — Designing the Automation Repository and Architecture
    ├── 9.10.2 — Integrating Inventories, Roles and Secrets
    ├── 9.10.3 — Building Tested CI/CD Automation Workflows
    ├── 9.10.4 — Centralizing Execution and Access Control
    └── 9.10.5 — Monitoring, Auditing and Maintaining Automation
```

---

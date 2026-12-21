# Android — Syllabus

**AST-style hierarchical knowledge tree | Beginner → Advanced**

- **Category:** Application Development
- **Sections:** 20
- **Lessons:** 100
- **Sublessons:** 600
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.
- Treat Android as an independent native application development curriculum using Kotlin and Jetpack Compose as the primary path, with Java and view-system interoperability, architecture, data, networking, background work, device APIs, security, testing, optimization, publishing and projects. Introduce prerequisites as needed and verify version-sensitive APIs and platform policies against official documentation when creating lessons.

## Complete syllabus tree

```text
Android
│
├── 01. Android Development Foundations
│   │
│   ├── Lesson 1.1 — Introduction to Android
│   │   ├── 1.1.1 — Android Operating System
│   │   ├── 1.1.2 — Android Application Ecosystem
│   │   ├── 1.1.3 — Android Application Components
│   │   ├── 1.1.4 — Android Devices and Form Factors
│   │   ├── 1.1.5 — Native, Web and Cross-Platform Applications
│   │   └── 1.1.6 — Android Development Workflow
│   │
│   ├── Lesson 1.2 — Android Architecture and Execution Environment
│   │   ├── 1.2.1 — Linux Kernel and Hardware Abstraction
│   │   ├── 1.2.2 — Native Libraries
│   │   ├── 1.2.3 — Android Runtime and App Processes
│   │   ├── 1.2.4 — Application Framework and System Services
│   │   ├── 1.2.5 — Application Sandbox
│   │   └── 1.2.6 — Application Installation and Execution
│   │
│   ├── Lesson 1.3 — Android Studio and Development Setup
│   │   ├── 1.3.1 — Android Studio Development Environment
│   │   ├── 1.3.2 — Android SDK and Platform Tools
│   │   ├── 1.3.3 — Creating a New Android Project
│   │   ├── 1.3.4 — Android Virtual Devices
│   │   ├── 1.3.5 — Connecting a Physical Device
│   │   └── 1.3.6 — Building and Running a First Application
│   │
│   ├── Lesson 1.4 — Android Project Structure
│   │   ├── 1.4.1 — Gradle Project and App Modules
│   │   ├── 1.4.2 — Kotlin Source Files
│   │   ├── 1.4.3 — Android Manifest
│   │   ├── 1.4.4 — Resources and Resource Identifiers
│   │   ├── 1.4.5 — Build Configuration and Dependencies
│   │   └── 1.4.6 — Debug and Release Build Variants
│   │
│   └── Lesson 1.5 — Android Application Debugging Basics
│       ├── 1.5.1 — Build Errors and Runtime Errors
│       ├── 1.5.2 — Logcat
│       ├── 1.5.3 — Debugger and Breakpoints
│       ├── 1.5.4 — Android Device Explorer and ADB Concepts
│       ├── 1.5.5 — Inspecting Application State
│       └── 1.5.6 — Diagnosing a Simple Application Crash
│
├── 02. Kotlin Programming for Android
│   │
│   ├── Lesson 2.1 — Kotlin Syntax and Data Types
│   │   ├── 2.1.1 — Variables and Constants
│   │   ├── 2.1.2 — Numeric, Boolean and String Types
│   │   ├── 2.1.3 — Type Inference
│   │   ├── 2.1.4 — Operators and Expressions
│   │   ├── 2.1.5 — String Templates
│   │   └── 2.1.6 — Type Conversion
│   │
│   ├── Lesson 2.2 — Control Flow and Functions
│   │   ├── 2.2.1 — If Expressions
│   │   ├── 2.2.2 — When Expressions
│   │   ├── 2.2.3 — Ranges and Loops
│   │   ├── 2.2.4 — Function Parameters and Return Values
│   │   ├── 2.2.5 — Default and Named Arguments
│   │   └── 2.2.6 — Scope and Local Variables
│   │
│   ├── Lesson 2.3 — Null Safety and Kotlin Collections
│   │   ├── 2.3.1 — Nullable and Non-Nullable Types
│   │   ├── 2.3.2 — Safe Calls and Elvis Operator
│   │   ├── 2.3.3 — Smart Casts and Null Checks
│   │   ├── 2.3.4 — Lists, Sets and Maps
│   │   ├── 2.3.5 — Mutable and Read-Only Collections
│   │   └── 2.3.6 — Collection Transformation Functions
│   │
│   ├── Lesson 2.4 — Object-Oriented Kotlin
│   │   ├── 2.4.1 — Classes and Objects
│   │   ├── 2.4.2 — Constructors and Properties
│   │   ├── 2.4.3 — Visibility and Encapsulation
│   │   ├── 2.4.4 — Inheritance and Interfaces
│   │   ├── 2.4.5 — Data Classes and Enums
│   │   └── 2.4.6 — Sealed Classes and Object Declarations
│   │
│   └── Lesson 2.5 — Functional and Idiomatic Kotlin
│       ├── 2.5.1 — Lambda Expressions
│       ├── 2.5.2 — Higher-Order Functions
│       ├── 2.5.3 — Extension Functions
│       ├── 2.5.4 — Generics
│       ├── 2.5.5 — Scope Functions
│       └── 2.5.6 — Exceptions and Result Handling
│
├── 03. Android Application Components and Lifecycle
│   │
│   ├── Lesson 3.1 — Activities and Application Lifecycle
│   │   ├── 3.1.1 — Activity Responsibilities
│   │   ├── 3.1.2 — Activity Lifecycle Callbacks
│   │   ├── 3.1.3 — Activity Creation and Destruction
│   │   ├── 3.1.4 — Foreground and Background Transitions
│   │   ├── 3.1.5 — Configuration Changes
│   │   └── 3.1.6 — Saving and Restoring Activity State
│   │
│   ├── Lesson 3.2 — Intents and Component Communication
│   │   ├── 3.2.1 — Explicit and Implicit Intents
│   │   ├── 3.2.2 — Intent Actions and Data
│   │   ├── 3.2.3 — Intent Extras
│   │   ├── 3.2.4 — Intent Filters
│   │   ├── 3.2.5 — Activity Result APIs
│   │   └── 3.2.6 — Safe Intent Handling
│   │
│   ├── Lesson 3.3 — Application Context and Resources
│   │   ├── 3.3.1 — Application and Activity Context
│   │   ├── 3.3.2 — Context Lifetime and Memory Leaks
│   │   ├── 3.3.3 — String and Color Resources
│   │   ├── 3.3.4 — Drawable and Font Resources
│   │   ├── 3.3.5 — Resource Qualifiers
│   │   └── 3.3.6 — Localization and Resource Resolution
│   │
│   ├── Lesson 3.4 — Android Services and Broadcast Receivers
│   │   ├── 3.4.1 — Service Responsibilities
│   │   ├── 3.4.2 — Started and Bound Service Concepts
│   │   ├── 3.4.3 — Foreground Service Concepts
│   │   ├── 3.4.4 — System and Application Broadcasts
│   │   ├── 3.4.5 — Broadcast Receiver Registration
│   │   └── 3.4.6 — Background Execution Constraints
│   │
│   └── Lesson 3.5 — View-Based UI and Fragment Foundations
│       ├── 3.5.1 — View Hierarchy and Layouts
│       ├── 3.5.2 — XML Layout Resources
│       ├── 3.5.3 — Activity and Fragment Relationships
│       ├── 3.5.4 — Fragment and View Lifecycles
│       ├── 3.5.5 — View Binding
│       └── 3.5.6 — Interoperability with Jetpack Compose
│
├── 04. Jetpack Compose UI Foundations
│   │
│   ├── Lesson 4.1 — Introduction to Jetpack Compose
│   │   ├── 4.1.1 — Declarative User Interfaces
│   │   ├── 4.1.2 — Composable Functions
│   │   ├── 4.1.3 — Composition and Recomposition
│   │   ├── 4.1.4 — Previewing Composables
│   │   ├── 4.1.5 — Parameters and Reusable Components
│   │   └── 4.1.6 — Compose Versus View-Based UI
│   │
│   ├── Lesson 4.2 — Compose Layout and Modifiers
│   │   ├── 4.2.1 — Row, Column and Box
│   │   ├── 4.2.2 — Size and Alignment
│   │   ├── 4.2.3 — Padding and Spacing
│   │   ├── 4.2.4 — Modifier Order
│   │   ├── 4.2.5 — Arrangement and Constraints
│   │   └── 4.2.6 — Building Responsive Layouts
│   │
│   ├── Lesson 4.3 — Compose UI Components
│   │   ├── 4.3.1 — Text and Icons
│   │   ├── 4.3.2 — Images and Content Scale
│   │   ├── 4.3.3 — Buttons and Click Handling
│   │   ├── 4.3.4 — Text Fields and User Input
│   │   ├── 4.3.5 — Cards and Surface
│   │   └── 4.3.6 — Dialogs, Snackbars and Progress Indicators
│   │
│   ├── Lesson 4.4 — Material Design and Compose Theming
│   │   ├── 4.4.1 — Material Design Principles
│   │   ├── 4.4.2 — Color Schemes
│   │   ├── 4.4.3 — Typography
│   │   ├── 4.4.4 — Shapes and Elevation
│   │   ├── 4.4.5 — Light and Dark Themes
│   │   └── 4.4.6 — Component Styling and Theme Consistency
│   │
│   └── Lesson 4.5 — State and User Interaction in Compose
│       ├── 4.5.1 — State and Mutable State
│       ├── 4.5.2 — Remembering State
│       ├── 4.5.3 — State Hoisting
│       ├── 4.5.4 — Unidirectional Data Flow
│       ├── 4.5.5 — User Events and Callbacks
│       └── 4.5.6 — Managing Form State and Validation
│
├── 05. Advanced Jetpack Compose and Adaptive UI
│   │
│   ├── Lesson 5.1 — Scrollable Lists and Grids
│   │   ├── 5.1.1 — LazyColumn and LazyRow
│   │   ├── 5.1.2 — Lazy Grid Layouts
│   │   ├── 5.1.3 — Item Keys and Stable Identity
│   │   ├── 5.1.4 — List Item Types and Reusable Content
│   │   ├── 5.1.5 — Scroll State and Item Position
│   │   └── 5.1.6 — Loading and Empty List States
│   │
│   ├── Lesson 5.2 — Compose State Persistence and Side Effects
│   │   ├── 5.2.1 — Remember and rememberSaveable
│   │   ├── 5.2.2 — Derived State
│   │   ├── 5.2.3 — LaunchedEffect
│   │   ├── 5.2.4 — DisposableEffect
│   │   ├── 5.2.5 — SideEffect and rememberUpdatedState
│   │   └── 5.2.6 — Managing Effect Lifecycles
│   │
│   ├── Lesson 5.3 — Gestures, Animation and Custom Drawing
│   │   ├── 5.3.1 — Pointer Input and Gesture Handling
│   │   ├── 5.3.2 — Drag and Scroll Interactions
│   │   ├── 5.3.3 — Animated Visibility and Content
│   │   ├── 5.3.4 — State-Driven Animations and Transitions
│   │   ├── 5.3.5 — Canvas and Drawing Operations
│   │   └── 5.3.6 — Accessible Motion and Gesture Alternatives
│   │
│   ├── Lesson 5.4 — Adaptive Layouts and Window Management
│   │   ├── 5.4.1 — Density-Independent and Scalable Pixels
│   │   ├── 5.4.2 — Window Size Classes
│   │   ├── 5.4.3 — Portrait and Landscape Layouts
│   │   ├── 5.4.4 — List-Detail and Multi-Pane Layouts
│   │   ├── 5.4.5 — System Bars, Insets and Edge-to-Edge Layouts
│   │   └── 5.4.6 — Supporting Tablets and Foldables
│   │
│   └── Lesson 5.5 — Accessible and Internationalized Interfaces
│       ├── 5.5.1 — Content Descriptions and Semantics
│       ├── 5.5.2 — Focus Order and Keyboard Navigation
│       ├── 5.5.3 — Touch Target Size and Contrast
│       ├── 5.5.4 — Font Scaling and Text Reflow
│       ├── 5.5.5 — Right-to-Left Layouts
│       └── 5.5.6 — Testing Screen Reader and Localization Behavior
│
├── 06. Navigation and Screen Management
│   │
│   ├── Lesson 6.1 — Navigation Fundamentals
│   │   ├── 6.1.1 — Screens and Navigation Destinations
│   │   ├── 6.1.2 — Navigation Graphs
│   │   ├── 6.1.3 — Routes and Navigation Controllers
│   │   ├── 6.1.4 — Navigation Back Stack
│   │   ├── 6.1.5 — Forward and Back Navigation
│   │   └── 6.1.6 — Single-Activity Application Structure
│   │
│   ├── Lesson 6.2 — Navigation Arguments and Result Handling
│   │   ├── 6.2.1 — Passing Destination Arguments
│   │   ├── 6.2.2 — Type-Safe Route Concepts
│   │   ├── 6.2.3 — Using Identifiers Instead of Large Objects
│   │   ├── 6.2.4 — Returning Results Between Destinations
│   │   ├── 6.2.5 — Restoring Arguments After Process Death
│   │   └── 6.2.6 — Validating Navigation Inputs
│   │
│   ├── Lesson 6.3 — App Navigation Patterns
│   │   ├── 6.3.1 — Top App Bars and Up Navigation
│   │   ├── 6.3.2 — Bottom Navigation Bars
│   │   ├── 6.3.3 — Navigation Drawers
│   │   ├── 6.3.4 — Nested Navigation Graphs
│   │   ├── 6.3.5 — Multiple Back Stacks
│   │   └── 6.3.6 — Adaptive Navigation Components
│   │
│   ├── Lesson 6.4 — Deep Links and App Links
│   │   ├── 6.4.1 — URI and Route Structure
│   │   ├── 6.4.2 — Handling Incoming Deep Links
│   │   ├── 6.4.3 — Verified Android App Links
│   │   ├── 6.4.4 — External Entry Point Validation
│   │   ├── 6.4.5 — Authentication-Aware Deep Link Routing
│   │   └── 6.4.6 — Testing Deep Links and Back Stack Behavior
│   │
│   └── Lesson 6.5 — Multi-Screen App State
│       ├── 6.5.1 — Screen State Ownership
│       ├── 6.5.2 — Shared State and Scoped ViewModels
│       ├── 6.5.3 — Navigation and Lifecycle Coordination
│       ├── 6.5.4 — Preserving Screen State
│       ├── 6.5.5 — Resetting Navigation After Logout
│       └── 6.5.6 — Designing a Complete Multi-Screen Flow
│
├── 07. Kotlin Coroutines, Flow and Asynchronous Programming
│   │
│   ├── Lesson 7.1 — Concurrency in Android
│   │   ├── 7.1.1 — Main Thread and UI Responsiveness
│   │   ├── 7.1.2 — Blocking Versus Non-Blocking Work
│   │   ├── 7.1.3 — Background Threads and Tasks
│   │   ├── 7.1.4 — Race Conditions and Shared State
│   │   ├── 7.1.5 — Application Lifecycle and Task Ownership
│   │   └── 7.1.6 — Choosing Asynchronous Execution Patterns
│   │
│   ├── Lesson 7.2 — Kotlin Coroutines Fundamentals
│   │   ├── 7.2.1 — Suspend Functions
│   │   ├── 7.2.2 — Coroutine Builders
│   │   ├── 7.2.3 — Coroutine Scopes and Jobs
│   │   ├── 7.2.4 — Dispatchers
│   │   ├── 7.2.5 — Structured Concurrency
│   │   └── 7.2.6 — Cancellation and Exception Handling
│   │
│   ├── Lesson 7.3 — Coroutine Coordination and Lifecycle
│   │   ├── 7.3.1 — Main-Safe Suspend Functions
│   │   ├── 7.3.2 — Sequential and Concurrent Tasks
│   │   ├── 7.3.3 — async and await
│   │   ├── 7.3.4 — Supervisor Scopes
│   │   ├── 7.3.5 — Lifecycle-Aware Coroutine Scopes
│   │   └── 7.3.6 — Timeouts and Resource Cleanup
│   │
│   ├── Lesson 7.4 — Kotlin Flow Fundamentals
│   │   ├── 7.4.1 — Cold Flows and Stream Collection
│   │   ├── 7.4.2 — Flow Builders and Operators
│   │   ├── 7.4.3 — StateFlow
│   │   ├── 7.4.4 — SharedFlow
│   │   ├── 7.4.5 — Combining and Transforming Streams
│   │   └── 7.4.6 — Lifecycle-Aware Flow Collection
│   │
│   └── Lesson 7.5 — Asynchronous UI State and Error Handling
│       ├── 7.5.1 — Representing Loading, Success and Error States
│       ├── 7.5.2 — Mapping Repository Results to UI State
│       ├── 7.5.3 — Debouncing Search Input
│       ├── 7.5.4 — Canceling Obsolete Requests
│       ├── 7.5.5 — Retry and Backoff Concepts
│       └── 7.5.6 — Testing Asynchronous State Transitions
│
├── 08. Android Application Architecture
│   │
│   ├── Lesson 8.1 — Android Architecture Principles
│   │   ├── 8.1.1 — Separation of Concerns
│   │   ├── 8.1.2 — UI and Data Layers
│   │   ├── 8.1.3 — Optional Domain Layer
│   │   ├── 8.1.4 — Data Ownership and Single Source of Truth
│   │   ├── 8.1.5 — Unidirectional Data Flow
│   │   └── 8.1.6 — Choosing Architecture for App Complexity
│   │
│   ├── Lesson 8.2 — ViewModel and Lifecycle-Aware State
│   │   ├── 8.2.1 — ViewModel Responsibilities
│   │   ├── 8.2.2 — ViewModel Lifecycle and Scope
│   │   ├── 8.2.3 — Immutable UI State
│   │   ├── 8.2.4 — Exposing StateFlow to Compose
│   │   ├── 8.2.5 — SavedStateHandle
│   │   └── 8.2.6 — Handling UI Actions and State Changes
│   │
│   ├── Lesson 8.3 — Repository and Data Source Pattern
│   │   ├── 8.3.1 — Repository Responsibilities
│   │   ├── 8.3.2 — Local and Remote Data Sources
│   │   ├── 8.3.3 — Data Transfer and Domain Models
│   │   ├── 8.3.4 — Model Mapping
│   │   ├── 8.3.5 — Caching and Data Synchronization
│   │   └── 8.3.6 — Testable Repository Interfaces
│   │
│   ├── Lesson 8.4 — Domain Logic and Modular Architecture
│   │   ├── 8.4.1 — Use Cases and Interactors
│   │   ├── 8.4.2 — Business Rules Outside UI Components
│   │   ├── 8.4.3 — Dependency Direction
│   │   ├── 8.4.4 — Feature and Core Modules
│   │   ├── 8.4.5 — Reusable Application Modules
│   │   └── 8.4.6 — Balancing Modularity and Simplicity
│   │
│   └── Lesson 8.5 — Dependency Injection with Hilt
│       ├── 8.5.1 — Dependency Injection Fundamentals
│       ├── 8.5.2 — Constructor Injection
│       ├── 8.5.3 — Dependency Providers and Bindings
│       ├── 8.5.4 — Hilt Components and Scopes
│       ├── 8.5.5 — Injecting ViewModels and Repositories
│       └── 8.5.6 — Replacing Dependencies in Tests
│
├── 09. Local Storage and Databases
│   │
│   ├── Lesson 9.1 — Android Storage Fundamentals
│   │   ├── 9.1.1 — App-Specific Internal Storage
│   │   ├── 9.1.2 — App-Specific External Storage
│   │   ├── 9.1.3 — Shared Storage and Scoped Storage
│   │   ├── 9.1.4 — Storage Access Framework
│   │   ├── 9.1.5 — MediaStore and Shared Media
│   │   └── 9.1.6 — Choosing a Storage Mechanism
│   │
│   ├── Lesson 9.2 — Preferences and DataStore
│   │   ├── 9.2.1 — Key-Value Preferences
│   │   ├── 9.2.2 — Preferences DataStore
│   │   ├── 9.2.3 — Typed DataStore Concepts
│   │   ├── 9.2.4 — Reading and Writing Preferences
│   │   ├── 9.2.5 — Observing Preference Changes with Flow
│   │   └── 9.2.6 — Migrating Legacy SharedPreferences
│   │
│   ├── Lesson 9.3 — SQLite and Relational Data
│   │   ├── 9.3.1 — Tables, Columns and Rows
│   │   ├── 9.3.2 — Primary and Foreign Keys
│   │   ├── 9.3.3 — SQL Queries and Filtering
│   │   ├── 9.3.4 — Insert, Update and Delete Operations
│   │   ├── 9.3.5 — Transactions and Constraints
│   │   └── 9.3.6 — Designing a Local Database Schema
│   │
│   ├── Lesson 9.4 — Room Database Fundamentals
│   │   ├── 9.4.1 — Room Entities
│   │   ├── 9.4.2 — Data Access Objects
│   │   ├── 9.4.3 — Database Definition and Configuration
│   │   ├── 9.4.4 — CRUD Operations
│   │   ├── 9.4.5 — Observable Queries with Flow
│   │   └── 9.4.6 — Connecting Room to a Repository
│   │
│   └── Lesson 9.5 — Room Relationships and Migrations
│       ├── 9.5.1 — One-to-Many and Many-to-Many Relationships
│       ├── 9.5.2 — Embedded and Related Entities
│       ├── 9.5.3 — Indexes and Query Performance
│       ├── 9.5.4 — Transactions and Atomic Updates
│       ├── 9.5.5 — Schema Versions and Migrations
│       └── 9.5.6 — Testing Database Integrity and Upgrades
│
├── 10. Networking, REST APIs and Offline-First Applications
│   │
│   ├── Lesson 10.1 — HTTP and API Foundations
│   │   ├── 10.1.1 — Client-Server Communication
│   │   ├── 10.1.2 — HTTP Methods and Status Codes
│   │   ├── 10.1.3 — Request Headers and Bodies
│   │   ├── 10.1.4 — JSON Serialization and Deserialization
│   │   ├── 10.1.5 — API Authentication Concepts
│   │   └── 10.1.6 — Network Permissions and Connectivity
│   │
│   ├── Lesson 10.2 — API Communication with Retrofit and OkHttp
│   │   ├── 10.2.1 — HTTP Client Configuration
│   │   ├── 10.2.2 — Retrofit Service Interfaces
│   │   ├── 10.2.3 — Path and Query Parameters
│   │   ├── 10.2.4 — Request and Response Models
│   │   ├── 10.2.5 — Interceptors and Timeouts
│   │   └── 10.2.6 — Mapping Responses and Network Exceptions
│   │
│   ├── Lesson 10.3 — Remote Data and Network Reliability
│   │   ├── 10.3.1 — Network Data Transfer Objects
│   │   ├── 10.3.2 — Response Validation and Error Mapping
│   │   ├── 10.3.3 — Loading, Success and Error Presentation
│   │   ├── 10.3.4 — Timeout and Retry Policies
│   │   ├── 10.3.5 — Request Cancellation
│   │   └── 10.3.6 — Monitoring Network Connectivity
│   │
│   ├── Lesson 10.4 — Pagination and Image Loading
│   │   ├── 10.4.1 — Limit and Cursor-Based Pagination
│   │   ├── 10.4.2 — Paging Library Concepts
│   │   ├── 10.4.3 — Paging Sources and Load States
│   │   ├── 10.4.4 — Remote Data and Local Cache Coordination
│   │   ├── 10.4.5 — Asynchronous Image Loading
│   │   └── 10.4.6 — Image Caching and Placeholder States
│   │
│   └── Lesson 10.5 — Offline-First Architecture and Synchronization
│       ├── 10.5.1 — Local Database as Source of Truth
│       ├── 10.5.2 — Caching and Data Freshness
│       ├── 10.5.3 — Queued Local Changes
│       ├── 10.5.4 — Incremental Synchronization
│       ├── 10.5.5 — Conflict Resolution and Idempotency
│       └── 10.5.6 — Handling Offline and Reconnected States
│
├── 11. Background Work, Notifications and System Integration
│   │
│   ├── Lesson 11.1 — Background Execution Fundamentals
│   │   ├── 11.1.1 — Foreground and Background App States
│   │   ├── 11.1.2 — Immediate and Deferred Work
│   │   ├── 11.1.3 — Process Death and Task Persistence
│   │   ├── 11.1.4 — Battery and Network Constraints
│   │   ├── 11.1.5 — Background Execution Limitations
│   │   └── 11.1.6 — Selecting the Right Background Work API
│   │
│   ├── Lesson 11.2 — WorkManager and Scheduled Tasks
│   │   ├── 11.2.1 — Work Requests and Workers
│   │   ├── 11.2.2 — One-Time and Periodic Work
│   │   ├── 11.2.3 — Work Constraints
│   │   ├── 11.2.4 — Unique Work and Work Chains
│   │   ├── 11.2.5 — Retry Policies and Work Outcomes
│   │   └── 11.2.6 — Observing and Testing Scheduled Work
│   │
│   ├── Lesson 11.3 — Foreground Services and Long-Running Tasks
│   │   ├── 11.3.1 — User-Visible Long-Running Work
│   │   ├── 11.3.2 — Foreground Service Types
│   │   ├── 11.3.3 — Service Lifecycle and Notifications
│   │   ├── 11.3.4 — Stopping and Canceling Work
│   │   ├── 11.3.5 — Handling Platform Restrictions
│   │   └── 11.3.6 — Choosing Alternatives to Foreground Services
│   │
│   ├── Lesson 11.4 — Local Notifications and Reminders
│   │   ├── 11.4.1 — Notification Channels
│   │   ├── 11.4.2 — Notification Content and Actions
│   │   ├── 11.4.3 — Notification Permission Handling
│   │   ├── 11.4.4 — PendingIntent Concepts
│   │   ├── 11.4.5 — Alarm Scheduling and Exact Alarm Constraints
│   │   └── 11.4.6 — User-Controlled Notification Preferences
│   │
│   └── Lesson 11.5 — System Sharing and Content Providers
│       ├── 11.5.1 — Sharing Text and Files
│       ├── 11.5.2 — Android Sharesheet
│       ├── 11.5.3 — Content URIs and FileProvider
│       ├── 11.5.4 — Content Resolver Queries
│       ├── 11.5.5 — Content Provider Permissions
│       └── 11.5.6 — Safe Cross-Application Data Exchange
│
├── 12. Device Capabilities, Permissions and Hardware
│   │
│   ├── Lesson 12.1 — Android Permission Model
│   │   ├── 12.1.1 — Manifest Permissions
│   │   ├── 12.1.2 — Runtime Permissions
│   │   ├── 12.1.3 — Permission Requests and Rationale
│   │   ├── 12.1.4 — Approximate and Precise Access
│   │   ├── 12.1.5 — Handling Denial and Revocation
│   │   └── 12.1.6 — Minimizing Permission Requirements
│   │
│   ├── Lesson 12.2 — Camera and Photo Capture
│   │   ├── 12.2.1 — Camera Hardware and App Lifecycle
│   │   ├── 12.2.2 — CameraX Preview
│   │   ├── 12.2.3 — Image Capture
│   │   ├── 12.2.4 — Selecting Photos with System Pickers
│   │   ├── 12.2.5 — Image Rotation and Orientation
│   │   └── 12.2.6 — Permission-Aware Camera Workflows
│   │
│   ├── Lesson 12.3 — Location and Mapping
│   │   ├── 12.3.1 — Location Sources and Accuracy
│   │   ├── 12.3.2 — Location Permission and Consent
│   │   ├── 12.3.3 — Fused Location Concepts
│   │   ├── 12.3.4 — Map Display and Markers
│   │   ├── 12.3.5 — Geofencing and Background Location Constraints
│   │   └── 12.3.6 — Power-Efficient Location Updates
│   │
│   ├── Lesson 12.4 — Motion, Environment and Other Sensors
│   │   ├── 12.4.1 — Accelerometer and Gyroscope
│   │   ├── 12.4.2 — Light and Proximity Sensors
│   │   ├── 12.4.3 — Sensor Events and Sampling Rates
│   │   ├── 12.4.4 — Coordinate Systems and Orientation
│   │   ├── 12.4.5 — Lifecycle-Aware Sensor Registration
│   │   └── 12.4.6 — Handling Device Capability Differences
│   │
│   └── Lesson 12.5 — Bluetooth, NFC and Connectivity
│       ├── 12.5.1 — Bluetooth Classic and Bluetooth Low Energy
│       ├── 12.5.2 — Device Discovery and Connections
│       ├── 12.5.3 — BLE Services and Characteristics
│       ├── 12.5.4 — NFC Tags and Data Exchange
│       ├── 12.5.5 — Connectivity Permissions and User Consent
│       └── 12.5.6 — Handling Connection Loss and Resource Cleanup
│
├── 13. Cloud Services, Authentication and Application Integrations
│   │
│   ├── Lesson 13.1 — User Authentication and Account Management
│   │   ├── 13.1.1 — Registration and Sign-In Workflows
│   │   ├── 13.1.2 — Password and Passkey Concepts
│   │   ├── 13.1.3 — Credential Manager
│   │   ├── 13.1.4 — OAuth and OpenID Connect Concepts
│   │   ├── 13.1.5 — Session and Token Lifecycle
│   │   └── 13.1.6 — Sign-Out and Account Deletion
│   │
│   ├── Lesson 13.2 — Firebase and Managed Backend Services
│   │   ├── 13.2.1 — Firebase Project and App Configuration
│   │   ├── 13.2.2 — Firebase Authentication Concepts
│   │   ├── 13.2.3 — Cloud Firestore Data Model
│   │   ├── 13.2.4 — Realtime Database Concepts
│   │   ├── 13.2.5 — Cloud Storage Integration
│   │   └── 13.2.6 — Backend Security Rules and Emulator Testing
│   │
│   ├── Lesson 13.3 — Push Notifications and Remote Messaging
│   │   ├── 13.3.1 — Firebase Cloud Messaging Architecture
│   │   ├── 13.3.2 — Registration Tokens
│   │   ├── 13.3.3 — Notification and Data Message Concepts
│   │   ├── 13.3.4 — Foreground and Background Message Handling
│   │   ├── 13.3.5 — Notification Routing and Deep Links
│   │   └── 13.3.6 — Token Lifecycle and User Notification Preferences
│   │
│   ├── Lesson 13.4 — Media Playback and Recording
│   │   ├── 13.4.1 — Media3 and Player Architecture
│   │   ├── 13.4.2 — Audio and Video Playback
│   │   ├── 13.4.3 — Media Session and Playback Controls
│   │   ├── 13.4.4 — Audio Focus and Playback Lifecycle
│   │   ├── 13.4.5 — Microphone Access and Audio Recording
│   │   └── 13.4.6 — Handling Media Sources and Playback Failures
│   │
│   └── Lesson 13.5 — App Commerce and External Service Integration
│       ├── 13.5.1 — In-App Products and Subscriptions
│       ├── 13.5.2 — Play Billing Flow Concepts
│       ├── 13.5.3 — Purchase Verification and Entitlements
│       ├── 13.5.4 — Restoring Purchases and Handling Pending States
│       ├── 13.5.5 — Integrating External Services Through SDKs
│       └── 13.5.6 — Consent, Error Handling and Commerce Testing
│
├── 14. Android Application Security and Privacy
│   │
│   ├── Lesson 14.1 — Android Security Foundations
│   │   ├── 14.1.1 — Application Isolation and UID Boundaries
│   │   ├── 14.1.2 — Component Export and Access Restrictions
│   │   ├── 14.1.3 — Trust Boundaries and Threat Modeling
│   │   ├── 14.1.4 — Secure Intent and PendingIntent Configuration
│   │   ├── 14.1.5 — Input Validation and Untrusted Data
│   │   └── 14.1.6 — Least-Privilege Application Design
│   │
│   ├── Lesson 14.2 — Secure Local Data and Credentials
│   │   ├── 14.2.1 — Sensitive Data Classification
│   │   ├── 14.2.2 — Secure Token Handling
│   │   ├── 14.2.3 — Android Keystore and Cryptographic Keys
│   │   ├── 14.2.4 — Encryption of Sensitive Stored Data
│   │   ├── 14.2.5 — Backup and Restore Security
│   │   └── 14.2.6 — Avoiding Secrets in Source Code and Logs
│   │
│   ├── Lesson 14.3 — Secure Networking and API Access
│   │   ├── 14.3.1 — HTTPS and TLS Concepts
│   │   ├── 14.3.2 — Network Security Configuration
│   │   ├── 14.3.3 — Certificate Validation
│   │   ├── 14.3.4 — OAuth Token Protection and Refresh
│   │   ├── 14.3.5 — Server-Side Authorization
│   │   └── 14.3.6 — Handling Network Security Failures
│   │
│   ├── Lesson 14.4 — Privacy and User Data Protection
│   │   ├── 14.4.1 — Data Minimization
│   │   ├── 14.4.2 — Clear Permission and Consent Flows
│   │   ├── 14.4.3 — User Data Access and Deletion
│   │   ├── 14.4.4 — Privacy-Aware Analytics
│   │   ├── 14.4.5 — Third-Party SDK Data Practices
│   │   └── 14.4.6 — Preparing Data Handling Disclosures
│   │
│   └── Lesson 14.5 — Application Integrity and Dependency Security
│       ├── 14.5.1 — Application Signing Concepts
│       ├── 14.5.2 — Dependency Vulnerability Management
│       ├── 14.5.3 — R8 Obfuscation and Its Limitations
│       ├── 14.5.4 — App Integrity Attestation Concepts
│       ├── 14.5.5 — Secure WebView Configuration
│       └── 14.5.6 — Security Testing and Vulnerability Remediation
│
├── 15. Android Testing and Quality Assurance
│   │
│   ├── Lesson 15.1 — Android Testing Fundamentals
│   │   ├── 15.1.1 — Testing Pyramid and Test Scope
│   │   ├── 15.1.2 — Local JVM Tests
│   │   ├── 15.1.3 — Instrumented Tests
│   │   ├── 15.1.4 — Test Doubles, Fakes and Mocks
│   │   ├── 15.1.5 — Testable Architecture
│   │   └── 15.1.6 — Creating Repeatable Test Cases
│   │
│   ├── Lesson 15.2 — Unit Testing Kotlin and ViewModels
│   │   ├── 15.2.1 — JUnit Assertions and Test Fixtures
│   │   ├── 15.2.2 — Testing Pure Business Logic
│   │   ├── 15.2.3 — Testing Repository Behavior
│   │   ├── 15.2.4 — Coroutine Test Dispatchers
│   │   ├── 15.2.5 — Testing StateFlow and UI State
│   │   └── 15.2.6 — Testing Loading, Error and Edge Cases
│   │
│   ├── Lesson 15.3 — Compose UI and Instrumentation Testing
│   │   ├── 15.3.1 — Compose Test Rules
│   │   ├── 15.3.2 — Semantics-Based Node Selection
│   │   ├── 15.3.3 — Click and Input Actions
│   │   ├── 15.3.4 — Assertions and Synchronization
│   │   ├── 15.3.5 — Navigation and Multi-Screen Tests
│   │   └── 15.3.6 — Testing Accessibility and Configuration Changes
│   │
│   ├── Lesson 15.4 — Integration and End-to-End Testing
│   │   ├── 15.4.1 — Testing Room Databases
│   │   ├── 15.4.2 — Fake and Mock HTTP Servers
│   │   ├── 15.4.3 — Dependency Injection Test Replacements
│   │   ├── 15.4.4 — WorkManager Testing
│   │   ├── 15.4.5 — Offline and Network Failure Scenarios
│   │   └── 15.4.6 — Validating Complete User Workflows
│   │
│   └── Lesson 15.5 — Quality Gates and Compatibility Testing
│       ├── 15.5.1 — Device and OS Version Test Matrices
│       ├── 15.5.2 — Emulator and Physical Device Testing
│       ├── 15.5.3 — Screenshot and Visual Regression Concepts
│       ├── 15.5.4 — Locale, Font Scale and Window Size Testing
│       ├── 15.5.5 — Crash and ANR Reproduction
│       └── 15.5.6 — Automating Tests in Continuous Integration
│
├── 16. Debugging, Performance and Resource Optimization
│   │
│   ├── Lesson 16.1 — Systematic Android Debugging
│   │   ├── 16.1.1 — Reading Stack Traces
│   │   ├── 16.1.2 — Exception and Crash Diagnosis
│   │   ├── 16.1.3 — Reproducing Device-Specific Bugs
│   │   ├── 16.1.4 — Inspecting Activity and Process State
│   │   ├── 16.1.5 — Layout Inspector and UI Debugging
│   │   └── 16.1.6 — Using Logs and Breakpoints to Verify Fixes
│   │
│   ├── Lesson 16.2 — Memory Management and Leak Detection
│   │   ├── 16.2.1 — Object Allocation and Garbage Collection
│   │   ├── 16.2.2 — Activity and Context Leaks
│   │   ├── 16.2.3 — Memory Profiler and Heap Dumps
│   │   ├── 16.2.4 — Large Bitmap and Collection Memory Use
│   │   ├── 16.2.5 — Lifecycle-Aware Resource Cleanup
│   │   └── 16.2.6 — Measuring Memory Before and After Optimization
│   │
│   ├── Lesson 16.3 — UI Rendering and Compose Performance
│   │   ├── 16.3.1 — Frame Rendering and Frame Time
│   │   ├── 16.3.2 — Composition, Layout and Drawing Phases
│   │   ├── 16.3.3 — Unnecessary Recomposition
│   │   ├── 16.3.4 — Stable State and List Item Keys
│   │   ├── 16.3.5 — Diagnosing Jank with Traces
│   │   └── 16.3.6 — Optimizing Rendering Based on Measurements
│   │
│   ├── Lesson 16.4 — Startup, CPU and Network Performance
│   │   ├── 16.4.1 — Cold, Warm and Hot Startup
│   │   ├── 16.4.2 — Lazy Initialization and Main-Thread Work
│   │   ├── 16.4.3 — CPU Profiling and System Tracing
│   │   ├── 16.4.4 — Network Request and Payload Optimization
│   │   ├── 16.4.5 — Baseline Profiles and Benchmark Concepts
│   │   └── 16.4.6 — Measuring Startup and Interaction Latency
│   │
│   └── Lesson 16.5 — Battery, Storage and Application Size
│       ├── 16.5.1 — Wakeups and Background Energy Costs
│       ├── 16.5.2 — Efficient Scheduling and Sensor Use
│       ├── 16.5.3 — Network Batching and Caching
│       ├── 16.5.4 — Resource Shrinking and Code Optimization
│       ├── 16.5.5 — Managing Disk Cache and Download Size
│       └── 16.5.6 — Evaluating Performance and Resource Trade-Offs
│
├── 17. Advanced Android Development and Platform Extensions
│   │
│   ├── Lesson 17.1 — Legacy Android and Java Interoperability
│   │   ├── 17.1.1 — Java and Kotlin Interoperability
│   │   ├── 17.1.2 — XML Layouts and RecyclerView
│   │   ├── 17.1.3 — ConstraintLayout Concepts
│   │   ├── 17.1.4 — Fragment-Based Navigation
│   │   ├── 17.1.5 — Embedding Compose in Views and Views in Compose
│   │   └── 17.1.6 — Incremental Legacy UI Migration
│   │
│   ├── Lesson 17.2 — Custom Components and Design Systems
│   │   ├── 17.2.1 — Reusable Composable APIs
│   │   ├── 17.2.2 — Design Tokens and Theme Extensions
│   │   ├── 17.2.3 — Custom Layout Measurement
│   │   ├── 17.2.4 — Drawing and Graphics Modifiers
│   │   ├── 17.2.5 — Component State and Accessibility
│   │   └── 17.2.6 — Documenting and Testing Design System Components
│   │
│   ├── Lesson 17.3 — Android Widgets and System Surfaces
│   │   ├── 17.3.1 — App Widgets and Glance Concepts
│   │   ├── 17.3.2 — Widget State and Update Scheduling
│   │   ├── 17.3.3 — App Shortcuts
│   │   ├── 17.3.4 — Quick Settings Tiles
│   │   ├── 17.3.5 — System Sharing and Entry Points
│   │   └── 17.3.6 — Designing Lightweight System Experiences
│   │
│   ├── Lesson 17.4 — Android Beyond Smartphones
│   │   ├── 17.4.1 — Wear OS Application Concepts
│   │   ├── 17.4.2 — Android TV and Remote Navigation
│   │   ├── 17.4.3 — Android Auto and Android Automotive Concepts
│   │   ├── 17.4.4 — Large Screen and Desktop Windowing
│   │   ├── 17.4.5 — Cross-Device Continuity
│   │   └── 17.4.6 — Selecting Device-Specific Interaction Patterns
│   │
│   └── Lesson 17.5 — On-Device ML and Native Integration
│       ├── 17.5.1 — On-Device and Cloud Inference
│       ├── 17.5.2 — ML Kit Vision and Text Recognition Concepts
│       ├── 17.5.3 — Model Input and Output Processing
│       ├── 17.5.4 — LiteRT Inference Concepts
│       ├── 17.5.5 — Android NDK and JNI Concepts
│       └── 17.5.6 — Evaluating Privacy, Latency and Resource Trade-Offs
│
├── 18. Build Engineering, Release and Google Play Distribution
│   │
│   ├── Lesson 18.1 — Gradle and Android Build Engineering
│   │   ├── 18.1.1 — Gradle Build Lifecycle
│   │   ├── 18.1.2 — Android Gradle Plugin
│   │   ├── 18.1.3 — Dependency and Version Catalog Management
│   │   ├── 18.1.4 — Product Flavors and Build Types
│   │   ├── 18.1.5 — Build Variants and Environment Configuration
│   │   └── 18.1.6 — Build Reproducibility and Dependency Resolution
│   │
│   ├── Lesson 18.2 — Application Packaging and Signing
│   │   ├── 18.2.1 — APK and Android App Bundles
│   │   ├── 18.2.2 — Application ID and Namespace
│   │   ├── 18.2.3 — Version Code and Version Name
│   │   ├── 18.2.4 — Debug and Release Signing
│   │   ├── 18.2.5 — Play App Signing Concepts
│   │   └── 18.2.6 — Protecting Signing Keys and Build Credentials
│   │
│   ├── Lesson 18.3 — Continuous Integration and Delivery
│   │   ├── 18.3.1 — Source Control and Branching
│   │   ├── 18.3.2 — Automated Android Builds
│   │   ├── 18.3.3 — Automated Lint and Test Execution
│   │   ├── 18.3.4 — Managing CI Secrets
│   │   ├── 18.3.5 — Generating Signed Release Artifacts
│   │   └── 18.3.6 — Automated Internal Release Workflows
│   │
│   ├── Lesson 18.4 — Google Play Publishing and App Review
│   │   ├── 18.4.1 — Play Console and App Setup
│   │   ├── 18.4.2 — Store Listing and App Assets
│   │   ├── 18.4.3 — Testing Tracks and Release Channels
│   │   ├── 18.4.4 — Data Safety and Permission Declarations
│   │   ├── 18.4.5 — Target SDK and Policy Verification
│   │   └── 18.4.6 — Submitting an App for Review
│   │
│   └── Lesson 18.5 — Production Rollouts and Maintenance
│       ├── 18.5.1 — Staged Rollouts and Release Monitoring
│       ├── 18.5.2 — Crash and ANR Monitoring
│       ├── 18.5.3 — User Feedback and App Ratings
│       ├── 18.5.4 — Hotfix and Roll-Forward Planning
│       ├── 18.5.5 — Database and API Compatibility Across Versions
│       └── 18.5.6 — Long-Term Dependency and Platform Updates
│
├── 19. Professional Android Engineering Practices
│   │
│   ├── Lesson 19.1 — Planning and Designing Android Applications
│   │   ├── 19.1.1 — Defining User Problems and App Requirements
│   │   ├── 19.1.2 — User Journeys and Screen Flows
│   │   ├── 19.1.3 — Wireframes and Design Handoff
│   │   ├── 19.1.4 — Device and Offline Requirements
│   │   ├── 19.1.5 — Architecture and Technology Selection
│   │   └── 19.1.6 — Estimating Work and Planning Milestones
│   │
│   ├── Lesson 19.2 — Maintaining Production Codebases
│   │   ├── 19.2.1 — Naming, Formatting and Kotlin Conventions
│   │   ├── 19.2.2 — Feature-Based Package Organization
│   │   ├── 19.2.3 — Code Review and Refactoring
│   │   ├── 19.2.4 — Handling Technical Debt
│   │   ├── 19.2.5 — Documenting Architecture Decisions
│   │   └── 19.2.6 — Managing Backward-Compatible Changes
│   │
│   ├── Lesson 19.3 — Application Analytics and Product Feedback
│   │   ├── 19.3.1 — Event Tracking and Measurement Plans
│   │   ├── 19.3.2 — Activation and Retention Metrics
│   │   ├── 19.3.3 — Crash Reporting and Diagnostics
│   │   ├── 19.3.4 — Consent and Data Minimization
│   │   ├── 19.3.5 — Feature Flags and Remote Configuration
│   │   └── 19.3.6 — Using Analytics to Prioritize Improvements
│   │
│   ├── Lesson 19.4 — Enterprise Android Application Development
│   │   ├── 19.4.1 — Enterprise Identity and Managed Devices
│   │   ├── 19.4.2 — Work Profiles and Managed Configurations
│   │   ├── 19.4.3 — Offline Field Workflows
│   │   ├── 19.4.4 — Secure Corporate API Integration
│   │   ├── 19.4.5 — Enterprise Distribution Concepts
│   │   └── 19.4.6 — Operational Handoff and Support
│   │
│   └── Lesson 19.5 — Android Developer Career and Portfolio
│       ├── 19.5.1 — Android Developer Role and Skill Expectations
│       ├── 19.5.2 — Building a Portfolio of Complete Apps
│       ├── 19.5.3 — Kotlin and Android Coding Interview Preparation
│       ├── 19.5.4 — Lifecycle and Architecture Interview Cases
│       ├── 19.5.5 — Mobile System Design Exercises
│       └── 19.5.6 — Presenting Projects with Test and Performance Evidence
│
└── 20. Real-World Android Application Projects
    │
    ├── Lesson 20.1 — Project — Personal Task and Notes Application
    │   ├── 20.1.1 — Design Multi-Screen Compose UI
    │   ├── 20.1.2 — Implement Task and Note Data Models
    │   ├── 20.1.3 — Store Data with Room and DataStore
    │   ├── 20.1.4 — Add Search, Filtering and Due-Date Reminders
    │   ├── 20.1.5 — Test ViewModels and UI Flows
    │   └── 20.1.6 — Package a Working Offline Application
    │
    ├── Lesson 20.2 — Project — API-Driven Content Application
    │   ├── 20.2.1 — Design List and Detail Screens
    │   ├── 20.2.2 — Integrate a REST API with Retrofit
    │   ├── 20.2.3 — Implement Repository and Paging
    │   ├── 20.2.4 — Add Image Loading and Local Caching
    │   ├── 20.2.5 — Handle Offline, Loading and Error States
    │   └── 20.2.6 — Test Networking and Navigation
    │
    ├── Lesson 20.3 — Project — Location-Based Field Reporting App
    │   ├── 20.3.1 — Design Permission-Aware Report Submission
    │   ├── 20.3.2 — Capture Photos and Location with Consent
    │   ├── 20.3.3 — Store Draft Reports in Room
    │   ├── 20.3.4 — Synchronize Reports with WorkManager
    │   ├── 20.3.5 — Handle Network Failures and User Feedback
    │   └── 20.3.6 — Verify Privacy and Background Work Behavior
    │
    ├── Lesson 20.4 — Project — Authenticated Commerce Catalog App
    │   ├── 20.4.1 — Build Product Catalog and Detail Screens
    │   ├── 20.4.2 — Implement User Authentication
    │   ├── 20.4.3 — Manage Cart and Order State
    │   ├── 20.4.4 — Integrate a Mock Checkout or Billing Sandbox
    │   ├── 20.4.5 — Test Authentication, Errors and Purchase States
    │   └── 20.4.6 — Measure UI Performance and Prepare Release Artifacts
    │
    └── Lesson 20.5 — Capstone — Production-Ready Android Application
        ├── 20.5.1 — Define Requirements, Architecture and Success Criteria
        ├── 20.5.2 — Implement Compose UI, Navigation and Data Layers
        ├── 20.5.3 — Integrate Remote Services and Offline Synchronization
        ├── 20.5.4 — Apply Security, Privacy and Accessibility Controls
        ├── 20.5.5 — Automate Tests and Measure Performance
        └── 20.5.6 — Prepare a Signed Release, Documentation and Portfolio Demonstration
```

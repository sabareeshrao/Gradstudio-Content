# iOS — Syllabus

**AST-style hierarchical knowledge tree | Beginner → Advanced**

- **Category:** Application Development
- **Sections:** 19
- **Lessons:** 95
- **Sublessons:** 570
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.
- Treat iOS as an independent native application development curriculum using Swift and SwiftUI as the primary path, with UIKit interoperability, architecture, concurrency, persistence, networking, device features, security, testing, performance, publishing and projects. Introduce prerequisites as needed and verify version-sensitive APIs and platform policies against official documentation when creating lessons.

## Complete syllabus tree

```text
iOS
│
├── 01. iOS Development Foundations
│   │
│   ├── Lesson 1.1 — Introduction to iOS Development
│   │   ├── 1.1.1 — iOS Operating System and Ecosystem
│   │   ├── 1.1.2 — iPhone and iPad Application Experiences
│   │   ├── 1.1.3 — Native and Cross-Platform Applications
│   │   ├── 1.1.4 — Apple Developer Tools and SDKs
│   │   ├── 1.1.5 — iOS Application Development Lifecycle
│   │   └── 1.1.6 — Examples of Native iOS Applications
│   │
│   ├── Lesson 1.2 — iOS Platform Architecture
│   │   ├── 1.2.1 — Darwin Kernel and System Foundations
│   │   ├── 1.2.2 — Core OS and Core Services
│   │   ├── 1.2.3 — Media and Application Frameworks
│   │   ├── 1.2.4 — Application Processes and Sandbox
│   │   ├── 1.2.5 — System Frameworks and Hardware Access
│   │   └── 1.2.6 — Application Installation and Launch
│   │
│   ├── Lesson 1.3 — Xcode and Development Environment
│   │   ├── 1.3.1 — Xcode Workspace and Editors
│   │   ├── 1.3.2 — Installing SDKs and Platform Runtimes
│   │   ├── 1.3.3 — Creating an iOS Project
│   │   ├── 1.3.4 — iOS Simulator
│   │   ├── 1.3.5 — Running on a Physical Device
│   │   └── 1.3.6 — Building and Debugging a First Application
│   │
│   ├── Lesson 1.4 — iOS Project Structure and Build Configuration
│   │   ├── 1.4.1 — Projects, Targets and Schemes
│   │   ├── 1.4.2 — Swift Source Files and Entry Points
│   │   ├── 1.4.3 — Asset Catalogs and Resources
│   │   ├── 1.4.4 — Application Configuration and Info.plist
│   │   ├── 1.4.5 — Bundle Identifiers and Build Settings
│   │   └── 1.4.6 — Debug and Release Configurations
│   │
│   └── Lesson 1.5 — iOS Debugging Fundamentals
│       ├── 1.5.1 — Build-Time and Runtime Errors
│       ├── 1.5.2 — Xcode Debugger and Breakpoints
│       ├── 1.5.3 — Console Output and Unified Logging
│       ├── 1.5.4 — Inspecting Variables and Views
│       ├── 1.5.5 — Simulator and Device Diagnostics
│       └── 1.5.6 — Diagnosing a Simple App Crash
│
├── 02. Swift Programming Fundamentals
│   │
│   ├── Lesson 2.1 — Swift Syntax and Data Types
│   │   ├── 2.1.1 — Constants and Variables
│   │   ├── 2.1.2 — Integer, Floating-Point and Boolean Types
│   │   ├── 2.1.3 — Strings and Characters
│   │   ├── 2.1.4 — Type Inference and Annotations
│   │   ├── 2.1.5 — Operators and Expressions
│   │   └── 2.1.6 — Type Conversion and String Interpolation
│   │
│   ├── Lesson 2.2 — Control Flow and Functions
│   │   ├── 2.2.1 — If and Switch Statements
│   │   ├── 2.2.2 — For-In and While Loops
│   │   ├── 2.2.3 — Ranges and Pattern Matching
│   │   ├── 2.2.4 — Function Parameters and Return Values
│   │   ├── 2.2.5 — Argument Labels and Default Parameters
│   │   └── 2.2.6 — Scope and Early Exit with Guard
│   │
│   ├── Lesson 2.3 — Optionals and Collections
│   │   ├── 2.3.1 — Optional Values and Nil
│   │   ├── 2.3.2 — Optional Binding and Guard Let
│   │   ├── 2.3.3 — Optional Chaining and Nil Coalescing
│   │   ├── 2.3.4 — Arrays, Sets and Dictionaries
│   │   ├── 2.3.5 — Mutating and Nonmutating Collection Operations
│   │   └── 2.3.6 — Map, Filter and Reduce
│   │
│   ├── Lesson 2.4 — Swift Types and Object-Oriented Programming
│   │   ├── 2.4.1 — Structures and Classes
│   │   ├── 2.4.2 — Stored and Computed Properties
│   │   ├── 2.4.3 — Methods and Initializers
│   │   ├── 2.4.4 — Value and Reference Semantics
│   │   ├── 2.4.5 — Inheritance and Protocols
│   │   └── 2.4.6 — Enumerations and Associated Values
│   │
│   └── Lesson 2.5 — Advanced Swift Language Concepts
│       ├── 2.5.1 — Closures and Captured Values
│       ├── 2.5.2 — Extensions and Protocol Extensions
│       ├── 2.5.3 — Generics and Type Constraints
│       ├── 2.5.4 — Error Handling with Throws and Result
│       ├── 2.5.5 — Access Control and Modules
│       └── 2.5.6 — Automatic Reference Counting and Reference Cycles
│
├── 03. Application Lifecycle and Apple Frameworks
│   │
│   ├── Lesson 3.1 — iOS Application Lifecycle
│   │   ├── 3.1.1 — Application and Scene Lifecycle
│   │   ├── 3.1.2 — SwiftUI App and Scene Entry Points
│   │   ├── 3.1.3 — Active, Inactive and Background States
│   │   ├── 3.1.4 — Scene Phase Observation
│   │   ├── 3.1.5 — System Suspension and Termination
│   │   └── 3.1.6 — Preserving User State
│   │
│   ├── Lesson 3.2 — Foundation and Core System APIs
│   │   ├── 3.2.1 — Dates, Calendars and Time Zones
│   │   ├── 3.2.2 — URLs and File Paths
│   │   ├── 3.2.3 — Data and String Encoding
│   │   ├── 3.2.4 — NotificationCenter
│   │   ├── 3.2.5 — UserDefaults Concepts
│   │   └── 3.2.6 — Errors and System API Integration
│   │
│   ├── Lesson 3.3 — Application Resources and Localization
│   │   ├── 3.3.1 — Asset Catalog Images and Colors
│   │   ├── 3.3.2 — App Icons and Launch Experience
│   │   ├── 3.3.3 — Localized Strings and String Catalogs
│   │   ├── 3.3.4 — Pluralization and Locale Formatting
│   │   ├── 3.3.5 — Dynamic Type and Layout Direction
│   │   └── 3.3.6 — Resource Selection and Localization Testing
│   │
│   ├── Lesson 3.4 — UIKit Foundations
│   │   ├── 3.4.1 — UIView and UIViewController
│   │   ├── 3.4.2 — View Controller Lifecycle
│   │   ├── 3.4.3 — Auto Layout and Constraints
│   │   ├── 3.4.4 — Table Views and Collection Views
│   │   ├── 3.4.5 — Storyboards and Programmatic UI
│   │   └── 3.4.6 — UIKit and SwiftUI Interoperability
│   │
│   └── Lesson 3.5 — iOS Application Events and System Interactions
│       ├── 3.5.1 — Touch and Gesture Events
│       ├── 3.5.2 — Responder Chain Concepts
│       ├── 3.5.3 — System Notifications
│       ├── 3.5.4 — Opening URLs and App Links
│       ├── 3.5.5 — App State Restoration Concepts
│       └── 3.5.6 — Handling System Interruptions
│
├── 04. SwiftUI User Interface Foundations
│   │
│   ├── Lesson 4.1 — Introduction to SwiftUI
│   │   ├── 4.1.1 — Declarative User Interface Concepts
│   │   ├── 4.1.2 — View Protocol and View Body
│   │   ├── 4.1.3 — View Composition
│   │   ├── 4.1.4 — SwiftUI Previews
│   │   ├── 4.1.5 — View Identity and Updates
│   │   └── 4.1.6 — Reusable View Components
│   │
│   ├── Lesson 4.2 — SwiftUI Layout and Modifiers
│   │   ├── 4.2.1 — VStack, HStack and ZStack
│   │   ├── 4.2.2 — Alignment and Spacing
│   │   ├── 4.2.3 — Frames and Layout Constraints
│   │   ├── 4.2.4 — Padding and Background Modifiers
│   │   ├── 4.2.5 — Flexible and Adaptive Layouts
│   │   └── 4.2.6 — Modifier Order and View Composition
│   │
│   ├── Lesson 4.3 — SwiftUI Controls and User Input
│   │   ├── 4.3.1 — Text and Image Views
│   │   ├── 4.3.2 — Buttons and Labels
│   │   ├── 4.3.3 — TextField and SecureField
│   │   ├── 4.3.4 — Toggle, Picker and Slider
│   │   ├── 4.3.5 — Forms and Sections
│   │   └── 4.3.6 — Input Validation and User Feedback
│   │
│   ├── Lesson 4.4 — SwiftUI Styling and Design
│   │   ├── 4.4.1 — Color and Typography
│   │   ├── 4.4.2 — Shapes and Borders
│   │   ├── 4.4.3 — System Symbols and Image Assets
│   │   ├── 4.4.4 — Light and Dark Appearance
│   │   ├── 4.4.5 — System Materials and Visual Hierarchy
│   │   └── 4.4.6 — Consistent Reusable Styling
│   │
│   └── Lesson 4.5 — SwiftUI State and Data Binding
│       ├── 4.5.1 — State and Binding
│       ├── 4.5.2 — Observable Model Concepts
│       ├── 4.5.3 — Environment Values and Dependencies
│       ├── 4.5.4 — Owning Versus Receiving State
│       ├── 4.5.5 — Unidirectional Data Flow
│       └── 4.5.6 — Managing Form and Screen State
│
├── 05. Advanced SwiftUI and Adaptive Interfaces
│   │
│   ├── Lesson 5.1 — Lists, Collections and Scrollable Content
│   │   ├── 5.1.1 — List and ForEach
│   │   ├── 5.1.2 — ScrollView and Lazy Stacks
│   │   ├── 5.1.3 — Lazy Grids
│   │   ├── 5.1.4 — Stable Item Identifiers
│   │   ├── 5.1.5 — Sectioned Lists and Search
│   │   └── 5.1.6 — Refresh, Empty and Loading States
│   │
│   ├── Lesson 5.2 — SwiftUI Observation and View Lifecycle
│   │   ├── 5.2.1 — Observation Framework and Observable Models
│   │   ├── 5.2.2 — ObservableObject and Published Interoperability
│   │   ├── 5.2.3 — State Ownership and View Lifetime
│   │   ├── 5.2.4 — Change Observation
│   │   ├── 5.2.5 — Task and Appearance Modifiers
│   │   └── 5.2.6 — Avoiding Redundant Updates and Side Effects
│   │
│   ├── Lesson 5.3 — Gestures, Animations and Graphics
│   │   ├── 5.3.1 — Tap, Drag and Long-Press Gestures
│   │   ├── 5.3.2 — Gesture Composition
│   │   ├── 5.3.3 — State-Driven Animations
│   │   ├── 5.3.4 — Transitions and Matched Geometry Concepts
│   │   ├── 5.3.5 — Shapes, Paths and Canvas
│   │   └── 5.3.6 — Respecting Reduced Motion Preferences
│   │
│   ├── Lesson 5.4 — Adaptive iPhone and iPad Interfaces
│   │   ├── 5.4.1 — Safe Areas and Screen Geometry
│   │   ├── 5.4.2 — Size Classes and Adaptive Layouts
│   │   ├── 5.4.3 — ViewThatFits and Flexible Containers
│   │   ├── 5.4.4 — Split Views and Multitasking
│   │   ├── 5.4.5 — Keyboard and Focus Management
│   │   └── 5.4.6 — Supporting Orientation and Window Size Changes
│   │
│   └── Lesson 5.5 — Accessibility and Human Interface Design
│       ├── 5.5.1 — Apple Human Interface Design Principles
│       ├── 5.5.2 — VoiceOver Labels, Traits and Actions
│       ├── 5.5.3 — Dynamic Type and Text Scaling
│       ├── 5.5.4 — Contrast and Non-Color Indicators
│       ├── 5.5.5 — Accessible Touch Targets and Focus Order
│       └── 5.5.6 — Testing Accessible User Journeys
│
├── 06. Navigation and Application Presentation
│   │
│   ├── Lesson 6.1 — SwiftUI Navigation Fundamentals
│   │   ├── 6.1.1 — NavigationStack
│   │   ├── 6.1.2 — Navigation Destinations
│   │   ├── 6.1.3 — Value-Based Navigation
│   │   ├── 6.1.4 — NavigationPath and Back Stack State
│   │   ├── 6.1.5 — Navigation Bar and Toolbar
│   │   └── 6.1.6 — Building a Multi-Screen App
│   │
│   ├── Lesson 6.2 — Tabs, Sidebars and Split Navigation
│   │   ├── 6.2.1 — Tab-Based Navigation
│   │   ├── 6.2.2 — Independent Tab Navigation State
│   │   ├── 6.2.3 — NavigationSplitView
│   │   ├── 6.2.4 — Sidebar and Detail Views
│   │   ├── 6.2.5 — Adaptive Navigation Patterns
│   │   └── 6.2.6 — Choosing Navigation Structures by Context
│   │
│   ├── Lesson 6.3 — Modal Presentation and Alerts
│   │   ├── 6.3.1 — Sheets and Full-Screen Covers
│   │   ├── 6.3.2 — Alerts and Confirmation Dialogs
│   │   ├── 6.3.3 — Popover Presentation
│   │   ├── 6.3.4 — Presentation Detents
│   │   ├── 6.3.5 — Dismissal and State Ownership
│   │   └── 6.3.6 — Avoiding Conflicting Presentations
│   │
│   ├── Lesson 6.4 — Deep Links and Universal Links
│   │   ├── 6.4.1 — URL Schemes
│   │   ├── 6.4.2 — Universal Link Concepts
│   │   ├── 6.4.3 — Association Between App and Website
│   │   ├── 6.4.4 — Parsing and Validating Link Inputs
│   │   ├── 6.4.5 — Authentication-Aware Routing
│   │   └── 6.4.6 — Testing External Entry Points
│   │
│   └── Lesson 6.5 — Navigation and State Restoration
│       ├── 6.5.1 — Typed Route Models
│       ├── 6.5.2 — Restoring Navigation Paths
│       ├── 6.5.3 — Preserving Selection and Tab State
│       ├── 6.5.4 — Coordinating Navigation with Application State
│       ├── 6.5.5 — Multi-Scene and Window State
│       └── 6.5.6 — Testing Navigation and Restoration
│
├── 07. Swift Concurrency and Reactive Data Flow
│   │
│   ├── Lesson 7.1 — Concurrency Fundamentals
│   │   ├── 7.1.1 — Main Thread and UI Responsiveness
│   │   ├── 7.1.2 — Blocking and Nonblocking Work
│   │   ├── 7.1.3 — Concurrent Versus Parallel Execution
│   │   ├── 7.1.4 — Shared Mutable State and Data Races
│   │   ├── 7.1.5 — Grand Central Dispatch Concepts
│   │   └── 7.1.6 — Choosing Appropriate Asynchronous Work
│   │
│   ├── Lesson 7.2 — Async and Await
│   │   ├── 7.2.1 — Asynchronous Functions
│   │   ├── 7.2.2 — Suspension Points
│   │   ├── 7.2.3 — Awaiting Network and Disk Operations
│   │   ├── 7.2.4 — Tasks and Task Values
│   │   ├── 7.2.5 — Propagating Asynchronous Errors
│   │   └── 7.2.6 — Converting Callback-Based APIs
│   │
│   ├── Lesson 7.3 — Structured Concurrency
│   │   ├── 7.3.1 — Parent and Child Tasks
│   │   ├── 7.3.2 — async let
│   │   ├── 7.3.3 — Task Groups
│   │   ├── 7.3.4 — Cooperative Cancellation
│   │   ├── 7.3.5 — Task Priorities
│   │   └── 7.3.6 — Managing Task Lifetime with SwiftUI
│   │
│   ├── Lesson 7.4 — Actors and Concurrency Safety
│   │   ├── 7.4.1 — Actor Isolation
│   │   ├── 7.4.2 — MainActor and UI Updates
│   │   ├── 7.4.3 — Sendable Values
│   │   ├── 7.4.4 — Cross-Actor Communication
│   │   ├── 7.4.5 — Reentrancy and Shared-State Safety
│   │   └── 7.4.6 — Diagnosing Concurrency Warnings
│   │
│   └── Lesson 7.5 — Reactive Streams and Asynchronous Sequences
│       ├── 7.5.1 — AsyncSequence and AsyncStream
│       ├── 7.5.2 — Combine Publishers and Subscribers
│       ├── 7.5.3 — Operators and Stream Transformations
│       ├── 7.5.4 — Subscriptions and Cancellation
│       ├── 7.5.5 — Bridging Combine and Swift Concurrency
│       └── 7.5.6 — Modeling Search, Loading and Error States
│
├── 08. iOS Application Architecture and Dependency Management
│   │
│   ├── Lesson 8.1 — Architecture Fundamentals
│   │   ├── 8.1.1 — Separating Interface and Business Logic
│   │   ├── 8.1.2 — Presentation, Domain and Data Layers
│   │   ├── 8.1.3 — Model-View-Controller Concepts
│   │   ├── 8.1.4 — Model-View-ViewModel Concepts
│   │   ├── 8.1.5 — Unidirectional Data Flow
│   │   └── 8.1.6 — Selecting Architecture for Application Complexity
│   │
│   ├── Lesson 8.2 — Observable View Models and Screen State
│   │   ├── 8.2.1 — View Model Responsibilities
│   │   ├── 8.2.2 — Observable State Models
│   │   ├── 8.2.3 — User Intent and Action Handling
│   │   ├── 8.2.4 — Loading, Success and Error States
│   │   ├── 8.2.5 — Lifecycle and Task Coordination
│   │   └── 8.2.6 — Separating Navigation from Business Logic
│   │
│   ├── Lesson 8.3 — Repository and Service Patterns
│   │   ├── 8.3.1 — Repository Responsibilities
│   │   ├── 8.3.2 — Remote and Local Data Sources
│   │   ├── 8.3.3 — API Models and Domain Models
│   │   ├── 8.3.4 — Model Mapping
│   │   ├── 8.3.5 — Caching and Synchronization
│   │   └── 8.3.6 — Protocol-Based Repository Interfaces
│   │
│   ├── Lesson 8.4 — Dependency Injection and Testable Design
│   │   ├── 8.4.1 — Dependency Inversion
│   │   ├── 8.4.2 — Protocol-Based Abstractions
│   │   ├── 8.4.3 — Initializer Injection
│   │   ├── 8.4.4 — SwiftUI Environment Injection
│   │   ├── 8.4.5 — Fakes and Dependency Substitution
│   │   └── 8.4.6 — Managing Dependency Lifetimes
│   │
│   └── Lesson 8.5 — Modular iOS Applications
│       ├── 8.5.1 — Feature and Shared Modules
│       ├── 8.5.2 — Swift Package Manager
│       ├── 8.5.3 — Library Targets and Public Interfaces
│       ├── 8.5.4 — Module Dependency Direction
│       ├── 8.5.5 — Reusable Design and Data Components
│       └── 8.5.6 — Balancing Modularity and Build Complexity
│
├── 09. Local Persistence and Data Management
│   │
│   ├── Lesson 9.1 — iOS File Storage and Preferences
│   │   ├── 9.1.1 — Application Sandbox Directories
│   │   ├── 9.1.2 — Documents, Caches and Temporary Files
│   │   ├── 9.1.3 — FileManager and File Operations
│   │   ├── 9.1.4 — Encoding and Decoding Local Files
│   │   ├── 9.1.5 — UserDefaults and AppStorage
│   │   └── 9.1.6 — Selecting Appropriate Local Storage
│   │
│   ├── Lesson 9.2 — Database and Persistence Foundations
│   │   ├── 9.2.1 — Structured Data and Relationships
│   │   ├── 9.2.2 — Relational Tables and SQLite Concepts
│   │   ├── 9.2.3 — Persistent Object Models
│   │   ├── 9.2.4 — Querying and Filtering Records
│   │   ├── 9.2.5 — Transactions and Data Consistency
│   │   └── 9.2.6 — Comparing File, Preference and Database Storage
│   │
│   ├── Lesson 9.3 — SwiftData Fundamentals
│   │   ├── 9.3.1 — Model Classes and Persistent Properties
│   │   ├── 9.3.2 — ModelContainer
│   │   ├── 9.3.3 — ModelContext
│   │   ├── 9.3.4 — Insert, Fetch, Update and Delete
│   │   ├── 9.3.5 — Query-Driven SwiftUI Views
│   │   └── 9.3.6 — Persisting Application Data
│   │
│   ├── Lesson 9.4 — SwiftData Modeling and Migration
│   │   ├── 9.4.1 — Model Relationships and Inverses
│   │   ├── 9.4.2 — Delete Rules and Data Integrity
│   │   ├── 9.4.3 — Fetch Descriptors and Predicates
│   │   ├── 9.4.4 — Schema Versions and Migration Plans
│   │   ├── 9.4.5 — Concurrency and Model Context Boundaries
│   │   └── 9.4.6 — Testing Persistence and Schema Changes
│   │
│   └── Lesson 9.5 — Core Data and Cloud Synchronization
│       ├── 9.5.1 — Managed Objects and Managed Object Models
│       ├── 9.5.2 — Persistent Containers and Contexts
│       ├── 9.5.3 — Fetch Requests and Relationships
│       ├── 9.5.4 — Core Data Migration Concepts
│       ├── 9.5.5 — CloudKit Synchronization Concepts
│       └── 9.5.6 — Choosing Between SwiftData and Core Data
│
├── 10. Networking, REST APIs and Offline-First Data
│   │
│   ├── Lesson 10.1 — Networking Fundamentals
│   │   ├── 10.1.1 — HTTP and HTTPS
│   │   ├── 10.1.2 — HTTP Methods and Responses
│   │   ├── 10.1.3 — Headers and Request Bodies
│   │   ├── 10.1.4 — REST API Endpoints
│   │   ├── 10.1.5 — Network Connectivity and Failure States
│   │   └── 10.1.6 — Client and Server Responsibilities
│   │
│   ├── Lesson 10.2 — URLSession and API Communication
│   │   ├── 10.2.1 — URL and URLRequest
│   │   ├── 10.2.2 — URLSession Data Tasks
│   │   ├── 10.2.3 — Async Network Requests
│   │   ├── 10.2.4 — Query Parameters and Headers
│   │   ├── 10.2.5 — Response Status Validation
│   │   └── 10.2.6 — Handling Networking Errors
│   │
│   ├── Lesson 10.3 — JSON and Codable
│   │   ├── 10.3.1 — Encodable and Decodable
│   │   ├── 10.3.2 — JSONDecoder and JSONEncoder
│   │   ├── 10.3.3 — Coding Keys and Custom Mappings
│   │   ├── 10.3.4 — Nested Models and Optional Fields
│   │   ├── 10.3.5 — Date and Key Decoding Strategies
│   │   └── 10.3.6 — Validating and Mapping API Responses
│   │
│   ├── Lesson 10.4 — Remote Data and Network Performance
│   │   ├── 10.4.1 — API Client Abstractions
│   │   ├── 10.4.2 — Authentication Header Integration
│   │   ├── 10.4.3 — Timeouts, Retries and Cancellation
│   │   ├── 10.4.4 — Pagination Strategies
│   │   ├── 10.4.5 — Image Loading and Caching
│   │   └── 10.4.6 — Testing Network Failures and Response Handling
│   │
│   └── Lesson 10.5 — Offline-First Applications and Synchronization
│       ├── 10.5.1 — Local Source of Truth
│       ├── 10.5.2 — Caching and Freshness Policies
│       ├── 10.5.3 — Queued Offline Mutations
│       ├── 10.5.4 — Background Synchronization
│       ├── 10.5.5 — Conflict Resolution and Duplicate Prevention
│       └── 10.5.6 — Communicating Synchronization State
│
├── 11. Background Processing, Notifications and System Services
│   │
│   ├── Lesson 11.1 — Background Execution Foundations
│   │   ├── 11.1.1 — Foreground and Background Application States
│   │   ├── 11.1.2 — System Suspension and Resource Limits
│   │   ├── 11.1.3 — Short Background Execution Windows
│   │   ├── 11.1.4 — System-Scheduled Versus Immediate Work
│   │   ├── 11.1.5 — Energy and Connectivity Constraints
│   │   └── 11.1.6 — Choosing a Lifecycle-Aware Work Strategy
│   │
│   ├── Lesson 11.2 — Background Tasks and File Transfers
│   │   ├── 11.2.1 — BackgroundTasks Framework Concepts
│   │   ├── 11.2.2 — App Refresh Tasks
│   │   ├── 11.2.3 — Background Processing Tasks
│   │   ├── 11.2.4 — Background URLSession Transfers
│   │   ├── 11.2.5 — Task Expiration and Cancellation
│   │   └── 11.2.6 — Testing Background Work and Recovery
│   │
│   ├── Lesson 11.3 — Local Notifications and Reminders
│   │   ├── 11.3.1 — UserNotifications Framework
│   │   ├── 11.3.2 — Notification Authorization
│   │   ├── 11.3.3 — Time, Calendar and Location Trigger Concepts
│   │   ├── 11.3.4 — Notification Content and Categories
│   │   ├── 11.3.5 — Notification Actions and Routing
│   │   └── 11.3.6 — Managing User Notification Preferences
│   │
│   ├── Lesson 11.4 — Remote Notifications and APNs
│   │   ├── 11.4.1 — Apple Push Notification Service Architecture
│   │   ├── 11.4.2 — Device Tokens and Registration
│   │   ├── 11.4.3 — Provider Server and Notification Payloads
│   │   ├── 11.4.4 — Foreground and Background Delivery Concepts
│   │   ├── 11.4.5 — Notification Service and Content Extensions
│   │   └── 11.4.6 — Token Management and Delivery Diagnostics
│   │
│   └── Lesson 11.5 — System Sharing and Document Integration
│       ├── 11.5.1 — ShareLink and Activity Views
│       ├── 11.5.2 — Document Picker and File Import
│       ├── 11.5.3 — Exporting Files and Data
│       ├── 11.5.4 — Share Extensions
│       ├── 11.5.5 — App Groups and Shared Containers
│       └── 11.5.6 — Permission-Aware Inter-App Data Sharing
│
├── 12. Device Features, Multimedia and Hardware
│   │
│   ├── Lesson 12.1 — Permissions and Privacy-Aware Device Access
│   │   ├── 12.1.1 — Usage Description Strings
│   │   ├── 12.1.2 — Authorization Status and Request Context
│   │   ├── 12.1.3 — Camera, Microphone and Photo Permissions
│   │   ├── 12.1.4 — Location and Bluetooth Permissions
│   │   ├── 12.1.5 — Handling Denial and Limited Access
│   │   └── 12.1.6 — Testing Permission Changes and Revocation
│   │
│   ├── Lesson 12.2 — Camera, Photos and Document Capture
│   │   ├── 12.2.1 — AVFoundation Capture Concepts
│   │   ├── 12.2.2 — Camera Session and Preview
│   │   ├── 12.2.3 — Photo Capture
│   │   ├── 12.2.4 — Photos Picker and Photo Library Access
│   │   ├── 12.2.5 — Document Scanning Concepts
│   │   └── 12.2.6 — Handling Capture Errors and Media Metadata
│   │
│   ├── Lesson 12.3 — Location and MapKit
│   │   ├── 12.3.1 — Core Location Fundamentals
│   │   ├── 12.3.2 — Location Accuracy and Authorization
│   │   ├── 12.3.3 — MapKit Maps and Annotations
│   │   ├── 12.3.4 — Searching Places and Displaying Routes
│   │   ├── 12.3.5 — Geofencing Concepts and Background Location
│   │   └── 12.3.6 — Location Lifecycle and Battery Efficiency
│   │
│   ├── Lesson 12.4 — Motion, Bluetooth and NFC
│   │   ├── 12.4.1 — Core Motion Sensors
│   │   ├── 12.4.2 — Device Orientation and Motion Data
│   │   ├── 12.4.3 — Core Bluetooth Discovery and Connections
│   │   ├── 12.4.4 — BLE Services and Characteristics
│   │   ├── 12.4.5 — Core NFC Tag Interaction Concepts
│   │   └── 12.4.6 — Handling Hardware Availability and Connection Loss
│   │
│   └── Lesson 12.5 — Audio and Video Applications
│       ├── 12.5.1 — AVFoundation and AVKit
│       ├── 12.5.2 — Media Playback and Player State
│       ├── 12.5.3 — Audio Session Configuration
│       ├── 12.5.4 — Audio Recording and Microphone Access
│       ├── 12.5.5 — Playback Interruptions and Route Changes
│       └── 12.5.6 — Background Audio and Resource Cleanup
│
├── 13. Apple Services, Authentication and Application Integrations
│   │
│   ├── Lesson 13.1 — User Accounts and Authentication
│   │   ├── 13.1.1 — Registration and Sign-In Workflows
│   │   ├── 13.1.2 — AuthenticationServices
│   │   ├── 13.1.3 — Sign in with Apple Concepts
│   │   ├── 13.1.4 — Passkeys and Password Autofill Concepts
│   │   ├── 13.1.5 — OAuth and OpenID Connect
│   │   └── 13.1.6 — Session Management, Sign-Out and Account Deletion
│   │
│   ├── Lesson 13.2 — iCloud and CloudKit
│   │   ├── 13.2.1 — iCloud Capabilities and Entitlements
│   │   ├── 13.2.2 — CloudKit Containers and Databases
│   │   ├── 13.2.3 — Records and Relationships
│   │   ├── 13.2.4 — Private, Public and Shared Data Concepts
│   │   ├── 13.2.5 — Synchronization and Conflict Handling
│   │   └── 13.2.6 — Testing Cloud Access and Offline Behavior
│   │
│   ├── Lesson 13.3 — StoreKit and Application Commerce
│   │   ├── 13.3.1 — In-App Purchase Product Types
│   │   ├── 13.3.2 — Product Information and Pricing
│   │   ├── 13.3.3 — StoreKit Purchase Flow Concepts
│   │   ├── 13.3.4 — Transaction Verification and Entitlements
│   │   ├── 13.3.5 — Subscriptions, Renewals and Restoration
│   │   └── 13.3.6 — StoreKit Testing and Sandbox Transactions
│   │
│   ├── Lesson 13.4 — Apple Pay and External Service Integration
│   │   ├── 13.4.1 — Apple Pay and PassKit Concepts
│   │   ├── 13.4.2 — Merchant and Payment Authorization Setup
│   │   ├── 13.4.3 — Payment Token and Backend Responsibilities
│   │   ├── 13.4.4 — Integrating Third-Party SDKs
│   │   ├── 13.4.5 — Service Configuration and Environment Separation
│   │   └── 13.4.6 — Testing Payment and Service Failure States
│   │
│   └── Lesson 13.5 — WidgetKit, Live Activities and App Intents
│       ├── 13.5.1 — Widget Timelines and Snapshots
│       ├── 13.5.2 — Widget Configuration and Shared Data
│       ├── 13.5.3 — ActivityKit and Live Activity Concepts
│       ├── 13.5.4 — App Intents and App Shortcuts
│       ├── 13.5.5 — System Entry Points and Deep Links
│       └── 13.5.6 — Designing Privacy-Aware System Experiences
│
├── 14. iOS Application Security and Privacy
│   │
│   ├── Lesson 14.1 — iOS Security Foundations
│   │   ├── 14.1.1 — Code Signing and Application Sandboxing
│   │   ├── 14.1.2 — Capabilities and Entitlements
│   │   ├── 14.1.3 — Trust Boundaries and Threat Modeling
│   │   ├── 14.1.4 — Validating External Inputs and Links
│   │   ├── 14.1.5 — Secure Inter-App Communication
│   │   └── 14.1.6 — Least-Privilege Application Design
│   │
│   ├── Lesson 14.2 — Secure Storage and Cryptography
│   │   ├── 14.2.1 — Keychain Services
│   │   ├── 14.2.2 — Access Control and Keychain Accessibility
│   │   ├── 14.2.3 — CryptoKit and Cryptographic Primitives
│   │   ├── 14.2.4 — Secure Enclave Concepts
│   │   ├── 14.2.5 — File Data Protection
│   │   └── 14.2.6 — Protecting Credentials and Sensitive Local Data
│   │
│   ├── Lesson 14.3 — Secure Networking and Authentication
│   │   ├── 14.3.1 — App Transport Security
│   │   ├── 14.3.2 — TLS and Certificate Trust
│   │   ├── 14.3.3 — Secure Token Lifecycle
│   │   ├── 14.3.4 — Biometric Authentication with LocalAuthentication
│   │   ├── 14.3.5 — Server-Side Authorization
│   │   └── 14.3.6 — Handling Authentication and Trust Failures
│   │
│   ├── Lesson 14.4 — Privacy and Data Protection
│   │   ├── 14.4.1 — Data Minimization and Purpose Limitation
│   │   ├── 14.4.2 — Permission and Consent Transparency
│   │   ├── 14.4.3 — Privacy-Aware Analytics
│   │   ├── 14.4.4 — Tracking Authorization Concepts
│   │   ├── 14.4.5 — Privacy Manifests and SDK Disclosures
│   │   └── 14.4.6 — Account Data Access and Deletion Workflows
│   │
│   └── Lesson 14.5 — Application Integrity and Security Testing
│       ├── 14.5.1 — Dependency and SDK Security Review
│       ├── 14.5.2 — App Attest and DeviceCheck Concepts
│       ├── 14.5.3 — Secure WKWebView Integration
│       ├── 14.5.4 — Preventing Sensitive Data in Logs and Backups
│       ├── 14.5.5 — Security Testing in Authorized Environments
│       └── 14.5.6 — Remediating and Documenting Vulnerabilities
│
├── 15. iOS Testing and Quality Assurance
│   │
│   ├── Lesson 15.1 — Testing Fundamentals
│   │   ├── 15.1.1 — Testing Pyramid and Test Categories
│   │   ├── 15.1.2 — Unit and Integration Tests
│   │   ├── 15.1.3 — Swift Testing and XCTest Concepts
│   │   ├── 15.1.4 — Test Fixtures and Assertions
│   │   ├── 15.1.5 — Test Doubles and Dependency Injection
│   │   └── 15.1.6 — Writing Reproducible Tests
│   │
│   ├── Lesson 15.2 — Unit Testing Swift and View Models
│   │   ├── 15.2.1 — Testing Pure Functions and Business Rules
│   │   ├── 15.2.2 — Parameterized Test Concepts
│   │   ├── 15.2.3 — Testing Observable State
│   │   ├── 15.2.4 — Testing Asynchronous Functions
│   │   ├── 15.2.5 — Testing Error and Boundary Conditions
│   │   └── 15.2.6 — Verifying Repository and Service Behavior
│   │
│   ├── Lesson 15.3 — UI Testing and Accessibility Testing
│   │   ├── 15.3.1 — XCUITest and XCUIApplication
│   │   ├── 15.3.2 — Accessibility Identifiers
│   │   ├── 15.3.3 — Launching Apps with Test Configuration
│   │   ├── 15.3.4 — Interacting with Controls and Asserting Outcomes
│   │   ├── 15.3.5 — Testing Navigation and User Journeys
│   │   └── 15.3.6 — Accessibility and Localization Checks
│   │
│   ├── Lesson 15.4 — Integration and Persistence Testing
│   │   ├── 15.4.1 — In-Memory SwiftData and Core Data Stores
│   │   ├── 15.4.2 — Database Migration Tests
│   │   ├── 15.4.3 — Mock URLSession Responses
│   │   ├── 15.4.4 — Testing API Serialization and Error Mapping
│   │   ├── 15.4.5 — Testing Offline Synchronization
│   │   └── 15.4.6 — Validating End-to-End Data Flow
│   │
│   └── Lesson 15.5 — Regression, Compatibility and CI Testing
│       ├── 15.5.1 — Test Plans and Test Configurations
│       ├── 15.5.2 — Simulator and Physical Device Matrices
│       ├── 15.5.3 — OS Version and Form Factor Testing
│       ├── 15.5.4 — Snapshot and Visual Regression Concepts
│       ├── 15.5.5 — Crash Reproduction and Regression Tests
│       └── 15.5.6 — Running Automated Tests in CI
│
├── 16. Debugging, Performance and Resource Optimization
│   │
│   ├── Lesson 16.1 — Advanced Debugging in Xcode
│   │   ├── 16.1.1 — Reading Crash Logs and Stack Traces
│   │   ├── 16.1.2 — Symbolication Concepts
│   │   ├── 16.1.3 — LLDB Debugging
│   │   ├── 16.1.4 — View Hierarchy Inspection
│   │   ├── 16.1.5 — Runtime Diagnostics and Sanitizers
│   │   └── 16.1.6 — Systematic Bug Investigation
│   │
│   ├── Lesson 16.2 — Memory Management and Leak Detection
│   │   ├── 16.2.1 — ARC Ownership and Retain Cycles
│   │   ├── 16.2.2 — Weak and Unowned References
│   │   ├── 16.2.3 — Closure Capture Lists
│   │   ├── 16.2.4 — Xcode Memory Graph
│   │   ├── 16.2.5 — Instruments Allocations and Leaks
│   │   └── 16.2.6 — Measuring and Fixing Memory Growth
│   │
│   ├── Lesson 16.3 — SwiftUI and Graphics Performance
│   │   ├── 16.3.1 — View Identity and Update Costs
│   │   ├── 16.3.2 — Layout and Rendering Work
│   │   ├── 16.3.3 — Frame Timing and Hitches
│   │   ├── 16.3.4 — Lazy Loading and Efficient List Updates
│   │   ├── 16.3.5 — Reducing Unnecessary State Dependencies
│   │   └── 16.3.6 — Profiling SwiftUI Responsiveness
│   │
│   ├── Lesson 16.4 — Startup, Concurrency and Network Performance
│   │   ├── 16.4.1 — App Launch and First Useful Screen
│   │   ├── 16.4.2 — Deferring Nonessential Initialization
│   │   ├── 16.4.3 — Time Profiler and Signposts
│   │   ├── 16.4.4 — Main Thread and Actor Bottlenecks
│   │   ├── 16.4.5 — Optimizing Network Requests and Decoding
│   │   └── 16.4.6 — Measuring Performance Improvements
│   │
│   └── Lesson 16.5 — Battery, Storage and App Size Optimization
│       ├── 16.5.1 — Energy Cost of CPU, Network and Sensors
│       ├── 16.5.2 — Energy Diagnostics
│       ├── 16.5.3 — Background Work and Transfer Efficiency
│       ├── 16.5.4 — Cache Eviction and Disk Usage
│       ├── 16.5.5 — Asset Optimization and App Thinning Concepts
│       └── 16.5.6 — Balancing Performance, Energy and User Experience
│
├── 17. Advanced iOS Development and Professional Practices
│   │
│   ├── Lesson 17.1 — Swift and UIKit Interoperability
│   │   ├── 17.1.1 — Integrating SwiftUI with Existing UIKit Applications
│   │   ├── 17.1.2 — Hosting SwiftUI Views in UIKit
│   │   ├── 17.1.3 — Representing UIKit Views and Controllers in SwiftUI
│   │   ├── 17.1.4 — Swift and Objective-C Interoperability Concepts
│   │   ├── 17.1.5 — Coordinating State and Lifecycle Across Frameworks
│   │   └── 17.1.6 — Incremental Modernization of Existing Applications
│   │
│   ├── Lesson 17.2 — App Extensions and Apple Platform Adaptation
│   │   ├── 17.2.1 — Application Extension Lifecycle and Restrictions
│   │   ├── 17.2.2 — Share and Action Extensions
│   │   ├── 17.2.3 — App Groups and Shared Containers
│   │   ├── 17.2.4 — Adaptive Experiences for iPad
│   │   ├── 17.2.5 — Companion Experiences for Apple Watch
│   │   └── 17.2.6 — Understanding Shared Code Across Apple Platforms
│   │
│   ├── Lesson 17.3 — On-Device Machine Learning and Vision
│   │   ├── 17.3.1 — Core ML Model and Inference Concepts
│   │   ├── 17.3.2 — Model Inputs, Outputs and Preprocessing
│   │   ├── 17.3.3 — Vision Request and Result Flow
│   │   ├── 17.3.4 — Image Classification and Text Recognition
│   │   ├── 17.3.5 — Running Inference Asynchronously
│   │   └── 17.3.6 — Evaluating Accuracy, Latency and Privacy
│   │
│   ├── Lesson 17.4 — Reusable Components and Design Systems
│   │   ├── 17.4.1 — Design Tokens for Color, Typography and Spacing
│   │   ├── 17.4.2 — Composable SwiftUI Components
│   │   ├── 17.4.3 — Consistent Screen and Component States
│   │   ├── 17.4.4 — Theme and Environment Configuration
│   │   ├── 17.4.5 — Accessibility and Localization of Shared Components
│   │   └── 17.4.6 — Documenting and Testing Component Libraries
│   │
│   └── Lesson 17.5 — Maintaining Large iOS Applications
│       ├── 17.5.1 — Feature Boundaries and Modular Code Organization
│       ├── 17.5.2 — Public Interfaces and Dependency Direction
│       ├── 17.5.3 — Refactoring Without Changing Behavior
│       ├── 17.5.4 — Code Reviews and Coding Conventions
│       ├── 17.5.5 — Technical Debt and Architecture Documentation
│       └── 17.5.6 — Maintaining Compatibility During Incremental Changes
│
├── 18. Build, Distribution and Application Operations
│   │
│   ├── Lesson 18.1 — Build Configuration and Dependency Management
│   │   ├── 18.1.1 — Xcode Targets and Schemes
│   │   ├── 18.1.2 — Build Configurations and Settings
│   │   ├── 18.1.3 — Development, Staging and Production Environments
│   │   ├── 18.1.4 — Swift Package Manager Dependency Resolution
│   │   ├── 18.1.5 — Version and Build Number Management
│   │   └── 18.1.6 — Reproducible Builds and Configuration Validation
│   │
│   ├── Lesson 18.2 — Code Signing and Provisioning
│   │   ├── 18.2.1 — Apple Developer Accounts and Teams
│   │   ├── 18.2.2 — Bundle Identifiers and App Identifiers
│   │   ├── 18.2.3 — Certificates and Code Signing Identity
│   │   ├── 18.2.4 — Provisioning Profiles and Device Registration
│   │   ├── 18.2.5 — Entitlements and Capability Configuration
│   │   └── 18.2.6 — Diagnosing Signing and Provisioning Errors
│   │
│   ├── Lesson 18.3 — Continuous Integration and Delivery
│   │   ├── 18.3.1 — Source Control and Branch-Based Workflows
│   │   ├── 18.3.2 — Automated Build and Test Pipelines
│   │   ├── 18.3.3 — Managing CI Credentials and Secrets
│   │   ├── 18.3.4 — Archiving and Exporting Signed Builds
│   │   ├── 18.3.5 — Delivery Automation and Build Artifacts
│   │   └── 18.3.6 — Release Gates and Failure Recovery
│   │
│   ├── Lesson 18.4 — TestFlight and App Store Distribution
│   │   ├── 18.4.1 — App Store Connect Application Records
│   │   ├── 18.4.2 — Internal and External TestFlight Testing
│   │   ├── 18.4.3 — App Metadata, Screenshots and Privacy Information
│   │   ├── 18.4.4 — App Review and Submission Workflow
│   │   ├── 18.4.5 — Release Scheduling and Phased Rollout Concepts
│   │   └── 18.4.6 — Resolving Review Feedback
│   │
│   └── Lesson 18.5 — Production Monitoring and Maintenance
│       ├── 18.5.1 — Crash Reporting and Diagnostics
│       ├── 18.5.2 — MetricKit and Application Health Concepts
│       ├── 18.5.3 — Privacy-Aware Product Analytics
│       ├── 18.5.4 — Monitoring Release Regressions
│       ├── 18.5.5 — Safe Updates and Data Migration
│       └── 18.5.6 — Support Feedback and Maintenance Planning
│
└── 19. Hands-On iOS Projects and Capstone
    │
    ├── Lesson 19.1 — Project 1 — Offline Task and Notes Application
    │   ├── 19.1.1 — Defining Requirements and Data Models
    │   ├── 19.1.2 — Building List and Editing Screens
    │   ├── 19.1.3 — Persisting Tasks and Notes Locally
    │   ├── 19.1.4 — Implementing Search, Filtering and Sorting
    │   ├── 19.1.5 — Handling Empty States and Validation
    │   └── 19.1.6 — Testing Accessibility and Persistence
    │
    ├── Lesson 19.2 — Project 2 — API-Driven Content Application
    │   ├── 19.2.1 — Designing Content Models and API Contracts
    │   ├── 19.2.2 — Fetching and Decoding Remote Data
    │   ├── 19.2.3 — Building Navigation and Detail Screens
    │   ├── 19.2.4 — Implementing Loading, Errors and Pagination
    │   ├── 19.2.5 — Caching Content for Offline Reading
    │   └── 19.2.6 — Testing Networking and View State
    │
    ├── Lesson 19.3 — Project 3 — Field Reporting Application
    │   ├── 19.3.1 — Designing a Report Creation Workflow
    │   ├── 19.3.2 — Capturing Photos with User Permission
    │   ├── 19.3.3 — Attaching Location with User Consent
    │   ├── 19.3.4 — Saving Drafts and Queuing Uploads
    │   ├── 19.3.5 — Handling Connectivity and Synchronization Conflicts
    │   └── 19.3.6 — Validating Permissions and Data Protection
    │
    ├── Lesson 19.4 — Project 4 — Authenticated Commerce Application
    │   ├── 19.4.1 — Designing Account and Catalog Screens
    │   ├── 19.4.2 — Integrating Authentication and Secure Sessions
    │   ├── 19.4.3 — Managing Cart and Shared Application State
    │   ├── 19.4.4 — Simulating Checkout and Payment Outcomes
    │   ├── 19.4.5 — Handling Orders, Loading and Failure States
    │   └── 19.4.6 — Testing End-to-End User Journeys
    │
    └── Lesson 19.5 — Project 5 — Production-Ready iOS Capstone
        ├── 19.5.1 — Defining Scope, Requirements and Acceptance Criteria
        ├── 19.5.2 — Designing Application Architecture and Data Flow
        ├── 19.5.3 — Implementing Core Features and Platform Integrations
        ├── 19.5.4 — Applying Security, Accessibility and Quality Checks
        ├── 19.5.5 — Profiling Performance and Preparing Distribution
        └── 19.5.6 — Presenting the Application, Documentation and Retrospective
```

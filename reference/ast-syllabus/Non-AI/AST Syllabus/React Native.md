# React Native — Syllabus

**AST-style hierarchical knowledge tree | Beginner → Advanced**

- **Category:** Application Development
- **Sections:** 17
- **Lessons:** 85
- **Sublessons:** 510
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.
- Treat React Native as an independent cross-platform mobile development curriculum. Introduce JavaScript, TypeScript and React prerequisites as needed, use Expo as an approachable development path, cover Community CLI and native integrations, and verify version-sensitive APIs and platform policies against official documentation when creating lessons.

## Complete syllabus tree

```text
React Native
│
├── 01. React Native Foundations and Development Environment
│   │
│   ├── Lesson 1.1 — Introduction to React Native
│   │   ├── 1.1.1 — Native Mobile Application Concepts
│   │   ├── 1.1.2 — React Native and Cross-Platform Development
│   │   ├── 1.1.3 — React Native versus React for the Web
│   │   ├── 1.1.4 — Native Components and Shared JavaScript Logic
│   │   ├── 1.1.5 — iOS and Android Platform Differences
│   │   └── 1.1.6 — React Native Application Development Workflow
│   │
│   ├── Lesson 1.2 — Development Tools and Project Setup
│   │   ├── 1.2.1 — Node.js, Package Managers and Tooling
│   │   ├── 1.2.2 — Expo Framework and React Native Community CLI
│   │   ├── 1.2.3 — Creating a React Native Project
│   │   ├── 1.2.4 — Android Studio, Xcode and Simulator Concepts
│   │   ├── 1.2.5 — Running Applications on Physical Devices
│   │   └── 1.2.6 — Metro Bundler and Fast Refresh
│   │
│   ├── Lesson 1.3 — Project Structure and Configuration
│   │   ├── 1.3.1 — Application Entry Points
│   │   ├── 1.3.2 — Source, Assets and Configuration Files
│   │   ├── 1.3.3 — Package Dependencies and Scripts
│   │   ├── 1.3.4 — Expo Application Configuration
│   │   ├── 1.3.5 — Platform-Specific Project Directories
│   │   └── 1.3.6 — Development Builds and Expo Go Concepts
│   │
│   ├── Lesson 1.4 — React Native Application Architecture
│   │   ├── 1.4.1 — JavaScript Runtime and Hermes
│   │   ├── 1.4.2 — React Component Tree
│   │   ├── 1.4.3 — Native View Hierarchy
│   │   ├── 1.4.4 — JavaScript and Native Execution Contexts
│   │   ├── 1.4.5 — Rendering, Layout and Commit Flow
│   │   └── 1.4.6 — Overview of Fabric, TurboModules and JSI
│   │
│   └── Lesson 1.5 — First React Native Application
│       ├── 1.5.1 — Creating the Root Component
│       ├── 1.5.2 — Rendering Text and Views
│       ├── 1.5.3 — Adding Styles and User Interaction
│       ├── 1.5.4 — Updating the Application with Fast Refresh
│       ├── 1.5.5 — Reading Logs and Common Setup Errors
│       └── 1.5.6 — Building a Simple Interactive Counter
│
├── 02. JavaScript and TypeScript Foundations
│   │
│   ├── Lesson 2.1 — JavaScript Language Fundamentals
│   │   ├── 2.1.1 — Variables, Constants and Primitive Types
│   │   ├── 2.1.2 — Operators, Expressions and Comparisons
│   │   ├── 2.1.3 — Conditional Statements
│   │   ├── 2.1.4 — Loops and Iteration
│   │   ├── 2.1.5 — Functions and Return Values
│   │   └── 2.1.6 — Scope and Error Basics
│   │
│   ├── Lesson 2.2 — Objects, Arrays and Data Transformations
│   │   ├── 2.2.1 — Object Properties and Methods
│   │   ├── 2.2.2 — Arrays and Array Indexes
│   │   ├── 2.2.3 — Destructuring and Spread Syntax
│   │   ├── 2.2.4 — Map, Filter and Reduce
│   │   ├── 2.2.5 — Immutable Object and Array Updates
│   │   └── 2.2.6 — Transforming Application Data
│   │
│   ├── Lesson 2.3 — Modern JavaScript and Modules
│   │   ├── 2.3.1 — Arrow Functions and Closures
│   │   ├── 2.3.2 — Template Literals
│   │   ├── 2.3.3 — Optional Chaining and Nullish Coalescing
│   │   ├── 2.3.4 — ES Modules and Import Export Syntax
│   │   ├── 2.3.5 — Default Parameters and Rest Arguments
│   │   └── 2.3.6 — Organizing Reusable Functions
│   │
│   ├── Lesson 2.4 — Asynchronous JavaScript
│   │   ├── 2.4.1 — Synchronous and Asynchronous Execution
│   │   ├── 2.4.2 — Promises and Promise States
│   │   ├── 2.4.3 — Async and Await
│   │   ├── 2.4.4 — Handling Rejected Promises
│   │   ├── 2.4.5 — Sequential and Parallel Async Operations
│   │   └── 2.4.6 — The Event Loop and Task Scheduling
│   │
│   └── Lesson 2.5 — TypeScript for React Native
│       ├── 2.5.1 — Type Annotations and Inference
│       ├── 2.5.2 — Interfaces and Type Aliases
│       ├── 2.5.3 — Unions and Optional Properties
│       ├── 2.5.4 — Generic Types
│       ├── 2.5.5 — Typing Component Props and Events
│       └── 2.5.6 — Typing API Responses and Application Models
│
├── 03. React Fundamentals for Mobile Development
│   │
│   ├── Lesson 3.1 — React Components and JSX
│   │   ├── 3.1.1 — Functional Components
│   │   ├── 3.1.2 — JSX Expressions and Component Composition
│   │   ├── 3.1.3 — Rendering Conditional Content
│   │   ├── 3.1.4 — Rendering Collections and Keys
│   │   ├── 3.1.5 — Fragment and Component Boundaries
│   │   └── 3.1.6 — Understanding React's Declarative UI
│   │
│   ├── Lesson 3.2 — Props and Component Communication
│   │   ├── 3.2.1 — Passing Data Through Props
│   │   ├── 3.2.2 — Read-Only Props and Default Values
│   │   ├── 3.2.3 — Passing Callback Functions
│   │   ├── 3.2.4 — Parent and Child Component Relationships
│   │   ├── 3.2.5 — Children and Composition
│   │   └── 3.2.6 — Designing Reusable Component Interfaces
│   │
│   ├── Lesson 3.3 — State and React Rendering
│   │   ├── 3.3.1 — State with useState
│   │   ├── 3.3.2 — State Snapshots and Batched Updates
│   │   ├── 3.3.3 — Functional State Updates
│   │   ├── 3.3.4 — Derived State
│   │   ├── 3.3.5 — Immutable State Changes
│   │   └── 3.3.6 — Component Reconciliation and Identity
│   │
│   ├── Lesson 3.4 — React Hooks and Side Effects
│   │   ├── 3.4.1 — Rules of Hooks
│   │   ├── 3.4.2 — Effects with useEffect
│   │   ├── 3.4.3 — Dependency Arrays and Cleanup
│   │   ├── 3.4.4 — Refs with useRef
│   │   ├── 3.4.5 — Context with useContext
│   │   └── 3.4.6 — Creating Custom Hooks
│   │
│   └── Lesson 3.5 — React Application Data Flow
│       ├── 3.5.1 — Lifting State Up
│       ├── 3.5.2 — Controlled and Uncontrolled Components
│       ├── 3.5.3 — One-Way Data Flow
│       ├── 3.5.4 — Sharing State Across Component Trees
│       ├── 3.5.5 — Separating UI and Business Logic
│       └── 3.5.6 — Avoiding Redundant State and Effects
│
├── 04. React Native UI Components and Layout
│   │
│   ├── Lesson 4.1 — Core Native UI Components
│   │   ├── 4.1.1 — View and Text
│   │   ├── 4.1.2 — Image and ImageBackground
│   │   ├── 4.1.3 — Pressable and Touchable Components
│   │   ├── 4.1.4 — TextInput
│   │   ├── 4.1.5 — Switch and ActivityIndicator
│   │   └── 4.1.6 — Platform-Native Component Behavior
│   │
│   ├── Lesson 4.2 — Flexbox Layout Fundamentals
│   │   ├── 4.2.1 — Flex Direction and Main Cross Axes
│   │   ├── 4.2.2 — Justify Content
│   │   ├── 4.2.3 — Align Items and Align Self
│   │   ├── 4.2.4 — Flex Grow, Shrink and Basis
│   │   ├── 4.2.5 — Flex Wrap and Gap
│   │   └── 4.2.6 — Nested Flexible Layouts
│   │
│   ├── Lesson 4.3 — Dimensions, Positioning and Spacing
│   │   ├── 4.3.1 — Density-Independent Layout Units
│   │   ├── 4.3.2 — Width, Height and Constraints
│   │   ├── 4.3.3 — Margins and Padding
│   │   ├── 4.3.4 — Relative and Absolute Positioning
│   │   ├── 4.3.5 — Aspect Ratio and Responsive Sizes
│   │   └── 4.3.6 — Understanding Layout Calculation with Yoga
│   │
│   ├── Lesson 4.4 — Scrolling and List Components
│   │   ├── 4.4.1 — ScrollView and Content Containers
│   │   ├── 4.4.2 — FlatList and Data Rendering
│   │   ├── 4.4.3 — SectionList and Grouped Data
│   │   ├── 4.4.4 — Keys and Item Separators
│   │   ├── 4.4.5 — Headers, Footers and Empty States
│   │   └── 4.4.6 — Choosing Between ScrollView and Virtualized Lists
│   │
│   └── Lesson 4.5 — Images, Icons and Asset Handling
│       ├── 4.5.1 — Bundled and Remote Images
│       ├── 4.5.2 — Image Sizing and Resize Modes
│       ├── 4.5.3 — Image Loading and Error States
│       ├── 4.5.4 — Vector Icon Libraries
│       ├── 4.5.5 — Custom Fonts and Asset Loading
│       └── 4.5.6 — Handling Asset Density and Platform Differences
│
├── 05. Styling, Responsive Design and Accessibility
│   │
│   ├── Lesson 5.1 — React Native Styling Fundamentals
│   │   ├── 5.1.1 — Inline Styles and Style Objects
│   │   ├── 5.1.2 — StyleSheet and Named Styles
│   │   ├── 5.1.3 — Combining Styles and Conditional Styling
│   │   ├── 5.1.4 — Colors, Borders and Shadows
│   │   ├── 5.1.5 — Typography and Text Alignment
│   │   └── 5.1.6 — Understanding Differences from Web CSS
│   │
│   ├── Lesson 5.2 — Responsive and Adaptive Layouts
│   │   ├── 5.2.1 — Window Dimensions and useWindowDimensions
│   │   ├── 5.2.2 — Device Orientation and Screen Resizing
│   │   ├── 5.2.3 — Safe Areas and Screen Insets
│   │   ├── 5.2.4 — Adapting to Phones and Tablets
│   │   ├── 5.2.5 — Keyboard-Aware Layouts
│   │   └── 5.2.6 — Platform-Specific Layout Decisions
│   │
│   ├── Lesson 5.3 — Theming and Design Systems
│   │   ├── 5.3.1 — Design Tokens for Spacing, Color and Typography
│   │   ├── 5.3.2 — Light and Dark Appearance
│   │   ├── 5.3.3 — Theme Providers and Context
│   │   ├── 5.3.4 — Reusable Buttons, Cards and Input Components
│   │   ├── 5.3.5 — Consistent Visual States
│   │   └── 5.3.6 — Organizing a Shared Component Library
│   │
│   ├── Lesson 5.4 — Mobile Accessibility
│   │   ├── 5.4.1 — Accessible Labels, Roles and Hints
│   │   ├── 5.4.2 — Screen Reader Navigation
│   │   ├── 5.4.3 — Focus and Reading Order
│   │   ├── 5.4.4 — Touch Target Size and Contrast
│   │   ├── 5.4.5 — Dynamic Text and Reduced Motion
│   │   └── 5.4.6 — Testing with VoiceOver and TalkBack
│   │
│   └── Lesson 5.5 — Internationalization and Localization
│       ├── 5.5.1 — Separating Text from UI Logic
│       ├── 5.5.2 — Locale and Language Selection
│       ├── 5.5.3 — Formatting Dates, Numbers and Currencies
│       ├── 5.5.4 — Pluralization and Translation Resources
│       ├── 5.5.5 — Right-to-Left Layouts
│       └── 5.5.6 — Testing Localized Screens
│
├── 06. User Interaction, Forms, Gestures and Animation
│   │
│   ├── Lesson 6.1 — Touch Events and Interaction Feedback
│   │   ├── 6.1.1 — Press Events and Pressable States
│   │   ├── 6.1.2 — Touch Target and Hit Slop
│   │   ├── 6.1.3 — Long Press and Disabled States
│   │   ├── 6.1.4 — Haptic Feedback Concepts
│   │   ├── 6.1.5 — Loading and Action Feedback
│   │   └── 6.1.6 — Preventing Duplicate Submissions
│   │
│   ├── Lesson 6.2 — Forms and Input Management
│   │   ├── 6.2.1 — Controlled Text Inputs
│   │   ├── 6.2.2 — Keyboard Types and Input Options
│   │   ├── 6.2.3 — Focus and Input References
│   │   ├── 6.2.4 — Form State and Field Validation
│   │   ├── 6.2.5 — React Hook Form and Schema Validation Concepts
│   │   └── 6.2.6 — Displaying Accessible Form Errors
│   │
│   ├── Lesson 6.3 — Modal Interfaces and Feedback
│   │   ├── 6.3.1 — Modal Components and Presentation
│   │   ├── 6.3.2 — Alerts and Confirmation Dialogs
│   │   ├── 6.3.3 — Bottom Sheet Concepts
│   │   ├── 6.3.4 — Menus and Selection Interfaces
│   │   ├── 6.3.5 — Toast and Snackbar Patterns
│   │   └── 6.3.6 — Dismissal, Focus Restoration and Back Behavior
│   │
│   ├── Lesson 6.4 — Gesture Handling
│   │   ├── 6.4.1 — Touch and Gesture Recognition
│   │   ├── 6.4.2 — Gesture Responder System
│   │   ├── 6.4.3 — React Native Gesture Handler Concepts
│   │   ├── 6.4.4 — Pan, Swipe and Pinch Gestures
│   │   ├── 6.4.5 — Gesture Coordination and Conflicts
│   │   └── 6.4.6 — Building a Swipeable List Item
│   │
│   └── Lesson 6.5 — Animations and Transitions
│       ├── 6.5.1 — Animated Values and Interpolation
│       ├── 6.5.2 — Timing and Spring Animations
│       ├── 6.5.3 — Transform and Opacity Animation
│       ├── 6.5.4 — Layout Animation Concepts
│       ├── 6.5.5 — Reanimated Shared Values and Worklets
│       └── 6.5.6 — Gesture-Driven and Accessible Animations
│
├── 07. Navigation and Application Routing
│   │
│   ├── Lesson 7.1 — Mobile Navigation Fundamentals
│   │   ├── 7.1.1 — Screens, Routes and Navigation History
│   │   ├── 7.1.2 — React Navigation and Expo Router
│   │   ├── 7.1.3 — Navigation Containers and Route Trees
│   │   ├── 7.1.4 — Navigation State and Screen Lifecycle
│   │   ├── 7.1.5 — Choosing a Navigation Structure
│   │   └── 7.1.6 — Native Back Navigation Behavior
│   │
│   ├── Lesson 7.2 — Stack, Tab and Drawer Navigation
│   │   ├── 7.2.1 — Stack Navigation and Screen Transitions
│   │   ├── 7.2.2 — Tab Navigation and Shared Destinations
│   │   ├── 7.2.3 — Drawer Navigation Patterns
│   │   ├── 7.2.4 — Nested Navigators
│   │   ├── 7.2.5 — Headers and Navigation Options
│   │   └── 7.2.6 — Managing Navigation History
│   │
│   ├── Lesson 7.3 — Route Parameters and Typed Navigation
│   │   ├── 7.3.1 — Passing Route Parameters
│   │   ├── 7.3.2 — Reading Screen Parameters
│   │   ├── 7.3.3 — Typing Navigation Destinations
│   │   ├── 7.3.4 — Passing Identifiers Instead of Large Objects
│   │   ├── 7.3.5 — Handling Optional and Invalid Parameters
│   │   └── 7.3.6 — Returning Results Between Screens
│   │
│   ├── Lesson 7.4 — File-Based Routing with Expo Router
│   │   ├── 7.4.1 — File-Based Screen Organization
│   │   ├── 7.4.2 — Layouts and Route Groups
│   │   ├── 7.4.3 — Dynamic Routes and Parameters
│   │   ├── 7.4.4 — Nested Layouts and Tabs
│   │   ├── 7.4.5 — Linking and Programmatic Navigation
│   │   └── 7.4.6 — Handling Missing Routes
│   │
│   └── Lesson 7.5 — Deep Linking and Navigation Flows
│       ├── 7.5.1 — URL Schemes and Linking Concepts
│       ├── 7.5.2 — Universal Links and Android App Links
│       ├── 7.5.3 — Parsing and Validating Incoming Links
│       ├── 7.5.4 — Authentication-Based Navigation
│       ├── 7.5.5 — Restoring Navigation State
│       └── 7.5.6 — Handling Notification-Driven Navigation
│
├── 08. State Management and Application Architecture
│   │
│   ├── Lesson 8.1 — State Management Foundations
│   │   ├── 8.1.1 — Local, Shared and Remote State
│   │   ├── 8.1.2 — Prop Drilling and Context Boundaries
│   │   ├── 8.1.3 — Reducer Patterns with useReducer
│   │   ├── 8.1.4 — Actions and State Transitions
│   │   ├── 8.1.5 — Selecting State Ownership
│   │   └── 8.1.6 — Managing Loading, Success and Error States
│   │
│   ├── Lesson 8.2 — Redux Toolkit
│   │   ├── 8.2.1 — Store Configuration and Providers
│   │   ├── 8.2.2 — Slices and Reducers
│   │   ├── 8.2.3 — Dispatching Actions
│   │   ├── 8.2.4 — Selectors and Derived Data
│   │   ├── 8.2.5 — Async Thunks and Request States
│   │   └── 8.2.6 — Redux DevTools and State Debugging Concepts
│   │
│   ├── Lesson 8.3 — Lightweight State Management
│   │   ├── 8.3.1 — Zustand Store Concepts
│   │   ├── 8.3.2 — State Selectors and Subscriptions
│   │   ├── 8.3.3 — Actions and Immutable Store Updates
│   │   ├── 8.3.4 — Context versus External Stores
│   │   ├── 8.3.5 — Persisted and Ephemeral State Boundaries
│   │   └── 8.3.6 — Choosing a State Management Approach
│   │
│   ├── Lesson 8.4 — Feature-Based Application Architecture
│   │   ├── 8.4.1 — Screens, Components and Feature Modules
│   │   ├── 8.4.2 — Hooks and Presentation Logic
│   │   ├── 8.4.3 — Services and Repository Interfaces
│   │   ├── 8.4.4 — Data Models and Domain Logic
│   │   ├── 8.4.5 — Dependency Injection Concepts
│   │   └── 8.4.6 — Separating Platform Adapters from Shared Code
│   │
│   └── Lesson 8.5 — Maintainable Application Design
│       ├── 8.5.1 — Unidirectional State and Event Flow
│       ├── 8.5.2 — Error Boundaries and Fallback Screens
│       ├── 8.5.3 — Reusable Logic with Custom Hooks
│       ├── 8.5.4 — Dependency Direction and Module Boundaries
│       ├── 8.5.5 — Refactoring and Component Contracts
│       └── 8.5.6 — Organizing a Scalable React Native Project
│
├── 09. Networking, Backend Integration and Server State
│   │
│   ├── Lesson 9.1 — Networking and HTTP Foundations
│   │   ├── 9.1.1 — Client and Server Architecture
│   │   ├── 9.1.2 — URLs, HTTP Methods and Headers
│   │   ├── 9.1.3 — Request and Response Bodies
│   │   ├── 9.1.4 — HTTP Status Codes
│   │   ├── 9.1.5 — JSON Serialization and Parsing
│   │   └── 9.1.6 — HTTPS and Mobile Network Conditions
│   │
│   ├── Lesson 9.2 — Consuming REST APIs
│   │   ├── 9.2.1 — Fetch API and Request Options
│   │   ├── 9.2.2 — Axios and API Client Concepts
│   │   ├── 9.2.3 — GET, POST, PUT, PATCH and DELETE
│   │   ├── 9.2.4 — Request Parameters and Pagination
│   │   ├── 9.2.5 — Validating and Mapping API Data
│   │   └── 9.2.6 — Displaying Remote Data in Components
│   │
│   ├── Lesson 9.3 — Network Reliability and Error Handling
│   │   ├── 9.3.1 — Request Timeouts and Cancellation
│   │   ├── 9.3.2 — Distinguishing Network and Server Errors
│   │   ├── 9.3.3 — Retry Policies and Exponential Backoff
│   │   ├── 9.3.4 — Rate Limits and Request Deduplication
│   │   ├── 9.3.5 — Pull-to-Refresh and Pagination Failures
│   │   └── 9.3.6 — Designing Recoverable Network States
│   │
│   ├── Lesson 9.4 — Remote State with TanStack Query
│   │   ├── 9.4.1 — Queries, Query Keys and Cache Entries
│   │   ├── 9.4.2 — Stale Data and Refetching
│   │   ├── 9.4.3 — Mutations and Cache Invalidation
│   │   ├── 9.4.4 — Optimistic Updates and Rollback
│   │   ├── 9.4.5 — Infinite Queries and Pagination
│   │   └── 9.4.6 — Integrating App Focus and Connectivity
│   │
│   └── Lesson 9.5 — GraphQL and Real-Time Communication
│       ├── 9.5.1 — GraphQL Schemas and Queries
│       ├── 9.5.2 — Mutations and Client Cache Concepts
│       ├── 9.5.3 — WebSocket Connections and Messages
│       ├── 9.5.4 — Subscriptions and Real-Time Updates
│       ├── 9.5.5 — Reconnection and Message Ordering
│       └── 9.5.6 — Choosing REST, GraphQL or Real-Time Transport
│
├── 10. Local Storage, Databases and Offline Applications
│   │
│   ├── Lesson 10.1 — Local Storage Fundamentals
│   │   ├── 10.1.1 — Memory versus Persistent Storage
│   │   ├── 10.1.2 — AsyncStorage and Key-Value Data
│   │   ├── 10.1.3 — Serializing and Deserializing Objects
│   │   ├── 10.1.4 — Storing User Preferences
│   │   ├── 10.1.5 — Reading Data During Startup
│   │   └── 10.1.6 — Limitations of Unencrypted Local Storage
│   │
│   ├── Lesson 10.2 — SQLite and Structured Local Databases
│   │   ├── 10.2.1 — Tables, Rows and Columns
│   │   ├── 10.2.2 — Database Schema and Primary Keys
│   │   ├── 10.2.3 — CRUD Operations with SQLite
│   │   ├── 10.2.4 — Parameterized SQL and Transactions
│   │   ├── 10.2.5 — Indexes and Query Performance
│   │   └── 10.2.6 — Database Initialization and Migration
│   │
│   ├── Lesson 10.3 — Files, Caching and Data Lifecycle
│   │   ├── 10.3.1 — Application-Specific File Directories
│   │   ├── 10.3.2 — Writing and Reading Local Files
│   │   ├── 10.3.3 — Downloading and Caching Resources
│   │   ├── 10.3.4 — Cache Expiration and Eviction
│   │   ├── 10.3.5 — Handling Storage Limits and File Errors
│   │   └── 10.3.6 — Clearing Temporary and User-Specific Data
│   │
│   ├── Lesson 10.4 — Offline-First Application Design
│   │   ├── 10.4.1 — Local Database as Data Source
│   │   ├── 10.4.2 — Connectivity Detection and Its Limitations
│   │   ├── 10.4.3 — Displaying Cached Content Offline
│   │   ├── 10.4.4 — Queuing Local Changes
│   │   ├── 10.4.5 — Pending and Synchronized Item States
│   │   └── 10.4.6 — Designing Offline User Experiences
│   │
│   └── Lesson 10.5 — Data Synchronization and Conflict Resolution
│       ├── 10.5.1 — Client and Server Data Versions
│       ├── 10.5.2 — Synchronization Queues and Retry
│       ├── 10.5.3 — Idempotent Operation Concepts
│       ├── 10.5.4 — Detecting Concurrent Changes
│       ├── 10.5.5 — Conflict Resolution Strategies
│       └── 10.5.6 — Testing Offline-to-Online Recovery
│
├── 11. Device Features and Mobile Platform Services
│   │
│   ├── Lesson 11.1 — Permissions and Application Lifecycle
│   │   ├── 11.1.1 — Runtime Permission Requests
│   │   ├── 11.1.2 — Permission Denial and Restricted Access
│   │   ├── 11.1.3 — AppState and Foreground Transitions
│   │   ├── 11.1.4 — Lifecycle-Aware Resource Cleanup
│   │   ├── 11.1.5 — Platform Settings and Permission Recovery
│   │   └── 11.1.6 — Minimizing Permission Requests
│   │
│   ├── Lesson 11.2 — Camera, Media and Document Access
│   │   ├── 11.2.1 — Camera Preview and Capture
│   │   ├── 11.2.2 — Image and Video Selection
│   │   ├── 11.2.3 — Document Picker and File References
│   │   ├── 11.2.4 — Image Compression and Metadata
│   │   ├── 11.2.5 — Audio and Video Playback Concepts
│   │   └── 11.2.6 — Handling Media Permissions and Errors
│   │
│   ├── Lesson 11.3 — Location, Maps and Sensors
│   │   ├── 11.3.1 — Location Services and Accuracy
│   │   ├── 11.3.2 — Requesting Location with User Consent
│   │   ├── 11.3.3 — Map Views and Coordinate Systems
│   │   ├── 11.3.4 — Markers and Region Changes
│   │   ├── 11.3.5 — Accelerometer and Gyroscope Concepts
│   │   └── 11.3.6 — Battery-Aware Sensor Usage
│   │
│   ├── Lesson 11.4 — Notifications and Background Tasks
│   │   ├── 11.4.1 — Local and Push Notifications
│   │   ├── 11.4.2 — Device Push Tokens and Notification Services
│   │   ├── 11.4.3 — Notification Permission and Presentation
│   │   ├── 11.4.4 — Handling Notification Payloads
│   │   ├── 11.4.5 — Background Task Scheduling and OS Restrictions
│   │   └── 11.4.6 — Testing Background and Foreground Delivery
│   │
│   └── Lesson 11.5 — Sharing, Communication and Device Integrations
│       ├── 11.5.1 — Native Share Sheets
│       ├── 11.5.2 — Clipboard and User Privacy
│       ├── 11.5.3 — Opening External Applications and URLs
│       ├── 11.5.4 — Biometrics and Device Authentication Concepts
│       ├── 11.5.5 — Bluetooth and NFC Integration Concepts
│       └── 11.5.6 — Feature Detection and Platform Fallbacks
│
├── 12. Expo, Native Modules and Platform Integration
│   │
│   ├── Lesson 12.1 — Expo Development Workflow
│   │   ├── 12.1.1 — Expo SDK and Module Ecosystem
│   │   ├── 12.1.2 — Expo Go versus Development Builds
│   │   ├── 12.1.3 — Native Dependencies and Development Clients
│   │   ├── 12.1.4 — Prebuild and Native Project Generation
│   │   ├── 12.1.5 — Config Plugins and Native Configuration
│   │   └── 12.1.6 — Choosing Expo and Community CLI Workflows
│   │
│   ├── Lesson 12.2 — React Native Native Architecture
│   │   ├── 12.2.1 — Legacy Bridge Architecture Concepts
│   │   ├── 12.2.2 — JavaScript Interface and Native Interoperability
│   │   ├── 12.2.3 — TurboModules and Native Module Access
│   │   ├── 12.2.4 — Fabric Renderer and Shadow Trees
│   │   ├── 12.2.5 — Codegen and Typed Native Interfaces
│   │   └── 12.2.6 — Understanding Architecture Compatibility
│   │
│   ├── Lesson 12.3 — Building Native Modules
│   │   ├── 12.3.1 — Android Native Modules with Kotlin Concepts
│   │   ├── 12.3.2 — iOS Native Modules with Swift Concepts
│   │   ├── 12.3.3 — Defining a TypeScript Interface
│   │   ├── 12.3.4 — Passing Data Across the Native Boundary
│   │   ├── 12.3.5 — Native Events and Asynchronous Results
│   │   └── 12.3.6 — Handling Native Module Errors
│   │
│   ├── Lesson 12.4 — Native Components and Platform-Specific UI
│   │   ├── 12.4.1 — Native View Managers and Component Interfaces
│   │   ├── 12.4.2 — Platform Module and Platform-Specific Files
│   │   ├── 12.4.3 — Embedding a Custom Native View
│   │   ├── 12.4.4 — Defining Native Properties and Events
│   │   ├── 12.4.5 — Native View Lifecycle and Layout
│   │   └── 12.4.6 — Integrating Existing Android and iOS Components
│   │
│   └── Lesson 12.5 — Integrating Native SDKs and Dependencies
│       ├── 12.5.1 — Autolinking and Native Package Discovery
│       ├── 12.5.2 — Android Gradle Dependency Concepts
│       ├── 12.5.3 — iOS CocoaPods and Native Dependency Concepts
│       ├── 12.5.4 — Integrating Third-Party Mobile SDKs
│       ├── 12.5.5 — Resolving Native Build and Compatibility Problems
│       └── 12.5.6 — Testing and Maintaining Cross-Platform Integrations
│
├── 13. Authentication, Mobile Security and Privacy
│   │
│   ├── Lesson 13.1 — User Authentication and Session Management
│   │   ├── 13.1.1 — Registration and Sign-In Screens
│   │   ├── 13.1.2 — Authentication versus Authorization
│   │   ├── 13.1.3 — Access and Refresh Token Concepts
│   │   ├── 13.1.4 — Maintaining and Restoring Sessions
│   │   ├── 13.1.5 — Sign-Out and Session Expiration
│   │   └── 13.1.6 — Handling Authentication Failure States
│   │
│   ├── Lesson 13.2 — OAuth and Identity Provider Integration
│   │   ├── 13.2.1 — OAuth and OpenID Connect Fundamentals
│   │   ├── 13.2.2 — Authorization Code Flow with PKCE
│   │   ├── 13.2.3 — System Browser Authentication
│   │   ├── 13.2.4 — Redirect and Callback Validation
│   │   ├── 13.2.5 — Social Sign-In Provider Concepts
│   │   └── 13.2.6 — Account Linking and Authentication Errors
│   │
│   ├── Lesson 13.3 — Secure Storage and Network Communication
│   │   ├── 13.3.1 — Keychain, Android Keystore and Secure Storage
│   │   ├── 13.3.2 — Expo SecureStore Concepts
│   │   ├── 13.3.3 — Protecting Credentials and Tokens
│   │   ├── 13.3.4 — HTTPS and Certificate Trust
│   │   ├── 13.3.5 — Avoiding Secrets in JavaScript Bundles
│   │   └── 13.3.6 — Secure Session Cleanup
│   │
│   ├── Lesson 13.4 — Mobile Application Security
│   │   ├── 13.4.1 — Threat Modeling and Trust Boundaries
│   │   ├── 13.4.2 — Validating External Input and Deep Links
│   │   ├── 13.4.3 — Server-Side Authorization
│   │   ├── 13.4.4 — Secure WebView Integration
│   │   ├── 13.4.5 — Dependency and Third-Party SDK Review
│   │   └── 13.4.6 — Security Testing in Authorized Environments
│   │
│   └── Lesson 13.5 — Privacy and Responsible Data Handling
│       ├── 13.5.1 — Data Minimization and Consent
│       ├── 13.5.2 — Sensitive Device Data and Permissions
│       ├── 13.5.3 — Privacy-Aware Logs and Analytics
│       ├── 13.5.4 — Handling User Data Export and Deletion
│       ├── 13.5.5 — Platform Privacy Disclosures
│       └── 13.5.6 — Testing Privacy and Security Requirements
│
├── 14. Testing, Debugging and Quality Assurance
│   │
│   ├── Lesson 14.1 — React Native Testing Fundamentals
│   │   ├── 14.1.1 — Unit, Component, Integration and End-to-End Tests
│   │   ├── 14.1.2 — Jest Test Structure
│   │   ├── 14.1.3 — Assertions and Test Fixtures
│   │   ├── 14.1.4 — Mocking Dependencies
│   │   ├── 14.1.5 — Testing Asynchronous Logic
│   │   └── 14.1.6 — Writing Deterministic Tests
│   │
│   ├── Lesson 14.2 — Component Testing with React Native Testing Library
│   │   ├── 14.2.1 — Rendering Components in Tests
│   │   ├── 14.2.2 — Queries by Role, Label and Text
│   │   ├── 14.2.3 — Simulating User Events
│   │   ├── 14.2.4 — Testing Component State Transitions
│   │   ├── 14.2.5 — Testing Forms and Validation
│   │   └── 14.2.6 — Testing Accessible UI Behavior
│   │
│   ├── Lesson 14.3 — Integration and End-to-End Testing
│   │   ├── 14.3.1 — Mocking API Responses and Storage
│   │   ├── 14.3.2 — Testing Navigation Flows
│   │   ├── 14.3.3 — Detox and Maestro Concepts
│   │   ├── 14.3.4 — Running Tests on Simulators and Devices
│   │   ├── 14.3.5 — Testing Login and Critical User Journeys
│   │   └── 14.3.6 — Handling Flaky Tests and Test Isolation
│   │
│   ├── Lesson 14.4 — Debugging React Native Applications
│   │   ├── 14.4.1 — React Native DevTools Concepts
│   │   ├── 14.4.2 — Component and State Inspection
│   │   ├── 14.4.3 — Breakpoints, Logs and Stack Traces
│   │   ├── 14.4.4 — Metro Bundler Error Investigation
│   │   ├── 14.4.5 — Android Logcat and Xcode Diagnostics
│   │   └── 14.4.6 — Debugging Native and JavaScript Failures
│   │
│   └── Lesson 14.5 — Cross-Platform Quality Assurance
│       ├── 14.5.1 — Device and OS Compatibility Matrices
│       ├── 14.5.2 — Testing Different Screen Sizes
│       ├── 14.5.3 — Connectivity and Permission Scenarios
│       ├── 14.5.4 — Accessibility and Localization Regression Tests
│       ├── 14.5.5 — Release-Build Smoke Testing
│       └── 14.5.6 — Automated Test Plans and Bug Documentation
│
├── 15. Performance, Reliability and Optimization
│   │
│   ├── Lesson 15.1 — Rendering Performance and Profiling
│   │   ├── 15.1.1 — JavaScript Thread and UI Frame Timing
│   │   ├── 15.1.2 — Measuring Rendering Bottlenecks
│   │   ├── 15.1.3 — React Profiler Concepts
│   │   ├── 15.1.4 — Unnecessary Component Re-Renders
│   │   ├── 15.1.5 — Memoization with React.memo, useMemo and useCallback
│   │   └── 15.1.6 — Balancing Optimization and Code Complexity
│   │
│   ├── Lesson 15.2 — List, Layout and Animation Optimization
│   │   ├── 15.2.1 — Virtualized List Render Windows
│   │   ├── 15.2.2 — Stable Item Keys and Layout Estimates
│   │   ├── 15.2.3 — Batch Rendering and Memory Trade-Offs
│   │   ├── 15.2.4 — Reducing Expensive Layout Calculations
│   │   ├── 15.2.5 — Keeping Animations Responsive
│   │   └── 15.2.6 — Profiling Large Lists and Gestures
│   │
│   ├── Lesson 15.3 — Memory and Resource Management
│   │   ├── 15.3.1 — JavaScript and Native Memory Concepts
│   │   ├── 15.3.2 — Retained References and Subscription Leaks
│   │   ├── 15.3.3 — Cleaning Up Timers and Event Listeners
│   │   ├── 15.3.4 — Image Memory and Asset Cache Limits
│   │   ├── 15.3.5 — Profiling Memory Growth on Devices
│   │   └── 15.3.6 — Managing Resources During Lifecycle Changes
│   │
│   ├── Lesson 15.4 — Application Startup and Network Efficiency
│   │   ├── 15.4.1 — Cold and Warm Start Concepts
│   │   ├── 15.4.2 — Measuring Time to First Useful Screen
│   │   ├── 15.4.3 — Deferring Nonessential Initialization
│   │   ├── 15.4.4 — Optimizing Bundles and Asset Loading
│   │   ├── 15.4.5 — Request Batching and Data Transfer Costs
│   │   └── 15.4.6 — Reducing Work on Slow Devices and Networks
│   │
│   └── Lesson 15.5 — Production Reliability and Diagnostics
│       ├── 15.5.1 — Error Monitoring and Crash Reporting
│       ├── 15.5.2 — JavaScript Source Maps and Native Symbols
│       ├── 15.5.3 — Performance Metrics and Nonfatal Errors
│       ├── 15.5.4 — Privacy-Aware Diagnostic Context
│       ├── 15.5.5 — Identifying Release Regressions
│       └── 15.5.6 — Investigating and Prioritizing Production Issues
│
├── 16. Build, Deployment and Application Distribution
│   │
│   ├── Lesson 16.1 — Application Build Configuration
│   │   ├── 16.1.1 — Debug and Release Builds
│   │   ├── 16.1.2 — Environment Configuration and Feature Flags
│   │   ├── 16.1.3 — Application Identifiers and Version Numbers
│   │   ├── 16.1.4 — Build Profiles and Platform Targets
│   │   ├── 16.1.5 — Managing Native Dependencies and Assets
│   │   └── 16.1.6 — Validating Release Configuration
│   │
│   ├── Lesson 16.2 — Android Build and Google Play Distribution
│   │   ├── 16.2.1 — Gradle Build Variants
│   │   ├── 16.2.2 — APK and Android App Bundle Concepts
│   │   ├── 16.2.3 — Android Signing Keys and Secure Management
│   │   ├── 16.2.4 — Google Play Console Release Tracks
│   │   ├── 16.2.5 — Store Listing and Data Safety Information
│   │   └── 16.2.6 — Testing and Publishing Android Releases
│   │
│   ├── Lesson 16.3 — iOS Build and App Store Distribution
│   │   ├── 16.3.1 — Xcode Build Settings and Schemes
│   │   ├── 16.3.2 — iOS Signing Certificates and Provisioning
│   │   ├── 16.3.3 — Application Capabilities and Entitlements
│   │   ├── 16.3.4 — Archives and TestFlight Distribution
│   │   ├── 16.3.5 — App Store Connect and Review Process
│   │   └── 16.3.6 — Testing and Publishing iOS Releases
│   │
│   ├── Lesson 16.4 — CI/CD and Expo Application Services
│   │   ├── 16.4.1 — Automated Build and Test Pipelines
│   │   ├── 16.4.2 — EAS Build Profiles and Credentials
│   │   ├── 16.4.3 — EAS Submit and Delivery Concepts
│   │   ├── 16.4.4 — Workflow Triggers and Build Artifacts
│   │   ├── 16.4.5 — Secure CI Secrets and Release Gates
│   │   └── 16.4.6 — Managing Build Failures and Rollback Planning
│   │
│   └── Lesson 16.5 — Application Updates and Production Maintenance
│       ├── 16.5.1 — JavaScript and Native Update Boundaries
│       ├── 16.5.2 — Over-the-Air Updates and Runtime Compatibility
│       ├── 16.5.3 — Release Channels and Staged Rollouts
│       ├── 16.5.4 — Store Policy and Update Constraints
│       ├── 16.5.5 — Monitoring Adoption and Data Migrations
│       └── 16.5.6 — Maintaining Dependencies and Responding to Incidents
│
└── 17. Practical React Native Projects and Capstone
    │
    ├── Lesson 17.1 — Project 1 — Personal Task Manager
    │   ├── 17.1.1 — Defining Task Models and Screen Requirements
    │   ├── 17.1.2 — Creating Responsive Lists and Task Forms
    │   ├── 17.1.3 — Implementing Add, Edit and Delete Actions
    │   ├── 17.1.4 — Persisting Tasks and Preferences Locally
    │   ├── 17.1.5 — Adding Filters, Search and Accessible Feedback
    │   └── 17.1.6 — Testing on Android and iOS
    │
    ├── Lesson 17.2 — Project 2 — API-Powered Content Application
    │   ├── 17.2.1 — Designing Content Models and API Services
    │   ├── 17.2.2 — Building List, Detail and Search Screens
    │   ├── 17.2.3 — Implementing Typed Routes and Navigation
    │   ├── 17.2.4 — Fetching, Caching and Paginating Data
    │   ├── 17.2.5 — Handling Loading, Offline and Error States
    │   └── 17.2.6 — Testing API and Component Integration
    │
    ├── Lesson 17.3 — Project 3 — Offline Field Reporting Application
    │   ├── 17.3.1 — Designing Report Models and Workflow
    │   ├── 17.3.2 — Capturing Images and Consented Location
    │   ├── 17.3.3 — Storing Reports in SQLite
    │   ├── 17.3.4 — Queuing Uploads and Synchronizing Changes
    │   ├── 17.3.5 — Handling Network Interruptions and Conflicts
    │   └── 17.3.6 — Testing Device Permissions and Data Integrity
    │
    ├── Lesson 17.4 — Project 4 — Authenticated Commerce Application
    │   ├── 17.4.1 — Designing Catalog and Account Screens
    │   ├── 17.4.2 — Implementing Secure Sign-In and Session Management
    │   ├── 17.4.3 — Managing Cart and Checkout State
    │   ├── 17.4.4 — Integrating Simulated Order and Payment Services
    │   ├── 17.4.5 — Handling Transaction Outcomes and Recovery
    │   └── 17.4.6 — Testing End-to-End User Journeys
    │
    └── Lesson 17.5 — Project 5 — Production-Ready Cross-Platform Capstone
        ├── 17.5.1 — Defining Requirements and Acceptance Criteria
        ├── 17.5.2 — Planning Feature Architecture and Data Flow
        ├── 17.5.3 — Implementing Shared UI and Native Integrations
        ├── 17.5.4 — Applying Security, Accessibility and Performance Checks
        ├── 17.5.5 — Preparing Signed Android and iOS Release Builds
        └── 17.5.6 — Delivering Documentation, Demonstration and Maintenance Plan
```

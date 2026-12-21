# SwiftUI — Syllabus

**AST-style hierarchical knowledge tree | Beginner → Advanced**

- **Category:** Application Development
- **Sections:** 15
- **Lessons:** 75
- **Sublessons:** 450
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.
- Treat SwiftUI as an independent declarative Apple-platform UI curriculum. Introduce essential Swift prerequisites, emphasize layout, view identity, observation, state-driven rendering, navigation, drawing, gestures, accessibility and platform integrations. Explain compatibility patterns when needed and verify version-sensitive APIs and platform requirements against official documentation when creating lessons.

## Complete syllabus tree

```text
SwiftUI
│
├── 01. SwiftUI Foundations and Development Environment
│   │
│   ├── Lesson 1.1 — Introduction to SwiftUI
│   │   ├── 1.1.1 — What Is SwiftUI?
│   │   ├── 1.1.2 — Declarative and Imperative UI
│   │   ├── 1.1.3 — SwiftUI and the Apple Platform Ecosystem
│   │   ├── 1.1.4 — Views, State and Rendering
│   │   ├── 1.1.5 — SwiftUI versus UIKit and AppKit
│   │   └── 1.1.6 — The SwiftUI Application Development Workflow
│   │
│   ├── Lesson 1.2 — Xcode and SwiftUI Project Setup
│   │   ├── 1.2.1 — Xcode Projects, Targets and Schemes
│   │   ├── 1.2.2 — Creating a SwiftUI Application
│   │   ├── 1.2.3 — Project Files and Asset Catalogs
│   │   ├── 1.2.4 — Running in Simulator and on Devices
│   │   ├── 1.2.5 — SwiftUI Canvas and Previews
│   │   └── 1.2.6 — Reading Build and Runtime Diagnostics
│   │
│   ├── Lesson 1.3 — Application Structure and Lifecycle
│   │   ├── 1.3.1 — App Protocol and Application Entry Point
│   │   ├── 1.3.2 — Scene and WindowGroup
│   │   ├── 1.3.3 — Root Views and View Hierarchies
│   │   ├── 1.3.4 — Scene Phase and Lifecycle Changes
│   │   ├── 1.3.5 — Scene-Level and Application-Level State
│   │   └── 1.3.6 — Multiple Windows and Platform Differences
│   │
│   ├── Lesson 1.4 — The SwiftUI View Model
│   │   ├── 1.4.1 — The View Protocol and Body Property
│   │   ├── 1.4.2 — Value Types and View Descriptions
│   │   ├── 1.4.3 — Declarative View Trees
│   │   ├── 1.4.4 — View Identity and Lifetime
│   │   ├── 1.4.5 — Dependency Tracking and View Updates
│   │   └── 1.4.6 — Rendering and Layout at a High Level
│   │
│   └── Lesson 1.5 — First SwiftUI Application
│       ├── 1.5.1 — Creating and Composing Basic Views
│       ├── 1.5.2 — Applying View Modifiers
│       ├── 1.5.3 — Displaying Dynamic Text
│       ├── 1.5.4 — Handling a Button Action
│       ├── 1.5.5 — Updating Local View State
│       └── 1.5.6 — Building and Previewing a Counter
│
├── 02. Swift Language Essentials for SwiftUI
│   │
│   ├── Lesson 2.1 — Swift Fundamentals
│   │   ├── 2.1.1 — Constants, Variables and Type Inference
│   │   ├── 2.1.2 — Primitive Types and Strings
│   │   ├── 2.1.3 — Operators and Expressions
│   │   ├── 2.1.4 — Conditionals and Loops
│   │   ├── 2.1.5 — Functions and Return Values
│   │   └── 2.1.6 — Optionals and Safe Unwrapping
│   │
│   ├── Lesson 2.2 — Collections and Data Transformations
│   │   ├── 2.2.1 — Arrays, Dictionaries and Sets
│   │   ├── 2.2.2 — Collection Iteration
│   │   ├── 2.2.3 — Map, Filter and Reduce
│   │   ├── 2.2.4 — Sorting and Searching Collections
│   │   ├── 2.2.5 — Mutating and Nonmutating Operations
│   │   └── 2.2.6 — Transforming Model Data into UI Content
│   │
│   ├── Lesson 2.3 — Structures, Classes and Enumerations
│   │   ├── 2.3.1 — Properties and Methods
│   │   ├── 2.3.2 — Initializers and Computed Properties
│   │   ├── 2.3.3 — Value and Reference Semantics
│   │   ├── 2.3.4 — Enumerations and Associated Values
│   │   ├── 2.3.5 — Pattern Matching with Switch
│   │   └── 2.3.6 — Modeling Screen Data with Swift Types
│   │
│   ├── Lesson 2.4 — Protocols, Extensions and Generics
│   │   ├── 2.4.1 — Protocol Requirements and Conformance
│   │   ├── 2.4.2 — Protocol Extensions
│   │   ├── 2.4.3 — Generic Types and Functions
│   │   ├── 2.4.4 — Opaque Types and some View
│   │   ├── 2.4.5 — Identifiable, Equatable and Hashable
│   │   └── 2.4.6 — Modeling Reusable Component Contracts
│   │
│   └── Lesson 2.5 — Closures, Property Wrappers and Result Builders
│       ├── 2.5.1 — Closure Syntax and Captured Values
│       ├── 2.5.2 — Passing Closures as Arguments
│       ├── 2.5.3 — Escaping Closures and Ownership Concepts
│       ├── 2.5.4 — Property Wrapper Fundamentals
│       ├── 2.5.5 — ViewBuilder and Result Builder Concepts
│       └── 2.5.6 — Building Configurable SwiftUI Components
│
├── 03. View Composition and Layout
│   │
│   ├── Lesson 3.1 — Fundamental SwiftUI Views
│   │   ├── 3.1.1 — Text and Text Formatting
│   │   ├── 3.1.2 — Image and SF Symbols
│   │   ├── 3.1.3 — Label and Link
│   │   ├── 3.1.4 — Button and Toggle
│   │   ├── 3.1.5 — Divider, Spacer and EmptyView
│   │   └── 3.1.6 — Composing Views into Screen Content
│   │
│   ├── Lesson 3.2 — Stacks and View Alignment
│   │   ├── 3.2.1 — VStack and HStack
│   │   ├── 3.2.2 — ZStack and Layering
│   │   ├── 3.2.3 — Stack Spacing and Alignment
│   │   ├── 3.2.4 — Spacer and Flexible Space
│   │   ├── 3.2.5 — Alignment Guides
│   │   └── 3.2.6 — Building Nested Layouts
│   │
│   ├── Lesson 3.3 — View Modifiers and Layout Constraints
│   │   ├── 3.3.1 — Modifier Order and View Wrapping
│   │   ├── 3.3.2 — Frame and Proposed Sizes
│   │   ├── 3.3.3 — Padding and Background
│   │   ├── 3.3.4 — Overlay and Clipping
│   │   ├── 3.3.5 — Fixed Size and Layout Priority
│   │   └── 3.3.6 — Understanding the Parent-Child Layout Negotiation
│   │
│   ├── Lesson 3.4 — Geometry and Adaptive Layout
│   │   ├── 3.4.1 — GeometryReader and Local Coordinates
│   │   ├── 3.4.2 — Coordinate Spaces
│   │   ├── 3.4.3 — Measuring Container Size
│   │   ├── 3.4.4 — ViewThatFits and Adaptive Content
│   │   ├── 3.4.5 — Preference Keys and Child-to-Parent Layout Information
│   │   └── 3.4.6 — Avoiding Unnecessary Geometry Dependencies
│   │
│   └── Lesson 3.5 — Custom Layout and Reusable Composition
│       ├── 3.5.1 — Group and Conditional View Composition
│       ├── 3.5.2 — Reusable Container Views with ViewBuilder
│       ├── 3.5.3 — Layout Protocol Concepts
│       ├── 3.5.4 — Measuring Subviews and Calculating Placement
│       ├── 3.5.5 — Implementing a Custom Flow Layout
│       └── 3.5.6 — Previewing Layouts Across Screen Sizes
│
├── 04. Controls, Forms and User Interaction
│   │
│   ├── Lesson 4.1 — Buttons and Action Controls
│   │   ├── 4.1.1 — Button Labels and Actions
│   │   ├── 4.1.2 — Button Roles and Styles
│   │   ├── 4.1.3 — Menus and Context Menus
│   │   ├── 4.1.4 — Toggle and Control Bindings
│   │   ├── 4.1.5 — Slider and Stepper
│   │   └── 4.1.6 — Disabled States and Action Feedback
│   │
│   ├── Lesson 4.2 — Text Entry and Keyboard Handling
│   │   ├── 4.2.1 — TextField and SecureField
│   │   ├── 4.2.2 — TextEditor and Multiline Input
│   │   ├── 4.2.3 — FocusState and Field Focus
│   │   ├── 4.2.4 — Keyboard Types and Submit Actions
│   │   ├── 4.2.5 — Keyboard Avoidance and Scroll Behavior
│   │   └── 4.2.6 — Input Formatting and Validation
│   │
│   ├── Lesson 4.3 — Selection and Date Controls
│   │   ├── 4.3.1 — Picker and Selection Bindings
│   │   ├── 4.3.2 — Segmented and Menu Picker Styles
│   │   ├── 4.3.3 — DatePicker and Date Ranges
│   │   ├── 4.3.4 — Multi-Selection Concepts
│   │   ├── 4.3.5 — ColorPicker
│   │   └── 4.3.6 — Choosing Controls for Different Data Types
│   │
│   ├── Lesson 4.4 — Forms and Settings Interfaces
│   │   ├── 4.4.1 — Form and Section Structures
│   │   ├── 4.4.2 — Editing Model Values through Bindings
│   │   ├── 4.4.3 — Field-Level and Form-Level Validation
│   │   ├── 4.4.4 — Save, Cancel and Reset Workflows
│   │   ├── 4.4.5 — Displaying Inline Errors and Help
│   │   └── 4.4.6 — Building a Settings Screen
│   │
│   └── Lesson 4.5 — Alerts, Dialogs and Modal Presentation
│       ├── 4.5.1 — Alert Presentation and Actions
│       ├── 4.5.2 — Confirmation Dialogs
│       ├── 4.5.3 — Sheet Presentation and Dismissal
│       ├── 4.5.4 — Full-Screen Covers and Popovers
│       ├── 4.5.5 — Presentation Detents and Drag Indicators
│       └── 4.5.6 — Coordinating Modal State and User Feedback
│
├── 05. State Management, Observation and Data Flow
│   │
│   ├── Lesson 5.1 — Local State and Source of Truth
│   │   ├── 5.1.1 — State and View-Local Storage
│   │   ├── 5.1.2 — Initializing State
│   │   ├── 5.1.3 — State Lifetime and View Identity
│   │   ├── 5.1.4 — State Changes and View Invalidation
│   │   ├── 5.1.5 — Derived Values versus Stored State
│   │   └── 5.1.6 — Choosing the Source of Truth
│   │
│   ├── Lesson 5.2 — Bindings and Parent-Child Communication
│   │   ├── 5.2.1 — Binding and Two-Way Data Flow
│   │   ├── 5.2.2 — Projected Values and Dollar Syntax
│   │   ├── 5.2.3 — Passing Bindings to Child Views
│   │   ├── 5.2.4 — Creating Custom Bindings
│   │   ├── 5.2.5 — Bindings to Collection Elements
│   │   └── 5.2.6 — Keeping Binding Ownership Clear
│   │
│   ├── Lesson 5.3 — Observable Models and the Observation Framework
│   │   ├── 5.3.1 — Observable Macro and Property Tracking
│   │   ├── 5.3.2 — Owning Observable Models with State
│   │   ├── 5.3.3 — Passing Observable Models to Views
│   │   ├── 5.3.4 — Bindable and Editable Properties
│   │   ├── 5.3.5 — Dependency-Based View Updates
│   │   └── 5.3.6 — Designing Shared Observable Models
│   │
│   ├── Lesson 5.4 — ObservableObject and Existing SwiftUI Code
│   │   ├── 5.4.1 — ObservableObject and Published
│   │   ├── 5.4.2 — StateObject and Object Ownership
│   │   ├── 5.4.3 — ObservedObject and Borrowed Models
│   │   ├── 5.4.4 — EnvironmentObject and Shared Dependencies
│   │   ├── 5.4.5 — Combine Notifications and View Updates
│   │   └── 5.4.6 — Migrating Observation Patterns when Supported
│   │
│   └── Lesson 5.5 — Environment and State Architecture
│       ├── 5.5.1 — Reading Built-In Environment Values
│       ├── 5.5.2 — Injecting Custom Environment Values
│       ├── 5.5.3 — Sharing Observable Models through Environment
│       ├── 5.5.4 — Scoped Dependencies and Preview Overrides
│       ├── 5.5.5 — Avoiding Global Mutable State
│       └── 5.5.6 — Tracing State Ownership Across Screen Hierarchies
│
├── 06. Navigation and Screen Coordination
│   │
│   ├── Lesson 6.1 — NavigationStack Fundamentals
│   │   ├── 6.1.1 — Navigation Containers and Destinations
│   │   ├── 6.1.2 — NavigationLink and Value-Based Navigation
│   │   ├── 6.1.3 — Navigation Titles and Back Behavior
│   │   ├── 6.1.4 — Stack State and Screen Identity
│   │   ├── 6.1.5 — Navigation Destination Registration
│   │   └── 6.1.6 — Building a List-to-Detail Flow
│   │
│   ├── Lesson 6.2 — Programmatic and Typed Navigation
│   │   ├── 6.2.1 — Route Models and Hashable Destinations
│   │   ├── 6.2.2 — NavigationPath and Typed Path State
│   │   ├── 6.2.3 — Initiating Navigation from Actions
│   │   ├── 6.2.4 — Popping and Resetting Navigation Stacks
│   │   ├── 6.2.5 — Passing Identifiers between Screens
│   │   └── 6.2.6 — Restoring Navigation from Validated State
│   │
│   ├── Lesson 6.3 — Tab Navigation and Toolbars
│   │   ├── 6.3.1 — TabView and Tab Selection
│   │   ├── 6.3.2 — Organizing Root Destinations
│   │   ├── 6.3.3 — Independent Navigation Stacks for Tabs
│   │   ├── 6.3.4 — Toolbar Items and Placement
│   │   ├── 6.3.5 — Navigation Bar Appearance Concepts
│   │   └── 6.3.6 — Coordinating Tab and Stack State
│   │
│   ├── Lesson 6.4 — Split Views and Multicolumn Navigation
│   │   ├── 6.4.1 — NavigationSplitView Structure
│   │   ├── 6.4.2 — Sidebar Selection and Detail Content
│   │   ├── 6.4.3 — Two-Column and Three-Column Interfaces
│   │   ├── 6.4.4 — Column Visibility and Adaptive Collapse
│   │   ├── 6.4.5 — Selection State Across Platforms
│   │   └── 6.4.6 — Building an Adaptive Master-Detail Interface
│   │
│   └── Lesson 6.5 — Deep Links and Navigation Coordination
│       ├── 6.5.1 — Incoming URLs and User Activities
│       ├── 6.5.2 — Parsing and Validating Route Data
│       ├── 6.5.3 — Centralized Navigation State
│       ├── 6.5.4 — Authentication-Gated Destinations
│       ├── 6.5.5 — Coordinating Sheets with Navigation
│       └── 6.5.6 — Handling Missing or Invalid Destinations
│
├── 07. Lists, Collections and Scrolling
│   │
│   ├── Lesson 7.1 — Dynamic Views with ForEach
│   │   ├── 7.1.1 — Iterating over Identifiable Data
│   │   ├── 7.1.2 — Stable Identifiers and Data Identity
│   │   ├── 7.1.3 — Rendering Repeated Views
│   │   ├── 7.1.4 — Handling Collection Changes
│   │   ├── 7.1.5 — Binding Editable Collection Items
│   │   └── 7.1.6 — Avoiding Unstable Identifiers
│   │
│   ├── Lesson 7.2 — Lists and Grouped Content
│   │   ├── 7.2.1 — List and Row Composition
│   │   ├── 7.2.2 — Sections and Headers
│   │   ├── 7.2.3 — List Styles and Row Appearance
│   │   ├── 7.2.4 — Selection and EditMode
│   │   ├── 7.2.5 — Deleting and Moving Items
│   │   └── 7.2.6 — Row Actions and Swipe Actions
│   │
│   ├── Lesson 7.3 — ScrollView and Lazy Stacks
│   │   ├── 7.3.1 — Vertical and Horizontal Scrolling
│   │   ├── 7.3.2 — LazyVStack and LazyHStack
│   │   ├── 7.3.3 — Scroll Content and Indicators
│   │   ├── 7.3.4 — Programmatic Scrolling and Scroll Positions
│   │   ├── 7.3.5 — Paging and Scroll Target Concepts
│   │   └── 7.3.6 — Choosing List or Custom Scroll Content
│   │
│   ├── Lesson 7.4 — Grid Layouts and Tables
│   │   ├── 7.4.1 — Grid Rows and Columns
│   │   ├── 7.4.2 — LazyVGrid and LazyHGrid
│   │   ├── 7.4.3 — Fixed, Flexible and Adaptive Grid Items
│   │   ├── 7.4.4 — Table and Column Concepts
│   │   ├── 7.4.5 — Responsive Collection Layout
│   │   └── 7.4.6 — Choosing Eager and Lazy Grids
│   │
│   └── Lesson 7.5 — Search, Filtering and Collection States
│       ├── 7.5.1 — Searchable and Search Text
│       ├── 7.5.2 — Filtering and Sorting Model Data
│       ├── 7.5.3 — Grouping Data into Sections
│       ├── 7.5.4 — Empty, Loading and Error Content
│       ├── 7.5.5 — Refreshable and Pagination Concepts
│       └── 7.5.6 — Maintaining Selection when Data Changes
│
├── 08. Visual Design, Drawing and Data Visualization
│   │
│   ├── Lesson 8.1 — Styling and SwiftUI Design Systems
│   │   ├── 8.1.1 — Colors and Semantic Design Tokens
│   │   ├── 8.1.2 — Typography and Font Styles
│   │   ├── 8.1.3 — Spacing and Component Layout Tokens
│   │   ├── 8.1.4 — Custom ViewModifier Implementations
│   │   ├── 8.1.5 — Custom ButtonStyle and Control Styles
│   │   └── 8.1.6 — Building a Consistent Component Library
│   │
│   ├── Lesson 8.2 — Images, Symbols and Visual Effects
│   │   ├── 8.2.1 — Asset Catalog Image Resources
│   │   ├── 8.2.2 — Resizable Images and Aspect Ratios
│   │   ├── 8.2.3 — AsyncImage and Image Loading Phases
│   │   ├── 8.2.4 — SF Symbols and Symbol Rendering Modes
│   │   ├── 8.2.5 — Materials, Blur and Opacity
│   │   └── 8.2.6 — Image Masks and Blending
│   │
│   ├── Lesson 8.3 — Shapes, Paths and Drawing
│   │   ├── 8.3.1 — Built-In Shapes and Geometry
│   │   ├── 8.3.2 — Fill, Stroke and StrokeBorder
│   │   ├── 8.3.3 — Path Commands and Coordinate Systems
│   │   ├── 8.3.4 — Custom Shape Implementations
│   │   ├── 8.3.5 — Gradients and ShapeStyle
│   │   └── 8.3.6 — Creating a Custom Progress Indicator
│   │
│   ├── Lesson 8.4 — Canvas and Advanced Graphics
│   │   ├── 8.4.1 — Canvas and GraphicsContext
│   │   ├── 8.4.2 — Drawing Geometry and Text
│   │   ├── 8.4.3 — Transforms and Coordinate Mapping
│   │   ├── 8.4.4 — Compositing Groups and Masks
│   │   ├── 8.4.5 — Drawing Efficiency and Accessibility
│   │   └── 8.4.6 — Building a Custom Data-Driven Graphic
│   │
│   └── Lesson 8.5 — Swift Charts and Data Presentation
│       ├── 8.5.1 — Chart Data and Mark Types
│       ├── 8.5.2 — Bar, Line and Point Marks
│       ├── 8.5.3 — Scales, Axes and Legends
│       ├── 8.5.4 — Encoding Categories with Color and Position
│       ├── 8.5.5 — Chart Selection and Annotations
│       └── 8.5.6 — Creating Accessible and Accurate Charts
│
├── 09. Animation, Gestures and Dynamic Interfaces
│   │
│   ├── Lesson 9.1 — SwiftUI Animation Fundamentals
│   │   ├── 9.1.1 — Animating State-Driven Changes
│   │   ├── 9.1.2 — Implicit Animation with Value Dependencies
│   │   ├── 9.1.3 — Explicit Animation with withAnimation
│   │   ├── 9.1.4 — Timing Curves and Duration
│   │   ├── 9.1.5 — Spring Animations and Damping
│   │   └── 9.1.6 — Animating Position, Size and Opacity
│   │
│   ├── Lesson 9.2 — Transitions and View Insertion
│   │   ├── 9.2.1 — Insertion and Removal Transitions
│   │   ├── 9.2.2 — Opacity, Move and Scale Transitions
│   │   ├── 9.2.3 — Asymmetric Transitions
│   │   ├── 9.2.4 — Combining Multiple Transitions
│   │   ├── 9.2.5 — Identity and Conditional Rendering
│   │   └── 9.2.6 — Coordinating Animation and Presentation State
│   │
│   ├── Lesson 9.3 — Advanced Animation Techniques
│   │   ├── 9.3.1 — Animatable Protocol and Animatable Data
│   │   ├── 9.3.2 — Interpolating Custom Values
│   │   ├── 9.3.3 — Matched Geometry Effects
│   │   ├── 9.3.4 — Phase and Keyframe Animator Concepts
│   │   ├── 9.3.5 — TimelineView and Time-Driven Updates
│   │   └── 9.3.6 — Animation Transactions and Interruptions
│   │
│   ├── Lesson 9.4 — Gesture Recognition and Composition
│   │   ├── 9.4.1 — Tap and LongPress Gestures
│   │   ├── 9.4.2 — Drag and Spatial Gesture Coordinates
│   │   ├── 9.4.3 — Magnification and Rotation Gestures
│   │   ├── 9.4.4 — GestureState and Temporary Values
│   │   ├── 9.4.5 — Simultaneous, Sequential and Exclusive Gestures
│   │   └── 9.4.6 — Hit Testing and Gesture Priority
│   │
│   └── Lesson 9.5 — Gesture-Driven and Animated Components
│       ├── 9.5.1 — Swipe and Drag Interactions
│       ├── 9.5.2 — Drag Boundaries and Snap Positions
│       ├── 9.5.3 — Interactive Card Expansion
│       ├── 9.5.4 — Drag and Drop with Transferable Concepts
│       ├── 9.5.5 — Sensory Feedback and Reduced Motion
│       └── 9.5.6 — Designing Predictable Gesture and Animation Behavior
│
├── 10. Adaptive Interfaces, Accessibility and Localization
│   │
│   ├── Lesson 10.1 — Adaptive UI Across Apple Devices
│   │   ├── 10.1.1 — Size Classes and Available Space
│   │   ├── 10.1.2 — Safe Areas and System Insets
│   │   ├── 10.1.3 — Device Orientation and Window Resizing
│   │   ├── 10.1.4 — Adapting Navigation and Content Density
│   │   ├── 10.1.5 — Platform Conditional Views and Modifiers
│   │   └── 10.1.6 — Testing Compact and Regular Layouts
│   │
│   ├── Lesson 10.2 — Appearance and Dynamic Typography
│   │   ├── 10.2.1 — Color Scheme Environment
│   │   ├── 10.2.2 — Light and Dark Appearance
│   │   ├── 10.2.3 — Semantic Colors and Contrast
│   │   ├── 10.2.4 — Dynamic Type and ScaledMetric
│   │   ├── 10.2.5 — Supporting Text Expansion
│   │   └── 10.2.6 — Previewing Appearance and Text Size Variations
│   │
│   ├── Lesson 10.3 — SwiftUI Accessibility Fundamentals
│   │   ├── 10.3.1 — Accessibility Labels, Values and Hints
│   │   ├── 10.3.2 — Accessibility Traits and Control Semantics
│   │   ├── 10.3.3 — Grouping Related Elements
│   │   ├── 10.3.4 — VoiceOver Reading Order
│   │   ├── 10.3.5 — Accessibility Actions and Custom Controls
│   │   └── 10.3.6 — Testing Keyboard and Assistive Technology Navigation
│   │
│   ├── Lesson 10.4 — Inclusive Interaction Design
│   │   ├── 10.4.1 — Touch Targets and Pointer Interaction
│   │   ├── 10.4.2 — Accessibility Focus and Announcements
│   │   ├── 10.4.3 — Reduced Motion and Transparency Preferences
│   │   ├── 10.4.4 — Differentiating without Color
│   │   ├── 10.4.5 — Accessible Charts and Custom Drawings
│   │   └── 10.4.6 — Checking Accessibility with Inspector and Real Devices
│   │
│   └── Lesson 10.5 — Localization and Internationalization
│       ├── 10.5.1 — String Catalogs and Localized Text
│       ├── 10.5.2 — Localized Interpolation and Pluralization
│       ├── 10.5.3 — FormatStyle for Numbers, Dates and Currency
│       ├── 10.5.4 — Locale and Calendar Environment
│       ├── 10.5.5 — Right-to-Left Layout Direction
│       └── 10.5.6 — Testing Different Languages and Regional Settings
│
├── 11. Asynchronous UI, Networking and Application Architecture
│   │
│   ├── Lesson 11.1 — Swift Error Handling and Concurrency
│   │   ├── 11.1.1 — Throwing Functions and Error Types
│   │   ├── 11.1.2 — Async and Await
│   │   ├── 11.1.3 — Tasks and Structured Concurrency
│   │   ├── 11.1.4 — Cancellation and Task Lifetime
│   │   ├── 11.1.5 — MainActor and UI-Isolated State
│   │   └── 11.1.6 — Actors and Shared Mutable Data
│   │
│   ├── Lesson 11.2 — Asynchronous Work in SwiftUI Views
│   │   ├── 11.2.1 — Task Modifier and Task Identity
│   │   ├── 11.2.2 — View Appearance and Disappearance
│   │   ├── 11.2.3 — Loading, Success and Failure State Models
│   │   ├── 11.2.4 — Cancellation on Navigation Changes
│   │   ├── 11.2.5 — Refresh Actions and Retry Workflows
│   │   └── 11.2.6 — Preventing Outdated Results from Replacing State
│   │
│   ├── Lesson 11.3 — Networking and Remote Content
│   │   ├── 11.3.1 — HTTP Requests and URLSession
│   │   ├── 11.3.2 — Codable Models and JSON Decoding
│   │   ├── 11.3.3 — Mapping API Responses to Presentation Models
│   │   ├── 11.3.4 — Handling Network and Decoding Errors
│   │   ├── 11.3.5 — Pagination and Image Caching Concepts
│   │   └── 11.3.6 — Presenting Remote Content with Recoverable UI States
│   │
│   ├── Lesson 11.4 — MVVM and Feature-Based Architecture
│   │   ├── 11.4.1 — Models, Views and View Models
│   │   ├── 11.4.2 — Observable Presentation State
│   │   ├── 11.4.3 — User Actions and State Transitions
│   │   ├── 11.4.4 — Service and Repository Abstractions
│   │   ├── 11.4.5 — Protocol-Based Dependency Injection
│   │   └── 11.4.6 — Structuring Features and Shared Views
│   │
│   └── Lesson 11.5 — Reactive Patterns and Maintainable Data Flow
│       ├── 11.5.1 — Combine Publishers and Subscribers
│       ├── 11.5.2 — Mapping and Filtering Event Streams
│       ├── 11.5.3 — Debouncing User Input
│       ├── 11.5.4 — Integrating AsyncSequence with Views
│       ├── 11.5.5 — Choosing Observation, Combine or Async Sequences
│       └── 11.5.6 — Separating Side Effects from View Rendering
│
├── 12. Persistence, Data Modeling and Offline Experiences
│   │
│   ├── Lesson 12.1 — Preferences and Scene Restoration
│   │   ├── 12.1.1 — AppStorage and UserDefaults
│   │   ├── 12.1.2 — SceneStorage and Scene Restoration
│   │   ├── 12.1.3 — Choosing Transient or Persistent State
│   │   ├── 12.1.4 — Storing Lightweight Settings
│   │   ├── 12.1.5 — Restoring Selection and Draft Interfaces
│   │   └── 12.1.6 — Avoiding Sensitive Data in Preference Storage
│   │
│   ├── Lesson 12.2 — SwiftData Fundamentals
│   │   ├── 12.2.1 — Model Macro and Persistent Models
│   │   ├── 12.2.2 — ModelContainer and ModelContext
│   │   ├── 12.2.3 — Creating and Inserting Records
│   │   ├── 12.2.4 — Query and Reactive Fetching
│   │   ├── 12.2.5 — Updating and Deleting Records
│   │   └── 12.2.6 — Handling Persistence Errors
│   │
│   ├── Lesson 12.3 — Relationships, Queries and Model Evolution
│   │   ├── 12.3.1 — Model Relationships and Inverse References
│   │   ├── 12.3.2 — Delete Rules and Data Integrity
│   │   ├── 12.3.3 — Predicates and Sort Descriptors
│   │   ├── 12.3.4 — Dynamic Queries and Filter Criteria
│   │   ├── 12.3.5 — Schema Versions and Migration Concepts
│   │   └── 12.3.6 — In-Memory Stores for Previews and Tests
│   │
│   ├── Lesson 12.4 — Core Data and File-Based Persistence
│   │   ├── 12.4.1 — Managed Object and Context Concepts
│   │   ├── 12.4.2 — Integrating FetchRequest with SwiftUI
│   │   ├── 12.4.3 — Mapping Core Data Models to Views
│   │   ├── 12.4.4 — Codable and JSON File Persistence
│   │   ├── 12.4.5 — Document-Based Applications and FileDocument
│   │   └── 12.4.6 — Choosing SwiftData, Core Data or File Storage
│   │
│   └── Lesson 12.5 — Offline Interface and Cloud Synchronization
│       ├── 12.5.1 — Local Models as a UI Data Source
│       ├── 12.5.2 — Presenting Cached Data When Offline
│       ├── 12.5.3 — Pending Changes and Synchronization State
│       ├── 12.5.4 — iCloud and SwiftData Cloud Synchronization Concepts
│       ├── 12.5.5 — Conflict and Error Presentation
│       └── 12.5.6 — Validating Offline and Online Transitions
│
├── 13. Apple Platform Integrations and SwiftUI Interoperability
│   │
│   ├── Lesson 13.1 — UIKit and AppKit Interoperability
│   │   ├── 13.1.1 — UIHostingController and NSHostingView Concepts
│   │   ├── 13.1.2 — UIViewRepresentable and NSViewRepresentable
│   │   ├── 13.1.3 — View Controller Representable Concepts
│   │   ├── 13.1.4 — Coordinators and Delegate Callbacks
│   │   ├── 13.1.5 — Synchronizing Native View State with SwiftUI
│   │   └── 13.1.6 — Managing Lifecycle and Incremental Migration
│   │
│   ├── Lesson 13.2 — System UI, Media and Document Integration
│   │   ├── 13.2.1 — PhotosPicker and Photo Selection
│   │   ├── 13.2.2 — File Importers and Exporters
│   │   ├── 13.2.3 — ShareLink and Transferable Data
│   │   ├── 13.2.4 — MapKit Views and Map Selection
│   │   ├── 13.2.5 — AVKit VideoPlayer and Media State
│   │   └── 13.2.6 — Permission-Aware System Interfaces
│   │
│   ├── Lesson 13.3 — Widgets, Live Activities and App Intents
│   │   ├── 13.3.1 — WidgetKit View and Timeline Concepts
│   │   ├── 13.3.2 — Widget Families and Configuration
│   │   ├── 13.3.3 — Sharing Data between Apps and Widgets
│   │   ├── 13.3.4 — ActivityKit Live Activity Presentation
│   │   ├── 13.3.5 — App Intents and System Actions
│   │   └── 13.3.6 — Designing Glanceable and Privacy-Aware Content
│   │
│   ├── Lesson 13.4 — Multiplatform SwiftUI Applications
│   │   ├── 13.4.1 — iPad Sidebar and Multitasking Interfaces
│   │   ├── 13.4.2 — macOS Windows, Commands and Menus
│   │   ├── 13.4.3 — WatchOS Compact Interface Concepts
│   │   ├── 13.4.4 — tvOS Focus-Driven Navigation
│   │   ├── 13.4.5 — VisionOS Windows, Volumes and Spatial UI Concepts
│   │   └── 13.4.6 — Sharing Views while Respecting Platform Capabilities
│   │
│   └── Lesson 13.5 — Authentication, Privacy and Commerce Interfaces
│       ├── 13.5.1 — Sign in with Apple Button and Auth State
│       ├── 13.5.2 — LocalAuthentication and Secure Access Flows
│       ├── 13.5.3 — Keychain Storage versus UI State
│       ├── 13.5.4 — StoreKit Product and Subscription View Concepts
│       ├── 13.5.5 — Consent, Permission and Account Management UI
│       └── 13.5.6 — Presenting Trustworthy and Recoverable Security States
│
├── 14. Testing, Debugging, Performance and Release Readiness
│   │
│   ├── Lesson 14.1 — Preview-Driven Component Development
│   │   ├── 14.1.1 — Preview Configurations and Sample Data
│   │   ├── 14.1.2 — Injecting Mock Dependencies
│   │   ├── 14.1.3 — Previewing View State Variations
│   │   ├── 14.1.4 — Previewing Screen Size and Appearance
│   │   ├── 14.1.5 — Component Preview Catalogs
│   │   └── 14.1.6 — Diagnosing Preview Failures
│   │
│   ├── Lesson 14.2 — Testing SwiftUI Models and User Flows
│   │   ├── 14.2.1 — Swift Testing and XCTest Fundamentals
│   │   ├── 14.2.2 — Testing Observable Models and Business Rules
│   │   ├── 14.2.3 — Testing Asynchronous State Transitions
│   │   ├── 14.2.4 — XCUITest and Accessibility Identifiers
│   │   ├── 14.2.5 — Testing Navigation, Forms and Modal Workflows
│   │   └── 14.2.6 — Integration and Regression Test Scenarios
│   │
│   ├── Lesson 14.3 — Debugging SwiftUI Applications
│   │   ├── 14.3.1 — Xcode Breakpoints and Logging
│   │   ├── 14.3.2 — Understanding View Hierarchy Debugging
│   │   ├── 14.3.3 — Investigating State and Binding Bugs
│   │   ├── 14.3.4 — Diagnosing Layout and Modifier Problems
│   │   ├── 14.3.5 — Detecting Cancellation and Lifecycle Issues
│   │   └── 14.3.6 — Reproducing and Documenting Failures
│   │
│   ├── Lesson 14.4 — SwiftUI Rendering and Resource Optimization
│   │   ├── 14.4.1 — Measuring Body Evaluation and Update Costs
│   │   ├── 14.4.2 — Reducing Unnecessary View Dependencies
│   │   ├── 14.4.3 — Maintaining Stable View Identity in Collections
│   │   ├── 14.4.4 — Profiling Layout, Animation and Scrolling
│   │   ├── 14.4.5 — Memory Graph and Instruments Concepts
│   │   └── 14.4.6 — Measuring Before and After Optimization
│   │
│   └── Lesson 14.5 — Component Libraries and Release Readiness
│       ├── 14.5.1 — Organizing Shared Views in Swift Packages
│       ├── 14.5.2 — API Availability and Deployment Targets
│       ├── 14.5.3 — Documenting Component Interfaces and Behavior
│       ├── 14.5.4 — Verifying Accessibility and Localization
│       ├── 14.5.5 — Release Builds, Signing and TestFlight Concepts
│       └── 14.5.6 — Preparing a SwiftUI Application for Distribution
│
└── 15. Practical SwiftUI Projects and Capstone
    │
    ├── Lesson 15.1 — Project 1 — Task and Habit Tracker
    │   ├── 15.1.1 — Designing Task and Habit Models
    │   ├── 15.1.2 — Building Lists, Forms and Navigation
    │   ├── 15.1.3 — Managing State and Editable Bindings
    │   ├── 15.1.4 — Persisting Records using SwiftData
    │   ├── 15.1.5 — Creating Progress Summaries and Accessible States
    │   └── 15.1.6 — Testing CRUD and User Workflows
    │
    ├── Lesson 15.2 — Project 2 — Responsive Media Catalog
    │   ├── 15.2.1 — Defining Remote Content Models
    │   ├── 15.2.2 — Building Adaptive Grids and Detail Screens
    │   ├── 15.2.3 — Fetching Data with Async and Await
    │   ├── 15.2.4 — Managing Search, Loading and Error States
    │   ├── 15.2.5 — Adding Image Presentation and Transitions
    │   └── 15.2.6 — Testing Offline and Multidevice Experiences
    │
    ├── Lesson 15.3 — Project 3 — Personal Data Dashboard
    │   ├── 15.3.1 — Designing Sample Data and Calculation Models
    │   ├── 15.3.2 — Building Reusable Summary Components
    │   ├── 15.3.3 — Visualizing Trends with Swift Charts
    │   ├── 15.3.4 — Adding Date Range and Category Selection
    │   ├── 15.3.5 — Presenting Empty States and Accessible Charts
    │   └── 15.3.6 — Testing Calculation and Presentation Accuracy
    │
    ├── Lesson 15.4 — Project 4 — Multiplatform Notes Application
    │   ├── 15.4.1 — Designing Shared Model and Storage Layers
    │   ├── 15.4.2 — Building Split View and Detail Editor Layouts
    │   ├── 15.4.3 — Supporting Search and Selection Restoration
    │   ├── 15.4.4 — Integrating File Import and Export
    │   ├── 15.4.5 — Adapting Toolbar and Commands Across Platforms
    │   └── 15.4.6 — Testing iPhone, iPad and macOS Behavior
    │
    └── Lesson 15.5 — Project 5 — Production-Ready SwiftUI Capstone
        ├── 15.5.1 — Defining Requirements and Acceptance Criteria
        ├── 15.5.2 — Planning Data Ownership and Screen Architecture
        ├── 15.5.3 — Implementing Reusable Components and Platform Features
        ├── 15.5.4 — Applying Accessibility, Privacy and Localization Checks
        ├── 15.5.5 — Testing and Profiling the Complete Application
        └── 15.5.6 — Preparing Release, Documentation and Demonstration
```

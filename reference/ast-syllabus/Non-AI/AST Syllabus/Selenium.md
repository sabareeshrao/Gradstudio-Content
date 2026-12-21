# Selenium — Syllabus

**AST-style hierarchical knowledge tree**

- **Category:** DevOps, Reliability & Testing
- **Sections:** 9
- **Lessons:** 90
- **Sublessons:** 450
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Level:** 1 — Beginner Friendly
- **Curriculum:** Independent
- **Programming Language:** Language-independent Selenium concepts

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.

## Complete syllabus tree

## Part 1 — Selenium Foundations, Locators and Browser Interactions

### 01. Software Testing and Selenium Foundations

```text
01. Software Testing and Selenium Foundations
│
├── Lesson 1.1 — Introduction to Software Testing
│   ├── 1.1.1 — Purpose of Software Testing
│   ├── 1.1.2 — Functional and Non-Functional Testing
│   ├── 1.1.3 — Manual versus Automated Testing
│   ├── 1.1.4 — Test Cases and Expected Results
│   └── 1.1.5 — Defects and Regression Testing
│
├── Lesson 1.2 — Web Application Testing
│   ├── 1.2.1 — Browser and Web Server Interaction
│   ├── 1.2.2 — HTML, CSS and JavaScript
│   ├── 1.2.3 — Client-Side and Server-Side Rendering
│   ├── 1.2.4 — User Interface Testing
│   └── 1.2.5 — End-to-End Testing
│
├── Lesson 1.3 — Test Automation Fundamentals
│   ├── 1.3.1 — What Is Test Automation?
│   ├── 1.3.2 — Selecting Test Cases for Automation
│   ├── 1.3.3 — Test Automation Pyramid
│   ├── 1.3.4 — Repeatability and Reliability
│   └── 1.3.5 — Benefits and Limitations of UI Automation
│
├── Lesson 1.4 — Introduction to Selenium
│   ├── 1.4.1 — What Is Selenium?
│   ├── 1.4.2 — Browser Automation with Selenium
│   ├── 1.4.3 — Supported Browsers and Programming Languages
│   ├── 1.4.4 — Selenium Use Cases
│   └── 1.4.5 — Selenium versus Other Browser Automation Tools
│
├── Lesson 1.5 — Selenium Ecosystem
│   ├── 1.5.1 — Selenium WebDriver
│   ├── 1.5.2 — Selenium IDE
│   ├── 1.5.3 — Selenium Grid
│   ├── 1.5.4 — Language Bindings
│   └── 1.5.5 — Choosing Selenium Components
│
├── Lesson 1.6 — Selenium WebDriver Architecture
│   ├── 1.6.1 — Test Automation Script
│   ├── 1.6.2 — WebDriver Client Library
│   ├── 1.6.3 — Browser Driver and Browser Process
│   ├── 1.6.4 — W3C WebDriver Protocol
│   └── 1.6.5 — Command and Response Data Flow
│
├── Lesson 1.7 — WebDriver Sessions
│   ├── 1.7.1 — Creating a Browser Session
│   ├── 1.7.2 — Session Identifiers
│   ├── 1.7.3 — Browser Capabilities
│   ├── 1.7.4 — Executing Session Commands
│   └── 1.7.5 — Terminating Browser Sessions
│
├── Lesson 1.8 — Selenium Development Environment
│   ├── 1.8.1 — Selecting a Programming Language
│   ├── 1.8.2 — Installing Language and Build Tools
│   ├── 1.8.3 — Installing Selenium Dependencies
│   ├── 1.8.4 — Selenium Manager and Driver Management
│   └── 1.8.5 — Configuring a Test Automation Project
│
├── Lesson 1.9 — First Selenium Automation Script
│   ├── 1.9.1 — Initializing WebDriver
│   ├── 1.9.2 — Launching a Browser
│   ├── 1.9.3 — Opening a Web Page
│   ├── 1.9.4 — Reading the Page Title and URL
│   └── 1.9.5 — Closing the Browser Safely
│
└── Lesson 1.10 — Selenium IDE
    ├── 1.10.1 — Installing the Browser Extension
    ├── 1.10.2 — Recording Browser Interactions
    ├── 1.10.3 — Editing Recorded Commands
    ├── 1.10.4 — Executing and Debugging Recorded Tests
    └── 1.10.5 — Limitations of Record-and-Playback Automation
```

---

### 02. HTML DOM and Element Locators

```text
02. HTML DOM and Element Locators
│
├── Lesson 2.1 — HTML Structure for Test Automation
│   ├── 2.1.1 — HTML Elements and Tags
│   ├── 2.1.2 — Element Attributes
│   ├── 2.1.3 — Parent and Child Elements
│   ├── 2.1.4 — Forms, Buttons and Input Elements
│   └── 2.1.5 — Identifying Automatable Page Elements
│
├── Lesson 2.2 — Document Object Model
│   ├── 2.2.1 — What Is the DOM?
│   ├── 2.2.2 — DOM Tree Structure
│   ├── 2.2.3 — Element and Text Nodes
│   ├── 2.2.4 — Dynamic DOM Updates
│   └── 2.2.5 — Inspecting the DOM with Developer Tools
│
├── Lesson 2.3 — Selenium Locator Fundamentals
│   ├── 2.3.1 — What Is an Element Locator?
│   ├── 2.3.2 — Locator Strategies
│   ├── 2.3.3 — Searching Within a DOM Context
│   ├── 2.3.4 — Unique and Multiple Locator Matches
│   └── 2.3.5 — Choosing Reliable Locators
│
├── Lesson 2.4 — Basic Element Locators
│   ├── 2.4.1 — ID Locator
│   ├── 2.4.2 — Name Locator
│   ├── 2.4.3 — Class Name Locator
│   ├── 2.4.4 — Tag Name Locator
│   └── 2.4.5 — Link Text and Partial Link Text Locators
│
├── Lesson 2.5 — CSS Selector Fundamentals
│   ├── 2.5.1 — Tag, ID and Class Selectors
│   ├── 2.5.2 — Attribute Selectors
│   ├── 2.5.3 — Combining CSS Selectors
│   ├── 2.5.4 — Descendant and Child Selectors
│   └── 2.5.5 — Locating Elements with CSS Selectors
│
├── Lesson 2.6 — Advanced CSS Selectors
│   ├── 2.6.1 — Adjacent and General Sibling Selectors
│   ├── 2.6.2 — Attribute Prefix and Suffix Matching
│   ├── 2.6.3 — Substring Attribute Matching
│   ├── 2.6.4 — Positional Pseudo-Classes
│   └── 2.6.5 — Building Stable Composite Selectors
│
├── Lesson 2.7 — XPath Fundamentals
│   ├── 2.7.1 — What Is XPath?
│   ├── 2.7.2 — Absolute and Relative XPath
│   ├── 2.7.3 — Element Attribute Predicates
│   ├── 2.7.4 — Text-Based Element Selection
│   └── 2.7.5 — Evaluating XPath Expressions
│
├── Lesson 2.8 — Advanced XPath Expressions
│   ├── 2.8.1 — Parent and Child Axes
│   ├── 2.8.2 — Ancestor and Descendant Axes
│   ├── 2.8.3 — Following and Preceding Sibling Axes
│   ├── 2.8.4 — contains and normalize-space Functions
│   └── 2.8.5 — Dynamic XPath and Multiple Conditions
│
├── Lesson 2.9 — Finding Web Elements
│   ├── 2.9.1 — Finding a Single Element
│   ├── 2.9.2 — Finding Multiple Elements
│   ├── 2.9.3 — WebElement References
│   ├── 2.9.4 — Searching Within an Existing WebElement
│   └── 2.9.5 — Handling Missing and Multiple Matches
│
└── Lesson 2.10 — Robust Locator Design
    ├── 2.10.1 — Stable versus Dynamic Attributes
    ├── 2.10.2 — Dedicated Test Attributes
    ├── 2.10.3 — Relative Locators
    ├── 2.10.4 — CSS Selectors versus XPath
    └── 2.10.5 — Maintaining Locators After UI Changes
```

---

### 03. WebDriver Commands and Browser Interactions

```text
03. WebDriver Commands and Browser Interactions
│
├── Lesson 3.1 — Browser Navigation
│   ├── 3.1.1 — Opening URLs
│   ├── 3.1.2 — Backward and Forward Navigation
│   ├── 3.1.3 — Refreshing Web Pages
│   ├── 3.1.4 — Reading Current URLs and Titles
│   └── 3.1.5 — Browser History and Navigation State
│
├── Lesson 3.2 — Browser Window Management
│   ├── 3.2.1 — Browser Window Dimensions
│   ├── 3.2.2 — Resizing and Maximizing Windows
│   ├── 3.2.3 — Fullscreen Mode
│   ├── 3.2.4 — Headed and Headless Execution
│   └── 3.2.5 — Closing Windows versus Ending Sessions
│
├── Lesson 3.3 — WebElement Interactions
│   ├── 3.3.1 — Clicking Elements
│   ├── 3.3.2 — Entering Text
│   ├── 3.3.3 — Clearing Input Fields
│   ├── 3.3.4 — Reading Visible Element Text
│   └── 3.3.5 — Understanding Element Interactability
│
├── Lesson 3.4 — Element Properties and States
│   ├── 3.4.1 — Reading HTML Attributes
│   ├── 3.4.2 — Reading DOM Properties
│   ├── 3.4.3 — Reading CSS Property Values
│   ├── 3.4.4 — Checking Visibility and Enabled State
│   └── 3.4.5 — Checking Selection State
│
├── Lesson 3.5 — Automating Form Inputs
│   ├── 3.5.1 — Text and Password Fields
│   ├── 3.5.2 — Email and Numeric Inputs
│   ├── 3.5.3 — Text Areas
│   ├── 3.5.4 — Form Submission
│   └── 3.5.5 — Validating Form Input and Error Messages
│
├── Lesson 3.6 — Checkboxes and Radio Buttons
│   ├── 3.6.1 — Checkbox Selection
│   ├── 3.6.2 — Deselection and State Verification
│   ├── 3.6.3 — Radio Button Groups
│   ├── 3.6.4 — Default and Disabled States
│   └── 3.6.5 — Testing Independent and Exclusive Choices
│
├── Lesson 3.7 — Dropdowns and Selection Controls
│   ├── 3.7.1 — Native HTML Select Elements
│   ├── 3.7.2 — Selecting by Visible Text
│   ├── 3.7.3 — Selecting by Value and Index
│   ├── 3.7.4 — Multiple Selection Controls
│   └── 3.7.5 — Automating Custom JavaScript Dropdowns
│
├── Lesson 3.8 — Web Tables and Lists
│   ├── 3.8.1 — Identifying Table Headers and Rows
│   ├── 3.8.2 — Reading Individual Cells
│   ├── 3.8.3 — Iterating Over Table Records
│   ├── 3.8.4 — Searching for Specific Rows
│   └── 3.8.5 — Validating Tabular Data
│
├── Lesson 3.9 — Links and Page Navigation Testing
│   ├── 3.9.1 — Extracting Page Links
│   ├── 3.9.2 — Reading Link Destinations
│   ├── 3.9.3 — Testing Internal Navigation
│   ├── 3.9.4 — Detecting Unexpected Redirects
│   └── 3.9.5 — Verifying Link Destinations and Availability
│
└── Lesson 3.10 — Assertions and UI Verification
    ├── 3.10.1 — Actual versus Expected Results
    ├── 3.10.2 — Text and Value Assertions
    ├── 3.10.3 — Element Presence and State Assertions
    ├── 3.10.4 — URL and Page Title Assertions
    └── 3.10.5 — Meaningful Test Failure Messages
```

---

## Part 2 — Synchronization, Advanced Interactions and Test Frameworks

### 04. Synchronization and Dynamic Web Applications

```text
04. Synchronization and Dynamic Web Applications
│
├── Lesson 4.1 — Browser Automation Synchronization
│   ├── 4.1.1 — Differences Between Script and Browser Speed
│   ├── 4.1.2 — Page Loading and Rendering
│   ├── 4.1.3 — Asynchronous JavaScript Updates
│   ├── 4.1.4 — Race Conditions in UI Tests
│   └── 4.1.5 — Waiting for Meaningful Application States
│
├── Lesson 4.2 — Static and Implicit Waits
│   ├── 4.2.1 — Fixed Time Delays
│   ├── 4.2.2 — Problems with Static Waits
│   ├── 4.2.3 — Implicit Wait Configuration
│   ├── 4.2.4 — Element Lookup Polling
│   └── 4.2.5 — Limitations of Implicit Waits
│
├── Lesson 4.3 — Explicit Waits
│   ├── 4.3.1 — Condition-Based Waiting
│   ├── 4.3.2 — WebDriverWait
│   ├── 4.3.3 — Timeout and Polling Intervals
│   ├── 4.3.4 — Waiting for Element Presence and Visibility
│   └── 4.3.5 — Waiting for Element Clickability
│
├── Lesson 4.4 — Custom Wait Conditions
│   ├── 4.4.1 — Repeated Condition Evaluation
│   ├── 4.4.2 — Creating Custom Expected Conditions
│   ├── 4.4.3 — Configuring Ignored Exceptions
│   ├── 4.4.4 — Combining Multiple Conditions
│   └── 4.4.5 — Fluent Waiting Patterns
│
├── Lesson 4.5 — WebDriver Timeouts
│   ├── 4.5.1 — Implicit Lookup Timeout
│   ├── 4.5.2 — Page Load Timeout
│   ├── 4.5.3 — Asynchronous Script Timeout
│   ├── 4.5.4 — Browser Page Load Strategies
│   └── 4.5.5 — Diagnosing Timeout Failures
│
├── Lesson 4.6 — Stale Element References
│   ├── 4.6.1 — WebElement Reference Lifecycle
│   ├── 4.6.2 — DOM Replacement and Re-Rendering
│   ├── 4.6.3 — StaleElementReferenceException
│   ├── 4.6.4 — Re-Locating Updated Elements
│   └── 4.6.5 — Designing Stale-Resistant Interactions
│
├── Lesson 4.7 — AJAX and Single-Page Applications
│   ├── 4.7.1 — Asynchronous Requests
│   ├── 4.7.2 — Partial Page Updates
│   ├── 4.7.3 — Client-Side Routing
│   ├── 4.7.4 — Waiting for Data-Driven UI Changes
│   └── 4.7.5 — Testing Single-Page Application Workflows
│
├── Lesson 4.8 — Loading Indicators and Overlays
│   ├── 4.8.1 — Loading Spinners and Skeleton Screens
│   ├── 4.8.2 — Waiting for Loading Completion
│   ├── 4.8.3 — Overlay and Modal Interference
│   ├── 4.8.4 — Handling Intercepted Clicks
│   └── 4.8.5 — Verifying Application Readiness
│
├── Lesson 4.9 — Dynamic Lists and Infinite Scrolling
│   ├── 4.9.1 — Lazy-Loaded Content
│   ├── 4.9.2 — Paginated Results
│   ├── 4.9.3 — Infinite Scroll Mechanisms
│   ├── 4.9.4 — Virtualized List Rendering
│   └── 4.9.5 — Collecting and Verifying Dynamically Loaded Records
│
└── Lesson 4.10 — Reliable Synchronization Patterns
    ├── 4.10.1 — Waiting for State Transitions
    ├── 4.10.2 — Avoiding Mixed Wait Strategies
    ├── 4.10.3 — Reusable Synchronization Helpers
    ├── 4.10.4 — Bounded Retries for Transient Conditions
    └── 4.10.5 — Reducing Timing-Related Test Flakiness
```

---

### 05. Advanced Browser Interactions and Context Management

```text
05. Advanced Browser Interactions and Context Management
│
├── Lesson 5.1 — Selenium Actions API
│   ├── 5.1.1 — W3C Input Action Sequences
│   ├── 5.1.2 — Pointer and Keyboard Input Sources
│   ├── 5.1.3 — Building Action Chains
│   ├── 5.1.4 — Performing Combined Actions
│   └── 5.1.5 — Resetting Input State
│
├── Lesson 5.2 — Mouse Interactions
│   ├── 5.2.1 — Mouse Hover
│   ├── 5.2.2 — Double-Click
│   ├── 5.2.3 — Context Click
│   ├── 5.2.4 — Click and Hold
│   └── 5.2.5 — Drag-and-Drop Interactions
│
├── Lesson 5.3 — Keyboard and Scrolling Interactions
│   ├── 5.3.1 — Keyboard Navigation
│   ├── 5.3.2 — Special Keys and Modifier Keys
│   ├── 5.3.3 — Keyboard Shortcuts
│   ├── 5.3.4 — Wheel and Scroll Actions
│   └── 5.3.5 — Testing Keyboard-Accessible Controls
│
├── Lesson 5.4 — Browser Alerts and Dialogs
│   ├── 5.4.1 — JavaScript Alert Dialogs
│   ├── 5.4.2 — Confirmation Dialogs
│   ├── 5.4.3 — Prompt Dialogs
│   ├── 5.4.4 — Accepting, Dismissing and Reading Alerts
│   └── 5.4.5 — Browser Dialogs versus HTML Modals
│
├── Lesson 5.5 — Frames and iFrames
│   ├── 5.5.1 — Embedded Browsing Contexts
│   ├── 5.5.2 — Locating Frame Elements
│   ├── 5.5.3 — Switching into Frames
│   ├── 5.5.4 — Navigating Nested Frames
│   └── 5.5.5 — Returning to Parent and Default Contexts
│
├── Lesson 5.6 — Multiple Browser Windows and Tabs
│   ├── 5.6.1 — Window Handles
│   ├── 5.6.2 — Opening New Windows and Tabs
│   ├── 5.6.3 — Detecting New Browsing Contexts
│   ├── 5.6.4 — Switching Between Windows
│   └── 5.6.5 — Closing Child Windows and Restoring Context
│
├── Lesson 5.7 — Shadow DOM
│   ├── 5.7.1 — Web Components
│   ├── 5.7.2 — Shadow Hosts and Shadow Roots
│   ├── 5.7.3 — Accessing Open Shadow Roots
│   ├── 5.7.4 — Locating Nested Shadow DOM Elements
│   └── 5.7.5 — Shadow DOM Encapsulation and Automation Limitations
│
├── Lesson 5.8 — File Uploads and Downloads
│   ├── 5.8.1 — HTML File Input Elements
│   ├── 5.8.2 — Uploading Local Files
│   ├── 5.8.3 — File Transfer to Remote WebDriver Sessions
│   ├── 5.8.4 — Configuring Browser Download Locations
│   └── 5.8.5 — Verifying Downloaded Files and Contents
│
├── Lesson 5.9 — Cookies and Browser State
│   ├── 5.9.1 — Browser Cookies and Sessions
│   ├── 5.9.2 — Reading and Adding Cookies
│   ├── 5.9.3 — Deleting Cookies
│   ├── 5.9.4 — Local Storage and Session Storage
│   └── 5.9.5 — Isolating Browser State Between Tests
│
└── Lesson 5.10 — JavaScript Execution
    ├── 5.10.1 — Executing Synchronous JavaScript
    ├── 5.10.2 — Passing Arguments and Returning Values
    ├── 5.10.3 — Executing Asynchronous JavaScript
    ├── 5.10.4 — Inspecting DOM and Browser State
    └── 5.10.5 — Limitations of JavaScript-Based Interactions
```

---

### 06. Selenium Test Frameworks and Design Patterns

```text
06. Selenium Test Frameworks and Design Patterns
│
├── Lesson 6.1 — Test Automation Framework Fundamentals
│   ├── 6.1.1 — Scripts versus Test Frameworks
│   ├── 6.1.2 — Test Runner Responsibilities
│   ├── 6.1.3 — Test Discovery and Execution
│   ├── 6.1.4 — Test Lifecycle Management
│   └── 6.1.5 — Selecting a Language-Appropriate Test Framework
│
├── Lesson 6.2 — Test Setup and Teardown
│   ├── 6.2.1 — Test Fixtures and Lifecycle Hooks
│   ├── 6.2.2 — Initializing Browser Sessions
│   ├── 6.2.3 — Preparing Test Data
│   ├── 6.2.4 — Cleaning Up Browser Sessions
│   └── 6.2.5 — Test Isolation and Session Ownership
│
├── Lesson 6.3 — Test Suites and Test Organization
│   ├── 6.3.1 — Grouping Related Test Cases
│   ├── 6.3.2 — Smoke, Sanity and Regression Suites
│   ├── 6.3.3 — Test Tags and Categories
│   ├── 6.3.4 — Selective Test Execution
│   └── 6.3.5 — Avoiding Test Execution Dependencies
│
├── Lesson 6.4 — Page Object Model
│   ├── 6.4.1 — Problems with Duplicated UI Automation Code
│   ├── 6.4.2 — Separating Pages from Test Cases
│   ├── 6.4.3 — Encapsulating Element Locators
│   ├── 6.4.4 — Reusable Page-Level Operations
│   └── 6.4.5 — Creating and Using Page Objects
│
├── Lesson 6.5 — Page Component Objects
│   ├── 6.5.1 — Reusable UI Components
│   ├── 6.5.2 — Component-Specific Element Searches
│   ├── 6.5.3 — Modeling Navigation Bars and Dialogs
│   ├── 6.5.4 — Composing Pages from Components
│   └── 6.5.5 — Reducing Framework Duplication
│
├── Lesson 6.6 — Data-Driven Testing
│   ├── 6.6.1 — Separating Test Logic from Test Data
│   ├── 6.6.2 — Parameterized Test Cases
│   ├── 6.6.3 — Reading CSV and JSON Test Data
│   ├── 6.6.4 — Positive and Negative Data Combinations
│   └── 6.6.5 — Boundary Value and Equivalence Class Coverage
│
├── Lesson 6.7 — Keyword-Driven and Hybrid Frameworks
│   ├── 6.7.1 — Reusable Automation Keywords
│   ├── 6.7.2 — Separating Commands from Test Workflows
│   ├── 6.7.3 — Mapping Keywords to Selenium Actions
│   ├── 6.7.4 — Combining Keywords and Test Data
│   └── 6.7.5 — Choosing Appropriate Framework Abstractions
│
├── Lesson 6.8 — Behavior-Driven Development
│   ├── 6.8.1 — Behavior-Focused Test Specifications
│   ├── 6.8.2 — Gherkin Features and Scenarios
│   ├── 6.8.3 — Given, When and Then Steps
│   ├── 6.8.4 — Mapping Steps to Selenium Automation
│   └── 6.8.5 — Scenario Outlines and Examples
│
├── Lesson 6.9 — Driver Management and Configuration
│   ├── 6.9.1 — WebDriver Factory Pattern
│   ├── 6.9.2 — Environment-Specific Configuration
│   ├── 6.9.3 — Browser Selection Parameters
│   ├── 6.9.4 — Centralized Timeout Configuration
│   └── 6.9.5 — Safe Driver Ownership During Parallel Execution
│
└── Lesson 6.10 — Designing a Complete Selenium Framework
    ├── 6.10.1 — Test Project Directory Structure
    ├── 6.10.2 — Organizing Pages, Components and Tests
    ├── 6.10.3 — Shared Utilities and Test Data Management
    ├── 6.10.4 — Logging, Reporting and Configuration Layers
    └── 6.10.5 — Maintaining a Scalable Automation Framework
```

---

## Part 3 — Selenium Grid, CI/CD, Production Testing and Projects

### 07. Cross-Browser Testing and Selenium Grid

```text
07. Cross-Browser Testing and Selenium Grid
│
├── Lesson 7.1 — Cross-Browser Testing
│   ├── 7.1.1 — Browser Rendering Differences
│   ├── 7.1.2 — Browser Compatibility Requirements
│   ├── 7.1.3 — Browser and Operating System Test Matrices
│   ├── 7.1.4 — Selecting Representative Browser Combinations
│   └── 7.1.5 — Diagnosing Browser-Specific Failures
│
├── Lesson 7.2 — Browser Options and Capabilities
│   ├── 7.2.1 — ChromeOptions
│   ├── 7.2.2 — FirefoxOptions
│   ├── 7.2.3 — EdgeOptions and SafariOptions
│   ├── 7.2.4 — Browser-Specific Arguments and Preferences
│   └── 7.2.5 — WebDriver Capability Negotiation
│
├── Lesson 7.3 — Browser Profiles and Execution Modes
│   ├── 7.3.1 — Clean and Persistent Browser Profiles
│   ├── 7.3.2 — Configuring Headless Browsers
│   ├── 7.3.3 — Managing Browser Permissions
│   ├── 7.3.4 — Configuring Proxies
│   └── 7.3.5 — Creating Reproducible Browser Environments
│
├── Lesson 7.4 — Responsive Web Testing
│   ├── 7.4.1 — Viewport Sizes and Responsive Breakpoints
│   ├── 7.4.2 — Desktop, Tablet and Mobile Layouts
│   ├── 7.4.3 — Browser Device Emulation
│   ├── 7.4.4 — Testing Responsive Navigation and Visibility
│   └── 7.4.5 — Emulation versus Real-Device Testing
│
├── Lesson 7.5 — Introduction to Selenium Grid
│   ├── 7.5.1 — Limitations of Local Browser Execution
│   ├── 7.5.2 — Distributed Browser Automation
│   ├── 7.5.3 — Remote WebDriver
│   ├── 7.5.4 — Browser Session Distribution
│   └── 7.5.5 — Benefits of Selenium Grid
│
├── Lesson 7.6 — Selenium Grid Architecture
│   ├── 7.6.1 — Router and New Session Queue
│   ├── 7.6.2 — Distributor and Session Map
│   ├── 7.6.3 — Nodes and Browser Slots
│   ├── 7.6.4 — Event Bus
│   └── 7.6.5 — End-to-End Remote Session Routing
│
├── Lesson 7.7 — Selenium Grid Deployment Modes
│   ├── 7.7.1 — Standalone Mode
│   ├── 7.7.2 — Hub and Node Mode
│   ├── 7.7.3 — Distributed Component Mode
│   ├── 7.7.4 — Registering Browser Nodes
│   └── 7.7.5 — Running Tests Against a Remote Grid
│
├── Lesson 7.8 — Parallel Test Execution
│   ├── 7.8.1 — Sequential versus Parallel Execution
│   ├── 7.8.2 — Parallel Test Runner Configuration
│   ├── 7.8.3 — Independent WebDriver Sessions
│   ├── 7.8.4 — Test Data and Resource Isolation
│   └── 7.8.5 — Calculating Execution Time Improvements
│
├── Lesson 7.9 — Selenium Grid with Docker
│   ├── 7.9.1 — Containerized Browser Environments
│   ├── 7.9.2 — Selenium Docker Images
│   ├── 7.9.3 — Running Standalone Browser Containers
│   ├── 7.9.4 — Deploying Multi-Browser Grid with Docker Compose
│   └── 7.9.5 — Managing Container Resources and Session Capacity
│
└── Lesson 7.10 — Cloud-Based Browser Testing
    ├── 7.10.1 — Managed Remote Browser Infrastructure
    ├── 7.10.2 — Cloud WebDriver Connections
    ├── 7.10.3 — Remote Browser and Platform Capabilities
    ├── 7.10.4 — Testing Private Applications Through Secure Tunnels
    └── 7.10.5 — Comparing Cloud Grid and Self-Hosted Grid
```

---

### 08. Debugging, Reporting and Continuous Testing

```text
08. Debugging, Reporting and Continuous Testing
│
├── Lesson 8.1 — Selenium Exception Handling
│   ├── 8.1.1 — NoSuchElementException
│   ├── 8.1.2 — TimeoutException
│   ├── 8.1.3 — ElementNotInteractableException
│   ├── 8.1.4 — ElementClickInterceptedException
│   └── 8.1.5 — Session and Browsing Context Exceptions
│
├── Lesson 8.2 — Debugging Failed Automation Tests
│   ├── 8.2.1 — Reading Stack Traces
│   ├── 8.2.2 — Inspecting Failed Element Searches
│   ├── 8.2.3 — Reproducing Browser Interaction Failures
│   ├── 8.2.4 — Diagnosing Timing and State Problems
│   └── 8.2.5 — Separating Application Defects from Test Defects
│
├── Lesson 8.3 — Screenshots and Test Evidence
│   ├── 8.3.1 — Capturing Browser Screenshots
│   ├── 8.3.2 — Capturing Individual Element Screenshots
│   ├── 8.3.3 — Saving Page Source on Failure
│   ├── 8.3.4 — Recording Test Execution Context
│   └── 8.3.5 — Organizing Failure Artifacts Safely
│
├── Lesson 8.4 — Logging and Browser Diagnostics
│   ├── 8.4.1 — Test Execution Logs
│   ├── 8.4.2 — Browser Console Logs
│   ├── 8.4.3 — WebDriver and Grid Logs
│   ├── 8.4.4 — Structured Logging and Correlation Identifiers
│   └── 8.4.5 — Diagnosing Failures Using Multiple Log Sources
│
├── Lesson 8.5 — WebDriver BiDi and Browser Events
│   ├── 8.5.1 — Traditional WebDriver Command-Response Model
│   ├── 8.5.2 — Bidirectional Browser Communication
│   ├── 8.5.3 — Subscribing to Browser Events
│   ├── 8.5.4 — Observing Console and Network Activity
│   └── 8.5.5 — WebDriver BiDi versus Chrome DevTools Protocol
│
├── Lesson 8.6 — Test Reporting and Metrics
│   ├── 8.6.1 — Passed, Failed and Skipped Tests
│   ├── 8.6.2 — Test Execution Duration
│   ├── 8.6.3 — XML and HTML Test Reports
│   ├── 8.6.4 — Allure and Reporting Tool Integration
│   └── 8.6.5 — Tracking Failure Trends and Test Reliability
│
├── Lesson 8.7 — Flaky Test Management
│   ├── 8.7.1 — Identifying Non-Deterministic Failures
│   ├── 8.7.2 — Unstable Locators and Synchronization Issues
│   ├── 8.7.3 — Shared Test State and Data Conflicts
│   ├── 8.7.4 — Controlled Test Retries and Quarantine
│   └── 8.7.5 — Eliminating Root Causes of Flakiness
│
├── Lesson 8.8 — Selenium in CI/CD Pipelines
│   ├── 8.8.1 — Continuous Integration and Continuous Testing
│   ├── 8.8.2 — Installing Dependencies in CI Environments
│   ├── 8.8.3 — Running Headless Selenium Tests
│   ├── 8.8.4 — Publishing Reports and Failure Artifacts
│   └── 8.8.5 — Quality Gates and Deployment Decisions
│
├── Lesson 8.9 — Jenkins and GitHub Actions Integration
│   ├── 8.9.1 — Jenkins Pipeline Test Stages
│   ├── 8.9.2 — GitHub Actions Test Workflows
│   ├── 8.9.3 — Browser and Platform Matrix Execution
│   ├── 8.9.4 — Scheduling Smoke and Regression Tests
│   └── 8.9.5 — Secure Configuration and CI Credentials
│
└── Lesson 8.10 — Test Automation Optimization
    ├── 8.10.1 — Measuring Selenium Test Execution Costs
    ├── 8.10.2 — Reducing Redundant Browser Operations
    ├── 8.10.3 — Optimizing Test Data Preparation with APIs
    ├── 8.10.4 — Distributing Test Suites Across Workers
    └── 8.10.5 — Balancing Test Coverage, Speed and Reliability
```

---

### 09. Production Testing and Practical Projects

```text
09. Production Testing and Practical Projects
│
├── Lesson 9.1 — Production Test Automation Strategy
│   ├── 9.1.1 — Risk-Based Test Selection
│   ├── 9.1.2 — Critical User Journey Coverage
│   ├── 9.1.3 — Development, Staging and Production Environments
│   ├── 9.1.4 — Synthetic Monitoring versus Regression Testing
│   └── 9.1.5 — Safe and Non-Destructive Production Checks
│
├── Lesson 9.2 — Authentication and Session Testing
│   ├── 9.2.1 — Login and Logout Workflows
│   ├── 9.2.2 — Invalid Credentials and Validation
│   ├── 9.2.3 — Session Expiration and Protected Routes
│   ├── 9.2.4 — Testing with Dedicated User Accounts
│   └── 9.2.5 — Handling CAPTCHA and MFA in Test Environments
│
├── Lesson 9.3 — Accessibility and Visual Testing
│   ├── 9.3.1 — Keyboard Navigation and Focus Order
│   ├── 9.3.2 — Accessible Names and ARIA Attributes
│   ├── 9.3.3 — Integrating Automated Accessibility Checks
│   ├── 9.3.4 — Screenshot-Based Visual Regression Testing
│   └── 9.3.5 — Limitations of Automated Accessibility and Visual Checks
│
├── Lesson 9.4 — UI, API and Database Verification
│   ├── 9.4.1 — User Interface and Backend Data Relationships
│   ├── 9.4.2 — Creating Test Data Through APIs
│   ├── 9.4.3 — Verifying Backend Responses
│   ├── 9.4.4 — Validating Persisted Data in Test Databases
│   └── 9.4.5 — End-to-End Data Consistency
│
├── Lesson 9.5 — Project: Login and Registration Testing
│   ├── 9.5.1 — Designing Authentication Test Cases
│   ├── 9.5.2 — Automating Registration Forms
│   ├── 9.5.3 — Testing Positive and Negative Login Flows
│   ├── 9.5.4 — Verifying Session and Logout Behavior
│   └── 9.5.5 — Building Parameterized Authentication Tests
│
├── Lesson 9.6 — Project: E-Commerce Website Automation
│   ├── 9.6.1 — Searching and Filtering Products
│   ├── 9.6.2 — Validating Product Details
│   ├── 9.6.3 — Adding and Removing Cart Items
│   ├── 9.6.4 — Verifying Price and Order Calculations
│   └── 9.6.5 — Testing Checkout in a Sandbox Environment
│
├── Lesson 9.7 — Project: Administrative Dashboard Testing
│   ├── 9.7.1 — Automating Dashboard Navigation
│   ├── 9.7.2 — Validating Dynamic Tables and Filters
│   ├── 9.7.3 — Testing Create, Read, Update and Delete Workflows
│   ├── 9.7.4 — Verifying Role-Based UI Permissions
│   └── 9.7.5 — Comparing Dashboard and Backend Data
│
├── Lesson 9.8 — Project: Cross-Browser Regression Suite
│   ├── 9.8.1 — Designing a Browser Compatibility Matrix
│   ├── 9.8.2 — Configuring Browser-Specific Drivers
│   ├── 9.8.3 — Executing Tests on Selenium Grid
│   ├── 9.8.4 — Running Isolated Tests in Parallel
│   └── 9.8.5 — Consolidating Cross-Browser Test Reports
│
├── Lesson 9.9 — Project: Continuous Test Automation Pipeline
│   ├── 9.9.1 — Organizing the Automation Repository
│   ├── 9.9.2 — Creating Build and Test Workflows
│   ├── 9.9.3 — Provisioning Containerized Browser Environments
│   ├── 9.9.4 — Publishing Test Reports and Failure Artifacts
│   └── 9.9.5 — Configuring Quality Gates and Test Notifications
│
└── Lesson 9.10 — Capstone: Enterprise Selenium Automation Framework
    ├── 9.10.1 — Designing the Complete Framework Architecture
    ├── 9.10.2 — Integrating Page Objects, Test Data and Configuration
    ├── 9.10.3 — Implementing Reliable Distributed Browser Tests
    ├── 9.10.4 — Integrating Reporting, CI/CD and Quality Gates
    └── 9.10.5 — Evaluating Coverage, Reliability and Maintainability
```

---

# Power BI — Syllabus

**AST-style hierarchical knowledge tree | Beginner → Advanced**

- **Category:** Data Engineering & Analytics
- **Sections:** 18
- **Lessons:** 90
- **Sublessons:** 450
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.
- Treat Power BI as an independent curriculum covering Desktop, Service, Power Query, M, DAX, semantic modeling, Microsoft Fabric integration and enterprise BI development. Advanced features may depend on licensing, capacity and product version.

## Complete syllabus tree

```text
Power BI
│
├── 01. Power BI Foundations
│
│   ├── Lesson 1.1 — Introduction to Power BI
│   │   ├── 1.1.1 — What Is Power BI?
│   │   ├── 1.1.2 — Business Intelligence and Analytical Reporting
│   │   ├── 1.1.3 — Power BI Desktop and Power BI Service
│   │   ├── 1.1.4 — Reports and Dashboards
│   │   └── 1.1.5 — Real-World Power BI Use Cases
│   │
│   ├── Lesson 1.2 — Power BI Ecosystem and Architecture
│   │   ├── 1.2.1 — Data Sources and Connectors
│   │   ├── 1.2.2 — Power Query and Data Preparation
│   │   ├── 1.2.3 — Semantic Models and DAX
│   │   ├── 1.2.4 — Report Visuals and Consumption
│   │   └── 1.2.5 — Power BI and Microsoft Fabric
│   │
│   ├── Lesson 1.3 — Setting Up Power BI Desktop
│   │   ├── 1.3.1 — Installing Power BI Desktop
│   │   ├── 1.3.2 — Navigating the Ribbon and Views
│   │   ├── 1.3.3 — Opening and Saving PBIX Files
│   │   ├── 1.3.4 — Regional and Language Settings
│   │   └── 1.3.5 — Creating a First Report
│   │
│   ├── Lesson 1.4 — Power BI Development Workflow
│   │   ├── 1.4.1 — Defining Business Questions
│   │   ├── 1.4.2 — Connecting and Preparing Data
│   │   ├── 1.4.3 — Building a Semantic Model
│   │   ├── 1.4.4 — Creating Reports and Measures
│   │   └── 1.4.5 — Publishing and Maintaining Reports
│   │
│   └── Lesson 1.5 — Power BI Analytical Concepts
│       ├── 1.5.1 — Dimensions and Measures
│       ├── 1.5.2 — Data Granularity
│       ├── 1.5.3 — Metrics and KPIs
│       ├── 1.5.4 — Filter Context Overview
│       └── 1.5.5 — Understanding Report Interactivity
│
├── 02. Data Connectivity and Loading
│
│   ├── Lesson 2.1 — Power BI Data Sources
│   │   ├── 2.1.1 — Excel and CSV Sources
│   │   ├── 2.1.2 — Relational Databases
│   │   ├── 2.1.3 — Web and API Sources
│   │   ├── 2.1.4 — Cloud and SaaS Sources
│   │   └── 2.1.5 — Choosing Connectors
│   │
│   ├── Lesson 2.2 — Connecting and Importing Data
│   │   ├── 2.2.1 — Get Data Workflow
│   │   ├── 2.2.2 — Navigator and Data Preview
│   │   ├── 2.2.3 — Selecting Tables and Queries
│   │   ├── 2.2.4 — Loading vs. Transforming Data
│   │   └── 2.2.5 — Managing Credentials
│   │
│   ├── Lesson 2.3 — Data Storage Modes
│   │   ├── 2.3.1 — Import Mode
│   │   ├── 2.3.2 — DirectQuery Mode
│   │   ├── 2.3.3 — Dual Storage Mode
│   │   ├── 2.3.4 — Direct Lake Concepts
│   │   └── 2.3.5 — Choosing Storage Modes
│   │
│   ├── Lesson 2.4 — Live Connections and Composite Models
│   │   ├── 2.4.1 — Live Connections to Semantic Models
│   │   ├── 2.4.2 — Analysis Services Connections
│   │   ├── 2.4.3 — Composite Model Architecture
│   │   ├── 2.4.4 — Local and Remote Model Tables
│   │   └── 2.4.5 — Storage Mode Trade-Offs
│   │
│   └── Lesson 2.5 — Data Source Configuration and Refresh
│       ├── 2.5.1 — Data Source Settings
│       ├── 2.5.2 — Connection Parameters
│       ├── 2.5.3 — Privacy Levels
│       ├── 2.5.4 — Refresh Behavior and Source Changes
│       └── 2.5.5 — Troubleshooting Connection Errors
│
├── 03. Power Query Fundamentals
│
│   ├── Lesson 3.1 — Introduction to Power Query
│   │   ├── 3.1.1 — Power Query Editor
│   │   ├── 3.1.2 — Queries and Applied Steps
│   │   ├── 3.1.3 — Data Preview and Metadata
│   │   ├── 3.1.4 — Query Evaluation Concepts
│   │   └── 3.1.5 — Close and Apply Workflow
│   │
│   ├── Lesson 3.2 — Column and Row Transformations
│   │   ├── 3.2.1 — Selecting and Removing Columns
│   │   ├── 3.2.2 — Filtering and Sorting Rows
│   │   ├── 3.2.3 — Renaming and Reordering Columns
│   │   ├── 3.2.4 — Changing Data Types
│   │   └── 3.2.5 — Removing Errors and Blank Rows
│   │
│   ├── Lesson 3.3 — Text and Numeric Transformations
│   │   ├── 3.3.1 — Trimming and Cleaning Text
│   │   ├── 3.3.2 — Replacing Values
│   │   ├── 3.3.3 — Splitting and Merging Columns
│   │   ├── 3.3.4 — Numeric Calculations and Rounding
│   │   └── 3.3.5 — Conditional Columns
│   │
│   ├── Lesson 3.4 — Date and Time Transformations
│   │   ├── 3.4.1 — Parsing Dates and Times
│   │   ├── 3.4.2 — Extracting Date Components
│   │   ├── 3.4.3 — Date Arithmetic
│   │   ├── 3.4.4 — Time Zone Concepts
│   │   └── 3.4.5 — Creating Calendar Attributes
│   │
│   └── Lesson 3.5 — Data Profiling and Quality Checks
│       ├── 3.5.1 — Column Quality
│       ├── 3.5.2 — Column Distribution
│       ├── 3.5.3 — Column Profile
│       ├── 3.5.4 — Missing Values and Duplicates
│       └── 3.5.5 — Validating Transformation Results
│
├── 04. Advanced Power Query and M Language
│
│   ├── Lesson 4.1 — Combining Queries
│   │   ├── 4.1.1 — Appending Tables
│   │   ├── 4.1.2 — Merging Queries
│   │   ├── 4.1.3 — Join Types and Matching Keys
│   │   ├── 4.1.4 — Expanding Nested Tables
│   │   └── 4.1.5 — Validating Join Cardinality
│   │
│   ├── Lesson 4.2 — Reshaping and Aggregating Data
│   │   ├── 4.2.1 — Grouping Rows
│   │   ├── 4.2.2 — Pivoting Columns
│   │   ├── 4.2.3 — Unpivoting Columns
│   │   ├── 4.2.4 — Transposing Tables
│   │   └── 4.2.5 — Managing Nested Records and Lists
│   │
│   ├── Lesson 4.3 — M Language Fundamentals
│   │   ├── 4.3.1 — let and in Expressions
│   │   ├── 4.3.2 — Values and Data Types
│   │   ├── 4.3.3 — Lists, Records and Tables
│   │   ├── 4.3.4 — Functions and Arguments
│   │   └── 4.3.5 — Understanding Generated M Code
│   │
│   ├── Lesson 4.4 — Reusable and Parameterized Queries
│   │   ├── 4.4.1 — Creating Query Parameters
│   │   ├── 4.4.2 — Custom Columns with M
│   │   ├── 4.4.3 — Defining Custom Functions
│   │   ├── 4.4.4 — Invoking Functions Across Files
│   │   └── 4.4.5 — Combining Files from a Folder
│   │
│   └── Lesson 4.5 — Power Query Performance and Reliability
│       ├── 4.5.1 — Query Folding
│       ├── 4.5.2 — Filtering Data Early
│       ├── 4.5.3 — Reference vs. Duplicate Queries
│       ├── 4.5.4 — Error Handling with try and otherwise
│       └── 4.5.5 — Managing Query Dependencies and Refresh
│
├── 05. Data Modeling Foundations
│
│   ├── Lesson 5.1 — Semantic Model Fundamentals
│   │   ├── 5.1.1 — What Is a Semantic Model?
│   │   ├── 5.1.2 — Tables, Columns and Measures
│   │   ├── 5.1.3 — Model View
│   │   ├── 5.1.4 — Data Types and Formatting
│   │   └── 5.1.5 — Model Metadata and Descriptions
│   │
│   ├── Lesson 5.2 — Relationships and Cardinality
│   │   ├── 5.2.1 — Primary and Foreign Keys
│   │   ├── 5.2.2 — One-to-Many Relationships
│   │   ├── 5.2.3 — One-to-One Relationships
│   │   ├── 5.2.4 — Many-to-Many Relationships
│   │   └── 5.2.5 — Active and Inactive Relationships
│   │
│   ├── Lesson 5.3 — Dimensional Modeling
│   │   ├── 5.3.1 — Fact Tables
│   │   ├── 5.3.2 — Dimension Tables
│   │   ├── 5.3.3 — Star Schemas
│   │   ├── 5.3.4 — Snowflake Schemas
│   │   └── 5.3.5 — Fact Table Grain
│   │
│   ├── Lesson 5.4 — Filter Propagation in Models
│   │   ├── 5.4.1 — Relationship Filter Direction
│   │   ├── 5.4.2 — Single-Direction Filtering
│   │   ├── 5.4.3 — Bidirectional Filtering
│   │   ├── 5.4.4 — Ambiguous Filter Paths
│   │   └── 5.4.5 — Designing Predictable Relationships
│   │
│   └── Lesson 5.5 — Date Dimensions and Model Validation
│       ├── 5.5.1 — Creating a Calendar Table
│       ├── 5.5.2 — Date Table Attributes
│       ├── 5.5.3 — Marking a Date Table
│       ├── 5.5.4 — Role-Playing Date Dimensions
│       └── 5.5.5 — Validating Keys, Relationships and Totals
│
├── 06. Advanced Semantic Modeling
│
│   ├── Lesson 6.1 — Advanced Relationship Patterns
│   │   ├── 6.1.1 — Bridge Tables
│   │   ├── 6.1.2 — Many-to-Many Business Relationships
│   │   ├── 6.1.3 — Role-Playing Dimensions
│   │   ├── 6.1.4 — Disconnected Tables
│   │   └── 6.1.5 — Handling Unmatched Keys
│   │
│   ├── Lesson 6.2 — Fact Table Design
│   │   ├── 6.2.1 — Transaction Fact Tables
│   │   ├── 6.2.2 — Periodic Snapshot Fact Tables
│   │   ├── 6.2.3 — Accumulating Snapshot Fact Tables
│   │   ├── 6.2.4 — Additive and Semi-Additive Measures
│   │   └── 6.2.5 — Combining Multiple Fact Tables
│   │
│   ├── Lesson 6.3 — Advanced Dimension Design
│   │   ├── 6.3.1 — Conformed Dimensions
│   │   ├── 6.3.2 — Slowly Changing Dimensions
│   │   ├── 6.3.3 — Hierarchies and Parent-Child Structures
│   │   ├── 6.3.4 — Sort by Column
│   │   └── 6.3.5 — Grouping and Binning
│   │
│   ├── Lesson 6.4 — Semantic Model Usability
│   │   ├── 6.4.1 — Display Folders
│   │   ├── 6.4.2 — Hiding Technical Columns
│   │   ├── 6.4.3 — Measure Naming and Formatting
│   │   ├── 6.4.4 — Field Parameters
│   │   └── 6.4.5 — Model Documentation
│   │
│   └── Lesson 6.5 — Model Architecture and Reuse
│       ├── 6.5.1 — Shared Semantic Models
│       ├── 6.5.2 — Thin Reports
│       ├── 6.5.3 — DirectQuery over Semantic Models
│       ├── 6.5.4 — Composite Model Design
│       └── 6.5.5 — Choosing Model Boundaries
│
├── 07. DAX Foundations
│
│   ├── Lesson 7.1 — Introduction to DAX
│   │   ├── 7.1.1 — What Is DAX?
│   │   ├── 7.1.2 — DAX Syntax and Data Types
│   │   ├── 7.1.3 — Table and Column References
│   │   ├── 7.1.4 — Operators and Expressions
│   │   └── 7.1.5 — Measures and Calculated Columns
│   │
│   ├── Lesson 7.2 — Calculated Columns and Tables
│   │   ├── 7.2.1 — Creating Calculated Columns
│   │   ├── 7.2.2 — Row-Level Calculations
│   │   ├── 7.2.3 — Calculated Tables
│   │   ├── 7.2.4 — RELATED and RELATEDTABLE
│   │   └── 7.2.5 — Storage and Refresh Implications
│   │
│   ├── Lesson 7.3 — Basic DAX Measures
│   │   ├── 7.3.1 — SUM, AVERAGE and COUNT
│   │   ├── 7.3.2 — COUNTROWS and DISTINCTCOUNT
│   │   ├── 7.3.3 — MIN and MAX
│   │   ├── 7.3.4 — DIVIDE and Ratio Calculations
│   │   └── 7.3.5 — Formatting Measures
│   │
│   ├── Lesson 7.4 — Logical and Text DAX Functions
│   │   ├── 7.4.1 — IF and SWITCH
│   │   ├── 7.4.2 — AND, OR and NOT
│   │   ├── 7.4.3 — ISBLANK and COALESCE
│   │   ├── 7.4.4 — Text Functions
│   │   └── 7.4.5 — Handling Blank and Error Values
│   │
│   └── Lesson 7.5 — DAX Variables and Reusable Measures
│       ├── 7.5.1 — VAR and RETURN
│       ├── 7.5.2 — Referencing Existing Measures
│       ├── 7.5.3 — Breaking Down Complex Expressions
│       ├── 7.5.4 — Measure Branching
│       └── 7.5.5 — Validating DAX Results
│
├── 08. DAX Evaluation Context and CALCULATE
│
│   ├── Lesson 8.1 — Row and Filter Context
│   │   ├── 8.1.1 — Row Context Fundamentals
│   │   ├── 8.1.2 — Filter Context Fundamentals
│   │   ├── 8.1.3 — Visual-Level Filter Context
│   │   ├── 8.1.4 — Relationship-Based Filtering
│   │   └── 8.1.5 — Comparing Calculated Columns and Measures
│   │
│   ├── Lesson 8.2 — CALCULATE Fundamentals
│   │   ├── 8.2.1 — Modifying Filter Context
│   │   ├── 8.2.2 — Boolean Filter Expressions
│   │   ├── 8.2.3 — Table Filter Expressions
│   │   ├── 8.2.4 — CALCULATE and Measure Evaluation
│   │   └── 8.2.5 — Evaluating Before and After Filters
│   │
│   ├── Lesson 8.3 — Filter Modification Functions
│   │   ├── 8.3.1 — ALL
│   │   ├── 8.3.2 — REMOVEFILTERS
│   │   ├── 8.3.3 — ALLEXCEPT
│   │   ├── 8.3.4 — ALLSELECTED
│   │   └── 8.3.5 — KEEPFILTERS
│   │
│   ├── Lesson 8.4 — Iterators and Context Transition
│   │   ├── 8.4.1 — SUMX and AVERAGEX
│   │   ├── 8.4.2 — Iterator Row Context
│   │   ├── 8.4.3 — Context Transition
│   │   ├── 8.4.4 — Nested Calculations and Measure References
│   │   └── 8.4.5 — Comparing Iterators with Aggregators
│   │
│   └── Lesson 8.5 — Advanced Relationship and Context Functions
│       ├── 8.5.1 — USERELATIONSHIP
│       ├── 8.5.2 — CROSSFILTER
│       ├── 8.5.3 — TREATAS
│       ├── 8.5.4 — VALUES and SELECTEDVALUE
│       └── 8.5.5 — ISINSCOPE and HASONEVALUE
│
├── 09. Time Intelligence and Analytical DAX
│
│   ├── Lesson 9.1 — Time Intelligence Fundamentals
│   │   ├── 9.1.1 — Date Context and Calendar Tables
│   │   ├── 9.1.2 — Continuous Date Ranges
│   │   ├── 9.1.3 — Current Period Calculations
│   │   ├── 9.1.4 — Date Table Requirements
│   │   └── 9.1.5 — Fiscal and Calendar Years
│   │
│   ├── Lesson 9.2 — Period-to-Date Calculations
│   │   ├── 9.2.1 — TOTALMTD
│   │   ├── 9.2.2 — TOTALQTD
│   │   ├── 9.2.3 — TOTALYTD
│   │   ├── 9.2.4 — DATESMTD, DATESQTD and DATESYTD
│   │   └── 9.2.5 — Fiscal Period-to-Date Measures
│   │
│   ├── Lesson 9.3 — Period Comparisons and Growth
│   │   ├── 9.3.1 — DATEADD
│   │   ├── 9.3.2 — SAMEPERIODLASTYEAR
│   │   ├── 9.3.3 — PREVIOUSMONTH and Related Functions
│   │   ├── 9.3.4 — Year-over-Year and Month-over-Month Growth
│   │   └── 9.3.5 — Absolute and Percentage Variances
│   │
│   ├── Lesson 9.4 — Rolling and Cumulative Calculations
│   │   ├── 9.4.1 — DATESINPERIOD
│   │   ├── 9.4.2 — Rolling Averages
│   │   ├── 9.4.3 — Rolling Totals
│   │   ├── 9.4.4 — Cumulative Totals
│   │   └── 9.4.5 — Handling Partial Periods
│   │
│   └── Lesson 9.5 — Advanced Business Measures
│       ├── 9.5.1 — Ranking with RANKX
│       ├── 9.5.2 — Percent of Total
│       ├── 9.5.3 — Dynamic Metric Selection
│       ├── 9.5.4 — Semi-Additive Snapshot Measures
│       └── 9.5.5 — Budget, Actual and Target Comparisons
│
├── 10. Report Visualization Fundamentals
│
│   ├── Lesson 10.1 — Building Power BI Reports
│   │   ├── 10.1.1 — Report Pages and Canvas
│   │   ├── 10.1.2 — Adding Visuals
│   │   ├── 10.1.3 — Binding Fields to Visuals
│   │   ├── 10.1.4 — Formatting Visual Properties
│   │   └── 10.1.5 — Organizing Report Pages
│   │
│   ├── Lesson 10.2 — Standard Visualizations
│   │   ├── 10.2.1 — Bar and Column Charts
│   │   ├── 10.2.2 — Line and Area Charts
│   │   ├── 10.2.3 — Pie, Donut and Treemap Charts
│   │   ├── 10.2.4 — Scatter Charts
│   │   └── 10.2.5 — Choosing Visuals by Analytical Question
│   │
│   ├── Lesson 10.3 — Tables, Matrices and Cards
│   │   ├── 10.3.1 — Table Visuals
│   │   ├── 10.3.2 — Matrix Rows and Columns
│   │   ├── 10.3.3 — Hierarchies and Drill-Down
│   │   ├── 10.3.4 — Card Visuals
│   │   └── 10.3.5 — KPI and Gauge Visuals
│   │
│   ├── Lesson 10.4 — Specialized and Advanced Visuals
│   │   ├── 10.4.1 — Waterfall Charts
│   │   ├── 10.4.2 — Funnel Charts
│   │   ├── 10.4.3 — Decomposition Tree
│   │   ├── 10.4.4 — Key Influencers Visual
│   │   └── 10.4.5 — Map Visuals and Geographic Data
│   │
│   └── Lesson 10.5 — Visual Formatting and Accessibility
│       ├── 10.5.1 — Titles and Labels
│       ├── 10.5.2 — Colors and Data Categories
│       ├── 10.5.3 — Conditional Formatting
│       ├── 10.5.4 — Alt Text and Tab Order
│       └── 10.5.5 — Accessible Visual Layouts
│
├── 11. Report Interactivity and Analytical Exploration
│
│   ├── Lesson 11.1 — Filters and Slicers
│   │   ├── 11.1.1 — Visual-Level Filters
│   │   ├── 11.1.2 — Page-Level Filters
│   │   ├── 11.1.3 — Report-Level Filters
│   │   ├── 11.1.4 — Slicer Configuration
│   │   └── 11.1.5 — Synchronizing Slicers Across Pages
│   │
│   ├── Lesson 11.2 — Visual Interactions
│   │   ├── 11.2.1 — Cross-Filtering
│   │   ├── 11.2.2 — Cross-Highlighting
│   │   ├── 11.2.3 — Editing Visual Interactions
│   │   ├── 11.2.4 — Filter Propagation Across Visuals
│   │   └── 11.2.5 — Controlling Interaction Behavior
│   │
│   ├── Lesson 11.3 — Drill-Down and Drillthrough
│   │   ├── 11.3.1 — Hierarchical Drill-Down
│   │   ├── 11.3.2 — Expanding Hierarchy Levels
│   │   ├── 11.3.3 — Drillthrough Pages
│   │   ├── 11.3.4 — Passing Filter Context
│   │   └── 11.3.5 — Report Page Tooltips
│   │
│   ├── Lesson 11.4 — Bookmarks, Buttons and Navigation
│   │   ├── 11.4.1 — Creating Bookmarks
│   │   ├── 11.4.2 — Bookmark Display and Data Settings
│   │   ├── 11.4.3 — Buttons and Action Settings
│   │   ├── 11.4.4 — Page and Bookmark Navigators
│   │   └── 11.4.5 — Designing Navigation Flows
│   │
│   └── Lesson 11.5 — Advanced Report Exploration
│       ├── 11.5.1 — Field Parameters in Visuals
│       ├── 11.5.2 — Dynamic Titles and Labels
│       ├── 11.5.3 — What-If Parameters
│       ├── 11.5.4 — Personalized Visuals Concepts
│       └── 11.5.5 — Designing Guided Analytical Experiences
│
├── 12. Dashboard Design and Business Reporting
│
│   ├── Lesson 12.1 — Business Report Planning
│   │   ├── 12.1.1 — Audience and Decision Requirements
│   │   ├── 12.1.2 — Defining KPIs and Targets
│   │   ├── 12.1.3 — Selecting Analytical Dimensions
│   │   ├── 12.1.4 — Planning Report Page Structure
│   │   └── 12.1.5 — Creating a Report Wireframe
│   │
│   ├── Lesson 12.2 — Executive Dashboard Design
│   │   ├── 12.2.1 — Overview and Detail Pages
│   │   ├── 12.2.2 — KPI Context and Benchmarks
│   │   ├── 12.2.3 — Visual Hierarchy and Alignment
│   │   ├── 12.2.4 — Consistent Themes and Colors
│   │   └── 12.2.5 — Avoiding Dashboard Clutter
│   │
│   ├── Lesson 12.3 — Business Domain Reports
│   │   ├── 12.3.1 — Sales and Revenue Analysis
│   │   ├── 12.3.2 — Marketing and Customer Analysis
│   │   ├── 12.3.3 — Operations and Inventory Analysis
│   │   ├── 12.3.4 — Financial Performance Reporting
│   │   └── 12.3.5 — Human Resources Analytics
│   │
│   ├── Lesson 12.4 — Data Storytelling and Insight Communication
│   │   ├── 12.4.1 — Framing Analytical Questions
│   │   ├── 12.4.2 — Highlighting Key Comparisons
│   │   ├── 12.4.3 — Showing Trends and Variances
│   │   ├── 12.4.4 — Communicating Uncertainty
│   │   └── 12.4.5 — Connecting Insights to Decisions
│   │
│   └── Lesson 12.5 — Report Validation and Delivery
│       ├── 12.5.1 — Validating Measures and Totals
│       ├── 12.5.2 — Testing Filters and Drillthrough
│       ├── 12.5.3 — Checking Report Accessibility
│       ├── 12.5.4 — Mobile Layout Design
│       └── 12.5.5 — Exporting and Presenting Reports
│
├── 13. Power BI Service and Collaboration
│
│   ├── Lesson 13.1 — Power BI Service Fundamentals
│   │   ├── 13.1.1 — Power BI Service Interface
│   │   ├── 13.1.2 — Workspaces and Workspace Roles
│   │   ├── 13.1.3 — Published Reports and Semantic Models
│   │   ├── 13.1.4 — Licensing and Capacity Concepts
│   │   └── 13.1.5 — Desktop-to-Service Workflow
│   │
│   ├── Lesson 13.2 — Publishing and Managing Content
│   │   ├── 13.2.1 — Publishing PBIX Files
│   │   ├── 13.2.2 — Managing Semantic Model Settings
│   │   ├── 13.2.3 — Organizing Workspace Content
│   │   ├── 13.2.4 — Updating Published Reports
│   │   └── 13.2.5 — Managing Content Ownership
│   │
│   ├── Lesson 13.3 — Dashboards and Apps
│   │   ├── 13.3.1 — Service Dashboards and Tiles
│   │   ├── 13.3.2 — Pinning Report Visuals
│   │   ├── 13.3.3 — Building and Publishing Apps
│   │   ├── 13.3.4 — App Audiences
│   │   └── 13.3.5 — Distributing Approved Content
│   │
│   ├── Lesson 13.4 — Sharing and Collaboration
│   │   ├── 13.4.1 — Sharing Reports and Dashboards
│   │   ├── 13.4.2 — Direct Access and Link Permissions
│   │   ├── 13.4.3 — Workspace Collaboration
│   │   ├── 13.4.4 — Subscriptions and Alert Concepts
│   │   └── 13.4.5 — Comments and Feedback
│   │
│   └── Lesson 13.5 — Content Discovery and Consumption
│       ├── 13.5.1 — Semantic Model Discovery
│       ├── 13.5.2 — Promoted and Certified Content
│       ├── 13.5.3 — Using Reports on Mobile
│       ├── 13.5.4 — Export and Analyze in Excel Concepts
│       └── 13.5.5 — Managing Consumer Access
│
├── 14. Refresh, Gateways and Data Integration
│
│   ├── Lesson 14.1 — Semantic Model Refresh Fundamentals
│   │   ├── 14.1.1 — Import Model Refresh
│   │   ├── 14.1.2 — Scheduled and On-Demand Refresh
│   │   ├── 14.1.3 — Refresh History
│   │   ├── 14.1.4 — Credential Management
│   │   └── 14.1.5 — Refresh Failure Diagnosis
│   │
│   ├── Lesson 14.2 — On-Premises Data Gateways
│   │   ├── 14.2.1 — Gateway Architecture
│   │   ├── 14.2.2 — Personal and Standard Gateway Modes
│   │   ├── 14.2.3 — Registering Data Sources
│   │   ├── 14.2.4 — Mapping Semantic Models to Gateways
│   │   └── 14.2.5 — Gateway Monitoring and Maintenance
│   │
│   ├── Lesson 14.3 — Incremental Refresh
│   │   ├── 14.3.1 — RangeStart and RangeEnd Parameters
│   │   ├── 14.3.2 — Date-Based Partitioning
│   │   ├── 14.3.3 — Incremental Refresh Policies
│   │   ├── 14.3.4 — Historical and Recent Data Windows
│   │   └── 14.3.5 — Query Folding and Refresh Validation
│   │
│   ├── Lesson 14.4 — Power BI Dataflows
│   │   ├── 14.4.1 — Dataflow Fundamentals
│   │   ├── 14.4.2 — Cloud-Based Power Query
│   │   ├── 14.4.3 — Reusable Transformed Tables
│   │   ├── 14.4.4 — Dataflow Refresh Dependencies
│   │   └── 14.4.5 — Dataflows and Semantic Model Integration
│   │
│   └── Lesson 14.5 — Power BI and Microsoft Fabric Integration
│       ├── 14.5.1 — Fabric Workspaces and OneLake
│       ├── 14.5.2 — Lakehouse and Warehouse Concepts
│       ├── 14.5.3 — Direct Lake Semantic Models
│       ├── 14.5.4 — Dataflow Gen2 and Data Pipelines
│       └── 14.5.5 — Choosing Integration and Refresh Strategies
│
├── 15. Security, Governance and Administration
│
│   ├── Lesson 15.1 — Power BI Security Foundations
│   │   ├── 15.1.1 — Authentication and User Identity
│   │   ├── 15.1.2 — Workspace and Item Permissions
│   │   ├── 15.1.3 — Build Permission
│   │   ├── 15.1.4 — Least-Privilege Access
│   │   └── 15.1.5 — Separating Development and Production
│   │
│   ├── Lesson 15.2 — Row-Level Security (RLS)
│   │   ├── 15.2.1 — Static Role Filters
│   │   ├── 15.2.2 — Dynamic Row-Level Security
│   │   ├── 15.2.3 — User Identity Functions
│   │   ├── 15.2.4 — Managing Service Role Membership
│   │   └── 15.2.5 — Testing Roles and Data Visibility
│   │
│   ├── Lesson 15.3 — Object-Level Security and Data Protection
│   │   ├── 15.3.1 — Object-Level Security Concepts
│   │   ├── 15.3.2 — Restricting Access to Tables and Columns
│   │   ├── 15.3.3 — Sensitivity Labels
│   │   ├── 15.3.4 — Export and Sharing Controls
│   │   └── 15.3.5 — Validating Security Boundaries
│   │
│   ├── Lesson 15.4 — Governance and Tenant Administration
│   │   ├── 15.4.1 — Tenant Settings
│   │   ├── 15.4.2 — Capacity and Workspace Administration
│   │   ├── 15.4.3 — Content Endorsement
│   │   ├── 15.4.4 — Monitoring Content Usage
│   │   └── 15.4.5 — Auditing and Compliance Concepts
│   │
│   └── Lesson 15.5 — Enterprise Deployment and Lifecycle Management
│       ├── 15.5.1 — Development, Test and Production Workspaces
│       ├── 15.5.2 — Deployment Pipelines
│       ├── 15.5.3 — Parameter and Configuration Rules
│       ├── 15.5.4 — PBIP Projects and Version Control
│       └── 15.5.5 — Release Validation and Rollback Planning
│
├── 16. Power BI Performance and Optimization
│
│   ├── Lesson 16.1 — Performance Analysis Fundamentals
│   │   ├── 16.1.1 — Report Load Time and Query Latency
│   │   ├── 16.1.2 — Performance Analyzer
│   │   ├── 16.1.3 — Visual Query Timing
│   │   ├── 16.1.4 — Model Refresh Duration
│   │   └── 16.1.5 — Identifying Bottlenecks
│   │
│   ├── Lesson 16.2 — Semantic Model Optimization
│   │   ├── 16.2.1 — Reducing Unnecessary Columns
│   │   ├── 16.2.2 — Choosing Appropriate Data Types
│   │   ├── 16.2.3 — Column Cardinality and Compression
│   │   ├── 16.2.4 — Optimizing Relationships
│   │   └── 16.2.5 — Managing Model Size
│   │
│   ├── Lesson 16.3 — DAX Performance Optimization
│   │   ├── 16.3.1 — Storage Engine and Formula Engine
│   │   ├── 16.3.2 — Efficient Filter Expressions
│   │   ├── 16.3.3 — Iterator Cost and Materialization
│   │   ├── 16.3.4 — Using Variables and Measure Branching
│   │   └── 16.3.5 — Analyzing Queries with DAX Studio
│   │
│   ├── Lesson 16.4 — DirectQuery and Composite Model Performance
│   │   ├── 16.4.1 — Source Query Execution
│   │   ├── 16.4.2 — Query Folding and Source Optimization
│   │   ├── 16.4.3 — Aggregation Tables
│   │   ├── 16.4.4 — Import and DirectQuery Trade-Offs
│   │   └── 16.4.5 — Reducing Expensive Report Queries
│   │
│   └── Lesson 16.5 — Report and Capacity Optimization
│       ├── 16.5.1 — Reducing Visual Query Volume
│       ├── 16.5.2 — Limiting High-Cardinality Visuals
│       ├── 16.5.3 — Optimizing Slicers and Interactions
│       ├── 16.5.4 — Capacity Monitoring Concepts
│       └── 16.5.5 — Performance Testing and Optimization Validation
│
├── 17. Advanced Power BI Development and Automation
│
│   ├── Lesson 17.1 — Advanced DAX Modeling
│   │   ├── 17.1.1 — Calculation Groups
│   │   ├── 17.1.2 — Calculation Items and Precedence
│   │   ├── 17.1.3 — Dynamic Format Strings
│   │   ├── 17.1.4 — Reusable Time Intelligence Patterns
│   │   └── 17.1.5 — Managing Measure Proliferation
│   │
│   ├── Lesson 17.2 — Semantic Model Development Tools
│   │   ├── 17.2.1 — Tabular Editor Concepts
│   │   ├── 17.2.2 — DAX Studio Analysis
│   │   ├── 17.2.3 — Tabular Model Definition Language (TMDL)
│   │   ├── 17.2.4 — XMLA Endpoint Concepts
│   │   └── 17.2.5 — Model Metadata Management
│   │
│   ├── Lesson 17.3 — Paginated Reports
│   │   ├── 17.3.1 — Paginated vs. Interactive Reports
│   │   ├── 17.3.2 — Power BI Report Builder
│   │   ├── 17.3.3 — Datasets and Report Parameters
│   │   ├── 17.3.4 — Tables, Groups and Page Layouts
│   │   └── 17.3.5 — Exporting Pixel-Precise Reports
│   │
│   ├── Lesson 17.4 — Power BI Integration and Automation
│   │   ├── 17.4.1 — Power BI REST API Concepts
│   │   ├── 17.4.2 — Automating Workspace and Refresh Tasks
│   │   ├── 17.4.3 — Power Automate Integration
│   │   ├── 17.4.4 — Embedding Reports and Access Models
│   │   └── 17.4.5 — Managing Application Identities
│   │
│   └── Lesson 17.5 — AI-Assisted Analytics and Responsible Use
│       ├── 17.5.1 — Natural Language Q&A Concepts
│       ├── 17.5.2 — Copilot-Assisted Report Development
│       ├── 17.5.3 — AI-Assisted DAX and Summaries
│       ├── 17.5.4 — Validating AI-Generated Analysis
│       └── 17.5.5 — Privacy and Human Review
│
└── 18. End-to-End Power BI Projects

    ├── Lesson 18.1 — Project 1: Retail Sales Performance Report
    │   ├── 18.1.1 — Connecting Sales and Product Data
    │   ├── 18.1.2 — Cleaning and Combining Data with Power Query
    │   ├── 18.1.3 — Building a Star Schema
    │   ├── 18.1.4 — Creating Revenue and Profit DAX Measures
    │   └── 18.1.5 — Publishing a Sales Performance Report
    │
    ├── Lesson 18.2 — Project 2: Customer and Marketing Analytics
    │   ├── 18.2.1 — Preparing Customer and Campaign Data
    │   ├── 18.2.2 — Modeling Customer and Event Relationships
    │   ├── 18.2.3 — Calculating Conversion, Retention and Churn
    │   ├── 18.2.4 — Building Cohort and Funnel Visuals
    │   └── 18.2.5 — Validating and Communicating Marketing Insights
    │
    ├── Lesson 18.3 — Project 3: Financial Planning and Variance Report
    │   ├── 18.3.1 — Connecting Budget and Actual Data
    │   ├── 18.3.2 — Building Account and Date Dimensions
    │   ├── 18.3.3 — Creating Variance and Period-to-Date Measures
    │   ├── 18.3.4 — Designing Executive and Detail Reports
    │   └── 18.3.5 — Testing Reconciliation and Access Controls
    │
    ├── Lesson 18.4 — Project 4: Enterprise Operations Monitoring
    │   ├── 18.4.1 — Integrating Operational Data Sources
    │   ├── 18.4.2 — Configuring Refresh and Gateway Connections
    │   ├── 18.4.3 — Building Inventory and Service KPIs
    │   ├── 18.4.4 — Implementing Row-Level Security
    │   └── 18.4.5 — Monitoring Performance and Deployment
    │
    └── Lesson 18.5 — Capstone: Production Business Intelligence Solution
        ├── 18.5.1 — Defining Requirements and Success Metrics
        ├── 18.5.2 — Building Power Query Pipelines and Semantic Models
        ├── 18.5.3 — Implementing DAX Measures and Report Interactivity
        ├── 18.5.4 — Configuring Security, Refresh and Deployment
        └── 18.5.5 — Presenting and Documenting the Complete BI Solution
```

# BI Analyst — Syllabus

**AST-style hierarchical knowledge tree | Beginner → Advanced**

- **Category:** Career & Professional Roles
- **Sections:** 15
- **Lessons:** 75
- **Sublessons:** 450
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.
- Treat BI Analyst as an independent, career-oriented curriculum covering business intelligence, metrics, statistical literacy, Excel, SQL, Power Query, warehousing, dimensional modeling, Power BI, DAX, Tableau, visualization, domain analytics, governance, BI operations and portfolio projects. Introduce prerequisite concepts as needed and validate business calculations against realistic datasets.

## Complete syllabus tree

```text
BI Analyst
│
├── 01. Business Intelligence and BI Analyst Foundations
│   │
│   ├── Lesson 1.1 — Introduction to Business Intelligence
│   │   ├── 1.1.1 — What Is Business Intelligence?
│   │   ├── 1.1.2 — Data, Information and Business Decisions
│   │   ├── 1.1.3 — Operational and Analytical Systems
│   │   ├── 1.1.4 — Descriptive, Diagnostic, Predictive and Prescriptive Analytics
│   │   ├── 1.1.5 — Business Intelligence Versus Data Science
│   │   └── 1.1.6 — Examples of Business Intelligence in Organizations
│   │
│   ├── Lesson 1.2 — The BI Analyst Role
│   │   ├── 1.2.1 — BI Analyst Responsibilities
│   │   ├── 1.2.2 — Business Analysts, Data Analysts and BI Developers
│   │   ├── 1.2.3 — Business and Technical Stakeholders
│   │   ├── 1.2.4 — Recurring Reports and Ad Hoc Analysis
│   │   ├── 1.2.5 — From Business Questions to Recommendations
│   │   └── 1.2.6 — Core BI Analyst Skills and Deliverables
│   │
│   ├── Lesson 1.3 — Business Processes and Decision-Making
│   │   ├── 1.3.1 — Business Functions and Process Mapping
│   │   ├── 1.3.2 — Customers, Products and Transactions
│   │   ├── 1.3.3 — Operational Workflows and Bottlenecks
│   │   ├── 1.3.4 — Decision Levels and Decision Frequency
│   │   ├── 1.3.5 — Business Objectives and Performance Drivers
│   │   └── 1.3.6 — Mapping Decisions to Data Needs
│   │
│   ├── Lesson 1.4 — BI Lifecycle and Analytical Workflow
│   │   ├── 1.4.1 — Problem Definition and Requirements
│   │   ├── 1.4.2 — Data Discovery and Collection
│   │   ├── 1.4.3 — Data Cleaning and Transformation
│   │   ├── 1.4.4 — Data Modeling and Analysis
│   │   ├── 1.4.5 — Reporting and Insight Communication
│   │   └── 1.4.6 — Feedback and Continuous Improvement
│   │
│   └── Lesson 1.5 — BI Tools and Technology Ecosystem
│       ├── 1.5.1 — Spreadsheets and SQL
│       ├── 1.5.2 — Databases and Data Warehouses
│       ├── 1.5.3 — ETL and Data Preparation Tools
│       ├── 1.5.4 — Power BI and Tableau
│       ├── 1.5.5 — Semantic Models and Reporting Platforms
│       └── 1.5.6 — Selecting Tools for an Analytical Task
│
├── 02. Business Metrics, KPIs and Requirements
│   │
│   ├── Lesson 2.1 — Business Question Formulation
│   │   ├── 2.1.1 — Ambiguous Versus Measurable Questions
│   │   ├── 2.1.2 — Identifying the Decision to Support
│   │   ├── 2.1.3 — Defining the Target Population and Time Period
│   │   ├── 2.1.4 — Hypotheses and Analytical Assumptions
│   │   ├── 2.1.5 — Breaking Questions into Analytical Tasks
│   │   └── 2.1.6 — Defining Expected Outcomes
│   │
│   ├── Lesson 2.2 — Metrics and Key Performance Indicators
│   │   ├── 2.2.1 — Metrics Versus KPIs
│   │   ├── 2.2.2 — Counts, Amounts, Rates and Ratios
│   │   ├── 2.2.3 — Leading and Lagging Indicators
│   │   ├── 2.2.4 — Targets, Thresholds and Benchmarks
│   │   ├── 2.2.5 — Metric Ownership and Definitions
│   │   └── 2.2.6 — Building a KPI Dictionary
│   │
│   ├── Lesson 2.3 — Financial and Commercial Metrics
│   │   ├── 2.3.1 — Revenue, Costs and Gross Profit
│   │   ├── 2.3.2 — Gross and Net Profit Margins
│   │   ├── 2.3.3 — Sales Volume and Average Order Value
│   │   ├── 2.3.4 — Growth Rates and Period Comparisons
│   │   ├── 2.3.5 — Budget Versus Actual Performance
│   │   └── 2.3.6 — Contribution Margin and Break-Even Concepts
│   │
│   ├── Lesson 2.4 — Customer and Operational Metrics
│   │   ├── 2.4.1 — Customer Acquisition and Retention
│   │   ├── 2.4.2 — Churn and Repeat Purchase Rates
│   │   ├── 2.4.3 — Customer Lifetime Value Concepts
│   │   ├── 2.4.4 — Conversion Rate and Funnel Metrics
│   │   ├── 2.4.5 — Cycle Time and Throughput
│   │   └── 2.4.6 — Service Quality and Productivity Metrics
│   │
│   └── Lesson 2.5 — Requirements Gathering and Reporting Specifications
│       ├── 2.5.1 — Stakeholder Interviews
│       ├── 2.5.2 — Report Audiences and Usage Scenarios
│       ├── 2.5.3 — Dimensions, Filters and Drill-Down Requirements
│       ├── 2.5.4 — Reporting Frequency and Freshness
│       ├── 2.5.5 — Acceptance Criteria and Validation Rules
│       └── 2.5.6 — Documenting and Prioritizing Requirements
│
├── 03. Data Literacy and Analytical Statistics
│   │
│   ├── Lesson 3.1 — Understanding Business Data
│   │   ├── 3.1.1 — Structured and Unstructured Data
│   │   ├── 3.1.2 — Records, Fields and Observations
│   │   ├── 3.1.3 — Categorical and Numerical Variables
│   │   ├── 3.1.4 — Discrete and Continuous Data
│   │   ├── 3.1.5 — Measurement Scales and Units
│   │   └── 3.1.6 — Granularity and Data Context
│   │
│   ├── Lesson 3.2 — Descriptive Statistics
│   │   ├── 3.2.1 — Mean, Median and Mode
│   │   ├── 3.2.2 — Minimum, Maximum and Range
│   │   ├── 3.2.3 — Percentiles and Quartiles
│   │   ├── 3.2.4 — Variance and Standard Deviation
│   │   ├── 3.2.5 — Skewness and Outliers
│   │   └── 3.2.6 — Selecting Appropriate Summary Statistics
│   │
│   ├── Lesson 3.3 — Business Calculations and Comparisons
│   │   ├── 3.3.1 — Absolute and Percentage Changes
│   │   ├── 3.3.2 — Percentage Points Versus Percent Change
│   │   ├── 3.3.3 — Weighted Averages
│   │   ├── 3.3.4 — Moving and Rolling Averages
│   │   ├── 3.3.5 — Index Numbers and Base Periods
│   │   └── 3.3.6 — Ratio and Rate Interpretation
│   │
│   ├── Lesson 3.4 — Sampling and Statistical Interpretation
│   │   ├── 3.4.1 — Population and Sample
│   │   ├── 3.4.2 — Sampling Methods and Selection Bias
│   │   ├── 3.4.3 — Sampling Variability
│   │   ├── 3.4.4 — Confidence Intervals
│   │   ├── 3.4.5 — Correlation Versus Causation
│   │   └── 3.4.6 — Interpreting Statistical Evidence
│   │
│   └── Lesson 3.5 — Data Quality and Analytical Validation
│       ├── 3.5.1 — Completeness and Accuracy
│       ├── 3.5.2 — Consistency, Validity and Uniqueness
│       ├── 3.5.3 — Missing Data and Duplicate Records
│       ├── 3.5.4 — Outlier Investigation
│       ├── 3.5.5 — Reconciliation Against Source Totals
│       └── 3.5.6 — Documenting Data Limitations
│
├── 04. Microsoft Excel for Business Analysis
│   │
│   ├── Lesson 4.1 — Excel Data Organization
│   │   ├── 4.1.1 — Workbooks, Worksheets and Cells
│   │   ├── 4.1.2 — Excel Tables and Structured References
│   │   ├── 4.1.3 — Data Types and Number Formatting
│   │   ├── 4.1.4 — Relative and Absolute References
│   │   ├── 4.1.5 — Sorting, Filtering and Data Validation
│   │   └── 4.1.6 — Organizing an Analysis Workbook
│   │
│   ├── Lesson 4.2 — Excel Formulas and Business Calculations
│   │   ├── 4.2.1 — Arithmetic and Summary Functions
│   │   ├── 4.2.2 — IF and Logical Functions
│   │   ├── 4.2.3 — SUMIF, COUNTIF and AVERAGEIF
│   │   ├── 4.2.4 — SUMIFS and COUNTIFS
│   │   ├── 4.2.5 — Date and Text Functions
│   │   └── 4.2.6 — Handling Formula Errors
│   │
│   ├── Lesson 4.3 — Lookup and Dynamic Array Functions
│   │   ├── 4.3.1 — Lookup Keys and Matching Rules
│   │   ├── 4.3.2 — XLOOKUP and VLOOKUP
│   │   ├── 4.3.3 — INDEX and MATCH
│   │   ├── 4.3.4 — Exact and Approximate Matches
│   │   ├── 4.3.5 — FILTER, SORT and UNIQUE
│   │   └── 4.3.6 — Validating Results from Lookup Functions
│   │
│   ├── Lesson 4.4 — PivotTables and Exploratory Analysis
│   │   ├── 4.4.1 — Preparing Data for PivotTables
│   │   ├── 4.4.2 — Rows, Columns, Values and Filters
│   │   ├── 4.4.3 — Count, Sum and Average Aggregations
│   │   ├── 4.4.4 — Grouping Dates and Categories
│   │   ├── 4.4.5 — Calculated Values and Slicers
│   │   └── 4.4.6 — Reconciling PivotTable Totals
│   │
│   └── Lesson 4.5 — Excel Reporting and What-If Analysis
│       ├── 4.5.1 — Selecting Spreadsheet Charts
│       ├── 4.5.2 — Conditional Formatting and KPI Indicators
│       ├── 4.5.3 — Building a Summary Dashboard
│       ├── 4.5.4 — Goal Seek and Scenario Analysis
│       ├── 4.5.5 — Linking Reports to Refreshable Data
│       └── 4.5.6 — Auditing Workbook Formulas and Outputs
│
├── 05. SQL and Relational Database Foundations
│   │
│   ├── Lesson 5.1 — Relational Databases for Analysts
│   │   ├── 5.1.1 — Tables, Rows and Columns
│   │   ├── 5.1.2 — Primary and Foreign Keys
│   │   ├── 5.1.3 — One-to-Many Relationships
│   │   ├── 5.1.4 — Data Types and NULL Values
│   │   ├── 5.1.5 — Database Schemas
│   │   └── 5.1.6 — Connecting to a Database with Read-Only Access
│   │
│   ├── Lesson 5.2 — Retrieving and Filtering Data
│   │   ├── 5.2.1 — SELECT and FROM Clauses
│   │   ├── 5.2.2 — Column Aliases and Calculated Expressions
│   │   ├── 5.2.3 — WHERE and Comparison Operators
│   │   ├── 5.2.4 — AND, OR and NOT Conditions
│   │   ├── 5.2.5 — IN, BETWEEN and LIKE
│   │   └── 5.2.6 — ORDER BY, DISTINCT and Limiting Results
│   │
│   ├── Lesson 5.3 — SQL Aggregation and Grouping
│   │   ├── 5.3.1 — COUNT, SUM, AVG, MIN and MAX
│   │   ├── 5.3.2 — GROUP BY and Grouping Dimensions
│   │   ├── 5.3.3 — HAVING and Filtered Aggregates
│   │   ├── 5.3.4 — COUNT DISTINCT
│   │   ├── 5.3.5 — Conditional Aggregation with CASE
│   │   └── 5.3.6 — Validating Aggregates Against Detail Records
│   │
│   ├── Lesson 5.4 — SQL Joins and Combining Tables
│   │   ├── 5.4.1 — Join Keys and Cardinality
│   │   ├── 5.4.2 — INNER JOIN
│   │   ├── 5.4.3 — LEFT and RIGHT OUTER JOIN
│   │   ├── 5.4.4 — FULL OUTER JOIN
│   │   ├── 5.4.5 — Self-Joins and Joining Multiple Tables
│   │   └── 5.4.6 — Preventing Duplicate Rows and Inflated Totals
│   │
│   └── Lesson 5.5 — SQL Data Transformation
│       ├── 5.5.1 — CASE Expressions
│       ├── 5.5.2 — String Cleaning and Text Functions
│       ├── 5.5.3 — CAST and Type Conversion
│       ├── 5.5.4 — Date Extraction and Date Arithmetic
│       ├── 5.5.5 — COALESCE and NULL Handling
│       └── 5.5.6 — Preparing a Clean Analytical Dataset
│
├── 06. Advanced SQL for Business Intelligence
│   │
│   ├── Lesson 6.1 — Subqueries, CTEs and Set Operations
│   │   ├── 6.1.1 — Scalar and Table Subqueries
│   │   ├── 6.1.2 — Correlated Subquery Concepts
│   │   ├── 6.1.3 — EXISTS and NOT EXISTS
│   │   ├── 6.1.4 — Common Table Expressions
│   │   ├── 6.1.5 — UNION, UNION ALL and Other Set Operations
│   │   └── 6.1.6 — Breaking a Business Query into Logical Steps
│   │
│   ├── Lesson 6.2 — Window Functions
│   │   ├── 6.2.1 — Window Partitions and Ordering
│   │   ├── 6.2.2 — ROW_NUMBER, RANK and DENSE_RANK
│   │   ├── 6.2.3 — Running Totals and Window Aggregates
│   │   ├── 6.2.4 — LAG and LEAD
│   │   ├── 6.2.5 — Moving Averages and Window Frames
│   │   └── 6.2.6 — Selecting the Latest Record per Entity
│   │
│   ├── Lesson 6.3 — Time-Based SQL Analysis
│   │   ├── 6.3.1 — Date Dimensions and Calendar Periods
│   │   ├── 6.3.2 — Daily, Weekly and Monthly Aggregations
│   │   ├── 6.3.3 — Month-to-Date and Year-to-Date Metrics
│   │   ├── 6.3.4 — Month-over-Month and Year-over-Year Comparisons
│   │   ├── 6.3.5 — Rolling Time Windows
│   │   └── 6.3.6 — Handling Missing Dates and Incomplete Periods
│   │
│   ├── Lesson 6.4 — Customer and Revenue Analysis with SQL
│   │   ├── 6.4.1 — Customer-Level Aggregation
│   │   ├── 6.4.2 — First and Repeat Purchases
│   │   ├── 6.4.3 — Cohort Retention Queries
│   │   ├── 6.4.4 — Funnel Stage Conversion Queries
│   │   ├── 6.4.5 — Customer Segmentation with CASE
│   │   └── 6.4.6 — Revenue Contribution and Ranking
│   │
│   └── Lesson 6.5 — SQL Performance and Query Reliability
│       ├── 6.5.1 — Reading Query Execution Plans
│       ├── 6.5.2 — Index Concepts and Selective Filters
│       ├── 6.5.3 — Efficient Join and Aggregation Strategies
│       ├── 6.5.4 — Data Grain and Fan-Out Checks
│       ├── 6.5.5 — Testing Queries with Known Results
│       └── 6.5.6 — Documenting Reusable SQL and Metric Logic
│
├── 07. Data Collection, Cleaning and Transformation
│   │
│   ├── Lesson 7.1 — Data Sources and Data Acquisition
│   │   ├── 7.1.1 — CSV and Excel Files
│   │   ├── 7.1.2 — Relational Database Sources
│   │   ├── 7.1.3 — APIs and JSON Data
│   │   ├── 7.1.4 — ERP, CRM and Business Applications
│   │   ├── 7.1.5 — Cloud Storage and SaaS Connectors
│   │   └── 7.1.6 — Source Access, Ownership and Refresh Frequency
│   │
│   ├── Lesson 7.2 — Power Query Fundamentals
│   │   ├── 7.2.1 — Queries and Data Connectors
│   │   ├── 7.2.2 — Power Query Editor
│   │   ├── 7.2.3 — Applied Steps and Refreshable Transformations
│   │   ├── 7.2.4 — Data Type Assignment
│   │   ├── 7.2.5 — Filtering Rows and Selecting Columns
│   │   └── 7.2.6 — Loading Data into Excel or Power BI
│   │
│   ├── Lesson 7.3 — Data Cleaning with Power Query
│   │   ├── 7.3.1 — Handling Missing Values and Errors
│   │   ├── 7.3.2 — Removing Duplicate Records
│   │   ├── 7.3.3 — Standardizing Text and Categories
│   │   ├── 7.3.4 — Parsing Dates and Numbers
│   │   ├── 7.3.5 — Resolving Inconsistent Data Types
│   │   └── 7.3.6 — Creating Data Quality Checks
│   │
│   ├── Lesson 7.4 — Data Integration and Reshaping
│   │   ├── 7.4.1 — Merge Queries and Join Types
│   │   ├── 7.4.2 — Append Queries
│   │   ├── 7.4.3 — Splitting and Combining Columns
│   │   ├── 7.4.4 — Pivoting and Unpivoting
│   │   ├── 7.4.5 — Grouping and Aggregating Data
│   │   └── 7.4.6 — Combining Files into a Consistent Dataset
│   │
│   └── Lesson 7.5 — Reusable Data Preparation and M Language
│       ├── 7.5.1 — Power Query M Expressions
│       ├── 7.5.2 — Parameters and Custom Functions
│       ├── 7.5.3 — Query References and Dependencies
│       ├── 7.5.4 — Query Folding Concepts
│       ├── 7.5.5 — Refresh Error Investigation
│       └── 7.5.6 — Documenting Transformations and Reconciliation
│
├── 08. Data Warehousing and BI Architecture
│   │
│   ├── Lesson 8.1 — Operational and Analytical Data Architectures
│   │   ├── 8.1.1 — OLTP and OLAP Workloads
│   │   ├── 8.1.2 — Operational Databases and Analytical Storage
│   │   ├── 8.1.3 — Source-to-Report Data Flow
│   │   ├── 8.1.4 — Data Warehouse Architecture
│   │   ├── 8.1.5 — Data Marts
│   │   └── 8.1.6 — Choosing Analytical Data Sources
│   │
│   ├── Lesson 8.2 — ETL and ELT Pipelines
│   │   ├── 8.2.1 — Extract, Transform and Load
│   │   ├── 8.2.2 — Extract, Load and Transform
│   │   ├── 8.2.3 — Staging and Transformation Layers
│   │   ├── 8.2.4 — Full and Incremental Loads
│   │   ├── 8.2.5 — Change Data Capture Concepts
│   │   └── 8.2.6 — Pipeline Scheduling and Dependency Tracking
│   │
│   ├── Lesson 8.3 — Warehouse, Lake and Lakehouse Platforms
│   │   ├── 8.3.1 — Cloud Data Warehouses
│   │   ├── 8.3.2 — Data Lakes and File Formats
│   │   ├── 8.3.3 — Lakehouse Concepts
│   │   ├── 8.3.4 — Batch and Streaming Ingestion
│   │   ├── 8.3.5 — Compute and Storage Separation
│   │   └── 8.3.6 — Selecting a Platform for BI Requirements
│   │
│   ├── Lesson 8.4 — Data Warehouse Quality and Reliability
│   │   ├── 8.4.1 — Source-to-Target Mappings
│   │   ├── 8.4.2 — Row Counts and Control Totals
│   │   ├── 8.4.3 — Handling Late-Arriving Data
│   │   ├── 8.4.4 — Duplicate Load Prevention
│   │   ├── 8.4.5 — Freshness and Completeness Monitoring
│   │   └── 8.4.6 — Investigating Failed or Delayed Loads
│   │
│   └── Lesson 8.5 — Self-Service and Enterprise BI Architecture
│       ├── 8.5.1 — Shared Semantic Models
│       ├── 8.5.2 — Enterprise and Departmental Reporting
│       ├── 8.5.3 — Certified Data Sources
│       ├── 8.5.4 — BI Workspaces and Publishing Layers
│       ├── 8.5.5 — Centralized Metrics and Self-Service Exploration
│       └── 8.5.6 — Tracing Data Lineage from Source to Dashboard
│
├── 09. Dimensional Modeling and Semantic Models
│   │
│   ├── Lesson 9.1 — Dimensional Modeling Fundamentals
│   │   ├── 9.1.1 — Business Processes and Grain
│   │   ├── 9.1.2 — Fact Tables
│   │   ├── 9.1.3 — Dimension Tables
│   │   ├── 9.1.4 — Measures and Descriptive Attributes
│   │   ├── 9.1.5 — Star Schema Design
│   │   └── 9.1.6 — Dimensional Model Versus Operational Schema
│   │
│   ├── Lesson 9.2 — Facts, Measures and Aggregation
│   │   ├── 9.2.1 — Transactional Fact Tables
│   │   ├── 9.2.2 — Periodic and Accumulating Snapshots
│   │   ├── 9.2.3 — Additive, Semi-Additive and Non-Additive Measures
│   │   ├── 9.2.4 — Factless Fact Tables
│   │   ├── 9.2.5 — Distinct Counts and Ratios
│   │   └── 9.2.6 — Aggregating Measures at the Correct Grain
│   │
│   ├── Lesson 9.3 — Dimensions and Historical Changes
│   │   ├── 9.3.1 — Natural and Surrogate Keys
│   │   ├── 9.3.2 — Conformed Dimensions
│   │   ├── 9.3.3 — Role-Playing Dimensions
│   │   ├── 9.3.4 — Slowly Changing Dimension Type 1
│   │   ├── 9.3.5 — Slowly Changing Dimension Type 2
│   │   └── 9.3.6 — Handling Unknown and Late-Arriving Dimensions
│   │
│   ├── Lesson 9.4 — Relationships and Filter Propagation
│   │   ├── 9.4.1 — One-to-Many Relationships
│   │   ├── 9.4.2 — One-to-One and Many-to-Many Relationships
│   │   ├── 9.4.3 — Single-Direction and Bidirectional Filtering
│   │   ├── 9.4.4 — Active and Inactive Relationships
│   │   ├── 9.4.5 — Bridge Tables
│   │   └── 9.4.6 — Identifying Ambiguous Filter Paths
│   │
│   └── Lesson 9.5 — Building a Business Semantic Model
│       ├── 9.5.1 — Date Tables and Fiscal Calendars
│       ├── 9.5.2 — Hierarchies and Drill Paths
│       ├── 9.5.3 — Reusable Business Measure Definitions
│       ├── 9.5.4 — Display Names and Formatting
│       ├── 9.5.5 — Model Validation and Reconciliation
│       └── 9.5.6 — Semantic Model Documentation
│
├── 10. Power BI Reporting and Dashboard Development
│   │
│   ├── Lesson 10.1 — Power BI Foundations
│   │   ├── 10.1.1 — Power BI Desktop and Service
│   │   ├── 10.1.2 — Connecting to Data Sources
│   │   ├── 10.1.3 — Power Query and Semantic Model Integration
│   │   ├── 10.1.4 — Report, Model and Data Views
│   │   ├── 10.1.5 — Import, DirectQuery and Live Connection Concepts
│   │   └── 10.1.6 — Creating a First Business Report
│   │
│   ├── Lesson 10.2 — Power BI Report Visuals
│   │   ├── 10.2.1 — Tables and Matrices
│   │   ├── 10.2.2 — Bar and Column Charts
│   │   ├── 10.2.3 — Line and Area Charts
│   │   ├── 10.2.4 — Cards and KPI Visuals
│   │   ├── 10.2.5 — Scatterplots and Geographic Visuals
│   │   └── 10.2.6 — Choosing Visuals for Business Questions
│   │
│   ├── Lesson 10.3 — Filters, Navigation and Report Interaction
│   │   ├── 10.3.1 — Visual, Page and Report Filters
│   │   ├── 10.3.2 — Slicers and Filter Synchronization
│   │   ├── 10.3.3 — Cross-Filtering and Cross-Highlighting
│   │   ├── 10.3.4 — Drill-Down and Drillthrough
│   │   ├── 10.3.5 — Report Tooltips
│   │   └── 10.3.6 — Bookmarks and Page Navigation
│   │
│   ├── Lesson 10.4 — Professional Power BI Report Design
│   │   ├── 10.4.1 — Report Layout and Visual Hierarchy
│   │   ├── 10.4.2 — Consistent Colors and Number Formats
│   │   ├── 10.4.3 — KPI Summary and Detail Pages
│   │   ├── 10.4.4 — Conditional Formatting
│   │   ├── 10.4.5 — Accessible and Mobile-Friendly Layouts
│   │   └── 10.4.6 — Validating Report Usability
│   │
│   └── Lesson 10.5 — Publishing and Managing Power BI Reports
│       ├── 10.5.1 — Workspaces and Published Semantic Models
│       ├── 10.5.2 — Reports, Dashboards and Apps
│       ├── 10.5.3 — Data Gateways and Data Source Credentials
│       ├── 10.5.4 — Scheduled and On-Demand Refresh
│       ├── 10.5.5 — Sharing and Access Permissions
│       └── 10.5.6 — Deployment and Update Workflows
│
├── 11. DAX and Advanced Business Calculations
│   │
│   ├── Lesson 11.1 — DAX Foundations
│   │   ├── 11.1.1 — Data Analysis Expressions
│   │   ├── 11.1.2 — Calculated Columns, Measures and Calculated Tables
│   │   ├── 11.1.3 — SUM, COUNT and DISTINCTCOUNT
│   │   ├── 11.1.4 — DIVIDE and Safe Ratio Calculations
│   │   ├── 11.1.5 — Variables and RETURN
│   │   └── 11.1.6 — Evaluating Measures in a Visual
│   │
│   ├── Lesson 11.2 — Evaluation Context in DAX
│   │   ├── 11.2.1 — Row Context
│   │   ├── 11.2.2 — Filter Context
│   │   ├── 11.2.3 — Relationship-Based Filter Propagation
│   │   ├── 11.2.4 — Iterator Functions such as SUMX
│   │   ├── 11.2.5 — CALCULATE and Context Transition
│   │   └── 11.2.6 — Debugging Incorrect Totals
│   │
│   ├── Lesson 11.3 — Advanced Filter and Table Expressions
│   │   ├── 11.3.1 — FILTER and Table Expressions
│   │   ├── 11.3.2 — ALL and REMOVEFILTERS
│   │   ├── 11.3.3 — KEEPFILTERS
│   │   ├── 11.3.4 — VALUES and SELECTEDVALUE
│   │   ├── 11.3.5 — RELATED and USERELATIONSHIP
│   │   └── 11.3.6 — Percentage of Total and Context-Aware Calculations
│   │
│   ├── Lesson 11.4 — Time Intelligence and Period Analysis
│   │   ├── 11.4.1 — Configuring a Valid Date Table
│   │   ├── 11.4.2 — Month-to-Date, Quarter-to-Date and Year-to-Date
│   │   ├── 11.4.3 — Previous Period Calculations
│   │   ├── 11.4.4 — Year-over-Year Growth
│   │   ├── 11.4.5 — Rolling Period Measures
│   │   └── 11.4.6 — Fiscal Calendars and Partial Period Comparisons
│   │
│   └── Lesson 11.5 — DAX Business Measures and Optimization
│       ├── 11.5.1 — Dynamic KPI and Target Variance Measures
│       ├── 11.5.2 — Weighted Averages and Non-Additive KPIs
│       ├── 11.5.3 — Ranking and Top-N Measures
│       ├── 11.5.4 — Debugging Filter Interactions
│       ├── 11.5.5 — Performance Analyzer and Query Diagnostics Concepts
│       └── 11.5.6 — Reconciling DAX Measures with SQL Results
│
├── 12. Tableau, Data Visualization and Storytelling
│   │
│   ├── Lesson 12.1 — Data Visualization Principles
│   │   ├── 12.1.1 — Visual Encoding with Position, Length, Area and Color
│   │   ├── 12.1.2 — Categorical, Temporal and Distribution Data
│   │   ├── 12.1.3 — Comparing Values and Showing Trends
│   │   ├── 12.1.4 — Visualizing Relationships and Composition
│   │   ├── 12.1.5 — Avoiding Misleading Axes and Scales
│   │   └── 12.1.6 — Selecting the Right Chart
│   │
│   ├── Lesson 12.2 — Tableau Foundations and Data Connections
│   │   ├── 12.2.1 — Tableau Worksheets, Dashboards and Stories
│   │   ├── 12.2.2 — Dimensions and Measures
│   │   ├── 12.2.3 — Discrete and Continuous Fields
│   │   ├── 12.2.4 — Live Connections and Extracts
│   │   ├── 12.2.5 — Relationships and Joins
│   │   └── 12.2.6 — Building a Tableau Worksheet
│   │
│   ├── Lesson 12.3 — Tableau Calculations and Dashboards
│   │   ├── 12.3.1 — Calculated Fields
│   │   ├── 12.3.2 — Table Calculations
│   │   ├── 12.3.3 — Level of Detail Expressions
│   │   ├── 12.3.4 — Filters and Order of Operations
│   │   ├── 12.3.5 — Parameters and Dashboard Actions
│   │   └── 12.3.6 — Publishing and Validating Dashboards
│   │
│   ├── Lesson 12.4 — Dashboard Design and Information Architecture
│   │   ├── 12.4.1 — Executive, Tactical and Operational Dashboards
│   │   ├── 12.4.2 — KPI Hierarchy and Layout
│   │   ├── 12.4.3 — Overview, Context and Detail
│   │   ├── 12.4.4 — Visual Consistency and Accessibility
│   │   ├── 12.4.5 — Managing Information Density
│   │   └── 12.4.6 — Usability Testing with Stakeholders
│   │
│   └── Lesson 12.5 — Data Storytelling and Insight Communication
│       ├── 12.5.1 — Observation, Explanation and Recommendation
│       ├── 12.5.2 — Selecting Evidence for a Business Narrative
│       ├── 12.5.3 — Annotating Key Changes and Exceptions
│       ├── 12.5.4 — Communicating Uncertainty and Limitations
│       ├── 12.5.5 — Executive Summaries and Presentations
│       └── 12.5.6 — Linking Insights to Decisions
│
├── 13. Business Analytics and Domain-Specific Intelligence
│   │
│   ├── Lesson 13.1 — Sales and Revenue Analytics
│   │   ├── 13.1.1 — Sales Performance by Product and Region
│   │   ├── 13.1.2 — Revenue Trends and Seasonality
│   │   ├── 13.1.3 — Sales Target Attainment
│   │   ├── 13.1.4 — Price, Volume and Mix Analysis
│   │   ├── 13.1.5 — Sales Pipeline and Win Rates
│   │   └── 13.1.6 — Diagnosing Revenue Variance
│   │
│   ├── Lesson 13.2 — Marketing and Customer Analytics
│   │   ├── 13.2.1 — Campaign Reach and Conversion
│   │   ├── 13.2.2 — Acquisition Cost and Return on Ad Spend
│   │   ├── 13.2.3 — Attribution Concepts and Limitations
│   │   ├── 13.2.4 — Cohort Retention and Churn Analysis
│   │   ├── 13.2.5 — RFM Customer Segmentation
│   │   └── 13.2.6 — Customer Journey and Funnel Drop-Off
│   │
│   ├── Lesson 13.3 — Financial and Management Reporting
│   │   ├── 13.3.1 — Income Statement Reporting Concepts
│   │   ├── 13.3.2 — Budget, Actual and Forecast Comparisons
│   │   ├── 13.3.3 — Expense and Cost Center Analysis
│   │   ├── 13.3.4 — Profitability by Segment
│   │   ├── 13.3.5 — Cash Flow and Working Capital Metrics
│   │   └── 13.3.6 — Preparing Management Performance Reports
│   │
│   ├── Lesson 13.4 — Operations and Supply Chain Analytics
│   │   ├── 13.4.1 — Order Fulfillment and Lead Times
│   │   ├── 13.4.2 — Inventory Turnover and Stock Availability
│   │   ├── 13.4.3 — Demand and Supply Variability
│   │   ├── 13.4.4 — Delivery Performance and Service Levels
│   │   ├── 13.4.5 — Capacity Utilization and Process Bottlenecks
│   │   └── 13.4.6 — Root-Cause Analysis of Operational Exceptions
│   │
│   └── Lesson 13.5 — Diagnostic, Forecasting and Experiment Analysis
│       ├── 13.5.1 — Drill-Down and Segment Contribution Analysis
│       ├── 13.5.2 — Pareto Analysis and Root-Cause Hypotheses
│       ├── 13.5.3 — Trend, Seasonality and Forecast Baselines
│       ├── 13.5.4 — Forecast Error and Backtesting
│       ├── 13.5.5 — A/B Test Design and Interpretation
│       └── 13.5.6 — Scenario Analysis and Actionable Recommendations
│
├── 14. Enterprise BI Governance, Operations and Career Skills
│   │
│   ├── Lesson 14.1 — BI Security and Data Governance
│   │   ├── 14.1.1 — Data Ownership and Stewardship
│   │   ├── 14.1.2 — Data Classification and Sensitive Information
│   │   ├── 14.1.3 — Least-Privilege Access
│   │   ├── 14.1.4 — Row-Level and Object-Level Security
│   │   ├── 14.1.5 — Data Catalogs and Business Glossaries
│   │   └── 14.1.6 — Auditing Access and Responsible Data Use
│   │
│   ├── Lesson 14.2 — BI Testing and Quality Assurance
│   │   ├── 14.2.1 — Requirements Traceability and Test Cases
│   │   ├── 14.2.2 — Reconciliation with Source Systems
│   │   ├── 14.2.3 — Measure and Filter Validation
│   │   ├── 14.2.4 — Testing Row-Level Security
│   │   ├── 14.2.5 — User Acceptance Testing
│   │   └── 14.2.6 — Regression Testing After Model Changes
│   │
│   ├── Lesson 14.3 — BI Performance, Automation and Monitoring
│   │   ├── 14.3.1 — Import and Query Performance Trade-Offs
│   │   ├── 14.3.2 — Reducing Model Size and Visual Complexity
│   │   ├── 14.3.3 — Incremental Refresh Concepts
│   │   ├── 14.3.4 — Refresh Monitoring and Failure Alerts
│   │   ├── 14.3.5 — Automated Report Distribution
│   │   └── 14.3.6 — Usage Analytics and Report Lifecycle Management
│   │
│   ├── Lesson 14.4 — Stakeholder Management and Analytical Practice
│   │   ├── 14.4.1 — Managing Conflicting Metric Definitions
│   │   ├── 14.4.2 — Presenting Findings to Nontechnical Audiences
│   │   ├── 14.4.3 — Prioritizing Ad Hoc Requests
│   │   ├── 14.4.4 — Documenting Assumptions and Decisions
│   │   ├── 14.4.5 — Handling Feedback and Change Requests
│   │   └── 14.4.6 — Measuring Adoption and Business Impact
│   │
│   └── Lesson 14.5 — BI Analyst Career and Portfolio Development
│       ├── 14.5.1 — Reading BI Analyst Job Descriptions
│       ├── 14.5.2 — Building an Evidence-Based Skills Portfolio
│       ├── 14.5.3 — Documenting SQL, Models and Dashboards
│       ├── 14.5.4 — SQL and Case Study Interview Preparation
│       ├── 14.5.5 — Responsible Use of AI-Assisted Analytics and Python Automation
│       └── 14.5.6 — Presenting Business Impact and Methodology
│
└── 15. Real-World BI Analyst Projects
    │
    ├── Lesson 15.1 — Project — Retail Sales BI Dashboard
    │   ├── 15.1.1 — Define Sales KPIs and Requirements
    │   ├── 15.1.2 — Clean and Integrate Transaction Data
    │   ├── 15.1.3 — Build a Sales Star Schema
    │   ├── 15.1.4 — Calculate Revenue, Margin and Growth Measures
    │   ├── 15.1.5 — Design Regional and Product Performance Reports
    │   └── 15.1.6 — Reconcile Results and Present Sales Insights
    │
    ├── Lesson 15.2 — Project — Financial Performance and Budget Analysis
    │   ├── 15.2.1 — Prepare Budget and Actual Datasets
    │   ├── 15.2.2 — Align Account, Cost Center and Fiscal Dimensions
    │   ├── 15.2.3 — Calculate Budget and Profit Variances
    │   ├── 15.2.4 — Build Management Reporting Pages
    │   ├── 15.2.5 — Investigate Material Variances
    │   └── 15.2.6 — Document Assumptions and Deliver Recommendations
    │
    ├── Lesson 15.3 — Project — Customer Retention and Marketing Analytics
    │   ├── 15.3.1 — Prepare Customer and Campaign Data
    │   ├── 15.3.2 — Define Cohorts and Conversion Events
    │   ├── 15.3.3 — Calculate Retention, Churn and Acquisition Metrics
    │   ├── 15.3.4 — Analyze Customer Segments and Funnel Drop-Off
    │   ├── 15.3.5 — Build an Analytical Dashboard
    │   └── 15.3.6 — Recommend Actions and Explain Attribution Limitations
    │
    ├── Lesson 15.4 — Project — Operations and Inventory Intelligence
    │   ├── 15.4.1 — Collect Orders, Inventory and Shipment Data
    │   ├── 15.4.2 — Build Fact Tables at Suitable Grains
    │   ├── 15.4.3 — Measure Stock Availability and Delivery Performance
    │   ├── 15.4.4 — Identify Bottlenecks and Exceptions
    │   ├── 15.4.5 — Design an Operational Monitoring Dashboard
    │   └── 15.4.6 — Validate Findings and Propose Improvements
    │
    └── Lesson 15.5 — Capstone — End-to-End Enterprise BI Solution
        ├── 15.5.1 — Gather Stakeholder Requirements and Define KPIs
        ├── 15.5.2 — Develop SQL Queries and Refreshable Transformations
        ├── 15.5.3 — Design and Validate a Dimensional Semantic Model
        ├── 15.5.4 — Build a Governed BI Dashboard with Business Measures
        ├── 15.5.5 — Test Accuracy, Accessibility, Security and Refresh
        └── 15.5.6 — Present Insights, Business Actions and Portfolio Documentation
```

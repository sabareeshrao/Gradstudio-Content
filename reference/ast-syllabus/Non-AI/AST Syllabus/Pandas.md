# Pandas — Syllabus

**AST-style hierarchical knowledge tree | Beginner → Advanced**

- **Category:** Data Science & Mathematics
- **Sections:** 16
- **Lessons:** 80
- **Sublessons:** 400
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.
- Treat Pandas as an independent curriculum covering labeled data structures, data cleaning, transformations, analysis, temporal data, performance and practical projects.

## Complete syllabus tree

```text
Pandas
│
├── 01. Pandas Foundations
│
│   ├── Lesson 1.1 — Introduction to Pandas
│   │   ├── 1.1.1 — What Is Pandas?
│   │   ├── 1.1.2 — Tabular and Labeled Data
│   │   ├── 1.1.3 — Pandas and the Python Data Ecosystem
│   │   ├── 1.1.4 — Pandas vs. NumPy
│   │   └── 1.1.5 — Common Data Analysis Workflows
│   │
│   ├── Lesson 1.2 — Installation and Working Environment
│   │   ├── 1.2.1 — Installing Pandas
│   │   ├── 1.2.2 — Importing pandas as pd
│   │   ├── 1.2.3 — Working in Python Scripts
│   │   ├── 1.2.4 — Working in Jupyter Notebooks
│   │   └── 1.2.5 — Checking the Pandas Environment
│   │
│   ├── Lesson 1.3 — Understanding Series
│   │   ├── 1.3.1 — One-Dimensional Labeled Data
│   │   ├── 1.3.2 — Series Values and Index
│   │   ├── 1.3.3 — Creating Series from Lists and Dictionaries
│   │   ├── 1.3.4 — Accessing Series Elements
│   │   └── 1.3.5 — Series Name and Data Type
│   │
│   ├── Lesson 1.4 — Understanding DataFrames
│   │   ├── 1.4.1 — Two-Dimensional Labeled Data
│   │   ├── 1.4.2 — Rows, Columns and Axes
│   │   ├── 1.4.3 — Creating a First DataFrame
│   │   ├── 1.4.4 — Accessing Column Series
│   │   └── 1.4.5 — Series and DataFrame Relationships
│   │
│   └── Lesson 1.5 — Inspecting Datasets
│       ├── 1.5.1 — Viewing Rows with head and tail
│       ├── 1.5.2 — Shape, Size and Column Names
│       ├── 1.5.3 — Using info to Inspect Structure
│       ├── 1.5.4 — Inspecting Data Types with dtypes
│       └── 1.5.5 — Previewing Numerical and Categorical Summaries
│
├── 02. DataFrame Construction, Data Types and Indexes
│
│   ├── Lesson 2.1 — Creating DataFrames
│   │   ├── 2.1.1 — Creating from Dictionaries
│   │   ├── 2.1.2 — Creating from Lists of Records
│   │   ├── 2.1.3 — Creating from NumPy Arrays
│   │   ├── 2.1.4 — Creating from Series and Existing DataFrames
│   │   └── 2.1.5 — Matching Data with Column and Index Labels
│   │
│   ├── Lesson 2.2 — Understanding Pandas Data Types
│   │   ├── 2.2.1 — Integer and Floating-Point Columns
│   │   ├── 2.2.2 — Boolean and String Columns
│   │   ├── 2.2.3 — Object Data Type
│   │   ├── 2.2.4 — Nullable Extension Data Types
│   │   └── 2.2.5 — Datetime and Categorical Data Types
│   │
│   ├── Lesson 2.3 — Type Conversion and Inference
│   │   ├── 2.3.1 — Converting with astype
│   │   ├── 2.3.2 — Parsing Numbers with to_numeric
│   │   ├── 2.3.3 — Converting Dates with to_datetime
│   │   ├── 2.3.4 — Using convert_dtypes and infer_objects
│   │   └── 2.3.5 — Handling Invalid Conversions
│   │
│   ├── Lesson 2.4 — Understanding Index Objects
│   │   ├── 2.4.1 — RangeIndex and Explicit Indexes
│   │   ├── 2.4.2 — Index Labels and Uniqueness
│   │   ├── 2.4.3 — Index Names and Metadata
│   │   ├── 2.4.4 — Duplicate Index Labels
│   │   └── 2.4.5 — Setting and Resetting Indexes
│   │
│   └── Lesson 2.5 — Label Alignment and Arithmetic
│       ├── 2.5.1 — Automatic Alignment of Series
│       ├── 2.5.2 — DataFrame Alignment by Rows and Columns
│       ├── 2.5.3 — Arithmetic with Scalars
│       ├── 2.5.4 — Arithmetic Between Labeled Objects
│       └── 2.5.5 — Handling Unmatched Labels and fill_value
│
├── 03. Indexing, Filtering and Sorting
│
│   ├── Lesson 3.1 — Selecting Columns and Rows
│   │   ├── 3.1.1 — Selecting a Single Column
│   │   ├── 3.1.2 — Selecting Multiple Columns
│   │   ├── 3.1.3 — Selecting Rows with Slicing
│   │   ├── 3.1.4 — Distinguishing Label and Position
│   │   └── 3.1.5 — Understanding Selection Output Types
│   │
│   ├── Lesson 3.2 — Label-Based and Position-Based Indexing
│   │   ├── 3.2.1 — Using loc
│   │   ├── 3.2.2 — Using iloc
│   │   ├── 3.2.3 — Scalar Access with at and iat
│   │   ├── 3.2.4 — Selecting Row and Column Subsets
│   │   └── 3.2.5 — Slice Boundaries and Indexing Errors
│   │
│   ├── Lesson 3.3 — Boolean Filtering
│   │   ├── 3.3.1 — Creating Boolean Conditions
│   │   ├── 3.3.2 — Filtering with Multiple Conditions
│   │   ├── 3.3.3 — Using isin for Membership
│   │   ├── 3.3.4 — Using between for Ranges
│   │   └── 3.3.5 — Handling Missing Values in Masks
│   │
│   ├── Lesson 3.4 — Querying and Conditional Selection
│   │   ├── 3.4.1 — Filtering with query
│   │   ├── 3.4.2 — Using Local Variables in Queries
│   │   ├── 3.4.3 — Conditional Selection with where
│   │   ├── 3.4.4 — Conditional Replacement with mask
│   │   └── 3.4.5 — Choosing Suitable Filtering Methods
│   │
│   └── Lesson 3.5 — Sorting and Ranking
│       ├── 3.5.1 — Sorting Values by One Column
│       ├── 3.5.2 — Sorting by Multiple Columns
│       ├── 3.5.3 — Sorting Index Labels
│       ├── 3.5.4 — Handling Missing Values and Ties in Sorting
│       └── 3.5.5 — Ranking and Selecting Largest or Smallest Values
│
├── 04. Data Import, Export and External Sources
│
│   ├── Lesson 4.1 — CSV and Delimited Text Files
│   │   ├── 4.1.1 — Reading CSV Files with read_csv
│   │   ├── 4.1.2 — Separators, Headers and Column Selection
│   │   ├── 4.1.3 — Controlling Data Types and Date Parsing
│   │   ├── 4.1.4 — Handling Missing and Malformed Records
│   │   └── 4.1.5 — Writing CSV Files with to_csv
│   │
│   ├── Lesson 4.2 — Excel and Spreadsheet Files
│   │   ├── 4.2.1 — Reading Excel Workbooks
│   │   ├── 4.2.2 — Selecting Worksheets and Ranges
│   │   ├── 4.2.3 — Handling Headers and Spreadsheet Types
│   │   ├── 4.2.4 — Writing Excel Files
│   │   └── 4.2.5 — Exporting Multiple DataFrames to Worksheets
│   │
│   ├── Lesson 4.3 — JSON and Semi-Structured Data
│   │   ├── 4.3.1 — Reading JSON Formats
│   │   ├── 4.3.2 — Records and Nested Dictionaries
│   │   ├── 4.3.3 — Flattening Nested Data with json_normalize
│   │   ├── 4.3.4 — Reading JSON Lines
│   │   └── 4.3.5 — Exporting DataFrames as JSON
│   │
│   ├── Lesson 4.4 — Databases and SQL Integration
│   │   ├── 4.4.1 — Connecting to SQL Databases
│   │   ├── 4.4.2 — Reading Tables and Queries
│   │   ├── 4.4.3 — Using Parameterized SQL Queries
│   │   ├── 4.4.4 — Writing DataFrames with to_sql
│   │   └── 4.4.5 — Managing Data Types and Database Connections
│   │
│   └── Lesson 4.5 — Columnar Formats and Other Sources
│       ├── 4.5.1 — Reading and Writing Parquet
│       ├── 4.5.2 — Reading and Writing Feather
│       ├── 4.5.3 — Reading HTML Tables
│       ├── 4.5.4 — Using Clipboard Data
│       └── 4.5.5 — Choosing File Formats and Checking Round-Trip Fidelity
│
├── 05. Data Cleaning and Quality Management
│
│   ├── Lesson 5.1 — Understanding Missing Data
│   │   ├── 5.1.1 — Missing Values and Their Causes
│   │   ├── 5.1.2 — NaN, None, NA and NaT
│   │   ├── 5.1.3 — Detecting Missing Values with isna
│   │   ├── 5.1.4 — Measuring Missingness by Row and Column
│   │   └── 5.1.5 — Deciding How to Handle Missing Data
│   │
│   ├── Lesson 5.2 — Handling Missing Values
│   │   ├── 5.2.1 — Removing Missing Values with dropna
│   │   ├── 5.2.2 — Replacing Values with fillna
│   │   ├── 5.2.3 — Forward and Backward Filling
│   │   ├── 5.2.4 — Interpolating Missing Numerical Values
│   │   └── 5.2.5 — Evaluating Imputation Effects
│   │
│   ├── Lesson 5.3 — Detecting and Removing Duplicates
│   │   ├── 5.3.1 — Identifying Duplicate Rows
│   │   ├── 5.3.2 — Selecting Duplicate Detection Columns
│   │   ├── 5.3.3 — Removing Duplicates with drop_duplicates
│   │   ├── 5.3.4 — Handling Conflicting Duplicate Records
│   │   └── 5.3.5 — Checking Unique Record Identifiers
│   │
│   ├── Lesson 5.4 — Cleaning Invalid and Inconsistent Values
│   │   ├── 5.4.1 — Standardizing Column Names
│   │   ├── 5.4.2 — Replacing Inconsistent Categories
│   │   ├── 5.4.3 — Cleaning Numerical and Text Values
│   │   ├── 5.4.4 — Handling Impossible Values and Outliers
│   │   └── 5.4.5 — Distinguishing Errors from Valid Extremes
│   │
│   └── Lesson 5.5 — Data Validation and Quality Checks
│       ├── 5.5.1 — Checking Expected Data Types
│       ├── 5.5.2 — Validating Value Ranges
│       ├── 5.5.3 — Checking Uniqueness and Required Fields
│       ├── 5.5.4 — Checking Cross-Column Consistency
│       └── 5.5.5 — Recording Data Quality Issues
│
├── 06. Data Transformation and Feature Engineering
│
│   ├── Lesson 6.1 — Adding, Updating and Removing Columns
│   │   ├── 6.1.1 — Creating Derived Columns
│   │   ├── 6.1.2 — Updating Columns with loc
│   │   ├── 6.1.3 — Using assign for New Columns
│   │   ├── 6.1.4 — Renaming Columns and Index Labels
│   │   └── 6.1.5 — Dropping and Reordering Columns
│   │
│   ├── Lesson 6.2 — Elementwise Mapping and Function Application
│   │   ├── 6.2.1 — Mapping Series Values with map
│   │   ├── 6.2.2 — Applying Functions with Series.apply
│   │   ├── 6.2.3 — Applying Functions Across DataFrame Axes
│   │   ├── 6.2.4 — Elementwise DataFrame Mapping
│   │   └── 6.2.5 — Choosing Vectorized Operations over Python Callbacks
│   │
│   ├── Lesson 6.3 — Numerical Feature Transformations
│   │   ├── 6.3.1 — Arithmetic-Based Feature Creation
│   │   ├── 6.3.2 — Scaling and Normalizing Values
│   │   ├── 6.3.3 — Logarithmic Transformations
│   │   ├── 6.3.4 — Percentage and Ratio Calculations
│   │   └── 6.3.5 — Handling Invalid Transformation Inputs
│   │
│   ├── Lesson 6.4 — Conditional Features and Binning
│   │   ├── 6.4.1 — Creating Features from Boolean Conditions
│   │   ├── 6.4.2 — Using Conditional Value Selection
│   │   ├── 6.4.3 — Equal-Width Binning with cut
│   │   ├── 6.4.4 — Quantile Binning with qcut
│   │   └── 6.4.5 — Labeling and Interpreting Bins
│   │
│   └── Lesson 6.5 — Method Chaining and Transformation Pipelines
│       ├── 6.5.1 — Combining DataFrame Operations
│       ├── 6.5.2 — Using pipe for Custom Functions
│       ├── 6.5.3 — Designing Readable Transformation Chains
│       ├── 6.5.4 — Separating Raw and Transformed Data
│       └── 6.5.5 — Testing Intermediate Transformation Outputs
│
├── 07. Text, Categorical and Structured Column Data
│
│   ├── Lesson 7.1 — Text Processing Fundamentals
│   │   ├── 7.1.1 — Using the str Accessor
│   │   ├── 7.1.2 — Changing Case
│   │   ├── 7.1.3 — Trimming Whitespace
│   │   ├── 7.1.4 — Measuring String Length
│   │   └── 7.1.5 — Handling Missing Text Values
│   │
│   ├── Lesson 7.2 — Text Search and Pattern Matching
│   │   ├── 7.2.1 — Finding Text with contains
│   │   ├── 7.2.2 — Matching Prefixes and Suffixes
│   │   ├── 7.2.3 — Using Regular Expressions
│   │   ├── 7.2.4 — Extracting Patterns with extract
│   │   └── 7.2.5 — Replacing Text and Patterns
│   │
│   ├── Lesson 7.3 — Splitting and Combining Text
│   │   ├── 7.3.1 — Splitting Strings into Components
│   │   ├── 7.3.2 — Expanding Split Values into Columns
│   │   ├── 7.3.3 — Concatenating Text with str.cat
│   │   ├── 7.3.4 — Extracting Substrings
│   │   └── 7.3.5 — Standardizing Composite Identifiers
│   │
│   ├── Lesson 7.4 — Categorical Data Management
│   │   ├── 7.4.1 — Creating Categorical Columns
│   │   ├── 7.4.2 — Categories and Integer Codes
│   │   ├── 7.4.3 — Ordered and Unordered Categories
│   │   ├── 7.4.4 — Adding, Renaming and Removing Categories
│   │   └── 7.4.5 — Memory and Semantic Benefits of Categories
│   │
│   └── Lesson 7.5 — Working with Nested and Encoded Values
│       ├── 7.5.1 — Working with Lists in Columns
│       ├── 7.5.2 — Expanding List Elements with explode
│       ├── 7.5.3 — Converting Categorical Values with get_dummies
│       ├── 7.5.4 — Aligning Encoded Columns Across Datasets
│       └── 7.5.5 — Handling Unknown and Missing Categories
│
├── 08. Descriptive Statistics and Exploratory Summaries
│
│   ├── Lesson 8.1 — Numerical Descriptive Statistics
│   │   ├── 8.1.1 — Mean, Median and Mode
│   │   ├── 8.1.2 — Minimum, Maximum and Range
│   │   ├── 8.1.3 — Variance and Standard Deviation
│   │   ├── 8.1.4 — Quantiles and Percentiles
│   │   └── 8.1.5 — Using describe for Numerical Summaries
│   │
│   ├── Lesson 8.2 — Categorical and Frequency Summaries
│   │   ├── 8.2.1 — Counting Values with value_counts
│   │   ├── 8.2.2 — Counting Distinct Values with nunique
│   │   ├── 8.2.3 — Finding Unique Values
│   │   ├── 8.2.4 — Relative Frequencies and Percentages
│   │   └── 8.2.5 — Summarizing Categorical Columns
│   │
│   ├── Lesson 8.3 — Relationships Between Variables
│   │   ├── 8.3.1 — Pairwise Covariance
│   │   ├── 8.3.2 — Pearson Correlation
│   │   ├── 8.3.3 — Spearman and Kendall Correlation
│   │   ├── 8.3.4 — Correlation Matrices and Missing Data
│   │   └── 8.3.5 — Distinguishing Correlation from Causation
│   │
│   ├── Lesson 8.4 — Distributions and Outlier Exploration
│   │   ├── 8.4.1 — Examining Distribution Shape
│   │   ├── 8.4.2 — Quartiles and Interquartile Range
│   │   ├── 8.4.3 — Identifying Potential Outliers
│   │   ├── 8.4.4 — Comparing Numerical Distributions
│   │   └── 8.4.5 — Investigating Skewness and Extreme Values
│   │
│   └── Lesson 8.5 — Skillful Dataset Summarization
│       ├── 8.5.1 — Selecting Numerical and Non-Numerical Columns
│       ├── 8.5.2 — Creating Custom Summaries with agg
│       ├── 8.5.3 — Summarizing Rows and Columns
│       ├── 8.5.4 — Comparing Dataset Segments
│       └── 8.5.5 — Building Reusable Summary Tables
│
├── 09. Grouping, Aggregation and Group Transformations
│
│   ├── Lesson 9.1 — GroupBy Fundamentals
│   │   ├── 9.1.1 — The Split-Apply-Combine Process
│   │   ├── 9.1.2 — Grouping by One Column
│   │   ├── 9.1.3 — Grouping by Multiple Columns
│   │   ├── 9.1.4 — Inspecting Group Membership
│   │   └── 9.1.5 — Handling Missing Group Keys
│   │
│   ├── Lesson 9.2 — Grouped Aggregation
│   │   ├── 9.2.1 — Calculating Group Counts and Totals
│   │   ├── 9.2.2 — Calculating Group Means and Extremes
│   │   ├── 9.2.3 — Applying Multiple Aggregations
│   │   ├── 9.2.4 — Named Aggregations
│   │   └── 9.2.5 — Controlling Group Result Indexes
│   │
│   ├── Lesson 9.3 — Grouped Transformations
│   │   ├── 9.3.1 — Understanding transform
│   │   ├── 9.3.2 — Broadcasting Group Statistics to Original Rows
│   │   ├── 9.3.3 — Calculating Group-Based Differences
│   │   ├── 9.3.4 — Normalizing Within Groups
│   │   └── 9.3.5 — Preserving Original Row Alignment
│   │
│   ├── Lesson 9.4 — Group Filtering and Custom Functions
│   │   ├── 9.4.1 — Filtering Entire Groups
│   │   ├── 9.4.2 — Selecting First and Last Group Rows
│   │   ├── 9.4.3 — Applying Custom Group Functions
│   │   ├── 9.4.4 — Understanding GroupBy.apply Output Shapes
│   │   └── 9.4.5 — Choosing agg, transform, filter or apply
│   │
│   └── Lesson 9.5 — Grouped Ranking and Sequential Calculations
│       ├── 9.5.1 — Ranking Within Groups
│       ├── 9.5.2 — Cumulative Group Calculations
│       ├── 9.5.3 — Group-Based Shifts and Differences
│       ├── 9.5.4 — Calculating Group Contributions
│       └── 9.5.5 — Handling Order and Ties Within Groups
│
├── 10. Combining Datasets and Relational Operations
│
│   ├── Lesson 10.1 — Concatenating DataFrames
│   │   ├── 10.1.1 — Concatenating Rows
│   │   ├── 10.1.2 — Concatenating Columns
│   │   ├── 10.1.3 — Aligning Columns and Indexes
│   │   ├── 10.1.4 — Using ignore_index and keys
│   │   └── 10.1.5 — Handling Repeated Index Labels
│   │
│   ├── Lesson 10.2 — DataFrame Merging Fundamentals
│   │   ├── 10.2.1 — Relational Keys and Matching Rows
│   │   ├── 10.2.2 — Inner Joins
│   │   ├── 10.2.3 — Left and Right Joins
│   │   ├── 10.2.4 — Outer Joins
│   │   └── 10.2.5 — Choosing Join Types
│   │
│   ├── Lesson 10.3 — Advanced Merge Operations
│   │   ├── 10.3.1 — Joining on Multiple Columns
│   │   ├── 10.3.2 — Joining Columns with Different Names
│   │   ├── 10.3.3 — Handling Overlapping Column Names
│   │   ├── 10.3.4 — Cross Joins
│   │   └── 10.3.5 — One-to-One, One-to-Many and Many-to-Many Relationships
│   │
│   ├── Lesson 10.4 — Joining with Indexes and Ordered Keys
│   │   ├── 10.4.1 — Using DataFrame.join
│   │   ├── 10.4.2 — Merging on Index Labels
│   │   ├── 10.4.3 — Combining Ordered Datasets with merge_ordered
│   │   ├── 10.4.4 — Approximate Time Matching with merge_asof
│   │   └── 10.4.5 — Sorting and Matching Prerequisites
│   │
│   └── Lesson 10.5 — Join Quality and Reconciliation
│       ├── 10.5.1 — Validating Merge Cardinality
│       ├── 10.5.2 — Using Merge Indicators
│       ├── 10.5.3 — Finding Unmatched Records
│       ├── 10.5.4 — Preventing Unintended Row Multiplication
│       └── 10.5.5 — Reconciling Record Counts and Totals
│
├── 11. Reshaping, Pivoting and Hierarchical Indexes
│
│   ├── Lesson 11.1 — Wide and Long Data Formats
│   │   ├── 11.1.1 — Understanding Wide and Long Layouts
│   │   ├── 11.1.2 — Identifying Variables and Observations
│   │   ├── 11.1.3 — Reshaping with melt
│   │   ├── 11.1.4 — Reshaping with wide_to_long
│   │   └── 11.1.5 — Choosing Suitable Data Layouts
│   │
│   ├── Lesson 11.2 — Pivoting DataFrames
│   │   ├── 11.2.1 — Using pivot to Reshape Data
│   │   ├── 11.2.2 — Understanding Unique Pivot Keys
│   │   ├── 11.2.3 — Handling Duplicate Combinations
│   │   ├── 11.2.4 — Using pivot_table for Aggregation
│   │   └── 11.2.5 — Adding Marginal Totals and Missing-Value Fill
│   │
│   ├── Lesson 11.3 — Cross-Tabulation and Frequency Tables
│   │   ├── 11.3.1 — Using crosstab
│   │   ├── 11.3.2 — Counting Category Combinations
│   │   ├── 11.3.3 — Normalizing Cross-Tabulations
│   │   ├── 11.3.4 — Adding Row and Column Totals
│   │   └── 11.3.5 — Interpreting Contingency Tables
│   │
│   ├── Lesson 11.4 — MultiIndex Fundamentals
│   │   ├── 11.4.1 — Creating Hierarchical Indexes
│   │   ├── 11.4.2 — Index Levels and Level Names
│   │   ├── 11.4.3 — Selecting Data Across Levels
│   │   ├── 11.4.4 — Reordering and Sorting Levels
│   │   └── 11.4.5 — Resetting and Flattening Hierarchical Indexes
│   │
│   └── Lesson 11.5 — Stacking and Unstacking
│       ├── 11.5.1 — Moving Columns into Index Levels
│       ├── 11.5.2 — Moving Index Levels into Columns
│       ├── 11.5.3 — Reshaping MultiIndex DataFrames
│       ├── 11.5.4 — Handling Missing Combinations
│       └── 11.5.5 — Comparing stack, unstack, melt and pivot
│
├── 12. Date, Time and Calendar Data
│
│   ├── Lesson 12.1 — Datetime Fundamentals
│   │   ├── 12.1.1 — Timestamp and DatetimeIndex
│   │   ├── 12.1.2 — Parsing Date Strings
│   │   ├── 12.1.3 — Specifying Input Date Formats
│   │   ├── 12.1.4 — Extracting Date Components with dt
│   │   └── 12.1.5 — Handling Invalid and Missing Dates
│   │
│   ├── Lesson 12.2 — Time Deltas and Durations
│   │   ├── 12.2.1 — Timedelta Values
│   │   ├── 12.2.2 — Subtracting Timestamps
│   │   ├── 12.2.3 — Adding Time Durations
│   │   ├── 12.2.4 — Converting Duration Units
│   │   └── 12.2.5 — Calculating Elapsed Time
│   │
│   ├── Lesson 12.3 — Periods and Calendar Frequencies
│   │   ├── 12.3.1 — Period and PeriodIndex
│   │   ├── 12.3.2 — Daily, Monthly and Quarterly Periods
│   │   ├── 12.3.3 — Converting Timestamps and Periods
│   │   ├── 12.3.4 — Date Ranges and Frequency Codes
│   │   └── 12.3.5 — Calendar-Based Date Offsets
│   │
│   ├── Lesson 12.4 — Time Zones and Calendar Boundaries
│   │   ├── 12.4.1 — Time Zone Naive and Aware Timestamps
│   │   ├── 12.4.2 — Localizing Time Zones
│   │   ├── 12.4.3 — Converting Between Time Zones
│   │   ├── 12.4.4 — Handling Daylight Saving Transitions
│   │   └── 12.4.5 — Business Days and Custom Calendars
│   │
│   └── Lesson 12.5 — Date-Based Filtering and Indexing
│       ├── 12.5.1 — Creating a DatetimeIndex
│       ├── 12.5.2 — Selecting Dates and Date Ranges
│       ├── 12.5.3 — Partial Date String Indexing
│       ├── 12.5.4 — Filtering by Calendar Components
│       └── 12.5.5 — Sorting and Validating Time Indexes
│
├── 13. Time-Series Analysis and Window Computations
│
│   ├── Lesson 13.1 — Time-Series Foundations
│   │   ├── 13.1.1 — Observations Indexed by Time
│   │   ├── 13.1.2 — Regular and Irregular Time Intervals
│   │   ├── 13.1.3 — Handling Duplicate Timestamps
│   │   ├── 13.1.4 — Detecting Gaps and Missing Periods
│   │   └── 13.1.5 — Preparing Time-Ordered Datasets
│   │
│   ├── Lesson 13.2 — Resampling and Frequency Conversion
│   │   ├── 13.2.1 — Downsampling with resample
│   │   ├── 13.2.2 — Upsampling with resample
│   │   ├── 13.2.3 — Aggregating Resampled Values
│   │   ├── 13.2.4 — Using asfreq for Frequency Conversion
│   │   └── 13.2.5 — Handling Empty Time Bins and Boundaries
│   │
│   ├── Lesson 13.3 — Time Shifts and Change Calculations
│   │   ├── 13.3.1 — Lagging and Leading Values with shift
│   │   ├── 13.3.2 — Comparing Previous Observations
│   │   ├── 13.3.3 — Calculating Differences with diff
│   │   ├── 13.3.4 — Calculating Percentage Change
│   │   └── 13.3.5 — Avoiding Future Information Leakage
│   │
│   ├── Lesson 13.4 — Rolling and Expanding Windows
│   │   ├── 13.4.1 — Fixed-Size Rolling Windows
│   │   ├── 13.4.2 — Time-Based Rolling Windows
│   │   ├── 13.4.3 — Rolling Summary Statistics
│   │   ├── 13.4.4 — Expanding and Cumulative Statistics
│   │   └── 13.4.5 — Minimum Observations and Window Alignment
│   │
│   └── Lesson 13.5 — Exponentially Weighted and Grouped Time Series
│       ├── 13.5.1 — Exponentially Weighted Averages
│       ├── 13.5.2 — Weight Decay and Smoothing
│       ├── 13.5.3 — Grouped Rolling Computations
│       ├── 13.5.4 — Grouped Resampling
│       └── 13.5.5 — Comparing Trend and Smoothing Methods
│
├── 14. Exploratory Data Analysis and Visualization
│
│   ├── Lesson 14.1 — End-to-End Exploratory Data Analysis
│   │   ├── 14.1.1 — Defining Analysis Questions
│   │   ├── 14.1.2 — Inspecting Dataset Structure
│   │   ├── 14.1.3 — Examining Data Quality and Distributions
│   │   ├── 14.1.4 — Investigating Relationships and Groups
│   │   └── 14.1.5 — Communicating Findings and Limitations
│   │
│   ├── Lesson 14.2 — Plotting with Pandas
│   │   ├── 14.2.1 — The DataFrame and Series plot Interface
│   │   ├── 14.2.2 — Line and Bar Charts
│   │   ├── 14.2.3 — Histograms and Box Plots
│   │   ├── 14.2.4 — Scatter Plots
│   │   └── 14.2.5 — Customizing Plot Labels and Legends
│   │
│   ├── Lesson 14.3 — Categorical and Comparative Visual Analysis
│   │   ├── 14.3.1 — Visualizing Category Frequencies
│   │   ├── 14.3.2 — Comparing Grouped Metrics
│   │   ├── 14.3.3 — Visualizing Cross-Tabulations
│   │   ├── 14.3.4 — Displaying Proportions and Rankings
│   │   └── 14.3.5 — Choosing Honest Comparison Scales
│   │
│   ├── Lesson 14.4 — Time-Series and Relationship Visualization
│   │   ├── 14.4.1 — Plotting Time-Indexed Data
│   │   ├── 14.4.2 — Displaying Rolling Trends
│   │   ├── 14.4.3 — Visualizing Missing Time Periods
│   │   ├── 14.4.4 — Visualizing Correlation Matrices
│   │   └── 14.4.5 — Comparing Numerical Relationships
│   │
│   └── Lesson 14.5 — Analytical Reports and Summary Tables
│       ├── 14.5.1 — Creating KPI Summary Tables
│       ├── 14.5.2 — Combining Tables and Charts
│       ├── 14.5.3 — Conditional Formatting with Styler
│       ├── 14.5.4 — Formatting Numerical and Date Values
│       └── 14.5.5 — Exporting Reproducible Analytical Reports
│
├── 15. Performance, Memory and Reliable Pandas Workflows
│
│   ├── Lesson 15.1 — Pandas Memory and Data Representation
│   │   ├── 15.1.1 — Inspecting memory_usage
│   │   ├── 15.1.2 — Understanding Column-Oriented Data
│   │   ├── 15.1.3 — Choosing Efficient Numerical Types
│   │   ├── 15.1.4 — Using Categorical and Nullable Types
│   │   └── 15.1.5 — Evaluating Arrow-Backed Data Representations
│   │
│   ├── Lesson 15.2 — Vectorization and Performance Optimization
│   │   ├── 15.2.1 — Measuring Execution Time
│   │   ├── 15.2.2 — Avoiding Unnecessary Row Iteration
│   │   ├── 15.2.3 — Using Vectorized Expressions
│   │   ├── 15.2.4 — Optimizing GroupBy and Merge Operations
│   │   └── 15.2.5 — Identifying Expensive Copies and Intermediate Results
│   │
│   ├── Lesson 15.3 — Copy-on-Write and Data Mutation
│   │   ├── 15.3.1 — Understanding Shared Data and Copies
│   │   ├── 15.3.2 — Using copy for Explicit Copies
│   │   ├── 15.3.3 — Understanding Copy-on-Write Semantics
│   │   ├── 15.3.4 — Avoiding Chained Assignment
│   │   └── 15.3.5 — Safe DataFrame Updates with loc
│   │
│   ├── Lesson 15.4 — Processing Large Datasets
│   │   ├── 15.4.1 — Reading Selected Columns and Rows
│   │   ├── 15.4.2 — Reading CSV Files in Chunks
│   │   ├── 15.4.3 — Incremental Aggregation
│   │   ├── 15.4.4 — Using Efficient Columnar Storage
│   │   └── 15.4.5 — Recognizing When Out-of-Core Tools Are Needed
│   │
│   └── Lesson 15.5 — Testing and Maintaining Data Workflows
│       ├── 15.5.1 — Validating Input Schemas
│       ├── 15.5.2 — Testing DataFrames with pandas.testing
│       ├── 15.5.3 — Checking Transformation and Join Invariants
│       ├── 15.5.4 — Handling Edge Cases and Exceptions
│       └── 15.5.5 — Documenting Reproducible Data Pipelines
│
└── 16. End-to-End Pandas Projects

    ├── Lesson 16.1 — Project 1: Data Cleaning and Quality Pipeline
    │   ├── 16.1.1 — Loading a Messy Dataset
    │   ├── 16.1.2 — Validating Types and Required Fields
    │   ├── 16.1.3 — Resolving Missing and Duplicate Records
    │   ├── 16.1.4 — Standardizing Text and Categories
    │   └── 16.1.5 — Exporting Clean Data and Quality Findings
    │
    ├── Lesson 16.2 — Project 2: Business Sales Analytics
    │   ├── 16.2.1 — Loading Sales and Product Records
    │   ├── 16.2.2 — Combining Relational Datasets
    │   ├── 16.2.3 — Calculating Sales and Revenue Metrics
    │   ├── 16.2.4 — Analyzing Categories and Regional Performance
    │   └── 16.2.5 — Creating a Business Performance Report
    │
    ├── Lesson 16.3 — Project 3: Customer and Cohort Analysis
    │   ├── 16.3.1 — Preparing Customer and Transaction Data
    │   ├── 16.3.2 — Calculating Recency, Frequency and Value
    │   ├── 16.3.3 — Constructing Customer Segments
    │   ├── 16.3.4 — Creating Acquisition Cohorts and Retention Tables
    │   └── 16.3.5 — Communicating Customer Analysis Findings
    │
    ├── Lesson 16.4 — Project 4: Time-Series Analysis Pipeline
    │   ├── 16.4.1 — Loading Timestamped Observations
    │   ├── 16.4.2 — Cleaning and Aligning Time Indexes
    │   ├── 16.4.3 — Resampling and Calculating Time-Based Metrics
    │   ├── 16.4.4 — Comparing Rolling Trends and Changes
    │   └── 16.4.5 — Exporting a Time-Series Analysis Report
    │
    └── Lesson 16.5 — Capstone: Production-Style Analytical Data Pipeline
        ├── 16.5.1 — Defining Data Sources and Output Requirements
        ├── 16.5.2 — Building Modular Ingestion and Cleaning Functions
        ├── 16.5.3 — Integrating Datasets and Computing Analytical Features
        ├── 16.5.4 — Testing Data Quality and Pipeline Results
        └── 16.5.5 — Exporting and Documenting the Final Analytical Dataset
```

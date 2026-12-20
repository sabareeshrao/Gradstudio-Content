# Data Science — Syllabus

**AST-style hierarchical knowledge tree | Beginner → Advanced**

- **Category:** Data Science & Mathematics
- **Sections:** 24
- **Lessons:** 120
- **Sublessons:** 600
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.
- Treat Data Science as an independent, Python-centered curriculum covering the entire data science lifecycle with mathematics, statistics, modeling, evaluation, responsible AI, engineering and MLOps.

## Complete syllabus tree

```text
Data Science
│
├── 01. Data Science Foundations
│
│   ├── Lesson 1.1 — Introduction to Data Science
│   │   ├── 1.1.1 — What Is Data Science?
│   │   ├── 1.1.2 — Data Science vs. Analytics and Engineering
│   │   ├── 1.1.3 — Descriptive, Predictive and Prescriptive Tasks
│   │   ├── 1.1.4 — Roles in a Data Science Team
│   │   └── 1.1.5 — Real-World Data Science Applications
│   │
│   ├── Lesson 1.2 — Data Science Lifecycle
│   │   ├── 1.2.1 — Problem Definition
│   │   ├── 1.2.2 — Data Acquisition and Preparation
│   │   ├── 1.2.3 — Exploratory Analysis
│   │   ├── 1.2.4 — Model Building and Evaluation
│   │   └── 1.2.5 — Deployment and Monitoring
│   │
│   ├── Lesson 1.3 — Problem Framing and Success Metrics
│   │   ├── 1.3.1 — Business and Research Questions
│   │   ├── 1.3.2 — Defining Prediction Targets
│   │   ├── 1.3.3 — Choosing Units of Analysis
│   │   ├── 1.3.4 — Baseline and Success Criteria
│   │   └── 1.3.5 — Identifying Constraints and Risks
│   │
│   ├── Lesson 1.4 — Data Concepts and Measurement
│   │   ├── 1.4.1 — Structured and Unstructured Data
│   │   ├── 1.4.2 — Categorical and Numerical Variables
│   │   ├── 1.4.3 — Measurement Scales
│   │   ├── 1.4.4 — Observations, Features and Targets
│   │   └── 1.4.5 — Data Quality and Representativeness
│   │
│   └── Lesson 1.5 — Data Science Tooling and Environments
│       ├── 1.5.1 — Python and SQL Ecosystem
│       ├── 1.5.2 — Notebooks and Interactive Analysis
│       ├── 1.5.3 — Package and Environment Management
│       ├── 1.5.4 — File and Project Organization
│       └── 1.5.5 — Reproducible Experiment Workflows
│
├── 02. Python Programming for Data Science
│
│   ├── Lesson 2.1 — Python Programming Foundations
│   │   ├── 2.1.1 — Variables and Data Types
│   │   ├── 2.1.2 — Lists, Tuples and Dictionaries
│   │   ├── 2.1.3 — Operators and Expressions
│   │   ├── 2.1.4 — Conditionals and Loops
│   │   └── 2.1.5 — Functions and Modules
│   │
│   ├── Lesson 2.2 — Scientific Python Foundations
│   │   ├── 2.2.1 — NumPy Arrays
│   │   ├── 2.2.2 — Array Shapes and Indexing
│   │   ├── 2.2.3 — Vectorized Operations
│   │   ├── 2.2.4 — Broadcasting
│   │   └── 2.2.5 — Numerical Aggregation
│   │
│   ├── Lesson 2.3 — Pandas Fundamentals
│   │   ├── 2.3.1 — Series and DataFrames
│   │   ├── 2.3.2 — Reading and Inspecting Data
│   │   ├── 2.3.3 — Selecting and Filtering Data
│   │   ├── 2.3.4 — Sorting and Column Transformations
│   │   └── 2.3.5 — Grouping and Aggregating Data
│   │
│   ├── Lesson 2.4 — Python Data Integration
│   │   ├── 2.4.1 — Joining DataFrames
│   │   ├── 2.4.2 — Concatenating and Reshaping Data
│   │   ├── 2.4.3 — Working with Dates and Times
│   │   ├── 2.4.4 — Reading and Writing File Formats
│   │   └── 2.4.5 — Validating DataFrame Operations
│   │
│   └── Lesson 2.5 — Reusable Data Science Code
│       ├── 2.5.1 — Functions for Data Processing
│       ├── 2.5.2 — Exception Handling
│       ├── 2.5.3 — Configuration and Logging
│       ├── 2.5.4 — Testing Analysis Functions
│       └── 2.5.5 — Organizing Notebooks and Scripts
│
├── 03. Mathematics for Data Science
│
│   ├── Lesson 3.1 — Algebra and Functions
│   │   ├── 3.1.1 — Variables and Expressions
│   │   ├── 3.1.2 — Linear and Nonlinear Functions
│   │   ├── 3.1.3 — Exponential and Logarithmic Functions
│   │   ├── 3.1.4 — Function Composition
│   │   └── 3.1.5 — Interpreting Graphs and Rates of Change
│   │
│   ├── Lesson 3.2 — Vectors and Matrices
│   │   ├── 3.2.1 — Scalars and Vectors
│   │   ├── 3.2.2 — Matrix Shapes and Operations
│   │   ├── 3.2.3 — Dot Products and Matrix Multiplication
│   │   ├── 3.2.4 — Vector Norms and Distances
│   │   └── 3.2.5 — Linear Transformations
│   │
│   ├── Lesson 3.3 — Linear Algebra for Modeling
│   │   ├── 3.3.1 — Linear Systems
│   │   ├── 3.3.2 — Rank and Linear Independence
│   │   ├── 3.3.3 — Orthogonal Projections
│   │   ├── 3.3.4 — Eigenvalues and Eigenvectors
│   │   └── 3.3.5 — Singular Value Decomposition
│   │
│   ├── Lesson 3.4 — Calculus for Modeling
│   │   ├── 3.4.1 — Limits and Derivatives
│   │   ├── 3.4.2 — Partial Derivatives
│   │   ├── 3.4.3 — Gradients and Directional Change
│   │   ├── 3.4.4 — Chain Rule
│   │   └── 3.4.5 — Integration and Accumulated Quantities
│   │
│   └── Lesson 3.5 — Optimization Fundamentals
│       ├── 3.5.1 — Objective and Loss Functions
│       ├── 3.5.2 — Local and Global Optima
│       ├── 3.5.3 — Gradient Descent
│       ├── 3.5.4 — Learning Rates and Convergence
│       └── 3.5.5 — Constraints and Regularization Concepts
│
├── 04. Probability and Statistics for Data Science
│
│   ├── Lesson 4.1 — Probability Fundamentals
│   │   ├── 4.1.1 — Sample Spaces and Events
│   │   ├── 4.1.2 — Probability Rules
│   │   ├── 4.1.3 — Conditional Probability
│   │   ├── 4.1.4 — Independence
│   │   └── 4.1.5 — Bayes' Theorem
│   │
│   ├── Lesson 4.2 — Random Variables and Distributions
│   │   ├── 4.2.1 — Discrete and Continuous Variables
│   │   ├── 4.2.2 — PMF, PDF and CDF
│   │   ├── 4.2.3 — Expected Value and Variance
│   │   ├── 4.2.4 — Common Probability Distributions
│   │   └── 4.2.5 — Joint and Conditional Distributions
│   │
│   ├── Lesson 4.3 — Descriptive Statistics
│   │   ├── 4.3.1 — Mean, Median and Mode
│   │   ├── 4.3.2 — Variance and Standard Deviation
│   │   ├── 4.3.3 — Quantiles and Percentiles
│   │   ├── 4.3.4 — Covariance and Correlation
│   │   └── 4.3.5 — Robust Summaries and Outliers
│   │
│   ├── Lesson 4.4 — Sampling and Statistical Inference
│   │   ├── 4.4.1 — Population and Sample
│   │   ├── 4.4.2 — Sampling Distributions
│   │   ├── 4.4.3 — Law of Large Numbers and Central Limit Theorem
│   │   ├── 4.4.4 — Standard Error and Confidence Intervals
│   │   └── 4.4.5 — Statistical Estimation
│   │
│   └── Lesson 4.5 — Hypothesis Testing and Experimentation
│       ├── 4.5.1 — Null and Alternative Hypotheses
│       ├── 4.5.2 — P-Values and Significance
│       ├── 4.5.3 — Type I and Type II Errors
│       ├── 4.5.4 — Effect Size and Statistical Power
│       └── 4.5.5 — Experiment Design Fundamentals
│
├── 05. Data Acquisition and SQL
│
│   ├── Lesson 5.1 — Data Sources and Collection
│   │   ├── 5.1.1 — Relational Databases
│   │   ├── 5.1.2 — APIs and External Datasets
│   │   ├── 5.1.3 — Files and Object Storage
│   │   ├── 5.1.4 — Event Logs and Sensor Data
│   │   └── 5.1.5 — Sampling and Collection Plans
│   │
│   ├── Lesson 5.2 — SQL Query Fundamentals
│   │   ├── 5.2.1 — SELECT and WHERE
│   │   ├── 5.2.2 — Sorting and Distinct Values
│   │   ├── 5.2.3 — Data Types and NULL Handling
│   │   ├── 5.2.4 — String and Date Functions
│   │   └── 5.2.5 — CASE Expressions
│   │
│   ├── Lesson 5.3 — SQL Joins and Aggregations
│   │   ├── 5.3.1 — Inner and Outer Joins
│   │   ├── 5.3.2 — Join Cardinality
│   │   ├── 5.3.3 — GROUP BY and HAVING
│   │   ├── 5.3.4 — Set Operations
│   │   └── 5.3.5 — Conditional Aggregations
│   │
│   ├── Lesson 5.4 — Advanced Analytical SQL
│   │   ├── 5.4.1 — Subqueries and CTEs
│   │   ├── 5.4.2 — Window Functions
│   │   ├── 5.4.3 — Running Totals and Moving Averages
│   │   ├── 5.4.4 — Time-Based Aggregation
│   │   └── 5.4.5 — Cohort and Ranking Queries
│   │
│   └── Lesson 5.5 — Building Reproducible Datasets
│       ├── 5.5.1 — Source-to-Target Mapping
│       ├── 5.5.2 — Dataset Snapshots
│       ├── 5.5.3 — Defining Extraction Boundaries
│       ├── 5.5.4 — Data Versioning and Metadata
│       └── 5.5.5 — Validating Extracted Records
│
├── 06. Data Cleaning and Preparation
│
│   ├── Lesson 6.1 — Data Profiling and Validation
│   │   ├── 6.1.1 — Schema and Data Type Inspection
│   │   ├── 6.1.2 — Missing Value Patterns
│   │   ├── 6.1.3 — Value Distributions and Cardinality
│   │   ├── 6.1.4 — Range and Format Validation
│   │   └── 6.1.5 — Documenting Data Quality Issues
│   │
│   ├── Lesson 6.2 — Missing Data and Imputation
│   │   ├── 6.2.1 — Missingness Mechanisms
│   │   ├── 6.2.2 — Dropping Missing Observations
│   │   ├── 6.2.3 — Mean, Median and Mode Imputation
│   │   ├── 6.2.4 — Model-Based Imputation Concepts
│   │   └── 6.2.5 — Avoiding Imputation Leakage
│   │
│   ├── Lesson 6.3 — Duplicate and Inconsistent Data
│   │   ├── 6.3.1 — Exact Duplicate Detection
│   │   ├── 6.3.2 — Key-Based Deduplication
│   │   ├── 6.3.3 — Resolving Conflicting Records
│   │   ├── 6.3.4 — Standardizing Units and Categories
│   │   └── 6.3.5 — Entity Matching Concepts
│   │
│   ├── Lesson 6.4 — Outliers and Data Transformations
│   │   ├── 6.4.1 — IQR and Z-Score Diagnostics
│   │   ├── 6.4.2 — Robust Statistics
│   │   ├── 6.4.3 — Log and Power Transformations
│   │   ├── 6.4.4 — Handling Skewed Data
│   │   └── 6.4.5 — Evaluating Outlier Treatment
│   │
│   └── Lesson 6.5 — Data Integration and Preparation Pipelines
│       ├── 6.5.1 — Joining Heterogeneous Sources
│       ├── 6.5.2 — Reshaping Nested and Wide Data
│       ├── 6.5.3 — Schema Validation and Reconciliation
│       ├── 6.5.4 — Reusable Preprocessing Functions
│       └── 6.5.5 — Separating Raw and Processed Data
│
├── 07. Exploratory Data Analysis and Visualization
│
│   ├── Lesson 7.1 — Exploratory Analysis Workflow
│   │   ├── 7.1.1 — Defining Exploration Questions
│   │   ├── 7.1.2 — Univariate, Bivariate and Multivariate Analysis
│   │   ├── 7.1.3 — Inspecting Distributions
│   │   ├── 7.1.4 — Exploring Relationships
│   │   └── 7.1.5 — Documenting Findings and Hypotheses
│   │
│   ├── Lesson 7.2 — Univariate Data Exploration
│   │   ├── 7.2.1 — Frequency Tables
│   │   ├── 7.2.2 — Histograms and Density Plots
│   │   ├── 7.2.3 — Box Plots
│   │   ├── 7.2.4 — Percentiles and Tail Behavior
│   │   └── 7.2.5 — Comparing Variable Distributions
│   │
│   ├── Lesson 7.3 — Bivariate and Multivariate Exploration
│   │   ├── 7.3.1 — Scatterplots and Correlations
│   │   ├── 7.3.2 — Grouped Comparisons
│   │   ├── 7.3.3 — Contingency Tables
│   │   ├── 7.3.4 — Multivariate Visualizations
│   │   └── 7.3.5 — Detecting Confounding and Interactions
│   │
│   ├── Lesson 7.4 — Visualization with Python
│   │   ├── 7.4.1 — Matplotlib Figure and Axes
│   │   ├── 7.4.2 — Seaborn Statistical Plots
│   │   ├── 7.4.3 — Chart Selection and Encodings
│   │   ├── 7.4.4 — Faceting and Small Multiples
│   │   └── 7.4.5 — Visualizing Uncertainty
│   │
│   └── Lesson 7.5 — Communicating Exploratory Findings
│       ├── 7.5.1 — Distinguishing Evidence and Hypotheses
│       ├── 7.5.2 — Avoiding Misleading Charts
│       ├── 7.5.3 — Summarizing Data Quality
│       ├── 7.5.4 — Reporting Limitations
│       └── 7.5.5 — Creating Reproducible EDA Reports
│
├── 08. Statistical Analysis and Experimentation
│
│   ├── Lesson 8.1 — Statistical Estimation
│   │   ├── 8.1.1 — Point Estimates
│   │   ├── 8.1.2 — Estimator Bias and Variance
│   │   ├── 8.1.3 — Maximum Likelihood Concepts
│   │   ├── 8.1.4 — Confidence Interval Construction
│   │   └── 8.1.5 — Interpretation of Uncertainty
│   │
│   ├── Lesson 8.2 — Statistical Hypothesis Tests
│   │   ├── 8.2.1 — Mean Comparison Tests
│   │   ├── 8.2.2 — Proportion Tests
│   │   ├── 8.2.3 — Chi-Square Tests
│   │   ├── 8.2.4 — ANOVA Fundamentals
│   │   └── 8.2.5 — Nonparametric Test Selection
│   │
│   ├── Lesson 8.3 — Correlation and Statistical Regression
│   │   ├── 8.3.1 — Pearson and Rank Correlation
│   │   ├── 8.3.2 — Linear Regression Coefficients
│   │   ├── 8.3.3 — Residuals and Model Assumptions
│   │   ├── 8.3.4 — Confidence and Prediction Intervals
│   │   └── 8.3.5 — Correlation vs. Causation
│   │
│   ├── Lesson 8.4 — A/B Testing
│   │   ├── 8.4.1 — Randomization and Control Groups
│   │   ├── 8.4.2 — Primary Metrics and Guardrails
│   │   ├── 8.4.3 — Sample Size and Minimum Detectable Effect
│   │   ├── 8.4.4 — Analyzing Experiment Results
│   │   └── 8.4.5 — Multiple Testing and Stopping Bias
│   │
│   └── Lesson 8.5 — Causal Analysis Fundamentals
│       ├── 8.5.1 — Confounders and Counterfactuals
│       ├── 8.5.2 — Causal Diagrams
│       ├── 8.5.3 — Treatment Effect Estimation
│       ├── 8.5.4 — Matching and Difference-in-Differences Concepts
│       └── 8.5.5 — Limits of Observational Inference
│
├── 09. Machine Learning Foundations
│
│   ├── Lesson 9.1 — Introduction to Machine Learning
│   │   ├── 9.1.1 — Learning from Data
│   │   ├── 9.1.2 — Supervised Learning
│   │   ├── 9.1.3 — Unsupervised Learning
│   │   ├── 9.1.4 — Semi-Supervised Learning
│   │   └── 9.1.5 — Reinforcement Learning Overview
│   │
│   ├── Lesson 9.2 — Training and Generalization
│   │   ├── 9.2.1 — Features, Labels and Predictions
│   │   ├── 9.2.2 — Model Parameters and Hyperparameters
│   │   ├── 9.2.3 — Training, Validation and Test Sets
│   │   ├── 9.2.4 — Generalization and Distribution Shift
│   │   └── 9.2.5 — Avoiding Data Leakage
│   │
│   ├── Lesson 9.3 — Loss Functions and Learning
│   │   ├── 9.3.1 — Regression and Classification Losses
│   │   ├── 9.3.2 — Empirical Risk Minimization
│   │   ├── 9.3.3 — Optimization During Training
│   │   ├── 9.3.4 — Bias-Variance Trade-Off
│   │   └── 9.3.5 — Underfitting and Overfitting
│   │
│   ├── Lesson 9.4 — Modeling Workflows with Scikit-Learn
│   │   ├── 9.4.1 — Estimator Interface
│   │   ├── 9.4.2 — fit, predict and transform
│   │   ├── 9.4.3 — Preprocessing Transformers
│   │   ├── 9.4.4 — Pipeline and ColumnTransformer
│   │   └── 9.4.5 — Training a Baseline Model
│   │
│   └── Lesson 9.5 — Choosing a Modeling Approach
│       ├── 9.5.1 — Task and Data Characteristics
│       ├── 9.5.2 — Interpretability Requirements
│       ├── 9.5.3 — Accuracy and Resource Trade-Offs
│       ├── 9.5.4 — Baseline Comparisons
│       └── 9.5.5 — Selecting Models and Evaluation Protocols
│
├── 10. Feature Engineering and Selection
│
│   ├── Lesson 10.1 — Numerical Feature Engineering
│   │   ├── 10.1.1 — Scaling and Standardization
│   │   ├── 10.1.2 — Min-Max and Robust Scaling
│   │   ├── 10.1.3 — Log and Power Transformations
│   │   ├── 10.1.4 — Binning and Discretization
│   │   └── 10.1.5 — Derived Numerical Features
│   │
│   ├── Lesson 10.2 — Categorical Feature Engineering
│   │   ├── 10.2.1 — One-Hot Encoding
│   │   ├── 10.2.2 — Ordinal Encoding
│   │   ├── 10.2.3 — Frequency Encoding
│   │   ├── 10.2.4 — Target Encoding and Leakage Risks
│   │   └── 10.2.5 — High-Cardinality Features
│   │
│   ├── Lesson 10.3 — Date, Time and Domain Features
│   │   ├── 10.3.1 — Calendar Components
│   │   ├── 10.3.2 — Cyclical Encoding
│   │   ├── 10.3.3 — Lagged and Rolling Features
│   │   ├── 10.3.4 — Domain-Specific Ratios
│   │   └── 10.3.5 — Point-in-Time Feature Correctness
│   │
│   ├── Lesson 10.4 — Feature Selection
│   │   ├── 10.4.1 — Filter Methods
│   │   ├── 10.4.2 — Wrapper Methods
│   │   ├── 10.4.3 — Embedded Methods
│   │   ├── 10.4.4 — Multicollinearity and Redundancy
│   │   └── 10.4.5 — Validating Feature Selection
│   │
│   └── Lesson 10.5 — Dimensionality Reduction and Preprocessing Pipelines
│       ├── 10.5.1 — Principal Component Analysis
│       ├── 10.5.2 — Explained Variance
│       ├── 10.5.3 — Nonlinear Embedding Concepts
│       ├── 10.5.4 — Fitting Preprocessing on Training Data
│       └── 10.5.5 — Consistent Training and Inference Transformations
│
├── 11. Supervised Learning: Regression
│
│   ├── Lesson 11.1 — Linear Regression
│   │   ├── 11.1.1 — Linear Prediction Function
│   │   ├── 11.1.2 — Least Squares Objective
│   │   ├── 11.1.3 — Coefficient Estimation
│   │   ├── 11.1.4 — Residual Analysis
│   │   └── 11.1.5 — Interpreting Predictions
│   │
│   ├── Lesson 11.2 — Multiple and Polynomial Regression
│   │   ├── 11.2.1 — Multiple Features
│   │   ├── 11.2.2 — Interaction Terms
│   │   ├── 11.2.3 — Polynomial Features
│   │   ├── 11.2.4 — Model Complexity
│   │   └── 11.2.5 — Regression Assumption Checks
│   │
│   ├── Lesson 11.3 — Regularized Regression
│   │   ├── 11.3.1 — Ridge Regression
│   │   ├── 11.3.2 — Lasso Regression
│   │   ├── 11.3.3 — Elastic Net
│   │   ├── 11.3.4 — Regularization Strength
│   │   └── 11.3.5 — Coefficient Shrinkage
│   │
│   ├── Lesson 11.4 — Tree-Based Regression
│   │   ├── 11.4.1 — Decision Tree Regression
│   │   ├── 11.4.2 — Split Criteria
│   │   ├── 11.4.3 — Random Forest Regression
│   │   ├── 11.4.4 — Gradient Boosting Regression
│   │   └── 11.4.5 — Comparing Nonlinear Models
│   │
│   └── Lesson 11.5 — Regression Evaluation and Diagnostics
│       ├── 11.5.1 — MAE, MSE and RMSE
│       ├── 11.5.2 — R-Squared and Adjusted R-Squared
│       ├── 11.5.3 — Residual and Error Analysis
│       ├── 11.5.4 — Prediction Intervals
│       └── 11.5.5 — Evaluating Out-of-Sample Performance
│
├── 12. Supervised Learning: Classification
│
│   ├── Lesson 12.1 — Logistic Regression
│   │   ├── 12.1.1 — Binary Classification
│   │   ├── 12.1.2 — Sigmoid and Log-Odds
│   │   ├── 12.1.3 — Logistic Loss
│   │   ├── 12.1.4 — Decision Thresholds
│   │   └── 12.1.5 — Multiclass Logistic Regression
│   │
│   ├── Lesson 12.2 — Nearest Neighbors and Naive Bayes
│   │   ├── 12.2.1 — Distance-Based Classification
│   │   ├── 12.2.2 — K-Nearest Neighbors
│   │   ├── 12.2.3 — Choosing K and Scaling Features
│   │   ├── 12.2.4 — Conditional Independence Assumption
│   │   └── 12.2.5 — Naive Bayes Classification
│   │
│   ├── Lesson 12.3 — Decision Trees and Random Forests
│   │   ├── 12.3.1 — Tree Nodes and Splits
│   │   ├── 12.3.2 — Gini Impurity and Entropy
│   │   ├── 12.3.3 — Tree Depth and Pruning
│   │   ├── 12.3.4 — Bagging and Random Forests
│   │   └── 12.3.5 — Feature Importance Concepts
│   │
│   ├── Lesson 12.4 — Support Vector Machines
│   │   ├── 12.4.1 — Decision Boundaries
│   │   ├── 12.4.2 — Maximum Margin
│   │   ├── 12.4.3 — Support Vectors
│   │   ├── 12.4.4 — Kernel Methods
│   │   └── 12.4.5 — Regularization and Kernel Parameters
│   │
│   └── Lesson 12.5 — Classification Evaluation
│       ├── 12.5.1 — Confusion Matrix
│       ├── 12.5.2 — Precision, Recall and F1
│       ├── 12.5.3 — ROC and Precision-Recall Curves
│       ├── 12.5.4 — Probability Calibration
│       └── 12.5.5 — Cost-Sensitive Threshold Selection
│
├── 13. Ensemble Learning and Model Optimization
│
│   ├── Lesson 13.1 — Ensemble Learning Fundamentals
│   │   ├── 13.1.1 — Combining Multiple Models
│   │   ├── 13.1.2 — Bias and Variance Effects
│   │   ├── 13.1.3 — Voting and Averaging
│   │   ├── 13.1.4 — Bagging Principles
│   │   └── 13.1.5 — Limits of Ensemble Diversity
│   │
│   ├── Lesson 13.2 — Boosting Algorithms
│   │   ├── 13.2.1 — Sequential Error Correction
│   │   ├── 13.2.2 — AdaBoost Fundamentals
│   │   ├── 13.2.3 — Gradient Boosting
│   │   ├── 13.2.4 — Shrinkage and Learning Rate
│   │   └── 13.2.5 — Boosting Overfitting Controls
│   │
│   ├── Lesson 13.3 — Modern Tree Boosting Libraries
│   │   ├── 13.3.1 — XGBoost Concepts
│   │   ├── 13.3.2 — LightGBM Concepts
│   │   ├── 13.3.3 — CatBoost Concepts
│   │   ├── 13.3.4 — Handling Missing and Categorical Values
│   │   └── 13.3.5 — Comparing Boosting Trade-Offs
│   │
│   ├── Lesson 13.4 — Hyperparameter Tuning
│   │   ├── 13.4.1 — Parameters vs. Hyperparameters
│   │   ├── 13.4.2 — Grid Search
│   │   ├── 13.4.3 — Random Search
│   │   ├── 13.4.4 — Bayesian Optimization Concepts
│   │   └── 13.4.5 — Nested Cross-Validation
│   │
│   └── Lesson 13.5 — Model Selection and Imbalanced Learning
│       ├── 13.5.1 — Class Imbalance and Metric Selection
│       ├── 13.5.2 — Class Weights
│       ├── 13.5.3 — Oversampling and Undersampling
│       ├── 13.5.4 — Stacking with Out-of-Fold Predictions
│       └── 13.5.5 — Evaluating Model Trade-Offs
│
├── 14. Unsupervised Learning and Pattern Discovery
│
│   ├── Lesson 14.1 — Clustering Foundations
│   │   ├── 14.1.1 — Similarity and Distance Metrics
│   │   ├── 14.1.2 — Clustering Objectives
│   │   ├── 14.1.3 — Scaling and Feature Representation
│   │   ├── 14.1.4 — Cluster Structure Assumptions
│   │   └── 14.1.5 — Clustering Use Cases
│   │
│   ├── Lesson 14.2 — Centroid-Based and Hierarchical Clustering
│   │   ├── 14.2.1 — K-Means Algorithm
│   │   ├── 14.2.2 — Choosing the Number of Clusters
│   │   ├── 14.2.3 — K-Means Initialization
│   │   ├── 14.2.4 — Hierarchical Clustering
│   │   └── 14.2.5 — Dendrogram Interpretation
│   │
│   ├── Lesson 14.3 — Density-Based and Probabilistic Clustering
│   │   ├── 14.3.1 — DBSCAN
│   │   ├── 14.3.2 — Core, Border and Noise Points
│   │   ├── 14.3.3 — Density Parameter Selection
│   │   ├── 14.3.4 — Gaussian Mixture Models
│   │   └── 14.3.5 — Expectation-Maximization Concepts
│   │
│   ├── Lesson 14.4 — Dimensionality Reduction for Exploration
│   │   ├── 14.4.1 — PCA Geometry
│   │   ├── 14.4.2 — t-SNE Concepts
│   │   ├── 14.4.3 — UMAP Concepts
│   │   ├── 14.4.4 — Visualization and Embedding Distortion
│   │   └── 14.4.5 — Interpreting Low-Dimensional Representations
│   │
│   └── Lesson 14.5 — Anomaly Detection and Association Rules
│       ├── 14.5.1 — Statistical Outlier Detection
│       ├── 14.5.2 — Isolation Forest
│       ├── 14.5.3 — Local Outlier Factor
│       ├── 14.5.4 — Association Rules and Frequent Itemsets
│       └── 14.5.5 — Evaluating Unsupervised Findings
│
├── 15. Time-Series Data Science
│
│   ├── Lesson 15.1 — Time-Series Foundations
│   │   ├── 15.1.1 — Time Index and Frequency
│   │   ├── 15.1.2 — Trend, Seasonality and Cycles
│   │   ├── 15.1.3 — Stationarity
│   │   ├── 15.1.4 — Autocorrelation
│   │   └── 15.1.5 — Time-Series Exploration
│   │
│   ├── Lesson 15.2 — Forecasting Baselines and Smoothing
│   │   ├── 15.2.1 — Naive Forecasts
│   │   ├── 15.2.2 — Seasonal Naive Forecasts
│   │   ├── 15.2.3 — Moving Averages
│   │   ├── 15.2.4 — Exponential Smoothing
│   │   └── 15.2.5 — Forecast Baseline Selection
│   │
│   ├── Lesson 15.3 — Statistical Time-Series Models
│   │   ├── 15.3.1 — Autoregressive Models
│   │   ├── 15.3.2 — Moving Average Models
│   │   ├── 15.3.3 — ARIMA
│   │   ├── 15.3.4 — Seasonal ARIMA
│   │   └── 15.3.5 — Residual Diagnostics
│   │
│   ├── Lesson 15.4 — Machine Learning for Forecasting
│   │   ├── 15.4.1 — Lag Features
│   │   ├── 15.4.2 — Rolling Statistics
│   │   ├── 15.4.3 — Calendar and Exogenous Features
│   │   ├── 15.4.4 — Direct and Recursive Forecasting
│   │   └── 15.4.5 — Temporal Leakage Prevention
│   │
│   └── Lesson 15.5 — Forecast Evaluation and Deployment
│       ├── 15.5.1 — Rolling-Origin Validation
│       ├── 15.5.2 — Forecast Error Metrics
│       ├── 15.5.3 — Prediction Intervals
│       ├── 15.5.4 — Hierarchical Forecasting Concepts
│       └── 15.5.5 — Forecast Monitoring and Updating
│
├── 16. Natural Language Processing for Data Science
│
│   ├── Lesson 16.1 — Text Data Foundations
│   │   ├── 16.1.1 — Documents and Corpora
│   │   ├── 16.1.2 — Tokenization
│   │   ├── 16.1.3 — Text Normalization
│   │   ├── 16.1.4 — Stop Words and Stemming Concepts
│   │   └── 16.1.5 — Text Data Quality
│   │
│   ├── Lesson 16.2 — Text Feature Representation
│   │   ├── 16.2.1 — Bag of Words
│   │   ├── 16.2.2 — N-Grams
│   │   ├── 16.2.3 — TF-IDF
│   │   ├── 16.2.4 — Word and Document Embeddings
│   │   └── 16.2.5 — Sparse vs. Dense Representations
│   │
│   ├── Lesson 16.3 — Text Classification and Sentiment Analysis
│   │   ├── 16.3.1 — Labeling Text Data
│   │   ├── 16.3.2 — Baseline Text Classifiers
│   │   ├── 16.3.3 — Sentiment and Topic Classification
│   │   ├── 16.3.4 — Evaluation with Precision and Recall
│   │   └── 16.3.5 — Handling Imbalanced Text Labels
│   │
│   ├── Lesson 16.4 — Text Exploration and Topic Modeling
│   │   ├── 16.4.1 — Term Frequency Analysis
│   │   ├── 16.4.2 — Co-Occurrence Patterns
│   │   ├── 16.4.3 — Latent Topic Models
│   │   ├── 16.4.4 — Embedding-Based Clustering
│   │   └── 16.4.5 — Validating Topic Interpretations
│   │
│   └── Lesson 16.5 — Modern Language Model Workflows
│       ├── 16.5.1 — Transformer Concepts
│       ├── 16.5.2 — Pretrained Language Models
│       ├── 16.5.3 — Embedding-Based Semantic Search
│       ├── 16.5.4 — Prompt-Based Text Analysis
│       └── 16.5.5 — Evaluating Language Model Outputs
│
├── 17. Deep Learning and Multimodal Data Science
│
│   ├── Lesson 17.1 — Neural Network Fundamentals
│   │   ├── 17.1.1 — Neurons and Weighted Sums
│   │   ├── 17.1.2 — Activation Functions
│   │   ├── 17.1.3 — Layers and Forward Propagation
│   │   ├── 17.1.4 — Loss and Backpropagation
│   │   └── 17.1.5 — Gradient-Based Training
│   │
│   ├── Lesson 17.2 — Training Deep Learning Models
│   │   ├── 17.2.1 — Batches and Epochs
│   │   ├── 17.2.2 — Optimizers
│   │   ├── 17.2.3 — Regularization and Dropout
│   │   ├── 17.2.4 — Validation and Early Stopping
│   │   └── 17.2.5 — Training Diagnostics
│   │
│   ├── Lesson 17.3 — Image Data and Computer Vision
│   │   ├── 17.3.1 — Image Pixels and Channels
│   │   ├── 17.3.2 — Image Resizing and Normalization
│   │   ├── 17.3.3 — Convolutional Neural Networks
│   │   ├── 17.3.4 — Image Classification and Transfer Learning
│   │   └── 17.3.5 — Evaluating Vision Models
│   │
│   ├── Lesson 17.4 — Sequence and Multimodal Modeling
│   │   ├── 17.4.1 — Sequential Data Representations
│   │   ├── 17.4.2 — Recurrent Network Concepts
│   │   ├── 17.4.3 — Attention and Transformers
│   │   ├── 17.4.4 — Combining Text, Image and Tabular Features
│   │   └── 17.4.5 — Modality-Specific Evaluation
│   │
│   └── Lesson 17.5 — Practical Deep Learning Workflows
│       ├── 17.5.1 — Dataset and Data Loader Concepts
│       ├── 17.5.2 — Training on CPU and GPU
│       ├── 17.5.3 — Using Pretrained Models
│       ├── 17.5.4 — Model Saving and Inference
│       └── 17.5.5 — Choosing Deep Learning vs. Simpler Models
│
├── 18. Recommender Systems and Decision Modeling
│
│   ├── Lesson 18.1 — Recommender System Foundations
│   │   ├── 18.1.1 — Users, Items and Interactions
│   │   ├── 18.1.2 — Explicit and Implicit Feedback
│   │   ├── 18.1.3 — Ranking and Candidate Generation
│   │   ├── 18.1.4 — Cold-Start Problem
│   │   └── 18.1.5 — Recommendation Use Cases
│   │
│   ├── Lesson 18.2 — Collaborative and Content-Based Filtering
│   │   ├── 18.2.1 — User Similarity
│   │   ├── 18.2.2 — Item Similarity
│   │   ├── 18.2.3 — Content Feature Matching
│   │   ├── 18.2.4 — Matrix Factorization Concepts
│   │   └── 18.2.5 — Hybrid Recommendation Approaches
│   │
│   ├── Lesson 18.3 — Recommendation Evaluation
│   │   ├── 18.3.1 — Precision at K and Recall at K
│   │   ├── 18.3.2 — Mean Average Precision
│   │   ├── 18.3.3 — NDCG and Ranking Metrics
│   │   ├── 18.3.4 — Coverage and Diversity
│   │   └── 18.3.5 — Temporal Evaluation and Exposure Bias
│   │
│   ├── Lesson 18.4 — Decision Analytics and Optimization
│   │   ├── 18.4.1 — Prediction vs. Decision-Making
│   │   ├── 18.4.2 — Decision Variables and Constraints
│   │   ├── 18.4.3 — Expected Utility and Cost
│   │   ├── 18.4.4 — Scenario and Sensitivity Analysis
│   │   └── 18.4.5 — Resource Allocation Concepts
│   │
│   └── Lesson 18.5 — Feedback and Sequential Decisions
│       ├── 18.5.1 — Feedback Loops
│       ├── 18.5.2 — Exploration vs. Exploitation
│       ├── 18.5.3 — Multi-Armed Bandit Concepts
│       ├── 18.5.4 — Offline vs. Online Policy Evaluation
│       └── 18.5.5 — Monitoring Decision Outcomes
│
├── 19. Model Evaluation, Explainability and Responsible AI
│
│   ├── Lesson 19.1 — Evaluation Design and Generalization
│   │   ├── 19.1.1 — Holdout Evaluation
│   │   ├── 19.1.2 — K-Fold Cross-Validation
│   │   ├── 19.1.3 — Grouped and Time-Based Splits
│   │   ├── 19.1.4 — Distribution Shift
│   │   └── 19.1.5 — Evaluation Uncertainty
│   │
│   ├── Lesson 19.2 — Model Error Analysis
│   │   ├── 19.2.1 — Examining Residuals and Misclassified Examples
│   │   ├── 19.2.2 — Segment-Level Performance
│   │   ├── 19.2.3 — Failure Mode Analysis
│   │   ├── 19.2.4 — Calibration and Confidence
│   │   └── 19.2.5 — Prioritizing Model Improvements
│   │
│   ├── Lesson 19.3 — Model Explainability
│   │   ├── 19.3.1 — Global and Local Explanations
│   │   ├── 19.3.2 — Permutation Importance
│   │   ├── 19.3.3 — Partial Dependence and ICE Plots
│   │   ├── 19.3.4 — SHAP Concepts
│   │   └── 19.3.5 — Limits of Explanation Methods
│   │
│   ├── Lesson 19.4 — Fairness and Bias Assessment
│   │   ├── 19.4.1 — Sources of Dataset and Model Bias
│   │   ├── 19.4.2 — Group-Level Metric Comparisons
│   │   ├── 19.4.3 — Fairness Metric Trade-Offs
│   │   ├── 19.4.4 — Bias Mitigation Strategies
│   │   └── 19.4.5 — Human Review of Consequential Decisions
│   │
│   └── Lesson 19.5 — Responsible Data and Model Governance
│       ├── 19.5.1 — Consent and Data Minimization
│       ├── 19.5.2 — Privacy and Secure Data Handling
│       ├── 19.5.3 — Documenting Model Assumptions
│       ├── 19.5.4 — Model Cards and Dataset Documentation
│       └── 19.5.5 — Responsible Deployment and Monitoring
│
├── 20. Data Science Communication and Business Applications
│
│   ├── Lesson 20.1 — Data Storytelling
│   │   ├── 20.1.1 — Audience and Decision Context
│   │   ├── 20.1.2 — Choosing a Central Insight
│   │   ├── 20.1.3 — Structuring Analytical Evidence
│   │   ├── 20.1.4 — Visualizing Comparisons and Uncertainty
│   │   └── 20.1.5 — Communicating Limitations
│   │
│   ├── Lesson 20.2 — Business Metrics and Analytical Framing
│   │   ├── 20.2.1 — Defining KPIs and Success Criteria
│   │   ├── 20.2.2 — Leading and Lagging Metrics
│   │   ├── 20.2.3 — Cost-Benefit and Error Trade-Offs
│   │   ├── 20.2.4 — Connecting Predictions to Decisions
│   │   └── 20.2.5 — Measuring Business Impact
│   │
│   ├── Lesson 20.3 — Customer and Product Data Science
│   │   ├── 20.3.1 — Customer Segmentation
│   │   ├── 20.3.2 — Churn Prediction
│   │   ├── 20.3.3 — Lifetime Value Modeling Concepts
│   │   ├── 20.3.4 — Funnel and Cohort Analysis
│   │   └── 20.3.5 — Product Experimentation
│   │
│   ├── Lesson 20.4 — Operational and Risk Data Science
│   │   ├── 20.4.1 — Demand Forecasting
│   │   ├── 20.4.2 — Inventory and Capacity Planning
│   │   ├── 20.4.3 — Anomaly and Fraud Detection Concepts
│   │   ├── 20.4.4 — Risk Scoring and Calibration
│   │   └── 20.4.5 — Monitoring Decision Quality
│   │
│   └── Lesson 20.5 — Stakeholder Collaboration and Reporting
│       ├── 20.5.1 — Gathering Requirements
│       ├── 20.5.2 — Managing Analytical Scope
│       ├── 20.5.3 — Explaining Models to Nontechnical Audiences
│       ├── 20.5.4 — Documenting Decisions and Assumptions
│       └── 20.5.5 — Presenting Actionable Findings
│
├── 21. Data Science Engineering and Reproducibility
│
│   ├── Lesson 21.1 — Project Structure and Version Control
│   │   ├── 21.1.1 — Organizing Code and Data
│   │   ├── 21.1.2 — Git Branches and Commits
│   │   ├── 21.1.3 — Environment and Dependency Versioning
│   │   ├── 21.1.4 — Configuration Management
│   │   └── 21.1.5 — Reproducing Notebooks and Scripts
│   │
│   ├── Lesson 21.2 — Data and Model Pipelines
│   │   ├── 21.2.1 — Separating Ingestion and Transformation
│   │   ├── 21.2.2 — Preprocessing Pipelines
│   │   ├── 21.2.3 — Training and Evaluation Pipelines
│   │   ├── 21.2.4 — Artifact Management
│   │   └── 21.2.5 — Testing Pipeline Components
│   │
│   ├── Lesson 21.3 — Experiment Tracking
│   │   ├── 21.3.1 — Tracking Parameters and Metrics
│   │   ├── 21.3.2 — Dataset and Model Versioning
│   │   ├── 21.3.3 — Experiment Comparison
│   │   ├── 21.3.4 — Recording Random Seeds
│   │   └── 21.3.5 — MLflow Concepts
│   │
│   ├── Lesson 21.4 — Scalable Data Science Workflows
│   │   ├── 21.4.1 — Vectorized Processing
│   │   ├── 21.4.2 — Memory-Efficient Data Loading
│   │   ├── 21.4.3 — Parallel and Distributed Processing Concepts
│   │   ├── 21.4.4 — Sampling Large Datasets
│   │   └── 21.4.5 — Cloud Compute and Resource Selection
│   │
│   └── Lesson 21.5 — Quality Assurance and Collaboration
│       ├── 21.5.1 — Unit Tests for Transformations
│       ├── 21.5.2 — Data Validation and Contracts
│       ├── 21.5.3 — Model Regression Tests
│       ├── 21.5.4 — Code Review and Documentation
│       └── 21.5.5 — Reproducibility and Release Checklists
│
├── 22. Model Deployment and MLOps
│
│   ├── Lesson 22.1 — Model Packaging and Serving
│   │   ├── 22.1.1 — Serializing Model Artifacts
│   │   ├── 22.1.2 — Packaging Preprocessing and Model Logic
│   │   ├── 22.1.3 — Batch Inference
│   │   ├── 22.1.4 — Online Inference APIs
│   │   └── 22.1.5 — Validating Training-Serving Parity
│   │
│   ├── Lesson 22.2 — Deployment Architecture
│   │   ├── 22.2.1 — Inference Service Components
│   │   ├── 22.2.2 — Containerizing Models
│   │   ├── 22.2.3 — Cloud Deployment Concepts
│   │   ├── 22.2.4 — Latency and Throughput Trade-Offs
│   │   └── 22.2.5 — Scaling Inference Workloads
│   │
│   ├── Lesson 22.3 — Automating Training and Deployment
│   │   ├── 22.3.1 — Training Workflow Orchestration
│   │   ├── 22.3.2 — Continuous Integration for Models
│   │   ├── 22.3.3 — Model Registry Concepts
│   │   ├── 22.3.4 — Staged Deployment and Rollback
│   │   └── 22.3.5 — Reproducible Release Pipelines
│   │
│   ├── Lesson 22.4 — Model Monitoring and Drift
│   │   ├── 22.4.1 — Input Data Quality Monitoring
│   │   ├── 22.4.2 — Data and Concept Drift
│   │   ├── 22.4.3 — Prediction Distribution Monitoring
│   │   ├── 22.4.4 — Performance Monitoring with Ground Truth
│   │   └── 22.4.5 — Alerting and Retraining Triggers
│   │
│   └── Lesson 22.5 — Production Reliability and Governance
│       ├── 22.5.1 — Model and Data Lineage
│       ├── 22.5.2 — Security and Access Controls
│       ├── 22.5.3 — Canary and Shadow Evaluation
│       ├── 22.5.4 — Model Decommissioning
│       └── 22.5.5 — Operational Ownership and Incident Response
│
├── 23. Modern Data Science and Advanced Applications
│
│   ├── Lesson 23.1 — Uncertainty Quantification
│   │   ├── 23.1.1 — Aleatoric and Epistemic Uncertainty
│   │   ├── 23.1.2 — Prediction Intervals
│   │   ├── 23.1.3 — Bootstrap Uncertainty
│   │   ├── 23.1.4 — Conformal Prediction Concepts
│   │   └── 23.1.5 — Communicating Model Confidence
│   │
│   ├── Lesson 23.2 — Bayesian and Probabilistic Modeling
│   │   ├── 23.2.1 — Prior, Likelihood and Posterior
│   │   ├── 23.2.2 — Bayesian Estimation
│   │   ├── 23.2.3 — Posterior Predictive Distributions
│   │   ├── 23.2.4 — Monte Carlo Inference Concepts
│   │   └── 23.2.5 — Prior Sensitivity and Model Checking
│   │
│   ├── Lesson 23.3 — Graph and Network Data Science
│   │   ├── 23.3.1 — Nodes, Edges and Network Features
│   │   ├── 23.3.2 — Centrality Measures
│   │   ├── 23.3.3 — Community Detection
│   │   ├── 23.3.4 — Graph Embeddings
│   │   └── 23.3.5 — Network Prediction and Evaluation
│   │
│   ├── Lesson 23.4 — Geospatial and Spatial Data Science
│   │   ├── 23.4.1 — Coordinates and Coordinate Reference Systems
│   │   ├── 23.4.2 — Spatial Data Types
│   │   ├── 23.4.3 — Spatial Joins and Distance Calculations
│   │   ├── 23.4.4 — Spatial Autocorrelation
│   │   └── 23.4.5 — Spatial Validation and Visualization
│   │
│   └── Lesson 23.5 — Generative AI in Data Science Workflows
│       ├── 23.5.1 — Using Language Models for Data Tasks
│       ├── 23.5.2 — Embedding and Retrieval Workflows
│       ├── 23.5.3 — AI-Assisted Coding and Analysis
│       ├── 23.5.4 — Validating Generated Data and Results
│       └── 23.5.5 — Privacy, Cost and Responsible Use
│
└── 24. End-to-End Data Science Projects

    ├── Lesson 24.1 — Project 1: Customer Churn Prediction
    │   ├── 24.1.1 — Defining Churn and Prediction Windows
    │   ├── 24.1.2 — Preparing Customer Features
    │   ├── 24.1.3 — Training and Comparing Classifiers
    │   ├── 24.1.4 — Evaluating Calibration and Thresholds
    │   └── 24.1.5 — Explaining Drivers and Monitoring Predictions
    │
    ├── Lesson 24.2 — Project 2: Demand Forecasting System
    │   ├── 24.2.1 — Preparing Historical Demand Data
    │   ├── 24.2.2 — Exploring Trends and Seasonality
    │   ├── 24.2.3 — Building Statistical and ML Forecasts
    │   ├── 24.2.4 — Evaluating with Temporal Validation
    │   └── 24.2.5 — Communicating Forecast Uncertainty
    │
    ├── Lesson 24.3 — Project 3: Customer Segmentation and Recommendation
    │   ├── 24.3.1 — Preparing Customer Interaction Data
    │   ├── 24.3.2 — Engineering Behavioral Features
    │   ├── 24.3.3 — Clustering and Validating Segments
    │   ├── 24.3.4 — Building a Recommendation Baseline
    │   └── 24.3.5 — Evaluating Business Usefulness
    │
    ├── Lesson 24.4 — Project 4: Text Classification and Insight Extraction
    │   ├── 24.4.1 — Collecting and Labeling Text Data
    │   ├── 24.4.2 — Building TF-IDF and Embedding Features
    │   ├── 24.4.3 — Training Text Classification Models
    │   ├── 24.4.4 — Analyzing Model Errors and Bias
    │   └── 24.4.5 — Packaging a Reproducible Text Workflow
    │
    └── Lesson 24.5 — Capstone: Production Data Science Solution
        ├── 24.5.1 — Defining Business Objectives and Evaluation Criteria
        ├── 24.5.2 — Building Reproducible Data and Feature Pipelines
        ├── 24.5.3 — Training, Optimizing and Explaining Models
        ├── 24.5.4 — Deploying and Monitoring the Selected Model
        └── 24.5.5 — Documenting Results, Limitations and Business Impact
```

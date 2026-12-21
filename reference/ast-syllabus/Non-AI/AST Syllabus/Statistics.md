# Statistics — Syllabus

**AST-style hierarchical knowledge tree | Beginner → Advanced**

- **Category:** Data Science & Mathematics
- **Sections:** 20
- **Lessons:** 100
- **Sublessons:** 500
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Curriculum:** Independent and software-neutral

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.
- Treat Statistics as an independent, software-neutral curriculum covering mathematical mechanisms, calculations, statistical assumptions, inference, interpretation and practical applications.

## Complete syllabus tree

```text
Statistics
│
├── 01. Statistical Foundations
│
│   ├── Lesson 1.1 — Introduction to Statistics
│   │   ├── 1.1.1 — What Is Statistics?
│   │   ├── 1.1.2 — Descriptive vs. Inferential Statistics
│   │   ├── 1.1.3 — Statistical Questions and Variability
│   │   ├── 1.1.4 — Populations and Samples
│   │   └── 1.1.5 — Applications of Statistics
│   │
│   ├── Lesson 1.2 — Data Types and Measurement
│   │   ├── 1.2.1 — Categorical and Numerical Data
│   │   ├── 1.2.2 — Discrete and Continuous Variables
│   │   ├── 1.2.3 — Nominal and Ordinal Scales
│   │   ├── 1.2.4 — Interval and Ratio Scales
│   │   └── 1.2.5 — Units and Measurement Precision
│   │
│   ├── Lesson 1.3 — Statistical Variables and Observations
│   │   ├── 1.3.1 — Observations and Variables
│   │   ├── 1.3.2 — Explanatory and Response Variables
│   │   ├── 1.3.3 — Parameters and Statistics
│   │   ├── 1.3.4 — Independent and Dependent Observations
│   │   └── 1.3.5 — Data Tables and Units of Analysis
│   │
│   ├── Lesson 1.4 — Data Collection and Study Design
│   │   ├── 1.4.1 — Observational Studies
│   │   ├── 1.4.2 — Controlled Experiments
│   │   ├── 1.4.3 — Cross-Sectional and Longitudinal Data
│   │   ├── 1.4.4 — Primary and Secondary Data
│   │   └── 1.4.5 — Defining a Statistical Study
│   │
│   └── Lesson 1.5 — Bias, Error and Data Quality
│       ├── 1.5.1 — Sampling and Selection Bias
│       ├── 1.5.2 — Measurement Error
│       ├── 1.5.3 — Nonresponse Bias
│       ├── 1.5.4 — Confounding Variables
│       └── 1.5.5 — Evaluating Data Reliability
│
├── 02. Data Organization and Descriptive Visualization
│
│   ├── Lesson 2.1 — Frequency Distributions
│   │   ├── 2.1.1 — Frequency and Relative Frequency
│   │   ├── 2.1.2 — Cumulative Frequencies
│   │   ├── 2.1.3 — Class Intervals and Binning
│   │   ├── 2.1.4 — Frequency Tables for Categorical Data
│   │   └── 2.1.5 — Interpreting Frequency Distributions
│   │
│   ├── Lesson 2.2 — Visualizing Categorical Data
│   │   ├── 2.2.1 — Bar Charts
│   │   ├── 2.2.2 — Pie Charts and Proportions
│   │   ├── 2.2.3 — Pareto Charts
│   │   ├── 2.2.4 — Contingency Tables
│   │   └── 2.2.5 — Comparing Categorical Groups
│   │
│   ├── Lesson 2.3 — Visualizing Numerical Data
│   │   ├── 2.3.1 — Histograms
│   │   ├── 2.3.2 — Dot Plots
│   │   ├── 2.3.3 — Stem-and-Leaf Plots
│   │   ├── 2.3.4 — Box Plots
│   │   └── 2.3.5 — Empirical Cumulative Distribution Plots
│   │
│   ├── Lesson 2.4 — Visualizing Relationships
│   │   ├── 2.4.1 — Scatterplots
│   │   ├── 2.4.2 — Grouped Box Plots
│   │   ├── 2.4.3 — Mosaic Plots
│   │   ├── 2.4.4 — Correlation Heatmaps
│   │   └── 2.4.5 — Identifying Patterns and Outliers
│   │
│   └── Lesson 2.5 — Distribution Shape and Visual Interpretation
│       ├── 2.5.1 — Symmetric Distributions
│       ├── 2.5.2 — Skewed Distributions
│       ├── 2.5.3 — Unimodal and Multimodal Distributions
│       ├── 2.5.4 — Tails and Extreme Values
│       └── 2.5.5 — Avoiding Misleading Statistical Charts
│
├── 03. Measures of Center, Spread and Position
│
│   ├── Lesson 3.1 — Measures of Central Tendency
│   │   ├── 3.1.1 — Arithmetic Mean
│   │   ├── 3.1.2 — Median
│   │   ├── 3.1.3 — Mode
│   │   ├── 3.1.4 — Weighted Mean
│   │   └── 3.1.5 — Choosing a Measure of Center
│   │
│   ├── Lesson 3.2 — Measures of Dispersion
│   │   ├── 3.2.1 — Range
│   │   ├── 3.2.2 — Interquartile Range
│   │   ├── 3.2.3 — Population and Sample Variance
│   │   ├── 3.2.4 — Standard Deviation
│   │   └── 3.2.5 — Coefficient of Variation
│   │
│   ├── Lesson 3.3 — Quantiles and Relative Position
│   │   ├── 3.3.1 — Percentiles
│   │   ├── 3.3.2 — Quartiles
│   │   ├── 3.3.3 — Deciles
│   │   ├── 3.3.4 — Quantile Calculation Methods
│   │   └── 3.3.5 — Interpreting Relative Position
│   │
│   ├── Lesson 3.4 — Standardization and Transformation
│   │   ├── 3.4.1 — Z-Scores
│   │   ├── 3.4.2 — Centering and Scaling
│   │   ├── 3.4.3 — Min-Max Scaling
│   │   ├── 3.4.4 — Logarithmic Transformations
│   │   └── 3.4.5 — Effects of Transformations on Summaries
│   │
│   └── Lesson 3.5 — Robust Statistics and Outliers
│       ├── 3.5.1 — Sensitivity of Mean and Variance
│       ├── 3.5.2 — Median Absolute Deviation
│       ├── 3.5.3 — Interquartile Range Outlier Rule
│       ├── 3.5.4 — Trimmed and Winsorized Means
│       └── 3.5.5 — Investigating Rather Than Automatically Removing Outliers
│
├── 04. Probability Foundations
│
│   ├── Lesson 4.1 — Probability and Sample Spaces
│   │   ├── 4.1.1 — Random Experiments
│   │   ├── 4.1.2 — Outcomes and Sample Spaces
│   │   ├── 4.1.3 — Events
│   │   ├── 4.1.4 — Probability Axioms
│   │   └── 4.1.5 — Complement Rule
│   │
│   ├── Lesson 4.2 — Rules of Probability
│   │   ├── 4.2.1 — Union and Intersection
│   │   ├── 4.2.2 — Addition Rule
│   │   ├── 4.2.3 — Mutually Exclusive Events
│   │   ├── 4.2.4 — Multiplication Rule
│   │   └── 4.2.5 — Independent and Dependent Events
│   │
│   ├── Lesson 4.3 — Counting Methods for Probability
│   │   ├── 4.3.1 — Fundamental Counting Principle
│   │   ├── 4.3.2 — Factorials
│   │   ├── 4.3.3 — Permutations
│   │   ├── 4.3.4 — Combinations
│   │   └── 4.3.5 — Counting-Based Probability
│   │
│   ├── Lesson 4.4 — Conditional Probability
│   │   ├── 4.4.1 — Conditional Probability Formula
│   │   ├── 4.4.2 — Conditional Probability Tables
│   │   ├── 4.4.3 — Tree Diagrams
│   │   ├── 4.4.4 — Conditional Independence
│   │   └── 4.4.5 — Law of Total Probability
│   │
│   └── Lesson 4.5 — Bayes' Theorem
│       ├── 4.5.1 — Prior Probability
│       ├── 4.5.2 — Likelihood
│       ├── 4.5.3 — Posterior Probability
│       ├── 4.5.4 — Bayesian Updating with Tables and Trees
│       └── 4.5.5 — Base Rate Effects
│
├── 05. Random Variables and Probability Functions
│
│   ├── Lesson 5.1 — Random Variable Fundamentals
│   │   ├── 5.1.1 — Discrete Random Variables
│   │   ├── 5.1.2 — Continuous Random Variables
│   │   ├── 5.1.3 — Support and Possible Values
│   │   ├── 5.1.4 — Random Variables vs. Observed Values
│   │   └── 5.1.5 — Transformations of Random Variables
│   │
│   ├── Lesson 5.2 — Probability Mass and Density Functions
│   │   ├── 5.2.1 — Probability Mass Functions
│   │   ├── 5.2.2 — Probability Density Functions
│   │   ├── 5.2.3 — Normalization
│   │   ├── 5.2.4 — Probability as Sums and Integrals
│   │   └── 5.2.5 — Interpreting Density vs. Probability
│   │
│   ├── Lesson 5.3 — Cumulative Distribution Functions
│   │   ├── 5.3.1 — CDF Definition
│   │   ├── 5.3.2 — Discrete CDFs
│   │   ├── 5.3.3 — Continuous CDFs
│   │   ├── 5.3.4 — Calculating Interval Probabilities
│   │   └── 5.3.5 — Inverse CDF and Quantiles
│   │
│   ├── Lesson 5.4 — Expectation and Variance
│   │   ├── 5.4.1 — Expected Value
│   │   ├── 5.4.2 — Linearity of Expectation
│   │   ├── 5.4.3 — Variance Formula
│   │   ├── 5.4.4 — Standard Deviation of Random Variables
│   │   └── 5.4.5 — Moments and Moment Interpretation
│   │
│   └── Lesson 5.5 — Joint and Conditional Distributions
│       ├── 5.5.1 — Joint Probability Distributions
│       ├── 5.5.2 — Marginal Distributions
│       ├── 5.5.3 — Conditional Distributions
│       ├── 5.5.4 — Covariance and Correlation
│       └── 5.5.5 — Independence of Random Variables
│
├── 06. Discrete Probability Distributions
│
│   ├── Lesson 6.1 — Bernoulli and Binomial Distributions
│   │   ├── 6.1.1 — Bernoulli Trials
│   │   ├── 6.1.2 — Success Probability
│   │   ├── 6.1.3 — Binomial Probability Formula
│   │   ├── 6.1.4 — Binomial Mean and Variance
│   │   └── 6.1.5 — Binomial Distribution Applications
│   │
│   ├── Lesson 6.2 — Geometric and Negative Binomial Distributions
│   │   ├── 6.2.1 — Waiting for the First Success
│   │   ├── 6.2.2 — Geometric Probability Formula
│   │   ├── 6.2.3 — Memoryless Property
│   │   ├── 6.2.4 — Negative Binomial Distribution
│   │   └── 6.2.5 — Comparing Waiting-Time Models
│   │
│   ├── Lesson 6.3 — Hypergeometric Distribution
│   │   ├── 6.3.1 — Sampling Without Replacement
│   │   ├── 6.3.2 — Population and Sample Parameters
│   │   ├── 6.3.3 — Hypergeometric Probability Formula
│   │   ├── 6.3.4 — Mean and Variance
│   │   └── 6.3.5 — Hypergeometric vs. Binomial Models
│   │
│   ├── Lesson 6.4 — Poisson Distribution
│   │   ├── 6.4.1 — Event Counts and Rate Parameters
│   │   ├── 6.4.2 — Poisson Probability Formula
│   │   ├── 6.4.3 — Mean and Variance Equality
│   │   ├── 6.4.4 — Poisson Approximation to Binomial
│   │   └── 6.4.5 — Modeling Count Data
│   │
│   └── Lesson 6.5 — Multinomial and Discrete Distribution Selection
│       ├── 6.5.1 — Multiple-Category Outcomes
│       ├── 6.5.2 — Multinomial Probability Formula
│       ├── 6.5.3 — Relationships Between Category Counts
│       ├── 6.5.4 — Distribution Assumptions
│       └── 6.5.5 — Selecting and Validating Discrete Models
│
├── 07. Continuous Probability Distributions
│
│   ├── Lesson 7.1 — Uniform and Exponential Distributions
│   │   ├── 7.1.1 — Continuous Uniform Distribution
│   │   ├── 7.1.2 — Exponential Waiting Times
│   │   ├── 7.1.3 — Rate and Scale Parameters
│   │   ├── 7.1.4 — Exponential Memoryless Property
│   │   └── 7.1.5 — Modeling Continuous Waiting Times
│   │
│   ├── Lesson 7.2 — Normal Distribution
│   │   ├── 7.2.1 — Normal Density and Parameters
│   │   ├── 7.2.2 — Standard Normal Distribution
│   │   ├── 7.2.3 — Empirical Rule
│   │   ├── 7.2.4 — Standardization and Z-Tables
│   │   └── 7.2.5 — Normal Probability Calculations
│   │
│   ├── Lesson 7.3 — Lognormal, Gamma and Beta Distributions
│   │   ├── 7.3.1 — Lognormal Distribution
│   │   ├── 7.3.2 — Gamma Shape and Scale
│   │   ├── 7.3.3 — Beta Distribution
│   │   ├── 7.3.4 — Choosing Support and Shape
│   │   └── 7.3.5 — Applications to Durations and Proportions
│   │
│   ├── Lesson 7.4 — Sampling-Related Distributions
│   │   ├── 7.4.1 — Chi-Square Distribution
│   │   ├── 7.4.2 — Student's t-Distribution
│   │   ├── 7.4.3 — F-Distribution
│   │   ├── 7.4.4 — Degrees of Freedom
│   │   └── 7.4.5 — Relationships with Normal Samples
│   │
│   └── Lesson 7.5 — Distribution Selection and Diagnostics
│       ├── 7.5.1 — Distribution Assumptions
│       ├── 7.5.2 — Quantile-Quantile Plots
│       ├── 7.5.3 — Probability Plots
│       ├── 7.5.4 — Goodness of Fit Concepts
│       └── 7.5.5 — Assessing Distribution Suitability
│
├── 08. Sampling and Sampling Distributions
│
│   ├── Lesson 8.1 — Sampling Methods
│   │   ├── 8.1.1 — Simple Random Sampling
│   │   ├── 8.1.2 — Stratified Sampling
│   │   ├── 8.1.3 — Cluster Sampling
│   │   ├── 8.1.4 — Systematic Sampling
│   │   └── 8.1.5 — Nonprobability Sampling
│   │
│   ├── Lesson 8.2 — Sampling Variability
│   │   ├── 8.2.1 — Repeated Samples
│   │   ├── 8.2.2 — Sample Mean Variability
│   │   ├── 8.2.3 — Sample Proportion Variability
│   │   ├── 8.2.4 — Sampling Error vs. Nonsampling Error
│   │   └── 8.2.5 — Finite Population Correction
│   │
│   ├── Lesson 8.3 — Law of Large Numbers
│   │   ├── 8.3.1 — Expected Value and Sample Average
│   │   ├── 8.3.2 — Convergence in Probability Concepts
│   │   ├── 8.3.3 — Simulating Repeated Sampling
│   │   ├── 8.3.4 — Effect of Sample Size
│   │   └── 8.3.5 — Limitations of Large Samples
│   │
│   ├── Lesson 8.4 — Central Limit Theorem
│   │   ├── 8.4.1 — Sampling Distribution of the Mean
│   │   ├── 8.4.2 — Standard Error
│   │   ├── 8.4.3 — Normal Approximation
│   │   ├── 8.4.4 — Conditions for the Central Limit Theorem
│   │   └── 8.4.5 — Comparing Population and Sampling Distributions
│   │
│   └── Lesson 8.5 — Sampling Distributions of Statistics
│       ├── 8.5.1 — Distribution of Sample Means
│       ├── 8.5.2 — Distribution of Sample Proportions
│       ├── 8.5.3 — Distribution of Sample Variances
│       ├── 8.5.4 — Distribution of Differences Between Means
│       └── 8.5.5 — Connecting Sampling Distributions to Inference
│
├── 09. Estimation and Confidence Intervals
│
│   ├── Lesson 9.1 — Point Estimation
│   │   ├── 9.1.1 — Population Parameters and Estimators
│   │   ├── 9.1.2 — Bias of an Estimator
│   │   ├── 9.1.3 — Consistency
│   │   ├── 9.1.4 — Efficiency and Mean Squared Error
│   │   └── 9.1.5 — Choosing Point Estimates
│   │
│   ├── Lesson 9.2 — Methods of Estimation
│   │   ├── 9.2.1 — Method of Moments
│   │   ├── 9.2.2 — Likelihood Functions
│   │   ├── 9.2.3 — Maximum Likelihood Estimation
│   │   ├── 9.2.4 — Log-Likelihood
│   │   └── 9.2.5 — Comparing Estimation Methods
│   │
│   ├── Lesson 9.3 — Confidence Interval Fundamentals
│   │   ├── 9.3.1 — Confidence Level
│   │   ├── 9.3.2 — Margin of Error
│   │   ├── 9.3.3 — Standard Error and Critical Values
│   │   ├── 9.3.4 — Repeated-Sampling Interpretation
│   │   └── 9.3.5 — Factors Affecting Interval Width
│   │
│   ├── Lesson 9.4 — Confidence Intervals for Means and Proportions
│   │   ├── 9.4.1 — Mean Intervals with Known Variance
│   │   ├── 9.4.2 — Mean Intervals with Estimated Variance
│   │   ├── 9.4.3 — Proportion Confidence Intervals
│   │   ├── 9.4.4 — Intervals for Differences
│   │   └── 9.4.5 — Assumptions and Approximation Limits
│   │
│   └── Lesson 9.5 — Sample Size and Precision Planning
│       ├── 9.5.1 — Target Margin of Error
│       ├── 9.5.2 — Sample Size for a Mean
│       ├── 9.5.3 — Sample Size for a Proportion
│       ├── 9.5.4 — Design Effects and Expected Attrition
│       └── 9.5.5 — Practical Precision Trade-Offs
│
├── 10. Hypothesis Testing Foundations
│
│   ├── Lesson 10.1 — Statistical Hypotheses
│   │   ├── 10.1.1 — Null and Alternative Hypotheses
│   │   ├── 10.1.2 — One-Sided and Two-Sided Tests
│   │   ├── 10.1.3 — Testable Claims
│   │   ├── 10.1.4 — Significance Level
│   │   └── 10.1.5 — Choosing a Test Statistic
│   │
│   ├── Lesson 10.2 — Test Statistics and P-Values
│   │   ├── 10.2.1 — Reference Distributions
│   │   ├── 10.2.2 — Critical Regions
│   │   ├── 10.2.3 — Calculating P-Values
│   │   ├── 10.2.4 — Decision Rules
│   │   └── 10.2.5 — Interpreting P-Values Correctly
│   │
│   ├── Lesson 10.3 — Statistical Errors and Power
│   │   ├── 10.3.1 — Type I Error
│   │   ├── 10.3.2 — Type II Error
│   │   ├── 10.3.3 — Statistical Power
│   │   ├── 10.3.4 — Effect Size and Sample Size
│   │   └── 10.3.5 — Power Curves
│   │
│   ├── Lesson 10.4 — Effect Sizes and Practical Significance
│   │   ├── 10.4.1 — Absolute and Relative Effects
│   │   ├── 10.4.2 — Standardized Mean Differences
│   │   ├── 10.4.3 — Confidence Intervals for Effects
│   │   ├── 10.4.4 — Statistical vs. Practical Significance
│   │   └── 10.4.5 — Equivalence and Noninferiority Concepts
│   │
│   └── Lesson 10.5 — Hypothesis Testing Workflow
│       ├── 10.5.1 — Checking Assumptions
│       ├── 10.5.2 — Selecting an Appropriate Test
│       ├── 10.5.3 — Computing and Interpreting Results
│       ├── 10.5.4 — Avoiding Selective Reporting
│       └── 10.5.5 — Reporting Findings and Limitations
│
├── 11. Parametric Statistical Tests
│
│   ├── Lesson 11.1 — One-Sample Mean and Proportion Tests
│   │   ├── 11.1.1 — One-Sample Z-Test
│   │   ├── 11.1.2 — One-Sample t-Test
│   │   ├── 11.1.3 — One-Sample Proportion Test
│   │   ├── 11.1.4 — Exact Binomial Test Concepts
│   │   └── 11.1.5 — Assumptions and Effect Sizes
│   │
│   ├── Lesson 11.2 — Two-Sample Mean Tests
│   │   ├── 11.2.1 — Independent Samples
│   │   ├── 11.2.2 — Pooled Two-Sample t-Test
│   │   ├── 11.2.3 — Welch's t-Test
│   │   ├── 11.2.4 — Confidence Intervals for Mean Differences
│   │   └── 11.2.5 — Checking Test Assumptions
│   │
│   ├── Lesson 11.3 — Paired and Repeated Measurements
│   │   ├── 11.3.1 — Matched Observations
│   │   ├── 11.3.2 — Paired Differences
│   │   ├── 11.3.3 — Paired t-Test
│   │   ├── 11.3.4 — Repeated Measures Concepts
│   │   └── 11.3.5 — Interpreting Within-Subject Change
│   │
│   ├── Lesson 11.4 — Analysis of Variance (ANOVA)
│   │   ├── 11.4.1 — Between-Group and Within-Group Variation
│   │   ├── 11.4.2 — One-Way ANOVA
│   │   ├── 11.4.3 — F-Statistic and Degrees of Freedom
│   │   ├── 11.4.4 — ANOVA Assumptions
│   │   └── 11.4.5 — Post-Hoc Comparisons
│   │
│   └── Lesson 11.5 — Factorial ANOVA and Variance Tests
│       ├── 11.5.1 — Two-Way ANOVA
│       ├── 11.5.2 — Main Effects
│       ├── 11.5.3 — Interaction Effects
│       ├── 11.5.4 — Levene's Test Concepts
│       └── 11.5.5 — Multiple Comparisons and Adjustments
│
├── 12. Nonparametric and Categorical Data Analysis
│
│   ├── Lesson 12.1 — Nonparametric Testing Foundations
│   │   ├── 12.1.1 — Rank-Based Methods
│   │   ├── 12.1.2 — Distributional Assumptions
│   │   ├── 12.1.3 — Parametric vs. Nonparametric Tests
│   │   ├── 12.1.4 — Ties and Ranking
│   │   └── 12.1.5 — Interpreting Rank-Based Effects
│   │
│   ├── Lesson 12.2 — Rank Tests for Two Groups
│   │   ├── 12.2.1 — Sign Test
│   │   ├── 12.2.2 — Wilcoxon Signed-Rank Test
│   │   ├── 12.2.3 — Mann-Whitney U Test
│   │   ├── 12.2.4 — Paired vs. Independent Rank Tests
│   │   └── 12.2.5 — Assumptions and Interpretation
│   │
│   ├── Lesson 12.3 — Rank Tests for Multiple Groups
│   │   ├── 12.3.1 — Kruskal-Wallis Test
│   │   ├── 12.3.2 — Friedman Test
│   │   ├── 12.3.3 — Post-Hoc Rank Comparisons
│   │   ├── 12.3.4 — Multiple Testing Adjustments
│   │   └── 12.3.5 — Interpreting Group Differences
│   │
│   ├── Lesson 12.4 — Chi-Square Tests
│   │   ├── 12.4.1 — Observed and Expected Frequencies
│   │   ├── 12.4.2 — Chi-Square Goodness-of-Fit Test
│   │   ├── 12.4.3 — Chi-Square Test of Independence
│   │   ├── 12.4.4 — Residuals and Contributions
│   │   └── 12.4.5 — Expected Count Assumptions
│   │
│   └── Lesson 12.5 — Categorical Association and Exact Tests
│       ├── 12.5.1 — Fisher's Exact Test
│       ├── 12.5.2 — Risk Ratios and Odds Ratios
│       ├── 12.5.3 — Cramer's V
│       ├── 12.5.4 — McNemar's Test
│       └── 12.5.5 — Association vs. Causation
│
├── 13. Correlation and Simple Linear Regression
│
│   ├── Lesson 13.1 — Correlation Fundamentals
│   │   ├── 13.1.1 — Covariance Revisited
│   │   ├── 13.1.2 — Pearson Correlation
│   │   ├── 13.1.3 — Spearman Rank Correlation
│   │   ├── 13.1.4 — Kendall Rank Correlation
│   │   └── 13.1.5 — Correlation vs. Causation
│   │
│   ├── Lesson 13.2 — Simple Linear Regression Model
│   │   ├── 13.2.1 — Response and Predictor Variables
│   │   ├── 13.2.2 — Slope and Intercept
│   │   ├── 13.2.3 — Least Squares Objective
│   │   ├── 13.2.4 — Fitted Values and Residuals
│   │   └── 13.2.5 — Regression Line Interpretation
│   │
│   ├── Lesson 13.3 — Regression Estimation and Inference
│   │   ├── 13.3.1 — Estimating Coefficients
│   │   ├── 13.3.2 — Standard Errors of Coefficients
│   │   ├── 13.3.3 — Confidence Intervals for Coefficients
│   │   ├── 13.3.4 — Hypothesis Tests for Slopes
│   │   └── 13.3.5 — Residual Variance
│   │
│   ├── Lesson 13.4 — Regression Model Assessment
│   │   ├── 13.4.1 — Coefficient of Determination
│   │   ├── 13.4.2 — Residual Plots
│   │   ├── 13.4.3 — Homoscedasticity
│   │   ├── 13.4.4 — Normality of Errors
│   │   └── 13.4.5 — Influential Observations
│   │
│   └── Lesson 13.5 — Regression Prediction and Interpretation
│       ├── 13.5.1 — Mean Response Confidence Intervals
│       ├── 13.5.2 — Individual Prediction Intervals
│       ├── 13.5.3 — Interpolation vs. Extrapolation
│       ├── 13.5.4 — Prediction Error and Uncertainty
│       └── 13.5.5 — Communicating Regression Limitations
│
├── 14. Multiple Regression and Generalized Linear Models
│
│   ├── Lesson 14.1 — Multiple Linear Regression
│   │   ├── 14.1.1 — Multiple Predictors
│   │   ├── 14.1.2 — Partial Regression Coefficients
│   │   ├── 14.1.3 — Matrix Representation
│   │   ├── 14.1.4 — Adjusted R-Squared
│   │   └── 14.1.5 — Interpreting Conditional Effects
│   │
│   ├── Lesson 14.2 — Categorical Predictors and Interactions
│   │   ├── 14.2.1 — Dummy Variable Encoding
│   │   ├── 14.2.2 — Reference Categories
│   │   ├── 14.2.3 — Interaction Terms
│   │   ├── 14.2.4 — Polynomial Predictors
│   │   └── 14.2.5 — Comparing Model Specifications
│   │
│   ├── Lesson 14.3 — Regression Diagnostics and Model Selection
│   │   ├── 14.3.1 — Multicollinearity and VIF
│   │   ├── 14.3.2 — Heteroscedasticity
│   │   ├── 14.3.3 — Residual Independence
│   │   ├── 14.3.4 — Influence and Leverage Diagnostics
│   │   └── 14.3.5 — Cross-Validation and Information Criteria
│   │
│   ├── Lesson 14.4 — Logistic Regression
│   │   ├── 14.4.1 — Binary Response Variables
│   │   ├── 14.4.2 — Logistic Function and Log-Odds
│   │   ├── 14.4.3 — Maximum Likelihood Estimation
│   │   ├── 14.4.4 — Interpreting Odds Ratios
│   │   └── 14.4.5 — Probability Predictions and Classification Thresholds
│   │
│   └── Lesson 14.5 — Generalized Linear Models
│       ├── 14.5.1 — Distribution Families
│       ├── 14.5.2 — Link Functions
│       ├── 14.5.3 — Poisson Regression
│       ├── 14.5.4 — Overdispersion and Negative Binomial Regression
│       └── 14.5.5 — Choosing and Assessing GLMs
│
├── 15. Experimental Design and Causal Inference
│
│   ├── Lesson 15.1 — Principles of Experimental Design
│   │   ├── 15.1.1 — Experimental Units
│   │   ├── 15.1.2 — Treatment and Control
│   │   ├── 15.1.3 — Randomization
│   │   ├── 15.1.4 — Replication
│   │   └── 15.1.5 — Blocking
│   │
│   ├── Lesson 15.2 — Experimental Layouts
│   │   ├── 15.2.1 — Completely Randomized Design
│   │   ├── 15.2.2 — Randomized Block Design
│   │   ├── 15.2.3 — Factorial Designs
│   │   ├── 15.2.4 — Repeated Measures Design
│   │   └── 15.2.5 — Cluster Randomized Designs
│   │
│   ├── Lesson 15.3 — A/B Testing and Online Experiments
│   │   ├── 15.3.1 — Defining Primary and Guardrail Metrics
│   │   ├── 15.3.2 — Random Assignment and Exposure
│   │   ├── 15.3.3 — Sample Size and Minimum Detectable Effect
│   │   ├── 15.3.4 — Experiment Duration and Stopping Rules
│   │   └── 15.3.5 — Analyzing Treatment Effects
│   │
│   ├── Lesson 15.4 — Causal Inference Fundamentals
│   │   ├── 15.4.1 — Potential Outcomes and Counterfactuals
│   │   ├── 15.4.2 — Average Treatment Effect
│   │   ├── 15.4.3 — Confounding
│   │   ├── 15.4.4 — Selection Bias
│   │   └── 15.4.5 — Causal Diagrams
│   │
│   └── Lesson 15.5 — Observational Causal Methods
│       ├── 15.5.1 — Matching and Stratification
│       ├── 15.5.2 — Propensity Scores
│       ├── 15.5.3 — Difference-in-Differences
│       ├── 15.5.4 — Instrumental Variable Concepts
│       └── 15.5.5 — Identification Assumptions and Sensitivity
│
├── 16. Resampling, Simulation and Computational Statistics
│
│   ├── Lesson 16.1 — Monte Carlo Simulation
│   │   ├── 16.1.1 — Random Number Generation
│   │   ├── 16.1.2 — Simulating Probability Distributions
│   │   ├── 16.1.3 — Estimating Probabilities by Simulation
│   │   ├── 16.1.4 — Monte Carlo Standard Error
│   │   └── 16.1.5 — Reproducible Simulation
│   │
│   ├── Lesson 16.2 — Bootstrap Methods
│   │   ├── 16.2.1 — Resampling with Replacement
│   │   ├── 16.2.2 — Bootstrap Sampling Distributions
│   │   ├── 16.2.3 — Bootstrap Standard Errors
│   │   ├── 16.2.4 — Percentile Confidence Intervals
│   │   └── 16.2.5 — Bootstrap Limitations
│   │
│   ├── Lesson 16.3 — Permutation and Randomization Tests
│   │   ├── 16.3.1 — Exchangeability
│   │   ├── 16.3.2 — Permuting Group Labels
│   │   ├── 16.3.3 — Building a Null Distribution
│   │   ├── 16.3.4 — Computing Permutation P-Values
│   │   └── 16.3.5 — Comparing Randomization and Parametric Tests
│   │
│   ├── Lesson 16.4 — Cross-Validation and Resampling for Prediction
│   │   ├── 16.4.1 — Train-Test Splits
│   │   ├── 16.4.2 — K-Fold Cross-Validation
│   │   ├── 16.4.3 — Stratified Cross-Validation
│   │   ├── 16.4.4 — Grouped and Time-Based Splits
│   │   └── 16.4.5 — Avoiding Data Leakage
│   │
│   └── Lesson 16.5 — Computational Estimation Techniques
│       ├── 16.5.1 — Numerical Optimization of Likelihoods
│       ├── 16.5.2 — Grid Search and Profile Likelihood
│       ├── 16.5.3 — Numerical Integration
│       ├── 16.5.4 — Importance Sampling Concepts
│       └── 16.5.5 — Checking Numerical Convergence
│
├── 17. Bayesian Statistics
│
│   ├── Lesson 17.1 — Bayesian Inference Foundations
│   │   ├── 17.1.1 — Prior, Likelihood and Posterior
│   │   ├── 17.1.2 — Bayesian Update Mechanism
│   │   ├── 17.1.3 — Prior Predictive Distributions
│   │   ├── 17.1.4 — Posterior Predictive Distributions
│   │   └── 17.1.5 — Bayesian vs. Frequentist Interpretation
│   │
│   ├── Lesson 17.2 — Conjugate Bayesian Models
│   │   ├── 17.2.1 — Beta-Binomial Model
│   │   ├── 17.2.2 — Gamma-Poisson Model
│   │   ├── 17.2.3 — Normal-Normal Model
│   │   ├── 17.2.4 — Posterior Mean and Variance
│   │   └── 17.2.5 — Sequential Updating
│   │
│   ├── Lesson 17.3 — Bayesian Estimation and Decisions
│   │   ├── 17.3.1 — Maximum A Posteriori Estimation
│   │   ├── 17.3.2 — Posterior Mean and Median
│   │   ├── 17.3.3 — Credible Intervals
│   │   ├── 17.3.4 — Loss Functions and Expected Loss
│   │   └── 17.3.5 — Decisions Under Posterior Uncertainty
│   │
│   ├── Lesson 17.4 — Bayesian Computational Methods
│   │   ├── 17.4.1 — Monte Carlo Posterior Approximation
│   │   ├── 17.4.2 — Markov Chain Fundamentals
│   │   ├── 17.4.3 — Metropolis-Hastings Concepts
│   │   ├── 17.4.4 — Gibbs Sampling Concepts
│   │   └── 17.4.5 — Convergence and Effective Sample Size
│   │
│   └── Lesson 17.5 — Bayesian Model Checking and Comparison
│       ├── 17.5.1 — Prior Sensitivity
│       ├── 17.5.2 — Posterior Predictive Checks
│       ├── 17.5.3 — Bayes Factor Concepts
│       ├── 17.5.4 — Predictive Model Comparison
│       └── 17.5.5 — Communicating Bayesian Assumptions
│
├── 18. Multivariate Statistics
│
│   ├── Lesson 18.1 — Multivariate Data Foundations
│   │   ├── 18.1.1 — Random Vectors
│   │   ├── 18.1.2 — Mean Vectors
│   │   ├── 18.1.3 — Covariance Matrices
│   │   ├── 18.1.4 — Correlation Matrices
│   │   └── 18.1.5 — Multivariate Normal Distribution
│   │
│   ├── Lesson 18.2 — Principal Component Analysis
│   │   ├── 18.2.1 — Centering and Scaling
│   │   ├── 18.2.2 — Variance Maximization
│   │   ├── 18.2.3 — Eigenvectors and Principal Components
│   │   ├── 18.2.4 — Explained Variance
│   │   └── 18.2.5 — Scores, Loadings and Interpretation
│   │
│   ├── Lesson 18.3 — Factor Analysis Fundamentals
│   │   ├── 18.3.1 — Observed and Latent Variables
│   │   ├── 18.3.2 — Common Factors and Unique Variance
│   │   ├── 18.3.3 — Factor Loadings
│   │   ├── 18.3.4 — Rotation Concepts
│   │   └── 18.3.5 — Factor Model Interpretation
│   │
│   ├── Lesson 18.4 — Multivariate Group Analysis
│   │   ├── 18.4.1 — Multivariate Analysis of Variance Concepts
│   │   ├── 18.4.2 — Discriminant Analysis
│   │   ├── 18.4.3 — Mahalanobis Distance
│   │   ├── 18.4.4 — Canonical Correlation Concepts
│   │   └── 18.4.5 — Assumptions and Model Interpretation
│   │
│   └── Lesson 18.5 — Statistical Clustering
│       ├── 18.5.1 — Distance Measures
│       ├── 18.5.2 — Hierarchical Clustering
│       ├── 18.5.3 — K-Means Clustering
│       ├── 18.5.4 — Cluster Validation
│       └── 18.5.5 — Interpreting Clusters and Limitations
│
├── 19. Time-Series Statistics and Specialized Models
│
│   ├── Lesson 19.1 — Time-Series Foundations
│   │   ├── 19.1.1 — Time Index and Frequency
│   │   ├── 19.1.2 — Trend, Seasonality and Cycles
│   │   ├── 19.1.3 — Stationarity
│   │   ├── 19.1.4 — Autocorrelation
│   │   └── 19.1.5 — White Noise
│   │
│   ├── Lesson 19.2 — Time-Series Modeling
│   │   ├── 19.2.1 — Autoregressive Models
│   │   ├── 19.2.2 — Moving Average Models
│   │   ├── 19.2.3 — ARMA Models
│   │   ├── 19.2.4 — ARIMA and Differencing
│   │   └── 19.2.5 — Seasonal ARIMA Concepts
│   │
│   ├── Lesson 19.3 — Forecasting and Evaluation
│   │   ├── 19.3.1 — Exponential Smoothing
│   │   ├── 19.3.2 — Forecast Horizons
│   │   ├── 19.3.3 — Rolling-Origin Validation
│   │   ├── 19.3.4 — Forecast Error Metrics
│   │   └── 19.3.5 — Prediction Intervals and Model Diagnostics
│   │
│   ├── Lesson 19.4 — Survival and Reliability Analysis
│   │   ├── 19.4.1 — Time-to-Event Data
│   │   ├── 19.4.2 — Right Censoring
│   │   ├── 19.4.3 — Survival and Hazard Functions
│   │   ├── 19.4.4 — Kaplan-Meier Estimation
│   │   └── 19.4.5 — Cox Proportional Hazards Concepts
│   │
│   └── Lesson 19.5 — Robust, Hierarchical and Modern Models
│       ├── 19.5.1 — Robust Regression
│       ├── 19.5.2 — Mixed-Effects Models
│       ├── 19.5.3 — Hierarchical Data Structures
│       ├── 19.5.4 — Regularized Regression
│       └── 19.5.5 — Model Complexity and Generalization
│
└── 20. Applied Statistics and End-to-End Projects

    ├── Lesson 20.1 — Statistical Analysis Workflow
    │   ├── 20.1.1 — Formulating Research Questions
    │   ├── 20.1.2 — Planning Data Collection
    │   ├── 20.1.3 — Exploratory Analysis and Assumption Checks
    │   ├── 20.1.4 — Selecting Statistical Methods
    │   └── 20.1.5 — Reproducible Reporting
    │
    ├── Lesson 20.2 — Project 1: Population Survey and Estimation
    │   ├── 20.2.1 — Designing a Sampling Plan
    │   ├── 20.2.2 — Summarizing Survey Data
    │   ├── 20.2.3 — Estimating Population Parameters
    │   ├── 20.2.4 — Calculating Confidence Intervals
    │   └── 20.2.5 — Reporting Bias and Uncertainty
    │
    ├── Lesson 20.3 — Project 2: Controlled Experiment Analysis
    │   ├── 20.3.1 — Defining Hypotheses and Effect Sizes
    │   ├── 20.3.2 — Planning Sample Size and Randomization
    │   ├── 20.3.3 — Analyzing Treatment and Control Data
    │   ├── 20.3.4 — Choosing and Applying Statistical Tests
    │   └── 20.3.5 — Communicating Experimental Findings
    │
    ├── Lesson 20.4 — Project 3: Predictive Regression Analysis
    │   ├── 20.4.1 — Preparing Predictor and Response Data
    │   ├── 20.4.2 — Fitting Regression Models
    │   ├── 20.4.3 — Checking Diagnostics and Assumptions
    │   ├── 20.4.4 — Evaluating Out-of-Sample Predictions
    │   └── 20.4.5 — Reporting Coefficients and Prediction Uncertainty
    │
    └── Lesson 20.5 — Capstone: Complete Statistical Investigation
        ├── 20.5.1 — Defining a Research Problem and Analysis Plan
        ├── 20.5.2 — Collecting and Validating Data
        ├── 20.5.3 — Applying Inference and Modeling Methods
        ├── 20.5.4 — Checking Robustness and Alternative Explanations
        └── 20.5.5 — Presenting Reproducible Evidence-Based Conclusions
```

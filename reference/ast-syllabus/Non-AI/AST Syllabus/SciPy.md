# SciPy — Syllabus

**AST-style hierarchical knowledge tree | Beginner → Advanced**

- **Category:** Data Science & Mathematics
- **Sections:** 15
- **Lessons:** 75
- **Sublessons:** 498
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.
- Treat SciPy as an independent curriculum covering scientific computing foundations, numerical methods, linear algebra, optimization, statistics, signal processing, differential equations, sparse computing, spatial and image processing, simulation and practical projects.

## Complete syllabus tree

```text
SciPy
│
├── 01. SciPy and Scientific Computing Foundations
│
│   ├── Lesson 1.1 — Introduction to Scientific Computing
│   │   ├── 1.1.1 — What Is Scientific Computing?
│   │   ├── 1.1.2 — Mathematical Models and Computational Problems
│   │   ├── 1.1.3 — Analytical and Numerical Solutions
│   │   ├── 1.1.4 — Numerical Approximation
│   │   ├── 1.1.5 — Scientific Computing Workflows
│   │   └── 1.1.6 — Applications of Scientific Computing
│   │
│   ├── Lesson 1.2 — Introduction to SciPy
│   │   ├── 1.2.1 — What Is SciPy?
│   │   ├── 1.2.2 — SciPy and the Python Scientific Ecosystem
│   │   ├── 1.2.3 — Relationship Between NumPy and SciPy
│   │   ├── 1.2.4 — SciPy Subpackages and Responsibilities
│   │   ├── 1.2.5 — Installing SciPy and Managing Environments
│   │   └── 1.2.6 — Importing and Executing SciPy Functions
│   │
│   ├── Lesson 1.3 — Python Essentials for SciPy
│   │   ├── 1.3.1 — Numeric Data Types and Variables
│   │   ├── 1.3.2 — Lists, Tuples and Dictionaries
│   │   ├── 1.3.3 — Conditional Statements and Loops
│   │   ├── 1.3.4 — Functions and Return Values
│   │   ├── 1.3.5 — Lambda Functions and Function Arguments
│   │   └── 1.3.6 — Exceptions and Numerical Error Handling
│   │
│   ├── Lesson 1.4 — NumPy Essentials for SciPy
│   │   ├── 1.4.1 — NumPy Arrays and Array Creation
│   │   ├── 1.4.2 — Array Shape, Dimensions and Data Types
│   │   ├── 1.4.3 — Indexing, Slicing and Boolean Masks
│   │   ├── 1.4.4 — Vectorized Array Operations
│   │   ├── 1.4.5 — Broadcasting and Axis-Based Operations
│   │   ├── 1.4.6 — Reshaping, Transposing and Combining Arrays
│   │   └── 1.4.7 — Matrix and Vector Operations
│   │
│   └── Lesson 1.5 — Scientific Visualization and Documentation
│       ├── 1.5.1 — Visualizing Numerical Data with Matplotlib
│       ├── 1.5.2 — Line, Scatter and Histogram Plots
│       ├── 1.5.3 — Visualizing Mathematical Functions
│       ├── 1.5.4 — Comparing Computed and Expected Results
│       ├── 1.5.5 — Reading SciPy Function Documentation
│       └── 1.5.6 — Understanding Inputs, Outputs and Result Objects
│
├── 02. Numerical Accuracy, Constants and Special Functions
│
│   ├── Lesson 2.1 — Numerical Representation and Precision
│   │   ├── 2.1.1 — Integer and Floating-Point Representation
│   │   ├── 2.1.2 — Binary Floating-Point Arithmetic
│   │   ├── 2.1.3 — Machine Epsilon
│   │   ├── 2.1.4 — Rounding and Truncation Errors
│   │   ├── 2.1.5 — Overflow and Underflow
│   │   └── 2.1.6 — Infinity and NaN Values
│   │
│   ├── Lesson 2.2 — Numerical Error and Stability
│   │   ├── 2.2.1 — Absolute Error
│   │   ├── 2.2.2 — Relative Error
│   │   ├── 2.2.3 — Error Propagation
│   │   ├── 2.2.4 — Catastrophic Cancellation
│   │   ├── 2.2.5 — Numerical Conditioning and Stability
│   │   └── 2.2.6 — Tolerances and Convergence Criteria
│   │
│   ├── Lesson 2.3 — Scientific Constants with scipy.constants
│   │   ├── 2.3.1 — Physical and Mathematical Constants
│   │   ├── 2.3.2 — SI Units and Prefixes
│   │   ├── 2.3.3 — Fundamental Physical Constants
│   │   ├── 2.3.4 — Accessing the Physical Constants Database
│   │   ├── 2.3.5 — Unit Conversion and Dimensional Consistency
│   │   └── 2.3.6 — Scientific Calculations Using Constants
│   │
│   ├── Lesson 2.4 — Special Mathematical Functions
│   │   ├── 2.4.1 — Introduction to scipy.special
│   │   ├── 2.4.2 — Gamma and Log-Gamma Functions
│   │   ├── 2.4.3 — Beta and Incomplete Beta Functions
│   │   ├── 2.4.4 — Error and Complementary Error Functions
│   │   ├── 2.4.5 — Factorials and Combinatorial Functions
│   │   └── 2.4.6 — Stable Evaluation of Special Functions
│   │
│   └── Lesson 2.5 — Advanced Special Functions
│       ├── 2.5.1 — Bessel Functions
│       ├── 2.5.2 — Modified Bessel Functions
│       ├── 2.5.3 — Orthogonal Polynomials
│       ├── 2.5.4 — Legendre and Chebyshev Polynomials
│       ├── 2.5.5 — Elliptic Integrals and Hypergeometric Functions
│       └── 2.5.6 — Stable Exponential and Logarithmic Functions
│
├── 03. Linear Algebra with scipy.linalg
│
│   ├── Lesson 3.1 — Linear Algebra Foundations
│   │   ├── 3.1.1 — Scalars, Vectors and Matrices
│   │   ├── 3.1.2 — Vector Spaces and Linear Combinations
│   │   ├── 3.1.3 — Matrix Multiplication
│   │   ├── 3.1.4 — Transpose and Identity Matrices
│   │   ├── 3.1.5 — Matrix Rank and Linear Independence
│   │   └── 3.1.6 — Vector and Matrix Norms
│   │
│   ├── Lesson 3.2 — Solving Linear Systems
│   │   ├── 3.2.1 — Representing Systems as Ax = b
│   │   ├── 3.2.2 — Gaussian Elimination
│   │   ├── 3.2.3 — Solving Systems with scipy.linalg.solve
│   │   ├── 3.2.4 — Triangular Systems with solve_triangular
│   │   ├── 3.2.5 — Determinants and Matrix Inversion
│   │   └── 3.2.6 — Singular and Ill-Conditioned Systems
│   │
│   ├── Lesson 3.3 — Matrix Factorization
│   │   ├── 3.3.1 — Matrix Decomposition Principles
│   │   ├── 3.3.2 — LU Decomposition
│   │   ├── 3.3.3 — Pivoting and Permutation Matrices
│   │   ├── 3.3.4 — Cholesky Decomposition
│   │   ├── 3.3.5 — QR Decomposition
│   │   └── 3.3.6 — Selecting a Factorization Method
│   │
│   ├── Lesson 3.4 — Eigenvalues and Singular Value Decomposition
│   │   ├── 3.4.1 — Eigenvalues and Eigenvectors
│   │   ├── 3.4.2 — Computing Eigenpairs with eig
│   │   ├── 3.4.3 — Symmetric and Hermitian Problems with eigh
│   │   ├── 3.4.4 — Singular Value Decomposition
│   │   ├── 3.4.5 — Low-Rank Matrix Approximation
│   │   ├── 3.4.6 — Matrix Pseudoinverse with pinv
│   │   └── 3.4.7 — Dimensionality Reduction Using SVD
│   │
│   └── Lesson 3.5 — Advanced Linear Algebra Operations
│       ├── 3.5.1 — Overdetermined and Underdetermined Systems
│       ├── 3.5.2 — Linear Least Squares with lstsq
│       ├── 3.5.3 — Orthogonal Projection and Null Spaces
│       ├── 3.5.4 — Structured and Banded Matrix Solvers
│       ├── 3.5.5 — Matrix Exponential and Matrix Functions
│       ├── 3.5.6 — Schur Decomposition and Generalized Eigenproblems
│       └── 3.5.7 — Numerical Residuals and Solution Verification
│
├── 04. Interpolation and Approximation
│
│   ├── Lesson 4.1 — Interpolation Foundations
│   │   ├── 4.1.1 — Discrete Data and Continuous Functions
│   │   ├── 4.1.2 — Interpolation Versus Extrapolation
│   │   ├── 4.1.3 — Nearest-Neighbor Interpolation
│   │   ├── 4.1.4 — Linear Interpolation
│   │   ├── 4.1.5 — Polynomial Interpolation
│   │   └── 4.1.6 — Interpolation Error and Data Sampling
│   │
│   ├── Lesson 4.2 — One-Dimensional Interpolation
│   │   ├── 4.2.1 — The scipy.interpolate Subpackage
│   │   ├── 4.2.2 — Piecewise Polynomial Interpolation
│   │   ├── 4.2.3 — CubicSpline Interpolation
│   │   ├── 4.2.4 — Shape-Preserving PchipInterpolator
│   │   ├── 4.2.5 — Akima Interpolation
│   │   └── 4.2.6 — Boundary Conditions and Extrapolation Control
│   │
│   ├── Lesson 4.3 — Spline Interpolation
│   │   ├── 4.3.1 — Piecewise Polynomials and Knots
│   │   ├── 4.3.2 — Continuity and Smoothness
│   │   ├── 4.3.3 — B-Spline Basis Functions
│   │   ├── 4.3.4 — Spline Construction with make_interp_spline
│   │   ├── 4.3.5 — Least-Squares and Smoothing Splines
│   │   └── 4.3.6 — Spline Differentiation and Integration
│   │
│   ├── Lesson 4.4 — Multidimensional Interpolation
│   │   ├── 4.4.1 — Regular and Irregular Data Grids
│   │   ├── 4.4.2 — RegularGridInterpolator
│   │   ├── 4.4.3 — Interpolation with interpn
│   │   ├── 4.4.4 — Scattered Data Interpolation with griddata
│   │   ├── 4.4.5 — Radial Basis Function Interpolation
│   │   └── 4.4.6 — Spatial Resolution and Interpolation Artifacts
│   │
│   └── Lesson 4.5 — Numerical Approximation and Resampling
│       ├── 4.5.1 — Interpolation Versus Smoothing
│       ├── 4.5.2 — Polynomial Approximation and Oscillation
│       ├── 4.5.3 — Resampling Unevenly Spaced Data
│       ├── 4.5.4 — Missing Data and Interpolation Limitations
│       ├── 4.5.5 — Comparing Interpolation Methods
│       └── 4.5.6 — Evaluating Approximation Quality
│
├── 05. Numerical Differentiation and Integration
│
│   ├── Lesson 5.1 — Numerical Differentiation
│   │   ├── 5.1.1 — Derivatives and Rates of Change
│   │   ├── 5.1.2 — Forward and Backward Differences
│   │   ├── 5.1.3 — Central Difference Approximation
│   │   ├── 5.1.4 — Higher-Order Derivatives
│   │   ├── 5.1.5 — Step Size and Numerical Error
│   │   └── 5.1.6 — Gradients, Jacobians and Hessians
│   │
│   ├── Lesson 5.2 — Numerical Integration Foundations
│   │   ├── 5.2.1 — Definite Integrals and Area Estimation
│   │   ├── 5.2.2 — Riemann Sums
│   │   ├── 5.2.3 — Trapezoidal Integration
│   │   ├── 5.2.4 — Simpson's Rule
│   │   ├── 5.2.5 — Gaussian Quadrature
│   │   └── 5.2.6 — Adaptive Integration and Error Estimation
│   │
│   ├── Lesson 5.3 — Integrating Mathematical Functions
│   │   ├── 5.3.1 — Introduction to scipy.integrate
│   │   ├── 5.3.2 — Single Integrals with quad
│   │   ├── 5.3.3 — Passing Additional Function Arguments
│   │   ├── 5.3.4 — Infinite Integration Limits
│   │   ├── 5.3.5 — Discontinuities and Singular Integrands
│   │   └── 5.3.6 — Vector-Valued Integrals with quad_vec
│   │
│   ├── Lesson 5.4 — Integrating Sampled Data
│   │   ├── 5.4.1 — Integration of Discrete Observations
│   │   ├── 5.4.2 — Integration with trapezoid
│   │   ├── 5.4.3 — Integration with simpson
│   │   ├── 5.4.4 — Cumulative Numerical Integration
│   │   ├── 5.4.5 — Unequally Spaced Sample Points
│   │   └── 5.4.6 — Sampling Density and Integration Accuracy
│   │
│   └── Lesson 5.5 — Multidimensional Numerical Integration
│       ├── 5.5.1 — Double and Triple Integral Concepts
│       ├── 5.5.2 — Double Integration with dblquad
│       ├── 5.5.3 — Triple Integration with tplquad
│       ├── 5.5.4 — Multiple Integrals with nquad
│       ├── 5.5.5 — Fixed Quadrature and High-Dimensional Challenges
│       └── 5.5.6 — Validating Numerical Integration Results
│
├── 06. Root Finding and Nonlinear Equations
│
│   ├── Lesson 6.1 — Root-Finding Foundations
│   │   ├── 6.1.1 — Mathematical Equations and Function Roots
│   │   ├── 6.1.2 — Graphical Interpretation of Roots
│   │   ├── 6.1.3 — Linear and Nonlinear Equations
│   │   ├── 6.1.4 — Bracketing and Open Methods
│   │   ├── 6.1.5 — Initial Guesses and Search Intervals
│   │   └── 6.1.6 — Root-Finding Convergence
│   │
│   ├── Lesson 6.2 — Bracketing Root-Finding Methods
│   │   ├── 6.2.1 — Intermediate Value Theorem
│   │   ├── 6.2.2 — Bisection Method
│   │   ├── 6.2.3 — Brent's Method
│   │   ├── 6.2.4 — Ridder's Method
│   │   ├── 6.2.5 — Root Finding with root_scalar
│   │   └── 6.2.6 — Bracket Selection and Convergence Guarantees
│   │
│   ├── Lesson 6.3 — Derivative-Based and Open Methods
│   │   ├── 6.3.1 — Newton-Raphson Method
│   │   ├── 6.3.2 — Secant Method
│   │   ├── 6.3.3 — Halley's Method
│   │   ├── 6.3.4 — Providing Analytical Derivatives
│   │   ├── 6.3.5 — Numerical Derivative Estimation
│   │   └── 6.3.6 — Sensitivity to Initial Conditions
│   │
│   ├── Lesson 6.4 — Systems of Nonlinear Equations
│   │   ├── 6.4.1 — Multivariable Functions and Residuals
│   │   ├── 6.4.2 — Jacobian Matrices
│   │   ├── 6.4.3 — Solving Equation Systems with root
│   │   ├── 6.4.4 — Solving Equation Systems with fsolve
│   │   ├── 6.4.5 — Hybrid and Broyden Methods
│   │   └── 6.4.6 — Multiple Solutions and Initial Guess Selection
│   │
│   └── Lesson 6.5 — Root-Finding Diagnostics and Applications
│       ├── 6.5.1 — Inspecting Solver Result Objects
│       ├── 6.5.2 — Absolute and Relative Solver Tolerances
│       ├── 6.5.3 — Detecting Non-Convergence
│       ├── 6.5.4 — Verifying Equation Residuals
│       ├── 6.5.5 — Solving Engineering Equilibrium Problems
│       └── 6.5.6 — Comparing Root-Finding Algorithms
│
├── 07. Mathematical Optimization with scipy.optimize
│
│   ├── Lesson 7.1 — Optimization Foundations
│   │   ├── 7.1.1 — Objective Functions and Decision Variables
│   │   ├── 7.1.2 — Minimization and Maximization
│   │   ├── 7.1.3 — Local and Global Optima
│   │   ├── 7.1.4 — Convex and Nonconvex Objectives
│   │   ├── 7.1.5 — Constraints and Feasible Regions
│   │   └── 7.1.6 — Gradients and Optimality Conditions
│   │
│   ├── Lesson 7.2 — Scalar and Multivariable Optimization
│   │   ├── 7.2.1 — Scalar Optimization with minimize_scalar
│   │   ├── 7.2.2 — Golden-Section and Brent Minimization
│   │   ├── 7.2.3 — Multivariable Optimization with minimize
│   │   ├── 7.2.4 — Nelder-Mead and Powell Methods
│   │   ├── 7.2.5 — Conjugate Gradient and BFGS
│   │   ├── 7.2.6 — Newton and Trust-Region Methods
│   │   └── 7.2.7 — Selecting an Unconstrained Optimization Method
│   │
│   ├── Lesson 7.3 — Constrained Optimization
│   │   ├── 7.3.1 — Variable Bounds
│   │   ├── 7.3.2 — Equality and Inequality Constraints
│   │   ├── 7.3.3 — LinearConstraint and NonlinearConstraint
│   │   ├── 7.3.4 — Bound-Constrained Optimization with L-BFGS-B
│   │   ├── 7.3.5 — Sequential Least Squares Programming
│   │   ├── 7.3.6 — Constrained Trust-Region Optimization
│   │   └── 7.3.7 — Feasibility and Constraint Violation Verification
│   │
│   ├── Lesson 7.4 — Linear and Mixed-Integer Programming
│   │   ├── 7.4.1 — Linear Objective Functions
│   │   ├── 7.4.2 — Representing Linear Constraints as Matrices
│   │   ├── 7.4.3 — Linear Programming with linprog
│   │   ├── 7.4.4 — Simplex and Interior-Point Concepts
│   │   ├── 7.4.5 — Infeasible and Unbounded Problems
│   │   ├── 7.4.6 — Mixed-Integer Linear Programming with milp
│   │   └── 7.4.7 — Resource Allocation and Assignment Problems
│   │
│   └── Lesson 7.5 — Global Optimization
│       ├── 7.5.1 — Local Minima and Multimodal Objectives
│       ├── 7.5.2 — Differential Evolution
│       ├── 7.5.3 — Basin-Hopping Optimization
│       ├── 7.5.4 — Dual Annealing
│       ├── 7.5.5 — Simplicial Homology Global Optimization
│       ├── 7.5.6 — Stochastic Search and Reproducibility
│       └── 7.5.7 — Optimization Cost and Solution Quality
│
├── 08. Least Squares, Regression and Curve Fitting
│
│   ├── Lesson 8.1 — Model Fitting Foundations
│   │   ├── 8.1.1 — Observed Data and Mathematical Models
│   │   ├── 8.1.2 — Independent and Dependent Variables
│   │   ├── 8.1.3 — Model Parameters and Predictions
│   │   ├── 8.1.4 — Residuals and Prediction Errors
│   │   ├── 8.1.5 — Sum of Squared Residuals
│   │   └── 8.1.6 — Parameter Estimation as Optimization
│   │
│   ├── Lesson 8.2 — Linear Regression and Least Squares
│   │   ├── 8.2.1 — Simple Linear Regression
│   │   ├── 8.2.2 — Slope and Intercept Estimation
│   │   ├── 8.2.3 — Linear Regression with scipy.stats.linregress
│   │   ├── 8.2.4 — Multiple Linear Regression and Design Matrices
│   │   ├── 8.2.5 — Weighted Linear Least Squares
│   │   └── 8.2.6 — Residual Analysis and Regression Assumptions
│   │
│   ├── Lesson 8.3 — Nonlinear Least Squares
│   │   ├── 8.3.1 — Nonlinear Parametric Models
│   │   ├── 8.3.2 — Residual Functions
│   │   ├── 8.3.3 — Optimization with least_squares
│   │   ├── 8.3.4 — Gauss-Newton and Levenberg-Marquardt Methods
│   │   ├── 8.3.5 — Parameter Bounds and Trust-Region Methods
│   │   └── 8.3.6 — Robust Loss Functions and Outlier Influence
│   │
│   ├── Lesson 8.4 — Nonlinear Curve Fitting
│   │   ├── 8.4.1 — Exponential, Logarithmic and Logistic Models
│   │   ├── 8.4.2 — Curve Fitting with curve_fit
│   │   ├── 8.4.3 — Initial Parameter Estimation
│   │   ├── 8.4.4 — Weighted Curve Fitting with sigma
│   │   ├── 8.4.5 — Parameter Covariance and Standard Errors
│   │   └── 8.4.6 — Identifiability and Correlated Parameters
│   │
│   └── Lesson 8.5 — Model Evaluation and Fitting Diagnostics
│       ├── 8.5.1 — Mean Squared Error and Root Mean Squared Error
│       ├── 8.5.2 — Mean Absolute Error and R-Squared
│       ├── 8.5.3 — Residual Plots and Systematic Errors
│       ├── 8.5.4 — Confidence and Prediction Uncertainty
│       ├── 8.5.5 — Overfitting and Validation Data
│       └── 8.5.6 — Model Selection and Fitting Limitations
│
├── 09. Probability, Distributions and Statistical Inference
│
│   ├── Lesson 9.1 — Probability and Descriptive Statistics
│   │   ├── 9.1.1 — Samples, Populations and Observations
│   │   ├── 9.1.2 — Random Variables and Probability
│   │   ├── 9.1.3 — Mean, Median and Measures of Dispersion
│   │   ├── 9.1.4 — Variance and Standard Deviation
│   │   ├── 9.1.5 — Skewness, Kurtosis and Distribution Shape
│   │   └── 9.1.6 — Descriptive Statistics with scipy.stats
│   │
│   ├── Lesson 9.2 — Probability Distributions
│   │   ├── 9.2.1 — Discrete and Continuous Distributions
│   │   ├── 9.2.2 — Probability Mass and Density Functions
│   │   ├── 9.2.3 — Cumulative Distribution and Survival Functions
│   │   ├── 9.2.4 — Quantiles and Percent-Point Functions
│   │   ├── 9.2.5 — Bernoulli, Binomial and Poisson Distributions
│   │   ├── 9.2.6 — Normal, Uniform and Exponential Distributions
│   │   ├── 9.2.7 — Beta, Gamma and Lognormal Distributions
│   │   └── 9.2.8 — Student's t, Chi-Square and F Distributions
│   │
│   ├── Lesson 9.3 — Random Sampling and Distribution Estimation
│   │   ├── 9.3.1 — Random Variate Generation with rvs
│   │   ├── 9.3.2 — Random Generators and Reproducibility
│   │   ├── 9.3.3 — Sampling Distributions and Central Limit Theorem
│   │   ├── 9.3.4 — Distribution Parameters and Maximum Likelihood
│   │   ├── 9.3.5 — Fitting Probability Distributions
│   │   ├── 9.3.6 — Kernel Density Estimation with gaussian_kde
│   │   └── 9.3.7 — Confidence Intervals and Bootstrap Resampling
│   │
│   ├── Lesson 9.4 — Statistical Hypothesis Testing
│   │   ├── 9.4.1 — Null and Alternative Hypotheses
│   │   ├── 9.4.2 — Test Statistics and P-Values
│   │   ├── 9.4.3 — Significance Levels and Statistical Errors
│   │   ├── 9.4.4 — One-Sample, Independent and Paired t-Tests
│   │   ├── 9.4.5 — Analysis of Variance with f_oneway
│   │   ├── 9.4.6 — Chi-Square Tests and Contingency Tables
│   │   ├── 9.4.7 — Mann-Whitney, Wilcoxon and Kruskal-Wallis Tests
│   │   └── 9.4.8 — Effect Sizes, Statistical Power and Test Assumptions
│   │
│   └── Lesson 9.5 — Association and Advanced Statistical Methods
│       ├── 9.5.1 — Covariance and Correlation
│       ├── 9.5.2 — Pearson, Spearman and Kendall Correlations
│       ├── 9.5.3 — Normality and Goodness-of-Fit Tests
│       ├── 9.5.4 — Permutation and Monte Carlo Tests
│       ├── 9.5.5 — Multiple Testing and False Discovery Rate
│       ├── 9.5.6 — Missing Data and Robust Statistical Measures
│       ├── 9.5.7 — Distribution Distance and Statistical Comparison
│       └── 9.5.8 — Selecting and Interpreting Statistical Methods
│
├── 10. Fourier Analysis and Digital Signal Processing
│
│   ├── Lesson 10.1 — Signals, Sampling and Frequency Foundations
│   │   ├── 10.1.1 — Continuous and Discrete Signals
│   │   ├── 10.1.2 — Amplitude, Frequency and Phase
│   │   ├── 10.1.3 — Sampling Rate and Sampling Period
│   │   ├── 10.1.4 — Nyquist Sampling Criterion and Aliasing
│   │   ├── 10.1.5 — Time-Domain and Frequency-Domain Representations
│   │   └── 10.1.6 — Generating Synthetic Signals
│   │
│   ├── Lesson 10.2 — Fourier Transforms with scipy.fft
│   │   ├── 10.2.1 — Fourier Series and Frequency Decomposition
│   │   ├── 10.2.2 — Discrete Fourier Transform
│   │   ├── 10.2.3 — Fast Fourier Transform
│   │   ├── 10.2.4 — Forward and Inverse FFT
│   │   ├── 10.2.5 — Real-Valued FFT with rfft and irfft
│   │   ├── 10.2.6 — Frequency Bins, fftfreq and fftshift
│   │   ├── 10.2.7 — Magnitude, Phase and Spectral Normalization
│   │   └── 10.2.8 — Multidimensional FFT and FFT-Based Computation
│   │
│   ├── Lesson 10.3 — Signal Convolution and Filtering
│   │   ├── 10.3.1 — Convolution and Impulse Response
│   │   ├── 10.3.2 — Discrete Convolution with convolve
│   │   ├── 10.3.3 — FFT-Based Convolution
│   │   ├── 10.3.4 — Correlation and Signal Alignment
│   │   ├── 10.3.5 — FIR and IIR Filters
│   │   ├── 10.3.6 — Low-Pass, High-Pass and Band-Pass Filters
│   │   ├── 10.3.7 — Filter Design with firwin and butter
│   │   └── 10.3.8 — Applying Filters and Zero-Phase Filtering
│   │
│   ├── Lesson 10.4 — Spectral and Time-Frequency Analysis
│   │   ├── 10.4.1 — Spectral Leakage and Window Functions
│   │   ├── 10.4.2 — Power Spectral Density
│   │   ├── 10.4.3 — Periodogram and Welch's Method
│   │   ├── 10.4.4 — Short-Time Fourier Transform
│   │   ├── 10.4.5 — Spectrogram Construction and Interpretation
│   │   ├── 10.4.6 — Frequency Resolution and Time Resolution
│   │   └── 10.4.7 — Lomb-Scargle Analysis of Uneven Samples
│   │
│   └── Lesson 10.5 — Signal Analysis and Practical Processing
│       ├── 10.5.1 — Signal Detrending and Baseline Removal
│       ├── 10.5.2 — Peak Detection with find_peaks
│       ├── 10.5.3 — Peak Height, Prominence and Width
│       ├── 10.5.4 — Savitzky-Golay Smoothing
│       ├── 10.5.5 — Signal Resampling and Decimation
│       ├── 10.5.6 — Hilbert Transform and Signal Envelopes
│       └── 10.5.7 — Signal Denoising and Processing Validation
│
├── 11. Differential Equations and Dynamical Systems
│
│   ├── Lesson 11.1 — Differential Equation Foundations
│   │   ├── 11.1.1 — Differential Equations and Rates of Change
│   │   ├── 11.1.2 — Ordinary and Partial Differential Equations
│   │   ├── 11.1.3 — First-Order and Higher-Order Equations
│   │   ├── 11.1.4 — Initial and Boundary Conditions
│   │   ├── 11.1.5 — Analytical Versus Numerical Solutions
│   │   └── 11.1.6 — Representing Dynamical Systems as State Variables
│   │
│   ├── Lesson 11.2 — Numerical ODE Solution Methods
│   │   ├── 11.2.1 — Euler's Method
│   │   ├── 11.2.2 — Improved Euler and Midpoint Methods
│   │   ├── 11.2.3 — Runge-Kutta Methods
│   │   ├── 11.2.4 — Explicit and Implicit Integration Methods
│   │   ├── 11.2.5 — Local and Global Truncation Errors
│   │   └── 11.2.6 — Adaptive Step Size and Error Control
│   │
│   ├── Lesson 11.3 — Initial Value Problems with solve_ivp
│   │   ├── 11.3.1 — Constructing the Derivative Function
│   │   ├── 11.3.2 — Defining Time Intervals and Initial States
│   │   ├── 11.3.3 — Solving Initial Value Problems
│   │   ├── 11.3.4 — Evaluation Points and Dense Output
│   │   ├── 11.3.5 — Coupled Systems of Differential Equations
│   │   ├── 11.3.6 — Event Detection and Terminal Events
│   │   └── 11.3.7 — Interpreting and Visualizing Solver Results
│   │
│   ├── Lesson 11.4 — Stiff Equations and Solver Selection
│   │   ├── 11.4.1 — Stiff and Non-Stiff Differential Equations
│   │   ├── 11.4.2 — Explicit RK23, RK45 and DOP853 Methods
│   │   ├── 11.4.3 — Implicit Radau and BDF Methods
│   │   ├── 11.4.4 — Automatic Stiffness Handling with LSODA
│   │   ├── 11.4.5 — Jacobian Matrices and Jacobian Sparsity
│   │   ├── 11.4.6 — Absolute and Relative Error Tolerances
│   │   └── 11.4.7 — Diagnosing Solver Failures and Instability
│   │
│   └── Lesson 11.5 — Boundary Value Problems and PDE Approximation
│       ├── 11.5.1 — Boundary Value Problem Formulation
│       ├── 11.5.2 — Solving Boundary Problems with solve_bvp
│       ├── 11.5.3 — Initial Mesh and Solution Estimates
│       ├── 11.5.4 — Unknown Parameters and Boundary Residuals
│       ├── 11.5.5 — Spatial Discretization with Finite Differences
│       ├── 11.5.6 — Method of Lines for Time-Dependent PDEs
│       └── 11.5.7 — Simulating Physical and Engineering Systems
│
├── 12. Sparse Arrays, Sparse Linear Algebra and Graph Algorithms
│
│   ├── Lesson 12.1 — Sparse Data Representation
│   │   ├── 12.1.1 — Dense Versus Sparse Arrays
│   │   ├── 12.1.2 — Nonzero Entries and Sparsity
│   │   ├── 12.1.3 — Memory Requirements of Sparse Data
│   │   ├── 12.1.4 — Sparse Arrays with scipy.sparse
│   │   ├── 12.1.5 — Sparse Array and Legacy Sparse Matrix Interfaces
│   │   └── 12.1.6 — Applications of Sparse Numerical Computing
│   │
│   ├── Lesson 12.2 — Sparse Storage Formats
│   │   ├── 12.2.1 — Coordinate Format (COO)
│   │   ├── 12.2.2 — Compressed Sparse Row Format (CSR)
│   │   ├── 12.2.3 — Compressed Sparse Column Format (CSC)
│   │   ├── 12.2.4 — List of Lists and Dictionary of Keys Formats
│   │   ├── 12.2.5 — Diagonal and Block Sparse Formats
│   │   ├── 12.2.6 — Sparse Format Conversion
│   │   └── 12.2.7 — Selecting an Appropriate Sparse Format
│   │
│   ├── Lesson 12.3 — Sparse Array Construction and Operations
│   │   ├── 12.3.1 — Building Sparse Arrays from Coordinates
│   │   ├── 12.3.2 — Diagonal and Identity Sparse Arrays
│   │   ├── 12.3.3 — Block Sparse Array Construction
│   │   ├── 12.3.4 — Sparse Indexing and Slicing
│   │   ├── 12.3.5 — Sparse Arithmetic and Matrix Multiplication
│   │   ├── 12.3.6 — Explicit Zeros and Duplicate Coordinates
│   │   └── 12.3.7 — Sparsity Preservation and Accidental Densification
│   │
│   ├── Lesson 12.4 — Sparse Linear Algebra
│   │   ├── 12.4.1 — Sparse Linear Systems with spsolve
│   │   ├── 12.4.2 — Sparse LU Factorization
│   │   ├── 12.4.3 — Iterative Solvers and Conjugate Gradient
│   │   ├── 12.4.4 — GMRES and BiCGSTAB Methods
│   │   ├── 12.4.5 — Preconditioning and Convergence
│   │   ├── 12.4.6 — Sparse Least Squares with lsqr and lsmr
│   │   ├── 12.4.7 — Sparse Eigenvalues and Singular Values
│   │   └── 12.4.8 — Matrix-Free Computation with LinearOperator
│   │
│   └── Lesson 12.5 — Sparse Graph Algorithms
│       ├── 12.5.1 — Graphs, Vertices and Edges
│       ├── 12.5.2 — Adjacency Matrices and Directed Graphs
│       ├── 12.5.3 — Graph Representation with scipy.sparse.csgraph
│       ├── 12.5.4 — Connected Components and Graph Traversals
│       ├── 12.5.5 — Dijkstra and Shortest-Path Algorithms
│       ├── 12.5.6 — Minimum Spanning Trees
│       ├── 12.5.7 — Graph Laplacians
│       └── 12.5.8 — Maximum Flow and Graph Matching
│
├── 13. Spatial Computing, Computational Geometry and Clustering
│
│   ├── Lesson 13.1 — Spatial Data and Distance Metrics
│   │   ├── 13.1.1 — Points, Coordinates and Feature Spaces
│   │   ├── 13.1.2 — Euclidean and Manhattan Distances
│   │   ├── 13.1.3 — Minkowski and Chebyshev Distances
│   │   ├── 13.1.4 — Cosine and Correlation Distances
│   │   ├── 13.1.5 — Hamming and Jaccard Distances
│   │   ├── 13.1.6 — Mahalanobis Distance
│   │   └── 13.1.7 — Feature Scaling and Distance Metric Selection
│   │
│   ├── Lesson 13.2 — Distance Matrices and Nearest Neighbors
│   │   ├── 13.2.1 — Pairwise Distance Calculation
│   │   ├── 13.2.2 — Condensed Distance Matrices with pdist
│   │   ├── 13.2.3 — Cross-Dataset Distances with cdist
│   │   ├── 13.2.4 — Distance Matrix Conversion with squareform
│   │   ├── 13.2.5 — K-Dimensional Tree Construction
│   │   ├── 13.2.6 — Nearest-Neighbor Queries with KDTree
│   │   └── 13.2.7 — Radius Queries and Spatial Search Performance
│   │
│   ├── Lesson 13.3 — Computational Geometry and Spatial Transformations
│   │   ├── 13.3.1 — Convex Hulls
│   │   ├── 13.3.2 — Delaunay Triangulation
│   │   ├── 13.3.3 — Voronoi Diagrams
│   │   ├── 13.3.4 — Halfspace Intersection
│   │   ├── 13.3.5 — Degenerate Geometry and Numerical Precision
│   │   ├── 13.3.6 — Three-Dimensional Rotations and Quaternions
│   │   └── 13.3.7 — Rotation Composition and Interpolation
│   │
│   ├── Lesson 13.4 — Vector Quantization and K-Means Clustering
│   │   ├── 13.4.1 — Unsupervised Learning and Cluster Formation
│   │   ├── 13.4.2 — Centroids and Centroid-Based Clustering
│   │   ├── 13.4.3 — Feature Scaling with whiten
│   │   ├── 13.4.4 — Vector Quantization with vq
│   │   ├── 13.4.5 — K-Means with kmeans and kmeans2
│   │   ├── 13.4.6 — Centroid Initialization and Empty Clusters
│   │   └── 13.4.7 — Cluster Distortion and Algorithm Convergence
│   │
│   └── Lesson 13.5 — Hierarchical Clustering
│       ├── 13.5.1 — Agglomerative Clustering
│       ├── 13.5.2 — Single, Complete and Average Linkage
│       ├── 13.5.3 — Ward Linkage and Its Distance Requirements
│       ├── 13.5.4 — Building Cluster Hierarchies with linkage
│       ├── 13.5.5 — Dendrogram Construction and Interpretation
│       ├── 13.5.6 — Extracting Flat Clusters with fcluster
│       └── 13.5.7 — Cluster Validation and Cophenetic Correlation
│
├── 14. Multidimensional Image Processing and Scientific Data I/O
│
│   ├── Lesson 14.1 — Multidimensional Image Foundations
│   │   ├── 14.1.1 — Images as Multidimensional Arrays
│   │   ├── 14.1.2 — Pixels, Voxels and Intensity Values
│   │   ├── 14.1.3 — Grayscale and Multichannel Images
│   │   ├── 14.1.4 — Spatial Resolution and Array Coordinates
│   │   ├── 14.1.5 — Image Data Types and Intensity Ranges
│   │   └── 14.1.6 — Introduction to scipy.ndimage
│   │
│   ├── Lesson 14.2 — Image Filtering and Feature Extraction
│   │   ├── 14.2.1 — Neighborhood Operations and Filter Kernels
│   │   ├── 14.2.2 — Uniform and Gaussian Filters
│   │   ├── 14.2.3 — Median and Rank Filters
│   │   ├── 14.2.4 — Image Convolution and Correlation
│   │   ├── 14.2.5 — Sobel, Prewitt and Laplacian Operators
│   │   ├── 14.2.6 — Gaussian Derivatives and Edge Detection
│   │   └── 14.2.7 — Boundary Handling and Filtering Artifacts
│   │
│   ├── Lesson 14.3 — Image Transformation and Resampling
│   │   ├── 14.3.1 — Image Coordinate Transformations
│   │   ├── 14.3.2 — Image Translation with shift
│   │   ├── 14.3.3 — Scaling and Resizing with zoom
│   │   ├── 14.3.4 — Image Rotation
│   │   ├── 14.3.5 — Affine Transformations
│   │   ├── 14.3.6 — Coordinate Mapping with map_coordinates
│   │   └── 14.3.7 — Interpolation Order and Resampling Quality
│   │
│   ├── Lesson 14.4 — Morphology, Segmentation and Measurements
│   │   ├── 14.4.1 — Thresholding and Binary Images
│   │   ├── 14.4.2 — Structuring Elements
│   │   ├── 14.4.3 — Binary Erosion and Dilation
│   │   ├── 14.4.4 — Opening, Closing and Hole Filling
│   │   ├── 14.4.5 — Connected Component Labeling
│   │   ├── 14.4.6 — Distance Transforms
│   │   ├── 14.4.7 — Object Centroids and Region Measurements
│   │   └── 14.4.8 — Multidimensional Image Analysis Workflows
│   │
│   └── Lesson 14.5 — Scientific Data Input and Output
│       ├── 14.5.1 — Scientific File Formats and Data Representation
│       ├── 14.5.2 — Reading and Writing MATLAB MAT Files
│       ├── 14.5.3 — Reading and Writing Matrix Market Files
│       ├── 14.5.4 — WAV Audio File Input and Output
│       ├── 14.5.5 — NetCDF and Scientific Metadata
│       ├── 14.5.6 — Fortran Files and Binary Data
│       └── 14.5.7 — Shape, Data Type and Data Integrity Verification
│
└── 15. Scientific Simulation, Performance and Applied Projects
    │
    ├── Lesson 15.1 — Monte Carlo and Quasi-Monte Carlo Methods
    │   ├── 15.1.1 — Randomized Numerical Simulation
    │   ├── 15.1.2 — Monte Carlo Estimation
    │   ├── 15.1.3 — Simulating Uncertain Model Inputs
    │   ├── 15.1.4 — Low-Discrepancy Sequences
    │   ├── 15.1.5 — Sobol and Halton Sampling with scipy.stats.qmc
    │   ├── 15.1.6 — Latin Hypercube Sampling
    │   ├── 15.1.7 — Sampling-Based Numerical Integration
    │   └── 15.1.8 — Estimation Error and Convergence Analysis
    │
    ├── Lesson 15.2 — Numerical Performance Optimization
    │   ├── 15.2.1 — Computational Complexity and Memory Cost
    │   ├── 15.2.2 — Vectorization Versus Python Loops
    │   ├── 15.2.3 — BLAS and LAPACK Computational Backends
    │   ├── 15.2.4 — Array Memory Layout and Data Copies
    │   ├── 15.2.5 — Dense Versus Sparse Algorithm Performance
    │   ├── 15.2.6 — Parallel Execution and Thread Management
    │   └── 15.2.7 — Benchmarking Numerical Algorithms
    │
    ├── Lesson 15.3 — Reliable Scientific Software Development
    │   ├── 15.3.1 — Designing Reusable Scientific Functions
    │   ├── 15.3.2 — Input Validation and Shape Compatibility
    │   ├── 15.3.3 — Checking Numerical Results Against Known Solutions
    │   ├── 15.3.4 — Floating-Point Assertions and Error Tolerances
    │   ├── 15.3.5 — Reproducible Random Experiments
    │   ├── 15.3.6 — Sensitivity Analysis and Uncertainty Propagation
    │   ├── 15.3.7 — Dependency Management and Reproducible Environments
    │   └── 15.3.8 — Documenting Assumptions and Numerical Limitations
    │
    ├── Lesson 15.4 — Applied Scientific Computing Projects
    │   ├── 15.4.1 — Project: Solving Structural Equilibrium Systems
    │   ├── 15.4.2 — Project: Fitting an Experimental Growth Model
    │   ├── 15.4.3 — Project: Optimizing Resource Allocation
    │   ├── 15.4.4 — Project: Filtering and Analyzing Sensor Signals
    │   ├── 15.4.5 — Project: Simulating a Mechanical Oscillator
    │   ├── 15.4.6 — Project: Clustering Spatial Observations
    │   └── 15.4.7 — Project: Image Segmentation and Object Measurement
    │
    └── Lesson 15.5 — End-to-End Scientific Computing Capstone
        ├── 15.5.1 — Defining a Scientific Computational Problem
        ├── 15.5.2 — Collecting and Validating Input Data
        ├── 15.5.3 — Selecting Mathematical Models and Assumptions
        ├── 15.5.4 — Selecting Appropriate SciPy Algorithms
        ├── 15.5.5 — Implementing the Numerical Computing Pipeline
        ├── 15.5.6 — Parameter Estimation and Model Calibration
        ├── 15.5.7 — Verifying Accuracy and Quantifying Uncertainty
        ├── 15.5.8 — Visualizing and Interpreting Scientific Results
        └── 15.5.9 — Delivering a Reproducible Scientific Application
```

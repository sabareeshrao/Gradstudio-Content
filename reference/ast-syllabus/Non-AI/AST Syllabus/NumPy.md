# NumPy — Syllabus

**AST-style hierarchical knowledge tree | Beginner → Advanced**

- **Category:** Data Science & Mathematics
- **Sections:** 13
- **Lessons:** 65
- **Sublessons:** 325
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.
- Treat NumPy as an independent curriculum covering array mechanics, numerical and scientific computing, memory, performance and practical projects.

## Complete syllabus tree

```text
NumPy
│
├── 01. NumPy Foundations
│
│   ├── Lesson 1.1 — Introduction to NumPy
│   │   ├── 1.1.1 — What Is NumPy?
│   │   ├── 1.1.2 — The Python Numerical Computing Ecosystem
│   │   ├── 1.1.3 — Python Lists vs. NumPy Arrays
│   │   ├── 1.1.4 — Vectorized Numerical Computing
│   │   └── 1.1.5 — Common NumPy Applications
│   │
│   ├── Lesson 1.2 — Installation and Setup
│   │   ├── 1.2.1 — Installing NumPy
│   │   ├── 1.2.2 — Importing numpy as np
│   │   ├── 1.2.3 — Using NumPy in Python Scripts
│   │   ├── 1.2.4 — Using NumPy in Jupyter Notebooks
│   │   └── 1.2.5 — Checking the NumPy Environment
│   │
│   ├── Lesson 1.3 — Understanding the ndarray
│   │   ├── 1.3.1 — Elements and Homogeneous Data Types
│   │   ├── 1.3.2 — One-Dimensional Arrays
│   │   ├── 1.3.3 — Two-Dimensional Arrays
│   │   ├── 1.3.4 — Multidimensional Arrays
│   │   └── 1.3.5 — Scalars, Vectors, Matrices and Tensors
│   │
│   ├── Lesson 1.4 — Array Properties and Metadata
│   │   ├── 1.4.1 — Shape and Dimensions
│   │   ├── 1.4.2 — Array Size and Length
│   │   ├── 1.4.3 — Data Type and Item Size
│   │   ├── 1.4.4 — Memory Usage with nbytes
│   │   └── 1.4.5 — Inspecting Arrays
│   │
│   └── Lesson 1.5 — First Array Computations
│       ├── 1.5.1 — Creating Arrays from Lists
│       ├── 1.5.2 — Elementwise Arithmetic
│       ├── 1.5.3 — Array and Scalar Operations
│       ├── 1.5.4 — Comparing Array Values
│       └── 1.5.5 — Inspecting Computation Results
│
├── 02. Array Creation and Data Types
│
│   ├── Lesson 2.1 — Creating Arrays from Existing Data
│   │   ├── 2.1.1 — Using array and asarray
│   │   ├── 2.1.2 — Nested Sequences
│   │   ├── 2.1.3 — Copying Input Data
│   │   ├── 2.1.4 — Converting Sequences into Arrays
│   │   └── 2.1.5 — Handling Inconsistent Input Shapes
│   │
│   ├── Lesson 2.2 — Creating Arrays with Initial Values
│   │   ├── 2.2.1 — zeros, ones and empty
│   │   ├── 2.2.2 — full and Constant-Filled Arrays
│   │   ├── 2.2.3 — Identity Matrices with eye
│   │   ├── 2.2.4 — Array Creation with like Functions
│   │   └── 2.2.5 — Choosing Initialization Methods
│   │
│   ├── Lesson 2.3 — Creating Numerical Sequences
│   │   ├── 2.3.1 — Using arange
│   │   ├── 2.3.2 — Using linspace
│   │   ├── 2.3.3 — Using logspace and geomspace
│   │   ├── 2.3.4 — Step Size and Sample Count
│   │   └── 2.3.5 — Floating-Point Range Pitfalls
│   │
│   ├── Lesson 2.4 — Numerical Data Types and Casting
│   │   ├── 2.4.1 — Integer and Unsigned Integer Types
│   │   ├── 2.4.2 — Floating-Point and Complex Types
│   │   ├── 2.4.3 — Boolean Data Types
│   │   ├── 2.4.4 — Explicit Casting with astype
│   │   └── 2.4.5 — Type Promotion and Casting Rules
│   │
│   └── Lesson 2.5 — Specialized Data Types
│       ├── 2.5.1 — Fixed-Width Strings
│       ├── 2.5.2 — Datetime64 and Timedelta64
│       ├── 2.5.3 — Structured Arrays and Named Fields
│       ├── 2.5.4 — Object Arrays and Their Limitations
│       └── 2.5.5 — Choosing Appropriate Data Types
│
├── 03. Indexing, Slicing and Selection
│
│   ├── Lesson 3.1 — Basic Array Indexing
│   │   ├── 3.1.1 — Zero-Based Indexing
│   │   ├── 3.1.2 — Negative Indexing
│   │   ├── 3.1.3 — Accessing Matrix Elements
│   │   ├── 3.1.4 — Multidimensional Index Tuples
│   │   └── 3.1.5 — Index Bounds and Errors
│   │
│   ├── Lesson 3.2 — Array Slicing
│   │   ├── 3.2.1 — Start, Stop and Step
│   │   ├── 3.2.2 — Slicing Rows and Columns
│   │   ├── 3.2.3 — Negative Steps and Reversal
│   │   ├── 3.2.4 — Multidimensional Slicing
│   │   └── 3.2.5 — Slice Assignment
│   │
│   ├── Lesson 3.3 — Boolean Indexing and Filtering
│   │   ├── 3.3.1 — Creating Boolean Masks
│   │   ├── 3.3.2 — Filtering with Conditions
│   │   ├── 3.3.3 — Combining Masks with Logical Operators
│   │   ├── 3.3.4 — Assigning Values Through Masks
│   │   └── 3.3.5 — Filtering Missing and Invalid Values
│   │
│   ├── Lesson 3.4 — Integer Array and Advanced Indexing
│   │   ├── 3.4.1 — Selecting Multiple Indices
│   │   ├── 3.4.2 — Selecting Rows and Columns
│   │   ├── 3.4.3 — Paired Index Arrays
│   │   ├── 3.4.4 — Selecting Cartesian Combinations with ix_
│   │   └── 3.4.5 — Gathering Values with take and take_along_axis
│   │
│   └── Lesson 3.5 — Conditional Selection and Updates
│       ├── 3.5.1 — Using where
│       ├── 3.5.2 — Using select for Multiple Conditions
│       ├── 3.5.3 — Using nonzero and argwhere
│       ├── 3.5.4 — Conditional Assignment with putmask
│       └── 3.5.5 — Scatter Updates and Repeated Indices
│
├── 04. Array Shapes and Broadcasting
│
│   ├── Lesson 4.1 — Reshaping Arrays
│   │   ├── 4.1.1 — Reshape and Element Count
│   │   ├── 4.1.2 — Inferring Dimensions with -1
│   │   ├── 4.1.3 — Flattening with ravel and flatten
│   │   ├── 4.1.4 — Adding Dimensions with expand_dims
│   │   └── 4.1.5 — Removing Singleton Dimensions with squeeze
│   │
│   ├── Lesson 4.2 — Transposing and Moving Axes
│   │   ├── 4.2.1 — Matrix Transposition
│   │   ├── 4.2.2 — Transposing Multidimensional Arrays
│   │   ├── 4.2.3 — Using swapaxes
│   │   ├── 4.2.4 — Using moveaxis
│   │   └── 4.2.5 — Understanding Axis Reordering
│   │
│   ├── Lesson 4.3 — Combining Arrays
│   │   ├── 4.3.1 — Concatenation Along Existing Axes
│   │   ├── 4.3.2 — Stacking Along New Axes
│   │   ├── 4.3.3 — Vertical and Horizontal Stacking
│   │   ├── 4.3.4 — Column and Depth Stacking
│   │   └── 4.3.5 — Compatibility of Array Shapes
│   │
│   ├── Lesson 4.4 — Splitting and Repeating Arrays
│   │   ├── 4.4.1 — Splitting Arrays with split and array_split
│   │   ├── 4.4.2 — Splitting Rows and Columns
│   │   ├── 4.4.3 — Repeating Elements with repeat
│   │   ├── 4.4.4 — Tiling Arrays with tile
│   │   └── 4.4.5 — Padding Arrays with pad
│   │
│   └── Lesson 4.5 — Broadcasting Mechanics
│       ├── 4.5.1 — Comparing Shapes from the Right
│       ├── 4.5.2 — Singleton Dimension Expansion
│       ├── 4.5.3 — Scalar Broadcasting
│       ├── 4.5.4 — Broadcasting Row and Column Vectors
│       └── 4.5.5 — Diagnosing Broadcasting Errors
│
├── 05. Universal Functions and Array Operations
│
│   ├── Lesson 5.1 — Universal Functions
│   │   ├── 5.1.1 — What Is a Ufunc?
│   │   ├── 5.1.2 — Elementwise Inputs and Outputs
│   │   ├── 5.1.3 — Unary and Binary Ufuncs
│   │   ├── 5.1.4 — Using out and where Parameters
│   │   └── 5.1.5 — Ufunc Reduction and Accumulation
│   │
│   ├── Lesson 5.2 — Arithmetic and Mathematical Functions
│   │   ├── 5.2.1 — Addition, Subtraction and Multiplication
│   │   ├── 5.2.2 — Division, Remainder and Powers
│   │   ├── 5.2.3 — Absolute Values and Sign
│   │   ├── 5.2.4 — Rounding, Floor and Ceiling
│   │   └── 5.2.5 — Clipping Numerical Values
│   │
│   ├── Lesson 5.3 — Exponential, Logarithmic and Trigonometric Functions
│   │   ├── 5.3.1 — Exponential Functions
│   │   ├── 5.3.2 — Natural and Base-Specific Logarithms
│   │   ├── 5.3.3 — Sine, Cosine and Tangent
│   │   ├── 5.3.4 — Inverse Trigonometric Functions
│   │   └── 5.3.5 — Degree and Radian Conversion
│   │
│   ├── Lesson 5.4 — Comparison and Logical Operations
│   │   ├── 5.4.1 — Elementwise Comparison Operators
│   │   ├── 5.4.2 — Logical AND, OR and NOT
│   │   ├── 5.4.3 — Testing Equality with array_equal
│   │   ├── 5.4.4 — Approximate Equality with isclose and allclose
│   │   └── 5.4.5 — Bitwise Operations on Integers
│   │
│   └── Lesson 5.5 — Numerical Validity and Special Values
│       ├── 5.5.1 — NaN and Infinity
│       ├── 5.5.2 — Detecting Finite Values
│       ├── 5.5.3 — Invalid Arithmetic and Division by Zero
│       ├── 5.5.4 — Managing Numerical Warnings with errstate
│       └── 5.5.5 — Replacing Invalid Values with nan_to_num
│
├── 06. Aggregation, Reduction and Descriptive Statistics
│
│   ├── Lesson 6.1 — Understanding Axes in Reductions
│   │   ├── 6.1.1 — Reducing All Elements
│   │   ├── 6.1.2 — Reducing Rows and Columns
│   │   ├── 6.1.3 — Reducing Multiple Axes
│   │   ├── 6.1.4 — Preserving Dimensions with keepdims
│   │   └── 6.1.5 — Predicting Reduction Output Shapes
│   │
│   ├── Lesson 6.2 — Basic Aggregation Functions
│   │   ├── 6.2.1 — Sum and Product
│   │   ├── 6.2.2 — Minimum and Maximum
│   │   ├── 6.2.3 — Mean and Weighted Average
│   │   ├── 6.2.4 — Counting Nonzero Elements
│   │   └── 6.2.5 — Any and All Reductions
│   │
│   ├── Lesson 6.3 — Measures of Spread and Position
│   │   ├── 6.3.1 — Median and Percentiles
│   │   ├── 6.3.2 — Quantiles and Interquartile Range
│   │   ├── 6.3.3 — Variance and Standard Deviation
│   │   ├── 6.3.4 — Degrees of Freedom with ddof
│   │   └── 6.3.5 — Comparing Dataset Distributions
│   │
│   ├── Lesson 6.4 — Cumulative and Window Operations
│   │   ├── 6.4.1 — Cumulative Sum and Product
│   │   ├── 6.4.2 — Cumulative Minimum and Maximum
│   │   ├── 6.4.3 — Discrete Differences
│   │   ├── 6.4.4 — Rolling Computations with Sliding Windows
│   │   └── 6.4.5 — Moving Averages
│   │
│   └── Lesson 6.5 — Missing-Value-Aware Computations
│       ├── 6.5.1 — NaN-Aware Sum and Mean
│       ├── 6.5.2 — NaN-Aware Extremes
│       ├── 6.5.3 — NaN-Aware Variance and Percentiles
│       ├── 6.5.4 — Masked Array Fundamentals
│       └── 6.5.5 — Handling All-Missing Slices
│
├── 07. Sorting, Searching and Set Operations
│
│   ├── Lesson 7.1 — Sorting Arrays
│   │   ├── 7.1.1 — Using sort and In-Place Sorting
│   │   ├── 7.1.2 — Sorting Along Specific Axes
│   │   ├── 7.1.3 — Ascending and Descending Order
│   │   ├── 7.1.4 — Stable Sorting
│   │   └── 7.1.5 — Sorting Structured Arrays by Fields
│   │
│   ├── Lesson 7.2 — Indirect Sorting and Ranking
│   │   ├── 7.2.1 — Using argsort
│   │   ├── 7.2.2 — Reordering Related Arrays
│   │   ├── 7.2.3 — Sorting by Multiple Keys with lexsort
│   │   ├── 7.2.4 — Partial Sorting with partition
│   │   └── 7.2.5 — Selecting Top-K Values with argpartition
│   │
│   ├── Lesson 7.3 — Finding Values and Positions
│   │   ├── 7.3.1 — Using argmin and argmax
│   │   ├── 7.3.2 — Finding Matching Elements
│   │   ├── 7.3.3 — Binary Search with searchsorted
│   │   ├── 7.3.4 — Searching in Sorted Arrays
│   │   └── 7.3.5 — Handling Duplicate Matches
│   │
│   ├── Lesson 7.4 — Unique Values and Set Operations
│   │   ├── 7.4.1 — Finding Unique Values
│   │   ├── 7.4.2 — Unique Counts and Inverse Indices
│   │   ├── 7.4.3 — Union and Intersection
│   │   ├── 7.4.4 — Set Difference and Symmetric Difference
│   │   └── 7.4.5 — Membership Testing with isin
│   │
│   └── Lesson 7.5 — Binning and Frequency Analysis
│       ├── 7.5.1 — Counting Integers with bincount
│       ├── 7.5.2 — Histogram Bin Edges
│       ├── 7.5.3 — Using histogram
│       ├── 7.5.4 — Assigning Bins with digitize
│       └── 7.5.5 — Multidimensional Histograms
│
├── 08. Linear Algebra with NumPy
│
│   ├── Lesson 8.1 — Vector and Matrix Operations
│   │   ├── 8.1.1 — Vector Magnitude and Norms
│   │   ├── 8.1.2 — Dot Products
│   │   ├── 8.1.3 — Inner and Outer Products
│   │   ├── 8.1.4 — Matrix Multiplication with matmul and @
│   │   └── 8.1.5 — Batched Matrix Multiplication
│   │
│   ├── Lesson 8.2 — Matrix Properties and Transformations
│   │   ├── 8.2.1 — Diagonal Elements and Trace
│   │   ├── 8.2.2 — Matrix Transpose and Symmetry
│   │   ├── 8.2.3 — Matrix Rank
│   │   ├── 8.2.4 — Determinants
│   │   └── 8.2.5 — Matrix Conditioning
│   │
│   ├── Lesson 8.3 — Solving Linear Systems
│   │   ├── 8.3.1 — Representing Systems as Ax = b
│   │   ├── 8.3.2 — Solving with linalg.solve
│   │   ├── 8.3.3 — Invertible and Singular Matrices
│   │   ├── 8.3.4 — Least-Squares Solutions with lstsq
│   │   └── 8.3.5 — Checking Residual Errors
│   │
│   ├── Lesson 8.4 — Eigenvalues and Matrix Decompositions
│   │   ├── 8.4.1 — Eigenvalues and Eigenvectors
│   │   ├── 8.4.2 — Symmetric Eigenproblems with eigh
│   │   ├── 8.4.3 — Singular Value Decomposition
│   │   ├── 8.4.4 — QR Decomposition
│   │   └── 8.4.5 — Cholesky Decomposition
│   │
│   └── Lesson 8.5 — Applied Linear Algebra
│       ├── 8.5.1 — Linear Transformations of Vectors
│       ├── 8.5.2 — Orthogonal Projections
│       ├── 8.5.3 — Pseudoinverse and Projection Matrices
│       ├── 8.5.4 — Low-Rank Matrix Approximation
│       └── 8.5.5 — Principal Component Analysis with SVD
│
├── 09. Random Numbers, Probability and Simulation
│
│   ├── Lesson 9.1 — Random Number Generation
│   │   ├── 9.1.1 — Pseudorandom Numbers
│   │   ├── 9.1.2 — Creating a Generator with default_rng
│   │   ├── 9.1.3 — Seeds and Reproducibility
│   │   ├── 9.1.4 — Random Integers and Uniform Samples
│   │   └── 9.1.5 — Independent Random Streams
│   │
│   ├── Lesson 9.2 — Sampling from Distributions
│   │   ├── 9.2.1 — Uniform and Normal Distributions
│   │   ├── 9.2.2 — Binomial and Bernoulli Sampling
│   │   ├── 9.2.3 — Poisson and Exponential Distributions
│   │   ├── 9.2.4 — Multivariate Normal Sampling
│   │   └── 9.2.5 — Distribution Parameters and Sample Shapes
│   │
│   ├── Lesson 9.3 — Random Selection and Resampling
│   │   ├── 9.3.1 — Sampling with choice
│   │   ├── 9.3.2 — Sampling With and Without Replacement
│   │   ├── 9.3.3 — Weighted Random Selection
│   │   ├── 9.3.4 — Shuffling and Permutations
│   │   └── 9.3.5 — Bootstrap Resampling
│   │
│   ├── Lesson 9.4 — Probability and Statistical Relationships
│   │   ├── 9.4.1 — Estimating Probabilities from Samples
│   │   ├── 9.4.2 — Joint and Marginal Frequencies
│   │   ├── 9.4.3 — Covariance Matrices
│   │   ├── 9.4.4 — Correlation Coefficients
│   │   └── 9.4.5 — Interpreting Sampling Variation
│   │
│   └── Lesson 9.5 — Monte Carlo Simulation
│       ├── 9.5.1 — Generating Random Experiments
│       ├── 9.5.2 — Estimating Pi with Random Points
│       ├── 9.5.3 — Estimating Expectations
│       ├── 9.5.4 — Comparing Simulation Sample Sizes
│       └── 9.5.5 — Quantifying Monte Carlo Error
│
├── 10. Numerical Methods and Signal Processing
│
│   ├── Lesson 10.1 — Floating-Point Numerical Computing
│   │   ├── 10.1.1 — Binary Floating-Point Representation
│   │   ├── 10.1.2 — Precision and Rounding Error
│   │   ├── 10.1.3 — Machine Limits with finfo and iinfo
│   │   ├── 10.1.4 — Cancellation and Accumulation Error
│   │   └── 10.1.5 — Numerically Stable Computation
│   │
│   ├── Lesson 10.2 — Numerical Differentiation and Integration
│   │   ├── 10.2.1 — Finite Differences with diff
│   │   ├── 10.2.2 — Approximating Derivatives with gradient
│   │   ├── 10.2.3 — Uniform and Nonuniform Sample Spacing
│   │   ├── 10.2.4 — Trapezoidal Numerical Integration
│   │   └── 10.2.5 — Evaluating Approximation Error
│   │
│   ├── Lesson 10.3 — Interpolation and Polynomial Computing
│   │   ├── 10.3.1 — One-Dimensional Linear Interpolation
│   │   ├── 10.3.2 — Interpolation Between Sample Points
│   │   ├── 10.3.3 — Polynomial Representation and Evaluation
│   │   ├── 10.3.4 — Polynomial Fitting
│   │   └── 10.3.5 — Polynomial Roots and Fit Limitations
│   │
│   ├── Lesson 10.4 — Discrete Signals and Convolution
│   │   ├── 10.4.1 — Representing Discrete Signals
│   │   ├── 10.4.2 — Sampling and Sample Spacing
│   │   ├── 10.4.3 — Convolution with convolve
│   │   ├── 10.4.4 — Cross-Correlation with correlate
│   │   └── 10.4.5 — Smoothing and Boundary Effects
│   │
│   └── Lesson 10.5 — Fourier Transforms
│       ├── 10.5.1 — Time and Frequency Domains
│       ├── 10.5.2 — Discrete Fourier Transform
│       ├── 10.5.3 — Fast Fourier Transform with fft
│       ├── 10.5.4 — Frequency Bins and Spectra
│       └── 10.5.5 — Inverse FFT and Signal Reconstruction
│
├── 11. Array Memory, Performance and Advanced Operations
│
│   ├── Lesson 11.1 — Array Memory Layout
│   │   ├── 11.1.1 — Contiguous Memory Buffers
│   │   ├── 11.1.2 — Row-Major and Column-Major Order
│   │   ├── 11.1.3 — Strides and Element Offsets
│   │   ├── 11.1.4 — C-Contiguous and F-Contiguous Arrays
│   │   └── 11.1.5 — Inspecting Memory Flags
│   │
│   ├── Lesson 11.2 — Views, Copies and Mutability
│   │   ├── 11.2.1 — Views from Basic Slicing
│   │   ├── 11.2.2 — Copies from Advanced Indexing
│   │   ├── 11.2.3 — Reshaping and Memory Sharing
│   │   ├── 11.2.4 — Testing Shared Memory
│   │   └── 11.2.5 — Avoiding Unintended Mutation
│   │
│   ├── Lesson 11.3 — Efficient Numerical Computation
│   │   ├── 11.3.1 — Python Loops vs. Vectorized Operations
│   │   ├── 11.3.2 — Timing Numerical Operations
│   │   ├── 11.3.3 — Preallocation and In-Place Computation
│   │   ├── 11.3.4 — Reducing Temporary Arrays
│   │   └── 11.3.5 — Choosing Suitable Data Types for Efficiency
│   │
│   ├── Lesson 11.4 — Advanced Array Contractions
│   │   ├── 11.4.1 — Tensor Indices and Dimensions
│   │   ├── 11.4.2 — Using tensordot
│   │   ├── 11.4.3 — Einstein Summation Notation
│   │   ├── 11.4.4 — Using einsum for Tensor Operations
│   │   └── 11.4.5 — Optimizing Contraction Order
│   │
│   └── Lesson 11.5 — Working with Large Arrays
│       ├── 11.5.1 — Estimating Array Memory Requirements
│       ├── 11.5.2 — Memory-Mapped Arrays with memmap
│       ├── 11.5.3 — Processing Arrays in Chunks
│       ├── 11.5.4 — Sliding Window Views and Stride Safety
│       └── 11.5.5 — Balancing Memory and Computation
│
├── 12. Data Input, Output and Ecosystem Integration
│
│   ├── Lesson 12.1 — Saving and Loading NumPy Arrays
│   │   ├── 12.1.1 — The NPY Format
│   │   ├── 12.1.2 — Saving with save
│   │   ├── 12.1.3 — Loading with load
│   │   ├── 12.1.4 — Storing Multiple Arrays with savez
│   │   └── 12.1.5 — Compressed NPZ Archives
│   │
│   ├── Lesson 12.2 — Working with Text and Tabular Data
│   │   ├── 12.2.1 — Reading Numeric Text with loadtxt
│   │   ├── 12.2.2 — Handling Missing Data with genfromtxt
│   │   ├── 12.2.3 — Delimiters, Headers and Column Selection
│   │   ├── 12.2.4 — Writing Data with savetxt
│   │   └── 12.2.5 — Checking Imported Data Types and Shapes
│   │
│   ├── Lesson 12.3 — Interoperability with Pandas and Matplotlib
│   │   ├── 12.3.1 — Converting Arrays to Series and DataFrames
│   │   ├── 12.3.2 — Converting DataFrames with to_numpy
│   │   ├── 12.3.3 — Preparing X and Y Arrays for Plots
│   │   ├── 12.3.4 — Plotting Matrices and Distributions
│   │   └── 12.3.5 — Avoiding Unnecessary Data Copies
│   │
│   ├── Lesson 12.4 — Interoperability with Scientific and ML Libraries
│   │   ├── 12.4.1 — NumPy and SciPy Numerical Routines
│   │   ├── 12.4.2 — Preparing Feature and Target Arrays
│   │   ├── 12.4.3 — Working with scikit-learn Inputs
│   │   ├── 12.4.4 — Converting Arrays and Framework Tensors
│   │   └── 12.4.5 — Managing Shapes, Data Types and Memory Sharing
│   │
│   └── Lesson 12.5 — Building Reliable NumPy Code
│       ├── 12.5.1 — Designing Functions Around Array Shapes
│       ├── 12.5.2 — Validating Inputs and Data Types
│       ├── 12.5.3 — Handling Numerical Edge Cases
│       ├── 12.5.4 — Testing Array Results with numpy.testing
│       └── 12.5.5 — Documenting and Reproducing Computations
│
└── 13. End-to-End NumPy Projects

    ├── Lesson 13.1 — Project 1: Numerical Data Analysis Toolkit
    │   ├── 13.1.1 — Loading and Validating Numeric Data
    │   ├── 13.1.2 — Filtering and Cleaning Arrays
    │   ├── 13.1.3 — Calculating Descriptive Statistics
    │   ├── 13.1.4 — Comparing Groups and Distributions
    │   └── 13.1.5 — Exporting Reproducible Results
    │
    ├── Lesson 13.2 — Project 2: Image Processing with Arrays
    │   ├── 13.2.1 — Representing Images as Numerical Arrays
    │   ├── 13.2.2 — Manipulating Color Channels
    │   ├── 13.2.3 — Cropping, Flipping and Scaling Intensities
    │   ├── 13.2.4 — Applying Masks and Convolution Filters
    │   └── 13.2.5 — Comparing Original and Transformed Images
    │
    ├── Lesson 13.3 — Project 3: Linear Regression from Scratch
    │   ├── 13.3.1 — Building a Feature Matrix
    │   ├── 13.3.2 — Creating Targets and Predictions
    │   ├── 13.3.3 — Solving Least Squares with NumPy
    │   ├── 13.3.4 — Evaluating Prediction Error
    │   └── 13.3.5 — Comparing Solutions and Numerical Stability
    │
    ├── Lesson 13.4 — Project 4: Signal Analysis and Reconstruction
    │   ├── 13.4.1 — Generating and Sampling Signals
    │   ├── 13.4.2 — Adding Simulated Noise
    │   ├── 13.4.3 — Analyzing Frequency Content with FFT
    │   ├── 13.4.4 — Filtering and Reconstructing Signals
    │   └── 13.4.5 — Evaluating Reconstruction Error
    │
    └── Lesson 13.5 — Capstone: Monte Carlo Simulation Toolkit
        ├── 13.5.1 — Defining Simulation Inputs and Assumptions
        ├── 13.5.2 — Designing Reproducible Random Experiments
        ├── 13.5.3 — Vectorizing Repeated Simulations
        ├── 13.5.4 — Summarizing Uncertainty and Convergence
        └── 13.5.5 — Testing and Documenting Simulation Results
```

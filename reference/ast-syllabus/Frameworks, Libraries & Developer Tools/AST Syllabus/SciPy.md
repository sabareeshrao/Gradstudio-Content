# SciPy — Mini Syllabus

**AST-style hierarchical knowledge tree | Beginner-friendly → Applied implementation**

- **Category:** Scientific Computing
- **Sections:** 7
- **Lessons:** 35
- **Sublessons:** 210
- **Structure:** Framework / Library → Section → Lesson → Numbered sublesson
- **Official documentation:** https://docs.scipy.org/doc/scipy/

## Learning progression

Understand what the tool is, why it exists, what problem it solves, where it fits in the ecosystem, how its mechanism works and how a developer would design a solution around it. No installation or API-first teaching in the opening section. Then progress into setup, a first working example, implementation patterns, constraints and applied projects. Introduce prerequisites where they are first needed; do not assume prior familiarity with the tool.

## Lesson generation rules

- Generate one lesson group per `Lesson <section.lesson ID> —` node; include all six numbered sublessons in order and preserve exact IDs.
- Level 1 Beginner friendly only. Build the idea; teach jargon on the go. No textbook filler, childish analogies or unexplained API names.
- Explain what each concept is, why it matters and where it fits before demonstrating how.
- Opening section: conceptual explanation, architectural illustrations, meaningful comparisons and realistic input/output examples; no setup, boilerplate or code-first teaching.
- Later sections: runnable examples when appropriate, clear inputs, expected outputs, common errors and verification; explain prerequisites before using them.
- Verify version-sensitive packages, APIs, capabilities and deployment options against the official documentation.
- Use small numerical problems with explicit units, domains, array shapes and tolerances. Validate through residuals or reference results.
- Provide static, legible SVG diagrams of real mechanisms; use clear labels and generous spacing without overlaps.

## Section allocation

| Section | Lessons |
|---|---:|
| 01. Understanding SciPy | 5 |
| 02. First numerical calculations | 5 |
| 03. Linear algebra and optimization | 5 |
| 04. Fitting, integration and interpolation | 5 |
| 05. Statistics and interpolation | 5 |
| 06. Signals, spatial data and images | 5 |
| 07. Practical scientific projects | 5 |
| **Total** | **35** |

## Complete syllabus tree

```text
SciPy
│
├── 01. Understanding SciPy
│   │
│   ├── Lesson 1.1 — What Is SciPy?
│   │   ├── 1.1.1 — Meaning of scientific computing
│   │   ├── 1.1.2 — SciPy as a numerical algorithms library
│   │   ├── 1.1.3 — Arrays as numerical inputs
│   │   ├── 1.1.4 — Calculations and scientific analyses
│   │   ├── 1.1.5 — Main submodules
│   │   └── 1.1.6 — Examples from engineering and research
│   │
│   ├── Lesson 1.2 — Why Do We Need SciPy?
│   │   ├── 1.2.1 — Limitations of manual numerical routines
│   │   ├── 1.2.2 — Reusing established numerical algorithms
│   │   ├── 1.2.3 — Accuracy and convergence needs
│   │   ├── 1.2.4 — Efficient array-based operations
│   │   ├── 1.2.5 — Solving real mathematical models
│   │   └── 1.2.6 — When NumPy alone is sufficient
│   │
│   ├── Lesson 1.3 — SciPy in the Python Ecosystem
│   │   ├── 1.3.1 — NumPy arrays and operations
│   │   ├── 1.3.2 — SciPy numerical routines
│   │   ├── 1.3.3 — Pandas tables
│   │   ├── 1.3.4 — Matplotlib visualization
│   │   ├── 1.3.5 — Scikit-learn estimators
│   │   └── 1.3.6 — Selecting the right library
│   │
│   ├── Lesson 1.4 — How Numerical SciPy Algorithms Work
│   │   ├── 1.4.1 — Mathematical problem statement
│   │   ├── 1.4.2 — Data and domain constraints
│   │   ├── 1.4.3 — Algorithm selection
│   │   ├── 1.4.4 — Approximation and tolerances
│   │   ├── 1.4.5 — Result and diagnostic fields
│   │   └── 1.4.6 — Validate against a known case
│   │
│   └── Lesson 1.5 — Designing a Scientific Calculation
│       ├── 1.5.1 — Define variables and units
│       ├── 1.5.2 — Choose a mathematical formulation
│       ├── 1.5.3 — Prepare inputs
│       ├── 1.5.4 — Select method
│       ├── 1.5.5 — Check numerical error
│       └── 1.5.6 — Report reproducible result
│
├── 02. First numerical calculations
│   │
│   ├── Lesson 2.1 — Scientific Python Setup
│   │   ├── 2.1.1 — Python environment
│   │   ├── 2.1.2 — Install NumPy and SciPy
│   │   ├── 2.1.3 — Import submodules
│   │   ├── 2.1.4 — Version check
│   │   ├── 2.1.5 — Array example
│   │   └── 2.1.6 — Smoke test
│   │
│   ├── Lesson 2.2 — Understanding Numeric Arrays
│   │   ├── 2.2.1 — Array shape
│   │   ├── 2.2.2 — Float precision
│   │   ├── 2.2.3 — Dtypes
│   │   ├── 2.2.4 — Broadcasting
│   │   ├── 2.2.5 — Finite values
│   │   └── 2.2.6 — Verify inputs
│   │
│   ├── Lesson 2.3 — Numerical Error and Tolerance
│   │   ├── 2.3.1 — Roundoff
│   │   ├── 2.3.2 — Approximation error
│   │   ├── 2.3.3 — Absolute versus relative tolerance
│   │   ├── 2.3.4 — Compare floating values
│   │   ├── 2.3.5 — NaN and infinity
│   │   └── 2.3.6 — Diagnose failed calculation
│   │
│   ├── Lesson 2.4 — Solving a Linear System
│   │   ├── 2.4.1 — Equation coefficients
│   │   ├── 2.4.2 — Matrix versus vector
│   │   ├── 2.4.3 — scipy.linalg.solve
│   │   ├── 2.4.4 — Singular system
│   │   ├── 2.4.5 — Result shape
│   │   └── 2.4.6 — Compute residual
│   │
│   └── Lesson 2.5 — Matrix Factorizations
│       ├── 2.5.1 — LU factorization
│       ├── 2.5.2 — QR
│       ├── 2.5.3 — Cholesky requirements
│       ├── 2.5.4 — Reconstruct original matrix
│       ├── 2.5.5 — Compare numeric error
│       └── 2.5.6 — Choose method
│   ────────────────────────────────────────
│
├── 03. Linear algebra and optimization
│   │
│   ├── Lesson 3.1 — Eigenvalues and Singular Values
│   │   ├── 3.1.1 — Interpret matrix directions
│   │   ├── 3.1.2 — eig versus eigh
│   │   ├── 3.1.3 — SVD factors
│   │   ├── 3.1.4 — Rank
│   │   ├── 3.1.5 — Reconstruct matrix
│   │   └── 3.1.6 — Inspect stability
│   │
│   ├── Lesson 3.2 — Representing Sparse Matrices
│   │   ├── 3.2.1 — Many zero elements
│   │   ├── 3.2.2 — COO construction
│   │   ├── 3.2.3 — CSR and CSC
│   │   ├── 3.2.4 — Sparse operations
│   │   ├── 3.2.5 — Storage cost
│   │   └── 3.2.6 — Compare dense and sparse
│   │
│   ├── Lesson 3.3 — Solving Sparse Systems
│   │   ├── 3.3.1 — Sparse direct solver
│   │   ├── 3.3.2 — Iterative method
│   │   ├── 3.3.3 — Initial guess
│   │   ├── 3.3.4 — Tolerance and convergence
│   │   ├── 3.3.5 — Residual
│   │   └── 3.3.6 — Memory comparison
│   │
│   ├── Lesson 3.4 — Minimizing a Scalar Function
│   │   ├── 3.4.1 — Objective function
│   │   ├── 3.4.2 — Search interval
│   │   ├── 3.4.3 — minimize_scalar
│   │   ├── 3.4.4 — Optimum
│   │   ├── 3.4.5 — Convergence result
│   │   └── 3.4.6 — Check endpoints
│   │
│   └── Lesson 3.5 — Multivariable Optimization
│       ├── 3.5.1 — Parameter vector
│       ├── 3.5.2 — minimize
│       ├── 3.5.3 — Gradients
│       ├── 3.5.4 — Bounds and constraints
│       ├── 3.5.5 — Result status
│       └── 3.5.6 — Sensitivity to initial guess
│
├── 04. Fitting, integration and interpolation
│   │
│   ├── Lesson 4.1 — Root Finding
│   │   ├── 4.1.1 — Equation equal to zero
│   │   ├── 4.1.2 — Bracketing
│   │   ├── 4.1.3 — root_scalar
│   │   ├── 4.1.4 — Method selection
│   │   ├── 4.1.5 — Convergence
│   │   └── 4.1.6 — Substitute root into equation
│   │
│   ├── Lesson 4.2 — Fitting Parameters
│   │   ├── 4.2.1 — Model function
│   │   ├── 4.2.2 — Residuals
│   │   ├── 4.2.3 — least_squares
│   │   ├── 4.2.4 — curve_fit
│   │   ├── 4.2.5 — Initial guess and bounds
│   │   └── 4.2.6 — Compare fitted model
│   │
│   ├── Lesson 4.3 — Integrating Functions
│   │   ├── 4.3.1 — Area under curve
│   │   ├── 4.3.2 — Integrand and limits
│   │   ├── 4.3.3 — quad
│   │   ├── 4.3.4 — Error estimate
│   │   ├── 4.3.5 — Infinite or difficult limits
│   │   └── 4.3.6 — Verify known integral
│   │
│   ├── Lesson 4.4 — Integrating Samples
│   │   ├── 4.4.1 — Sample spacing
│   │   ├── 4.4.2 — Trapezoid method
│   │   ├── 4.4.3 — Simpson method
│   │   ├── 4.4.4 — Cumulative integral
│   │   ├── 4.4.5 — Irregular measurements
│   │   └── 4.4.6 — Compare estimates
│   │
│   └── Lesson 4.5 — Differential Equation Models
│       ├── 4.5.1 — Derivative function
│       ├── 4.5.2 — Initial condition
│       ├── 4.5.3 — solve_ivp
│       ├── 4.5.4 — Time points
│       ├── 4.5.5 — Tolerance
│       └── 4.5.6 — Plot and verify solution
│   ────────────────────────────────────────
│
├── 05. Statistics and interpolation
│   │
│   ├── Lesson 5.1 — Interpolation Between Measurements
│   │   ├── 5.1.1 — Known sample knots
│   │   ├── 5.1.2 — Interpolation versus extrapolation
│   │   ├── 5.1.3 — CubicSpline
│   │   ├── 5.1.4 — PchipInterpolator
│   │   ├── 5.1.5 — Multi-dimensional grids
│   │   └── 5.1.6 — Check prediction error
│   │
│   ├── Lesson 5.2 — Working with Distributions
│   │   ├── 5.2.1 — Distribution parameters
│   │   ├── 5.2.2 — Probability density
│   │   ├── 5.2.3 — Cumulative probability
│   │   ├── 5.2.4 — Quantile
│   │   ├── 5.2.5 — Random samples
│   │   └── 5.2.6 — Verify numeric probabilities
│   │
│   ├── Lesson 5.3 — Describing Sample Data
│   │   ├── 5.3.1 — Mean and variance
│   │   ├── 5.3.2 — Skewness
│   │   ├── 5.3.3 — Kurtosis
│   │   ├── 5.3.4 — Robust spread
│   │   ├── 5.3.5 — Missing values
│   │   └── 5.3.6 — Interpret statistics
│   │
│   ├── Lesson 5.4 — Testing Hypotheses
│   │   ├── 5.4.1 — Null and alternative
│   │   ├── 5.4.2 — Test assumptions
│   │   ├── 5.4.3 — t-tests
│   │   ├── 5.4.4 — Nonparametric options
│   │   ├── 5.4.5 — p-value
│   │   └── 5.4.6 — Effect and uncertainty
│   │
│   └── Lesson 5.5 — Correlation and Resampling
│       ├── 5.5.1 — Pearson and Spearman
│       ├── 5.5.2 — Meaning of association
│       ├── 5.5.3 — Bootstrap sample
│       ├── 5.5.4 — Confidence interval
│       ├── 5.5.5 — Random seed
│       └── 5.5.6 — Correlation limitations
│
├── 06. Signals, spatial data and images
│   │
│   ├── Lesson 6.1 — Digital Signal Filtering
│   │   ├── 6.1.1 — Samples and sample rate
│   │   ├── 6.1.2 — Noise frequency
│   │   ├── 6.1.3 — Filter cutoff
│   │   ├── 6.1.4 — SOS filter design
│   │   ├── 6.1.5 — Apply filter
│   │   └── 6.1.6 — Compare waveforms
│   │
│   ├── Lesson 6.2 — Frequency Analysis
│   │   ├── 6.2.1 — Fourier transform intuition
│   │   ├── 6.2.2 — scipy.fft
│   │   ├── 6.2.3 — Frequency bins
│   │   ├── 6.2.4 — Magnitude spectrum
│   │   ├── 6.2.5 — Window effects
│   │   └── 6.2.6 — Detect frequency component
│   │
│   ├── Lesson 6.3 — Finding Signal Peaks
│   │   ├── 6.3.1 — Local maxima
│   │   ├── 6.3.2 — Height and prominence
│   │   ├── 6.3.3 — Peak distance
│   │   ├── 6.3.4 — find_peaks
│   │   ├── 6.3.5 — Properties output
│   │   └── 6.3.6 — Verify against sample signal
│   │
│   ├── Lesson 6.4 — Spatial Distance and Neighbors
│   │   ├── 6.4.1 — Coordinates
│   │   ├── 6.4.2 — Distance metrics
│   │   ├── 6.4.3 — Pairwise distances
│   │   ├── 6.4.4 — KDTree
│   │   ├── 6.4.5 — Query neighbors
│   │   └── 6.4.6 — Compare brute force
│   │
│   └── Lesson 6.5 — Image Array Processing
│       ├── 6.5.1 — ndimage submodule
│       ├── 6.5.2 — Gaussian and median filters
│       ├── 6.5.3 — Boundary modes
│       ├── 6.5.4 — Rotation and shift
│       ├── 6.5.5 — Interpolation order
│       └── 6.5.6 — Inspect output
│   ────────────────────────────────────────
│
└── 07. Practical scientific projects
    │
    ├── Lesson 7.1 — Special Mathematical Functions
    │   ├── 7.1.1 — Numerical special functions
    │   ├── 7.1.2 — Gamma
    │   ├── 7.1.3 — Error function
    │   ├── 7.1.4 — Valid domains
    │   ├── 7.1.5 — Stable computation
    │   └── 7.1.6 — Verify reference values
    │
    ├── Lesson 7.2 — Reproducible Experiments
    │   ├── 7.2.1 — Random Generator
    │   ├── 7.2.2 — Seed
    │   ├── 7.2.3 — Input and parameter record
    │   ├── 7.2.4 — Version pinning
    │   ├── 7.2.5 — Reference checks
    │   └── 7.2.6 — Record outputs
    │
    ├── Lesson 7.3 — Curve-Fitting Project
    │   ├── 7.3.1 — Synthetic measurement data
    │   ├── 7.3.2 — Fit model parameters
    │   ├── 7.3.3 — Assess residuals
    │   ├── 7.3.4 — Quantify parameter uncertainty
    │   ├── 7.3.5 — Test prediction
    │   └── 7.3.6 — Report findings
    │
    ├── Lesson 7.4 — Signal Processing Project
    │   ├── 7.4.1 — Sample waveform
    │   ├── 7.4.2 — Filter noise
    │   ├── 7.4.3 — Analyze spectrum
    │   ├── 7.4.4 — Detect feature peaks
    │   ├── 7.4.5 — Compare with known signal
    │   └── 7.4.6 — Document error
    │
    └── Lesson 7.5 — Scientific Modeling Capstone
        ├── 7.5.1 — Define engineering model
        ├── 7.5.2 — Choose numerical solver
        ├── 7.5.3 — Validate units and assumptions
        ├── 7.5.4 — Sensitivity analysis
        ├── 7.5.5 — Reproduce results
        └── 7.5.6 — Deliver report and code
```

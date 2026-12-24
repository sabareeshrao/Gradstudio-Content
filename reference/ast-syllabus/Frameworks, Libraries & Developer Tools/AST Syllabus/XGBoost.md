# XGBoost — Mini Syllabus

**AST-style hierarchical knowledge tree | Beginner-friendly → Applied implementation**

- **Category:** Gradient Boosting
- **Sections:** 5
- **Lessons:** 25
- **Sublessons:** 150
- **Structure:** Framework / Library → Section → Lesson → Numbered sublesson
- **Official documentation:** https://xgboost.readthedocs.io/en/stable/

## Learning progression

Understand what the tool is, why it exists, what problem it solves, where it fits in the ecosystem, how its mechanism works and how a developer would design a solution around it. No installation or API-first teaching in the opening section. Then progress into setup, a first working example, implementation patterns, constraints and applied projects. Introduce prerequisites where they are first needed; do not assume prior familiarity with the tool.

## Lesson generation rules

- Generate one lesson group per `Lesson <section.lesson ID> —` node; include all six numbered sublessons in order and preserve exact IDs.
- Level 1 Beginner friendly only. Build the idea; teach jargon on the go. No textbook filler, childish analogies or unexplained API names.
- Explain what each concept is, why it matters and where it fits before demonstrating how.
- Opening section: conceptual explanation, architectural illustrations, meaningful comparisons and realistic input/output examples; no setup, boilerplate or code-first teaching.
- Later sections: runnable examples when appropriate, clear inputs, expected outputs, common errors and verification; explain prerequisites before using them.
- Verify version-sensitive packages, APIs, capabilities and deployment options against the official documentation.
- Explain tree contributions, objectives and evaluation with tabular examples; distinguish native and sklearn interfaces and avoid leakage.
- Provide static, legible SVG diagrams of real mechanisms; use clear labels and generous spacing without overlaps.

## Section allocation

| Section | Lessons |
|---|---:|
| 01. Understanding XGBoost | 5 |
| 02. First models | 5 |
| 03. Model architecture and controls | 5 |
| 04. Validation and model improvement | 5 |
| 05. Interpretation and deployment | 5 |
| **Total** | **25** |

## Complete syllabus tree

```text
XGBoost
│
├── 01. Understanding XGBoost
│   │
│   ├── Lesson 1.1 — What Is XGBoost?
│   │   ├── 1.1.1 — Machine learning with decision trees
│   │   ├── 1.1.2 — Meaning of gradient boosting
│   │   ├── 1.1.3 — XGBoost as an optimized boosting library
│   │   ├── 1.1.4 — Regression and classification
│   │   ├── 1.1.5 — Input and prediction examples
│   │   └── 1.1.6 — Common applications
│   │
│   ├── Lesson 1.2 — Why Use XGBoost?
│   │   ├── 1.2.1 — Weak single-tree predictions
│   │   ├── 1.2.2 — Sequentially correcting mistakes
│   │   ├── 1.2.3 — Regularization and generalization
│   │   ├── 1.2.4 — Efficient training on tabular data
│   │   ├── 1.2.5 — Handling practical feature patterns
│   │   └── 1.2.6 — Limitations and alternatives
│   │
│   ├── Lesson 1.3 — XGBoost in the ML Ecosystem
│   │   ├── 1.3.1 — NumPy and pandas input
│   │   ├── 1.3.2 — Scikit-learn wrappers
│   │   ├── 1.3.3 — Native Booster API
│   │   ├── 1.3.4 — Comparison with random forests
│   │   ├── 1.3.5 — Other boosting libraries
│   │   └── 1.3.6 — When deep learning is appropriate
│   │
│   ├── Lesson 1.4 — How XGBoost Learns
│   │   ├── 1.4.1 — Initial prediction
│   │   ├── 1.4.2 — Objective and error derivatives
│   │   ├── 1.4.3 — Build next decision tree
│   │   ├── 1.4.4 — Add tree contribution
│   │   ├── 1.4.5 — Learning rate and regularization
│   │   └── 1.4.6 — Trace prediction updates
│   │
│   └── Lesson 1.5 — Designing a Boosting Experiment
│       ├── 1.5.1 — Target definition
│       ├── 1.5.2 — Feature types
│       ├── 1.5.3 — Baseline choice
│       ├── 1.5.4 — Training validation test split
│       ├── 1.5.5 — Objective and metric
│       └── 1.5.6 — Final model selection criteria
│
├── 02. First models
│   │
│   ├── Lesson 2.1 — Install and Prepare XGBoost
│   │   ├── 2.1.1 — Python environment
│   │   ├── 2.1.2 — Package install
│   │   ├── 2.1.3 — Version check
│   │   ├── 2.1.4 — Import library
│   │   ├── 2.1.5 — Sample tabular dataset
│   │   └── 2.1.6 — Check device
│   │
│   ├── Lesson 2.2 — Data Representation
│   │   ├── 2.2.1 — Feature matrix
│   │   ├── 2.2.2 — Label vector
│   │   ├── 2.2.3 — DMatrix
│   │   ├── 2.2.4 — Feature names
│   │   ├── 2.2.5 — Missing-value encoding
│   │   └── 2.2.6 — Inspect inputs
│   │
│   ├── Lesson 2.3 — Train with Scikit-learn Interface
│   │   ├── 2.3.1 — XGBClassifier or XGBRegressor
│   │   ├── 2.3.2 — Constructor parameters
│   │   ├── 2.3.3 — fit
│   │   ├── 2.3.4 — predict
│   │   ├── 2.3.5 — Probability output
│   │   └── 2.3.6 — Compare baseline
│   │
│   ├── Lesson 2.4 — Train with Native API
│   │   ├── 2.4.1 — DMatrix datasets
│   │   ├── 2.4.2 — Parameter dictionary
│   │   ├── 2.4.3 — xgboost.train
│   │   ├── 2.4.4 — Boosting rounds
│   │   ├── 2.4.5 — Evaluation watches
│   │   └── 2.4.6 — Booster prediction
│   │
│   └── Lesson 2.5 — Understand Objectives
│       ├── 2.5.1 — Regression loss
│       ├── 2.5.2 — Binary logistic output
│       ├── 2.5.3 — Multiclass scores
│       ├── 2.5.4 — Evaluation metric
│       ├── 2.5.5 — Label requirements
│       └── 2.5.6 — Choose compatible objective
│   ────────────────────────────────────────
│
├── 03. Model architecture and controls
│   │
│   ├── Lesson 3.1 — Tree Growth
│   │   ├── 3.1.1 — Candidate feature splits
│   │   ├── 3.1.2 — Leaf predictions
│   │   ├── 3.1.3 — max_depth
│   │   ├── 3.1.4 — min_child_weight
│   │   ├── 3.1.5 — Tree method
│   │   └── 3.1.6 — Inspect resulting tree
│   │
│   ├── Lesson 3.2 — Learning Rate and Boosting Rounds
│   │   ├── 3.2.1 — Per-tree contribution
│   │   ├── 3.2.2 — eta
│   │   ├── 3.2.3 — Number of rounds
│   │   ├── 3.2.4 — Underfitting
│   │   ├── 3.2.5 — Overfitting
│   │   └── 3.2.6 — Compare curves
│   │
│   ├── Lesson 3.3 — Sampling and Regularization
│   │   ├── 3.3.1 — Row sampling
│   │   ├── 3.3.2 — Column sampling
│   │   ├── 3.3.3 — L1 and L2 penalties
│   │   ├── 3.3.4 — Split regularization
│   │   ├── 3.3.5 — Variance and bias tradeoff
│   │   └── 3.3.6 — Compare validation score
│   │
│   ├── Lesson 3.4 — Missing and Categorical Features
│   │   ├── 3.4.1 — Missing marker
│   │   ├── 3.4.2 — Learned default direction
│   │   ├── 3.4.3 — Categorical dtype
│   │   ├── 3.4.4 — Supported categorical options
│   │   ├── 3.4.5 — Consistent category representation
│   │   └── 3.4.6 — Test edge cases
│   │
│   └── Lesson 3.5 — Feature Constraints
│       ├── 3.5.1 — Monotonic relationship
│       ├── 3.5.2 — Monotone constraints
│       ├── 3.5.3 — Interaction restrictions
│       ├── 3.5.4 — Feature indices
│       ├── 3.5.5 — Verify prediction behavior
│       └── 3.5.6 — Compare constrained model
│
├── 04. Validation and model improvement
│   │
│   ├── Lesson 4.1 — Evaluation Curves
│   │   ├── 4.1.1 — Training and validation sets
│   │   ├── 4.1.2 — Metric history
│   │   ├── 4.1.3 — Learning behavior
│   │   ├── 4.1.4 — Detect overfitting
│   │   ├── 4.1.5 — Visualize curves
│   │   └── 4.1.6 — Preserve test data
│   │
│   ├── Lesson 4.2 — Early Stopping
│   │   ├── 4.2.1 — Validation metric
│   │   ├── 4.2.2 — Patience
│   │   ├── 4.2.3 — Best iteration
│   │   ├── 4.2.4 — Prediction semantics across APIs
│   │   ├── 4.2.5 — Refit choice
│   │   └── 4.2.6 — Check held-out test
│   │
│   ├── Lesson 4.3 — Cross-Validation
│   │   ├── 4.3.1 — Fold splitting
│   │   ├── 4.3.2 — Native cv and wrapper alternatives
│   │   ├── 4.3.3 — Stratification
│   │   ├── 4.3.4 — Variation across folds
│   │   ├── 4.3.5 — Leakage prevention
│   │   └── 4.3.6 — Choose configuration
│   │
│   ├── Lesson 4.4 — Hyperparameter Search
│   │   ├── 4.4.1 — Search ranges
│   │   ├── 4.4.2 — Scikit-learn search interfaces
│   │   ├── 4.4.3 — CV scorer
│   │   ├── 4.4.4 — Compute budget
│   │   ├── 4.4.5 — Compare candidate configurations
│   │   └── 4.4.6 — Document best settings
│   │
│   └── Lesson 4.5 — Imbalanced Classification
│       ├── 4.5.1 — Class prevalence
│       ├── 4.5.2 — scale_pos_weight
│       ├── 4.5.3 — Precision-recall metrics
│       ├── 4.5.4 — Threshold selection
│       ├── 4.5.5 — Cost of errors
│       └── 4.5.6 — Validate rare-class performance
│   ────────────────────────────────────────
│
└── 05. Interpretation and deployment
    │
    ├── Lesson 5.1 — Understanding Feature Effects
    │   ├── 5.1.1 — Feature importance types
    │   ├── 5.1.2 — Permutation importance
    │   ├── 5.1.3 — Prediction contributions
    │   ├── 5.1.4 — Correlated features
    │   ├── 5.1.5 — Local explanations
    │   └── 5.1.6 — Avoid causal interpretation
    │
    ├── Lesson 5.2 — Training Performance
    │   ├── 5.2.1 — Histogram tree method
    │   ├── 5.2.2 — CPU and GPU settings
    │   ├── 5.2.3 — Threads
    │   ├── 5.2.4 — Sparse matrices
    │   ├── 5.2.5 — Memory
    │   └── 5.2.6 — Benchmark training
    │
    ├── Lesson 5.3 — Saving and Loading Models
    │   ├── 5.3.1 — Booster versus wrapper
    │   ├── 5.3.2 — JSON or UBJSON
    │   ├── 5.3.3 — Feature metadata
    │   ├── 5.3.4 — Model version
    │   ├── 5.3.5 — Load artifact
    │   └── 5.3.6 — Prediction equivalence
    │
    ├── Lesson 5.4 — Classification Capstone
    │   ├── 5.4.1 — Prepare dataset
    │   ├── 5.4.2 — Baseline
    │   ├── 5.4.3 — Tune booster
    │   ├── 5.4.4 — Choose threshold
    │   ├── 5.4.5 — Evaluate held-out data
    │   └── 5.4.6 — Deploy inference pipeline
    │
    └── Lesson 5.5 — Regression and Monitoring Capstone
        ├── 5.5.1 — Fit regression model
        ├── 5.5.2 — Monitor validation
        ├── 5.5.3 — Analyze residuals
        ├── 5.5.4 — Save prediction service
        ├── 5.5.5 — Detect data drift
        └── 5.5.6 — Plan retraining
```

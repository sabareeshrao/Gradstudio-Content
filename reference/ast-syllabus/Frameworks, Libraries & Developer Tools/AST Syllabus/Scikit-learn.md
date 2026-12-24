# Scikit-learn — Mini Syllabus

**AST-style hierarchical knowledge tree | Beginner-friendly → Applied implementation**

- **Category:** Machine Learning
- **Sections:** 9
- **Lessons:** 45
- **Sublessons:** 270
- **Structure:** Framework / Library → Section → Lesson → Numbered sublesson
- **Official documentation:** https://scikit-learn.org/stable/user_guide.html

## Learning progression

Understand what the tool is, why it exists, what problem it solves, where it fits in the ecosystem, how its mechanism works and how a developer would design a solution around it. No installation or API-first teaching in the opening section. Then progress into setup, a first working example, implementation patterns, constraints and applied projects. Introduce prerequisites where they are first needed; do not assume prior familiarity with the tool.

## Lesson generation rules

- Generate one lesson group per `Lesson <section.lesson ID> —` node; include all six numbered sublessons in order and preserve exact IDs.
- Level 1 Beginner friendly only. Build the idea; teach jargon on the go. No textbook filler, childish analogies or unexplained API names.
- Explain what each concept is, why it matters and where it fits before demonstrating how.
- Opening section: conceptual explanation, architectural illustrations, meaningful comparisons and realistic input/output examples; no setup, boilerplate or code-first teaching.
- Later sections: runnable examples when appropriate, clear inputs, expected outputs, common errors and verification; explain prerequisites before using them.
- Verify version-sensitive packages, APIs, capabilities and deployment options against the official documentation.
- Use concrete tabular values to explain estimators and transformations; prevent data leakage and preserve the final test set.
- Provide static, legible SVG diagrams of real mechanisms; use clear labels and generous spacing without overlaps.

## Section allocation

| Section | Lessons |
|---|---:|
| 01. Understanding Scikit-learn | 5 |
| 02. First machine learning workflow | 5 |
| 03. Preparing reliable data | 5 |
| 04. Supervised regression | 5 |
| 05. Supervised classification | 5 |
| 06. Measuring generalization | 5 |
| 07. Model selection and feature engineering | 5 |
| 08. Unsupervised and specialized workflows | 5 |
| 09. From experiment to application | 5 |
| **Total** | **45** |

## Complete syllabus tree

```text
Scikit-learn
│
├── 01. Understanding Scikit-learn
│   │
│   ├── Lesson 1.1 — What Is Scikit-learn?
│   │   ├── 1.1.1 — Meaning of a machine learning library
│   │   ├── 1.1.2 — Learning from examples rather than rules
│   │   ├── 1.1.3 — Scikit-learn's purpose
│   │   ├── 1.1.4 — Input data and prediction output
│   │   ├── 1.1.5 — Common problems it addresses
│   │   └── 1.1.6 — Examples from actual applications
│   │
│   ├── Lesson 1.2 — Why Use Scikit-learn?
│   │   ├── 1.2.1 — Writing algorithms from scratch
│   │   ├── 1.2.2 — Reusable implementations
│   │   ├── 1.2.3 — Consistent estimator interface
│   │   ├── 1.2.4 — Reproducible experiments
│   │   ├── 1.2.5 — Comparing algorithms in one workflow
│   │   └── 1.2.6 — Situations where another tool is needed
│   │
│   ├── Lesson 1.3 — Where Scikit-learn Fits
│   │   ├── 1.3.1 — Python and NumPy
│   │   ├── 1.3.2 — Pandas data preparation
│   │   ├── 1.3.3 — SciPy numerical routines
│   │   ├── 1.3.4 — Matplotlib reporting
│   │   ├── 1.3.5 — Difference from deep learning frameworks
│   │   └── 1.3.6 — End-to-end machine learning stack
│   │
│   ├── Lesson 1.4 — How Scikit-learn Works
│   │   ├── 1.4.1 — Feature matrix and target
│   │   ├── 1.4.2 — Estimator objects
│   │   ├── 1.4.3 — Training versus inference
│   │   ├── 1.4.4 — Learned parameters and hyperparameters
│   │   ├── 1.4.5 — Transformers and predictors
│   │   └── 1.4.6 — A diagram of the estimator lifecycle
│   │
│   └── Lesson 1.5 — From Business Question to Model
│       ├── 1.5.1 — Identifying the prediction task
│       ├── 1.5.2 — Defining the target
│       ├── 1.5.3 — Selecting meaningful features
│       ├── 1.5.4 — Setting a success metric
│       ├── 1.5.5 — Establishing a simple baseline
│       └── 1.5.6 — Deciding whether ML adds value
│
├── 02. First machine learning workflow
│   │
│   ├── Lesson 2.1 — Setup and First Dataset
│   │   ├── 2.1.1 — Python environment
│   │   ├── 2.1.2 — Installation and imports
│   │   ├── 2.1.3 — Bundled datasets
│   │   ├── 2.1.4 — Features and target inspection
│   │   ├── 2.1.5 — Dataset shape
│   │   └── 2.1.6 — First reproducible script
│   │
│   ├── Lesson 2.2 — Training and Testing Data
│   │   ├── 2.2.1 — Why evaluation data must be unseen
│   │   ├── 2.2.2 — Random and stratified splits
│   │   ├── 2.2.3 — Training subset
│   │   ├── 2.2.4 — Test subset
│   │   ├── 2.2.5 — Reproducible random state
│   │   └── 2.2.6 — Check for overlap
│   │
│   ├── Lesson 2.3 — Your First Estimator
│   │   ├── 2.3.1 — Choosing a simple classifier
│   │   ├── 2.3.2 — Constructing the estimator
│   │   ├── 2.3.3 — Calling fit
│   │   ├── 2.3.4 — Reading learned state
│   │   ├── 2.3.5 — Calling predict
│   │   └── 2.3.6 — Comparing predicted and actual labels
│   │
│   ├── Lesson 2.4 — Understanding Model Scores
│   │   ├── 2.4.1 — Accuracy on a small example
│   │   ├── 2.4.2 — Regression error on numeric targets
│   │   ├── 2.4.3 — Baseline comparison
│   │   ├── 2.4.4 — Train versus test score
│   │   ├── 2.4.5 — Overfitting symptom
│   │   └── 2.4.6 — Select an appropriate score
│   │
│   └── Lesson 2.5 — Transforming Input Data
│       ├── 2.5.1 — Raw feature values
│       ├── 2.5.2 — Missing data detection
│       ├── 2.5.3 — Fit a transformer
│       ├── 2.5.4 — Apply transform
│       ├── 2.5.5 — Preserve column correspondence
│       └── 2.5.6 — Compare before and after
│   ────────────────────────────────────────
│
├── 03. Preparing reliable data
│   │
│   ├── Lesson 3.1 — Imputing Missing Values
│   │   ├── 3.1.1 — Missing-value representations
│   │   ├── 3.1.2 — Numeric and category strategies
│   │   ├── 3.1.3 — SimpleImputer
│   │   ├── 3.1.4 — Fit statistics
│   │   ├── 3.1.5 — Transformation of held-out rows
│   │   └── 3.1.6 — Verify imputed values
│   │
│   ├── Lesson 3.2 — Scaling Numerical Features
│   │   ├── 3.2.1 — Why distances depend on units
│   │   ├── 3.2.2 — StandardScaler
│   │   ├── 3.2.3 — MinMaxScaler
│   │   ├── 3.2.4 — RobustScaler
│   │   ├── 3.2.5 — Training-only statistics
│   │   └── 3.2.6 — Effect on estimator output
│   │
│   ├── Lesson 3.3 — Representing Categories
│   │   ├── 3.3.1 — Category labels versus numbers
│   │   ├── 3.3.2 — OneHotEncoder
│   │   ├── 3.3.3 — OrdinalEncoder
│   │   ├── 3.3.4 — Unknown values
│   │   ├── 3.3.5 — Sparse features
│   │   └── 3.3.6 — Examine encoded columns
│   │
│   ├── Lesson 3.4 — Preparing Mixed Tables
│   │   ├── 3.4.1 — Numeric and categorical groups
│   │   ├── 3.4.2 — ColumnTransformer
│   │   ├── 3.4.3 — Per-group transformations
│   │   ├── 3.4.4 — Pass-through features
│   │   ├── 3.4.5 — Feature output names
│   │   └── 3.4.6 — Inspect resulting matrix
│   │
│   └── Lesson 3.5 — Building a Pipeline
│       ├── 3.5.1 — Raw input to prediction
│       ├── 3.5.2 — Named transformation stages
│       ├── 3.5.3 — Final estimator
│       ├── 3.5.4 — Pipeline fit and predict
│       ├── 3.5.5 — Preventing leakage
│       └── 3.5.6 — Single reusable pipeline
│
├── 04. Supervised regression
│   │
│   ├── Lesson 4.1 — Predicting Continuous Values
│   │   ├── 4.1.1 — Regression inputs and labels
│   │   ├── 4.1.2 — LinearRegression
│   │   ├── 4.1.3 — Linear coefficients
│   │   ├── 4.1.4 — Intercept
│   │   ├── 4.1.5 — Predicted value
│   │   └── 4.1.6 — Residual interpretation
│   │
│   ├── Lesson 4.2 — Regularized Regression
│   │   ├── 4.2.1 — Too many unstable coefficients
│   │   ├── 4.2.2 — Ridge
│   │   ├── 4.2.3 — Lasso
│   │   ├── 4.2.4 — ElasticNet
│   │   ├── 4.2.5 — Alpha selection
│   │   └── 4.2.6 — Compare validation results
│   │
│   ├── Lesson 4.3 — Regression Trees
│   │   ├── 4.3.1 — Split on a feature
│   │   ├── 4.3.2 — Leaf prediction
│   │   ├── 4.3.3 — DecisionTreeRegressor
│   │   ├── 4.3.4 — Depth and minimum samples
│   │   ├── 4.3.5 — Inspect tree
│   │   └── 4.3.6 — Evaluate generalization
│   │
│   ├── Lesson 4.4 — Combining Regression Trees
│   │   ├── 4.4.1 — Random forest intuition
│   │   ├── 4.4.2 — Bootstrap and feature sampling
│   │   ├── 4.4.3 — RandomForestRegressor
│   │   ├── 4.4.4 — Averaging predictions
│   │   ├── 4.4.5 — Feature importance limitation
│   │   └── 4.4.6 — Compare test errors
│   │
│   └── Lesson 4.5 — Boosted Regression
│       ├── 4.5.1 — Sequential correction of errors
│       ├── 4.5.2 — GradientBoostingRegressor
│       ├── 4.5.3 — Learning rate
│       ├── 4.5.4 — Number of stages
│       ├── 4.5.5 — Validation curve
│       └── 4.5.6 — Compare with forest
│   ────────────────────────────────────────
│
├── 05. Supervised classification
│   │
│   ├── Lesson 5.1 — Classification with LogisticRegression
│   │   ├── 5.1.1 — Label prediction
│   │   ├── 5.1.2 — Logistic probability
│   │   ├── 5.1.3 — LogisticRegression
│   │   ├── 5.1.4 — Regularization
│   │   ├── 5.1.5 — Threshold
│   │   └── 5.1.6 — Confusion table
│   │
│   ├── Lesson 5.2 — Nearest Neighbor Classification
│   │   ├── 5.2.1 — Distance in feature space
│   │   ├── 5.2.2 — Choosing neighbors
│   │   ├── 5.2.3 — Scaling before fit
│   │   ├── 5.2.4 — KNeighborsClassifier
│   │   ├── 5.2.5 — Neighbor votes
│   │   └── 5.2.6 — Boundary example
│   │
│   ├── Lesson 5.3 — Support Vector Classification
│   │   ├── 5.3.1 — Separating boundary
│   │   ├── 5.3.2 — Margin intuition
│   │   ├── 5.3.3 — Kernel effect
│   │   ├── 5.3.4 — SVC
│   │   ├── 5.3.5 — C and gamma
│   │   └── 5.3.6 — Visualize decisions
│   │
│   ├── Lesson 5.4 — Tree Classifiers
│   │   ├── 5.4.1 — Class proportions in leaves
│   │   ├── 5.4.2 — DecisionTreeClassifier
│   │   ├── 5.4.3 — Split criterion
│   │   ├── 5.4.4 — Depth
│   │   ├── 5.4.5 — Predicting probabilities
│   │   └── 5.4.6 — Compare pruned trees
│   │
│   └── Lesson 5.5 — Ensemble Classifiers
│       ├── 5.5.1 — RandomForestClassifier
│       ├── 5.5.2 — HistGradientBoostingClassifier
│       ├── 5.5.3 — Bagging versus boosting
│       ├── 5.5.4 — Class weighting
│       ├── 5.5.5 — Validation
│       └── 5.5.6 — Choose a candidate
│
├── 06. Measuring generalization
│   │
│   ├── Lesson 6.1 — Regression Evaluation
│   │   ├── 6.1.1 — MAE and squared errors
│   │   ├── 6.1.2 — RMSE units
│   │   ├── 6.1.3 — R-squared
│   │   ├── 6.1.4 — Residual plot
│   │   ├── 6.1.5 — Comparing baselines
│   │   └── 6.1.6 — Metric tradeoffs
│   │
│   ├── Lesson 6.2 — Classification Evaluation
│   │   ├── 6.2.1 — True and false positives
│   │   ├── 6.2.2 — Confusion matrix
│   │   ├── 6.2.3 — Precision and recall
│   │   ├── 6.2.4 — F1
│   │   ├── 6.2.5 — Imbalanced classes
│   │   └── 6.2.6 — Classification report
│   │
│   ├── Lesson 6.3 — Thresholds and Ranking
│   │   ├── 6.3.1 — Probability and decision scores
│   │   ├── 6.3.2 — Threshold changes
│   │   ├── 6.3.3 — ROC curve
│   │   ├── 6.3.4 — Precision-recall curve
│   │   ├── 6.3.5 — AUC interpretation
│   │   └── 6.3.6 — Choose thresholds on validation
│   │
│   ├── Lesson 6.4 — Cross-validation
│   │   ├── 6.4.1 — Why one split is variable
│   │   ├── 6.4.2 — KFold and StratifiedKFold
│   │   ├── 6.4.3 — cross_validate
│   │   ├── 6.4.4 — Fold-wise pipeline fit
│   │   ├── 6.4.5 — Score variation
│   │   └── 6.4.6 — Preserve final test set
│   │
│   └── Lesson 6.5 — Time and Group Splits
│       ├── 6.5.1 — Related samples
│       ├── 6.5.2 — GroupKFold
│       ├── 6.5.3 — Temporal leakage
│       ├── 6.5.4 — TimeSeriesSplit
│       ├── 6.5.5 — Inspect fold boundaries
│       └── 6.5.6 — Correct invalid evaluation
│   ────────────────────────────────────────
│
├── 07. Model selection and feature engineering
│   │
│   ├── Lesson 7.1 — Searching Hyperparameters
│   │   ├── 7.1.1 — Parameters versus hyperparameters
│   │   ├── 7.1.2 — GridSearchCV
│   │   ├── 7.1.3 — Parameter grid
│   │   ├── 7.1.4 — Scoring rule
│   │   ├── 7.1.5 — Best parameters
│   │   └── 7.1.6 — Refit selected pipeline
│   │
│   ├── Lesson 7.2 — Randomized and Budgeted Search
│   │   ├── 7.2.1 — Search space
│   │   ├── 7.2.2 — RandomizedSearchCV
│   │   ├── 7.2.3 — Trial budget
│   │   ├── 7.2.4 — Sampling distributions
│   │   ├── 7.2.5 — Reproducibility
│   │   └── 7.2.6 — Compare search efficiency
│   │
│   ├── Lesson 7.3 — Diagnosing Learning Behavior
│   │   ├── 7.3.1 — Learning curves
│   │   ├── 7.3.2 — Validation curves
│   │   ├── 7.3.3 — Training sizes
│   │   ├── 7.3.4 — Score gaps
│   │   ├── 7.3.5 — More data versus model complexity
│   │   └── 7.3.6 — Plan next experiment
│   │
│   ├── Lesson 7.4 — Selecting Features
│   │   ├── 7.4.1 — Noise and redundant columns
│   │   ├── 7.4.2 — SelectKBest
│   │   ├── 7.4.3 — Model-based selection
│   │   ├── 7.4.4 — Pipeline integration
│   │   ├── 7.4.5 — Selected feature mask
│   │   └── 7.4.6 — Verify benefit
│   │
│   └── Lesson 7.5 — Reliable Probability Estimates
│       ├── 7.5.1 — Predicted probabilities versus observed frequencies
│       ├── 7.5.2 — Calibration curve
│       ├── 7.5.3 — CalibratedClassifierCV
│       ├── 7.5.4 — Independent calibration data
│       ├── 7.5.5 — Sigmoid versus isotonic
│       └── 7.5.6 — Compare calibration
│
├── 08. Unsupervised and specialized workflows
│   │
│   ├── Lesson 8.1 — Discovering Clusters
│   │   ├── 8.1.1 — Unlabeled examples
│   │   ├── 8.1.2 — KMeans
│   │   ├── 8.1.3 — Cluster centers
│   │   ├── 8.1.4 — Assignment and inertia
│   │   ├── 8.1.5 — Choosing k
│   │   └── 8.1.6 — Plot clusters
│   │
│   ├── Lesson 8.2 — Non-Spherical Clusters
│   │   ├── 8.2.1 — DBSCAN density
│   │   ├── 8.2.2 — Noise labels
│   │   ├── 8.2.3 — Hierarchical clustering
│   │   ├── 8.2.4 — Linkage choice
│   │   ├── 8.2.5 — Compare cluster shapes
│   │   └── 8.2.6 — Evaluate without labels
│   │
│   ├── Lesson 8.3 — Reducing Dimensions
│   │   ├── 8.3.1 — Correlated features
│   │   ├── 8.3.2 — PCA
│   │   ├── 8.3.3 — Centering and scaling
│   │   ├── 8.3.4 — Components
│   │   ├── 8.3.5 — Explained variance
│   │   └── 8.3.6 — Project and reconstruct
│   │
│   ├── Lesson 8.4 — Detecting Unusual Records
│   │   ├── 8.4.1 — Anomalies versus normal variation
│   │   ├── 8.4.2 — IsolationForest
│   │   ├── 8.4.3 — Scores
│   │   ├── 8.4.4 — Contamination setting
│   │   ├── 8.4.5 — Review flagged examples
│   │   └── 8.4.6 — Measure false alarms
│   │
│   └── Lesson 8.5 — Learning from Text and Streams
│       ├── 8.5.1 — Text vectorization
│       ├── 8.5.2 — CountVectorizer and TF-IDF
│       ├── 8.5.3 — Sparse input
│       ├── 8.5.4 — Supported partial_fit estimators
│       ├── 8.5.5 — Batch updates
│       └── 8.5.6 — Monitor changing performance
│   ────────────────────────────────────────
│
└── 09. From experiment to application
    │
    ├── Lesson 9.1 — Interpreting Predictions
    │   ├── 9.1.1 — Feature importance versus causality
    │   ├── 9.1.2 — Permutation importance
    │   ├── 9.1.3 — Held-out performance
    │   ├── 9.1.4 — Partial dependence
    │   ├── 9.1.5 — Correlated input caveats
    │   └── 9.1.6 — Inspect individual errors
    │
    ├── Lesson 9.2 — Custom Components
    │   ├── 9.2.1 — Why reusable components matter
    │   ├── 9.2.2 — Estimator protocol
    │   ├── 9.2.3 — Custom TransformerMixin
    │   ├── 9.2.4 — fit and transform contract
    │   ├── 9.2.5 — Pipeline tests
    │   └── 9.2.6 — Parameter cloning
    │
    ├── Lesson 9.3 — Saving and Reusing Models
    │   ├── 9.3.1 — Serialization format options
    │   ├── 9.3.2 — Save entire pipeline
    │   ├── 9.3.3 — Trusted artifact safety
    │   ├── 9.3.4 — Version compatibility
    │   ├── 9.3.5 — Reload test
    │   └── 9.3.6 — Predict on new input
    │
    ├── Lesson 9.4 — Operating a Prediction System
    │   ├── 9.4.1 — Input schema
    │   ├── 9.4.2 — Training-serving consistency
    │   ├── 9.4.3 — Model endpoint
    │   ├── 9.4.4 — Data drift
    │   ├── 9.4.5 — Monitoring metrics
    │   └── 9.4.6 — Retraining triggers
    │
    └── Lesson 9.5 — Capstone Prediction Project
        ├── 9.5.1 — Specify real problem
        ├── 9.5.2 — Build baseline
        ├── 9.5.3 — Prepare data pipeline
        ├── 9.5.4 — Tune with validation
        ├── 9.5.5 — Evaluate untouched test data
        └── 9.5.6 — Deliver a reproducible inference artifact
```

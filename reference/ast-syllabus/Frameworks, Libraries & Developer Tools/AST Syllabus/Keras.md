# Keras — Mini Syllabus

**AST-style hierarchical knowledge tree | Beginner-friendly → Applied implementation**

- **Category:** Deep Learning
- **Sections:** 8
- **Lessons:** 40
- **Sublessons:** 240
- **Structure:** Framework / Library → Section → Lesson → Numbered sublesson
- **Official documentation:** https://keras.io/guides/

## Learning progression

Understand what the tool is, why it exists, what problem it solves, where it fits in the ecosystem, how its mechanism works and how a developer would design a solution around it. No installation or API-first teaching in the opening section. Then progress into setup, a first working example, implementation patterns, constraints and applied projects. Introduce prerequisites where they are first needed; do not assume prior familiarity with the tool.

## Lesson generation rules

- Generate one lesson group per `Lesson <section.lesson ID> —` node; include all six numbered sublessons in order and preserve exact IDs.
- Level 1 Beginner friendly only. Build the idea; teach jargon on the go. No textbook filler, childish analogies or unexplained API names.
- Explain what each concept is, why it matters and where it fits before demonstrating how.
- Opening section: conceptual explanation, architectural illustrations, meaningful comparisons and realistic input/output examples; no setup, boilerplate or code-first teaching.
- Later sections: runnable examples when appropriate, clear inputs, expected outputs, common errors and verification; explain prerequisites before using them.
- Verify version-sensitive packages, APIs, capabilities and deployment options against the official documentation.
- Explain tensor shapes, weights, layers and training with real traces; distinguish the Keras 3 API from its computational backend.
- Provide static, legible SVG diagrams of real mechanisms; use clear labels and generous spacing without overlaps.

## Section allocation

| Section | Lessons |
|---|---:|
| 01. Understanding Keras | 5 |
| 02. First neural network | 5 |
| 03. Model architecture and training | 5 |
| 04. Building reliable dense models | 5 |
| 05. Computer vision in Keras | 5 |
| 06. Sequence and language models | 5 |
| 07. Custom components and performance | 5 |
| 08. Delivery and applied projects | 5 |
| **Total** | **40** |

## Complete syllabus tree

```text
Keras
│
├── 01. Understanding Keras
│   │
│   ├── Lesson 1.1 — What Is Keras?
│   │   ├── 1.1.1 — Deep learning and neural networks in context
│   │   ├── 1.1.2 — Keras as a high-level Python API
│   │   ├── 1.1.3 — Models as compositions of layers
│   │   ├── 1.1.4 — What Keras abstracts
│   │   ├── 1.1.5 — Things Keras does not do by itself
│   │   └── 1.1.6 — Real application examples
│   │
│   ├── Lesson 1.2 — Why Was Keras Created?
│   │   ├── 1.2.1 — Complex manual neural network code
│   │   ├── 1.2.2 — Reusable layer building blocks
│   │   ├── 1.2.3 — Standard training workflow
│   │   ├── 1.2.4 — Faster experimentation
│   │   ├── 1.2.5 — Progressive control for advanced users
│   │   └── 1.2.6 — When low-level APIs are preferable
│   │
│   ├── Lesson 1.3 — Keras and the Deep Learning Ecosystem
│   │   ├── 1.3.1 — Keras 3 multi-backend architecture
│   │   ├── 1.3.2 — Relationship to TensorFlow
│   │   ├── 1.3.3 — Relationship to PyTorch
│   │   ├── 1.3.4 — Relationship to JAX
│   │   ├── 1.3.5 — Backend-specific boundaries
│   │   └── 1.3.6 — Comparing with hand-written training loops
│   │
│   ├── Lesson 1.4 — How Keras Works Internally
│   │   ├── 1.4.1 — Tensors and computation
│   │   ├── 1.4.2 — Layers with weights
│   │   ├── 1.4.3 — Forward propagation
│   │   ├── 1.4.4 — Loss and gradients
│   │   ├── 1.4.5 — Optimizer updates
│   │   └── 1.4.6 — Role of the selected backend
│   │
│   └── Lesson 1.5 — Anatomy of a Keras Project
│       ├── 1.5.1 — Problem formulation
│       ├── 1.5.2 — Input and label contract
│       ├── 1.5.3 — Model architecture
│       ├── 1.5.4 — Compile and training
│       ├── 1.5.5 — Evaluation
│       └── 1.5.6 — Inference and deployment
│
├── 02. First neural network
│   │
│   ├── Lesson 2.1 — Setting Up Keras
│   │   ├── 2.1.1 — Python environment
│   │   ├── 2.1.2 — Backend installation
│   │   ├── 2.1.3 — Backend selection before import
│   │   ├── 2.1.4 — Device compatibility
│   │   ├── 2.1.5 — Version checks
│   │   └── 2.1.6 — Run a smoke test
│   │
│   ├── Lesson 2.2 — Understanding Tensor Shapes
│   │   ├── 2.2.1 — Scalar and array
│   │   ├── 2.2.2 — Batch dimension
│   │   ├── 2.2.3 — Feature dimensions
│   │   ├── 2.2.4 — Dtypes
│   │   ├── 2.2.5 — Keras Input
│   │   └── 2.2.6 — Inspect shape mismatches
│   │
│   ├── Lesson 2.3 — Layers and Activations
│   │   ├── 2.3.1 — Dense layer input
│   │   ├── 2.3.2 — Weights and bias
│   │   ├── 2.3.3 — Activation function
│   │   ├── 2.3.4 — Output shape
│   │   ├── 2.3.5 — Trainable parameters
│   │   └── 2.3.6 — Inspect layer output
│   │
│   ├── Lesson 2.4 — The Sequential API
│   │   ├── 2.4.1 — Ordered layer stack
│   │   ├── 2.4.2 — Model construction
│   │   ├── 2.4.3 — Input declaration
│   │   ├── 2.4.4 — Model summary
│   │   ├── 2.4.5 — Forward call
│   │   └── 2.4.6 — Trace sample tensor
│   │
│   └── Lesson 2.5 — Training a First Model
│       ├── 2.5.1 — Loss choice
│       ├── 2.5.2 — Optimizer
│       ├── 2.5.3 — compile
│       ├── 2.5.4 — fit batches and epochs
│       ├── 2.5.5 — Validation data
│       └── 2.5.6 — Inspect training history
│   ────────────────────────────────────────
│
├── 03. Model architecture and training
│   │
│   ├── Lesson 3.1 — The Functional API
│   │   ├── 3.1.1 — Symbolic inputs
│   │   ├── 3.1.2 — Calling layers on tensors
│   │   ├── 3.1.3 — Connecting branches
│   │   ├── 3.1.4 — Creating Model
│   │   ├── 3.1.5 — Shared layer concept
│   │   └── 3.1.6 — Inspect model graph
│   │
│   ├── Lesson 3.2 — Model Subclassing
│   │   ├── 3.2.1 — When graph APIs are insufficient
│   │   ├── 3.2.2 — Model class
│   │   ├── 3.2.3 — __init__ and call
│   │   ├── 3.2.4 — Tracked weights
│   │   ├── 3.2.5 — Build with sample tensor
│   │   └── 3.2.6 — Test forward behavior
│   │
│   ├── Lesson 3.3 — Losses and Metrics
│   │   ├── 3.3.1 — Task and output correspondence
│   │   ├── 3.3.2 — Logits versus probabilities
│   │   ├── 3.3.3 — Binary versus categorical loss
│   │   ├── 3.3.4 — Regression losses
│   │   ├── 3.3.5 — Metric computation
│   │   └── 3.3.6 — Verify on examples
│   │
│   ├── Lesson 3.4 — Optimizers and Learning Rates
│   │   ├── 3.4.1 — Gradient and parameter update
│   │   ├── 3.4.2 — SGD
│   │   ├── 3.4.3 — Adam
│   │   ├── 3.4.4 — Learning rate
│   │   ├── 3.4.5 — Learning rate schedules
│   │   └── 3.4.6 — Compare convergence
│   │
│   └── Lesson 3.5 — Callbacks and Checkpoints
│       ├── 3.5.1 — Training lifecycle events
│       ├── 3.5.2 — EarlyStopping
│       ├── 3.5.3 — ModelCheckpoint
│       ├── 3.5.4 — ReduceLROnPlateau
│       ├── 3.5.5 — History logging
│       └── 3.5.6 — Restore selected weights
│
├── 04. Building reliable dense models
│   │
│   ├── Lesson 4.1 — Binary Classification
│   │   ├── 4.1.1 — Two-class targets
│   │   ├── 4.1.2 — Final sigmoid or logits
│   │   ├── 4.1.3 — Binary crossentropy
│   │   ├── 4.1.4 — Probability threshold
│   │   ├── 4.1.5 — Evaluation
│   │   └── 4.1.6 — Inspect false positives
│   │
│   ├── Lesson 4.2 — Multiclass Classification
│   │   ├── 4.2.1 — Class indices
│   │   ├── 4.2.2 — Softmax or logits
│   │   ├── 4.2.3 — Sparse versus one-hot labels
│   │   ├── 4.2.4 — Categorical loss
│   │   ├── 4.2.5 — Score vector
│   │   └── 4.2.6 — Confusion matrix
│   │
│   ├── Lesson 4.3 — Regression with Neural Networks
│   │   ├── 4.3.1 — Numeric target
│   │   ├── 4.3.2 — Linear output
│   │   ├── 4.3.3 — Target scales
│   │   ├── 4.3.4 — MAE or MSE
│   │   ├── 4.3.5 — Validation
│   │   └── 4.3.6 — Residual plot
│   │
│   ├── Lesson 4.4 — Controlling Overfitting
│   │   ├── 4.4.1 — Training and validation gaps
│   │   ├── 4.4.2 — Dropout
│   │   ├── 4.4.3 — Weight regularization
│   │   ├── 4.4.4 — Early stopping
│   │   ├── 4.4.5 — Compare learning curves
│   │   └── 4.4.6 — Choose configuration
│   │
│   └── Lesson 4.5 — Normalization in Networks
│       ├── 4.5.1 — Batch statistics
│       ├── 4.5.2 — BatchNormalization
│       ├── 4.5.3 — LayerNormalization
│       ├── 4.5.4 — Train versus inference
│       ├── 4.5.5 — Placement
│       └── 4.5.6 — Check outputs
│   ────────────────────────────────────────
│
├── 05. Computer vision in Keras
│   │
│   ├── Lesson 5.1 — Image Tensors and Datasets
│   │   ├── 5.1.1 — Pixels and channels
│   │   ├── 5.1.2 — Image shape
│   │   ├── 5.1.3 — Resize and normalize
│   │   ├── 5.1.4 — Train validation split
│   │   ├── 5.1.5 — Batch loading
│   │   └── 5.1.6 — Verify label mapping
│   │
│   ├── Lesson 5.2 — Convolutional Layers
│   │   ├── 5.2.1 — Local receptive field
│   │   ├── 5.2.2 — Convolution filters
│   │   ├── 5.2.3 — Stride and padding
│   │   ├── 5.2.4 — Feature maps
│   │   ├── 5.2.5 — Output dimensions
│   │   └── 5.2.6 — Inspect activations
│   │
│   ├── Lesson 5.3 — Pooling and Classification Heads
│   │   ├── 5.3.1 — Spatial reduction
│   │   ├── 5.3.2 — Max pooling
│   │   ├── 5.3.3 — Global average pooling
│   │   ├── 5.3.4 — Flatten
│   │   ├── 5.3.5 — Output head
│   │   └── 5.3.6 — Compare parameter counts
│   │
│   ├── Lesson 5.4 — Image Augmentation
│   │   ├── 5.4.1 — Meaning-preserving transforms
│   │   ├── 5.4.2 — RandomFlip and rotation
│   │   ├── 5.4.3 — Training-only application
│   │   ├── 5.4.4 — Inspect generated samples
│   │   ├── 5.4.5 — Avoid leakage
│   │   └── 5.4.6 — Validate performance
│   │
│   └── Lesson 5.5 — Transfer Learning
│       ├── 5.5.1 — Pretrained backbone
│       ├── 5.5.2 — Expected preprocessing
│       ├── 5.5.3 — Freeze layers
│       ├── 5.5.4 — Train new head
│       ├── 5.5.5 — Fine-tune carefully
│       └── 5.5.6 — Compare validation accuracy
│
├── 06. Sequence and language models
│   │
│   ├── Lesson 6.1 — Representing Text
│   │   ├── 6.1.1 — Tokens and vocabulary
│   │   ├── 6.1.2 — Integer IDs
│   │   ├── 6.1.3 — TextVectorization
│   │   ├── 6.1.4 — Sequence length
│   │   ├── 6.1.5 — Fit vocabulary on training
│   │   └── 6.1.6 — Inspect encoded text
│   │
│   ├── Lesson 6.2 — Embeddings and Masks
│   │   ├── 6.2.1 — Embedding lookup
│   │   ├── 6.2.2 — Vocabulary size
│   │   ├── 6.2.3 — Embedding dimension
│   │   ├── 6.2.4 — Padding tokens
│   │   ├── 6.2.5 — Masking behavior
│   │   └── 6.2.6 — Inspect embeddings
│   │
│   ├── Lesson 6.3 — Recurrent Layers
│   │   ├── 6.3.1 — Ordered inputs
│   │   ├── 6.3.2 — Hidden state
│   │   ├── 6.3.3 — SimpleRNN
│   │   ├── 6.3.4 — LSTM and GRU
│   │   ├── 6.3.5 — return_sequences
│   │   └── 6.3.6 — Sequence prediction
│   │
│   ├── Lesson 6.4 — Attention Layers
│   │   ├── 6.4.1 — Queries keys and values
│   │   ├── 6.4.2 — Attention scores
│   │   ├── 6.4.3 — MultiHeadAttention
│   │   ├── 6.4.4 — Masks
│   │   ├── 6.4.5 — Shape tracing
│   │   └── 6.4.6 — Residual connection
│   │
│   └── Lesson 6.5 — Time Series Modeling
│       ├── 6.5.1 — Chronological data
│       ├── 6.5.2 — Window construction
│       ├── 6.5.3 — Forecast target
│       ├── 6.5.4 — Time-respecting split
│       ├── 6.5.5 — Sequence model
│       └── 6.5.6 — Forecast error evaluation
│   ────────────────────────────────────────
│
├── 07. Custom components and performance
│   │
│   ├── Lesson 7.1 — Custom Layers
│   │   ├── 7.1.1 — Why build a layer
│   │   ├── 7.1.2 — Layer subclass
│   │   ├── 7.1.3 — add_weight
│   │   ├── 7.1.4 — build and call
│   │   ├── 7.1.5 — Configuration
│   │   └── 7.1.6 — Test shapes
│   │
│   ├── Lesson 7.2 — Custom Objectives
│   │   ├── 7.2.1 — Loss callable
│   │   ├── 7.2.2 — Elementwise values
│   │   ├── 7.2.3 — Reduction
│   │   ├── 7.2.4 — Stable computation
│   │   ├── 7.2.5 — Custom metric state
│   │   └── 7.2.6 — Test numeric results
│   │
│   ├── Lesson 7.3 — Custom Training Behavior
│   │   ├── 7.3.1 — Default training step
│   │   ├── 7.3.2 — Backend-specific automatic differentiation
│   │   ├── 7.3.3 — Gradient updates
│   │   ├── 7.3.4 — Metric reporting
│   │   ├── 7.3.5 — Overriding training step
│   │   └── 7.3.6 — Compare outputs
│   │
│   ├── Lesson 7.4 — Multi-Input and Multi-Output Models
│   │   ├── 7.4.1 — Separate input branches
│   │   ├── 7.4.2 — Merge operations
│   │   ├── 7.4.3 — Named output heads
│   │   ├── 7.4.4 — Multiple loss values
│   │   ├── 7.4.5 — Loss weights
│   │   └── 7.4.6 — Dictionary data
│   │
│   └── Lesson 7.5 — Performance Across Backends
│       ├── 7.5.1 — Device placement
│       ├── 7.5.2 — Mixed precision
│       ├── 7.5.3 — Batch size effects
│       ├── 7.5.4 — Distribution options
│       ├── 7.5.5 — Benchmark method
│       └── 7.5.6 — Backend-specific limitations
│
└── 08. Delivery and applied projects
    │
    ├── Lesson 8.1 — Model Experimentation
    │   ├── 8.1.1 — Configuration choices
    │   ├── 8.1.2 — Reproducible seeds
    │   ├── 8.1.3 — Validation objective
    │   ├── 8.1.4 — KerasTuner where supported
    │   ├── 8.1.5 — Compare trials
    │   └── 8.1.6 — Record result
    │
    ├── Lesson 8.2 — Saving and Loading Keras Models
    │   ├── 8.2.1 — Architecture and weights
    │   ├── 8.2.2 — .keras format
    │   ├── 8.2.3 — Custom object registration
    │   ├── 8.2.4 — Weights-only save
    │   ├── 8.2.5 — Reload prediction
    │   └── 8.2.6 — Verify equivalence
    │
    ├── Lesson 8.3 — Exporting for Inference
    │   ├── 8.3.1 — Training artifact versus serving artifact
    │   ├── 8.3.2 — Supported exports
    │   ├── 8.3.3 — Input signature
    │   ├── 8.3.4 — Runtime compatibility
    │   ├── 8.3.5 — Inference benchmark
    │   └── 8.3.6 — Verify parity
    │
    ├── Lesson 8.4 — Image Recognition Project
    │   ├── 8.4.1 — Task and dataset
    │   ├── 8.4.2 — Baseline CNN
    │   ├── 8.4.3 — Augmentation
    │   ├── 8.4.4 — Transfer learning comparison
    │   ├── 8.4.5 — Error analysis
    │   └── 8.4.6 — Export model
    │
    └── Lesson 8.5 — End-to-End Deployment Project
        ├── 8.5.1 — Define prediction contract
        ├── 8.5.2 — Build preprocessing
        ├── 8.5.3 — Train model
        ├── 8.5.4 — Validate generalization
        ├── 8.5.5 — Serve predictions
        └── 8.5.6 — Monitor runtime errors
```

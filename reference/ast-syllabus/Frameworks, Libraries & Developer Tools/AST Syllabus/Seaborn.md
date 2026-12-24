# Seaborn — Mini Syllabus

**AST-style hierarchical knowledge tree | Beginner-friendly → Applied implementation**

- **Category:** Statistical Visualization
- **Sections:** 4
- **Lessons:** 20
- **Sublessons:** 120
- **Structure:** Framework / Library → Section → Lesson → Numbered sublesson
- **Official documentation:** https://seaborn.pydata.org/tutorial.html

## Learning progression

Understand what the tool is, why it exists, what problem it solves, where it fits in the ecosystem, how its mechanism works and how a developer would design a solution around it. No installation or API-first teaching in the opening section. Then progress into setup, a first working example, implementation patterns, constraints and applied projects. Introduce prerequisites where they are first needed; do not assume prior familiarity with the tool.

## Lesson generation rules

- Generate one lesson group per `Lesson <section.lesson ID> —` node; include all six numbered sublessons in order and preserve exact IDs.
- Level 1 Beginner friendly only. Build the idea; teach jargon on the go. No textbook filler, childish analogies or unexplained API names.
- Explain what each concept is, why it matters and where it fits before demonstrating how.
- Opening section: conceptual explanation, architectural illustrations, meaningful comparisons and realistic input/output examples; no setup, boilerplate or code-first teaching.
- Later sections: runnable examples when appropriate, clear inputs, expected outputs, common errors and verification; explain prerequisites before using them.
- Verify version-sensitive packages, APIs, capabilities and deployment options against the official documentation.
- Explain the data and statistical summaries before plotting. Map columns to marks; label variables, units and uncertainty; avoid unsupported causal conclusions.
- Provide static, legible SVG diagrams of real mechanisms; use clear labels and generous spacing without overlaps.

## Section allocation

| Section | Lessons |
|---|---:|
| 01. Understanding Seaborn | 5 |
| 02. First statistical visuals | 5 |
| 03. Statistical and multivariable plots | 5 |
| 04. Polishing and applied workflow | 5 |
| **Total** | **20** |

## Complete syllabus tree

```text
Seaborn
│
├── 01. Understanding Seaborn
│   │
│   ├── Lesson 1.1 — What Is Seaborn?
│   │   ├── 1.1.1 — Statistical visualization in plain English
│   │   ├── 1.1.2 — Seaborn as a Python plotting library
│   │   ├── 1.1.3 — Data-driven chart creation
│   │   ├── 1.1.4 — Grouping and distribution views
│   │   ├── 1.1.5 — Common plot families
│   │   └── 1.1.6 — Example exploratory analysis
│   │
│   ├── Lesson 1.2 — Why Use Seaborn?
│   │   ├── 1.2.1 — Manual formatting and grouping code
│   │   ├── 1.2.2 — Consistent visual styles
│   │   ├── 1.2.3 — Statistical summaries
│   │   ├── 1.2.4 — Comparing categories
│   │   ├── 1.2.5 — Multivariable mapping
│   │   └── 1.2.6 — When another plotting tool is preferable
│   │
│   ├── Lesson 1.3 — Seaborn in the Python Ecosystem
│   │   ├── 1.3.1 — Pandas tables
│   │   ├── 1.3.2 — NumPy data
│   │   ├── 1.3.3 — Matplotlib figure and axes
│   │   ├── 1.3.4 — Seaborn higher-level interface
│   │   ├── 1.3.5 — Plotly comparison
│   │   └── 1.3.6 — Place in analysis workflow
│   │
│   ├── Lesson 1.4 — How Seaborn Builds a Plot
│   │   ├── 1.4.1 — Data frame columns
│   │   ├── 1.4.2 — Mapping variables to visual marks
│   │   ├── 1.4.3 — Hue and style
│   │   ├── 1.4.4 — Statistical aggregation
│   │   ├── 1.4.5 — Matplotlib rendering
│   │   └── 1.4.6 — Trace a grouped plot
│   │
│   └── Lesson 1.5 — Choosing a Statistical Visualization
│       ├── 1.5.1 — Question to answer
│       ├── 1.5.2 — Variable types
│       ├── 1.5.3 — Distribution versus relationship
│       ├── 1.5.4 — Group comparison
│       ├── 1.5.5 — Uncertainty and sample size
│       └── 1.5.6 — Select meaningful chart
│
├── 02. First statistical visuals
│   │
│   ├── Lesson 2.1 — Set Up and Create a Plot
│   │   ├── 2.1.1 — Install dependencies
│   │   ├── 2.1.2 — Import conventions
│   │   ├── 2.1.3 — Load dataset
│   │   ├── 2.1.4 — set_theme
│   │   ├── 2.1.5 — Make first scatterplot
│   │   └── 2.1.6 — Inspect and save figure
│   │
│   ├── Lesson 2.2 — Organizing Data for Seaborn
│   │   ├── 2.2.1 — Long and wide formats
│   │   ├── 2.2.2 — Tidy table
│   │   ├── 2.2.3 — Melt or pivot
│   │   ├── 2.2.4 — Missing data
│   │   ├── 2.2.5 — Category ordering
│   │   └── 2.2.6 — Verify mapped rows
│   │
│   ├── Lesson 2.3 — Relationship Plots
│   │   ├── 2.3.1 — Scatterplot
│   │   ├── 2.3.2 — Lineplot
│   │   ├── 2.3.3 — X and y mappings
│   │   ├── 2.3.4 — Hue and size
│   │   ├── 2.3.5 — Line aggregation
│   │   └── 2.3.6 — Interpret relationships
│   │
│   ├── Lesson 2.4 — Distribution Plots
│   │   ├── 2.4.1 — Histograms and binning
│   │   ├── 2.4.2 — Density estimation
│   │   ├── 2.4.3 — ECDF
│   │   ├── 2.4.4 — Group distributions
│   │   ├── 2.4.5 — Normalization
│   │   └── 2.4.6 — Compare shapes and limitations
│   │
│   └── Lesson 2.5 — Comparing Categories
│       ├── 2.5.1 — Strip and swarm marks
│       ├── 2.5.2 — Box plot
│       ├── 2.5.3 — Violin plot
│       ├── 2.5.4 — Outliers
│       ├── 2.5.5 — Category order
│       └── 2.5.6 — Compare sample distributions
│   ────────────────────────────────────────
│
├── 03. Statistical and multivariable plots
│   │
│   ├── Lesson 3.1 — Visualizing Estimates
│   │   ├── 3.1.1 — Barplot and pointplot
│   │   ├── 3.1.2 — Estimator choice
│   │   ├── 3.1.3 — Error bars
│   │   ├── 3.1.4 — Unequal sample sizes
│   │   ├── 3.1.5 — Uncertainty meaning
│   │   └── 3.1.6 — Avoid misleading comparisons
│   │
│   ├── Lesson 3.2 — Facet Grids
│   │   ├── 3.2.1 — Rows and columns
│   │   ├── 3.2.2 — Figure-level plots
│   │   ├── 3.2.3 — Shared scales
│   │   ├── 3.2.4 — Facet labels
│   │   ├── 3.2.5 — Group comparison
│   │   └── 3.2.6 — Inspect readability
│   │
│   ├── Lesson 3.3 — Pair and Joint Relationships
│   │   ├── 3.3.1 — Pairplot variable pairs
│   │   ├── 3.3.2 — Diagonal distribution
│   │   ├── 3.3.3 — Jointplot
│   │   ├── 3.3.4 — Marginal distributions
│   │   ├── 3.3.5 — Group mapping
│   │   └── 3.3.6 — Interpret dependence
│   │
│   ├── Lesson 3.4 — Regression and Heatmaps
│   │   ├── 3.4.1 — Fitted line
│   │   ├── 3.4.2 — Confidence interval
│   │   ├── 3.4.3 — Regression caveats
│   │   ├── 3.4.4 — Pivot matrix
│   │   ├── 3.4.5 — Heatmap colors and values
│   │   └── 3.4.6 — Interpret correlation
│   │
│   └── Lesson 3.5 — Seaborn Objects Interface
│       ├── 3.5.1 — Plot specification
│       ├── 3.5.2 — Marks
│       ├── 3.5.3 — Variable mappings
│       ├── 3.5.4 — Statistics and transforms
│       ├── 3.5.5 — Scales
│       └── 3.5.6 — Compose a chart
│
└── 04. Polishing and applied workflow
    │
    ├── Lesson 4.1 — Color and Theme Design
    │   ├── 4.1.1 — Categorical palettes
    │   ├── 4.1.2 — Sequential palettes
    │   ├── 4.1.3 — Diverging scales
    │   ├── 4.1.4 — Accessibility
    │   ├── 4.1.5 — Theme settings
    │   └── 4.1.6 — Compare readable variants
    │
    ├── Lesson 4.2 — Customizing Matplotlib Output
    │   ├── 4.2.1 — Axes and Figure objects
    │   ├── 4.2.2 — Titles and captions
    │   ├── 4.2.3 — Tick marks
    │   ├── 4.2.4 — Legends
    │   ├── 4.2.5 — Layout
    │   └── 4.2.6 — Export
    │
    ├── Lesson 4.3 — Uncertainty and Statistical Honesty
    │   ├── 4.3.1 — Sample size
    │   ├── 4.3.2 — Variability
    │   ├── 4.3.3 — Confidence intervals
    │   ├── 4.3.4 — Bootstrap estimates
    │   ├── 4.3.5 — Label uncertainty
    │   └── 4.3.6 — Avoid causal claims
    │
    ├── Lesson 4.4 — Exploratory Analysis Project
    │   ├── 4.4.1 — Prepare tidy data
    │   ├── 4.4.2 — Select distribution view
    │   ├── 4.4.3 — Compare groups
    │   ├── 4.4.4 — Examine relationships
    │   ├── 4.4.5 — Report limitations
    │   └── 4.4.6 — Export figure set
    │
    └── Lesson 4.5 — Visual Report Capstone
        ├── 4.5.1 — Choose analysis question
        ├── 4.5.2 — Build matching plots
        ├── 4.5.3 — Consistent scales
        ├── 4.5.4 — Units and labels
        ├── 4.5.5 — Accessible theme
        └── 4.5.6 — Inspect final report
```

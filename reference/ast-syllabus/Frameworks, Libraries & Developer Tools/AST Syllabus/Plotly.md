# Plotly — Mini Syllabus

**AST-style hierarchical knowledge tree | Beginner-friendly → Applied implementation**

- **Category:** Interactive Visualization
- **Sections:** 5
- **Lessons:** 25
- **Sublessons:** 150
- **Structure:** Framework / Library → Section → Lesson → Numbered sublesson
- **Official documentation:** https://plotly.com/python/

## Learning progression

Understand what the tool is, why it exists, what problem it solves, where it fits in the ecosystem, how its mechanism works and how a developer would design a solution around it. No installation or API-first teaching in the opening section. Then progress into setup, a first working example, implementation patterns, constraints and applied projects. Introduce prerequisites where they are first needed; do not assume prior familiarity with the tool.

## Lesson generation rules

- Generate one lesson group per `Lesson <section.lesson ID> —` node; include all six numbered sublessons in order and preserve exact IDs.
- Level 1 Beginner friendly only. Build the idea; teach jargon on the go. No textbook filler, childish analogies or unexplained API names.
- Explain what each concept is, why it matters and where it fits before demonstrating how.
- Opening section: conceptual explanation, architectural illustrations, meaningful comparisons and realistic input/output examples; no setup, boilerplate or code-first teaching.
- Later sections: runnable examples when appropriate, clear inputs, expected outputs, common errors and verification; explain prerequisites before using them.
- Verify version-sensitive packages, APIs, capabilities and deployment options against the official documentation.
- Explain figure, trace, layout and renderer; use valid data and readable axes. Demonstrate interactive features in implementation, but keep educational SVGs static.
- Provide static, legible SVG diagrams of real mechanisms; use clear labels and generous spacing without overlaps.

## Section allocation

| Section | Lessons |
|---|---:|
| 01. Understanding Plotly | 5 |
| 02. First figures | 5 |
| 03. Analytical charts | 5 |
| 04. Interactive controls and presentation | 5 |
| 05. Delivery and real applications | 5 |
| **Total** | **25** |

## Complete syllabus tree

```text
Plotly
│
├── 01. Understanding Plotly
│   │
│   ├── Lesson 1.1 — What Is Plotly?
│   │   ├── 1.1.1 — Data visualization purpose
│   │   ├── 1.1.2 — Plotly as an interactive charting library
│   │   ├── 1.1.3 — Browser-rendered figures
│   │   ├── 1.1.4 — Traces and user interactions
│   │   ├── 1.1.5 — Common chart types
│   │   └── 1.1.6 — Real analytics applications
│   │
│   ├── Lesson 1.2 — Why Use Plotly?
│   │   ├── 1.2.1 — Limitations of static charts for exploration
│   │   ├── 1.2.2 — Hover and zoom
│   │   ├── 1.2.3 — Dynamic filtering
│   │   ├── 1.2.4 — Shareable browser output
│   │   ├── 1.2.5 — Data application integration
│   │   └── 1.2.6 — When static plots are better
│   │
│   ├── Lesson 1.3 — Plotly in the Visualization Ecosystem
│   │   ├── 1.3.1 — Plotly.py and Plotly.js relationship
│   │   ├── 1.3.2 — Plotly Express
│   │   ├── 1.3.3 — Graph objects
│   │   ├── 1.3.4 — Dash application framework
│   │   ├── 1.3.5 — Matplotlib and Seaborn distinctions
│   │   └── 1.3.6 — Choose the right tool
│   │
│   ├── Lesson 1.4 — How a Plotly Figure Works
│   │   ├── 1.4.1 — Source data
│   │   ├── 1.4.2 — Trace
│   │   ├── 1.4.3 — Layout
│   │   ├── 1.4.4 — JSON representation
│   │   ├── 1.4.5 — JavaScript renderer
│   │   └── 1.4.6 — Trace a chart from Python to screen
│   │
│   └── Lesson 1.5 — Designing an Interactive Chart
│       ├── 1.5.1 — Question and audience
│       ├── 1.5.2 — Variable types
│       ├── 1.5.3 — Visual encoding
│       ├── 1.5.4 — Useful interactions
│       ├── 1.5.5 — Chart accessibility
│       └── 1.5.6 — Success and performance criteria
│
├── 02. First figures
│   │
│   ├── Lesson 2.1 — Setting Up Plotly
│   │   ├── 2.1.1 — Python environment
│   │   ├── 2.1.2 — Install library
│   │   ├── 2.1.3 — Renderers
│   │   ├── 2.1.4 — Sample data
│   │   ├── 2.1.5 — Create first figure
│   │   └── 2.1.6 — Verify local display
│   │
│   ├── Lesson 2.2 — Plotly Express Basics
│   │   ├── 2.2.1 — DataFrame and column labels
│   │   ├── 2.2.2 — Chart constructor
│   │   ├── 2.2.3 — x and y
│   │   ├── 2.2.4 — Color grouping
│   │   ├── 2.2.5 — Hover fields
│   │   └── 2.2.6 — Inspect generated figure
│   │
│   ├── Lesson 2.3 — Graph Objects Basics
│   │   ├── 2.3.1 — Figure constructor
│   │   ├── 2.3.2 — Trace classes
│   │   ├── 2.3.3 — add_trace
│   │   ├── 2.3.4 — Layout
│   │   ├── 2.3.5 — update_traces
│   │   └── 2.3.6 — Inspect JSON
│   │
│   ├── Lesson 2.4 — Scatter and Line Charts
│   │   ├── 2.4.1 — Marker coordinates
│   │   ├── 2.4.2 — Ordered line data
│   │   ├── 2.4.3 — Grouped traces
│   │   ├── 2.4.4 — Missing points
│   │   ├── 2.4.5 — Axis labels
│   │   └── 2.4.6 — Verify hover values
│   │
│   └── Lesson 2.5 — Bar and Distribution Charts
│       ├── 2.5.1 — Grouped versus stacked bars
│       ├── 2.5.2 — Category order
│       ├── 2.5.3 — Histogram bins
│       ├── 2.5.4 — Box plot
│       ├── 2.5.5 — Violin plot
│       └── 2.5.6 — Compare meaningful summaries
│   ────────────────────────────────────────
│
├── 03. Analytical charts
│   │
│   ├── Lesson 3.1 — Heatmaps and Color Scales
│   │   ├── 3.1.1 — Matrix shape
│   │   ├── 3.1.2 — Row and column labels
│   │   ├── 3.1.3 — Heatmap trace
│   │   ├── 3.1.4 — Color scale
│   │   ├── 3.1.5 — Colorbar units
│   │   └── 3.1.6 — Inspect cells
│   │
│   ├── Lesson 3.2 — Time Series Exploration
│   │   ├── 3.2.1 — Dates and missing periods
│   │   ├── 3.2.2 — Date axis
│   │   ├── 3.2.3 — Range selector
│   │   ├── 3.2.4 — Range slider
│   │   ├── 3.2.5 — Hover values
│   │   └── 3.2.6 — Check zoom
│   │
│   ├── Lesson 3.3 — Facets and Subplots
│   │   ├── 3.3.1 — Facet groups
│   │   ├── 3.3.2 — make_subplots
│   │   ├── 3.3.3 — Row-column arrangement
│   │   ├── 3.3.4 — Shared axes
│   │   ├── 3.3.5 — Secondary axis caveat
│   │   └── 3.3.6 — Inspect labels
│   │
│   ├── Lesson 3.4 — Uncertainty and Benchmarks
│   │   ├── 3.4.1 — Error bars
│   │   ├── 3.4.2 — Confidence bands
│   │   ├── 3.4.3 — Reference line
│   │   ├── 3.4.4 — Interval interpretation
│   │   ├── 3.4.5 — Hover precision
│   │   └── 3.4.6 — Label source units
│   │
│   └── Lesson 3.5 — Geographic and 3D Figures
│       ├── 3.5.1 — Latitude and longitude
│       ├── 3.5.2 — GeoJSON identifiers
│       ├── 3.5.3 — Supported map traces
│       ├── 3.5.4 — Scatter3d
│       ├── 3.5.5 — Surface plot
│       └── 3.5.6 — Validate coordinates
│
├── 04. Interactive controls and presentation
│   │
│   ├── Lesson 4.1 — Styling Figure Layout
│   │   ├── 4.1.1 — Templates
│   │   ├── 4.1.2 — Typography
│   │   ├── 4.1.3 — Margins
│   │   ├── 4.1.4 — Axis range and ticks
│   │   ├── 4.1.5 — Legend position
│   │   └── 4.1.6 — Responsive display
│   │
│   ├── Lesson 4.2 — Hover and Selection
│   │   ├── 4.2.1 — Hovertemplate
│   │   ├── 4.2.2 — customdata
│   │   ├── 4.2.3 — Legend group
│   │   ├── 4.2.4 — Selection modes
│   │   ├── 4.2.5 — Selected point data
│   │   └── 4.2.6 — Verify displayed values
│   │
│   ├── Lesson 4.3 — Annotations and Shapes
│   │   ├── 4.3.1 — Chart annotation
│   │   ├── 4.3.2 — Reference lines
│   │   ├── 4.3.3 — Axis coordinates
│   │   ├── 4.3.4 — Paper coordinates
│   │   ├── 4.3.5 — Label placement
│   │   └── 4.3.6 — Prevent overlaps
│   │
│   ├── Lesson 4.4 — Update Menus and Animation
│   │   ├── 4.4.1 — Buttons and visibility
│   │   ├── 4.4.2 — Trace update
│   │   ├── 4.4.3 — Animation frames
│   │   ├── 4.4.4 — Slider control
│   │   ├── 4.4.5 — Fixed comparison scales
│   │   └── 4.4.6 — Test transitions
│   │
│   └── Lesson 4.5 — Hierarchies and Flows
│       ├── 4.5.1 — Treemap
│       ├── 4.5.2 — Sunburst
│       ├── 4.5.3 — Parent identifiers
│       ├── 4.5.4 — Sankey nodes
│       ├── 4.5.5 — Link weights
│       └── 4.5.6 — Check hierarchy and flow totals
│   ────────────────────────────────────────
│
└── 05. Delivery and real applications
    │
    ├── Lesson 5.1 — Efficient Large-Data Charts
    │   ├── 5.1.1 — Trace point count
    │   ├── 5.1.2 — WebGL where supported
    │   ├── 5.1.3 — Sampling
    │   ├── 5.1.4 — Aggregation
    │   ├── 5.1.5 — Memory limits
    │   └── 5.1.6 — Benchmark responsiveness
    │
    ├── Lesson 5.2 — Sharing Interactive Figures
    │   ├── 5.2.1 — write_html
    │   ├── 5.2.2 — Embedded script versus external dependency
    │   ├── 5.2.3 — Offline opening
    │   ├── 5.2.4 — Data exposure
    │   ├── 5.2.5 — Responsive behavior
    │   └── 5.2.6 — Verify file
    │
    ├── Lesson 5.3 — Exporting Static Images
    │   ├── 5.3.1 — Required rendering dependency
    │   ├── 5.3.2 — PNG and SVG
    │   ├── 5.3.3 — Resolution
    │   ├── 5.3.4 — Font and labels
    │   ├── 5.3.5 — Static limitations
    │   └── 5.3.6 — Inspect exported figure
    │
    ├── Lesson 5.4 — Building a Dash Analytics App
    │   ├── 5.4.1 — App layout
    │   ├── 5.4.2 — Graph component
    │   ├── 5.4.3 — Filter input
    │   ├── 5.4.4 — Callback
    │   ├── 5.4.5 — Updated figure
    │   └── 5.4.6 — Test locally
    │
    └── Lesson 5.5 — Interactive Dashboard Project
        ├── 5.5.1 — Select metrics and datasets
        ├── 5.5.2 — Build trend and category views
        ├── 5.5.3 — Add useful filters
        ├── 5.5.4 — Test hover and zoom
        ├── 5.5.5 — Optimize performance
        └── 5.5.6 — Deliver deployable artifact
```

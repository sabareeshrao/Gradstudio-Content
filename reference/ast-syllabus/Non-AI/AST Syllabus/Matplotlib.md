# Matplotlib — Syllabus

**AST-style hierarchical knowledge tree | Beginner → Advanced**

- **Category:** Data Science & Mathematics
- **Sections:** 12
- **Lessons:** 60
- **Sublessons:** 300
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.
- Treat Matplotlib as an independent curriculum covering Python plotting, scientific visualization, figure composition and export. Teach animation and interactive plotting concepts with static explanatory cards.

## Complete syllabus tree

```text
Matplotlib
│
├── 01. Matplotlib Foundations
│
│   ├── Lesson 1.1 — Introduction to Matplotlib
│   │   ├── 1.1.1 — What Is Matplotlib?
│   │   ├── 1.1.2 — Python Visualization Ecosystem
│   │   ├── 1.1.3 — Matplotlib vs. Seaborn and Plotly
│   │   ├── 1.1.4 — Scientific and Analytical Plotting
│   │   └── 1.1.5 — Common Visualization Use Cases
│   │
│   ├── Lesson 1.2 — Installation and Plotting Environment
│   │   ├── 1.2.1 — Installing Matplotlib
│   │   ├── 1.2.2 — Importing pyplot
│   │   ├── 1.2.3 — Working in Python Scripts
│   │   ├── 1.2.4 — Working in Jupyter Notebooks
│   │   └── 1.2.5 — Displaying and Closing Figures
│   │
│   ├── Lesson 1.3 — First Matplotlib Plots
│   │   ├── 1.3.1 — Preparing X and Y Data
│   │   ├── 1.3.2 — Creating a Line Plot
│   │   ├── 1.3.3 — Adding Titles and Labels
│   │   ├── 1.3.4 — Displaying a Plot
│   │   └── 1.3.5 — Saving a First Figure
│   │
│   ├── Lesson 1.4 — Matplotlib Figure Anatomy
│   │   ├── 1.4.1 — Figure Object
│   │   ├── 1.4.2 — Axes Object
│   │   ├── 1.4.3 — Axis Objects
│   │   ├── 1.4.4 — Artists and Plot Elements
│   │   └── 1.4.5 — Figure and Axes Hierarchy
│   │
│   └── Lesson 1.5 — Plotting Interfaces and Workflow
│       ├── 1.5.1 — pyplot Stateful Interface
│       ├── 1.5.2 — Object-Oriented Plotting Interface
│       ├── 1.5.3 — Creating Figures and Axes Explicitly
│       ├── 1.5.4 — Plotting Multiple Datasets
│       └── 1.5.5 — Choosing a Plotting Interface
│
├── 02. Data Preparation and Core Plot Types
│
│   ├── Lesson 2.1 — Preparing Data for Visualization
│   │   ├── 2.1.1 — Python Lists and NumPy Arrays
│   │   ├── 2.1.2 — Pandas Series and DataFrames
│   │   ├── 2.1.3 — Matching Data Dimensions
│   │   ├── 2.1.4 — Handling Missing Values
│   │   └── 2.1.5 — Sorting Data for Accurate Plots
│   │
│   ├── Lesson 2.2 — Line Plots
│   │   ├── 2.2.1 — Single and Multiple Lines
│   │   ├── 2.2.2 — Line Styles and Widths
│   │   ├── 2.2.3 — Markers and Marker Sizes
│   │   ├── 2.2.4 — Plotting Ordered Data
│   │   └── 2.2.5 — Comparing Trends
│   │
│   ├── Lesson 2.3 — Scatter Plots
│   │   ├── 2.3.1 — X and Y Point Coordinates
│   │   ├── 2.3.2 — Marker Shapes and Sizes
│   │   ├── 2.3.3 — Mapping Colors to Values
│   │   ├── 2.3.4 — Transparency and Overplotting
│   │   └── 2.3.5 — Interpreting Relationships
│   │
│   ├── Lesson 2.4 — Bar Charts
│   │   ├── 2.4.1 — Vertical and Horizontal Bars
│   │   ├── 2.4.2 — Grouped Bar Charts
│   │   ├── 2.4.3 — Stacked Bar Charts
│   │   ├── 2.4.4 — Bar Positions and Widths
│   │   └── 2.4.5 — Displaying Values and Comparisons
│   │
│   └── Lesson 2.5 — Area, Step and Stem Plots
│       ├── 2.5.1 — Filled Area Charts
│       ├── 2.5.2 — Stacked Area Charts
│       ├── 2.5.3 — Step Plots
│       ├── 2.5.4 — Stem Plots
│       └── 2.5.5 — Choosing Suitable Plot Types
│
├── 03. Axes, Scales, Ticks and Coordinate Systems
│
│   ├── Lesson 3.1 — Axis Limits and Data Ranges
│   │   ├── 3.1.1 — Automatic Axis Limits
│   │   ├── 3.1.2 — Setting X and Y Limits
│   │   ├── 3.1.3 — Margins and Autoscaling
│   │   ├── 3.1.4 — Reversing Axis Direction
│   │   └── 3.1.5 — Aspect Ratio and Equal Scaling
│   │
│   ├── Lesson 3.2 — Linear, Logarithmic and Specialized Scales
│   │   ├── 3.2.1 — Linear Scales
│   │   ├── 3.2.2 — Logarithmic Scales
│   │   ├── 3.2.3 — Symmetric Logarithmic Scales
│   │   ├── 3.2.4 — Logit Scale Concepts
│   │   └── 3.2.5 — Choosing Appropriate Scales
│   │
│   ├── Lesson 3.3 — Ticks and Tick Labels
│   │   ├── 3.3.1 — Major and Minor Ticks
│   │   ├── 3.3.2 — Tick Positions
│   │   ├── 3.3.3 — Tick Label Formatting
│   │   ├── 3.3.4 — Tick Rotation and Alignment
│   │   └── 3.3.5 — Tick Parameters
│   │
│   ├── Lesson 3.4 — Tick Locators and Formatters
│   │   ├── 3.4.1 — AutoLocator and MultipleLocator
│   │   ├── 3.4.2 — FixedLocator and MaxNLocator
│   │   ├── 3.4.3 — LogLocator
│   │   ├── 3.4.4 — ScalarFormatter and FuncFormatter
│   │   └── 3.4.5 — Controlling Numeric Precision
│   │
│   └── Lesson 3.5 — Coordinate Systems and Transformations
│       ├── 3.5.1 — Data Coordinates
│       ├── 3.5.2 — Axes Coordinates
│       ├── 3.5.3 — Figure Coordinates
│       ├── 3.5.4 — Display Coordinates
│       └── 3.5.5 — Using Coordinate Transforms
│
├── 04. Statistical and Distribution Visualizations
│
│   ├── Lesson 4.1 — Histograms
│   │   ├── 4.1.1 — Data Binning
│   │   ├── 4.1.2 — Frequency and Density Histograms
│   │   ├── 4.1.3 — Bin Width and Count Selection
│   │   ├── 4.1.4 — Comparing Distributions
│   │   └── 4.1.5 — Cumulative Histograms
│   │
│   ├── Lesson 4.2 — Box Plots and Violin Plots
│   │   ├── 4.2.1 — Quartiles and Median
│   │   ├── 4.2.2 — Whiskers and Outliers
│   │   ├── 4.2.3 — Grouped Box Plots
│   │   ├── 4.2.4 — Violin Density Shapes
│   │   └── 4.2.5 — Comparing Distribution Summaries
│   │
│   ├── Lesson 4.3 — Error Bars and Uncertainty
│   │   ├── 4.3.1 — Symmetric Error Bars
│   │   ├── 4.3.2 — Asymmetric Error Bars
│   │   ├── 4.3.3 — Standard Deviation vs. Standard Error
│   │   ├── 4.3.4 — Confidence Interval Visualization
│   │   └── 4.3.5 — Shaded Uncertainty Bands
│   │
│   ├── Lesson 4.4 — Density and Distribution Curves
│   │   ├── 4.4.1 — Empirical Cumulative Distributions
│   │   ├── 4.4.2 — Kernel Density Concepts
│   │   ├── 4.4.3 — Plotting Probability Density Functions
│   │   ├── 4.4.4 — Overlaying Histograms and Densities
│   │   └── 4.4.5 — Comparing Observed and Theoretical Distributions
│   │
│   └── Lesson 4.5 — Statistical Relationship Plots
│       ├── 4.5.1 — Scatterplots with Trendlines
│       ├── 4.5.2 — Residual Plots
│       ├── 4.5.3 — Hexbin Plots
│       ├── 4.5.4 — Correlation Heatmaps
│       └── 4.5.5 — Avoiding Misleading Associations
│
├── 05. Colors, Styles and Visual Design
│
│   ├── Lesson 5.1 — Color Fundamentals
│   │   ├── 5.1.1 — Named Colors
│   │   ├── 5.1.2 — Hex and RGB Values
│   │   ├── 5.1.3 — RGBA and Transparency
│   │   ├── 5.1.4 — Categorical Color Cycles
│   │   └── 5.1.5 — Choosing Distinguishable Colors
│   │
│   ├── Lesson 5.2 — Colormaps and Normalization
│   │   ├── 5.2.1 — Sequential Colormaps
│   │   ├── 5.2.2 — Diverging Colormaps
│   │   ├── 5.2.3 — Qualitative Colormaps
│   │   ├── 5.2.4 — Normalize and LogNorm
│   │   └── 5.2.5 — Colorbars and Numeric Mapping
│   │
│   ├── Lesson 5.3 — Plot Styles and Configuration
│   │   ├── 5.3.1 — Built-In Style Sheets
│   │   ├── 5.3.2 — rcParams
│   │   ├── 5.3.3 — Temporary Style Contexts
│   │   ├── 5.3.4 — Custom Style Sheets
│   │   └── 5.3.5 — Creating Consistent Figure Themes
│   │
│   ├── Lesson 5.4 — Typography and Label Design
│   │   ├── 5.4.1 — Font Families and Sizes
│   │   ├── 5.4.2 — Titles, Labels and Legends
│   │   ├── 5.4.3 — Text Alignment and Rotation
│   │   ├── 5.4.4 — MathText and Mathematical Notation
│   │   └── 5.4.5 — Typography Hierarchy
│   │
│   └── Lesson 5.5 — Accessible and Effective Visualizations
│       ├── 5.5.1 — Color Vision Accessibility
│       ├── 5.5.2 — Contrast and Readability
│       ├── 5.5.3 — Redundant Visual Encodings
│       ├── 5.5.4 — Honest Axes and Proportions
│       └── 5.5.5 — Reducing Visual Clutter
│
├── 06. Text, Legends, Annotations and Shapes
│
│   ├── Lesson 6.1 — Labels and Titles
│   │   ├── 6.1.1 — Axis Labels
│   │   ├── 6.1.2 — Axes Titles
│   │   ├── 6.1.3 — Figure-Level Titles
│   │   ├── 6.1.4 — Units and Descriptive Labels
│   │   └── 6.1.5 — Multiple Titles and Alignment
│   │
│   ├── Lesson 6.2 — Legends
│   │   ├── 6.2.1 — Automatic Legend Labels
│   │   ├── 6.2.2 — Legend Positions
│   │   ├── 6.2.3 — Legend Handles and Labels
│   │   ├── 6.2.4 — Custom Legend Entries
│   │   └── 6.2.5 — Figure-Level Legends
│   │
│   ├── Lesson 6.3 — Text and Annotations
│   │   ├── 6.3.1 — Positioning Text
│   │   ├── 6.3.2 — Annotating Data Points
│   │   ├── 6.3.3 — Annotation Arrows
│   │   ├── 6.3.4 — Text Boxes
│   │   └── 6.3.5 — Coordinate-Aware Annotations
│   │
│   ├── Lesson 6.4 — Shapes and Patches
│   │   ├── 6.4.1 — Rectangles and Circles
│   │   ├── 6.4.2 — Polygons and Ellipses
│   │   ├── 6.4.3 — Patches in Data Coordinates
│   │   ├── 6.4.4 — Highlighting Regions
│   │   └── 6.4.5 — Custom Shape Composition
│   │
│   └── Lesson 6.5 — Reference Lines and Shaded Regions
│       ├── 6.5.1 — Horizontal and Vertical Lines
│       ├── 6.5.2 — Horizontal and Vertical Spans
│       ├── 6.5.3 — fill_between and fill_betweenx
│       ├── 6.5.4 — Threshold and Target Indicators
│       └── 6.5.5 — Highlighting Intervals and Events
│
├── 07. Subplots and Figure Composition
│
│   ├── Lesson 7.1 — Multiple Subplots
│   │   ├── 7.1.1 — Creating Subplots
│   │   ├── 7.1.2 — Rows and Columns of Axes
│   │   ├── 7.1.3 — Indexing Axes Arrays
│   │   ├── 7.1.4 — Plotting Across Multiple Panels
│   │   └── 7.1.5 — Sharing X and Y Axes
│   │
│   ├── Lesson 7.2 — Figure Layout Management
│   │   ├── 7.2.1 — Figure Size and Aspect
│   │   ├── 7.2.2 — Subplot Spacing
│   │   ├── 7.2.3 — Constrained Layout
│   │   ├── 7.2.4 — Tight Layout
│   │   └── 7.2.5 — Avoiding Clipped Labels
│   │
│   ├── Lesson 7.3 — Advanced Layouts with GridSpec
│   │   ├── 7.3.1 — GridSpec Fundamentals
│   │   ├── 7.3.2 — Unequal Row and Column Sizes
│   │   ├── 7.3.3 — Spanning Cells
│   │   ├── 7.3.4 — Nested Layouts
│   │   └── 7.3.5 — Designing Complex Multi-Panel Figures
│   │
│   ├── Lesson 7.4 — Secondary and Twin Axes
│   │   ├── 7.4.1 — twinx and twiny
│   │   ├── 7.4.2 — Secondary Axis Transformations
│   │   ├── 7.4.3 — Displaying Different Units
│   │   ├── 7.4.4 — Aligning Axis Labels
│   │   └── 7.4.5 — Avoiding Misleading Dual-Axis Charts
│   │
│   └── Lesson 7.5 — Inset Axes and Comparative Figures
│       ├── 7.5.1 — Inset Axes
│       ├── 7.5.2 — Zooming into Regions
│       ├── 7.5.3 — Connecting Inset Indicators
│       ├── 7.5.4 — Small Multiples
│       └── 7.5.5 — Consistent Scales Across Comparisons
│
├── 08. Images, Contours and Scientific Visualization
│
│   ├── Lesson 8.1 — Image Display with Matplotlib
│   │   ├── 8.1.1 — Image Arrays and Color Channels
│   │   ├── 8.1.2 — imshow Fundamentals
│   │   ├── 8.1.3 — Image Extent and Origin
│   │   ├── 8.1.4 — Interpolation Methods
│   │   └── 8.1.5 — Displaying Grayscale and Color Images
│   │
│   ├── Lesson 8.2 — Heatmaps and Matrix Visualization
│   │   ├── 8.2.1 — Visualizing Two-Dimensional Arrays
│   │   ├── 8.2.2 — Color Mapping Numerical Matrices
│   │   ├── 8.2.3 — Annotated Heatmaps
│   │   ├── 8.2.4 — Masked and Missing Values
│   │   └── 8.2.5 — Choosing Heatmap Scaling
│   │
│   ├── Lesson 8.3 — Contour and Filled Contour Plots
│   │   ├── 8.3.1 — Grid Coordinates and Meshgrid
│   │   ├── 8.3.2 — Contour Lines
│   │   ├── 8.3.3 — Filled Contours
│   │   ├── 8.3.4 — Contour Levels and Labels
│   │   └── 8.3.5 — Visualizing Scalar Fields
│   │
│   ├── Lesson 8.4 — Vector Field Visualization
│   │   ├── 8.4.1 — Vector Components and Grids
│   │   ├── 8.4.2 — Quiver Plots
│   │   ├── 8.4.3 — Streamplots
│   │   ├── 8.4.4 — Vector Magnitude and Direction
│   │   └── 8.4.5 — Visualizing Flow Fields
│   │
│   └── Lesson 8.5 — Three-Dimensional Plotting
│       ├── 8.5.1 — Creating 3D Axes
│       ├── 8.5.2 — 3D Line and Scatter Plots
│       ├── 8.5.3 — Surface and Wireframe Plots
│       ├── 8.5.4 — 3D Contour Plots
│       └── 8.5.5 — Perspective, Camera Angles and Limitations
│
├── 09. Date, Time-Series and Specialized Charts
│
│   ├── Lesson 9.1 — Date and Time Axis Handling
│   │   ├── 9.1.1 — Python Datetime Values
│   │   ├── 9.1.2 — NumPy and Pandas Date Inputs
│   │   ├── 9.1.3 — Matplotlib Date Conversion
│   │   ├── 9.1.4 — Date Locators and Formatters
│   │   └── 9.1.5 — Time Zones and Axis Labels
│   │
│   ├── Lesson 9.2 — Time-Series Visualization
│   │   ├── 9.2.1 — Plotting Time-Ordered Data
│   │   ├── 9.2.2 — Multiple Time Series
│   │   ├── 9.2.3 — Rolling Trend Overlays
│   │   ├── 9.2.4 — Displaying Missing Time Intervals
│   │   └── 9.2.5 — Highlighting Events and Periods
│   │
│   ├── Lesson 9.3 — Categorical and Ranking Visualizations
│   │   ├── 9.3.1 — Categorical Axis Labels
│   │   ├── 9.3.2 — Sorted Bar Charts
│   │   ├── 9.3.3 — Lollipop Charts
│   │   ├── 9.3.4 — Dot Charts
│   │   └── 9.3.5 — Ranking and Comparison Layouts
│   │
│   ├── Lesson 9.4 — Composition and Proportion Charts
│   │   ├── 9.4.1 — Pie and Donut Charts
│   │   ├── 9.4.2 — Stacked Percentage Bars
│   │   ├── 9.4.3 — Waterfall Chart Construction
│   │   ├── 9.4.4 — Part-to-Whole Comparisons
│   │   └── 9.4.5 — Choosing Effective Alternatives
│   │
│   └── Lesson 9.5 — Polar and Specialized Coordinate Plots
│       ├── 9.5.1 — Polar Coordinates
│       ├── 9.5.2 — Polar Line and Scatter Plots
│       ├── 9.5.3 — Radar Chart Construction
│       ├── 9.5.4 — Circular Bar Charts
│       └── 9.5.5 — Interpreting Radial Scales
│
├── 10. Matplotlib Internals and Advanced Plotting APIs
│
│   ├── Lesson 10.1 — Artist Object Model
│   │   ├── 10.1.1 — Artist Base Class
│   │   ├── 10.1.2 — Line2D Objects
│   │   ├── 10.1.3 — Patch Objects
│   │   ├── 10.1.4 — Text and Collection Objects
│   │   └── 10.1.5 — Inspecting and Updating Artist Properties
│   │
│   ├── Lesson 10.2 — Plot Collections and Paths
│   │   ├── 10.2.1 — Scatter PathCollection
│   │   ├── 10.2.2 — LineCollection
│   │   ├── 10.2.3 — PolyCollection
│   │   ├── 10.2.4 — Custom Path Objects
│   │   └── 10.2.5 — Efficient Rendering of Many Elements
│   │
│   ├── Lesson 10.3 — Customizing Axes and Spines
│   │   ├── 10.3.1 — Axes Spines
│   │   ├── 10.3.2 — Moving and Hiding Spines
│   │   ├── 10.3.3 — Custom Tick Positions
│   │   ├── 10.3.4 — Grid Lines
│   │   └── 10.3.5 — Designing Minimal Axes
│   │
│   ├── Lesson 10.4 — Backends and Rendering Architecture
│   │   ├── 10.4.1 — Interactive and Noninteractive Backends
│   │   ├── 10.4.2 — Figure Canvas and Renderer
│   │   ├── 10.4.3 — Raster and Vector Rendering
│   │   ├── 10.4.4 — Drawing and Redrawing Figures
│   │   └── 10.4.5 — Backend Selection Concepts
│   │
│   └── Lesson 10.5 — Reusable Plotting Utilities
│       ├── 10.5.1 — Writing Plotting Functions
│       ├── 10.5.2 — Passing Axes to Functions
│       ├── 10.5.3 — Consistent Style Configuration
│       ├── 10.5.4 — Returning Artists and Figures
│       └── 10.5.5 — Testing and Maintaining Plot Code
│
├── 11. Animation, Performance and Figure Export
│
│   ├── Lesson 11.1 — Matplotlib Animation Fundamentals
│   │   ├── 11.1.1 — Updating Plot Data
│   │   ├── 11.1.2 — FuncAnimation
│   │   ├── 11.1.3 — Animation Frames and Intervals
│   │   ├── 11.1.4 — Blitting Concepts
│   │   └── 11.1.5 — Exporting Animations
│   │
│   ├── Lesson 11.2 — Interactive Plot Concepts
│   │   ├── 11.2.1 — Mouse and Keyboard Events
│   │   ├── 11.2.2 — Event Callback Connections
│   │   ├── 11.2.3 — Picking Plot Elements
│   │   ├── 11.2.4 — Widget and Slider Concepts
│   │   └── 11.2.5 — Separating Interactive Applications from Static Reports
│   │
│   ├── Lesson 11.3 — Visualization Performance
│   │   ├── 11.3.1 — Reducing Excessive Plot Elements
│   │   ├── 11.3.2 — Using Collections
│   │   ├── 11.3.3 — Downsampling Large Datasets
│   │   ├── 11.3.4 — Rasterization of Dense Artists
│   │   └── 11.3.5 — Managing Figure Memory and Closing Figures
│   │
│   ├── Lesson 11.4 — Saving and Exporting Figures
│   │   ├── 11.4.1 — savefig Options
│   │   ├── 11.4.2 — PNG and JPEG Raster Export
│   │   ├── 11.4.3 — SVG and PDF Vector Export
│   │   ├── 11.4.4 — DPI and Physical Figure Size
│   │   └── 11.4.5 — Transparent Backgrounds and Bounding Boxes
│   │
│   └── Lesson 11.5 — Publication-Quality Figure Workflows
│       ├── 11.5.1 — Multi-Panel Figure Standards
│       ├── 11.5.2 — Consistent Color and Font Styles
│       ├── 11.5.3 — Exporting Legible Mathematical Labels
│       ├── 11.5.4 — Checking Clipping and Resolution
│       └── 11.5.5 — Reproducible Figure Generation
│
└── 12. End-to-End Matplotlib Visualization Projects

    ├── Lesson 12.1 — Project 1: Exploratory Data Visualization Report
    │   ├── 12.1.1 — Preparing a Tabular Dataset
    │   ├── 12.1.2 — Building Distribution and Relationship Plots
    │   ├── 12.1.3 — Comparing Groups with Small Multiples
    │   ├── 12.1.4 — Adding Labels and Annotations
    │   └── 12.1.5 — Exporting a Static EDA Report
    │
    ├── Lesson 12.2 — Project 2: Business Performance Visualization
    │   ├── 12.2.1 — Selecting Business Metrics
    │   ├── 12.2.2 — Building Trend and Comparison Charts
    │   ├── 12.2.3 — Displaying Targets and Variances
    │   ├── 12.2.4 — Creating a Multi-Panel Figure
    │   └── 12.2.5 — Exporting an Executive Visual Report
    │
    ├── Lesson 12.3 — Project 3: Scientific Data Visualization
    │   ├── 12.3.1 — Preparing Numerical Grids and Measurements
    │   ├── 12.3.2 — Creating Heatmaps and Contours
    │   ├── 12.3.3 — Visualizing Vector Fields and Surfaces
    │   ├── 12.3.4 — Adding Colorbars and Scientific Labels
    │   └── 12.3.5 — Producing Publication-Quality Figures
    │
    ├── Lesson 12.4 — Project 4: Time-Series and Forecast Visualization
    │   ├── 12.4.1 — Preparing Time-Indexed Data
    │   ├── 12.4.2 — Comparing Observations and Forecasts
    │   ├── 12.4.3 — Displaying Prediction Intervals
    │   ├── 12.4.4 — Highlighting Events and Errors
    │   └── 12.4.5 — Exporting a Forecast Analysis Figure
    │
    └── Lesson 12.5 — Capstone: Reusable Visualization Toolkit
        ├── 12.5.1 — Defining Chart and Style Requirements
        ├── 12.5.2 — Building Reusable Object-Oriented Plot Functions
        ├── 12.5.3 — Implementing Consistent Layouts and Annotations
        ├── 12.5.4 — Testing Accessibility and Export Quality
        └── 12.5.5 — Documenting and Presenting the Visualization Toolkit
```

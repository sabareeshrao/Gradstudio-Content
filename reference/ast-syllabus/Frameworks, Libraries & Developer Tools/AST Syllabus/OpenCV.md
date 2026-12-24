# OpenCV — Mini Syllabus

**AST-style hierarchical knowledge tree | Beginner-friendly → Applied implementation**

- **Category:** Computer Vision
- **Sections:** 9
- **Lessons:** 45
- **Sublessons:** 270
- **Structure:** Framework / Library → Section → Lesson → Numbered sublesson
- **Official documentation:** https://docs.opencv.org/4.x/

## Learning progression

Understand what the tool is, why it exists, what problem it solves, where it fits in the ecosystem, how its mechanism works and how a developer would design a solution around it. No installation or API-first teaching in the opening section. Then progress into setup, a first working example, implementation patterns, constraints and applied projects. Introduce prerequisites where they are first needed; do not assume prior familiarity with the tool.

## Lesson generation rules

- Generate one lesson group per `Lesson <section.lesson ID> —` node; include all six numbered sublessons in order and preserve exact IDs.
- Level 1 Beginner friendly only. Build the idea; teach jargon on the go. No textbook filler, childish analogies or unexplained API names.
- Explain what each concept is, why it matters and where it fits before demonstrating how.
- Opening section: conceptual explanation, architectural illustrations, meaningful comparisons and realistic input/output examples; no setup, boilerplate or code-first teaching.
- Later sections: runnable examples when appropriate, clear inputs, expected outputs, common errors and verification; explain prerequisites before using them.
- Verify version-sensitive packages, APIs, capabilities and deployment options against the official documentation.
- Use synthetic or authorized pixel grids; explain coordinates, dimensions, channels and actual image transformations. Check build and backend compatibility.
- Provide static, legible SVG diagrams of real mechanisms; use clear labels and generous spacing without overlaps.

## Section allocation

| Section | Lessons |
|---|---:|
| 01. Understanding OpenCV | 5 |
| 02. First image operations | 5 |
| 03. Image geometry and intensities | 5 |
| 04. Filtering and binary masks | 5 |
| 05. Shapes and object measurements | 5 |
| 06. Image features and matching | 5 |
| 07. Video and temporal motion | 5 |
| 08. Cameras and neural inference | 5 |
| 09. Applied vision systems | 5 |
| **Total** | **45** |

## Complete syllabus tree

```text
OpenCV
│
├── 01. Understanding OpenCV
│   │
│   ├── Lesson 1.1 — What Is OpenCV?
│   │   ├── 1.1.1 — Computer vision in plain English
│   │   ├── 1.1.2 — OpenCV as a computer vision library
│   │   ├── 1.1.3 — Images and videos as input data
│   │   ├── 1.1.4 — Image processing versus vision tasks
│   │   ├── 1.1.5 — Main capabilities
│   │   └── 1.1.6 — Real applications
│   │
│   ├── Lesson 1.2 — Why Use OpenCV?
│   │   ├── 1.2.1 — Manual pixel-processing code
│   │   ├── 1.2.2 — Reusable optimized algorithms
│   │   ├── 1.2.3 — Camera and video integration
│   │   ├── 1.2.4 — Geometry and feature extraction
│   │   ├── 1.2.5 — Real-time processing
│   │   └── 1.2.6 — When deep learning frameworks are needed
│   │
│   ├── Lesson 1.3 — OpenCV in the Vision Ecosystem
│   │   ├── 1.3.1 — Python and C++ interfaces
│   │   ├── 1.3.2 — NumPy image arrays
│   │   ├── 1.3.3 — Pillow and scikit-image
│   │   ├── 1.3.4 — Deep learning inference frameworks
│   │   ├── 1.3.5 — Capture and display backends
│   │   └── 1.3.6 — Selecting a suitable tool
│   │
│   ├── Lesson 1.4 — How OpenCV Processes an Image
│   │   ├── 1.4.1 — Pixel grid and channels
│   │   ├── 1.4.2 — Array dimensions and dtype
│   │   ├── 1.4.3 — Input decoding
│   │   ├── 1.4.4 — Pixel operations and neighborhoods
│   │   ├── 1.4.5 — Output encoding
│   │   └── 1.4.6 — Trace image through a pipeline
│   │
│   └── Lesson 1.5 — Designing a Vision Application
│       ├── 1.5.1 — Camera or file source
│       ├── 1.5.2 — Visual target
│       ├── 1.5.3 — Processing stages
│       ├── 1.5.4 — Output coordinates or classifications
│       ├── 1.5.5 — Accuracy and timing criteria
│       └── 1.5.6 — Data permission considerations
│
├── 02. First image operations
│   │
│   ├── Lesson 2.1 — Setting Up OpenCV
│   │   ├── 2.1.1 — Python environment
│   │   ├── 2.1.2 — Package variants
│   │   ├── 2.1.3 — GUI versus headless build
│   │   ├── 2.1.4 — Import cv2
│   │   ├── 2.1.5 — Version check
│   │   └── 2.1.6 — Read first image
│   │
│   ├── Lesson 2.2 — Loading and Saving Images
│   │   ├── 2.2.1 — Image format
│   │   ├── 2.2.2 — File path
│   │   ├── 2.2.3 — imread flags
│   │   ├── 2.2.4 — Verify decoded array
│   │   ├── 2.2.5 — imwrite encoding
│   │   └── 2.2.6 — Inspect output file
│   │
│   ├── Lesson 2.3 — Reading Pixels and Regions
│   │   ├── 2.3.1 — Image rows and columns
│   │   ├── 2.3.2 — Zero-based coordinates
│   │   ├── 2.3.3 — Color channels
│   │   ├── 2.3.4 — Pixel access
│   │   ├── 2.3.5 — Region of interest
│   │   └── 2.3.6 — Copy versus view
│   │
│   ├── Lesson 2.4 — Color Representation
│   │   ├── 2.4.1 — BGR order
│   │   ├── 2.4.2 — RGB conversion
│   │   ├── 2.4.3 — Grayscale
│   │   ├── 2.4.4 — HSV coordinates
│   │   ├── 2.4.5 — Split and merge channels
│   │   └── 2.4.6 — Inspect example color
│   │
│   └── Lesson 2.5 — Displaying and Annotating
│       ├── 2.5.1 — Window and waitKey lifecycle
│       ├── 2.5.2 — Headless display alternatives
│       ├── 2.5.3 — Draw line and rectangle
│       ├── 2.5.4 — Circles and polygons
│       ├── 2.5.5 — Text annotations
│       └── 2.5.6 — Coordinate validation
│   ────────────────────────────────────────
│
├── 03. Image geometry and intensities
│   │
│   ├── Lesson 3.1 — Sizing and Cropping
│   │   ├── 3.1.1 — Original width and height
│   │   ├── 3.1.2 — Resize target
│   │   ├── 3.1.3 — Interpolation
│   │   ├── 3.1.4 — Aspect ratio
│   │   ├── 3.1.5 — ROI crop
│   │   └── 3.1.6 — Compare image quality
│   │
│   ├── Lesson 3.2 — Affine Transformations
│   │   ├── 3.2.1 — Translation
│   │   ├── 3.2.2 — Rotation
│   │   ├── 3.2.3 — Transformation matrix
│   │   ├── 3.2.4 — warpAffine
│   │   ├── 3.2.5 — Border handling
│   │   └── 3.2.6 — Check mapped points
│   │
│   ├── Lesson 3.3 — Perspective Transformations
│   │   ├── 3.3.1 — Four point correspondence
│   │   ├── 3.3.2 — Homography concept
│   │   ├── 3.3.3 — Transform matrix
│   │   ├── 3.3.4 — warpPerspective
│   │   ├── 3.3.5 — Destination dimensions
│   │   └── 3.3.6 — Rectify a page
│   │
│   ├── Lesson 3.4 — Pixel-Level Arithmetic
│   │   ├── 3.4.1 — Addition with saturation
│   │   ├── 3.4.2 — Subtraction
│   │   ├── 3.4.3 — Multiplication
│   │   ├── 3.4.4 — Alpha blending
│   │   ├── 3.4.5 — Masked operations
│   │   └── 3.4.6 — Inspect sample pixel values
│   │
│   └── Lesson 3.5 — Contrast and Histograms
│       ├── 3.5.1 — Intensity distribution
│       ├── 3.5.2 — Histogram calculation
│       ├── 3.5.3 — Normalization
│       ├── 3.5.4 — Equalization
│       ├── 3.5.5 — CLAHE concept
│       └── 3.5.6 — Compare contrast
│
├── 04. Filtering and binary masks
│   │
│   ├── Lesson 4.1 — Smoothing Images
│   │   ├── 4.1.1 — Noise in pixel values
│   │   ├── 4.1.2 — Local neighborhoods
│   │   ├── 4.1.3 — Box blur
│   │   ├── 4.1.4 — Gaussian blur
│   │   ├── 4.1.5 — Median filter
│   │   └── 4.1.6 — Compare edges and noise
│   │
│   ├── Lesson 4.2 — Edge-Preserving Denoising
│   │   ├── 4.2.1 — Spatial neighborhood
│   │   ├── 4.2.2 — Intensity difference
│   │   ├── 4.2.3 — Bilateral filter
│   │   ├── 4.2.4 — Parameter effects
│   │   ├── 4.2.5 — Edge detail
│   │   └── 4.2.6 — Runtime measurement
│   │
│   ├── Lesson 4.3 — Thresholding
│   │   ├── 4.3.1 — Grayscale input
│   │   ├── 4.3.2 — Fixed threshold
│   │   ├── 4.3.3 — Inverse threshold
│   │   ├── 4.3.4 — Otsu selection
│   │   ├── 4.3.5 — Adaptive thresholding
│   │   └── 4.3.6 — Compare binary masks
│   │
│   ├── Lesson 4.4 — Morphological Transformations
│   │   ├── 4.4.1 — Kernel or structuring element
│   │   ├── 4.4.2 — Erosion
│   │   ├── 4.4.3 — Dilation
│   │   ├── 4.4.4 — Opening
│   │   ├── 4.4.5 — Closing
│   │   └── 4.4.6 — Clean segmented shapes
│   │
│   └── Lesson 4.5 — Detecting Edges
│       ├── 4.5.1 — Intensity gradients
│       ├── 4.5.2 — Sobel derivatives
│       ├── 4.5.3 — Laplacian
│       ├── 4.5.4 — Canny stages
│       ├── 4.5.5 — Thresholds
│       └── 4.5.6 — Inspect edge map
│   ────────────────────────────────────────
│
├── 05. Shapes and object measurements
│   │
│   ├── Lesson 5.1 — Contours
│   │   ├── 5.1.1 — Binary foreground
│   │   ├── 5.1.2 — findContours
│   │   ├── 5.1.3 — Retrieval modes
│   │   ├── 5.1.4 — Approximation choice
│   │   ├── 5.1.5 — Hierarchy
│   │   └── 5.1.6 — Draw contour paths
│   │
│   ├── Lesson 5.2 — Measuring Contours
│   │   ├── 5.2.1 — Contour area
│   │   ├── 5.2.2 — Perimeter
│   │   ├── 5.2.3 — Moments
│   │   ├── 5.2.4 — Centroid
│   │   ├── 5.2.5 — Bounding box
│   │   └── 5.2.6 — Compare measurements
│   │
│   ├── Lesson 5.3 — Describing Shapes
│   │   ├── 5.3.1 — Polygon approximation
│   │   ├── 5.3.2 — Convex hull
│   │   ├── 5.3.3 — Minimum-area rectangle
│   │   ├── 5.3.4 — Enclosing circle
│   │   ├── 5.3.5 — Shape features
│   │   └── 5.3.6 — Compare test objects
│   │
│   ├── Lesson 5.4 — Connected Components
│   │   ├── 5.4.1 — Connectivity
│   │   ├── 5.4.2 — Label image
│   │   ├── 5.4.3 — Component count
│   │   ├── 5.4.4 — Area and bounding statistics
│   │   ├── 5.4.5 — Filter by size
│   │   └── 5.4.6 — Verify results
│   │
│   └── Lesson 5.5 — Segmenting by Color
│       ├── 5.5.1 — HSV threshold range
│       ├── 5.5.2 — inRange mask
│       ├── 5.5.3 — Morphological cleanup
│       ├── 5.5.4 — Candidate contours
│       ├── 5.5.5 — Object centroid
│       └── 5.5.6 — Lighting sensitivity
│
├── 06. Image features and matching
│   │
│   ├── Lesson 6.1 — Corners and Keypoints
│   │   ├── 6.1.1 — Why feature points matter
│   │   ├── 6.1.2 — Harris response
│   │   ├── 6.1.3 — goodFeaturesToTrack
│   │   ├── 6.1.4 — Threshold choice
│   │   ├── 6.1.5 — Draw detected points
│   │   └── 6.1.6 — Repeatability check
│   │
│   ├── Lesson 6.2 — Feature Descriptors
│   │   ├── 6.2.1 — Local patch representation
│   │   ├── 6.2.2 — ORB keypoints
│   │   ├── 6.2.3 — Binary descriptors
│   │   ├── 6.2.4 — Descriptor arrays
│   │   ├── 6.2.5 — Parameter limits
│   │   └── 6.2.6 — Visualize keypoints
│   │
│   ├── Lesson 6.3 — Comparing Local Features
│   │   ├── 6.3.1 — Descriptor distances
│   │   ├── 6.3.2 — BFMatcher
│   │   ├── 6.3.3 — K-nearest matches
│   │   ├── 6.3.4 — Ratio filtering
│   │   ├── 6.3.5 — Draw accepted matches
│   │   └── 6.3.6 — Reject false matches
│   │
│   ├── Lesson 6.4 — Matching with Homography
│   │   ├── 6.4.1 — Matched coordinate pairs
│   │   ├── 6.4.2 — RANSAC outliers
│   │   ├── 6.4.3 — findHomography
│   │   ├── 6.4.4 — Inlier mask
│   │   ├── 6.4.5 — Project reference corners
│   │   └── 6.4.6 — Validate alignment
│   │
│   └── Lesson 6.5 — Template Matching
│       ├── 6.5.1 — Template and search image
│       ├── 6.5.2 — Sliding similarity
│       ├── 6.5.3 — matchTemplate scores
│       ├── 6.5.4 — Best position
│       ├── 6.5.5 — Scale and rotation limits
│       └── 6.5.6 — Test detection
│   ────────────────────────────────────────
│
├── 07. Video and temporal motion
│   │
│   ├── Lesson 7.1 — Reading Video Frames
│   │   ├── 7.1.1 — VideoCapture
│   │   ├── 7.1.2 — Camera versus file
│   │   ├── 7.1.3 — Frame loop
│   │   ├── 7.1.4 — FPS and dimensions
│   │   ├── 7.1.5 — Missing frame handling
│   │   └── 7.1.6 — Release resources
│   │
│   ├── Lesson 7.2 — Writing Video Output
│   │   ├── 7.2.1 — Output codec
│   │   ├── 7.2.2 — VideoWriter
│   │   ├── 7.2.3 — Fixed frame shape
│   │   ├── 7.2.4 — Playback FPS
│   │   ├── 7.2.5 — Frame sequence
│   │   └── 7.2.6 — Verify video file
│   │
│   ├── Lesson 7.3 — Detecting Motion
│   │   ├── 7.3.1 — Consecutive frame difference
│   │   ├── 7.3.2 — Background subtraction
│   │   ├── 7.3.3 — Foreground mask
│   │   ├── 7.3.4 — Noise removal
│   │   ├── 7.3.5 — Bounding boxes
│   │   └── 7.3.6 — False positive examples
│   │
│   ├── Lesson 7.4 — Optical Flow
│   │   ├── 7.4.1 — Motion between frames
│   │   ├── 7.4.2 — Sparse feature tracking
│   │   ├── 7.4.3 — Lucas-Kanade status
│   │   ├── 7.4.4 — Dense flow
│   │   ├── 7.4.5 — Vector visualization
│   │   └── 7.4.6 — Failure on occlusion
│   │
│   └── Lesson 7.5 — Tracking Objects
│       ├── 7.5.1 — Initial region
│       ├── 7.5.2 — Tracker choice and compatibility
│       ├── 7.5.3 — Update operation
│       ├── 7.5.4 — Bounding box history
│       ├── 7.5.5 — Lost tracking
│       └── 7.5.6 — Evaluate sequence
│
├── 08. Cameras and neural inference
│   │
│   ├── Lesson 8.1 — Camera Calibration
│   │   ├── 8.1.1 — Camera projection
│   │   ├── 8.1.2 — Intrinsic matrix
│   │   ├── 8.1.3 — Lens distortion
│   │   ├── 8.1.4 — Calibration target
│   │   ├── 8.1.5 — calibrateCamera outputs
│   │   └── 8.1.6 — Reprojection error
│   │
│   ├── Lesson 8.2 — Correcting Camera Distortion
│   │   ├── 8.2.1 — Distortion parameters
│   │   ├── 8.2.2 — undistort
│   │   ├── 8.2.3 — New camera matrix
│   │   ├── 8.2.4 — Output region
│   │   ├── 8.2.5 — Compare straight lines
│   │   └── 8.2.6 — Validate image bounds
│   │
│   ├── Lesson 8.3 — Estimating Pose and Depth
│   │   ├── 8.3.1 — 2D and 3D correspondences
│   │   ├── 8.3.2 — solvePnP
│   │   ├── 8.3.3 — Rotation and translation
│   │   ├── 8.3.4 — Stereo disparity
│   │   ├── 8.3.5 — Invalid depth values
│   │   └── 8.3.6 — Verify reprojection
│   │
│   ├── Lesson 8.4 — Neural Network Inference
│   │   ├── 8.4.1 — Pretrained model format
│   │   ├── 8.4.2 — OpenCV DNN loading
│   │   ├── 8.4.3 — Input blob
│   │   ├── 8.4.4 — Channel and scaling requirements
│   │   ├── 8.4.5 — Forward output
│   │   └── 8.4.6 — Verify model compatibility
│   │
│   └── Lesson 8.5 — Interpreting DNN Predictions
│       ├── 8.5.1 — Classification scores
│       ├── 8.5.2 — Detection coordinates
│       ├── 8.5.3 — Confidence and NMS
│       ├── 8.5.4 — Segmentation class mask
│       ├── 8.5.5 — Overlay on image
│       └── 8.5.6 — Compare ground truth
│   ────────────────────────────────────────
│
└── 09. Applied vision systems
    │
    ├── Lesson 9.1 — Document Rectification Project
    │   ├── 9.1.1 — Image acquisition
    │   ├── 9.1.2 — Locate document edges
    │   ├── 9.1.3 — Identify corners
    │   ├── 9.1.4 — Perspective correction
    │   ├── 9.1.5 — Readability enhancement
    │   └── 9.1.6 — Verify output
    │
    ├── Lesson 9.2 — Visual Inspection Project
    │   ├── 9.2.1 — Reference object
    │   ├── 9.2.2 — Controlled lighting
    │   ├── 9.2.3 — Defect segmentation
    │   ├── 9.2.4 — Component measurements
    │   ├── 9.2.5 — Threshold evaluation
    │   └── 9.2.6 — Report errors
    │
    ├── Lesson 9.3 — Video Analytics Project
    │   ├── 9.3.1 — Authorized video
    │   ├── 9.3.2 — Frame processing
    │   ├── 9.3.3 — Object detection
    │   ├── 9.3.4 — Anonymous tracking counts
    │   ├── 9.3.5 — Aggregate measurements
    │   └── 9.3.6 — Validate sample results
    │
    ├── Lesson 9.4 — Real-Time Vision Pipeline
    │   ├── 9.4.1 — Capture loop
    │   ├── 9.4.2 — Frame queue
    │   ├── 9.4.3 — Resize and processing stage
    │   ├── 9.4.4 — Inference or algorithm
    │   ├── 9.4.5 — Measure FPS and latency
    │   └── 9.4.6 — Graceful cleanup
    │
    └── Lesson 9.5 — Deploying and Testing Vision Code
        ├── 9.5.1 — Headless dependencies
        ├── 9.5.2 — Synthetic fixtures
        ├── 9.5.3 — Input validation
        ├── 9.5.4 — Resource checks
        ├── 9.5.5 — Reproducible benchmark
        └── 9.5.6 — Package application
```

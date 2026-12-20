# Computer Hardware — Syllabus

**AST-style hierarchical knowledge tree | Beginner → Advanced**

- **Category:** Computer Science & System Architecture
- **Sections:** 16
- **Lessons:** 80
- **Sublessons:** 412
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.
- Treat Computer Hardware as an independent curriculum, covering component operation, compatibility, assembly, maintenance and diagnostics.

## Complete syllabus tree

```text
Computer Hardware
│
├── 01. Computer Hardware Fundamentals
│   │
│   ├── Lesson 1.1 — Introduction to Computer Hardware
│   │   ├── 1.1.1 — What Is Computer Hardware?
│   │   ├── 1.1.2 — Hardware, Software and Firmware
│   │   ├── 1.1.3 — Internal and External Components
│   │   ├── 1.1.4 — Input, Processing, Storage and Output
│   │   └── 1.1.5 — How Computer Components Work Together
│   │
│   ├── Lesson 1.2 — Types of Computing Hardware
│   │   ├── 1.2.1 — Desktop Computers and Workstations
│   │   ├── 1.2.2 — Laptops and Mobile Devices
│   │   ├── 1.2.3 — Servers and Data Center Systems
│   │   ├── 1.2.4 — Embedded Systems and Single-Board Computers
│   │   └── 1.2.5 — Supercomputers and Specialized Systems
│   │
│   ├── Lesson 1.3 — Digital Information Representation
│   │   ├── 1.3.1 — Bits and Bytes
│   │   ├── 1.3.2 — Binary, Decimal and Hexadecimal Numbers
│   │   ├── 1.3.3 — Data Representation Using Electrical Signals
│   │   ├── 1.3.4 — Storage Capacity and Measurement Units
│   │   └── 1.3.5 — Frequency, Bandwidth and Latency
│   │
│   ├── Lesson 1.4 — Functional Computer Organization
│   │   ├── 1.4.1 — Central Processing Unit
│   │   ├── 1.4.2 — Primary and Secondary Memory
│   │   ├── 1.4.3 — Input and Output Controllers
│   │   ├── 1.4.4 — Data, Address and Control Signals
│   │   └── 1.4.5 — Data Flow During Program Execution
│   │
│   └── Lesson 1.5 — Hardware Specifications and Compatibility
│       ├── 1.5.1 — Component Model Numbers and Specifications
│       ├── 1.5.2 — Hardware Generations and Standards
│       ├── 1.5.3 — Physical and Electrical Compatibility
│       ├── 1.5.4 — Firmware and Operating System Compatibility
│       └── 1.5.5 — Identifying Hardware Bottlenecks
│
├── 02. Electronics and Digital Hardware Foundations
│   │
│   ├── Lesson 2.1 — Electrical Fundamentals
│   │   ├── 2.1.1 — Electric Charge and Current
│   │   ├── 2.1.2 — Voltage and Resistance
│   │   ├── 2.1.3 — Ohm's Law
│   │   ├── 2.1.4 — Direct and Alternating Current
│   │   └── 2.1.5 — Electrical Power and Energy Consumption
│   │
│   ├── Lesson 2.2 — Electronic Components
│   │   ├── 2.2.1 — Resistors and Capacitors
│   │   ├── 2.2.2 — Inductors and Diodes
│   │   ├── 2.2.3 — Transistors as Electronic Switches
│   │   ├── 2.2.4 — MOSFETs and Voltage Regulation
│   │   └── 2.2.5 — Integrated Circuits and Semiconductor Chips
│   │
│   ├── Lesson 2.3 — Digital Logic Circuits
│   │   ├── 2.3.1 — Logic Levels and Binary Signals
│   │   ├── 2.3.2 — AND, OR and NOT Gates
│   │   ├── 2.3.3 — NAND, NOR and XOR Gates
│   │   ├── 2.3.4 — Combinational Logic Circuits
│   │   └── 2.3.5 — Sequential Logic and Flip-Flops
│   │
│   ├── Lesson 2.4 — Semiconductor Chip Construction
│   │   ├── 2.4.1 — Silicon and Semiconductor Materials
│   │   ├── 2.4.2 — Wafer Fabrication and Photolithography
│   │   ├── 2.4.3 — Transistor Integration and Interconnect Layers
│   │   ├── 2.4.4 — Chip Dies, Packaging and Socket Connections
│   │   └── 2.4.5 — Process Nodes, Yield and Chip Binning
│   │
│   └── Lesson 2.5 — Printed Circuit Boards and Signals
│       ├── 2.5.1 — PCB Layers and Copper Traces
│       ├── 2.5.2 — Through-Hole and Surface-Mount Components
│       ├── 2.5.3 — Clock Signals and Synchronization
│       ├── 2.5.4 — Electrical Noise and Signal Integrity
│       └── 2.5.5 — Grounding and Electromagnetic Interference
│
├── 03. Motherboards, Chipsets and System Interconnections
│   │
│   ├── Lesson 3.1 — Motherboard Fundamentals
│   │   ├── 3.1.1 — Motherboard Functions and Layout
│   │   ├── 3.1.2 — CPU Socket and Memory Slots
│   │   ├── 3.1.3 — Expansion Slots and Storage Connectors
│   │   ├── 3.1.4 — Internal Headers and Rear I/O
│   │   └── 3.1.5 — Motherboard Component Identification
│   │
│   ├── Lesson 3.2 — Motherboard Form Factors
│   │   ├── 3.2.1 — ATX and Extended ATX
│   │   ├── 3.2.2 — Micro-ATX and Mini-ITX
│   │   ├── 3.2.3 — Server and Proprietary Motherboards
│   │   ├── 3.2.4 — Mounting Points and Case Compatibility
│   │   └── 3.2.5 — Expansion and Connectivity Trade-Offs
│   │
│   ├── Lesson 3.3 — Chipset Architecture
│   │   ├── 3.3.1 — Traditional Northbridge and Southbridge
│   │   ├── 3.3.2 — Integrated Memory Controllers
│   │   ├── 3.3.3 — Platform Controller Hubs
│   │   ├── 3.3.4 — Processor-to-Chipset Communication
│   │   └── 3.3.5 — Chipset Features and Platform Compatibility
│   │
│   ├── Lesson 3.4 — Computer Buses and Interconnections
│   │   ├── 3.4.1 — Parallel and Serial Communication
│   │   ├── 3.4.2 — Point-to-Point and Shared Interconnections
│   │   ├── 3.4.3 — Bus Width and Transfer Rates
│   │   ├── 3.4.4 — Direct Memory Access
│   │   └── 3.4.5 — Interrupts and Device Communication
│   │
│   └── Lesson 3.5 — Motherboard Power and Component Selection
│       ├── 3.5.1 — Motherboard and Processor Power Connectors
│       ├── 3.5.2 — Voltage Regulator Modules
│       ├── 3.5.3 — Power Phases and CPU Power Delivery
│       ├── 3.5.4 — Socket, Chipset and BIOS Compatibility
│       └── 3.5.5 — Selecting a Compatible Motherboard
│
├── 04. Central Processing Units and Processor Hardware
│   │
│   ├── Lesson 4.1 — CPU Fundamentals
│   │   ├── 4.1.1 — Processor Die and Physical Components
│   │   ├── 4.1.2 — Arithmetic Logic Unit
│   │   ├── 4.1.3 — Control Unit and Registers
│   │   ├── 4.1.4 — Instruction Fetch, Decode and Execute
│   │   └── 4.1.5 — Clock Cycles and Instruction Execution
│   │
│   ├── Lesson 4.2 — CPU Architecture and Instruction Sets
│   │   ├── 4.2.1 — Instruction Set Architecture
│   │   ├── 4.2.2 — x86, ARM and RISC-V
│   │   ├── 4.2.3 — RISC and CISC Design Principles
│   │   ├── 4.2.4 — Processor Word Sizes
│   │   └── 4.2.5 — ISA Versus Processor Microarchitecture
│   │
│   ├── Lesson 4.3 — CPU Cores and Execution Performance
│   │   ├── 4.3.1 — Single-Core and Multicore Processors
│   │   ├── 4.3.2 — Physical Cores and Logical Threads
│   │   ├── 4.3.3 — Instruction Pipelines and Parallel Execution
│   │   ├── 4.3.4 — Simultaneous Multithreading
│   │   └── 4.3.5 — Performance and Efficiency Cores
│   │
│   ├── Lesson 4.4 — CPU Cache and Memory Communication
│   │   ├── 4.4.1 — Processor Memory Hierarchy
│   │   ├── 4.4.2 — L1, L2 and L3 Cache
│   │   ├── 4.4.3 — Cache Hits, Misses and Cache Lines
│   │   ├── 4.4.4 — Integrated Memory Controllers
│   │   └── 4.4.5 — Memory Latency and Processor Performance
│   │
│   └── Lesson 4.5 — Processor Specifications and Selection
│       ├── 4.5.1 — Base and Boost Clock Frequencies
│       ├── 4.5.2 — Instructions per Cycle and Benchmark Performance
│       ├── 4.5.3 — CPU Sockets and Package Types
│       ├── 4.5.4 — Power Limits and Thermal Design Specifications
│       └── 4.5.5 — Selecting Processors for Different Workloads
│
├── 05. Random Access Memory and Memory Hardware
│   │
│   ├── Lesson 5.1 — RAM Fundamentals
│   │   ├── 5.1.1 — Temporary Data Storage
│   │   ├── 5.1.2 — Volatile and Nonvolatile Memory
│   │   ├── 5.1.3 — Static and Dynamic RAM
│   │   ├── 5.1.4 — DRAM Cells and Refresh Operations
│   │   └── 5.1.5 — Memory Read and Write Operations
│   │
│   ├── Lesson 5.2 — Memory Modules and DDR Generations
│   │   ├── 5.2.1 — DIMM and SO-DIMM Modules
│   │   ├── 5.2.2 — SDRAM and Double Data Rate
│   │   ├── 5.2.3 — DDR3, DDR4 and DDR5 Memory
│   │   ├── 5.2.4 — LPDDR and Soldered Memory
│   │   └── 5.2.5 — Physical Module and Motherboard Compatibility
│   │
│   ├── Lesson 5.3 — Memory Organization and Channels
│   │   ├── 5.3.1 — Memory Banks, Rows and Columns
│   │   ├── 5.3.2 — Memory Ranks
│   │   ├── 5.3.3 — Single and Multichannel Memory
│   │   ├── 5.3.4 — Memory Interleaving
│   │   └── 5.3.5 — Module Placement and Channel Configuration
│   │
│   ├── Lesson 5.4 — Memory Performance Specifications
│   │   ├── 5.4.1 — Memory Capacity and Transfer Rate
│   │   ├── 5.4.2 — Memory Clock and Effective Data Rate
│   │   ├── 5.4.3 — CAS Latency and Memory Timings
│   │   ├── 5.4.4 — Memory Bandwidth Calculation
│   │   └── 5.4.5 — XMP, EXPO and SPD Profiles
│   │
│   └── Lesson 5.5 — Memory Reliability and Selection
│       ├── 5.5.1 — Memory Errors and Bit Corruption
│       ├── 5.5.2 — Error-Correcting Code Memory
│       ├── 5.5.3 — Registered and Unbuffered Memory
│       ├── 5.5.4 — Physical RAM and Virtual Memory Interaction
│       └── 5.5.5 — Memory Compatibility and Capacity Planning
│
├── 06. Storage Hardware and Storage Technologies
│   │
│   ├── Lesson 6.1 — Storage Hardware Fundamentals
│   │   ├── 6.1.1 — Persistent Data Storage
│   │   ├── 6.1.2 — Magnetic, Semiconductor and Optical Storage
│   │   ├── 6.1.3 — Logical Blocks and Physical Storage
│   │   ├── 6.1.4 — Sequential and Random Access
│   │   └── 6.1.5 — Storage Capacity, IOPS and Latency
│   │
│   ├── Lesson 6.2 — Hard Disk Drives
│   │   ├── 6.2.1 — Platters and Magnetic Recording
│   │   ├── 6.2.2 — Spindles, Actuators and Read-Write Heads
│   │   ├── 6.2.3 — Tracks, Sectors and Logical Block Addresses
│   │   ├── 6.2.4 — Seek Time and Rotational Latency
│   │   └── 6.2.5 — CMR, SMR and HDD Reliability
│   │
│   ├── Lesson 6.3 — Solid-State Drive Architecture
│   │   ├── 6.3.1 — NAND Flash Memory Cells
│   │   ├── 6.3.2 — SLC, MLC, TLC and QLC Flash
│   │   ├── 6.3.3 — Pages, Blocks and Erase Operations
│   │   ├── 6.3.4 — Flash Controllers and Translation Layers
│   │   ├── 6.3.5 — Wear Leveling, Garbage Collection and TRIM
│   │   └── 6.3.6 — SSD Caches and Write Amplification
│   │
│   ├── Lesson 6.4 — Storage Interfaces and Form Factors
│   │   ├── 6.4.1 — SATA Interfaces and AHCI
│   │   ├── 6.4.2 — SAS and Enterprise Storage
│   │   ├── 6.4.3 — PCIe-Based NVMe Storage
│   │   ├── 6.4.4 — M.2, U.2 and 2.5-Inch Drives
│   │   ├── 6.4.5 — USB Flash Drives and Memory Cards
│   │   └── 6.4.6 — Physical Connectors and Protocol Compatibility
│   │
│   └── Lesson 6.5 — Storage Reliability and Redundancy
│       ├── 6.5.1 — Drive Endurance and TBW Ratings
│       ├── 6.5.2 — SMART Health Monitoring
│       ├── 6.5.3 — RAID Striping, Mirroring and Parity
│       ├── 6.5.4 — Hardware and Software RAID Controllers
│       ├── 6.5.5 — RAID Versus Independent Backups
│       └── 6.5.6 — Selecting Storage for Different Workloads
│
├── 07. Expansion Interfaces, Ports and Hardware Controllers
│   │
│   ├── Lesson 7.1 — PCI Express Architecture
│   │   ├── 7.1.1 — PCIe Lanes and Serial Links
│   │   ├── 7.1.2 — x1, x4, x8 and x16 Configurations
│   │   ├── 7.1.3 — PCIe Generations and Transfer Rates
│   │   ├── 7.1.4 — Lane Allocation and Bifurcation
│   │   └── 7.1.5 — Expansion Slot and Device Compatibility
│   │
│   ├── Lesson 7.2 — USB and External Connectivity
│   │   ├── 7.2.1 — USB Hosts, Devices and Hubs
│   │   ├── 7.2.2 — USB Generations and Data Rates
│   │   ├── 7.2.3 — USB-A, USB-B and USB-C Connectors
│   │   ├── 7.2.4 — USB Power Delivery
│   │   ├── 7.2.5 — Alternate Modes and Thunderbolt
│   │   └── 7.2.6 — Cable Capabilities and Compatibility
│   │
│   ├── Lesson 7.3 — Display and Multimedia Interfaces
│   │   ├── 7.3.1 — VGA and DVI Interfaces
│   │   ├── 7.3.2 — HDMI Connections
│   │   ├── 7.3.3 — DisplayPort Connections
│   │   ├── 7.3.4 — Audio Ports and Digital Audio Interfaces
│   │   └── 7.3.5 — Display Bandwidth and Signal Compatibility
│   │
│   ├── Lesson 7.4 — Expansion Cards and Device Controllers
│   │   ├── 7.4.1 — Network Interface Cards
│   │   ├── 7.4.2 — Sound and Video Capture Cards
│   │   ├── 7.4.3 — Storage and Host Bus Adapters
│   │   ├── 7.4.4 — USB Expansion Cards
│   │   └── 7.4.5 — Expansion Device Enumeration and Drivers
│   │
│   └── Lesson 7.5 — Internal Connectors and Signal Protocols
│       ├── 7.5.1 — Front Panel Headers
│       ├── 7.5.2 — Internal USB and Audio Headers
│       ├── 7.5.3 — Fan, Pump and Lighting Headers
│       ├── 7.5.4 — I2C, SPI and SMBus Communication
│       └── 7.5.5 — Cable Routing, Pinouts and Connector Safety
│
├── 08. Graphics Processing Units and Accelerated Hardware
│   │
│   ├── Lesson 8.1 — GPU Fundamentals
│   │   ├── 8.1.1 — Graphics Processing Requirements
│   │   ├── 8.1.2 — CPU Versus GPU Workloads
│   │   ├── 8.1.3 — Parallel GPU Execution Units
│   │   ├── 8.1.4 — Integrated and Discrete Graphics
│   │   └── 8.1.5 — Graphics Cards and Display Controllers
│   │
│   ├── Lesson 8.2 — Graphics Rendering Hardware
│   │   ├── 8.2.1 — Vertices, Primitives and Geometry
│   │   ├── 8.2.2 — Programmable Shader Units
│   │   ├── 8.2.3 — Rasterization and Pixel Processing
│   │   ├── 8.2.4 — Texture and Render Output Units
│   │   └── 8.2.5 — Ray-Tracing and Specialized Rendering Units
│   │
│   ├── Lesson 8.3 — GPU Memory and Communication
│   │   ├── 8.3.1 — Dedicated Video Memory
│   │   ├── 8.3.2 — GDDR and High-Bandwidth Memory
│   │   ├── 8.3.3 — Shared System Memory
│   │   ├── 8.3.4 — Memory Bus Width and Bandwidth
│   │   └── 8.3.5 — CPU–GPU Data Transfers over PCIe
│   │
│   ├── Lesson 8.4 — Specialized Hardware Accelerators
│   │   ├── 8.4.1 — General-Purpose GPU Computing
│   │   ├── 8.4.2 — Tensor and Matrix Processing Units
│   │   ├── 8.4.3 — Neural Processing Units
│   │   ├── 8.4.4 — FPGA and ASIC Accelerators
│   │   └── 8.4.5 — Hardware Video Encoding and Decoding
│   │
│   └── Lesson 8.5 — GPU Specifications and Selection
│       ├── 8.5.1 — Compute Units and Clock Frequencies
│       ├── 8.5.2 — Floating-Point Throughput and Memory Capacity
│       ├── 8.5.3 — Frame Rates, Resolution and Rendering Benchmarks
│       ├── 8.5.4 — Graphics Card Power and Physical Dimensions
│       └── 8.5.5 — Selecting GPUs for Gaming, Design and AI
│
├── 09. Power Supply Systems and Electrical Protection
│   │
│   ├── Lesson 9.1 — Computer Power Supply Fundamentals
│   │   ├── 9.1.1 — AC Input and DC Output
│   │   ├── 9.1.2 — Switched-Mode Power Supply
│   │   ├── 9.1.3 — Voltage Conversion and Regulation
│   │   ├── 9.1.4 — 12V, 5V and 3.3V Power Rails
│   │   └── 9.1.5 — Standby Power and Power-On Signals
│   │
│   ├── Lesson 9.2 — Power Supply Standards and Connectors
│   │   ├── 9.2.1 — ATX and SFX Power Supplies
│   │   ├── 9.2.2 — Modular and Nonmodular Power Supplies
│   │   ├── 9.2.3 — Motherboard and CPU Power Connectors
│   │   ├── 9.2.4 — PCIe Graphics Card Power Connectors
│   │   ├── 9.2.5 — SATA and Peripheral Power Connectors
│   │   └── 9.2.6 — Modular Cable and Connector Compatibility
│   │
│   ├── Lesson 9.3 — Power Capacity and Efficiency
│   │   ├── 9.3.1 — Power Supply Wattage
│   │   ├── 9.3.2 — Estimating Component Power Requirements
│   │   ├── 9.3.3 — Transient Power Demands
│   │   ├── 9.3.4 — Conversion Efficiency and Efficiency Ratings
│   │   └── 9.3.5 — Power Headroom and PSU Selection
│   │
│   ├── Lesson 9.4 — Electrical Protection and Backup Power
│   │   ├── 9.4.1 — Overvoltage and Overcurrent Protection
│   │   ├── 9.4.2 — Short-Circuit and Overtemperature Protection
│   │   ├── 9.4.3 — Surge Protectors and Grounding
│   │   ├── 9.4.4 — Uninterruptible Power Supplies
│   │   └── 9.4.5 — UPS Capacity, Runtime and Battery Maintenance
│   │
│   └── Lesson 9.5 — Battery-Powered Computing Hardware
│       ├── 9.5.1 — Lithium-Ion Battery Fundamentals
│       ├── 9.5.2 — Battery Capacity and Watt-Hour Ratings
│       ├── 9.5.3 — Battery Management Systems
│       ├── 9.5.4 — Laptop Adapters and Charging Controllers
│       └── 9.5.5 — Battery Health, Safe Handling and Replacement
│
├── 10. Thermal Management, Cooling and Computer Enclosures
│   │
│   ├── Lesson 10.1 — Computer Heat Generation
│   │   ├── 10.1.1 — Electrical Energy and Heat Dissipation
│   │   ├── 10.1.2 — CPU and GPU Power Consumption
│   │   ├── 10.1.3 — Junction and Ambient Temperatures
│   │   ├── 10.1.4 — Thermal Resistance and Heat Transfer
│   │   └── 10.1.5 — Thermal Limits and Component Protection
│   │
│   ├── Lesson 10.2 — Air Cooling Systems
│   │   ├── 10.2.1 — Heat Sinks and Cooling Fins
│   │   ├── 10.2.2 — Heat Pipes and Vapor Chambers
│   │   ├── 10.2.3 — Thermal Interface Materials
│   │   ├── 10.2.4 — CPU and GPU Cooling Fans
│   │   └── 10.2.5 — Cooler Mounting and Contact Pressure
│   │
│   ├── Lesson 10.3 — Liquid Cooling Systems
│   │   ├── 10.3.1 — Coolant-Based Heat Transfer
│   │   ├── 10.3.2 — Water Blocks and Pumps
│   │   ├── 10.3.3 — Radiators and Reservoirs
│   │   ├── 10.3.4 — All-in-One and Custom Cooling Loops
│   │   └── 10.3.5 — Cooling Performance and Maintenance Requirements
│   │
│   ├── Lesson 10.4 — Computer Cases and Airflow
│   │   ├── 10.4.1 — Case Sizes and Hardware Clearances
│   │   ├── 10.4.2 — Intake and Exhaust Airflow
│   │   ├── 10.4.3 — Positive and Negative Air Pressure
│   │   ├── 10.4.4 — Dust Filters and Airflow Restrictions
│   │   └── 10.4.5 — Cable Management and Component Placement
│   │
│   └── Lesson 10.5 — Thermal Monitoring and Cooling Optimization
│       ├── 10.5.1 — Hardware Temperature Sensors
│       ├── 10.5.2 — PWM and DC Fan Speed Control
│       ├── 10.5.3 — Temperature-Based Fan Curves
│       ├── 10.5.4 — Thermal Throttling and Power Management
│       └── 10.5.5 — Cooling Performance, Noise and Stability Testing
│
├── 11. Input, Output and Peripheral Devices
│   │
│   ├── Lesson 11.1 — Input Device Hardware
│   │   ├── 11.1.1 — Keyboard Switches and Key Matrices
│   │   ├── 11.1.2 — Optical and Laser Mouse Sensors
│   │   ├── 11.1.3 — Touchpads and Touchscreens
│   │   ├── 11.1.4 — Game Controllers and Digitizers
│   │   └── 11.1.5 — Input Polling Rates and Response Latency
│   │
│   ├── Lesson 11.2 — Display Hardware Technologies
│   │   ├── 11.2.1 — Pixels, Subpixels and Display Matrices
│   │   ├── 11.2.2 — LCD Backlights and Liquid Crystal Layers
│   │   ├── 11.2.3 — TN, IPS and VA Panels
│   │   ├── 11.2.4 — OLED, Mini-LED and QD-OLED Technologies
│   │   └── 11.2.5 — Display Controllers and Image Formation
│   │
│   ├── Lesson 11.3 — Display Performance Specifications
│   │   ├── 11.3.1 — Resolution and Pixel Density
│   │   ├── 11.3.2 — Refresh Rate and Frame Rate
│   │   ├── 11.3.3 — Pixel Response Time and Input Lag
│   │   ├── 11.3.4 — Adaptive Synchronization
│   │   └── 11.3.5 — Color Gamut, Brightness, Contrast and HDR
│   │
│   ├── Lesson 11.4 — Audio and Imaging Hardware
│   │   ├── 11.4.1 — Microphones and Audio Transducers
│   │   ├── 11.4.2 — Analog-to-Digital and Digital-to-Analog Converters
│   │   ├── 11.4.3 — Sound Cards, Amplifiers and Speakers
│   │   ├── 11.4.4 — Camera Sensors and Image Capture
│   │   └── 11.4.5 — Audio Sample Rates and Camera Specifications
│   │
│   └── Lesson 11.5 — Printers, Scanners and Peripheral Connectivity
│       ├── 11.5.1 — Inkjet and Laser Printing Mechanisms
│       ├── 11.5.2 — Thermal and Specialized Printers
│       ├── 11.5.3 — Optical Scanning Mechanisms
│       ├── 11.5.4 — Docking Stations and KVM Switches
│       └── 11.5.5 — Plug-and-Play and Peripheral Troubleshooting
│
├── 12. Networking and Communication Hardware
│   │
│   ├── Lesson 12.1 — Network Hardware Fundamentals
│   │   ├── 12.1.1 — Devices and Physical Network Connections
│   │   ├── 12.1.2 — Network Interface Controllers
│   │   ├── 12.1.3 — MAC Addresses and Ethernet Frames
│   │   ├── 12.1.4 — Network Link Speeds and Duplex Modes
│   │   └── 12.1.5 — Hardware Versus Software Networking Functions
│   │
│   ├── Lesson 12.2 — Wired Networking Hardware
│   │   ├── 12.2.1 — Twisted-Pair Ethernet Cables
│   │   ├── 12.2.2 — Cable Categories and Ethernet Connectors
│   │   ├── 12.2.3 — Fiber-Optic Cables and Transceivers
│   │   ├── 12.2.4 — Ethernet Switches and Switching Hardware
│   │   └── 12.2.5 — Power over Ethernet
│   │
│   ├── Lesson 12.3 — Wireless Networking Hardware
│   │   ├── 12.3.1 — Radio Transceivers and Antennas
│   │   ├── 12.3.2 — Wi-Fi Frequency Bands and Channels
│   │   ├── 12.3.3 — Wi-Fi Adapters and Access Points
│   │   ├── 12.3.4 — MIMO and Beamforming
│   │   └── 12.3.5 — Bluetooth and Short-Range Communication
│   │
│   ├── Lesson 12.4 — Internet Connectivity Devices
│   │   ├── 12.4.1 — Modems and Signal Modulation
│   │   ├── 12.4.2 — Routers and Packet Forwarding
│   │   ├── 12.4.3 — Fiber Optical Network Terminals
│   │   ├── 12.4.4 — Cellular Modems and SIM Interfaces
│   │   └── 12.4.5 — Mesh Networking and Gateway Devices
│   │
│   └── Lesson 12.5 — Network Hardware Installation and Diagnostics
│       ├── 12.5.1 — Network Adapter Installation
│       ├── 12.5.2 — Link Indicators and Physical Connectivity
│       ├── 12.5.3 — Cable and Port Testing
│       ├── 12.5.4 — Signal Strength and Network Throughput
│       └── 12.5.5 — Diagnosing Network Hardware Bottlenecks
│
├── 13. Firmware, Boot Systems and Hardware Security
│   │
│   ├── Lesson 13.1 — Computer Firmware Fundamentals
│   │   ├── 13.1.1 — Firmware and Hardware Initialization
│   │   ├── 13.1.2 — ROM, EEPROM and Flash Memory
│   │   ├── 13.1.3 — Legacy BIOS and UEFI Firmware
│   │   ├── 13.1.4 — Device Firmware and Embedded Controllers
│   │   └── 13.1.5 — Firmware Versus Drivers and Operating Systems
│   │
│   ├── Lesson 13.2 — Computer Power-On and Boot Sequence
│   │   ├── 13.2.1 — Power Button and Standby Power
│   │   ├── 13.2.2 — Power-Good Signals and Processor Initialization
│   │   ├── 13.2.3 — Power-On Self-Test
│   │   ├── 13.2.4 — Memory Training and Device Enumeration
│   │   └── 13.2.5 — Boot Device Selection and OS Handoff
│   │
│   ├── Lesson 13.3 — BIOS and UEFI Configuration
│   │   ├── 13.3.1 — Firmware Setup Interfaces
│   │   ├── 13.3.2 — Boot Order and Storage Configuration
│   │   ├── 13.3.3 — Memory Profiles and Processor Settings
│   │   ├── 13.3.4 — Virtualization and Peripheral Configuration
│   │   └── 13.3.5 — CMOS, NVRAM and Configuration Recovery
│   │
│   ├── Lesson 13.4 — Hardware Security Mechanisms
│   │   ├── 13.4.1 — Hardware Roots of Trust
│   │   ├── 13.4.2 — Trusted Platform Modules
│   │   ├── 13.4.3 — Secure Boot and Measured Boot
│   │   ├── 13.4.4 — Hardware Random Number Generators
│   │   ├── 13.4.5 — Memory Protection and IOMMU
│   │   └── 13.4.6 — Physical Security and Hardware Supply Chain Risks
│   │
│   └── Lesson 13.5 — Firmware Updates and Recovery
│       ├── 13.5.1 — Firmware Version Identification
│       ├── 13.5.2 — Compatibility and Update Verification
│       ├── 13.5.3 — BIOS and UEFI Update Mechanisms
│       ├── 13.5.4 — Dual-BIOS and Firmware Recovery Features
│       └── 13.5.5 — Firmware Update Risks and Recovery Planning
│
├── 14. Computer Assembly, Upgrading and Configuration
│   │
│   ├── Lesson 14.1 — Hardware Build Planning
│   │   ├── 14.1.1 — Defining Workload and Performance Requirements
│   │   ├── 14.1.2 — Selecting Compatible Components
│   │   ├── 14.1.3 — Power and Thermal Capacity Planning
│   │   ├── 14.1.4 — Physical Clearance and Form Factor Checks
│   │   └── 14.1.5 — Preparing Tools and Electrostatic Protection
│   │
│   ├── Lesson 14.2 — Desktop Component Assembly
│   │   ├── 14.2.1 — Preparing the Case and Motherboard
│   │   ├── 14.2.2 — Installing the Processor
│   │   ├── 14.2.3 — Installing Memory Modules
│   │   ├── 14.2.4 — Installing the CPU Cooler
│   │   └── 14.2.5 — Mounting the Motherboard and Checking Clearances
│   │
│   ├── Lesson 14.3 — Storage, Expansion and Power Installation
│   │   ├── 14.3.1 — Installing SATA and M.2 Storage
│   │   ├── 14.3.2 — Installing Graphics and Expansion Cards
│   │   ├── 14.3.3 — Installing and Connecting the Power Supply
│   │   ├── 14.3.4 — Connecting Front Panel and Cooling Headers
│   │   └── 14.3.5 — Cable Management and Pre-Power Verification
│   │
│   ├── Lesson 14.4 — First Boot and Hardware Validation
│   │   ├── 14.4.1 — Initial Power-On Verification
│   │   ├── 14.4.2 — Checking POST and Firmware Detection
│   │   ├── 14.4.3 — Verifying CPU, Memory and Storage Detection
│   │   ├── 14.4.4 — Installing OS and Device Drivers
│   │   └── 14.4.5 — Post-Assembly Stability and Performance Testing
│   │
│   └── Lesson 14.5 — Component Upgrades and Replacements
│       ├── 14.5.1 — RAM Capacity and Storage Upgrades
│       ├── 14.5.2 — Processor and Graphics Card Upgrades
│       ├── 14.5.3 — Power Supply and Cooling Upgrades
│       ├── 14.5.4 — Laptop Component Upgrade Limitations
│       └── 14.5.5 — Compatibility Verification and Upgrade Validation
│
├── 15. Hardware Diagnostics, Maintenance and Troubleshooting
│   │
│   ├── Lesson 15.1 — Structured Hardware Troubleshooting
│   │   ├── 15.1.1 — Identifying Failure Symptoms
│   │   ├── 15.1.2 — Hardware Versus Software Fault Isolation
│   │   ├── 15.1.3 — Minimal Hardware Configuration
│   │   ├── 15.1.4 — Component Substitution and Controlled Testing
│   │   └── 15.1.5 — Documenting Faults and Verifying Repairs
│   │
│   ├── Lesson 15.2 — Power-On and Motherboard Diagnostics
│   │   ├── 15.2.1 — No-Power and No-POST Conditions
│   │   ├── 15.2.2 — Beep Codes and Diagnostic LEDs
│   │   ├── 15.2.3 — Power Connection and Component Seating Checks
│   │   ├── 15.2.4 — Firmware Configuration Recovery
│   │   └── 15.2.5 — Identifying Motherboard and PSU Faults
│   │
│   ├── Lesson 15.3 — CPU, Memory and Storage Diagnostics
│   │   ├── 15.3.1 — Processor Stability and Temperature Monitoring
│   │   ├── 15.3.2 — Memory Testing and Error Detection
│   │   ├── 15.3.3 — Identifying Faulty DIMMs and Memory Slots
│   │   ├── 15.3.4 — SMART Attributes and Drive Health Tests
│   │   └── 15.3.5 — Storage Failure, Data Preservation and Replacement
│   │
│   ├── Lesson 15.4 — GPU, Display and Peripheral Diagnostics
│   │   ├── 15.4.1 — No-Display and Graphics Initialization Problems
│   │   ├── 15.4.2 — Visual Artifacts and GPU Instability
│   │   ├── 15.4.3 — Display Cable and Monitor Fault Isolation
│   │   ├── 15.4.4 — USB and Peripheral Detection Problems
│   │   └── 15.4.5 — Driver, Firmware and Hardware Compatibility Checks
│   │
│   └── Lesson 15.5 — Preventive Maintenance and Hardware Lifecycle
│       ├── 15.5.1 — Dust Removal and Safe Component Cleaning
│       ├── 15.5.2 — Cooling System and Fan Inspection
│       ├── 15.5.3 — Monitoring Component Health and Wear
│       ├── 15.5.4 — Warranty, Repairability and Replacement Planning
│       ├── 15.5.5 — Electrical Safety and Electrostatic Discharge
│       └── 15.5.6 — Secure Device Disposal and Electronics Recycling
│
└── 16. Advanced Computing Hardware and Performance Engineering
    │
    ├── Lesson 16.1 — Server and Data Center Hardware
    │   ├── 16.1.1 — Rack, Tower and Blade Servers
    │   ├── 16.1.2 — Server Processors and Multisocket Systems
    │   ├── 16.1.3 — NUMA Memory Organization
    │   ├── 16.1.4 — ECC Memory and Enterprise Storage
    │   ├── 16.1.5 — Redundant Power and Hot-Swappable Components
    │   └── 16.1.6 — Baseboard Management Controllers and Remote Management
    │
    ├── Lesson 16.2 — Embedded and Mobile Computing Hardware
    │   ├── 16.2.1 — Microprocessors and Microcontrollers
    │   ├── 16.2.2 — System-on-Chip Integration
    │   ├── 16.2.3 — Single-Board Computers
    │   ├── 16.2.4 — GPIO, Sensors and Actuator Interfaces
    │   ├── 16.2.5 — Laptop and Smartphone Hardware Integration
    │   └── 16.2.6 — Low-Power Hardware and Sleep States
    │
    ├── Lesson 16.3 — Modern Processor Packaging and Interconnects
    │   ├── 16.3.1 — Monolithic Dies and Chiplet Architectures
    │   ├── 16.3.2 — Die-to-Die Interconnects
    │   ├── 16.3.3 — Two-and-a-Half-Dimensional and 3D Packaging
    │   ├── 16.3.4 — Stacked Cache and High-Bandwidth Memory
    │   ├── 16.3.5 — Compute Express Link and Memory Expansion
    │   └── 16.3.6 — Unified Memory and Heterogeneous Computing
    │
    ├── Lesson 16.4 — Hardware Performance and System Optimization
    │   ├── 16.4.1 — Synthetic and Real-World Benchmarks
    │   ├── 16.4.2 — CPU-Bound, GPU-Bound and Memory-Bound Workloads
    │   ├── 16.4.3 — Storage and Interconnect Bottlenecks
    │   ├── 16.4.4 — Dynamic Voltage and Frequency Scaling
    │   ├── 16.4.5 — Overclocking, Undervolting and Stability Trade-Offs
    │   └── 16.4.6 — Performance per Watt and System Efficiency
    │
    └── Lesson 16.5 — Complete Hardware Engineering Projects
        ├── 16.5.1 — Designing a General-Purpose Desktop
        ├── 16.5.2 — Designing a Gaming and Graphics Workstation
        ├── 16.5.3 — Designing an AI Computing Workstation
        ├── 16.5.4 — Designing a Storage and Home Server
        ├── 16.5.5 — Diagnosing a Faulty Computer System
        └── 16.5.6 — Benchmarking and Optimizing a Complete Build
```

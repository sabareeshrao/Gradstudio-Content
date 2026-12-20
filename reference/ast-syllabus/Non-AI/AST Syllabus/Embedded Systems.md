# Embedded Systems — Syllabus

**AST-style hierarchical knowledge tree | Beginner → Advanced**

- **Category:** Hardware & Advanced Computing
- **Sections:** 18
- **Lessons:** 90
- **Sublessons:** 632
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.
- Treat Embedded Systems as an independent curriculum covering electronics, computer architecture, microcontrollers, embedded C and C++, firmware, peripheral interfaces, real-time systems, embedded Linux, performance, power, security, functional safety, hardware design, testing, manufacturing and practical projects.

## Complete syllabus tree

```text
Embedded Systems
│
├── 01. Embedded Systems Foundations
│
│   ├── Lesson 1.1 — Introduction to Embedded Systems
│   │   ├── 1.1.1 — What Is an Embedded System?
│   │   ├── 1.1.2 — Dedicated Computing and Application-Specific Functions
│   │   ├── 1.1.3 — Embedded Systems Versus General-Purpose Computers
│   │   ├── 1.1.4 — Hardware, Firmware and Software Integration
│   │   ├── 1.1.5 — Input, Processing and Output Architecture
│   │   └── 1.1.6 — Embedded System Applications Across Industries
│   │
│   ├── Lesson 1.2 — Embedded System Classification
│   │   ├── 1.2.1 — Standalone Embedded Systems
│   │   ├── 1.2.2 — Networked Embedded Systems
│   │   ├── 1.2.3 — Portable and Battery-Powered Systems
│   │   ├── 1.2.4 — Real-Time Embedded Systems
│   │   ├── 1.2.5 — Safety-Critical and Mission-Critical Systems
│   │   └── 1.2.6 — Cyber-Physical Systems and IoT Devices
│   │
│   ├── Lesson 1.3 — Embedded Hardware and Software Architecture
│   │   ├── 1.3.1 — Processing Units and Memory
│   │   ├── 1.3.2 — Sensors, Actuators and Communication Interfaces
│   │   ├── 1.3.3 — Firmware and Device Drivers
│   │   ├── 1.3.4 — Hardware Abstraction Layers
│   │   ├── 1.3.5 — Bare-Metal and Operating System-Based Architecture
│   │   └── 1.3.6 — End-to-End Embedded Data and Control Flow
│   │
│   ├── Lesson 1.4 — Embedded System Design Constraints
│   │   ├── 1.4.1 — Processing and Memory Limitations
│   │   ├── 1.4.2 — Real-Time Deadlines and Determinism
│   │   ├── 1.4.3 — Energy and Thermal Constraints
│   │   ├── 1.4.4 — Physical Size and Hardware Cost
│   │   ├── 1.4.5 — Reliability and Environmental Requirements
│   │   └── 1.4.6 — Hardware-Software Design Trade-Offs
│   │
│   └── Lesson 1.5 — Embedded System Development Lifecycle
│       ├── 1.5.1 — Functional and Nonfunctional Requirements
│       ├── 1.5.2 — System Architecture and Component Selection
│       ├── 1.5.3 — Hardware and Firmware Prototyping
│       ├── 1.5.4 — System Integration and Verification
│       ├── 1.5.5 — Manufacturing and Device Deployment
│       └── 1.5.6 — Maintenance and Product Lifecycle Management
│
├── 02. Electrical and Electronic Engineering Foundations
│
│   ├── Lesson 2.1 — Basic Electrical Quantities
│   │   ├── 2.1.1 — Electric Charge and Current
│   │   ├── 2.1.2 — Voltage and Potential Difference
│   │   ├── 2.1.3 — Resistance and Conductance
│   │   ├── 2.1.4 — Ohm's Law
│   │   ├── 2.1.5 — Electrical Power and Energy
│   │   └── 2.1.6 — Ground and Voltage References
│   │
│   ├── Lesson 2.2 — Electrical Circuit Analysis
│   │   ├── 2.2.1 — Open and Closed Electrical Circuits
│   │   ├── 2.2.2 — Series and Parallel Connections
│   │   ├── 2.2.3 — Kirchhoff's Current Law
│   │   ├── 2.2.4 — Kirchhoff's Voltage Law
│   │   ├── 2.2.5 — Voltage Dividers and Current Dividers
│   │   └── 2.2.6 — Circuit Loading and Source Impedance
│   │
│   ├── Lesson 2.3 — Passive and Semiconductor Components
│   │   ├── 2.3.1 — Resistors and Tolerance
│   │   ├── 2.3.2 — Capacitors and Charge Storage
│   │   ├── 2.3.3 — Inductors and Magnetic Energy
│   │   ├── 2.3.4 — Diodes and Rectification
│   │   ├── 2.3.5 — Bipolar Junction Transistors
│   │   ├── 2.3.6 — MOSFETs and Electronic Switching
│   │   └── 2.3.7 — Operational Amplifiers and Signal Conditioning
│   │
│   ├── Lesson 2.4 — Power Supply and Circuit Protection
│   │   ├── 2.4.1 — DC Power Sources and Regulated Supplies
│   │   ├── 2.4.2 — Linear and Switching Voltage Regulators
│   │   ├── 2.4.3 — Buck and Boost Converter Fundamentals
│   │   ├── 2.4.4 — Decoupling and Bypass Capacitors
│   │   ├── 2.4.5 — Overcurrent and Reverse-Polarity Protection
│   │   ├── 2.4.6 — Transient Suppression and Flyback Protection
│   │   └── 2.4.7 — Power Supply Noise and Voltage Stability
│   │
│   └── Lesson 2.5 — Circuit Prototyping and Safe Measurement
│       ├── 2.5.1 — Circuit Symbols and Schematic Reading
│       ├── 2.5.2 — Breadboards and Prototype Connections
│       ├── 2.5.3 — Multimeter Measurements
│       ├── 2.5.4 — Oscilloscopes and Waveform Interpretation
│       ├── 2.5.5 — Logic Analyzers and Digital Signal Inspection
│       ├── 2.5.6 — Electrostatic Discharge and Component Handling
│       └── 2.5.7 — Safe Low-Voltage Circuit Testing and Troubleshooting
│
├── 03. Digital Electronics and Computer Architecture
│
│   ├── Lesson 3.1 — Number Systems and Binary Representation
│   │   ├── 3.1.1 — Decimal, Binary, Octal and Hexadecimal
│   │   ├── 3.1.2 — Number System Conversion
│   │   ├── 3.1.3 — Bits, Bytes and Machine Words
│   │   ├── 3.1.4 — Signed and Unsigned Integers
│   │   ├── 3.1.5 — Two's Complement Representation
│   │   └── 3.1.6 — Fixed-Point and Floating-Point Representation
│   │
│   ├── Lesson 3.2 — Boolean Logic and Digital Circuits
│   │   ├── 3.2.1 — Boolean Variables and Truth Tables
│   │   ├── 3.2.2 — AND, OR and NOT Gates
│   │   ├── 3.2.3 — NAND, NOR, XOR and XNOR Gates
│   │   ├── 3.2.4 — Boolean Algebra and De Morgan's Laws
│   │   ├── 3.2.5 — Combinational Logic Design
│   │   └── 3.2.6 — Multiplexers, Decoders and Encoders
│   │
│   ├── Lesson 3.3 — Sequential Logic and Timing
│   │   ├── 3.3.1 — Combinational Versus Sequential Circuits
│   │   ├── 3.3.2 — Latches and Flip-Flops
│   │   ├── 3.3.3 — Registers and Shift Registers
│   │   ├── 3.3.4 — Digital Counters
│   │   ├── 3.3.5 — Clock Signals and Clock Edges
│   │   ├── 3.3.6 — Setup Time, Hold Time and Propagation Delay
│   │   └── 3.3.7 — Metastability and Clock-Domain Synchronization
│   │
│   ├── Lesson 3.4 — Processor Architecture Fundamentals
│   │   ├── 3.4.1 — CPU Registers and Register Files
│   │   ├── 3.4.2 — Arithmetic Logic Unit
│   │   ├── 3.4.3 — Control Unit and Instruction Decoding
│   │   ├── 3.4.4 — Fetch, Decode and Execute Cycle
│   │   ├── 3.4.5 — Program Counter and Stack Pointer
│   │   ├── 3.4.6 — Address, Data and Control Buses
│   │   └── 3.4.7 — Instruction Pipelining and Execution Latency
│   │
│   └── Lesson 3.5 — Instruction Sets and Embedded Processor Architectures
│       ├── 3.5.1 — Instruction Set Architecture
│       ├── 3.5.2 — RISC and CISC Architectures
│       ├── 3.5.3 — Harvard and Von Neumann Architectures
│       ├── 3.5.4 — Load-Store and Register-Based Instructions
│       ├── 3.5.5 — ARM Cortex-M Architecture
│       ├── 3.5.6 — RISC-V Architecture
│       └── 3.5.7 — Processor Architecture Selection and Trade-Offs
│
├── 04. Microcontrollers, Microprocessors and Hardware Platforms
│
│   ├── Lesson 4.1 — Microcontroller Architecture
│   │   ├── 4.1.1 — Microcontroller Internal Components
│   │   ├── 4.1.2 — Integrated CPU, RAM and Flash Memory
│   │   ├── 4.1.3 — Peripheral Controllers
│   │   ├── 4.1.4 — Clock and Reset Controllers
│   │   ├── 4.1.5 — Interrupt Controllers
│   │   └── 4.1.6 — Microcontroller Data and Control Paths
│   │
│   ├── Lesson 4.2 — Microprocessors and System-on-Chip Platforms
│   │   ├── 4.2.1 — Microcontrollers Versus Microprocessors
│   │   ├── 4.2.2 — Application Processors
│   │   ├── 4.2.3 — System-on-Chip Architecture
│   │   ├── 4.2.4 — Digital Signal Processors
│   │   ├── 4.2.5 — Graphics and AI Accelerators
│   │   ├── 4.2.6 — FPGA and Programmable Logic Fundamentals
│   │   └── 4.2.7 — Heterogeneous Embedded Computing
│   │
│   ├── Lesson 4.3 — Embedded Hardware Development Boards
│   │   ├── 4.3.1 — Arduino-Compatible and AVR Platforms
│   │   ├── 4.3.2 — STM32 Development Boards
│   │   ├── 4.3.3 — ESP32 Wireless Microcontrollers
│   │   ├── 4.3.4 — Raspberry Pi Pico and RP-Series Platforms
│   │   ├── 4.3.5 — Raspberry Pi and Embedded Linux Boards
│   │   ├── 4.3.6 — Evaluation Kits and Custom Hardware
│   │   └── 4.3.7 — Choosing a Platform for Design Requirements
│   │
│   ├── Lesson 4.4 — Microcontroller Memory Architecture
│   │   ├── 4.4.1 — Volatile and Nonvolatile Memory
│   │   ├── 4.4.2 — SRAM, DRAM and Flash Memory
│   │   ├── 4.4.3 — EEPROM and Persistent Storage
│   │   ├── 4.4.4 — Program Memory and Data Memory
│   │   ├── 4.4.5 — Address Spaces and Memory Maps
│   │   ├── 4.4.6 — Memory-Mapped Peripheral Registers
│   │   └── 4.4.7 — Cache and Tightly Coupled Memory
│   │
│   └── Lesson 4.5 — Clock, Reset and Boot Hardware
│       ├── 4.5.1 — Internal and External Oscillators
│       ├── 4.5.2 — Crystal Oscillators and Clock Accuracy
│       ├── 4.5.3 — Phase-Locked Loops and Clock Multipliers
│       ├── 4.5.4 — Clock Trees and Peripheral Prescalers
│       ├── 4.5.5 — Power-On Reset and Brownout Reset
│       ├── 4.5.6 — Boot Pins, Boot ROM and Reset Vectors
│       └── 4.5.7 — Hardware Initialization and Startup Time
│
├── 05. Embedded Development Tools and Build Systems
│
│   ├── Lesson 5.1 — Embedded Development Environment
│   │   ├── 5.1.1 — Host Computer and Target Device
│   │   ├── 5.1.2 — Integrated Development Environments
│   │   ├── 5.1.3 — Cross-Platform Embedded Toolchains
│   │   ├── 5.1.4 — Software Development Kits
│   │   ├── 5.1.5 — Board Support Packages
│   │   └── 5.1.6 — Creating and Configuring an Embedded Project
│   │
│   ├── Lesson 5.2 — Compilation and Cross-Compilation
│   │   ├── 5.2.1 — Source Code and Preprocessing
│   │   ├── 5.2.2 — Compilation and Assembly
│   │   ├── 5.2.3 — Object Files and Symbols
│   │   ├── 5.2.4 — Static Linking and Library Resolution
│   │   ├── 5.2.5 — Cross-Compiler Architecture and Target Flags
│   │   └── 5.2.6 — Executable, ELF, HEX and Binary Files
│   │
│   ├── Lesson 5.3 — Embedded Build Configuration
│   │   ├── 5.3.1 — Header Files and Source File Organization
│   │   ├── 5.3.2 — Makefiles and Dependency Tracking
│   │   ├── 5.3.3 — CMake-Based Embedded Build Systems
│   │   ├── 5.3.4 — Debug and Release Build Configurations
│   │   ├── 5.3.5 — Compiler Optimization Levels
│   │   └── 5.3.6 — Reproducible Firmware Builds
│   │
│   ├── Lesson 5.4 — Programming and Hardware Debugging
│   │   ├── 5.4.1 — Firmware Flashing and Programming Interfaces
│   │   ├── 5.4.2 — Serial Bootloaders
│   │   ├── 5.4.3 — JTAG and Serial Wire Debug
│   │   ├── 5.4.4 — Debug Probes and GDB Servers
│   │   ├── 5.4.5 — Breakpoints, Watchpoints and Single-Stepping
│   │   └── 5.4.6 — Inspecting Registers, Memory and Call Stacks
│   │
│   └── Lesson 5.5 — Datasheets and Embedded Development Workflows
│       ├── 5.5.1 — Reading Microcontroller Datasheets
│       ├── 5.5.2 — Interpreting Reference Manuals
│       ├── 5.5.3 — Peripheral Register Descriptions and Bit Fields
│       ├── 5.5.4 — Electrical Characteristics and Timing Diagrams
│       ├── 5.5.5 — Device Errata and Hardware Revisions
│       └── 5.5.6 — Building, Flashing and Verifying a First Firmware Program
│
├── 06. Embedded C and C++ Programming
│
│   ├── Lesson 6.1 — C Programming Foundations
│   │   ├── 6.1.1 — C Program Structure and Execution
│   │   ├── 6.1.2 — Variables, Constants and Data Types
│   │   ├── 6.1.3 — Fixed-Width Integer Types
│   │   ├── 6.1.4 — Arithmetic, Relational and Logical Operators
│   │   ├── 6.1.5 — Conditional Statements and Loops
│   │   └── 6.1.6 — Functions and Parameter Passing
│   │
│   ├── Lesson 6.2 — Memory-Oriented C Programming
│   │   ├── 6.2.1 — Arrays and Contiguous Memory
│   │   ├── 6.2.2 — Pointers and Memory Addresses
│   │   ├── 6.2.3 — Pointer Arithmetic and Dereferencing
│   │   ├── 6.2.4 — Structures, Unions and Enumerations
│   │   ├── 6.2.5 — Function Pointers and Callback Functions
│   │   ├── 6.2.6 — Memory Alignment, Padding and Endianness
│   │   └── 6.2.7 — Pointer Safety and Undefined Behavior
│   │
│   ├── Lesson 6.3 — Bitwise Programming and Register Manipulation
│   │   ├── 6.3.1 — Binary and Hexadecimal Bit Representation
│   │   ├── 6.3.2 — Bitwise AND, OR, XOR and NOT
│   │   ├── 6.3.3 — Left and Right Bit Shifts
│   │   ├── 6.3.4 — Bit Masks and Bit Field Extraction
│   │   ├── 6.3.5 — Setting, Clearing and Toggling Register Bits
│   │   ├── 6.3.6 — Read-Modify-Write Operations and Atomicity
│   │   └── 6.3.7 — Reserved Bits and Special Register Access Semantics
│   │
│   ├── Lesson 6.4 — Embedded C Language Features
│   │   ├── 6.4.1 — const and volatile Qualifiers
│   │   ├── 6.4.2 — static Storage Duration and Internal Linkage
│   │   ├── 6.4.3 — extern Declarations and Global Variables
│   │   ├── 6.4.4 — Preprocessor Macros and Conditional Compilation
│   │   ├── 6.4.5 — Inline Functions and Function-Like Macros
│   │   ├── 6.4.6 — Hardware Register Access Through Volatile Pointers
│   │   └── 6.4.7 — Integer Promotion, Overflow and Safe Type Conversion
│   │
│   └── Lesson 6.5 — C++ and Resource-Aware Embedded Programming
│       ├── 6.5.1 — Classes and Object-Based Device Interfaces
│       ├── 6.5.2 — Constructors and Resource Initialization
│       ├── 6.5.3 — Destructors and RAII
│       ├── 6.5.4 — Templates and Compile-Time Configuration
│       ├── 6.5.5 — constexpr and Compile-Time Computation
│       ├── 6.5.6 — Virtual Functions, Exceptions and Runtime Costs
│       └── 6.5.7 — Designing Lightweight and Predictable C++ Firmware
│
├── 07. Firmware Runtime, Memory Management and Startup
│
│   ├── Lesson 7.1 — Firmware Memory Layout
│   │   ├── 7.1.1 — Executable Code and Read-Only Data
│   │   ├── 7.1.2 — Initialized Data Section
│   │   ├── 7.1.3 — Uninitialized Data and BSS Section
│   │   ├── 7.1.4 — Stack Memory
│   │   ├── 7.1.5 — Heap Memory
│   │   └── 7.1.6 — Mapping Firmware Sections to Physical Memory
│   │
│   ├── Lesson 7.2 — Linker Scripts and Startup Code
│   │   ├── 7.2.1 — Memory Regions and Linker Sections
│   │   ├── 7.2.2 — Linker Symbols and Section Placement
│   │   ├── 7.2.3 — Load and Execution Addresses
│   │   ├── 7.2.4 — Interrupt Vector Table
│   │   ├── 7.2.5 — Reset Handler and Startup Initialization
│   │   ├── 7.2.6 — Data Copying and BSS Initialization
│   │   └── 7.2.7 — Runtime Initialization Before main
│   │
│   ├── Lesson 7.3 — Embedded Memory Allocation
│   │   ├── 7.3.1 — Static, Automatic and Dynamic Allocation
│   │   ├── 7.3.2 — Function Stack Frames
│   │   ├── 7.3.3 — Stack Depth and Stack Overflow
│   │   ├── 7.3.4 — Heap Allocation and Fragmentation
│   │   ├── 7.3.5 — Fixed-Size Memory Pools
│   │   ├── 7.3.6 — Ring Buffers and Bounded Allocation
│   │   └── 7.3.7 — Memory Budgeting and Allocation Failure Handling
│   │
│   ├── Lesson 7.4 — Low-Level Execution and Assembly Fundamentals
│   │   ├── 7.4.1 — Machine Instructions and Assembly Language
│   │   ├── 7.4.2 — Register, Immediate and Memory Operands
│   │   ├── 7.4.3 — Load, Store and Arithmetic Instructions
│   │   ├── 7.4.4 — Branches, Calls and Returns
│   │   ├── 7.4.5 — Calling Conventions and Register Preservation
│   │   ├── 7.4.6 — Inspecting Compiler-Generated Assembly
│   │   └── 7.4.7 — Instruction Execution Cost and Low-Level Optimization
│   │
│   └── Lesson 7.5 — Firmware Bootloaders and Persistent Storage
│       ├── 7.5.1 — Bootloader and Application Separation
│       ├── 7.5.2 — Flash Memory Organization
│       ├── 7.5.3 — Flash Erase and Programming Operations
│       ├── 7.5.4 — Firmware Image Validation and Application Handover
│       ├── 7.5.5 — Persistent Configuration and EEPROM Emulation
│       ├── 7.5.6 — Flash Wear Leveling and Write Endurance
│       └── 7.5.7 — Recovery Boot Modes and Power-Loss-Safe Storage
│
├── 08. GPIO, Interrupts, Timers and DMA
│
│   ├── Lesson 8.1 — General-Purpose Input/Output
│   │   ├── 8.1.1 — GPIO Port and Pin Architecture
│   │   ├── 8.1.2 — Digital Input and Output Modes
│   │   ├── 8.1.3 — Push-Pull and Open-Drain Outputs
│   │   ├── 8.1.4 — Internal Pull-Up and Pull-Down Resistors
│   │   ├── 8.1.5 — Pin Multiplexing and Alternate Peripheral Functions
│   │   └── 8.1.6 — GPIO Initialization and Safe Output States
│   │
│   ├── Lesson 8.2 — External Events and Interrupts
│   │   ├── 8.2.1 — Polling Versus Interrupt-Based Processing
│   │   ├── 8.2.2 — Interrupt Requests and Interrupt Vectors
│   │   ├── 8.2.3 — Interrupt Service Routines
│   │   ├── 8.2.4 — Interrupt Masking and Pending States
│   │   ├── 8.2.5 — Interrupt Priorities and Preemption
│   │   ├── 8.2.6 — Nested Interrupts and Context Preservation
│   │   └── 8.2.7 — Interrupt Latency and Safe ISR Design
│   │
│   ├── Lesson 8.3 — Hardware Timers and Counters
│   │   ├── 8.3.1 — Timer Clock Sources and Prescalers
│   │   ├── 8.3.2 — Up, Down and Up-Down Counting
│   │   ├── 8.3.3 — Auto-Reload and Timer Overflow
│   │   ├── 8.3.4 — Periodic Timer Interrupts
│   │   ├── 8.3.5 — Input Capture and Pulse Measurement
│   │   ├── 8.3.6 — Output Compare and Scheduled Events
│   │   └── 8.3.7 — Real-Time Clocks and Long-Duration Timing
│   │
│   ├── Lesson 8.4 — Pulse-Width Modulation and Waveform Generation
│   │   ├── 8.4.1 — Period, Frequency and Duty Cycle
│   │   ├── 8.4.2 — Timer-Based PWM Generation
│   │   ├── 8.4.3 — PWM Frequency and Resolution Trade-Offs
│   │   ├── 8.4.4 — Edge-Aligned and Center-Aligned PWM
│   │   ├── 8.4.5 — Updating PWM Duty Cycles
│   │   ├── 8.4.6 — Complementary Outputs and Dead-Time Insertion
│   │   └── 8.4.7 — PWM-Based Low-Voltage Control Applications
│   │
│   └── Lesson 8.5 — Direct Memory Access
│       ├── 8.5.1 — CPU-Based Peripheral Data Transfer
│       ├── 8.5.2 — DMA Controller Architecture
│       ├── 8.5.3 — Memory-to-Memory and Peripheral Transfers
│       ├── 8.5.4 — Transfer Width, Address Increment and Burst Transfers
│       ├── 8.5.5 — Circular DMA and Double Buffering
│       ├── 8.5.6 — DMA Completion and Error Interrupts
│       ├── 8.5.7 — DMA Buffer Ownership and Cache Coherency
│       └── 8.5.8 — Combining Timers, ADCs and DMA for Data Acquisition
│
├── 09. Analog Interfacing, Sensors and Control Systems
│
│   ├── Lesson 9.1 — Analog Signal Acquisition
│   │   ├── 9.1.1 — Analog Signals and Measurement Chains
│   │   ├── 9.1.2 — Signal Amplification and Attenuation
│   │   ├── 9.1.3 — Input Impedance and Sensor Loading
│   │   ├── 9.1.4 — Analog Filtering and Anti-Aliasing
│   │   ├── 9.1.5 — Sampling, Quantization and Resolution
│   │   └── 9.1.6 — Reference Voltage and Measurement Accuracy
│   │
│   ├── Lesson 9.2 — ADC and DAC Programming
│   │   ├── 9.2.1 — Successive Approximation and Delta-Sigma ADCs
│   │   ├── 9.2.2 — ADC Channels and Multiplexing
│   │   ├── 9.2.3 — Sampling Time and Conversion Triggers
│   │   ├── 9.2.4 — Single, Continuous and Scan Conversion Modes
│   │   ├── 9.2.5 — ADC Calibration and Oversampling
│   │   ├── 9.2.6 — Digital-to-Analog Converter Operation
│   │   └── 9.2.7 — Analog Waveform Generation and Reconstruction
│   │
│   ├── Lesson 9.3 — Sensor Interfacing and Calibration
│   │   ├── 9.3.1 — Sensor Transduction and Output Characteristics
│   │   ├── 9.3.2 — Temperature, Pressure and Light Sensors
│   │   ├── 9.3.3 — Motion Sensors and Inertial Measurement Units
│   │   ├── 9.3.4 — Position Sensors and Rotary Encoders
│   │   ├── 9.3.5 — Reading Analog and Digital Sensor Modules
│   │   ├── 9.3.6 — Offset, Scale and Multi-Point Calibration
│   │   └── 9.3.7 — Sensor Filtering and Measurement Validation
│   │
│   ├── Lesson 9.4 — Actuator Interfacing and Motor Control
│   │   ├── 9.4.1 — Control Signals and Load Power Requirements
│   │   ├── 9.4.2 — Transistor and MOSFET Driver Interfaces
│   │   ├── 9.4.3 — Inductive Loads and Flyback Protection
│   │   ├── 9.4.4 — DC Motor and H-Bridge Control
│   │   ├── 9.4.5 — Servo and Stepper Motor Control
│   │   ├── 9.4.6 — Brushless Motor Control Fundamentals
│   │   └── 9.4.7 — Current Limits, Position Limits and Fault Protection
│   │
│   └── Lesson 9.5 — Embedded Feedback Control
│       ├── 9.5.1 — Open-Loop and Closed-Loop Systems
│       ├── 9.5.2 — Setpoints, Feedback and Control Error
│       ├── 9.5.3 — Threshold Control and Hysteresis
│       ├── 9.5.4 — Proportional, Integral and Derivative Control
│       ├── 9.5.5 — Discrete-Time PID Implementation
│       ├── 9.5.6 — Integral Windup and Output Saturation
│       ├── 9.5.7 — Control Loop Timing and Stability
│       └── 9.5.8 — Controller Tuning and Safe System Validation
│
├── 10. Embedded Communication Protocols and Device Drivers
│
│   ├── Lesson 10.1 — UART and Asynchronous Serial Communication
│   │   ├── 10.1.1 — Serial Data Transmission
│   │   ├── 10.1.2 — UART Transmit and Receive Registers
│   │   ├── 10.1.3 — Baud Rate, Framing and Parity
│   │   ├── 10.1.4 — Blocking and Nonblocking UART Drivers
│   │   ├── 10.1.5 — Interrupt-Based and DMA-Based Serial Transfer
│   │   ├── 10.1.6 — Receive Buffers and Message Framing
│   │   └── 10.1.7 — UART Error Flags and Communication Recovery
│   │
│   ├── Lesson 10.2 — I2C Communication
│   │   ├── 10.2.1 — I2C Bus and Open-Drain Electrical Architecture
│   │   ├── 10.2.2 — SDA, SCL and Device Addressing
│   │   ├── 10.2.3 — Start, Stop and Repeated-Start Conditions
│   │   ├── 10.2.4 — Acknowledgment and Non-Acknowledgment
│   │   ├── 10.2.5 — Register-Based Sensor Read and Write Operations
│   │   ├── 10.2.6 — Clock Stretching and Multi-Controller Arbitration
│   │   └── 10.2.7 — I2C Bus Errors and Recovery
│   │
│   ├── Lesson 10.3 — SPI and High-Speed Peripheral Communication
│   │   ├── 10.3.1 — SPI Controller and Peripheral Roles
│   │   ├── 10.3.2 — Serial Data Lines, Clock and Chip Select
│   │   ├── 10.3.3 — Clock Polarity, Clock Phase and SPI Modes
│   │   ├── 10.3.4 — Full-Duplex and Half-Duplex Data Transfer
│   │   ├── 10.3.5 — Multiple Peripheral Bus Management
│   │   ├── 10.3.6 — Quad SPI and External Flash Interfaces
│   │   └── 10.3.7 — DMA-Based SPI Transfers and Signal Integrity
│   │
│   ├── Lesson 10.4 — CAN, RS-485 and USB Communication
│   │   ├── 10.4.1 — Differential Signaling and Bus Transceivers
│   │   ├── 10.4.2 — CAN Bus Frames and Message Identifiers
│   │   ├── 10.4.3 — CAN Arbitration, Error States and CAN FD
│   │   ├── 10.4.4 — RS-485 Communication and Bus Termination
│   │   ├── 10.4.5 — Modbus RTU and Register-Based Messages
│   │   ├── 10.4.6 — USB Device Enumeration and Transfer Types
│   │   └── 10.4.7 — Protocol Selection and Embedded Network Diagnostics
│   │
│   └── Lesson 10.5 — Peripheral Driver and Hardware Abstraction Design
│       ├── 10.5.1 — Peripheral Registers and Driver Responsibilities
│       ├── 10.5.2 — Register-Level and Vendor HAL Programming
│       ├── 10.5.3 — Driver Initialization and Configuration Interfaces
│       ├── 10.5.4 — Synchronous and Asynchronous Driver APIs
│       ├── 10.5.5 — Driver State Machines and Callback Mechanisms
│       ├── 10.5.6 — Resource Ownership and Shared Bus Arbitration
│       ├── 10.5.7 — Timeouts, Error Codes and Peripheral Recovery
│       └── 10.5.8 — Portable Driver Interfaces and Hardware Mocking
│
├── 11. Real-Time Systems and RTOS Fundamentals
│
│   ├── Lesson 11.1 — Real-Time Computing Foundations
│   │   ├── 11.1.1 — Functional Correctness and Timing Correctness
│   │   ├── 11.1.2 — Hard, Firm and Soft Real-Time Systems
│   │   ├── 11.1.3 — Periodic, Aperiodic and Sporadic Tasks
│   │   ├── 11.1.4 — Task Arrival Times and Deadlines
│   │   ├── 11.1.5 — Response Time and Execution Time
│   │   ├── 11.1.6 — Determinism and Scheduling Jitter
│   │   └── 11.1.7 — Worst-Case Execution Time
│   │
│   ├── Lesson 11.2 — Real-Time Operating System Architecture
│   │   ├── 11.2.1 — Bare-Metal Versus RTOS-Based Execution
│   │   ├── 11.2.2 — RTOS Kernel and Scheduler
│   │   ├── 11.2.3 — Tasks, Threads and Task Control Blocks
│   │   ├── 11.2.4 — Ready, Running, Blocked and Suspended States
│   │   ├── 11.2.5 — Context Switching
│   │   ├── 11.2.6 — Kernel Tick and Timing Services
│   │   └── 11.2.7 — FreeRTOS and Zephyr Architecture
│   │
│   ├── Lesson 11.3 — RTOS Tasks and Scheduling
│   │   ├── 11.3.1 — Creating and Configuring Tasks
│   │   ├── 11.3.2 — Task Stack Allocation
│   │   ├── 11.3.3 — Cooperative and Preemptive Scheduling
│   │   ├── 11.3.4 — Fixed-Priority Scheduling
│   │   ├── 11.3.5 — Round-Robin Scheduling
│   │   ├── 11.3.6 — Rate-Monotonic and Earliest-Deadline-First Scheduling
│   │   └── 11.3.7 — Task Utilization and Schedulability Analysis
│   │
│   ├── Lesson 11.4 — Inter-Task Communication
│   │   ├── 11.4.1 — Shared Memory and Message Passing
│   │   ├── 11.4.2 — Message Queues
│   │   ├── 11.4.3 — Mailboxes and Task Notifications
│   │   ├── 11.4.4 — Event Flags and Event Groups
│   │   ├── 11.4.5 — Stream and Message Buffers
│   │   ├── 11.4.6 — Producer-Consumer Task Architecture
│   │   └── 11.4.7 — Queue Overflow, Timeouts and Backpressure
│   │
│   └── Lesson 11.5 — Task Synchronization and Shared Resource Management
│       ├── 11.5.1 — Race Conditions and Critical Sections
│       ├── 11.5.2 — Binary and Counting Semaphores
│       ├── 11.5.3 — Mutexes and Mutual Exclusion
│       ├── 11.5.4 — Atomic Operations and Memory Barriers
│       ├── 11.5.5 — Deadlocks, Starvation and Lock Ordering
│       ├── 11.5.6 — Priority Inversion and Priority Inheritance
│       └── 11.5.7 — Synchronization Mechanism Selection
│
├── 12. Advanced RTOS Programming and Firmware Architecture
│
│   ├── Lesson 12.1 — RTOS Interrupt Integration
│   │   ├── 12.1.1 — Interrupt Context Versus Task Context
│   │   ├── 12.1.2 — Interrupt-Safe RTOS APIs
│   │   ├── 12.1.3 — Deferred Interrupt Processing
│   │   ├── 12.1.4 — Waking Tasks from Interrupts
│   │   ├── 12.1.5 — RTOS Interrupt Priority Configuration
│   │   └── 12.1.6 — Measuring Interrupt-to-Task Response Latency
│   │
│   ├── Lesson 12.2 — RTOS Timing and Resource Management
│   │   ├── 12.2.1 — Task Delays and Periodic Execution
│   │   ├── 12.2.2 — Software Timers and Timer Service Tasks
│   │   ├── 12.2.3 — Relative and Absolute Scheduling
│   │   ├── 12.2.4 — Tickless Idle and Low-Power Scheduling
│   │   ├── 12.2.5 — RTOS Heap Management
│   │   ├── 12.2.6 — Task Stack Overflow Detection
│   │   └── 12.2.7 — Runtime Statistics and Resource Usage Monitoring
│   │
│   ├── Lesson 12.3 — Bare-Metal and Event-Driven Firmware Architecture
│   │   ├── 12.3.1 — Superloop and Cooperative Execution
│   │   ├── 12.3.2 — Blocking and Nonblocking State Machines
│   │   ├── 12.3.3 — Hierarchical State Machines
│   │   ├── 12.3.4 — Event Queues and Event Dispatch
│   │   ├── 12.3.5 — Deadline-Aware Cooperative Scheduling
│   │   ├── 12.3.6 — Layered Firmware and Module Boundaries
│   │   └── 12.3.7 — Choosing Between Bare-Metal and RTOS Architectures
│   │
│   ├── Lesson 12.4 — Multicore and Concurrent Embedded Processing
│   │   ├── 12.4.1 — Single-Core and Multicore Microcontrollers
│   │   ├── 12.4.2 — Symmetric and Asymmetric Multiprocessing
│   │   ├── 12.4.3 — Task Affinity and Workload Distribution
│   │   ├── 12.4.4 — Inter-Core Communication
│   │   ├── 12.4.5 — Shared Memory and Hardware Spinlocks
│   │   ├── 12.4.6 — Cache Coherency and Memory Ordering
│   │   └── 12.4.7 — Multicore Synchronization and Timing Analysis
│   │
│   └── Lesson 12.5 — Real-Time System Verification
│       ├── 12.5.1 — Measuring Task Execution Times
│       ├── 12.5.2 — Scheduling Timelines and Gantt Charts
│       ├── 12.5.3 — Deadline Miss and Jitter Detection
│       ├── 12.5.4 — RTOS Trace Tools and Runtime Instrumentation
│       ├── 12.5.5 — Identifying Resource Contention
│       ├── 12.5.6 — Stress Testing Under Concurrent Workloads
│       └── 12.5.7 — Validating Real-Time System Requirements
│
├── 13. Embedded Linux and Application Processors
│
│   ├── Lesson 13.1 — Embedded Linux Foundations
│   │   ├── 13.1.1 — Linux Kernel and User Space
│   │   ├── 13.1.2 — Embedded Linux Versus Microcontroller RTOS
│   │   ├── 13.1.3 — Processes, Threads and Virtual Memory
│   │   ├── 13.1.4 — System Calls and Hardware Abstraction
│   │   ├── 13.1.5 — Linux Filesystems and Device Interfaces
│   │   └── 13.1.6 — Selecting an Embedded Linux Architecture
│   │
│   ├── Lesson 13.2 — Embedded Linux Boot Process
│   │   ├── 13.2.1 — Boot ROM and First-Stage Bootloaders
│   │   ├── 13.2.2 — Second-Stage Bootloaders and U-Boot
│   │   ├── 13.2.3 — Bootloader Environment and Boot Media
│   │   ├── 13.2.4 — Linux Kernel Loading
│   │   ├── 13.2.5 — Device Tree Blobs and Hardware Description
│   │   ├── 13.2.6 — Root Filesystem and initramfs
│   │   └── 13.2.7 — Init Process and Userspace Startup
│   │
│   ├── Lesson 13.3 — Building Custom Embedded Linux Systems
│   │   ├── 13.3.1 — Cross-Compilation Toolchains and Sysroots
│   │   ├── 13.3.2 — Kernel Configuration and Compilation
│   │   ├── 13.3.3 — BusyBox and Minimal Userspace
│   │   ├── 13.3.4 — Root Filesystem Construction
│   │   ├── 13.3.5 — Buildroot Build System
│   │   ├── 13.3.6 — Yocto Project, Recipes and Layers
│   │   └── 13.3.7 — Board Support and Reproducible System Images
│   │
│   ├── Lesson 13.4 — Linux Device Drivers and Hardware Interfaces
│   │   ├── 13.4.1 — Kernel Device Model and Driver Binding
│   │   ├── 13.4.2 — Character and Block Device Drivers
│   │   ├── 13.4.3 — Device Tree Nodes and Hardware Resources
│   │   ├── 13.4.4 — Interrupt Handling and Deferred Kernel Work
│   │   ├── 13.4.5 — GPIO, I2C and SPI Driver Subsystems
│   │   ├── 13.4.6 — sysfs, ioctl and Userspace Hardware Access
│   │   └── 13.4.7 — Kernel Module Integration and Driver Debugging
│   │
│   └── Lesson 13.5 — Embedded Linux Application Development
│       ├── 13.5.1 — POSIX Threads and Process Communication
│       ├── 13.5.2 — Timers, File Descriptors and Event Polling
│       ├── 13.5.3 — Hardware-Oriented Application Services
│       ├── 13.5.4 — Service Startup and Supervision with systemd
│       ├── 13.5.5 — Linux Scheduling and PREEMPT_RT
│       ├── 13.5.6 — Persistent Storage and Read-Only Root Filesystems
│       └── 13.5.7 — Embedded Linux Diagnostics and Deployment
│
├── 14. Embedded Performance, Power and Signal Processing
│
│   ├── Lesson 14.1 — Embedded Performance Engineering
│   │   ├── 14.1.1 — Latency, Throughput and Execution Time
│   │   ├── 14.1.2 — CPU Utilization and Processing Budgets
│   │   ├── 14.1.3 — Cycle Counters and Hardware Performance Measurement
│   │   ├── 14.1.4 — Memory Access Latency and Cache Behavior
│   │   ├── 14.1.5 — Compiler Optimization and Code Size
│   │   ├── 14.1.6 — Algorithm and Data Structure Selection
│   │   └── 14.1.7 — Benchmarking Firmware Performance
│   │
│   ├── Lesson 14.2 — Memory and Computational Optimization
│   │   ├── 14.2.1 — Flash and RAM Usage Analysis
│   │   ├── 14.2.2 — Linker Map Files and Symbol Size Inspection
│   │   ├── 14.2.3 — Fixed-Point Arithmetic
│   │   ├── 14.2.4 — Scaling, Saturation and Numerical Precision
│   │   ├── 14.2.5 — Lookup Tables and Precomputation
│   │   ├── 14.2.6 — Buffer Reuse and Zero-Copy Processing
│   │   └── 14.2.7 — Hardware Accelerators and SIMD Operations
│   │
│   ├── Lesson 14.3 — Embedded Digital Signal Processing
│   │   ├── 14.3.1 — Discrete-Time Signals and Sampling
│   │   ├── 14.3.2 — FIR and IIR Digital Filters
│   │   ├── 14.3.3 — Moving-Average and Median Filters
│   │   ├── 14.3.4 — Frequency-Domain Analysis and FFT
│   │   ├── 14.3.5 — Fixed-Point DSP and Numerical Error
│   │   ├── 14.3.6 — Block Processing and Streaming Signal Pipelines
│   │   └── 14.3.7 — DSP Libraries and Real-Time Signal Analysis
│   │
│   ├── Lesson 14.4 — Low-Power Embedded Hardware and Firmware
│   │   ├── 14.4.1 — Dynamic and Static Power Consumption
│   │   ├── 14.4.2 — Active, Sleep and Deep-Sleep Modes
│   │   ├── 14.4.3 — Clock Gating and Peripheral Power Control
│   │   ├── 14.4.4 — Wake-Up Sources and Wake-Up Latency
│   │   ├── 14.4.5 — Dynamic Voltage and Frequency Scaling
│   │   ├── 14.4.6 — Low-Power Communication and Duty Cycling
│   │   └── 14.4.7 — Energy-Aware Firmware Scheduling
│   │
│   └── Lesson 14.5 — Battery, Thermal and Power Budget Engineering
│       ├── 14.5.1 — Battery Capacity and Discharge Characteristics
│       ├── 14.5.2 — Average Current and Energy Budget Calculation
│       ├── 14.5.3 — Battery Runtime Estimation
│       ├── 14.5.4 — Measuring Current Across Operating States
│       ├── 14.5.5 — Power Sequencing and Brownout Prevention
│       ├── 14.5.6 — Heat Generation, Thermal Resistance and Cooling
│       └── 14.5.7 — Validating Thermal and Power Requirements
│
├── 15. Connected Embedded Systems and Edge Intelligence
│
│   ├── Lesson 15.1 — Embedded Networking Fundamentals
│   │   ├── 15.1.1 — Network Layers and Protocol Stacks
│   │   ├── 15.1.2 — Ethernet and MAC Addressing
│   │   ├── 15.1.3 — IPv4, IPv6 and Network Addressing
│   │   ├── 15.1.4 — TCP, UDP and Network Sockets
│   │   ├── 15.1.5 — DHCP, DNS and Network Time Synchronization
│   │   ├── 15.1.6 — Lightweight TCP/IP Stacks
│   │   └── 15.1.7 — Network Buffers and Embedded Networking Constraints
│   │
│   ├── Lesson 15.2 — Wireless Embedded Communication
│   │   ├── 15.2.1 — Radio Communication and Frequency Bands
│   │   ├── 15.2.2 — Wi-Fi Connectivity
│   │   ├── 15.2.3 — Bluetooth and Bluetooth Low Energy
│   │   ├── 15.2.4 — IEEE 802.15.4, Zigbee and Thread
│   │   ├── 15.2.5 — LoRa, LoRaWAN and Cellular IoT
│   │   ├── 15.2.6 — Wireless Module and Antenna Integration
│   │   └── 15.2.7 — Connectivity, Range, Energy and Data Rate Trade-Offs
│   │
│   ├── Lesson 15.3 — Embedded Application Communication
│   │   ├── 15.3.1 — Client-Server and Publish-Subscribe Models
│   │   ├── 15.3.2 — MQTT Telemetry and Device Commands
│   │   ├── 15.3.3 — CoAP and Constrained Device Communication
│   │   ├── 15.3.4 — HTTP-Based Device APIs
│   │   ├── 15.3.5 — JSON, CBOR and Binary Message Formats
│   │   ├── 15.3.6 — Connection Recovery and Offline Buffering
│   │   └── 15.3.7 — Integrating Embedded Devices with Gateway Services
│   │
│   ├── Lesson 15.4 — Embedded Machine Learning and TinyML
│   │   ├── 15.4.1 — Machine Learning and Embedded Inference
│   │   ├── 15.4.2 — Sensor Data Collection and Feature Extraction
│   │   ├── 15.4.3 — Classification, Regression and Anomaly Detection
│   │   ├── 15.4.4 — Model Training and Target Deployment
│   │   ├── 15.4.5 — Quantization and Lightweight Neural Networks
│   │   ├── 15.4.6 — Microcontroller Machine Learning Runtimes
│   │   ├── 15.4.7 — Inference Memory, Latency and Energy Budgets
│   │   └── 15.4.8 — Validating On-Device Inference Accuracy
│   │
│   └── Lesson 15.5 — Distributed Embedded System Architecture
│       ├── 15.5.1 — Multiple Controllers and Distributed Device Nodes
│       ├── 15.5.2 — Sensor, Processing and Actuator Node Separation
│       ├── 15.5.3 — Communication State Machines
│       ├── 15.5.4 — Clock Synchronization and Distributed Timing
│       ├── 15.5.5 — Message Sequencing, Integrity and Deduplication
│       ├── 15.5.6 — Distributed Fault Detection and Heartbeats
│       ├── 15.5.7 — Autonomous Local Control During Network Failures
│       └── 15.5.8 — Multi-Node System Integration and Verification
│
├── 16. Embedded Security, Functional Safety and Reliability
│
│   ├── Lesson 16.1 — Secure Embedded System Architecture
│   │   ├── 16.1.1 — Embedded Security Assets and Trust Boundaries
│   │   ├── 16.1.2 — Confidentiality, Integrity and Availability
│   │   ├── 16.1.3 — Threat Modeling and Risk Assessment
│   │   ├── 16.1.4 — Cryptographic Hashes and Message Authentication
│   │   ├── 16.1.5 — Symmetric and Asymmetric Cryptography
│   │   ├── 16.1.6 — Hardware Root of Trust and Secure Boot
│   │   ├── 16.1.7 — Secure Elements and Device Identity
│   │   └── 16.1.8 — Key Management and Secure Communication
│   │
│   ├── Lesson 16.2 — Memory Protection and Secure Firmware
│   │   ├── 16.2.1 — Processor Privilege Levels
│   │   ├── 16.2.2 — Memory Protection Units
│   │   ├── 16.2.3 — Memory Management Units
│   │   ├── 16.2.4 — Task Isolation and Permission Boundaries
│   │   ├── 16.2.5 — ARM TrustZone and Secure Execution Environments
│   │   ├── 16.2.6 — Bounds Checking and Memory Corruption Prevention
│   │   ├── 16.2.7 — Secure Coding and Defensive Input Validation
│   │   └── 16.2.8 — Production Debug Access and Security Configuration
│   │
│   ├── Lesson 16.3 — Fault Detection and Reliable Embedded Operation
│   │   ├── 16.3.1 — Hardware and Software Failure Modes
│   │   ├── 16.3.2 — Watchdog Timers and Supervision
│   │   ├── 16.3.3 — Brownout Detection and Reset Recovery
│   │   ├── 16.3.4 — Processor Faults and Exception Handlers
│   │   ├── 16.3.5 — Memory Error Detection and Error-Correcting Codes
│   │   ├── 16.3.6 — Redundancy and Fault-Tolerant Architectures
│   │   ├── 16.3.7 — Degraded Operation and Fail-Safe States
│   │   └── 16.3.8 — Persistent Fault Reporting and Crash Diagnostics
│   │
│   ├── Lesson 16.4 — Functional Safety Engineering
│   │   ├── 16.4.1 — Functional Safety and System Hazards
│   │   ├── 16.4.2 — Hazard Analysis and Risk Assessment
│   │   ├── 16.4.3 — Safety Goals and Safety Requirements
│   │   ├── 16.4.4 — Failure Modes and Effects Analysis
│   │   ├── 16.4.5 — Fault Tree Analysis
│   │   ├── 16.4.6 — Safety Mechanisms and Independent Protection
│   │   ├── 16.4.7 — IEC 61508, ISO 26262 and Domain-Specific Safety Concepts
│   │   └── 16.4.8 — Safety Validation, Traceability and Certification Boundaries
│   │
│   └── Lesson 16.5 — Secure Firmware Updates and Lifecycle Management
│       ├── 16.5.1 — Firmware Versioning and Compatibility
│       ├── 16.5.2 — Bootloader-Based Firmware Updates
│       ├── 16.5.3 — Over-the-Air and Local Update Mechanisms
│       ├── 16.5.4 — Signed Firmware Images and Integrity Verification
│       ├── 16.5.5 — Dual-Bank and A/B Update Architectures
│       ├── 16.5.6 — Update Rollback and Anti-Rollback Policies
│       ├── 16.5.7 — Interrupted Update Recovery
│       └── 16.5.8 — Vulnerability Management and Secure Device Retirement
│
├── 17. Embedded Product Design, Testing and Manufacturing
│
│   ├── Lesson 17.1 — Schematic and PCB Design Fundamentals
│   │   ├── 17.1.1 — Circuit Design Requirements and Component Selection
│   │   ├── 17.1.2 — Schematic Capture and Electrical Rules Checking
│   │   ├── 17.1.3 — PCB Layers, Traces, Pads and Vias
│   │   ├── 17.1.4 — Component Placement and Routing
│   │   ├── 17.1.5 — Ground Planes and Return Current Paths
│   │   ├── 17.1.6 — Power Distribution and Decoupling Layout
│   │   ├── 17.1.7 — Design Rules and Manufacturing Files
│   │   └── 17.1.8 — PCB Design Review and Prototype Preparation
│   │
│   ├── Lesson 17.2 — Signal Integrity, EMC and Hardware Integration
│   │   ├── 17.2.1 — Signal Propagation and Transmission Line Effects
│   │   ├── 17.2.2 — Impedance Matching and Termination
│   │   ├── 17.2.3 — Reflections, Ringing and Crosstalk
│   │   ├── 17.2.4 — Electromagnetic Interference and Compatibility
│   │   ├── 17.2.5 — Grounding, Shielding and Filtering
│   │   ├── 17.2.6 — ESD and Electrical Transient Protection
│   │   ├── 17.2.7 — Connectors, Enclosures and Mechanical Constraints
│   │   └── 17.2.8 — Environmental and EMC Pre-Compliance Testing
│   │
│   ├── Lesson 17.3 — Embedded Software Testing and Verification
│   │   ├── 17.3.1 — Requirements-Based Test Design
│   │   ├── 17.3.2 — Unit Testing Embedded C and C++
│   │   ├── 17.3.3 — Hardware Abstraction and Mock Interfaces
│   │   ├── 17.3.4 — Integration and Interface Testing
│   │   ├── 17.3.5 — Software-in-the-Loop Testing
│   │   ├── 17.3.6 — Hardware-in-the-Loop Testing
│   │   ├── 17.3.7 — Fault Injection in Controlled Test Environments
│   │   ├── 17.3.8 — Static Analysis and Coding Standards
│   │   └── 17.3.9 — Coverage Measurement and Regression Testing
│   │
│   ├── Lesson 17.4 — Hardware Bring-Up and Production Testing
│   │   ├── 17.4.1 — Prototype Inspection and Power-Off Verification
│   │   ├── 17.4.2 — Power Rail, Clock and Reset Verification
│   │   ├── 17.4.3 — Initial Firmware and Peripheral Bring-Up
│   │   ├── 17.4.4 — Board-Level Interface and Functional Tests
│   │   ├── 17.4.5 — Design for Testability and Test Points
│   │   ├── 17.4.6 — Boundary Scan and Automated Test Fixtures
│   │   ├── 17.4.7 — Factory Programming and Device Provisioning
│   │   └── 17.4.8 — Production Calibration and End-of-Line Testing
│   │
│   └── Lesson 17.5 — Professional Embedded Engineering Workflows
│       ├── 17.5.1 — Hardware-Software Co-Design
│       ├── 17.5.2 — Interface Control Documents
│       ├── 17.5.3 — Source Control and Firmware Version Management
│       ├── 17.5.4 — Automated Builds and Embedded CI/CD
│       ├── 17.5.5 — Software Bill of Materials and Dependency Tracking
│       ├── 17.5.6 — Technical Reviews and Requirements Traceability
│       ├── 17.5.7 — Component Availability and Hardware Revision Management
│       └── 17.5.8 — Release Qualification and Field Maintenance
│
└── 18. Practical Embedded Systems Engineering Projects
    │
    ├── Lesson 18.1 — Bare-Metal Environmental Monitoring Device
    │   ├── 18.1.1 — Defining Device Requirements
    │   ├── 18.1.2 — Selecting Microcontroller and Sensor Components
    │   ├── 18.1.3 — Configuring GPIO and Peripheral Interfaces
    │   ├── 18.1.4 — Implementing Timer-Based Sensor Acquisition
    │   ├── 18.1.5 — Building a Nonblocking Firmware State Machine
    │   ├── 18.1.6 — Filtering, Calibration and Measurement Display
    │   ├── 18.1.7 — Persistent Configuration and Error Handling
    │   └── 18.1.8 — Testing Accuracy, Timing and Power Consumption
    │
    ├── Lesson 18.2 — Real-Time Multisensor Data Acquisition System
    │   ├── 18.2.1 — Defining Sampling and Timing Requirements
    │   ├── 18.2.2 — Selecting Sensors and Analog Interfaces
    │   ├── 18.2.3 — Configuring ADCs, Timers and DMA
    │   ├── 18.2.4 — Designing RTOS Tasks and Task Priorities
    │   ├── 18.2.5 — Implementing Queues and Buffer Management
    │   ├── 18.2.6 — Real-Time Filtering and Data Processing
    │   ├── 18.2.7 — Detecting Buffer Overflow and Missed Deadlines
    │   └── 18.2.8 — Validating Acquisition Throughput and Determinism
    │
    ├── Lesson 18.3 — Closed-Loop Motor Control System
    │   ├── 18.3.1 — Defining Low-Voltage Motor Control Requirements
    │   ├── 18.3.2 — Selecting Motor Drivers and Feedback Sensors
    │   ├── 18.3.3 — Configuring PWM and Encoder Interfaces
    │   ├── 18.3.4 — Computing Position and Rotational Speed
    │   ├── 18.3.5 — Implementing a Discrete-Time PID Controller
    │   ├── 18.3.6 — Designing Operating Limits and Fault States
    │   ├── 18.3.7 — Controller Tuning in a Controlled Test Environment
    │   └── 18.3.8 — Measuring Stability and Control Response
    │
    ├── Lesson 18.4 — Embedded Linux-Based Industrial Gateway
    │   ├── 18.4.1 — Gateway Requirements and Hardware Selection
    │   ├── 18.4.2 — Preparing an Embedded Linux System Image
    │   ├── 18.4.3 — Integrating Serial and Industrial Communication Interfaces
    │   ├── 18.4.4 — Implementing Data Acquisition Services
    │   ├── 18.4.5 — Protocol Translation and Local Data Buffering
    │   ├── 18.4.6 — Secure Telemetry Communication
    │   ├── 18.4.7 — Service Supervision and Automatic Recovery
    │   └── 18.4.8 — Testing Connectivity, Resource Usage and Reliability
    │
    └── Lesson 18.5 — End-to-End Embedded Product Development Capstone
        ├── 18.5.1 — Defining Functional and Nonfunctional Requirements
        ├── 18.5.2 — Selecting Processor Architecture and Hardware Components
        ├── 18.5.3 — Designing Hardware and Power Architecture
        ├── 18.5.4 — Designing Modular Firmware and Peripheral Drivers
        ├── 18.5.5 — Integrating Real-Time Processing and Communication
        ├── 18.5.6 — Implementing Device Security and Fault Protection
        ├── 18.5.7 — Building Automated Hardware and Software Tests
        ├── 18.5.8 — Optimizing Memory, Timing and Power Consumption
        ├── 18.5.9 — Preparing Firmware Release and Production Deployment
        └── 18.5.10 — Documenting and Maintaining the Embedded Product
```

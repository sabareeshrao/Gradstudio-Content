# Raspberry Pi — Syllabus

**AST-style hierarchical knowledge tree | Beginner → Advanced**

- **Category:** Hardware & Advanced Computing
- **Sections:** 14
- **Lessons:** 70
- **Sublessons:** 454
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.
- Treat Raspberry Pi as an independent curriculum covering single-board computing, operating system setup, Linux, networking, Python, electronics, GPIO, sensors, actuators, hardware communication, IoT, multimedia, edge AI, production deployment and practical embedded projects.

## Complete syllabus tree

```text
Raspberry Pi
│
├── 01. Raspberry Pi and Single-Board Computing
│
│   ├── Lesson 1.1 — Introduction to Raspberry Pi
│   │   ├── 1.1.1 — What Is Raspberry Pi?
│   │   ├── 1.1.2 — Single-Board Computer Architecture
│   │   ├── 1.1.3 — Raspberry Pi Versus Desktop Computers
│   │   ├── 1.1.4 — Raspberry Pi Versus Microcontrollers
│   │   ├── 1.1.5 — General-Purpose and Embedded Computing
│   │   └── 1.1.6 — Raspberry Pi Applications and Use Cases
│   │
│   ├── Lesson 1.2 — Raspberry Pi Hardware Families
│   │   ├── 1.2.1 — Raspberry Pi Model B Family
│   │   ├── 1.2.2 — Raspberry Pi Zero Family
│   │   ├── 1.2.3 — Raspberry Pi Compute Modules
│   │   ├── 1.2.4 — Raspberry Pi Keyboard Computers
│   │   ├── 1.2.5 — Raspberry Pi Pico and Microcontroller Differences
│   │   └── 1.2.6 — Selecting a Board Based on Project Requirements
│   │
│   ├── Lesson 1.3 — Raspberry Pi Hardware Architecture
│   │   ├── 1.3.1 — System-on-Chip Architecture
│   │   ├── 1.3.2 — ARM Processor and CPU Cores
│   │   ├── 1.3.3 — GPU and Multimedia Processing
│   │   ├── 1.3.4 — RAM and Shared Memory Architecture
│   │   ├── 1.3.5 — Storage and Peripheral Controllers
│   │   └── 1.3.6 — Input, Output and Internal Data Flow
│   │
│   ├── Lesson 1.4 — Physical Ports and Connectors
│   │   ├── 1.4.1 — Power Input Connectors
│   │   ├── 1.4.2 — USB Interfaces and Peripheral Connections
│   │   ├── 1.4.3 — HDMI and Display Interfaces
│   │   ├── 1.4.4 — Ethernet and Wireless Connectivity
│   │   ├── 1.4.5 — Camera and Display Ribbon Interfaces
│   │   ├── 1.4.6 — GPIO Header and Expansion Boards
│   │   └── 1.4.7 — Model-Specific PCIe and Expansion Interfaces
│   │
│   └── Lesson 1.5 — Power, Storage and Hardware Preparation
│       ├── 1.5.1 — Power Supply Requirements and USB Power
│       ├── 1.5.2 — Undervoltage and Power Stability
│       ├── 1.5.3 — MicroSD Cards and Storage Performance
│       ├── 1.5.4 — USB and NVMe Storage Options
│       ├── 1.5.5 — Thermal Management and Cooling
│       └── 1.5.6 — Safe Hardware Assembly and Handling
│
├── 02. Raspberry Pi Operating System and Initial Setup
│
│   ├── Lesson 2.1 — Operating System Installation
│   │   ├── 2.1.1 — Operating Systems for Raspberry Pi
│   │   ├── 2.1.2 — Raspberry Pi OS and Debian Foundations
│   │   ├── 2.1.3 — Desktop and Lite Operating System Editions
│   │   ├── 2.1.4 — Operating System Images and Raspberry Pi Imager
│   │   ├── 2.1.5 — Advanced Installation Configuration
│   │   └── 2.1.6 — Writing and Verifying Boot Media
│   │
│   ├── Lesson 2.2 — Raspberry Pi Boot Process
│   │   ├── 2.2.1 — Boot Media and Firmware
│   │   ├── 2.2.2 — Bootloader Responsibilities
│   │   ├── 2.2.3 — Kernel and Device Tree Loading
│   │   ├── 2.2.4 — Root Filesystem Initialization
│   │   ├── 2.2.5 — Operating System Startup
│   │   └── 2.2.6 — Boot Diagnostics and Recovery Media
│   │
│   ├── Lesson 2.3 — Initial System Configuration
│   │   ├── 2.3.1 — First Boot and User Account Setup
│   │   ├── 2.3.2 — Hostname and Localization
│   │   ├── 2.3.3 — Keyboard, Time Zone and Regional Settings
│   │   ├── 2.3.4 — Network Connectivity Configuration
│   │   ├── 2.3.5 — System Configuration with raspi-config
│   │   └── 2.3.6 — Software Updates and System Verification
│   │
│   ├── Lesson 2.4 — Headless Raspberry Pi Setup
│   │   ├── 2.4.1 — Desktop Versus Headless Operation
│   │   ├── 2.4.2 — Preconfiguring Network and User Settings
│   │   ├── 2.4.3 — Enabling SSH Access
│   │   ├── 2.4.4 — Discovering the Raspberry Pi on a Network
│   │   ├── 2.4.5 — Connecting from Another Computer
│   │   └── 2.4.6 — Troubleshooting Headless Connectivity
│   │
│   └── Lesson 2.5 — System Configuration and Hardware Interfaces
│       ├── 2.5.1 — Raspberry Pi Boot Configuration Files
│       ├── 2.5.2 — Kernel Command-Line Parameters
│       ├── 2.5.3 — Device Tree Overlays
│       ├── 2.5.4 — Enabling I2C, SPI and UART Interfaces
│       ├── 2.5.5 — Display and Peripheral Configuration
│       └── 2.5.6 — Configuration Backup and Recovery
│
├── 03. Linux Essentials for Raspberry Pi
│
│   ├── Lesson 3.1 — Linux and Terminal Fundamentals
│   │   ├── 3.1.1 — Linux Kernel and User Space
│   │   ├── 3.1.2 — Terminal and Shell Interaction
│   │   ├── 3.1.3 — Commands, Arguments and Options
│   │   ├── 3.1.4 — Command History and Completion
│   │   ├── 3.1.5 — Manual Pages and Command Documentation
│   │   └── 3.1.6 — Exit Status and Command Errors
│   │
│   ├── Lesson 3.2 — Filesystem and File Operations
│   │   ├── 3.2.1 — Linux Directory Hierarchy
│   │   ├── 3.2.2 — Absolute and Relative Paths
│   │   ├── 3.2.3 — Directory Navigation and File Listing
│   │   ├── 3.2.4 — Creating, Copying and Moving Files
│   │   ├── 3.2.5 — Reading and Editing Configuration Files
│   │   └── 3.2.6 — Searching Files and Processing Text
│   │
│   ├── Lesson 3.3 — Users, Permissions and Software Management
│   │   ├── 3.3.1 — Linux Users and Groups
│   │   ├── 3.3.2 — File Ownership and Permissions
│   │   ├── 3.3.3 — Administrative Commands with sudo
│   │   ├── 3.3.4 — APT Package Management
│   │   ├── 3.3.5 — Installing and Removing Software
│   │   └── 3.3.6 — Package Updates and Dependency Management
│   │
│   ├── Lesson 3.4 — Processes, Services and Automation
│   │   ├── 3.4.1 — Running Programs and Processes
│   │   ├── 3.4.2 — Monitoring Processes with ps and top
│   │   ├── 3.4.3 — Background Processes and Signals
│   │   ├── 3.4.4 — Managing Services with systemctl
│   │   ├── 3.4.5 — Scheduling Tasks with Cron and systemd Timers
│   │   └── 3.4.6 — Basic Bash Scripts for Automation
│   │
│   └── Lesson 3.5 — System Monitoring and Maintenance
│       ├── 3.5.1 — Inspecting CPU and Memory Utilization
│       ├── 3.5.2 — Monitoring Storage Capacity
│       ├── 3.5.3 — Measuring Temperature and Throttling
│       ├── 3.5.4 — Reading System Logs and Kernel Messages
│       ├── 3.5.5 — Safe Shutdown and Reboot
│       └── 3.5.6 — Diagnosing Common Raspberry Pi System Problems
│
├── 04. Networking and Remote Administration
│
│   ├── Lesson 4.1 — Networking Fundamentals
│   │   ├── 4.1.1 — Local Area Networks and Internet Connectivity
│   │   ├── 4.1.2 — MAC Addresses and IP Addresses
│   │   ├── 4.1.3 — Subnets and Default Gateways
│   │   ├── 4.1.4 — DHCP and Static IP Configuration
│   │   ├── 4.1.5 — DNS and Multicast DNS
│   │   └── 4.1.6 — TCP, UDP and Network Ports
│   │
│   ├── Lesson 4.2 — Raspberry Pi Network Configuration
│   │   ├── 4.2.1 — Ethernet Network Setup
│   │   ├── 4.2.2 — Wi-Fi Network Setup
│   │   ├── 4.2.3 — Network Interface Inspection
│   │   ├── 4.2.4 — NetworkManager and nmcli
│   │   ├── 4.2.5 — DHCP Reservations and Persistent Addresses
│   │   └── 4.2.6 — Network Connectivity Troubleshooting
│   │
│   ├── Lesson 4.3 — Secure Remote Access
│   │   ├── 4.3.1 — SSH Client and Server Architecture
│   │   ├── 4.3.2 — Remote Terminal Sessions
│   │   ├── 4.3.3 — SSH Key-Based Authentication
│   │   ├── 4.3.4 — SSH Host Key Verification
│   │   ├── 4.3.5 — Secure File Transfers with SCP and SFTP
│   │   └── 4.3.6 — Remote File Synchronization with rsync
│   │
│   ├── Lesson 4.4 — Remote Desktop and Development Workflows
│   │   ├── 4.4.1 — Remote Graphical Desktop Concepts
│   │   ├── 4.4.2 — VNC and Remote Desktop Compatibility
│   │   ├── 4.4.3 — Remote Editing over SSH
│   │   ├── 4.4.4 — Remote Development with Visual Studio Code
│   │   ├── 4.4.5 — Persistent Terminal Sessions with tmux
│   │   └── 4.4.6 — Managing Remote Project Files
│   │
│   └── Lesson 4.5 — Network Services and Secure Connectivity
│       ├── 4.5.1 — Client-Server Communication
│       ├── 4.5.2 — Hosting a Local HTTP Service
│       ├── 4.5.3 — Service Discovery on Local Networks
│       ├── 4.5.4 — Network Firewalls and Access Rules
│       ├── 4.5.5 — Secure Remote Connectivity with VPNs
│       └── 4.5.6 — Network Service Verification and Diagnostics
│
├── 05. Python Programming for Raspberry Pi
│
│   ├── Lesson 5.1 — Python Programming Foundations
│   │   ├── 5.1.1 — Python Interpreter and Script Execution
│   │   ├── 5.1.2 — Variables and Data Types
│   │   ├── 5.1.3 — Numeric and Logical Operators
│   │   ├── 5.1.4 — Conditional Statements
│   │   ├── 5.1.5 — Loops and Iteration
│   │   └── 5.1.6 — Functions and Return Values
│   │
│   ├── Lesson 5.2 — Python Data Structures and File Handling
│   │   ├── 5.2.1 — Lists and Tuples
│   │   ├── 5.2.2 — Dictionaries and Sets
│   │   ├── 5.2.3 — String Manipulation
│   │   ├── 5.2.4 — Reading and Writing Text Files
│   │   ├── 5.2.5 — CSV and JSON Data Processing
│   │   └── 5.2.6 — Handling Exceptions and Invalid Data
│   │
│   ├── Lesson 5.3 — Python Packages and Project Environments
│   │   ├── 5.3.1 — Python Modules and Imports
│   │   ├── 5.3.2 — Standard Library and Third-Party Packages
│   │   ├── 5.3.3 — Creating Virtual Environments
│   │   ├── 5.3.4 — Installing Dependencies with pip
│   │   ├── 5.3.5 — System Packages and Externally Managed Python
│   │   └── 5.3.6 — Project Organization and Dependency Reproducibility
│   │
│   ├── Lesson 5.4 — Event-Driven and Concurrent Python Programming
│   │   ├── 5.4.1 — Sequential and Event-Driven Execution
│   │   ├── 5.4.2 — Callback Functions
│   │   ├── 5.4.3 — Time Delays and Nonblocking Timing
│   │   ├── 5.4.4 — Threads and Background Tasks
│   │   ├── 5.4.5 — Thread-Safe Queues and Shared Resources
│   │   └── 5.4.6 — Asynchronous Programming Fundamentals
│   │
│   └── Lesson 5.5 — Reliable Hardware-Oriented Python Programs
│       ├── 5.5.1 — Separating Hardware Access from Application Logic
│       ├── 5.5.2 — Reusable Classes and Device Abstractions
│       ├── 5.5.3 — Configuration and Runtime Parameters
│       ├── 5.5.4 — Logging and Diagnostic Output
│       ├── 5.5.5 — Exception Handling and Hardware Resource Cleanup
│       └── 5.5.6 — Testing Device Logic Without Physical Hardware
│
├── 06. Electronics and Digital Circuit Foundations
│
│   ├── Lesson 6.1 — Basic Electrical Concepts
│   │   ├── 6.1.1 — Electric Charge and Electrical Current
│   │   ├── 6.1.2 — Voltage and Potential Difference
│   │   ├── 6.1.3 — Electrical Resistance
│   │   ├── 6.1.4 — Ohm's Law
│   │   ├── 6.1.5 — Electrical Power and Energy
│   │   └── 6.1.6 — Ground and Common Voltage References
│   │
│   ├── Lesson 6.2 — Electronic Components and Circuits
│   │   ├── 6.2.1 — Resistors and Resistance Values
│   │   ├── 6.2.2 — Series and Parallel Circuits
│   │   ├── 6.2.3 — Capacitors and Charge Storage
│   │   ├── 6.2.4 — Diodes and Current Direction
│   │   ├── 6.2.5 — LEDs and Current-Limiting Resistors
│   │   └── 6.2.6 — Transistors and MOSFETs as Electronic Switches
│   │
│   ├── Lesson 6.3 — Digital and Analog Electrical Signals
│   │   ├── 6.3.1 — Continuous and Discrete Signals
│   │   ├── 6.3.2 — Digital HIGH and LOW States
│   │   ├── 6.3.3 — Logic Voltage Levels and Thresholds
│   │   ├── 6.3.4 — Floating Inputs
│   │   ├── 6.3.5 — Pull-Up and Pull-Down Resistors
│   │   └── 6.3.6 — Signal Noise and Electrical Interference
│   │
│   ├── Lesson 6.4 — Circuit Prototyping and Measurement
│   │   ├── 6.4.1 — Reading Circuit Symbols and Schematics
│   │   ├── 6.4.2 — Breadboard Internal Connections
│   │   ├── 6.4.3 — Jumper Wires and Component Placement
│   │   ├── 6.4.4 — Measuring Voltage with a Multimeter
│   │   ├── 6.4.5 — Measuring Resistance and Continuity
│   │   └── 6.4.6 — Diagnosing Open Circuits and Short Circuits
│   │
│   └── Lesson 6.5 — Electrical Safety and Interfacing
│       ├── 6.5.1 — Raspberry Pi GPIO Voltage and Current Limits
│       ├── 6.5.2 — Power Pins Versus Signal Pins
│       ├── 6.5.3 — 3.3V and 5V Logic Compatibility
│       ├── 6.5.4 — Voltage Dividers and Logic-Level Shifters
│       ├── 6.5.5 — External Low-Voltage Power Supplies and Common Ground
│       ├── 6.5.6 — Component Protection and Electrostatic Discharge
│       └── 6.5.7 — Safe Wiring and Power-Off Connection Procedures
│
├── 07. GPIO Programming and Digital Input/Output
│
│   ├── Lesson 7.1 — GPIO Architecture and Pin Numbering
│   │   ├── 7.1.1 — General-Purpose Input/Output
│   │   ├── 7.1.2 — Physical GPIO Header Layout
│   │   ├── 7.1.3 — Physical Pin and BCM Numbering
│   │   ├── 7.1.4 — Input, Output and Alternate Pin Functions
│   │   ├── 7.1.5 — Pin Multiplexing and Peripheral Assignments
│   │   └── 7.1.6 — Reading Model-Specific GPIO Pinout Diagrams
│   │
│   ├── Lesson 7.2 — GPIO Software Interfaces
│   │   ├── 7.2.1 — Linux GPIO Device Interfaces
│   │   ├── 7.2.2 — GPIO Character Devices and gpiochip
│   │   ├── 7.2.3 — GPIO Zero and Device Abstractions
│   │   ├── 7.2.4 — GPIO Backends and Pin Factories
│   │   ├── 7.2.5 — GPIO Line Access with libgpiod
│   │   └── 7.2.6 — Compatibility with Legacy GPIO Libraries
│   │
│   ├── Lesson 7.3 — Digital Output Programming
│   │   ├── 7.3.1 — Configuring GPIO Output Pins
│   │   ├── 7.3.2 — Setting HIGH and LOW Output States
│   │   ├── 7.3.3 — Connecting and Controlling an LED
│   │   ├── 7.3.4 — Implementing LED Blinking
│   │   ├── 7.3.5 — Controlling Multiple Output Pins
│   │   └── 7.3.6 — Output Initialization and Safe Shutdown States
│   │
│   ├── Lesson 7.4 — Digital Input Programming
│   │   ├── 7.4.1 — Configuring GPIO Input Pins
│   │   ├── 7.4.2 — Reading a Push Button
│   │   ├── 7.4.3 — Active-HIGH and Active-LOW Inputs
│   │   ├── 7.4.4 — Internal and External Pull Resistors
│   │   ├── 7.4.5 — Mechanical Contact Bounce
│   │   └── 7.4.6 — Hardware and Software Debouncing
│   │
│   └── Lesson 7.5 — GPIO Events and Timing
│       ├── 7.5.1 — Polling-Based Input Detection
│       ├── 7.5.2 — Rising and Falling Signal Edges
│       ├── 7.5.3 — Edge Detection and Callback Functions
│       ├── 7.5.4 — Event Queues and Input State Management
│       ├── 7.5.5 — GPIO Timing and Linux Scheduling Limitations
│       └── 7.5.6 — Building a Button-Controlled Output System
│
├── 08. Sensors, Analog Signals and Data Acquisition
│
│   ├── Lesson 8.1 — Sensor Fundamentals
│   │   ├── 8.1.1 — Physical Quantities and Sensor Transduction
│   │   ├── 8.1.2 — Digital and Analog Sensor Outputs
│   │   ├── 8.1.3 — Sensor Range and Resolution
│   │   ├── 8.1.4 — Accuracy, Precision and Sensitivity
│   │   ├── 8.1.5 — Sensor Response Time and Sampling Rate
│   │   └── 8.1.6 — Reading Sensor Datasheets and Specifications
│   │
│   ├── Lesson 8.2 — Analog-to-Digital Conversion
│   │   ├── 8.2.1 — Analog Voltage Measurement
│   │   ├── 8.2.2 — External ADC Requirements on Raspberry Pi SBCs
│   │   ├── 8.2.3 — ADC Resolution and Quantization
│   │   ├── 8.2.4 — Reference Voltage and Digital Code Conversion
│   │   ├── 8.2.5 — Interfacing an External ADC
│   │   └── 8.2.6 — ADC Sampling and Measurement Error
│   │
│   ├── Lesson 8.3 — Environmental Sensor Interfacing
│   │   ├── 8.3.1 — Temperature Measurement
│   │   ├── 8.3.2 — Humidity Measurement
│   │   ├── 8.3.3 — Atmospheric Pressure Measurement
│   │   ├── 8.3.4 — Ambient Light and Photoresistors
│   │   ├── 8.3.5 — Reading Digital Environmental Sensor Modules
│   │   └── 8.3.6 — Sensor Units and Measurement Conversion
│   │
│   ├── Lesson 8.4 — Motion, Distance and Position Sensors
│   │   ├── 8.4.1 — Passive Infrared Motion Detection
│   │   ├── 8.4.2 — Ultrasonic Distance Measurement
│   │   ├── 8.4.3 — Infrared and Time-of-Flight Distance Sensing
│   │   ├── 8.4.4 — Accelerometers and Gyroscopes
│   │   ├── 8.4.5 — Magnetometers and Orientation Measurements
│   │   ├── 8.4.6 — Rotary Encoders and Position Feedback
│   │   └── 8.4.7 — Sensor Coordinate Systems and Measurement Limitations
│   │
│   └── Lesson 8.5 — Sensor Calibration and Data Processing
│       ├── 8.5.1 — Calibration and Reference Measurements
│       ├── 8.5.2 — Offset and Scale Correction
│       ├── 8.5.3 — Periodic Sensor Sampling
│       ├── 8.5.4 — Moving-Average and Median Filtering
│       ├── 8.5.5 — Detecting Invalid Readings and Outliers
│       ├── 8.5.6 — Combining Measurements from Multiple Sensors
│       └── 8.5.7 — Timestamped Sensor Data Collection
│
├── 09. Actuators, PWM and Physical Control Systems
│
│   ├── Lesson 9.1 — Actuator and Driver Fundamentals
│   │   ├── 9.1.1 — Sensors Versus Actuators
│   │   ├── 9.1.2 — Control Signals and Load Power
│   │   ├── 9.1.3 — GPIO Current Limitations
│   │   ├── 9.1.4 — Transistor and MOSFET Driver Circuits
│   │   ├── 9.1.5 — Inductive Loads and Flyback Protection
│   │   └── 9.1.6 — Isolated Power and Control Interfaces
│   │
│   ├── Lesson 9.2 — Pulse-Width Modulation
│   │   ├── 9.2.1 — Periodic Digital Pulse Signals
│   │   ├── 9.2.2 — Frequency, Period and Pulse Width
│   │   ├── 9.2.3 — Duty Cycle and Average Output
│   │   ├── 9.2.4 — Software PWM and Hardware PWM
│   │   ├── 9.2.5 — LED Brightness Control with PWM
│   │   └── 9.2.6 — Timing Precision and PWM Limitations
│   │
│   ├── Lesson 9.3 — DC Motors and Motor Driver Interfaces
│   │   ├── 9.3.1 — DC Motor Operating Principles
│   │   ├── 9.3.2 — Motor Current and Stall Conditions
│   │   ├── 9.3.3 — H-Bridge Motor Driver Architecture
│   │   ├── 9.3.4 — Motor Direction and Speed Control
│   │   ├── 9.3.5 — External Motor Power and Protection
│   │   └── 9.3.6 — Safe Motor Start, Stop and Fault Handling
│   │
│   ├── Lesson 9.4 — Servo and Stepper Motor Control
│   │   ├── 9.4.1 — Servo Motor Position Control
│   │   ├── 9.4.2 — Servo Pulse Timing and Calibration
│   │   ├── 9.4.3 — Stepper Motor Operating Principles
│   │   ├── 9.4.4 — Stepper Drivers and Step-Direction Signals
│   │   ├── 9.4.5 — Full-Stepping and Microstepping
│   │   └── 9.4.6 — Position Limits and Motion Control Accuracy
│   │
│   └── Lesson 9.5 — Feedback and Automated Control
│       ├── 9.5.1 — Open-Loop and Closed-Loop Control
│       ├── 9.5.2 — Setpoints, Feedback and Error Signals
│       ├── 9.5.3 — Threshold-Based Control
│       ├── 9.5.4 — Hysteresis and Rapid-Switching Prevention
│       ├── 9.5.5 — Proportional, Integral and Derivative Control
│       ├── 9.5.6 — Controller Timing and Stability
│       └── 9.5.7 — Low-Voltage Actuator Fail-Safe Design
│
├── 10. Hardware Communication Protocols and Peripheral Interfaces
│
│   ├── Lesson 10.1 — Serial Communication Foundations
│   │   ├── 10.1.1 — Parallel Versus Serial Data Transfer
│   │   ├── 10.1.2 — Bits, Bytes and Binary Encoding
│   │   ├── 10.1.3 — Synchronous and Asynchronous Communication
│   │   ├── 10.1.4 — Clock Signals and Data Framing
│   │   ├── 10.1.5 — Communication Speed and Signal Integrity
│   │   └── 10.1.6 — Comparing UART, I2C and SPI
│   │
│   ├── Lesson 10.2 — UART Communication
│   │   ├── 10.2.1 — UART Transmit and Receive Lines
│   │   ├── 10.2.2 — Baud Rate and Frame Format
│   │   ├── 10.2.3 — Start Bits, Stop Bits and Parity
│   │   ├── 10.2.4 — Raspberry Pi Serial Interface Configuration
│   │   ├── 10.2.5 — Serial Communication with pyserial
│   │   ├── 10.2.6 — Parsing Serial Messages and Handling Timeouts
│   │   └── 10.2.7 — UART Voltage Compatibility and Serial Diagnostics
│   │
│   ├── Lesson 10.3 — I2C Communication
│   │   ├── 10.3.1 — Two-Wire I2C Bus Architecture
│   │   ├── 10.3.2 — SDA, SCL and Open-Drain Signaling
│   │   ├── 10.3.3 — Device Addresses and Acknowledgments
│   │   ├── 10.3.4 — I2C Start, Stop and Repeated-Start Conditions
│   │   ├── 10.3.5 — Register-Based Device Communication
│   │   ├── 10.3.6 — Reading and Writing with smbus2
│   │   └── 10.3.7 — Multiple Devices and I2C Address Conflicts
│   │
│   ├── Lesson 10.4 — SPI Communication
│   │   ├── 10.4.1 — SPI Controller and Peripheral Architecture
│   │   ├── 10.4.2 — MOSI, MISO, Clock and Chip Select
│   │   ├── 10.4.3 — SPI Clock Polarity and Clock Phase
│   │   ├── 10.4.4 — SPI Modes and Full-Duplex Communication
│   │   ├── 10.4.5 — SPI Data Transfer with spidev
│   │   ├── 10.4.6 — Interfacing SPI ADCs and Displays
│   │   └── 10.4.7 — Multiple SPI Peripherals and Bus Diagnostics
│   │
│   └── Lesson 10.5 — Additional Peripheral Interfaces and Expansion
│       ├── 10.5.1 — One-Wire Communication and Temperature Sensors
│       ├── 10.5.2 — OLED and LCD Display Modules
│       ├── 10.5.3 — GPIO Expansion with I/O Expanders
│       ├── 10.5.4 — Raspberry Pi HATs and Expansion Board Identification
│       ├── 10.5.5 — USB Peripheral and Serial Adapter Interfaces
│       ├── 10.5.6 — CAN Bus and RS-485 with External Transceivers
│       └── 10.5.7 — Microcontroller Co-Processing for Hardware Timing
│
├── 11. Internet of Things and Connected Applications
│
│   ├── Lesson 11.1 — IoT Architecture and Raspberry Pi
│   │   ├── 11.1.1 — What Is the Internet of Things?
│   │   ├── 11.1.2 — Devices, Sensors, Gateways and Cloud Services
│   │   ├── 11.1.3 — Device-to-Device and Device-to-Cloud Communication
│   │   ├── 11.1.4 — Telemetry, Commands and Device State
│   │   ├── 11.1.5 — Edge Processing Versus Cloud Processing
│   │   └── 11.1.6 — Raspberry Pi as an IoT Device and Gateway
│   │
│   ├── Lesson 11.2 — MQTT Communication
│   │   ├── 11.2.1 — Publish-Subscribe Communication
│   │   ├── 11.2.2 — MQTT Clients and Message Brokers
│   │   ├── 11.2.3 — Topics, Subscriptions and Wildcards
│   │   ├── 11.2.4 — Quality-of-Service Levels
│   │   ├── 11.2.5 — Retained Messages and Last Will Messages
│   │   ├── 11.2.6 — Configuring a Local Mosquitto Broker
│   │   ├── 11.2.7 — MQTT Communication with Paho Python
│   │   └── 11.2.8 — Authentication, Encryption and Reconnection
│   │
│   ├── Lesson 11.3 — HTTP APIs and Connected Device Control
│   │   ├── 11.3.1 — HTTP Request and Response Structure
│   │   ├── 11.3.2 — REST APIs and JSON Messages
│   │   ├── 11.3.3 — Sending Sensor Data with Python HTTP Clients
│   │   ├── 11.3.4 — Hosting a Lightweight Python API
│   │   ├── 11.3.5 — Reading Device State Through API Endpoints
│   │   ├── 11.3.6 — Validating Remote Control Commands
│   │   └── 11.3.7 — API Authentication and Communication Failures
│   │
│   ├── Lesson 11.4 — Wireless Device Communication and Gateways
│   │   ├── 11.4.1 — Wireless Communication Architectures
│   │   ├── 11.4.2 — Bluetooth Classic and Bluetooth Low Energy
│   │   ├── 11.4.3 — BLE Advertising and Device Discovery
│   │   ├── 11.4.4 — BLE Services and Characteristics
│   │   ├── 11.4.5 — Zigbee and LoRa with External Radio Modules
│   │   ├── 11.4.6 — Protocol Translation in IoT Gateways
│   │   └── 11.4.7 — Wireless Range, Reliability and Interference
│   │
│   └── Lesson 11.5 — IoT Data Storage and Visualization
│       ├── 11.5.1 — Sensor Telemetry and Time-Series Data
│       ├── 11.5.2 — Structuring Timestamped Measurements
│       ├── 11.5.3 — Local Data Logging with CSV and SQLite
│       ├── 11.5.4 — Time-Series Database Fundamentals
│       ├── 11.5.5 — Real-Time Dashboards and Data Visualization
│       ├── 11.5.6 — Threshold Alerts and Notification Workflows
│       └── 11.5.7 — Offline Buffering and Data Synchronization
│
├── 12. Camera, Multimedia and Edge AI
│
│   ├── Lesson 12.1 — Raspberry Pi Camera System
│   │   ├── 12.1.1 — Digital Image Sensors
│   │   ├── 12.1.2 — Raspberry Pi Camera Modules and USB Cameras
│   │   ├── 12.1.3 — Camera Ribbon Connectors and Compatibility
│   │   ├── 12.1.4 — Camera Signal and Image Processing Pipeline
│   │   ├── 12.1.5 — Camera Configuration and Device Detection
│   │   └── 12.1.6 — Camera Applications with rpicam and Picamera2
│   │
│   ├── Lesson 12.2 — Image and Video Acquisition
│   │   ├── 12.2.1 — Image Resolution and Pixel Representation
│   │   ├── 12.2.2 — Frame Rate and Video Data Throughput
│   │   ├── 12.2.3 — Exposure, Gain and White Balance
│   │   ├── 12.2.4 — Capturing Images with Picamera2
│   │   ├── 12.2.5 — Continuous Frame Acquisition
│   │   ├── 12.2.6 — Video Encoding and Compression
│   │   └── 12.2.7 — Local Recording and Authorized Video Streaming
│   │
│   ├── Lesson 12.3 — Computer Vision with OpenCV
│   │   ├── 12.3.1 — Images as Numerical Arrays
│   │   ├── 12.3.2 — Color Spaces and Grayscale Conversion
│   │   ├── 12.3.3 — Image Resizing and Region Selection
│   │   ├── 12.3.4 — Image Thresholding and Filtering
│   │   ├── 12.3.5 — Edge Detection and Contour Extraction
│   │   ├── 12.3.6 — Color-Based Object Detection
│   │   └── 12.3.7 — Basic Object Tracking and Frame Processing
│   │
│   ├── Lesson 12.4 — Edge AI and On-Device Inference
│   │   ├── 12.4.1 — Machine Learning Model Fundamentals
│   │   ├── 12.4.2 — Model Training Versus Model Inference
│   │   ├── 12.4.3 — Image Classification and Object Detection
│   │   ├── 12.4.4 — Input Preprocessing and Output Interpretation
│   │   ├── 12.4.5 — Lightweight and Quantized Models
│   │   ├── 12.4.6 — CPU-Based Inference with Lightweight Runtimes
│   │   ├── 12.4.7 — External AI Accelerators and Compatibility
│   │   └── 12.4.8 — Inference Latency, Accuracy and Resource Trade-Offs
│   │
│   └── Lesson 12.5 — Audio and Multimedia Processing
│       ├── 12.5.1 — Digital Audio and Sound Sampling
│       ├── 12.5.2 — USB and I2S Audio Interfaces
│       ├── 12.5.3 — Audio Input and Output Configuration
│       ├── 12.5.4 — Recording and Playing Audio with Python
│       ├── 12.5.5 — Filtering and Analyzing Audio Signals
│       ├── 12.5.6 — Basic Audio Event Classification
│       └── 12.5.7 — Integrated Audio-Visual Processing Workflows
│
├── 13. Raspberry Pi System Engineering and Production Deployment
│
│   ├── Lesson 13.1 — Storage, Filesystems and Data Reliability
│   │   ├── 13.1.1 — Block Storage and Filesystem Fundamentals
│   │   ├── 13.1.2 — MicroSD, USB SSD and NVMe Boot Options
│   │   ├── 13.1.3 — Mounting External Storage
│   │   ├── 13.1.4 — Persistent Storage Configuration
│   │   ├── 13.1.5 — Flash Storage Wear and Write Reduction
│   │   ├── 13.1.6 — Filesystem Corruption and Recovery
│   │   └── 13.1.7 — System Images, Backups and Restore Testing
│   │
│   ├── Lesson 13.2 — Application Deployment and Service Management
│   │   ├── 13.2.1 — Organizing Deployable Raspberry Pi Applications
│   │   ├── 13.2.2 — Python Dependencies and Runtime Environments
│   │   ├── 13.2.3 — Creating systemd Service Units
│   │   ├── 13.2.4 — Automatic Application Startup
│   │   ├── 13.2.5 — Service Dependencies and Restart Policies
│   │   ├── 13.2.6 — Containerized Applications on ARM Devices
│   │   └── 13.2.7 — Controlled Application Updates and Rollbacks
│   │
│   ├── Lesson 13.3 — Device Security and Trust
│   │   ├── 13.3.1 — Embedded Device Security Boundaries
│   │   ├── 13.3.2 — User Accounts and Least-Privilege Access
│   │   ├── 13.3.3 — SSH Hardening and Network Access Restrictions
│   │   ├── 13.3.4 — Secure Software Updates
│   │   ├── 13.3.5 — Device Credentials and Secrets Management
│   │   ├── 13.3.6 — TLS and Secure Device Communication
│   │   ├── 13.3.7 — Physical Security and Model-Specific Boot Protection
│   │   └── 13.3.8 — Security Logging and Device Integrity Verification
│   │
│   ├── Lesson 13.4 — Performance, Power and Hardware Reliability
│   │   ├── 13.4.1 — CPU, Memory and Storage Bottlenecks
│   │   ├── 13.4.2 — Application Profiling and Resource Monitoring
│   │   ├── 13.4.3 — Thermal Throttling and Cooling Evaluation
│   │   ├── 13.4.4 — Power Budgeting for Connected Peripherals
│   │   ├── 13.4.5 — Battery and UPS-Based Power Architectures
│   │   ├── 13.4.6 — Hardware Watchdogs and Automatic Recovery
│   │   ├── 13.4.7 — Linux Real-Time Limitations and Processing Jitter
│   │   └── 13.4.8 — Long-Running Device Stability Testing
│   │
│   └── Lesson 13.5 — Multi-Device and Embedded Product Engineering
│       ├── 13.5.1 — Device Provisioning and Unique Device Identity
│       ├── 13.5.2 — Repeatable Operating System and Application Setup
│       ├── 13.5.3 — Centralized Device Configuration
│       ├── 13.5.4 — Remote Health Monitoring and Fleet Management
│       ├── 13.5.5 — Secure Remote Updates and Failure Recovery
│       ├── 13.5.6 — Compute Modules, Carrier Boards and Product Integration
│       ├── 13.5.7 — Enclosures, Connectors and Environmental Requirements
│       └── 13.5.8 — Hardware and Software Lifecycle Management
│
└── 14. Practical Raspberry Pi Engineering Projects
    │
    ├── Lesson 14.1 — Environmental Monitoring Station
    │   ├── 14.1.1 — Defining Environmental Monitoring Requirements
    │   ├── 14.1.2 — Selecting Temperature, Humidity and Pressure Sensors
    │   ├── 14.1.3 — Designing and Connecting Sensor Interfaces
    │   ├── 14.1.4 — Implementing Periodic Data Acquisition
    │   ├── 14.1.5 — Filtering and Validating Sensor Measurements
    │   ├── 14.1.6 — Storing and Visualizing Environmental Data
    │   └── 14.1.7 — Deploying and Testing the Monitoring Station
    │
    ├── Lesson 14.2 — Local IoT Automation and Control System
    │   ├── 14.2.1 — Designing Device Inputs and Outputs
    │   ├── 14.2.2 — Connecting Sensors and Low-Voltage Actuators
    │   ├── 14.2.3 — Implementing a Device State Machine
    │   ├── 14.2.4 — Integrating MQTT Telemetry and Commands
    │   ├── 14.2.5 — Building a Local Device Control Dashboard
    │   ├── 14.2.6 — Implementing Manual Overrides and Safe States
    │   └── 14.2.7 — Testing Communication and Control Failures
    │
    ├── Lesson 14.3 — Raspberry Pi Robotics System
    │   ├── 14.3.1 — Mobile Robot Architecture
    │   ├── 14.3.2 — Motor Drivers and Differential Drive
    │   ├── 14.3.3 — Distance Sensors and Wheel Encoders
    │   ├── 14.3.4 — Translating Movement Commands into Motor Outputs
    │   ├── 14.3.5 — Feedback-Based Speed and Direction Control
    │   ├── 14.3.6 — Obstacle Detection and Safe Movement Logic
    │   └── 14.3.7 — Testing Robot Behavior in a Controlled Environment
    │
    ├── Lesson 14.4 — Edge Vision Inspection System
    │   ├── 14.4.1 — Defining an Object Inspection Problem
    │   ├── 14.4.2 — Camera Placement and Controlled Lighting
    │   ├── 14.4.3 — Image Capture and Preprocessing
    │   ├── 14.4.4 — Detecting and Classifying Objects
    │   ├── 14.4.5 — Measuring Detection Accuracy and Inference Latency
    │   ├── 14.4.6 — Recording and Reporting Inspection Results
    │   └── 14.4.7 — Optimizing and Validating the Edge Vision Pipeline
    │
    └── Lesson 14.5 — End-to-End Embedded System Capstone
        ├── 14.5.1 — Defining Functional and Nonfunctional Requirements
        ├── 14.5.2 — Selecting Raspberry Pi Hardware and Peripherals
        ├── 14.5.3 — Designing Power, Wiring and Communication Architecture
        ├── 14.5.4 — Developing Modular Hardware Interface Software
        ├── 14.5.5 — Integrating Sensor Processing and Control Logic
        ├── 14.5.6 — Implementing Connectivity and Data Persistence
        ├── 14.5.7 — Testing Electrical, Software and Network Reliability
        ├── 14.5.8 — Deploying and Securing the Embedded Application
        └── 14.5.9 — Documenting, Maintaining and Troubleshooting the System
```

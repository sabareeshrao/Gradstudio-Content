# Internet of Things (IoT) — Syllabus

**AST-style hierarchical knowledge tree | Beginner → Advanced**

- **Category:** Hardware & Advanced Computing
- **Sections:** 17
- **Lessons:** 85
- **Sublessons:** 590
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.
- Treat Internet of Things (IoT) as an independent curriculum covering connected device foundations, electronics, embedded programming, sensors and actuators, networking, communication protocols, gateways, cloud integration, data engineering, edge computing, security, distributed system reliability, industrial IoT and practical projects.

## Complete syllabus tree

```text
Internet of Things (IoT)
│
├── 01. Internet of Things Foundations
│
│   ├── Lesson 1.1 — Introduction to the Internet of Things
│   │   ├── 1.1.1 — What Is the Internet of Things?
│   │   ├── 1.1.2 — Physical Objects and Connected Devices
│   │   ├── 1.1.3 — Sensing, Communication and Actuation
│   │   ├── 1.1.4 — Traditional Computing Versus IoT
│   │   ├── 1.1.5 — Machine-to-Machine Communication
│   │   └── 1.1.6 — IoT Applications Across Industries
│   │
│   ├── Lesson 1.2 — IoT System Architecture
│   │   ├── 1.2.1 — Device, Network and Application Layers
│   │   ├── 1.2.2 — Sensors and Actuators
│   │   ├── 1.2.3 — Embedded Processing Units
│   │   ├── 1.2.4 — Gateways and Edge Nodes
│   │   ├── 1.2.5 — Cloud Platforms and Backend Services
│   │   └── 1.2.6 — End-to-End IoT Data Flow
│   │
│   ├── Lesson 1.3 — IoT Communication and Interaction Models
│   │   ├── 1.3.1 — Device-to-Device Communication
│   │   ├── 1.3.2 — Device-to-Gateway Communication
│   │   ├── 1.3.3 — Device-to-Cloud Communication
│   │   ├── 1.3.4 — Request-Response Communication
│   │   ├── 1.3.5 — Publish-Subscribe Communication
│   │   └── 1.3.6 — Event-Driven IoT Systems
│   │
│   ├── Lesson 1.4 — IoT Data and Device State
│   │   ├── 1.4.1 — Sensor Measurements and Telemetry
│   │   ├── 1.4.2 — Device Metadata and Unique Identity
│   │   ├── 1.4.3 — Device Events and Notifications
│   │   ├── 1.4.4 — Commands and Configuration Messages
│   │   ├── 1.4.5 — Reported State and Desired State
│   │   └── 1.4.6 — Device State Synchronization
│   │
│   └── Lesson 1.5 — IoT System Design Requirements
│       ├── 1.5.1 — Functional and Nonfunctional Requirements
│       ├── 1.5.2 — Latency and Communication Bandwidth
│       ├── 1.5.3 — Power Consumption and Battery Life
│       ├── 1.5.4 — Reliability and Availability
│       ├── 1.5.5 — Scalability and Interoperability
│       └── 1.5.6 — Security, Privacy and Lifecycle Requirements
│
├── 02. Electronics and Hardware Interfacing
│
│   ├── Lesson 2.1 — Electrical and Circuit Foundations
│   │   ├── 2.1.1 — Voltage, Current and Resistance
│   │   ├── 2.1.2 — Ohm's Law
│   │   ├── 2.1.3 — Electrical Power and Energy
│   │   ├── 2.1.4 — Series and Parallel Circuits
│   │   ├── 2.1.5 — Ground and Voltage References
│   │   └── 2.1.6 — Basic Electrical Circuit Measurements
│   │
│   ├── Lesson 2.2 — Electronic Components
│   │   ├── 2.2.1 — Resistors and Capacitors
│   │   ├── 2.2.2 — Diodes and LEDs
│   │   ├── 2.2.3 — Transistors and MOSFETs
│   │   ├── 2.2.4 — Switches and Push Buttons
│   │   ├── 2.2.5 — Voltage Regulators and Power Conversion
│   │   └── 2.2.6 — Protection Components and Safe Circuit Design
│   │
│   ├── Lesson 2.3 — Digital and Analog Signals
│   │   ├── 2.3.1 — Continuous and Discrete Electrical Signals
│   │   ├── 2.3.2 — Digital Logic States and Voltage Thresholds
│   │   ├── 2.3.3 — Pull-Up and Pull-Down Resistors
│   │   ├── 2.3.4 — Analog-to-Digital Conversion
│   │   ├── 2.3.5 — Digital-to-Analog Conversion
│   │   └── 2.3.6 — Pulse-Width Modulation
│   │
│   ├── Lesson 2.4 — GPIO and Peripheral Interfacing
│   │   ├── 2.4.1 — General-Purpose Input/Output
│   │   ├── 2.4.2 — Digital Input and Output Configuration
│   │   ├── 2.4.3 — Pin Multiplexing and Alternate Functions
│   │   ├── 2.4.4 — Logic-Level Conversion
│   │   ├── 2.4.5 — Current Limits and Peripheral Drivers
│   │   └── 2.4.6 — Safe Low-Voltage Hardware Interfacing
│   │
│   └── Lesson 2.5 — Circuit Prototyping and Hardware Diagnostics
│       ├── 2.5.1 — Circuit Schematics and Breadboards
│       ├── 2.5.2 — Component Selection and Datasheet Interpretation
│       ├── 2.5.3 — Multimeter-Based Circuit Inspection
│       ├── 2.5.4 — Oscilloscopes and Logic Analyzers
│       ├── 2.5.5 — Signal Integrity and Electrical Noise
│       └── 2.5.6 — Diagnosing Wiring and Component Failures
│
├── 03. Sensors, Actuators and Physical Data Acquisition
│
│   ├── Lesson 3.1 — Sensor Operating Principles
│   │   ├── 3.1.1 — Physical Quantities and Transduction
│   │   ├── 3.1.2 — Active and Passive Sensors
│   │   ├── 3.1.3 — Analog and Digital Sensor Interfaces
│   │   ├── 3.1.4 — Range, Resolution and Sensitivity
│   │   ├── 3.1.5 — Accuracy, Precision and Repeatability
│   │   └── 3.1.6 — Sensor Sampling and Response Time
│   │
│   ├── Lesson 3.2 — Environmental and Industrial Sensors
│   │   ├── 3.2.1 — Temperature and Humidity Sensors
│   │   ├── 3.2.2 — Atmospheric and Process Pressure Sensors
│   │   ├── 3.2.3 — Ambient Light and Optical Sensors
│   │   ├── 3.2.4 — Gas and Air Quality Sensors
│   │   ├── 3.2.5 — Soil Moisture and Water-Level Sensors
│   │   ├── 3.2.6 — Flow, Force and Load Measurement
│   │   └── 3.2.7 — Sensor Selection and Measurement Limitations
│   │
│   ├── Lesson 3.3 — Motion, Position and Location Sensing
│   │   ├── 3.3.1 — Proximity and Motion Detection
│   │   ├── 3.3.2 — Ultrasonic and Time-of-Flight Sensors
│   │   ├── 3.3.3 — Accelerometers and Gyroscopes
│   │   ├── 3.3.4 — Magnetometers and Orientation
│   │   ├── 3.3.5 — Encoders and Position Feedback
│   │   ├── 3.3.6 — GNSS and Geographic Coordinates
│   │   └── 3.3.7 — Sensor Coordinate Systems and Sensor Fusion
│   │
│   ├── Lesson 3.4 — Actuators and Physical Device Control
│   │   ├── 3.4.1 — Actuation and Control Signal Conversion
│   │   ├── 3.4.2 — LEDs, Buzzers and Signaling Devices
│   │   ├── 3.4.3 — Low-Voltage Relays and Switching Devices
│   │   ├── 3.4.4 — DC Motors and Motor Drivers
│   │   ├── 3.4.5 — Servo and Stepper Motors
│   │   ├── 3.4.6 — Low-Voltage Pumps and Valves
│   │   └── 3.4.7 — Actuator Protection and Fail-Safe States
│   │
│   └── Lesson 3.5 — Sensor Data Acquisition and Calibration
│       ├── 3.5.1 — Data Acquisition Pipeline
│       ├── 3.5.2 — Sampling Frequency and Aliasing
│       ├── 3.5.3 — ADC Resolution and Quantization
│       ├── 3.5.4 — Calibration, Offset and Scale Correction
│       ├── 3.5.5 — Sensor Noise and Digital Filtering
│       ├── 3.5.6 — Missing Measurements and Outlier Detection
│       └── 3.5.7 — Timestamping and Validating Sensor Readings
│
├── 04. IoT Hardware Platforms and Embedded Programming
│
│   ├── Lesson 4.1 — Embedded Computing Architecture
│   │   ├── 4.1.1 — Embedded Systems and General-Purpose Computers
│   │   ├── 4.1.2 — Microcontrollers and Microprocessors
│   │   ├── 4.1.3 — CPU, RAM, Flash and Peripheral Controllers
│   │   ├── 4.1.4 — System-on-Chip and System-on-Module Architectures
│   │   ├── 4.1.5 — Firmware and Embedded Operating Systems
│   │   └── 4.1.6 — Hardware Resource Constraints
│   │
│   ├── Lesson 4.2 — IoT Development Boards
│   │   ├── 4.2.1 — Arduino-Compatible Microcontroller Boards
│   │   ├── 4.2.2 — ESP32 and ESP8266 Wireless Microcontrollers
│   │   ├── 4.2.3 — ARM Cortex-M and STM32 Platforms
│   │   ├── 4.2.4 — Raspberry Pi Pico and RP-Series Microcontrollers
│   │   ├── 4.2.5 — Raspberry Pi and Linux Single-Board Computers
│   │   ├── 4.2.6 — Industrial IoT Gateways
│   │   └── 4.2.7 — Selecting Hardware for an IoT Application
│   │
│   ├── Lesson 4.3 — C and C++ Essentials for IoT
│   │   ├── 4.3.1 — Variables, Data Types and Operators
│   │   ├── 4.3.2 — Conditions and Loops
│   │   ├── 4.3.3 — Functions and Modular Programming
│   │   ├── 4.3.4 — Arrays, Structures and Pointers
│   │   ├── 4.3.5 — Bitwise Operations and Bit Masks
│   │   ├── 4.3.6 — Memory Management and Embedded Constraints
│   │   └── 4.3.7 — Compiling and Uploading Embedded Programs
│   │
│   ├── Lesson 4.4 — Arduino and MicroPython Development
│   │   ├── 4.4.1 — Embedded Development Environments
│   │   ├── 4.4.2 — Arduino Sketch Structure
│   │   ├── 4.4.3 — Digital and Analog Pin Operations
│   │   ├── 4.4.4 — MicroPython Interpreter and REPL
│   │   ├── 4.4.5 — MicroPython Hardware Interface Modules
│   │   ├── 4.4.6 — Device Libraries and Dependency Management
│   │   └── 4.4.7 — Serial Debugging and Firmware Diagnostics
│   │
│   └── Lesson 4.5 — Linux and Python for Connected Devices
│       ├── 4.5.1 — Linux Terminal and Filesystem Essentials
│       ├── 4.5.2 — Python Variables, Functions and Data Structures
│       ├── 4.5.3 — Python Packages and Virtual Environments
│       ├── 4.5.4 — Hardware Access Through Linux Device Interfaces
│       ├── 4.5.5 — Processing JSON and CSV Sensor Data
│       ├── 4.5.6 — Running Background Processes and Services
│       └── 4.5.7 — Building a Linux-Based IoT Device Application
│
├── 05. Embedded Firmware, Real-Time Processing and Power Management
│
│   ├── Lesson 5.1 — Firmware Architecture and Execution
│   │   ├── 5.1.1 — Firmware Startup and Initialization
│   │   ├── 5.1.2 — Superloop Architecture
│   │   ├── 5.1.3 — Modular Firmware and Device Drivers
│   │   ├── 5.1.4 — Hardware Abstraction Layers
│   │   ├── 5.1.5 — Finite State Machines
│   │   └── 5.1.6 — Persistent Device Configuration
│   │
│   ├── Lesson 5.2 — Interrupts, Timers and Event Handling
│   │   ├── 5.2.1 — Polling Versus Interrupt-Driven Execution
│   │   ├── 5.2.2 — Interrupt Service Routines
│   │   ├── 5.2.3 — Hardware Timers and Counters
│   │   ├── 5.2.4 — Periodic Sampling and Nonblocking Delays
│   │   ├── 5.2.5 — Event Queues and Ring Buffers
│   │   └── 5.2.6 — Interrupt Latency and Shared Data Protection
│   │
│   ├── Lesson 5.3 — Real-Time Operating System Fundamentals
│   │   ├── 5.3.1 — Real-Time Processing and Deadlines
│   │   ├── 5.3.2 — Tasks, Threads and Scheduling
│   │   ├── 5.3.3 — Task Priorities and Context Switching
│   │   ├── 5.3.4 — Queues, Semaphores and Mutexes
│   │   ├── 5.3.5 — FreeRTOS and Zephyr Fundamentals
│   │   ├── 5.3.6 — Timing Jitter and Priority Inversion
│   │   └── 5.3.7 — Real-Time Data Acquisition Architecture
│   │
│   ├── Lesson 5.4 — Embedded Power Management
│   │   ├── 5.4.1 — Device Power Budgets
│   │   ├── 5.4.2 — Active, Idle and Sleep States
│   │   ├── 5.4.3 — Deep Sleep and Wake-Up Sources
│   │   ├── 5.4.4 — Peripheral Power Management
│   │   ├── 5.4.5 — Communication Duty Cycles
│   │   ├── 5.4.6 — Battery Capacity and Runtime Estimation
│   │   └── 5.4.7 — Measuring and Optimizing Device Energy Consumption
│   │
│   └── Lesson 5.5 — Firmware Reliability and Fault Recovery
│       ├── 5.5.1 — Device Error Detection and Error Codes
│       ├── 5.5.2 — Watchdog Timers and Automatic Recovery
│       ├── 5.5.3 — Brownout Detection and Power-Loss Handling
│       ├── 5.5.4 — Nonvolatile Storage and Configuration Integrity
│       ├── 5.5.5 — Safe Startup and Shutdown Behavior
│       ├── 5.5.6 — Recovery States and Fault-Tolerant Operation
│       └── 5.5.7 — Hardware-in-the-Loop Firmware Testing
│
├── 06. Wired Communication and Peripheral Protocols
│
│   ├── Lesson 6.1 — Digital Communication Foundations
│   │   ├── 6.1.1 — Bits, Bytes and Binary Data Encoding
│   │   ├── 6.1.2 — Serial and Parallel Communication
│   │   ├── 6.1.3 — Synchronous and Asynchronous Communication
│   │   ├── 6.1.4 — Baud Rate and Bit Rate
│   │   ├── 6.1.5 — Data Framing and Synchronization
│   │   └── 6.1.6 — Parity, Checksums and CRC Error Detection
│   │
│   ├── Lesson 6.2 — UART and Serial Communication
│   │   ├── 6.2.1 — UART Transmit and Receive Signals
│   │   ├── 6.2.2 — Start, Data, Parity and Stop Bits
│   │   ├── 6.2.3 — UART Configuration and Baud Rate Matching
│   │   ├── 6.2.4 — Serial Buffers and Message Parsing
│   │   ├── 6.2.5 — USB-to-Serial Communication
│   │   └── 6.2.6 — Serial Communication Error Diagnostics
│   │
│   ├── Lesson 6.3 — I2C and SPI Communication
│   │   ├── 6.3.1 — I2C Bus Architecture and Device Addressing
│   │   ├── 6.3.2 — SDA, SCL and Acknowledgment Signals
│   │   ├── 6.3.3 — I2C Register Read and Write Operations
│   │   ├── 6.3.4 — SPI Controller and Peripheral Architecture
│   │   ├── 6.3.5 — SPI Data Lines, Clock and Chip Select
│   │   ├── 6.3.6 — SPI Modes and Data Transfer
│   │   └── 6.3.7 — Selecting I2C or SPI for Peripheral Integration
│   │
│   ├── Lesson 6.4 — CAN Bus and RS-485
│   │   ├── 6.4.1 — Differential Signaling
│   │   ├── 6.4.2 — RS-485 Bus Topology and Transceivers
│   │   ├── 6.4.3 — Half-Duplex Communication and Bus Termination
│   │   ├── 6.4.4 — CAN Bus Message-Based Communication
│   │   ├── 6.4.5 — CAN Frame Structure and Message Identifiers
│   │   ├── 6.4.6 — CAN Arbitration and Error Handling
│   │   └── 6.4.7 — Wired Field Communication Diagnostics
│   │
│   └── Lesson 6.5 — Industrial Wired Protocols
│       ├── 6.5.1 — Fieldbus Communication Fundamentals
│       ├── 6.5.2 — Modbus RTU Communication
│       ├── 6.5.3 — Modbus Registers and Function Codes
│       ├── 6.5.4 — Modbus TCP Communication
│       ├── 6.5.5 — Industrial Ethernet Fundamentals
│       ├── 6.5.6 — OPC UA Architecture and Information Models
│       └── 6.5.7 — Integrating Legacy Devices with IoT Gateways
│
├── 07. Computer Networking Fundamentals for IoT
│
│   ├── Lesson 7.1 — Network Architecture and Protocol Layers
│   │   ├── 7.1.1 — Network Nodes and Communication Links
│   │   ├── 7.1.2 — Local and Wide Area Networks
│   │   ├── 7.1.3 — Network Topologies
│   │   ├── 7.1.4 — OSI and TCP/IP Networking Models
│   │   ├── 7.1.5 — Frames, Packets and Transport Segments
│   │   └── 7.1.6 — Encapsulation and End-to-End Data Transfer
│   │
│   ├── Lesson 7.2 — Network Addressing and Routing
│   │   ├── 7.2.1 — MAC Addresses
│   │   ├── 7.2.2 — IPv4 and IPv6 Addresses
│   │   ├── 7.2.3 — Subnet Masks and CIDR
│   │   ├── 7.2.4 — ARP and IPv6 Neighbor Discovery
│   │   ├── 7.2.5 — Routing Tables and Default Gateways
│   │   └── 7.2.6 — Network Address Translation and Private Networks
│   │
│   ├── Lesson 7.3 — Transport Protocols
│   │   ├── 7.3.1 — Transport Ports and Network Sockets
│   │   ├── 7.3.2 — TCP Connection Establishment
│   │   ├── 7.3.3 — Reliable Delivery and Retransmission
│   │   ├── 7.3.4 — UDP Datagram Communication
│   │   ├── 7.3.5 — Flow Control and Congestion Control
│   │   └── 7.3.6 — TCP Versus UDP in Resource-Constrained Devices
│   │
│   ├── Lesson 7.4 — Network Configuration and Device Discovery
│   │   ├── 7.4.1 — Static IP and DHCP Configuration
│   │   ├── 7.4.2 — DNS and Hostname Resolution
│   │   ├── 7.4.3 — Multicast DNS and Local Service Discovery
│   │   ├── 7.4.4 — Network Time Synchronization with NTP
│   │   ├── 7.4.5 — Device Network Configuration and Provisioning
│   │   └── 7.4.6 — Testing Device-to-Server Connectivity
│   │
│   └── Lesson 7.5 — Constrained Device Networking
│       ├── 7.5.1 — Resource-Constrained Nodes and Networks
│       ├── 7.5.2 — Network MTU and Packet Fragmentation
│       ├── 7.5.3 — IPv6 over Low-Power Wireless Networks
│       ├── 7.5.4 — 6LoWPAN Header Compression
│       ├── 7.5.5 — RPL Routing Fundamentals
│       ├── 7.5.6 — Packet Loss, Latency and Network Reliability
│       └── 7.5.7 — Networking Trade-Offs in IoT Deployments
│
├── 08. Local Wireless and Mesh Networking
│
│   ├── Lesson 8.1 — Wireless Communication Fundamentals
│   │   ├── 8.1.1 — Radio Waves and Electromagnetic Signals
│   │   ├── 8.1.2 — Frequency Bands and Communication Channels
│   │   ├── 8.1.3 — Modulation and Data Transmission
│   │   ├── 8.1.4 — Antennas and Signal Propagation
│   │   ├── 8.1.5 — Signal Strength and Signal-to-Noise Ratio
│   │   └── 8.1.6 — Interference, Obstacles and Wireless Range
│   │
│   ├── Lesson 8.2 — Wi-Fi for IoT Devices
│   │   ├── 8.2.1 — Wi-Fi Network Architecture
│   │   ├── 8.2.2 — Access Points and Wireless Stations
│   │   ├── 8.2.3 — Network Association and Authentication
│   │   ├── 8.2.4 — Connecting Microcontrollers to Wi-Fi
│   │   ├── 8.2.5 — Wi-Fi Provisioning and Credential Management
│   │   ├── 8.2.6 — Wi-Fi HaLow and Low-Power Wi-Fi Concepts
│   │   └── 8.2.7 — Wi-Fi Power Consumption and Connectivity Recovery
│   │
│   ├── Lesson 8.3 — Bluetooth and Bluetooth Low Energy
│   │   ├── 8.3.1 — Bluetooth Classic Versus Bluetooth Low Energy
│   │   ├── 8.3.2 — BLE Central and Peripheral Roles
│   │   ├── 8.3.3 — Advertising and Device Discovery
│   │   ├── 8.3.4 — BLE Connections and Connection Intervals
│   │   ├── 8.3.5 — GATT Services and Characteristics
│   │   ├── 8.3.6 — Reading, Writing and Characteristic Notifications
│   │   └── 8.3.7 — BLE Pairing, Bonding and Power Management
│   │
│   ├── Lesson 8.4 — Zigbee, Thread and Mesh Networks
│   │   ├── 8.4.1 — IEEE 802.15.4 Wireless Networking
│   │   ├── 8.4.2 — Star, Tree and Mesh Topologies
│   │   ├── 8.4.3 — Zigbee Coordinators, Routers and End Devices
│   │   ├── 8.4.4 — Zigbee Device Joining and Message Routing
│   │   ├── 8.4.5 — Thread Networks and Border Routers
│   │   ├── 8.4.6 — IPv6-Based Low-Power Mesh Communication
│   │   └── 8.4.7 — Mesh Routing, Coverage and Network Recovery
│   │
│   └── Lesson 8.5 — Device Discovery and Smart Environment Interoperability
│       ├── 8.5.1 — RFID and NFC Communication
│       ├── 8.5.2 — Device Identification with Electronic Tags
│       ├── 8.5.3 — Proximity-Based Device Provisioning
│       ├── 8.5.4 — Matter and Application-Layer Interoperability
│       ├── 8.5.5 — Matter Fabrics, Controllers and Device Models
│       ├── 8.5.6 — Smart Environment Device Commissioning
│       └── 8.5.7 — Cross-Protocol Bridges and Interoperability Testing
│
├── 09. Long-Range Wireless and Cellular IoT
│
│   ├── Lesson 9.1 — Long-Range Communication Foundations
│   │   ├── 9.1.1 — Low-Power Wide-Area Networks
│   │   ├── 9.1.2 — Wireless Link Budgets
│   │   ├── 9.1.3 — Range Versus Data Rate
│   │   ├── 9.1.4 — Transmission Power and Receiver Sensitivity
│   │   ├── 9.1.5 — Duty Cycle and Spectrum Regulations
│   │   └── 9.1.6 — Selecting Long-Range IoT Connectivity
│   │
│   ├── Lesson 9.2 — LoRa Radio Communication
│   │   ├── 9.2.1 — LoRa Physical-Layer Communication
│   │   ├── 9.2.2 — Chirp Spread Spectrum
│   │   ├── 9.2.3 — Spreading Factor and Channel Bandwidth
│   │   ├── 9.2.4 — Coding Rate and Airtime
│   │   ├── 9.2.5 — LoRa Transceiver Module Integration
│   │   └── 9.2.6 — Point-to-Point LoRa Communication
│   │
│   ├── Lesson 9.3 — LoRaWAN Networks
│   │   ├── 9.3.1 — LoRa Versus LoRaWAN
│   │   ├── 9.3.2 — End Devices, Gateways and Network Servers
│   │   ├── 9.3.3 — Application Servers and Join Servers
│   │   ├── 9.3.4 — Device Classes A, B and C
│   │   ├── 9.3.5 — Over-the-Air Activation and Personalization
│   │   ├── 9.3.6 — Uplink, Downlink and Receive Windows
│   │   ├── 9.3.7 — Adaptive Data Rate
│   │   └── 9.3.8 — LoRaWAN Security and Network Capacity
│   │
│   ├── Lesson 9.4 — Cellular IoT Communication
│   │   ├── 9.4.1 — Cellular Network Architecture
│   │   ├── 9.4.2 — SIM, eSIM and Network Registration
│   │   ├── 9.4.3 — LTE-M and NB-IoT
│   │   ├── 9.4.4 — LTE Cat-1 and Reduced-Capability 5G
│   │   ├── 9.4.5 — Cellular Modems and AT Commands
│   │   ├── 9.4.6 — Access Point Names and Data Sessions
│   │   └── 9.4.7 — Power-Saving Mode and Extended DRX
│   │
│   └── Lesson 9.5 — Remote Telemetry and Connectivity Engineering
│       ├── 9.5.1 — Remote Device Communication Requirements
│       ├── 9.5.2 — Coverage, Mobility and Network Availability
│       ├── 9.5.3 — Satellite IoT Communication Fundamentals
│       ├── 9.5.4 — Communication Module and Antenna Selection
│       ├── 9.5.5 — Store-and-Forward Telemetry
│       ├── 9.5.6 — Adaptive Reporting and Connection Recovery
│       └── 9.5.7 — Connectivity Cost, Energy and Performance Evaluation
│
├── 10. IoT Application Protocols and Gateway Architecture
│
│   ├── Lesson 10.1 — MQTT Protocol
│   │   ├── 10.1.1 — MQTT Broker and Client Architecture
│   │   ├── 10.1.2 — Topics and Publish-Subscribe Messaging
│   │   ├── 10.1.3 — MQTT Connection and Control Packets
│   │   ├── 10.1.4 — QoS Levels and Delivery Semantics
│   │   ├── 10.1.5 — Retained Messages and Last Will Messages
│   │   ├── 10.1.6 — Session Persistence and Message Expiration
│   │   ├── 10.1.7 — MQTT Topic Design and Access Control
│   │   └── 10.1.8 — Building an MQTT Sensor Telemetry Pipeline
│   │
│   ├── Lesson 10.2 — Constrained Application Protocol
│   │   ├── 10.2.1 — CoAP Architecture and Resource Model
│   │   ├── 10.2.2 — CoAP over UDP
│   │   ├── 10.2.3 — CoAP Request Methods and Response Codes
│   │   ├── 10.2.4 — Confirmable and Nonconfirmable Messages
│   │   ├── 10.2.5 — Message Tokens and Deduplication
│   │   ├── 10.2.6 — Resource Observation and Block-Wise Transfer
│   │   └── 10.2.7 — CoAP Security and HTTP Interworking
│   │
│   ├── Lesson 10.3 — HTTP, REST and WebSocket Communication
│   │   ├── 10.3.1 — HTTP Request and Response Structure
│   │   ├── 10.3.2 — REST Resources and API Endpoints
│   │   ├── 10.3.3 — HTTP-Based Device Telemetry and Control
│   │   ├── 10.3.4 — HTTP Polling and Long Polling
│   │   ├── 10.3.5 — WebSocket Connection Establishment
│   │   ├── 10.3.6 — Bidirectional Real-Time Communication
│   │   └── 10.3.7 — Protocol Overhead and Application Suitability
│   │
│   ├── Lesson 10.4 — Message Formats and Device Interoperability
│   │   ├── 10.4.1 — Text and Binary Data Representation
│   │   ├── 10.4.2 — JSON and XML Message Serialization
│   │   ├── 10.4.3 — CBOR and Protocol Buffers
│   │   ├── 10.4.4 — Message Schemas and Data Validation
│   │   ├── 10.4.5 — Payload Size and Encoding Efficiency
│   │   ├── 10.4.6 — Schema Evolution and Backward Compatibility
│   │   └── 10.4.7 — Standardized Device and Measurement Models
│   │
│   └── Lesson 10.5 — IoT Gateway Design
│       ├── 10.5.1 — Gateway Roles and Deployment Architecture
│       ├── 10.5.2 — Device Discovery and Local Connectivity
│       ├── 10.5.3 — Protocol Translation and Message Routing
│       ├── 10.5.4 — Data Aggregation and Local Buffering
│       ├── 10.5.5 — Offline Operation and Cloud Synchronization
│       ├── 10.5.6 — Gateway Security and Network Segmentation
│       ├── 10.5.7 — Gateway Configuration and Remote Management
│       └── 10.5.8 — Building a Multi-Protocol IoT Gateway
│
├── 11. IoT Cloud Platforms and Device Lifecycle Management
│
│   ├── Lesson 11.1 — Cloud Computing Foundations for IoT
│   │   ├── 11.1.1 — Cloud Infrastructure and Managed Services
│   │   ├── 11.1.2 — Compute, Storage and Networking Services
│   │   ├── 11.1.3 — Infrastructure, Platform and Software as a Service
│   │   ├── 11.1.4 — Public, Private and Hybrid Cloud Architecture
│   │   ├── 11.1.5 — IoT Cloud Service Responsibilities
│   │   └── 11.1.6 — Device-to-Cloud Integration Architecture
│   │
│   ├── Lesson 11.2 — IoT Device Registration and Provisioning
│   │   ├── 11.2.1 — Unique Device Identifiers
│   │   ├── 11.2.2 — Device Registries and Device Metadata
│   │   ├── 11.2.3 — Device Enrollment and Identity Assignment
│   │   ├── 11.2.4 — Credential-Based Device Authentication
│   │   ├── 11.2.5 — Bootstrap and Zero-Touch Provisioning Concepts
│   │   ├── 11.2.6 — Fleet Provisioning and Device Groups
│   │   └── 11.2.7 — Device Activation, Ownership and Decommissioning
│   │
│   ├── Lesson 11.3 — Device Twins and Remote Management
│   │   ├── 11.3.1 — Digital Representations of Device State
│   │   ├── 11.3.2 — Device Shadows and Device Twins
│   │   ├── 11.3.3 — Desired and Reported Configuration
│   │   ├── 11.3.4 — Remote Commands and Command Responses
│   │   ├── 11.3.5 — Command Identifiers, Timeouts and Expiration
│   │   ├── 11.3.6 — State Reconciliation After Disconnection
│   │   └── 11.3.7 — Lightweight M2M Device Management
│   │
│   ├── Lesson 11.4 — Cloud IoT Platform Integration
│   │   ├── 11.4.1 — AWS IoT Core Architecture
│   │   ├── 11.4.2 — AWS IoT Rules and Device Shadows
│   │   ├── 11.4.3 — Microsoft Azure IoT Hub Architecture
│   │   ├── 11.4.4 — Azure Device Twins and Device Provisioning
│   │   ├── 11.4.5 — Google Cloud Integration with External IoT Brokers
│   │   ├── 11.4.6 — Self-Hosted IoT Platforms and ThingsBoard
│   │   └── 11.4.7 — Managed Versus Self-Hosted Platform Trade-Offs
│   │
│   └── Lesson 11.5 — Firmware Updates and Device Fleet Management
│       ├── 11.5.1 — Firmware Versioning and Device Compatibility
│       ├── 11.5.2 — Over-the-Air Update Architecture
│       ├── 11.5.3 — Firmware Manifests and Integrity Verification
│       ├── 11.5.4 — A/B Firmware Partitions and Rollback
│       ├── 11.5.5 — Staged Update Deployment and Device Groups
│       ├── 11.5.6 — Update Progress and Failure Reporting
│       ├── 11.5.7 — Remote Diagnostics and Device Health
│       └── 11.5.8 — Device End-of-Life and Secure Retirement
│
├── 12. IoT Data Engineering, Analytics and Visualization
│
│   ├── Lesson 12.1 — Telemetry Data Modeling
│   │   ├── 12.1.1 — Time-Series Measurements
│   │   ├── 12.1.2 — Device Identifiers, Timestamps and Measurement Values
│   │   ├── 12.1.3 — Measurement Units and Quality Indicators
│   │   ├── 12.1.4 — Event Time and Ingestion Time
│   │   ├── 12.1.5 — Telemetry Schemas and Metadata
│   │   └── 12.1.6 — Handling Duplicate and Out-of-Order Messages
│   │
│   ├── Lesson 12.2 — IoT Data Ingestion Pipelines
│   │   ├── 12.2.1 — Data Producers, Consumers and Ingestion Services
│   │   ├── 12.2.2 — Message Brokers and Persistent Queues
│   │   ├── 12.2.3 — Message Routing and Subscription Processing
│   │   ├── 12.2.4 — Kafka-Based Telemetry Streaming
│   │   ├── 12.2.5 — Data Validation and Transformation
│   │   ├── 12.2.6 — Backpressure and Ingestion Rate Control
│   │   └── 12.2.7 — Reliable Delivery and Dead-Letter Queues
│   │
│   ├── Lesson 12.3 — IoT Data Storage
│   │   ├── 12.3.1 — Device State Versus Historical Measurements
│   │   ├── 12.3.2 — Local Storage and SQLite
│   │   ├── 12.3.3 — Relational Databases for Device Metadata
│   │   ├── 12.3.4 — Time-Series Databases and Time-Based Indexing
│   │   ├── 12.3.5 — InfluxDB and TimescaleDB Fundamentals
│   │   ├── 12.3.6 — Object Storage and Historical Data Archives
│   │   └── 12.3.7 — Data Retention, Compression and Downsampling
│   │
│   ├── Lesson 12.4 — Stream Processing and IoT Analytics
│   │   ├── 12.4.1 — Batch Versus Stream Processing
│   │   ├── 12.4.2 — Tumbling, Sliding and Session Windows
│   │   ├── 12.4.3 — Real-Time Aggregation and Computed Metrics
│   │   ├── 12.4.4 — Event-Time Processing and Watermarks
│   │   ├── 12.4.5 — Stateful Processing and Stream Joins
│   │   ├── 12.4.6 — Threshold and Rule-Based Event Detection
│   │   └── 12.4.7 — Complex Event Processing and Alert Generation
│   │
│   └── Lesson 12.5 — Dashboards, Alerts and Operational Analytics
│       ├── 12.5.1 — Time-Series Visualization
│       ├── 12.5.2 — Device Status and Health Dashboards
│       ├── 12.5.3 — Geographic Visualization of Connected Assets
│       ├── 12.5.4 — Grafana and IoT Dashboard Integration
│       ├── 12.5.5 — Alert Thresholds and Hysteresis
│       ├── 12.5.6 — Notification Routing and Alert Deduplication
│       └── 12.5.7 — Historical Reporting and Operational Insights
│
├── 13. Edge Computing, Fog Computing and Edge AI
│
│   ├── Lesson 13.1 — Edge and Fog Computing Architecture
│   │   ├── 13.1.1 — Centralized Cloud Processing Limitations
│   │   ├── 13.1.2 — On-Device Processing
│   │   ├── 13.1.3 — Gateway-Level Edge Computing
│   │   ├── 13.1.4 — Fog Computing and Distributed Intermediate Nodes
│   │   ├── 13.1.5 — Cloud-Edge Workload Partitioning
│   │   └── 13.1.6 — Latency, Bandwidth and Privacy Trade-Offs
│   │
│   ├── Lesson 13.2 — Edge Data Processing
│   │   ├── 13.2.1 — Local Data Cleaning and Validation
│   │   ├── 13.2.2 — Signal Filtering and Noise Reduction
│   │   ├── 13.2.3 — Data Aggregation and Feature Extraction
│   │   ├── 13.2.4 — Local Rule Engines
│   │   ├── 13.2.5 — Edge Event Detection and Decision Making
│   │   ├── 13.2.6 — Adaptive Sampling and Data Reduction
│   │   └── 13.2.7 — Local Storage and Eventual Cloud Synchronization
│   │
│   ├── Lesson 13.3 — Machine Learning for IoT
│   │   ├── 13.3.1 — Machine Learning Models and Training Data
│   │   ├── 13.3.2 — Supervised and Unsupervised Learning
│   │   ├── 13.3.3 — Sensor Feature Engineering
│   │   ├── 13.3.4 — Classification and Regression
│   │   ├── 13.3.5 — Sensor Anomaly Detection
│   │   ├── 13.3.6 — Time-Series Forecasting
│   │   └── 13.3.7 — Model Validation and Prevention of Data Leakage
│   │
│   ├── Lesson 13.4 — TinyML and On-Device Inference
│   │   ├── 13.4.1 — TinyML and Resource-Constrained Inference
│   │   ├── 13.4.2 — Model Training and Deployment Separation
│   │   ├── 13.4.3 — Model Quantization and Compression
│   │   ├── 13.4.4 — Microcontroller Inference Runtimes
│   │   ├── 13.4.5 — Feature Preprocessing on Embedded Devices
│   │   ├── 13.4.6 — Memory, Latency and Energy Measurement
│   │   ├── 13.4.7 — Hardware Accelerators and Edge AI Processors
│   │   └── 13.4.8 — Accuracy and Performance Validation
│   │
│   └── Lesson 13.5 — Edge Application Deployment and Management
│       ├── 13.5.1 — Edge Application Packaging
│       ├── 13.5.2 — Containerized Edge Services
│       ├── 13.5.3 — Edge Runtime and Orchestration Concepts
│       ├── 13.5.4 — Deploying Applications to Multiple Edge Nodes
│       ├── 13.5.5 — Model Versioning and Remote Model Updates
│       ├── 13.5.6 — Model Drift and Inference Monitoring
│       └── 13.5.7 — Autonomous Operation During Cloud Outages
│
├── 14. IoT Security, Privacy and Trust
│
│   ├── Lesson 14.1 — IoT Security Foundations and Threat Modeling
│   │   ├── 14.1.1 — Confidentiality, Integrity and Availability
│   │   ├── 14.1.2 — Device, Network, Gateway and Cloud Trust Boundaries
│   │   ├── 14.1.3 — IoT Assets and Security Requirements
│   │   ├── 14.1.4 — Common Device and Configuration Vulnerabilities
│   │   ├── 14.1.5 — Threat Modeling and Risk Assessment
│   │   ├── 14.1.6 — Least Privilege and Defense in Depth
│   │   └── 14.1.7 — Secure-by-Design IoT Architecture
│   │
│   ├── Lesson 14.2 — Cryptography and Device Identity
│   │   ├── 14.2.1 — Symmetric and Asymmetric Encryption
│   │   ├── 14.2.2 — Cryptographic Hash Functions
│   │   ├── 14.2.3 — Message Authentication Codes
│   │   ├── 14.2.4 — Digital Signatures
│   │   ├── 14.2.5 — Public-Key Infrastructure and Certificates
│   │   ├── 14.2.6 — Device Authentication and Mutual Authentication
│   │   ├── 14.2.7 — Secure Key Storage and Hardware Security Modules
│   │   └── 14.2.8 — Credential Rotation and Revocation
│   │
│   ├── Lesson 14.3 — Secure IoT Communication
│   │   ├── 14.3.1 — Network Trust and Encrypted Communication
│   │   ├── 14.3.2 — TLS for TCP-Based Protocols
│   │   ├── 14.3.3 — DTLS for Datagram Protocols
│   │   ├── 14.3.4 — Object Security for Constrained Environments
│   │   ├── 14.3.5 — MQTT and HTTP Authentication
│   │   ├── 14.3.6 — Network Segmentation and Firewall Policies
│   │   ├── 14.3.7 — Nonces, Sequence Numbers and Replay Protection
│   │   └── 14.3.8 — Secure Gateway-to-Cloud Connections
│   │
│   ├── Lesson 14.4 — Firmware, Hardware and Device Security
│   │   ├── 14.4.1 — Hardware Root of Trust
│   │   ├── 14.4.2 — Secure Boot and Firmware Authenticity
│   │   ├── 14.4.3 — Storage Encryption and Sensitive Configuration
│   │   ├── 14.4.4 — Secure Firmware Updates and Anti-Rollback
│   │   ├── 14.4.5 — Debug Interfaces and Production Access Control
│   │   ├── 14.4.6 — Secure Elements and Device Attestation
│   │   ├── 14.4.7 — Physical Security and Tamper Detection
│   │   └── 14.4.8 — Software Supply Chain Security and SBOMs
│   │
│   └── Lesson 14.5 — Security Operations and Data Privacy
│       ├── 14.5.1 — IoT Security Logging and Monitoring
│       ├── 14.5.2 — Vulnerability Management and Security Updates
│       ├── 14.5.3 — Authorized Security Testing and Configuration Auditing
│       ├── 14.5.4 — Incident Detection, Isolation and Recovery
│       ├── 14.5.5 — Data Minimization and Purpose Limitation
│       ├── 14.5.6 — Consent, Retention and Privacy-Preserving Processing
│       ├── 14.5.7 — IoT Security Standards and Compliance Fundamentals
│       └── 14.5.8 — Secure Device Disposal and Credential Removal
│
├── 15. Distributed IoT Systems, Reliability and System Design
│
│   ├── Lesson 15.1 — Distributed IoT Architecture
│   │   ├── 15.1.1 — Distributed Devices and Networked Services
│   │   ├── 15.1.2 — Synchronous and Asynchronous Communication
│   │   ├── 15.1.3 — Event-Driven Architecture
│   │   ├── 15.1.4 — Microservices and Service Boundaries
│   │   ├── 15.1.5 — Command and Telemetry Processing Separation
│   │   ├── 15.1.6 — Multi-Tenant IoT Architectures
│   │   └── 15.1.7 — Horizontal Scaling and Workload Distribution
│   │
│   ├── Lesson 15.2 — Reliable Messaging and State Consistency
│   │   ├── 15.2.1 — Partial Failures and Network Partitions
│   │   ├── 15.2.2 — At-Most-Once and At-Least-Once Delivery
│   │   ├── 15.2.3 — Delivery Guarantees and Exactly-Once Limitations
│   │   ├── 15.2.4 — Idempotent Message and Command Processing
│   │   ├── 15.2.5 — Message Deduplication and Ordering
│   │   ├── 15.2.6 — Eventual Consistency and State Reconciliation
│   │   └── 15.2.7 — Offline Device Queues and Data Replay
│   │
│   ├── Lesson 15.3 — IoT System Performance and Scalability
│   │   ├── 15.3.1 — Device Count and Message Throughput Estimation
│   │   ├── 15.3.2 — Payload Size and Network Bandwidth Calculations
│   │   ├── 15.3.3 — Connection Capacity and Concurrent Sessions
│   │   ├── 15.3.4 — Broker Clustering and Load Balancing
│   │   ├── 15.3.5 — Partitioning Telemetry Processing Workloads
│   │   ├── 15.3.6 — Rate Limiting and Traffic Burst Management
│   │   └── 15.3.7 — Storage Capacity and Infrastructure Cost Estimation
│   │
│   ├── Lesson 15.4 — IoT Testing and Observability
│   │   ├── 15.4.1 — Device-Level Unit and Integration Testing
│   │   ├── 15.4.2 — Virtual Devices and Fleet Simulation
│   │   ├── 15.4.3 — Hardware-in-the-Loop Testing
│   │   ├── 15.4.4 — Network Failure and Latency Simulation
│   │   ├── 15.4.5 — End-to-End Telemetry and Command Testing
│   │   ├── 15.4.6 — Logs, Metrics and Distributed Traces
│   │   └── 15.4.7 — Device Health and Service-Level Indicators
│   │
│   └── Lesson 15.5 — Operational Reliability and Disaster Recovery
│       ├── 15.5.1 — Service-Level Objectives and Availability Targets
│       ├── 15.5.2 — Retry Policies and Exponential Backoff
│       ├── 15.5.3 — Circuit Breakers and Graceful Degradation
│       ├── 15.5.4 — Gateway and Broker High Availability
│       ├── 15.5.5 — Infrastructure Backups and Recovery Objectives
│       ├── 15.5.6 — Automated Deployment and Configuration Management
│       ├── 15.5.7 — Incident Response and Operational Runbooks
│       └── 15.5.8 — Continuous Reliability and Lifecycle Evaluation
│
├── 16. Industrial Internet of Things and Digital Twins
│
│   ├── Lesson 16.1 — Industrial IoT and Industry 4.0
│   │   ├── 16.1.1 — Industrial IoT Versus Consumer IoT
│   │   ├── 16.1.2 — Industry 4.0 and Connected Manufacturing
│   │   ├── 16.1.3 — Operational Technology and Information Technology
│   │   ├── 16.1.4 — Industrial Sensors and Connected Machines
│   │   ├── 16.1.5 — Cyber-Physical Production Systems
│   │   ├── 16.1.6 — Deterministic Communication and Industrial Reliability
│   │   └── 16.1.7 — Brownfield and Greenfield IoT Integration
│   │
│   ├── Lesson 16.2 — Industrial Automation and Control Systems
│   │   ├── 16.2.1 — Programmable Logic Controllers
│   │   ├── 16.2.2 — Inputs, Outputs and PLC Scan Cycles
│   │   ├── 16.2.3 — Human-Machine Interfaces
│   │   ├── 16.2.4 — Supervisory Control and Data Acquisition
│   │   ├── 16.2.5 — Distributed Control Systems
│   │   ├── 16.2.6 — Industrial Control Loops and Feedback
│   │   ├── 16.2.7 — Integrating Read-Only Industrial Telemetry
│   │   └── 16.2.8 — Safety Interlocks and Independent Protection Systems
│   │
│   ├── Lesson 16.3 — Industrial Data Integration and Interoperability
│   │   ├── 16.3.1 — Industrial Automation Hierarchies
│   │   ├── 16.3.2 — Process Tags and Industrial Historians
│   │   ├── 16.3.3 — OPC UA Address Spaces and Subscriptions
│   │   ├── 16.3.4 — MQTT Sparkplug and Industrial State Models
│   │   ├── 16.3.5 — Unified Namespace Architecture
│   │   ├── 16.3.6 — Integrating MES and ERP Systems
│   │   ├── 16.3.7 — Industrial Edge Gateways and Protocol Conversion
│   │   └── 16.3.8 — Network Zoning and Authorized System Integration
│   │
│   ├── Lesson 16.4 — Digital Twin Architecture
│   │   ├── 16.4.1 — Physical Assets and Digital Representations
│   │   ├── 16.4.2 — Digital Models, Digital Shadows and Digital Twins
│   │   ├── 16.4.3 — Asset Models and Component Relationships
│   │   ├── 16.4.4 — Real-Time State Synchronization
│   │   ├── 16.4.5 — Sensor Data Integration and Model Calibration
│   │   ├── 16.4.6 — Simulation and Predictive Modeling
│   │   ├── 16.4.7 — What-If Analysis and Operational Optimization
│   │   └── 16.4.8 — Twin Validation and Model Lifecycle Management
│   │
│   └── Lesson 16.5 — Predictive Maintenance and Industrial Analytics
│       ├── 16.5.1 — Reactive, Preventive and Predictive Maintenance
│       ├── 16.5.2 — Equipment Condition Monitoring
│       ├── 16.5.3 — Vibration, Temperature and Current Measurements
│       ├── 16.5.4 — Signal Processing and Condition Indicators
│       ├── 16.5.5 — Fault Detection and Anomaly Classification
│       ├── 16.5.6 — Remaining Useful Life Estimation
│       ├── 16.5.7 — Overall Equipment Effectiveness
│       └── 16.5.8 — Maintenance Alerts and Human Verification
│
└── 17. Applied IoT Engineering and End-to-End Projects
    │
    ├── Lesson 17.1 — Smart Home and Building Monitoring System
    │   ├── 17.1.1 — Designing a Smart Building Device Architecture
    │   ├── 17.1.2 — Environmental and Occupancy Sensor Integration
    │   ├── 17.1.3 — Local Wireless Networking and Device Discovery
    │   ├── 17.1.4 — MQTT-Based Device Communication
    │   ├── 17.1.5 — Energy Monitoring and Data Visualization
    │   ├── 17.1.6 — Low-Voltage Automation and Rule-Based Control
    │   ├── 17.1.7 — Manual Overrides and Safe Device States
    │   └── 17.1.8 — Privacy, Connectivity and System Reliability Testing
    │
    ├── Lesson 17.2 — Smart Agriculture and Environmental Monitoring
    │   ├── 17.2.1 — Agricultural Monitoring Requirements
    │   ├── 17.2.2 — Soil Moisture and Environmental Sensor Networks
    │   ├── 17.2.3 — Designing Low-Power Remote Sensor Nodes
    │   ├── 17.2.4 — Long-Range LoRaWAN Telemetry
    │   ├── 17.2.5 — Timestamped Environmental Data Collection
    │   ├── 17.2.6 — Threshold-Based Irrigation Decision Logic
    │   ├── 17.2.7 — Offline Operation and Gateway Synchronization
    │   └── 17.2.8 — Evaluating Power Consumption and Sensor Reliability
    │
    ├── Lesson 17.3 — Connected Asset Tracking and Fleet Monitoring
    │   ├── 17.3.1 — Asset Identity and Tracking Requirements
    │   ├── 17.3.2 — GNSS and Motion Sensor Integration
    │   ├── 17.3.3 — Cellular and Long-Range Device Connectivity
    │   ├── 17.3.4 — Adaptive Location Reporting
    │   ├── 17.3.5 — Geographic Data Storage and Visualization
    │   ├── 17.3.6 — Geofencing and Event Notifications
    │   ├── 17.3.7 — Offline Tracking and Delayed Message Delivery
    │   └── 17.3.8 — Authorized Tracking, Data Privacy and Validation
    │
    ├── Lesson 17.4 — Industrial Equipment Condition Monitoring
    │   ├── 17.4.1 — Defining Equipment Monitoring Requirements
    │   ├── 17.4.2 — Integrating Vibration and Temperature Sensors
    │   ├── 17.4.3 — Collecting Equipment Condition Telemetry
    │   ├── 17.4.4 — Edge-Based Signal Processing
    │   ├── 17.4.5 — Anomaly Detection and Condition Indicators
    │   ├── 17.4.6 — Industrial Gateway and Cloud Integration
    │   ├── 17.4.7 — Monitoring Dashboards and Maintenance Notifications
    │   └── 17.4.8 — Evaluating Detection Accuracy and Reliability
    │
    └── Lesson 17.5 — End-to-End Production IoT Platform Capstone
        ├── 17.5.1 — Requirements Analysis and System Architecture
        ├── 17.5.2 — Hardware, Sensor and Connectivity Selection
        ├── 17.5.3 — Embedded Firmware and Device Communication
        ├── 17.5.4 — Device Provisioning and Secure Identity
        ├── 17.5.5 — Gateway and Edge Processing Integration
        ├── 17.5.6 — Cloud Messaging and Telemetry Ingestion
        ├── 17.5.7 — Data Storage, Analytics and Visualization
        ├── 17.5.8 — Remote Device Management and Secure Updates
        ├── 17.5.9 — Security, Performance and Resilience Testing
        └── 17.5.10 — Production Deployment, Monitoring and Documentation
```

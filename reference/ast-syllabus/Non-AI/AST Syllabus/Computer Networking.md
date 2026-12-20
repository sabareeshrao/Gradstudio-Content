# Computer Networking — Syllabus

**AST-style hierarchical knowledge tree | Beginner → Advanced**

- **Category:** Computer Science & System Architecture
- **Sections:** 26
- **Lessons:** 130
- **Sublessons:** 673
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Curriculum:** Independent and vendor-neutral

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.
- Treat Computer Networking as an independent curriculum, covering network theory, calculations, packet-level mechanisms, modern infrastructure and practical network engineering.

## Complete syllabus tree

```text
Computer Networking
│
├── 01. Computer Networking Fundamentals
│   │
│   ├── Lesson 1.1 — Introduction to Computer Networks
│   │   ├── 1.1.1 — What Is a Computer Network?
│   │   ├── 1.1.2 — Hosts, Nodes and Network Links
│   │   ├── 1.1.3 — Data Communication and Resource Sharing
│   │   ├── 1.1.4 — Network Interfaces and Communication Channels
│   │   └── 1.1.5 — Local Networks and Global Connectivity
│   │
│   ├── Lesson 1.2 — Network Types and Architectures
│   │   ├── 1.2.1 — Personal Area Networks
│   │   ├── 1.2.2 — Local and Wireless Local Area Networks
│   │   ├── 1.2.3 — Metropolitan and Wide Area Networks
│   │   ├── 1.2.4 — Client-Server Networks
│   │   └── 1.2.5 — Peer-to-Peer and Distributed Networks
│   │
│   ├── Lesson 1.3 — Network Topologies
│   │   ├── 1.3.1 — Point-to-Point and Bus Topologies
│   │   ├── 1.3.2 — Star and Ring Topologies
│   │   ├── 1.3.3 — Mesh and Tree Topologies
│   │   ├── 1.3.4 — Physical Versus Logical Topologies
│   │   └── 1.3.5 — Fault Tolerance and Topology Trade-Offs
│   │
│   ├── Lesson 1.4 — Network Devices and Their Responsibilities
│   │   ├── 1.4.1 — Network Interface Cards
│   │   ├── 1.4.2 — Repeaters, Hubs and Bridges
│   │   ├── 1.4.3 — Ethernet Switches
│   │   ├── 1.4.4 — Routers and Gateways
│   │   └── 1.4.5 — Access Points, Modems and Firewalls
│   │
│   └── Lesson 1.5 — Network Communication and Performance
│       ├── 1.5.1 — Simplex, Half-Duplex and Full-Duplex
│       ├── 1.5.2 — Unicast, Broadcast, Multicast and Anycast
│       ├── 1.5.3 — Bandwidth, Throughput and Goodput
│       ├── 1.5.4 — Latency, Jitter and Packet Loss
│       └── 1.5.5 — Transmission, Propagation, Processing and Queueing Delay
│
├── 02. Networking Models and Protocol Architecture
│   │
│   ├── Lesson 2.1 — Network Protocol Fundamentals
│   │   ├── 2.1.1 — Communication Rules and Standards
│   │   ├── 2.1.2 — Protocol Messages and Message Formats
│   │   ├── 2.1.3 — Protocol State and Handshakes
│   │   ├── 2.1.4 — Layering and Separation of Responsibilities
│   │   └── 2.1.5 — IETF, IEEE and Network Standards
│   │
│   ├── Lesson 2.2 — OSI Reference Model
│   │   ├── 2.2.1 — Physical Layer
│   │   ├── 2.2.2 — Data Link Layer
│   │   ├── 2.2.3 — Network Layer
│   │   ├── 2.2.4 — Transport Layer
│   │   ├── 2.2.5 — Session and Presentation Layers
│   │   └── 2.2.6 — Application Layer
│   │
│   ├── Lesson 2.3 — TCP/IP Protocol Suite
│   │   ├── 2.3.1 — Network Access Layer
│   │   ├── 2.3.2 — Internet Layer
│   │   ├── 2.3.3 — Transport Layer
│   │   ├── 2.3.4 — Application Layer
│   │   └── 2.3.5 — TCP/IP Versus OSI Models
│   │
│   ├── Lesson 2.4 — Encapsulation and Decapsulation
│   │   ├── 2.4.1 — Application Messages and Payloads
│   │   ├── 2.4.2 — Transport Segments and Datagrams
│   │   ├── 2.4.3 — Network Packets
│   │   ├── 2.4.4 — Data Link Frames and Physical Bits
│   │   └── 2.4.5 — Header Processing Across Network Layers
│   │
│   └── Lesson 2.5 — Packet Switching and End-to-End Communication
│       ├── 2.5.1 — Circuit Switching Versus Packet Switching
│       ├── 2.5.2 — Store-and-Forward Packet Processing
│       ├── 2.5.3 — Hop-by-Hop and End-to-End Delivery
│       ├── 2.5.4 — MAC Addresses, IP Addresses and Ports
│       └── 2.5.5 — Complete Host-to-Host Packet Journey
│
├── 03. Physical Layer and Data Transmission
│   │
│   ├── Lesson 3.1 — Signals and Digital Communication
│   │   ├── 3.1.1 — Analog and Digital Signals
│   │   ├── 3.1.2 — Amplitude, Frequency and Phase
│   │   ├── 3.1.3 — Signal Encoding and Modulation
│   │   ├── 3.1.4 — Bit Rate and Symbol Rate
│   │   └── 3.1.5 — Signal Recovery and Clock Synchronization
│   │
│   ├── Lesson 3.2 — Transmission Media
│   │   ├── 3.2.1 — Twisted-Pair Copper Cables
│   │   ├── 3.2.2 — Coaxial Cables
│   │   ├── 3.2.3 — Single-Mode and Multimode Fiber
│   │   ├── 3.2.4 — Radio and Microwave Transmission
│   │   └── 3.2.5 — Media Capacity, Distance and Interference
│   │
│   ├── Lesson 3.3 — Physical Network Interfaces
│   │   ├── 3.3.1 — Ethernet Connectors and Cable Categories
│   │   ├── 3.3.2 — Optical Connectors and Transceivers
│   │   ├── 3.3.3 — SFP and QSFP Modules
│   │   ├── 3.3.4 — Link Negotiation and Duplex Configuration
│   │   └── 3.3.5 — Power over Ethernet
│   │
│   ├── Lesson 3.4 — Transmission Capacity and Multiplexing
│   │   ├── 3.4.1 — Channel Bandwidth and Noise
│   │   ├── 3.4.2 — Nyquist Data Rate
│   │   ├── 3.4.3 — Shannon Channel Capacity
│   │   ├── 3.4.4 — Frequency and Time Division Multiplexing
│   │   └── 3.4.5 — Wavelength Division and Statistical Multiplexing
│   │
│   └── Lesson 3.5 — Physical Layer Errors and Reliability
│       ├── 3.5.1 — Attenuation and Signal Distortion
│       ├── 3.5.2 — Crosstalk and Electromagnetic Interference
│       ├── 3.5.3 — Signal-to-Noise Ratio
│       ├── 3.5.4 — Bit Error Rate and Forward Error Correction
│       └── 3.5.5 — Physical Link Testing and Error Counters
│
├── 04. Data Link Layer and Medium Access Control
│   │
│   ├── Lesson 4.1 — Data Link Layer Fundamentals
│   │   ├── 4.1.1 — Node-to-Node Communication
│   │   ├── 4.1.2 — Logical Link Control and MAC Sublayers
│   │   ├── 4.1.3 — Frame Boundaries and Framing Methods
│   │   ├── 4.1.4 — Physical Addressing
│   │   └── 4.1.5 — Link-Level Delivery and Error Detection
│   │
│   ├── Lesson 4.2 — MAC Addressing
│   │   ├── 4.2.1 — MAC Address Structure
│   │   ├── 4.2.2 — Organizationally Unique Identifiers
│   │   ├── 4.2.3 — Universal and Locally Administered Addresses
│   │   ├── 4.2.4 — Unicast, Multicast and Broadcast MAC Addresses
│   │   └── 4.2.5 — MAC Address Learning and Local Network Delivery
│   │
│   ├── Lesson 4.3 — Data Link Error Detection and Correction
│   │   ├── 4.3.1 — Single-Bit and Burst Errors
│   │   ├── 4.3.2 — Parity Checking
│   │   ├── 4.3.3 — Checksums
│   │   ├── 4.3.4 — Cyclic Redundancy Check
│   │   └── 4.3.5 — Hamming Codes and Error Correction
│   │
│   ├── Lesson 4.4 — Link-Level Flow and Error Control
│   │   ├── 4.4.1 — Sender and Receiver Synchronization
│   │   ├── 4.4.2 — Stop-and-Wait Protocol
│   │   ├── 4.4.3 — Sliding Window Protocols
│   │   ├── 4.4.4 — Go-Back-N ARQ
│   │   └── 4.4.5 — Selective Repeat ARQ
│   │
│   └── Lesson 4.5 — Medium Access Control Protocols
│       ├── 4.5.1 — Shared Communication Channels
│       ├── 4.5.2 — Pure and Slotted ALOHA
│       ├── 4.5.3 — Carrier Sense Multiple Access
│       ├── 4.5.4 — CSMA/CD and Collision Handling
│       └── 4.5.5 — CSMA/CA and Collision Avoidance
│
├── 05. Ethernet and Layer 2 Switching
│   │
│   ├── Lesson 5.1 — Ethernet Fundamentals
│   │   ├── 5.1.1 — IEEE 802.3 Ethernet
│   │   ├── 5.1.2 — Ethernet Network Speeds
│   │   ├── 5.1.3 — Shared and Switched Ethernet
│   │   ├── 5.1.4 — Ethernet Link Characteristics
│   │   └── 5.1.5 — Collision Domains and Broadcast Domains
│   │
│   ├── Lesson 5.2 — Ethernet Frame Structure
│   │   ├── 5.2.1 — Preamble and Start Frame Delimiter
│   │   ├── 5.2.2 — Source and Destination MAC Addresses
│   │   ├── 5.2.3 — EtherType and Length Fields
│   │   ├── 5.2.4 — Payload, Padding and Frame Check Sequence
│   │   └── 5.2.5 — Frame Sizes, MTU and Jumbo Frames
│   │
│   ├── Lesson 5.3 — Ethernet Switching Mechanisms
│   │   ├── 5.3.1 — MAC Address Tables
│   │   ├── 5.3.2 — Source MAC Address Learning
│   │   ├── 5.3.3 — Known and Unknown Unicast Forwarding
│   │   ├── 5.3.4 — Flooding and Frame Filtering
│   │   └── 5.3.5 — MAC Table Aging and Entry Updates
│   │
│   ├── Lesson 5.4 — Switching Architecture and Performance
│   │   ├── 5.4.1 — Store-and-Forward Switching
│   │   ├── 5.4.2 — Cut-Through Switching
│   │   ├── 5.4.3 — Switch Fabrics and Port Buffers
│   │   ├── 5.4.4 — Forwarding Rate and Switching Capacity
│   │   └── 5.4.5 — Hardware Forwarding and ASICs
│   │
│   └── Lesson 5.5 — Ethernet Network Design and Verification
│       ├── 5.5.1 — Connecting Hosts and Switches
│       ├── 5.5.2 — Access and Uplink Connections
│       ├── 5.5.3 — Layer 2 Loop Risks
│       ├── 5.5.4 — Inspecting Interface and MAC Table Information
│       └── 5.5.5 — Tracing Ethernet Frame Delivery
│
├── 06. VLANs, Spanning Tree and Layer 2 Redundancy
│   │
│   ├── Lesson 6.1 — Virtual Local Area Networks
│   │   ├── 6.1.1 — Logical Network Segmentation
│   │   ├── 6.1.2 — VLAN Identifiers and Broadcast Domains
│   │   ├── 6.1.3 — Access Port Configuration
│   │   ├── 6.1.4 — Trunk Ports and Shared Links
│   │   └── 6.1.5 — Data, Voice and Management VLANs
│   │
│   ├── Lesson 6.2 — VLAN Tagging and Inter-VLAN Routing
│   │   ├── 6.2.1 — IEEE 802.1Q Frame Tagging
│   │   ├── 6.2.2 — Tagged and Untagged Ethernet Frames
│   │   ├── 6.2.3 — Native VLAN and Port VLAN Identifiers
│   │   ├── 6.2.4 — Router-on-a-Stick Architecture
│   │   └── 6.2.5 — Switched Virtual Interfaces and Layer 3 Switching
│   │
│   ├── Lesson 6.3 — Spanning Tree Protocol
│   │   ├── 6.3.1 — Switching Loops and Broadcast Storms
│   │   ├── 6.3.2 — Bridge Protocol Data Units
│   │   ├── 6.3.3 — Root Bridge Election
│   │   ├── 6.3.4 — Path Costs and Port Roles
│   │   └── 6.3.5 — Loop-Free Forwarding Topology
│   │
│   ├── Lesson 6.4 — Rapid and Multiple Spanning Tree
│   │   ├── 6.4.1 — Traditional STP Port States
│   │   ├── 6.4.2 — Rapid Spanning Tree Protocol
│   │   ├── 6.4.3 — Alternate Ports and Rapid Convergence
│   │   ├── 6.4.4 — Multiple Spanning Tree Instances
│   │   └── 6.4.5 — Edge Ports, BPDU Guard and Loop Protection
│   │
│   └── Lesson 6.5 — Link Aggregation and Layer 2 Resilience
│       ├── 6.5.1 — Link Aggregation Fundamentals
│       ├── 6.5.2 — Static Aggregation and LACP
│       ├── 6.5.3 — Link Selection and Traffic Distribution
│       ├── 6.5.4 — Link Failure and Redundant Paths
│       └── 6.5.5 — VLAN, STP and Aggregation Troubleshooting
│
├── 07. IPv4 Addressing and Subnetting
│   │
│   ├── Lesson 7.1 — IPv4 Address Fundamentals
│   │   ├── 7.1.1 — Logical Network Addressing
│   │   ├── 7.1.2 — IPv4 Address Structure
│   │   ├── 7.1.3 — Binary and Dotted-Decimal Representation
│   │   ├── 7.1.4 — Network and Host Portions
│   │   └── 7.1.5 — Historical Classful Addressing
│   │
│   ├── Lesson 7.2 — IPv4 Address Types and Allocation
│   │   ├── 7.2.1 — Public and Private IPv4 Addresses
│   │   ├── 7.2.2 — Network and Directed Broadcast Addresses
│   │   ├── 7.2.3 — Loopback and Link-Local Addresses
│   │   ├── 7.2.4 — Multicast and Special-Purpose Address Ranges
│   │   └── 7.2.5 — Global Address Allocation and Address Exhaustion
│   │
│   ├── Lesson 7.3 — Subnet Masks and CIDR
│   │   ├── 7.3.1 — Binary Subnet Masks
│   │   ├── 7.3.2 — Prefix Length and CIDR Notation
│   │   ├── 7.3.3 — Applying Bitwise AND to IP Addresses
│   │   ├── 7.3.4 — Determining Network and Host Membership
│   │   └── 7.3.5 — Subnet Size and Host Capacity Calculations
│   │
│   ├── Lesson 7.4 — Subnetting Calculations
│   │   ├── 7.4.1 — Borrowing Host Bits
│   │   ├── 7.4.2 — Calculating Subnet Counts
│   │   ├── 7.4.3 — Finding Subnet Boundaries
│   │   ├── 7.4.4 — Computing Network, Host and Broadcast Ranges
│   │   ├── 7.4.5 — Point-to-Point /31 and Host /32 Prefixes
│   │   └── 7.4.6 — Solving Subnetting and Address Allocation Problems
│   │
│   └── Lesson 7.5 — VLSM and Route Summarization
│       ├── 7.5.1 — Fixed-Length and Variable-Length Subnet Masks
│       ├── 7.5.2 — Allocating Different-Sized Subnets
│       ├── 7.5.3 — Address Alignment and Overlap Prevention
│       ├── 7.5.4 — Supernetting and Common Prefix Calculation
│       └── 7.5.5 — Designing Hierarchical IPv4 Address Plans
│
├── 08. IPv6 Addressing and Network Operation
│   │
│   ├── Lesson 8.1 — IPv6 Address Fundamentals
│   │   ├── 8.1.1 — IPv4 Limitations and IPv6 Address Space
│   │   ├── 8.1.2 — 128-Bit Address Representation
│   │   ├── 8.1.3 — Hexadecimal Groups
│   │   ├── 8.1.4 — Leading Zero Omission and Zero Compression
│   │   └── 8.1.5 — IPv6 Prefix Lengths and Subnet Identifiers
│   │
│   ├── Lesson 8.2 — IPv6 Address Types and Scopes
│   │   ├── 8.2.1 — Global Unicast Addresses
│   │   ├── 8.2.2 — Link-Local Addresses
│   │   ├── 8.2.3 — Unique Local Addresses
│   │   ├── 8.2.4 — Multicast and Anycast Addresses
│   │   └── 8.2.5 — Loopback, Unspecified and Special Addresses
│   │
│   ├── Lesson 8.3 — IPv6 Subnetting and Address Planning
│   │   ├── 8.3.1 — Global Routing Prefix and Subnet ID
│   │   ├── 8.3.2 — Interface Identifiers
│   │   ├── 8.3.3 — Common /64 Subnet Design
│   │   ├── 8.3.4 — Prefix Delegation and Hierarchical Allocation
│   │   └── 8.3.5 — IPv6 Subnetting Calculations
│   │
│   ├── Lesson 8.4 — IPv6 Neighbor Discovery
│   │   ├── 8.4.1 — ICMPv6 Neighbor Discovery Messages
│   │   ├── 8.4.2 — Neighbor Solicitation and Advertisement
│   │   ├── 8.4.3 — Router Solicitation and Advertisement
│   │   ├── 8.4.4 — Duplicate Address Detection
│   │   └── 8.4.5 — Neighbor Cache and Reachability Detection
│   │
│   └── Lesson 8.5 — IPv6 Autoconfiguration and Transition
│       ├── 8.5.1 — Stateless Address Autoconfiguration
│       ├── 8.5.2 — Stable and Temporary Interface Identifiers
│       ├── 8.5.3 — DHCPv6 Address and Configuration Assignment
│       ├── 8.5.4 — Dual-Stack and Tunneling Approaches
│       └── 8.5.5 — NAT64 and DNS64 Translation
│
├── 09. Internet Protocol and Packet Delivery Mechanisms
│   │
│   ├── Lesson 9.1 — IPv4 Packet Structure
│   │   ├── 9.1.1 — IPv4 Version and Header Length
│   │   ├── 9.1.2 — Source and Destination Addresses
│   │   ├── 9.1.3 — Total Length and Protocol Fields
│   │   ├── 9.1.4 — Time to Live and Header Checksum
│   │   └── 9.1.5 — Identification, Flags and Fragment Offset
│   │
│   ├── Lesson 9.2 — IPv6 Packet Structure
│   │   ├── 9.2.1 — IPv6 Fixed Header
│   │   ├── 9.2.2 — Traffic Class and Flow Label
│   │   ├── 9.2.3 — Payload Length and Next Header
│   │   ├── 9.2.4 — Hop Limit and Extension Headers
│   │   └── 9.2.5 — IPv4 and IPv6 Header Comparison
│   │
│   ├── Lesson 9.3 — Address Resolution Protocol
│   │   ├── 9.3.1 — Mapping IPv4 Addresses to MAC Addresses
│   │   ├── 9.3.2 — ARP Request Broadcasting
│   │   ├── 9.3.3 — ARP Replies and Cache Entries
│   │   ├── 9.3.4 — Gratuitous and Proxy ARP
│   │   └── 9.3.5 — ARP Resolution for Local and Remote Destinations
│   │
│   ├── Lesson 9.4 — Internet Control Message Protocol
│   │   ├── 9.4.1 — Network Error and Control Messages
│   │   ├── 9.4.2 — Echo Request and Echo Reply
│   │   ├── 9.4.3 — Destination Unreachable Messages
│   │   ├── 9.4.4 — Time Exceeded Messages and Traceroute
│   │   └── 9.4.5 — ICMPv4 and ICMPv6 Roles
│   │
│   └── Lesson 9.5 — Fragmentation and Path MTU Discovery
│       ├── 9.5.1 — Maximum Transmission Unit
│       ├── 9.5.2 — IPv4 Fragmentation and Reassembly
│       ├── 9.5.3 — Fragment Offset and Identification Calculations
│       ├── 9.5.4 — IPv6 Source Fragmentation
│       └── 9.5.5 — Path MTU Discovery and MTU Black Holes
│
├── 10. Routing Fundamentals and IP Forwarding
│   │
│   ├── Lesson 10.1 — Router Architecture and Forwarding
│   │   ├── 10.1.1 — Router Interfaces and Network Boundaries
│   │   ├── 10.1.2 — Control Plane and Data Plane
│   │   ├── 10.1.3 — Routing Information and Forwarding Tables
│   │   ├── 10.1.4 — Input, Lookup and Output Processing
│   │   └── 10.1.5 — Packet Header Changes Across Router Hops
│   │
│   ├── Lesson 10.2 — Routing Tables and Route Selection
│   │   ├── 10.2.1 — Destination Prefixes and Next Hops
│   │   ├── 10.2.2 — Connected, Static and Dynamic Routes
│   │   ├── 10.2.3 — Longest Prefix Matching
│   │   ├── 10.2.4 — Route Preference and Routing Metrics
│   │   └── 10.2.5 — Recursive Next-Hop Resolution
│   │
│   ├── Lesson 10.3 — Static and Default Routing
│   │   ├── 10.3.1 — Manually Configured Routes
│   │   ├── 10.3.2 — Next-Hop and Exit-Interface Routes
│   │   ├── 10.3.3 — Default Routes and Default Gateways
│   │   ├── 10.3.4 — Floating Static Routes
│   │   └── 10.3.5 — Static Route Verification and Troubleshooting
│   │
│   ├── Lesson 10.4 — Routing Algorithm Fundamentals
│   │   ├── 10.4.1 — Networks as Weighted Graphs
│   │   ├── 10.4.2 — Distance Vector Routing
│   │   ├── 10.4.3 — Link State Routing
│   │   ├── 10.4.4 — Path Vector Routing
│   │   └── 10.4.5 — Routing Convergence and Loop Prevention
│   │
│   └── Lesson 10.5 — Advanced IP Forwarding
│       ├── 10.5.1 — Equal-Cost Multipath
│       ├── 10.5.2 — Flow-Based Load Distribution
│       ├── 10.5.3 — Policy-Based Routing
│       ├── 10.5.4 — Virtual Routing and Forwarding Instances
│       └── 10.5.5 — First-Hop Redundancy with VRRP and HSRP
│
├── 11. Interior Gateway Routing Protocols
│   │
│   ├── Lesson 11.1 — Dynamic Routing Fundamentals
│   │   ├── 11.1.1 — Autonomous Systems and Routing Domains
│   │   ├── 11.1.2 — Interior and Exterior Gateway Protocols
│   │   ├── 11.1.3 — Routing Neighbor Relationships
│   │   ├── 11.1.4 — Route Advertisement and Withdrawal
│   │   └── 11.1.5 — Routing Metrics and Convergence
│   │
│   ├── Lesson 11.2 — RIP and Distance Vector Routing
│   │   ├── 11.2.1 — Bellman-Ford Routing Computation
│   │   ├── 11.2.2 — RIP Versions and Hop Count Metrics
│   │   ├── 11.2.3 — Periodic and Triggered Routing Updates
│   │   ├── 11.2.4 — Count-to-Infinity Problem
│   │   └── 11.2.5 — Split Horizon and Route Poisoning
│   │
│   ├── Lesson 11.3 — OSPF Fundamentals
│   │   ├── 11.3.1 — Link State Advertisements
│   │   ├── 11.3.2 — Neighbor Discovery and Adjacencies
│   │   ├── 11.3.3 — Link State Database Synchronization
│   │   ├── 11.3.4 — Dijkstra's Shortest Path First Algorithm
│   │   ├── 11.3.5 — OSPF Cost and Route Calculation
│   │   └── 11.3.6 — Designated and Backup Designated Routers
│   │
│   ├── Lesson 11.4 — Advanced OSPF and IS-IS
│   │   ├── 11.4.1 — OSPF Areas and Backbone Area
│   │   ├── 11.4.2 — Area Border and Autonomous System Boundary Routers
│   │   ├── 11.4.3 — OSPF LSA Types and Route Summarization
│   │   ├── 11.4.4 — OSPFv3 and Address Families
│   │   ├── 11.4.5 — IS-IS Levels and Link State Processing
│   │   └── 11.4.6 — Comparing OSPF and IS-IS
│   │
│   └── Lesson 11.5 — EIGRP and Routing Interoperability
│       ├── 11.5.1 — EIGRP Neighbor and Topology Tables
│       ├── 11.5.2 — Composite Routing Metrics
│       ├── 11.5.3 — Diffusing Update Algorithm
│       ├── 11.5.4 — Successors and Feasible Successors
│       ├── 11.5.5 — Route Redistribution and Filtering
│       └── 11.5.6 — Interior Routing Protocol Selection
│
├── 12. BGP and Internet Routing Architecture
│   │
│   ├── Lesson 12.1 — Global Internet Routing
│   │   ├── 12.1.1 — Autonomous System Numbers
│   │   ├── 12.1.2 — Internet Service Provider Networks
│   │   ├── 12.1.3 — Transit and Peering Relationships
│   │   ├── 12.1.4 — Internet Exchange Points
│   │   └── 12.1.5 — Interdomain Routing and Routing Policies
│   │
│   ├── Lesson 12.2 — Border Gateway Protocol Fundamentals
│   │   ├── 12.2.1 — BGP Path Vector Operation
│   │   ├── 12.2.2 — External and Internal BGP
│   │   ├── 12.2.3 — BGP Neighbor Sessions
│   │   ├── 12.2.4 — OPEN, UPDATE, KEEPALIVE and NOTIFICATION Messages
│   │   └── 12.2.5 — BGP Routing Information Bases
│   │
│   ├── Lesson 12.3 — BGP Attributes and Route Selection
│   │   ├── 12.3.1 — AS_PATH and Loop Prevention
│   │   ├── 12.3.2 — NEXT_HOP and ORIGIN Attributes
│   │   ├── 12.3.3 — LOCAL_PREF and MED
│   │   ├── 12.3.4 — BGP Communities
│   │   └── 12.3.5 — Best-Path Selection and Implementation Differences
│   │
│   ├── Lesson 12.4 — BGP Scalability and Traffic Policies
│   │   ├── 12.4.1 — Internal BGP Full-Mesh Requirements
│   │   ├── 12.4.2 — Route Reflectors and Confederations
│   │   ├── 12.4.3 — Prefix Filtering and Route Aggregation
│   │   ├── 12.4.4 — Import and Export Routing Policies
│   │   └── 12.4.5 — Multihoming and Traffic Engineering
│   │
│   └── Lesson 12.5 — BGP Reliability and Routing Security
│       ├── 12.5.1 — Route Leaks and Prefix Hijacking Fundamentals
│       ├── 12.5.2 — Prefix Limits and Route Filtering
│       ├── 12.5.3 — Internet Routing Registries
│       ├── 12.5.4 — RPKI and Route Origin Validation
│       └── 12.5.5 — Routing Monitoring, Failover and Incident Prevention
│
├── 13. Transport Layer and TCP
│   │
│   ├── Lesson 13.1 — Transport Layer Fundamentals
│   │   ├── 13.1.1 — Process-to-Process Communication
│   │   ├── 13.1.2 — Port Numbers and Transport Endpoints
│   │   ├── 13.1.3 — Multiplexing and Demultiplexing
│   │   ├── 13.1.4 — Connection-Oriented and Connectionless Transport
│   │   └── 13.1.5 — Reliable and Best-Effort Delivery
│   │
│   ├── Lesson 13.2 — TCP Segment Structure and Connection Lifecycle
│   │   ├── 13.2.1 — TCP Source and Destination Ports
│   │   ├── 13.2.2 — Sequence and Acknowledgment Numbers
│   │   ├── 13.2.3 — TCP Flags, Options and Window Fields
│   │   ├── 13.2.4 — Three-Way Handshake
│   │   ├── 13.2.5 — Connection Termination and Reset
│   │   └── 13.2.6 — TCP State Machine and TIME_WAIT
│   │
│   ├── Lesson 13.3 — TCP Reliable Data Transfer
│   │   ├── 13.3.1 — Byte Streams and Segmentation
│   │   ├── 13.3.2 — Sequence Number Ordering
│   │   ├── 13.3.3 — Cumulative and Selective Acknowledgments
│   │   ├── 13.3.4 — Retransmission Timers
│   │   ├── 13.3.5 — Duplicate Acknowledgments and Fast Retransmit
│   │   └── 13.3.6 — Out-of-Order Delivery and Reassembly
│   │
│   ├── Lesson 13.4 — TCP Flow and Congestion Control
│   │   ├── 13.4.1 — Receiver Windows and Flow Control
│   │   ├── 13.4.2 — Congestion Window
│   │   ├── 13.4.3 — Slow Start
│   │   ├── 13.4.4 — Congestion Avoidance
│   │   ├── 13.4.5 — Fast Recovery and Loss Response
│   │   └── 13.4.6 — Flow Control Versus Congestion Control
│   │
│   └── Lesson 13.5 — Advanced TCP Performance
│       ├── 13.5.1 — Round-Trip Time and Retransmission Timeout Estimation
│       ├── 13.5.2 — Maximum Segment Size and Window Scaling
│       ├── 13.5.3 — Bandwidth-Delay Product
│       ├── 13.5.4 — Nagle's Algorithm and Delayed Acknowledgments
│       ├── 13.5.5 — Reno, CUBIC and BBR Congestion Control Concepts
│       └── 13.5.6 — TCP Connection and Throughput Diagnostics
│
├── 14. UDP, QUIC and Transport Communication
│   │
│   ├── Lesson 14.1 — UDP Fundamentals
│   │   ├── 14.1.1 — Connectionless Datagram Delivery
│   │   ├── 14.1.2 — UDP Header and Length Field
│   │   ├── 14.1.3 — UDP Checksum
│   │   ├── 14.1.4 — Delivery, Ordering and Duplication Characteristics
│   │   └── 14.1.5 — TCP Versus UDP Selection
│   │
│   ├── Lesson 14.2 — Real-Time Transport Protocols
│   │   ├── 14.2.1 — Real-Time Audio and Video Transport
│   │   ├── 14.2.2 — RTP Sequence Numbers and Timestamps
│   │   ├── 14.2.3 — RTCP Feedback and Reception Reports
│   │   ├── 14.2.4 — Jitter Buffers and Packet Reordering
│   │   └── 14.2.5 — Latency, Loss and Media Quality Trade-Offs
│   │
│   ├── Lesson 14.3 — QUIC Transport Protocol
│   │   ├── 14.3.1 — Limitations of Traditional TCP-Based Transport
│   │   ├── 14.3.2 — UDP-Based QUIC Architecture
│   │   ├── 14.3.3 — Integrated TLS Handshake
│   │   ├── 14.3.4 — Independent Multiplexed Streams
│   │   └── 14.3.5 — Connection IDs and Connection Migration
│   │
│   ├── Lesson 14.4 — Advanced Transport Mechanisms
│   │   ├── 14.4.1 — QUIC Loss Detection and Congestion Control
│   │   ├── 14.4.2 — Zero-RTT Resumption and Replay Considerations
│   │   ├── 14.4.3 — SCTP Multistreaming and Multihoming
│   │   ├── 14.4.4 — Multipath TCP
│   │   └── 14.4.5 — Comparing Transport Protocol Capabilities
│   │
│   └── Lesson 14.5 — Socket Programming and Transport APIs
│       ├── 14.5.1 — Socket Addresses and Endpoints
│       ├── 14.5.2 — bind, listen, accept and connect
│       ├── 14.5.3 — Stream and Datagram Send-Receive Operations
│       ├── 14.5.4 — Blocking, Nonblocking and Asynchronous Sockets
│       └── 14.5.5 — Building and Tracing Client-Server Communication
│
├── 15. DNS, DHCP and Core Network Services
│   │
│   ├── Lesson 15.1 — Domain Name System Fundamentals
│   │   ├── 15.1.1 — Domain Names and IP Address Resolution
│   │   ├── 15.1.2 — Hierarchical DNS Namespace
│   │   ├── 15.1.3 — Root and Top-Level Domain Servers
│   │   ├── 15.1.4 — Authoritative Servers and Recursive Resolvers
│   │   └── 15.1.5 — Recursive and Iterative DNS Queries
│   │
│   ├── Lesson 15.2 — DNS Records and Zone Management
│   │   ├── 15.2.1 — A and AAAA Records
│   │   ├── 15.2.2 — CNAME and Alias Resolution
│   │   ├── 15.2.3 — MX, TXT and SRV Records
│   │   ├── 15.2.4 — NS and SOA Records
│   │   ├── 15.2.5 — Forward and Reverse Lookup Zones
│   │   └── 15.2.6 — Delegation and Authoritative Zone Transfers
│   │
│   ├── Lesson 15.3 — DNS Caching, Security and Reliability
│   │   ├── 15.3.1 — Time to Live and DNS Caching
│   │   ├── 15.3.2 — Negative Caching
│   │   ├── 15.3.3 — DNSSEC Validation and Chain of Trust
│   │   ├── 15.3.4 — DNS over TLS and DNS over HTTPS
│   │   └── 15.3.5 — DNS Failure Diagnosis and Resolver Redundancy
│   │
│   ├── Lesson 15.4 — Dynamic Host Configuration Protocol
│   │   ├── 15.4.1 — Static and Dynamic IP Address Assignment
│   │   ├── 15.4.2 — DHCP Discover, Offer, Request and Acknowledge
│   │   ├── 15.4.3 — Address Pools, Leases and Reservations
│   │   ├── 15.4.4 — DHCP Renewal and Rebinding
│   │   ├── 15.4.5 — DHCP Relay Agents
│   │   └── 15.4.6 — DHCPv4 and DHCPv6 Configuration Differences
│   │
│   └── Lesson 15.5 — Time Synchronization and Network Discovery
│       ├── 15.5.1 — Network Time Protocol
│       ├── 15.5.2 — Clock Strata, Offset and Delay
│       ├── 15.5.3 — Precision Time Protocol
│       ├── 15.5.4 — Multicast DNS and Service Discovery
│       └── 15.5.5 — Diagnosing DNS, DHCP and Time Synchronization
│
├── 16. Application Layer Protocols and Internet Services
│   │
│   ├── Lesson 16.1 — HTTP Communication Fundamentals
│   │   ├── 16.1.1 — URLs, Clients and Web Servers
│   │   ├── 16.1.2 — HTTP Requests and Responses
│   │   ├── 16.1.3 — HTTP Methods and Status Codes
│   │   ├── 16.1.4 — Message Headers and Bodies
│   │   └── 16.1.5 — Persistent Connections and Content Negotiation
│   │
│   ├── Lesson 16.2 — Modern HTTP and Web Communication
│   │   ├── 16.2.1 — HTTP/1.1 Connection Management
│   │   ├── 16.2.2 — HTTP/2 Binary Framing and Multiplexing
│   │   ├── 16.2.3 — HTTP/3 over QUIC
│   │   ├── 16.2.4 — WebSocket and Server-Sent Events
│   │   └── 16.2.5 — HTTP Caching, Compression and Proxy Behavior
│   │
│   ├── Lesson 16.3 — TLS and HTTPS
│   │   ├── 16.3.1 — Symmetric and Asymmetric Cryptography Concepts
│   │   ├── 16.3.2 — Digital Certificates and Public Key Infrastructure
│   │   ├── 16.3.3 — TLS Handshake and Session Key Establishment
│   │   ├── 16.3.4 — Certificate Validation and Hostname Verification
│   │   ├── 16.3.5 — SNI and ALPN Negotiation
│   │   └── 16.3.6 — Encrypted HTTP Data Transfer
│   │
│   ├── Lesson 16.4 — File Transfer and Remote Access Protocols
│   │   ├── 16.4.1 — FTP Control and Data Connections
│   │   ├── 16.4.2 — Active and Passive FTP
│   │   ├── 16.4.3 — SSH and SFTP
│   │   ├── 16.4.4 — TFTP and Network Boot Fundamentals
│   │   └── 16.4.5 — SMB and NFS Network File Sharing
│   │
│   └── Lesson 16.5 — Messaging and Management Protocols
│       ├── 16.5.1 — SMTP Email Transfer
│       ├── 16.5.2 — POP3 and IMAP Email Retrieval
│       ├── 16.5.3 — Email Routing with DNS MX Records
│       ├── 16.5.4 — MQTT and Publish-Subscribe Communication
│       └── 16.5.5 — SNMP and Network Management Communication
│
├── 17. Wireless and Mobile Networking
│   │
│   ├── Lesson 17.1 — Wireless Communication Fundamentals
│   │   ├── 17.1.1 — Radio Waves and Frequency Bands
│   │   ├── 17.1.2 — Wireless Propagation and Signal Attenuation
│   │   ├── 17.1.3 — Antenna Gain and Coverage
│   │   ├── 17.1.4 — Signal Strength and Signal-to-Noise Ratio
│   │   └── 17.1.5 — Interference, Multipath and Channel Capacity
│   │
│   ├── Lesson 17.2 — Wi-Fi Standards and Network Architecture
│   │   ├── 17.2.1 — IEEE 802.11 Wireless Networking
│   │   ├── 17.2.2 — Wi-Fi Generations and Frequency Bands
│   │   ├── 17.2.3 — Access Points, Stations and SSIDs
│   │   ├── 17.2.4 — BSS, ESS and Distribution Systems
│   │   └── 17.2.5 — Channel Widths, MIMO and OFDMA
│   │
│   ├── Lesson 17.3 — Wi-Fi Communication Mechanisms
│   │   ├── 17.3.1 — Wireless Management, Control and Data Frames
│   │   ├── 17.3.2 — Beaconing and Network Discovery
│   │   ├── 17.3.3 — Authentication and Association
│   │   ├── 17.3.4 — CSMA/CA, Backoff and Acknowledgments
│   │   └── 17.3.5 — Hidden Node Problems and RTS/CTS
│   │
│   ├── Lesson 17.4 — Wireless Security and Enterprise Wi-Fi
│   │   ├── 17.4.1 — WEP and Legacy Security Limitations
│   │   ├── 17.4.2 — WPA2 and WPA3 Security
│   │   ├── 17.4.3 — Personal and Enterprise Authentication
│   │   ├── 17.4.4 — Wireless Controllers and Access Point Management
│   │   └── 17.4.5 — Roaming, Handoffs and Wireless Segmentation
│   │
│   └── Lesson 17.5 — Cellular and Short-Range Networks
│       ├── 17.5.1 — Cellular Base Stations and Core Networks
│       ├── 17.5.2 — LTE and 5G Network Architecture
│       ├── 17.5.3 — Subscriber Identity and Mobility Management
│       ├── 17.5.4 — Bluetooth, Zigbee and Thread Networking
│       └── 17.5.5 — Low-Power IoT and Wireless Mesh Networks
│
├── 18. Wide Area Networks, Tunneling and VPNs
│   │
│   ├── Lesson 18.1 — WAN Architecture and Access Technologies
│   │   ├── 18.1.1 — Geographic Network Interconnection
│   │   ├── 18.1.2 — Customer Premises and Provider Equipment
│   │   ├── 18.1.3 — Leased Lines and Metro Ethernet
│   │   ├── 18.1.4 — DSL, Cable and Fiber Access
│   │   └── 18.1.5 — Cellular and Satellite WAN Connectivity
│   │
│   ├── Lesson 18.2 — WAN Link Protocols and Tunneling
│   │   ├── 18.2.1 — Point-to-Point Protocol
│   │   ├── 18.2.2 — PPP over Ethernet
│   │   ├── 18.2.3 — HDLC and Legacy WAN Technologies
│   │   ├── 18.2.4 — Generic Routing Encapsulation
│   │   └── 18.2.5 — Tunnel Headers and Effective MTU
│   │
│   ├── Lesson 18.3 — MPLS and Segment Routing
│   │   ├── 18.3.1 — Multiprotocol Label Switching
│   │   ├── 18.3.2 — Forwarding Equivalence Classes
│   │   ├── 18.3.3 — Label Push, Swap and Pop Operations
│   │   ├── 18.3.4 — Label Distribution and Label-Switched Paths
│   │   ├── 18.3.5 — MPLS Layer 3 VPNs
│   │   └── 18.3.6 — Segment Routing with MPLS and IPv6
│   │
│   ├── Lesson 18.4 — Virtual Private Networks
│   │   ├── 18.4.1 — Site-to-Site and Remote Access VPNs
│   │   ├── 18.4.2 — IPsec Security Associations
│   │   ├── 18.4.3 — Authentication Headers and ESP
│   │   ├── 18.4.4 — IPsec Tunnel and Transport Modes
│   │   ├── 18.4.5 — IKE Key Negotiation
│   │   └── 18.4.6 — TLS-Based VPNs and WireGuard Architecture
│   │
│   └── Lesson 18.5 — Software-Defined WAN
│       ├── 18.5.1 — WAN Underlays and Overlays
│       ├── 18.5.2 — Centralized WAN Policy Management
│       ├── 18.5.3 — Application-Aware Path Selection
│       ├── 18.5.4 — Link Health Monitoring and WAN Failover
│       └── 18.5.5 — Branch, Cloud and Hybrid WAN Integration
│
├── 19. Network Address Translation, Firewalls and Traffic Control
│   │
│   ├── Lesson 19.1 — Network Address Translation
│   │   ├── 19.1.1 — Private Addressing and Public Connectivity
│   │   ├── 19.1.2 — Static and Dynamic NAT
│   │   ├── 19.1.3 — Port Address Translation
│   │   ├── 19.1.4 — NAT Translation Tables
│   │   └── 19.1.5 — Source NAT, Destination NAT and Port Forwarding
│   │
│   ├── Lesson 19.2 — Advanced NAT and Connectivity
│   │   ├── 19.2.1 — NAT Mapping and Filtering Behavior
│   │   ├── 19.2.2 — Carrier-Grade NAT
│   │   ├── 19.2.3 — Hairpin NAT
│   │   ├── 19.2.4 — STUN, TURN and ICE Connectivity Mechanisms
│   │   └── 19.2.5 — NAT State, Timeouts and Traversal Limitations
│   │
│   ├── Lesson 19.3 — Network Access Control Lists
│   │   ├── 19.3.1 — Permit and Deny Rules
│   │   ├── 19.3.2 — Source and Destination Address Matching
│   │   ├── 19.3.3 — Protocol and Port Matching
│   │   ├── 19.3.4 — Rule Ordering and Implicit Deny
│   │   └── 19.3.5 — Inbound and Outbound Policy Placement
│   │
│   ├── Lesson 19.4 — Network Firewall Architecture
│   │   ├── 19.4.1 — Stateless Packet Filtering
│   │   ├── 19.4.2 — Stateful Firewalls and Connection Tracking
│   │   ├── 19.4.3 — Application-Level Filtering
│   │   ├── 19.4.4 — Firewall Zones and Demilitarized Zones
│   │   └── 19.4.5 — Default-Deny Policies and Segmentation
│   │
│   └── Lesson 19.5 — Proxies and Load Balancing
│       ├── 19.5.1 — Forward and Reverse Proxies
│       ├── 19.5.2 — Layer 4 and Layer 7 Load Balancers
│       ├── 19.5.3 — Round Robin and Least Connections
│       ├── 19.5.4 — Health Checks and Backend Failover
│       ├── 19.5.5 — Session Persistence and Connection Draining
│       └── 19.5.6 — TLS Termination and Proxy Communication
│
├── 20. Network Security and Protective Architecture
│   │
│   ├── Lesson 20.1 — Network Security Fundamentals
│   │   ├── 20.1.1 — Confidentiality, Integrity and Availability
│   │   ├── 20.1.2 — Network Trust Boundaries
│   │   ├── 20.1.3 — Network Threats and Attack Surface
│   │   ├── 20.1.4 — Defense in Depth
│   │   └── 20.1.5 — Secure Network Architecture Principles
│   │
│   ├── Lesson 20.2 — Layer 2 and Layer 3 Network Protection
│   │   ├── 20.2.1 — MAC Table Abuse and Port Security
│   │   ├── 20.2.2 — ARP Spoofing Risks and Dynamic ARP Inspection
│   │   ├── 20.2.3 — Rogue DHCP Servers and DHCP Snooping
│   │   ├── 20.2.4 — IPv6 Router Advertisement Guard
│   │   └── 20.2.5 — Source Address Validation and Anti-Spoofing
│   │
│   ├── Lesson 20.3 — Network Authentication and Access Control
│   │   ├── 20.3.1 — Authentication, Authorization and Accounting
│   │   ├── 20.3.2 — IEEE 802.1X Port-Based Access Control
│   │   ├── 20.3.3 — EAP Authentication Methods
│   │   ├── 20.3.4 — RADIUS and TACACS+
│   │   └── 20.3.5 — Network Access Control and Device Identity
│   │
│   ├── Lesson 20.4 — Intrusion Detection and Traffic Protection
│   │   ├── 20.4.1 — Intrusion Detection and Prevention Systems
│   │   ├── 20.4.2 — Signature and Anomaly-Based Detection
│   │   ├── 20.4.3 — Network Traffic Monitoring and Flow Analysis
│   │   ├── 20.4.4 — Denial-of-Service Risks and Traffic Mitigation
│   │   └── 20.4.5 — Security Logging and Incident Investigation
│   │
│   └── Lesson 20.5 — Zero Trust and Secure Network Design
│       ├── 20.5.1 — Identity-Based Network Access
│       ├── 20.5.2 — Network Microsegmentation
│       ├── 20.5.3 — Zero Trust Network Access
│       ├── 20.5.4 — Secure Access Service Edge
│       └── 20.5.5 — Validating Security Policies and Network Isolation
│
├── 21. Network Performance, Quality of Service and Multicast
│   │
│   ├── Lesson 21.1 — Network Performance Measurement
│   │   ├── 21.1.1 — Link Capacity and Actual Throughput
│   │   ├── 21.1.2 — Round-Trip Time and One-Way Delay
│   │   ├── 21.1.3 — Jitter, Loss and Retransmissions
│   │   ├── 21.1.4 — Bandwidth-Delay Product Calculations
│   │   └── 21.1.5 — Utilization, Congestion and Queueing Effects
│   │
│   ├── Lesson 21.2 — Traffic Classification and Quality of Service
│   │   ├── 21.2.1 — Best-Effort and Differentiated Services
│   │   ├── 21.2.2 — Application Traffic Classification
│   │   ├── 21.2.3 — DSCP and IP Traffic Marking
│   │   ├── 21.2.4 — IEEE 802.1p Priority Fields
│   │   └── 21.2.5 — QoS Trust Boundaries and Traffic Classes
│   │
│   ├── Lesson 21.3 — Queueing and Packet Scheduling
│   │   ├── 21.3.1 — First-In, First-Out Queues
│   │   ├── 21.3.2 — Strict Priority Queueing
│   │   ├── 21.3.3 — Weighted Fair Queueing
│   │   ├── 21.3.4 — Deficit Round Robin
│   │   └── 21.3.5 — Queue Capacity, Fairness and Scheduling Trade-Offs
│   │
│   ├── Lesson 21.4 — Traffic Shaping and Congestion Management
│   │   ├── 21.4.1 — Traffic Policing and Shaping
│   │   ├── 21.4.2 — Token Bucket Algorithms
│   │   ├── 21.4.3 — Leaky Bucket Algorithms
│   │   ├── 21.4.4 — Active Queue Management and ECN
│   │   └── 21.4.5 — Bufferbloat and Congestion Mitigation
│   │
│   └── Lesson 21.5 — IP Multicast Networking
│       ├── 21.5.1 — One-to-Many Traffic Distribution
│       ├── 21.5.2 — Multicast Groups and Addressing
│       ├── 21.5.3 — IGMP and Multicast Listener Discovery
│       ├── 21.5.4 — IGMP Snooping
│       ├── 21.5.5 — Multicast Routing and PIM
│       └── 21.5.6 — Reverse Path Forwarding and Distribution Trees
│
├── 22. Network Monitoring, Diagnostics and Troubleshooting
│   │
│   ├── Lesson 22.1 — Structured Network Troubleshooting
│   │   ├── 22.1.1 — Identifying Symptoms and Affected Systems
│   │   ├── 22.1.2 — OSI-Based Troubleshooting
│   │   ├── 22.1.3 — Top-Down, Bottom-Up and Divide-and-Conquer Approaches
│   │   ├── 22.1.4 — Establishing Baselines and Isolating Faults
│   │   └── 22.1.5 — Controlled Changes and Solution Verification
│   │
│   ├── Lesson 22.2 — Host and Connectivity Diagnostics
│   │   ├── 22.2.1 — Inspecting IP Addresses and Interfaces
│   │   ├── 22.2.2 — Checking Routing Tables and Default Gateways
│   │   ├── 22.2.3 — Connectivity Testing with ping
│   │   ├── 22.2.4 — Path Testing with traceroute and mtr
│   │   ├── 22.2.5 — Socket Inspection with ss and netstat
│   │   └── 22.2.6 — DNS and Application Connectivity Testing
│   │
│   ├── Lesson 22.3 — Packet Capture and Protocol Analysis
│   │   ├── 22.3.1 — Capture Interfaces and Traffic Visibility
│   │   ├── 22.3.2 — Packet Capture with tcpdump
│   │   ├── 22.3.3 — Protocol Analysis with Wireshark
│   │   ├── 22.3.4 — Capture and Display Filters
│   │   ├── 22.3.5 — Following TCP Streams and Packet Sequences
│   │   └── 22.3.6 — Identifying Retransmissions, Drops and Protocol Errors
│   │
│   ├── Lesson 22.4 — Network Monitoring and Telemetry
│   │   ├── 22.4.1 — Interface Statistics and Device Health
│   │   ├── 22.4.2 — SNMP Managers, Agents and MIBs
│   │   ├── 22.4.3 — NetFlow, IPFIX and sFlow
│   │   ├── 22.4.4 — Streaming Telemetry
│   │   └── 22.4.5 — Network Logs, Alerts and Performance Dashboards
│   │
│   └── Lesson 22.5 — Diagnosing Network Faults
│       ├── 22.5.1 — Physical Link and Duplex Problems
│       ├── 22.5.2 — VLAN, Switching and Address Resolution Problems
│       ├── 22.5.3 — Routing Loops and Incorrect Route Selection
│       ├── 22.5.4 — DNS, NAT and Firewall Connectivity Failures
│       └── 22.5.5 — Congestion, Packet Loss and Intermittent Failures
│
├── 23. Cloud Networking and Virtual Networks
│   │
│   ├── Lesson 23.1 — Virtual Network Architecture
│   │   ├── 23.1.1 — Physical and Virtual Network Separation
│   │   ├── 23.1.2 — Virtual Network Interfaces
│   │   ├── 23.1.3 — Virtual Switches and Software Bridges
│   │   ├── 23.1.4 — Virtual Ethernet Pairs and Network Namespaces
│   │   └── 23.1.5 — Virtual Machine and Container Connectivity
│   │
│   ├── Lesson 23.2 — Cloud Virtual Private Networks
│   │   ├── 23.2.1 — Virtual Private Clouds and Virtual Networks
│   │   ├── 23.2.2 — Cloud CIDR Blocks and Subnets
│   │   ├── 23.2.3 — Public and Private Subnet Routing
│   │   ├── 23.2.4 — Internet and NAT Gateways
│   │   └── 23.2.5 — Cloud Route Tables and Network Security Policies
│   │
│   ├── Lesson 23.3 — Cloud Network Interconnection
│   │   ├── 23.3.1 — Virtual Network Peering
│   │   ├── 23.3.2 — Hub-and-Spoke Network Topologies
│   │   ├── 23.3.3 — Transit Network Gateways
│   │   ├── 23.3.4 — Private Service Connectivity and Endpoints
│   │   └── 23.3.5 — Hybrid Cloud VPNs and Dedicated Connections
│   │
│   ├── Lesson 23.4 — Cloud Traffic Distribution and Edge Networking
│   │   ├── 23.4.1 — Public and Internal Cloud Load Balancers
│   │   ├── 23.4.2 — Cloud DNS and Service Discovery
│   │   ├── 23.4.3 — Content Delivery Networks
│   │   ├── 23.4.4 — Edge Points of Presence and Anycast
│   │   └── 23.4.5 — Global Traffic Routing and Regional Failover
│   │
│   └── Lesson 23.5 — Container and Kubernetes Networking
│       ├── 23.5.1 — Container Network Namespaces and Interfaces
│       ├── 23.5.2 — Container Network Interface Plugins
│       ├── 23.5.3 — Pod-to-Pod Communication
│       ├── 23.5.4 — Services and Virtual Service Addresses
│       ├── 23.5.5 — Ingress, Gateway API and Service Mesh Fundamentals
│       └── 23.5.6 — Network Policies and Container Traffic Isolation
│
├── 24. Software-Defined Networking and Network Automation
│   │
│   ├── Lesson 24.1 — Software-Defined Networking Fundamentals
│   │   ├── 24.1.1 — Traditional Network Device Management
│   │   ├── 24.1.2 — Control, Data and Management Planes
│   │   ├── 24.1.3 — Logically Centralized Network Controllers
│   │   ├── 24.1.4 — Northbound and Southbound Interfaces
│   │   └── 24.1.5 — Programmable Routing and Forwarding
│   │
│   ├── Lesson 24.2 — Programmable Network Data Planes
│   │   ├── 24.2.1 — Match-Action Forwarding Tables
│   │   ├── 24.2.2 — OpenFlow Architecture
│   │   ├── 24.2.3 — Packet Parsing and Processing Pipelines
│   │   ├── 24.2.4 — P4 Programmable Data Planes
│   │   └── 24.2.5 — Controller Updates and Forwarding Consistency
│   │
│   ├── Lesson 24.3 — Network Function Virtualization
│   │   ├── 24.3.1 — Physical and Virtual Network Functions
│   │   ├── 24.3.2 — Virtual Routers and Firewalls
│   │   ├── 24.3.3 — Cloud-Native Network Functions
│   │   ├── 24.3.4 — Network Function Service Chaining
│   │   └── 24.3.5 — Scaling and Lifecycle Management
│   │
│   ├── Lesson 24.4 — Network Configuration Automation
│   │   ├── 24.4.1 — Imperative and Declarative Configuration
│   │   ├── 24.4.2 — Structured Data and YANG Models
│   │   ├── 24.4.3 — NETCONF and RESTCONF
│   │   ├── 24.4.4 — gNMI and Model-Driven Telemetry
│   │   └── 24.4.5 — Python and Ansible-Based Network Automation
│   │
│   └── Lesson 24.5 — Intent-Based Networking and Automated Validation
│       ├── 24.5.1 — Desired State and Network Intent
│       ├── 24.5.2 — Configuration Templates and Source of Truth
│       ├── 24.5.3 — Configuration Drift Detection
│       ├── 24.5.4 — Automated Connectivity and Policy Validation
│       └── 24.5.5 — Change Management, Rollback and Network CI/CD
│
├── 25. Data Center, High-Performance and Modern Networking
│   │
│   ├── Lesson 25.1 — Data Center Network Architecture
│   │   ├── 25.1.1 — Traditional Three-Tier Networks
│   │   ├── 25.1.2 — Leaf-Spine and Clos Network Topologies
│   │   ├── 25.1.3 — East-West and North-South Traffic
│   │   ├── 25.1.4 — Oversubscription and Bisection Bandwidth
│   │   └── 25.1.5 — Equal-Cost Multipath and Network Fabrics
│   │
│   ├── Lesson 25.2 — Network Overlays and VXLAN
│   │   ├── 25.2.1 — Physical Underlays and Logical Overlays
│   │   ├── 25.2.2 — VXLAN Network Identifiers
│   │   ├── 25.2.3 — VXLAN Tunnel Endpoints
│   │   ├── 25.2.4 — Ethernet-over-UDP Encapsulation
│   │   └── 25.2.5 — Overlay Address Learning and Traffic Forwarding
│   │
│   ├── Lesson 25.3 — EVPN and Modern Network Fabrics
│   │   ├── 25.3.1 — Ethernet VPN Control Plane
│   │   ├── 25.3.2 — BGP-Based MAC and IP Advertisement
│   │   ├── 25.3.3 — EVPN Multihoming
│   │   ├── 25.3.4 — Integrated Routing and Bridging
│   │   └── 25.3.5 — Distributed Anycast Gateways
│   │
│   ├── Lesson 25.4 — Storage and High-Performance Networking
│   │   ├── 25.4.1 — Network-Attached Storage and Storage Area Networks
│   │   ├── 25.4.2 — Fibre Channel, iSCSI and NVMe over Fabrics
│   │   ├── 25.4.3 — Remote Direct Memory Access
│   │   ├── 25.4.4 — InfiniBand and RoCE
│   │   ├── 25.4.5 — Data Center Bridging and Congestion Control
│   │   └── 25.4.6 — Low-Latency Network Transport
│   │
│   └── Lesson 25.5 — AI and Accelerated Computing Networks
│       ├── 25.5.1 — Distributed GPU Communication Requirements
│       ├── 25.5.2 — Collective Communication and All-Reduce
│       ├── 25.5.3 — GPU Interconnects Versus Inter-Node Networks
│       ├── 25.5.4 — SmartNICs and Data Processing Units
│       └── 25.5.5 — High-Bandwidth AI Cluster Network Design
│
└── 26. Network Design, Implementation and Engineering Projects
    │
    ├── Lesson 26.1 — Network Requirements and Design
    │   ├── 26.1.1 — Business and Technical Requirements
    │   ├── 26.1.2 — Network Capacity and Availability Requirements
    │   ├── 26.1.3 — Logical and Physical Network Diagrams
    │   ├── 26.1.4 — Addressing, VLAN and Routing Plans
    │   └── 26.1.5 — Security, Scalability and Cost Trade-Offs
    │
    ├── Lesson 26.2 — Enterprise Campus Network Engineering
    │   ├── 26.2.1 — Access, Distribution and Core Layers
    │   ├── 26.2.2 — Redundant Switching and Gateway Design
    │   ├── 26.2.3 — Wired and Wireless Network Integration
    │   ├── 26.2.4 — Guest, Voice, Server and Management Segmentation
    │   └── 26.2.5 — Enterprise Network Implementation and Validation
    │
    ├── Lesson 26.3 — Network Reliability and Capacity Planning
    │   ├── 26.3.1 — Availability Targets and Failure Domains
    │   ├── 26.3.2 — Redundant Links, Devices and Service Providers
    │   ├── 26.3.3 — Convergence and Failover Testing
    │   ├── 26.3.4 — Traffic Forecasting and Bandwidth Planning
    │   └── 26.3.5 — Network Change Control and Disaster Recovery
    │
    ├── Lesson 26.4 — Network Simulation and Practical Labs
    │   ├── 26.4.1 — Network Simulators and Virtual Lab Environments
    │   ├── 26.4.2 — Building Network Topologies
    │   ├── 26.4.3 — Configuring IP Addressing and VLANs
    │   ├── 26.4.4 — Configuring and Comparing Routing Protocols
    │   ├── 26.4.5 — Testing Firewall and Network Isolation Policies
    │   └── 26.4.6 — Capturing Packets and Simulating Network Failures
    │
    └── Lesson 26.5 — End-to-End Network Engineering Projects
        ├── 26.5.1 — Designing and Building a Small Office Network
        ├── 26.5.2 — Designing a Multisite Enterprise Network
        ├── 26.5.3 — Building a Redundant Routing and Switching Topology
        ├── 26.5.4 — Designing a Secure Hybrid Cloud Network
        ├── 26.5.5 — Building a Data Center Network Fabric
        ├── 26.5.6 — Implementing Network Monitoring and Automation
        └── 26.5.7 — Troubleshooting and Validating a Complete Network
```

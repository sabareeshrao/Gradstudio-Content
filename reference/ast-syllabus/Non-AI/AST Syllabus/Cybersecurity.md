# Cybersecurity — Syllabus

**AST-style hierarchical knowledge tree | Beginner → Advanced**

- **Category:** Security & Decentralized Systems
- **Sections:** 24
- **Lessons:** 120
- **Sublessons:** 720
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.
- Treat Cybersecurity as an independent curriculum. Use authorized, isolated environments for practical exercises and emphasize defensive security, remediation and responsible assessment.

## Complete syllabus tree

```text
Cybersecurity
│
├── 01. Cybersecurity Foundations
│   │
│   ├── Lesson 1.1 — Introduction to Cybersecurity
│   │   ├── 1.1.1 — What Is Cybersecurity?
│   │   ├── 1.1.2 — Information Assets and Digital Systems
│   │   ├── 1.1.3 — Threats, Vulnerabilities and Risk
│   │   ├── 1.1.4 — Security Incidents and Their Impact
│   │   ├── 1.1.5 — Confidentiality, Integrity and Availability
│   │   └── 1.1.6 — Defensive Security Roles and Responsibilities
│   │
│   ├── Lesson 1.2 — Threats, Adversaries and Attack Surfaces
│   │   ├── 1.2.1 — Threat Actors and Their Motivations
│   │   ├── 1.2.2 — Insider and External Threats
│   │   ├── 1.2.3 — Attack Surface and Exposure
│   │   ├── 1.2.4 — Attack Vectors and Entry Risks
│   │   ├── 1.2.5 — Common Cyber Threat Categories
│   │   └── 1.2.6 — Reducing Exposure Through Defensive Controls
│   │
│   ├── Lesson 1.3 — Security Principles and Mindset
│   │   ├── 1.3.1 — Least Privilege
│   │   ├── 1.3.2 — Defense in Depth
│   │   ├── 1.3.3 — Secure by Default
│   │   ├── 1.3.4 — Fail-Safe Design
│   │   ├── 1.3.5 — Separation of Duties
│   │   └── 1.3.6 — Assume Breach and Continuous Verification
│   │
│   ├── Lesson 1.4 — Security Risk Fundamentals
│   │   ├── 1.4.1 — Assets and Asset Criticality
│   │   ├── 1.4.2 — Likelihood and Impact
│   │   ├── 1.4.3 — Inherent and Residual Risk
│   │   ├── 1.4.4 — Risk Assessment and Prioritization
│   │   ├── 1.4.5 — Risk Treatment Options
│   │   └── 1.4.6 — Communicating Risk to Stakeholders
│   │
│   └── Lesson 1.5 — Cybersecurity Domains and Learning Environment
│       ├── 1.5.1 — Network and Endpoint Security
│       ├── 1.5.2 — Application and Cloud Security
│       ├── 1.5.3 — Identity and Data Security
│       ├── 1.5.4 — Security Operations and Governance
│       ├── 1.5.5 — Authorized Practice and Ethical Boundaries
│       └── 1.5.6 — Building an Isolated Training Lab
│
├── 02. Computer Systems and Operating System Security
│   │
│   ├── Lesson 2.1 — Computer Hardware and Trusted Execution
│   │   ├── 2.1.1 — CPU, Memory and Storage
│   │   ├── 2.1.2 — Firmware and Boot Processes
│   │   ├── 2.1.3 — Hardware Trust Boundaries
│   │   ├── 2.1.4 — UEFI and Secure Boot
│   │   ├── 2.1.5 — Trusted Platform Modules
│   │   └── 2.1.6 — Hardware Security and Physical Access
│   │
│   ├── Lesson 2.2 — Operating System Architecture
│   │   ├── 2.2.1 — Kernel and User Space
│   │   ├── 2.2.2 — Processes, Threads and Services
│   │   ├── 2.2.3 — System Calls and Privilege Levels
│   │   ├── 2.2.4 — Virtual Memory and Isolation
│   │   ├── 2.2.5 — Device Drivers and System Resources
│   │   └── 2.2.6 — Operating System Security Boundaries
│   │
│   ├── Lesson 2.3 — File Systems and Permissions
│   │   ├── 2.3.1 — Files, Directories and Metadata
│   │   ├── 2.3.2 — Users and Groups
│   │   ├── 2.3.3 — Read, Write and Execute Permissions
│   │   ├── 2.3.4 — Ownership and Access Control Lists
│   │   ├── 2.3.5 — Sensitive Files and Protected Locations
│   │   └── 2.3.6 — Permission Auditing
│   │
│   ├── Lesson 2.4 — Processes, Services and System Resources
│   │   ├── 2.4.1 — Process Identity and Ownership
│   │   ├── 2.4.2 — Process Creation and Parent-Child Relationships
│   │   ├── 2.4.3 — Background Services and Daemons
│   │   ├── 2.4.4 — Interprocess Communication
│   │   ├── 2.4.5 — Resource Limits and Isolation
│   │   └── 2.4.6 — Monitoring Unusual Processes
│   │
│   └── Lesson 2.5 — System Hardening Fundamentals
│       ├── 2.5.1 — Baseline Configuration
│       ├── 2.5.2 — Removing Unnecessary Software and Services
│       ├── 2.5.3 — Patch and Update Management
│       ├── 2.5.4 — Secure Configuration Settings
│       ├── 2.5.5 — Host Firewall and Logging
│       └── 2.5.6 — Validating Hardening Changes
│
├── 03. Computer Networking for Cybersecurity
│   │
│   ├── Lesson 3.1 — Networking Models and Protocols
│   │   ├── 3.1.1 — Network Devices and Communication
│   │   ├── 3.1.2 — OSI and TCP/IP Models
│   │   ├── 3.1.3 — Encapsulation and Decapsulation
│   │   ├── 3.1.4 — Frames, Packets and Segments
│   │   ├── 3.1.5 — Protocol Headers and Payloads
│   │   └── 3.1.6 — Trust Boundaries in Network Communication
│   │
│   ├── Lesson 3.2 — IP Addressing and Routing
│   │   ├── 3.2.1 — IPv4 and IPv6 Addresses
│   │   ├── 3.2.2 — Subnets and CIDR Notation
│   │   ├── 3.2.3 — Local and Remote Networks
│   │   ├── 3.2.4 — Routing Tables and Gateways
│   │   ├── 3.2.5 — Network Address Translation
│   │   └── 3.2.6 — Network Segmentation Fundamentals
│   │
│   ├── Lesson 3.3 — Transport Layer Communication
│   │   ├── 3.3.1 — TCP and UDP
│   │   ├── 3.3.2 — Ports and Sockets
│   │   ├── 3.3.3 — TCP Connection Establishment
│   │   ├── 3.3.4 — Sequence Numbers and Reliability
│   │   ├── 3.3.5 — Connection State and Timeouts
│   │   └── 3.3.6 — Defensive Analysis of Transport Traffic
│   │
│   ├── Lesson 3.4 — Core Network Services
│   │   ├── 3.4.1 — Domain Name System
│   │   ├── 3.4.2 — DHCP and Address Assignment
│   │   ├── 3.4.3 — HTTP and HTTPS
│   │   ├── 3.4.4 — Email Protocols
│   │   ├── 3.4.5 — SSH and Remote Administration
│   │   └── 3.4.6 — NTP and Time Synchronization
│   │
│   └── Lesson 3.5 — Network Traffic Analysis
│       ├── 3.5.1 — Packet Capture in an Authorized Lab
│       ├── 3.5.2 — Protocol Decoding
│       ├── 3.5.3 — Traffic Flow and Session Reconstruction
│       ├── 3.5.4 — DNS and HTTP Metadata
│       ├── 3.5.5 — Normal Versus Unusual Traffic Patterns
│       └── 3.5.6 — Interpreting Encrypted Traffic Metadata
│
├── 04. Identity and Access Management
│   │
│   ├── Lesson 4.1 — Identity and Authentication
│   │   ├── 4.1.1 — Digital Identities
│   │   ├── 4.1.2 — Identification Versus Authentication
│   │   ├── 4.1.3 — Passwords and Passphrases
│   │   ├── 4.1.4 — Multi-Factor Authentication
│   │   ├── 4.1.5 — Authenticator Apps and Security Keys
│   │   └── 4.1.6 — Account Recovery and Enrollment
│   │
│   ├── Lesson 4.2 — Authorization and Access Control
│   │   ├── 4.2.1 — Authentication Versus Authorization
│   │   ├── 4.2.2 — Subjects, Objects and Permissions
│   │   ├── 4.2.3 — Role-Based Access Control
│   │   ├── 4.2.4 — Attribute-Based Access Control
│   │   ├── 4.2.5 — Discretionary and Mandatory Access Control
│   │   └── 4.2.6 — Access Reviews and Least Privilege
│   │
│   ├── Lesson 4.3 — Identity Protocols and Federation
│   │   ├── 4.3.1 — Directory Services and LDAP
│   │   ├── 4.3.2 — Kerberos Authentication Concepts
│   │   ├── 4.3.3 — Single Sign-On
│   │   ├── 4.3.4 — SAML and Identity Federation
│   │   ├── 4.3.5 — OAuth 2.0 Authorization
│   │   └── 4.3.6 — OpenID Connect Authentication
│   │
│   ├── Lesson 4.4 — Privileged Access Management
│   │   ├── 4.4.1 — Administrative and Service Accounts
│   │   ├── 4.4.2 — Privileged Account Inventory
│   │   ├── 4.4.3 — Just-in-Time and Just-Enough Access
│   │   ├── 4.4.4 — Credential Vaults and Secret Rotation
│   │   ├── 4.4.5 — Session Monitoring and Approval
│   │   └── 4.4.6 — Emergency Access Procedures
│   │
│   └── Lesson 4.5 — Identity Lifecycle and Zero Trust
│       ├── 4.5.1 — Identity Provisioning
│       ├── 4.5.2 — Joiner, Mover and Leaver Processes
│       ├── 4.5.3 — Access Recertification
│       ├── 4.5.4 — Device and User Trust Signals
│       ├── 4.5.5 — Conditional Access Policies
│       └── 4.5.6 — Continuous Verification and Revocation
│
├── 05. Applied Cryptography and Secure Communication
│   │
│   ├── Lesson 5.1 — Cryptography Fundamentals
│   │   ├── 5.1.1 — Plaintext and Ciphertext
│   │   ├── 5.1.2 — Encryption and Decryption
│   │   ├── 5.1.3 — Cryptographic Keys
│   │   ├── 5.1.4 — Randomness and Entropy
│   │   ├── 5.1.5 — Security Properties and Assumptions
│   │   └── 5.1.6 — Cryptography Versus Encoding
│   │
│   ├── Lesson 5.2 — Symmetric and Asymmetric Cryptography
│   │   ├── 5.2.1 — Shared-Secret Encryption
│   │   ├── 5.2.2 — AES and Authenticated Encryption
│   │   ├── 5.2.3 — Public and Private Keys
│   │   ├── 5.2.4 — RSA and Elliptic Curve Concepts
│   │   ├── 5.2.5 — Key Agreement
│   │   └── 5.2.6 — Hybrid Encryption
│   │
│   ├── Lesson 5.3 — Hashing and Data Integrity
│   │   ├── 5.3.1 — Cryptographic Hash Functions
│   │   ├── 5.3.2 — Hash Collision Concepts
│   │   ├── 5.3.3 — SHA-2 and SHA-3
│   │   ├── 5.3.4 — Message Authentication Codes
│   │   ├── 5.3.5 — Salts and Password Hashing
│   │   └── 5.3.6 — File Integrity Verification
│   │
│   ├── Lesson 5.4 — Digital Signatures and Public Key Infrastructure
│   │   ├── 5.4.1 — Digital Signature Creation and Verification
│   │   ├── 5.4.2 — Digital Certificates
│   │   ├── 5.4.3 — Certificate Authorities
│   │   ├── 5.4.4 — Certificate Chains and Trust Stores
│   │   ├── 5.4.5 — Certificate Validation and Revocation
│   │   └── 5.4.6 — Certificate Lifecycle Management
│   │
│   └── Lesson 5.5 — TLS and Cryptographic Key Management
│       ├── 5.5.1 — TLS Handshake and Secure Sessions
│       ├── 5.5.2 — Server and Client Authentication
│       ├── 5.5.3 — Session Keys and Forward Secrecy
│       ├── 5.5.4 — Secure Key Generation and Storage
│       ├── 5.5.5 — Key Rotation and Expiration
│       └── 5.5.6 — Cryptographic Misconfiguration Prevention
│
├── 06. Security Architecture and Defensive Controls
│   │
│   ├── Lesson 6.1 — Security Architecture Fundamentals
│   │   ├── 6.1.1 — System Architecture and Asset Inventory
│   │   ├── 6.1.2 — Data Flow Diagrams
│   │   ├── 6.1.3 — Security Zones and Trust Boundaries
│   │   ├── 6.1.4 — Security Requirements
│   │   ├── 6.1.5 — Defense-in-Depth Architecture
│   │   └── 6.1.6 — Architecture Review
│   │
│   ├── Lesson 6.2 — Threat Modeling
│   │   ├── 6.2.1 — Identifying Assets and Entry Points
│   │   ├── 6.2.2 — Mapping Trust Boundaries
│   │   ├── 6.2.3 — STRIDE Threat Categories
│   │   ├── 6.2.4 — Security Abuse Cases
│   │   ├── 6.2.5 — Threat Prioritization and Mitigation
│   │   └── 6.2.6 — Updating Threat Models
│   │
│   ├── Lesson 6.3 — Security Control Types
│   │   ├── 6.3.1 — Preventive Controls
│   │   ├── 6.3.2 — Detective Controls
│   │   ├── 6.3.3 — Corrective Controls
│   │   ├── 6.3.4 — Deterrent and Compensating Controls
│   │   ├── 6.3.5 — Technical, Administrative and Physical Controls
│   │   └── 6.3.6 — Control Effectiveness Measurement
│   │
│   ├── Lesson 6.4 — Secure Infrastructure Design
│   │   ├── 6.4.1 — Network Isolation and Segmentation
│   │   ├── 6.4.2 — Secure Administrative Access
│   │   ├── 6.4.3 — Service Identity and Mutual Authentication
│   │   ├── 6.4.4 — Secrets and Configuration Management
│   │   ├── 6.4.5 — Redundancy and Resilience
│   │   └── 6.4.6 — Secure Architecture Validation
│   │
│   └── Lesson 6.5 — Security Baselines and Configuration Management
│       ├── 6.5.1 — Reference Security Baselines
│       ├── 6.5.2 — Configuration Inventory
│       ├── 6.5.3 — Configuration Drift
│       ├── 6.5.4 — Policy as Code
│       ├── 6.5.5 — Exception Management
│       └── 6.5.6 — Continuous Compliance Monitoring
│
├── 07. Linux and Endpoint Security
│   │
│   ├── Lesson 7.1 — Linux Security Foundations
│   │   ├── 7.1.1 — Linux Users and Groups
│   │   ├── 7.1.2 — Root and Sudo
│   │   ├── 7.1.3 — File and Directory Permissions
│   │   ├── 7.1.4 — Special Permission Bits
│   │   ├── 7.1.5 — Linux Capabilities
│   │   └── 7.1.6 — Auditing Privileged Access
│   │
│   ├── Lesson 7.2 — Linux Host Hardening
│   │   ├── 7.2.1 — SSH Security Configuration
│   │   ├── 7.2.2 — Service and Package Management
│   │   ├── 7.2.3 — Host Firewall Configuration
│   │   ├── 7.2.4 — SELinux and AppArmor Concepts
│   │   ├── 7.2.5 — Kernel and System Hardening
│   │   └── 7.2.6 — Baseline Verification
│   │
│   ├── Lesson 7.3 — Linux Logs and Security Monitoring
│   │   ├── 7.3.1 — System Journal and Syslog
│   │   ├── 7.3.2 — Authentication and Sudo Logs
│   │   ├── 7.3.3 — Linux Audit Framework
│   │   ├── 7.3.4 — Process and Network Activity
│   │   ├── 7.3.5 — File Integrity Monitoring
│   │   └── 7.3.6 — Suspicious Event Investigation
│   │
│   ├── Lesson 7.4 — Endpoint Protection Technologies
│   │   ├── 7.4.1 — Antivirus and Antimalware
│   │   ├── 7.4.2 — Endpoint Protection Platforms
│   │   ├── 7.4.3 — Endpoint Detection and Response
│   │   ├── 7.4.4 — Application Allowlisting
│   │   ├── 7.4.5 — Device Control
│   │   └── 7.4.6 — Endpoint Health Monitoring
│   │
│   └── Lesson 7.5 — Endpoint Security Management
│       ├── 7.5.1 — Asset Discovery and Inventory
│       ├── 7.5.2 — Centralized Configuration
│       ├── 7.5.3 — Software and Security Updates
│       ├── 7.5.4 — Full-Disk Encryption
│       ├── 7.5.5 — Endpoint Isolation and Recovery
│       └── 7.5.6 — Endpoint Compliance Reporting
│
├── 08. Windows and Enterprise Identity Security
│   │
│   ├── Lesson 8.1 — Windows Security Architecture
│   │   ├── 8.1.1 — Windows Users and Security Identifiers
│   │   ├── 8.1.2 — Access Tokens
│   │   ├── 8.1.3 — NTFS Permissions
│   │   ├── 8.1.4 — User Account Control
│   │   ├── 8.1.5 — Windows Services and Registry
│   │   └── 8.1.6 — Windows Security Boundaries
│   │
│   ├── Lesson 8.2 — Windows Host Hardening
│   │   ├── 8.2.1 — Windows Security Baselines
│   │   ├── 8.2.2 — Microsoft Defender Protection
│   │   ├── 8.2.3 — Windows Firewall
│   │   ├── 8.2.4 — BitLocker and Device Security
│   │   ├── 8.2.5 — PowerShell Security Logging
│   │   └── 8.2.6 — Application Control Policies
│   │
│   ├── Lesson 8.3 — Active Directory Fundamentals
│   │   ├── 8.3.1 — Domains, Forests and Organizational Units
│   │   ├── 8.3.2 — Domain Controllers
│   │   ├── 8.3.3 — Users, Groups and Computer Objects
│   │   ├── 8.3.4 — Group Policy
│   │   ├── 8.3.5 — Kerberos and NTLM Concepts
│   │   └── 8.3.6 — Directory Trust Relationships
│   │
│   ├── Lesson 8.4 — Active Directory Defensive Security
│   │   ├── 8.4.1 — Directory Privilege and Tiering
│   │   ├── 8.4.2 — Administrative Account Protection
│   │   ├── 8.4.3 — Service Account Security
│   │   ├── 8.4.4 — Delegation and Permission Reviews
│   │   ├── 8.4.5 — Directory Change Monitoring
│   │   └── 8.4.6 — Secure Domain Recovery Planning
│   │
│   └── Lesson 8.5 — Windows Security Monitoring
│       ├── 8.5.1 — Windows Event Logs
│       ├── 8.5.2 — Authentication and Account Events
│       ├── 8.5.3 — Process Creation Telemetry
│       ├── 8.5.4 — Sysmon Event Concepts
│       ├── 8.5.5 — Group Policy and Directory Auditing
│       └── 8.5.6 — Endpoint Investigation and Remediation
│
├── 09. Network Security and Secure Connectivity
│   │
│   ├── Lesson 9.1 — Firewalls and Traffic Filtering
│   │   ├── 9.1.1 — Packet Filtering
│   │   ├── 9.1.2 — Stateful Firewalls
│   │   ├── 9.1.3 — Application-Aware Firewalls
│   │   ├── 9.1.4 — Inbound and Outbound Rules
│   │   ├── 9.1.5 — Default-Deny Policies
│   │   └── 9.1.6 — Firewall Rule Auditing
│   │
│   ├── Lesson 9.2 — Network Intrusion Detection and Prevention
│   │   ├── 9.2.1 — IDS and IPS Architecture
│   │   ├── 9.2.2 — Signature-Based Detection
│   │   ├── 9.2.3 — Anomaly-Based Detection
│   │   ├── 9.2.4 — Network Sensors and Traffic Mirroring
│   │   ├── 9.2.5 — Alert Validation and Tuning
│   │   └── 9.2.6 — Detection Coverage and Limitations
│   │
│   ├── Lesson 9.3 — Network Segmentation and Access Security
│   │   ├── 9.3.1 — VLANs and Subnet Isolation
│   │   ├── 9.3.2 — DMZ Architecture
│   │   ├── 9.3.3 — Microsegmentation
│   │   ├── 9.3.4 — Network Access Control
│   │   ├── 9.3.5 — East-West and North-South Traffic
│   │   └── 9.3.6 — Segmentation Verification
│   │
│   ├── Lesson 9.4 — VPNs and Secure Remote Connectivity
│   │   ├── 9.4.1 — VPN Tunnels and Encryption
│   │   ├── 9.4.2 — Site-to-Site VPNs
│   │   ├── 9.4.3 — Remote Access VPNs
│   │   ├── 9.4.4 — IPsec and TLS-Based VPNs
│   │   ├── 9.4.5 — Zero Trust Network Access
│   │   └── 9.4.6 — Remote Access Monitoring
│   │
│   └── Lesson 9.5 — Wireless, DNS and Email Security
│       ├── 9.5.1 — Wireless Authentication and Encryption
│       ├── 9.5.2 — Guest Network Isolation
│       ├── 9.5.3 — DNS Filtering and DNSSEC Concepts
│       ├── 9.5.4 — SPF, DKIM and DMARC
│       ├── 9.5.5 — Email Security Gateways
│       └── 9.5.6 — Denial-of-Service Resilience and Traffic Monitoring
│
├── 10. Vulnerability Management and Exposure Reduction
│   │
│   ├── Lesson 10.1 — Vulnerability Identification
│   │   ├── 10.1.1 — Software and Configuration Weaknesses
│   │   ├── 10.1.2 — Common Vulnerabilities and Exposures (CVE)
│   │   ├── 10.1.3 — Common Weakness Enumeration (CWE)
│   │   ├── 10.1.4 — Vulnerability Advisories
│   │   ├── 10.1.5 — Asset-to-Vulnerability Mapping
│   │   └── 10.1.6 — Vulnerability Discovery Sources
│   │
│   ├── Lesson 10.2 — Vulnerability Assessment
│   │   ├── 10.2.1 — Authorized Assessment Scope
│   │   ├── 10.2.2 — Authenticated and Unauthenticated Scanning
│   │   ├── 10.2.3 — Nessus and OpenVAS Concepts
│   │   ├── 10.2.4 — Interpreting Scanner Findings
│   │   ├── 10.2.5 — False Positives and Validation
│   │   └── 10.2.6 — Assessment Documentation
│   │
│   ├── Lesson 10.3 — Vulnerability Risk Prioritization
│   │   ├── 10.3.1 — CVSS Severity Scores
│   │   ├── 10.3.2 — Exploitability and Exposure
│   │   ├── 10.3.3 — EPSS and Known Exploited Vulnerability Catalogs
│   │   ├── 10.3.4 — Business-Critical Assets
│   │   ├── 10.3.5 — Remediation Prioritization
│   │   └── 10.3.6 — Risk-Based Exceptions
│   │
│   ├── Lesson 10.4 — Patch Management and Remediation
│   │   ├── 10.4.1 — Patch Discovery and Testing
│   │   ├── 10.4.2 — Maintenance Windows
│   │   ├── 10.4.3 — Deployment and Rollback
│   │   ├── 10.4.4 — Compensating Controls
│   │   ├── 10.4.5 — Remediation Verification
│   │   └── 10.4.6 — Patch Compliance Metrics
│   │
│   └── Lesson 10.5 — Continuous Exposure Management
│       ├── 10.5.1 — Asset Inventory Coverage
│       ├── 10.5.2 — External Exposure Inventory
│       ├── 10.5.3 — Configuration and Dependency Exposure
│       ├── 10.5.4 — Security Findings Lifecycle
│       ├── 10.5.5 — Remediation Ownership and SLAs
│       └── 10.5.6 — Exposure Trend Reporting
│
├── 11. Secure Software Development and DevSecOps
│   │
│   ├── Lesson 11.1 — Secure Software Development Lifecycle
│   │   ├── 11.1.1 — Security Requirements
│   │   ├── 11.1.2 — Design-Time Security Reviews
│   │   ├── 11.1.3 — Secure Implementation
│   │   ├── 11.1.4 — Security Verification
│   │   ├── 11.1.5 — Secure Release and Deployment
│   │   └── 11.1.6 — Maintenance and Vulnerability Response
│   │
│   ├── Lesson 11.2 — Secure Coding Principles
│   │   ├── 11.2.1 — Input Validation and Output Encoding
│   │   ├── 11.2.2 — Safe Memory Handling
│   │   ├── 11.2.3 — Error Handling and Information Exposure
│   │   ├── 11.2.4 — Secure Defaults
│   │   ├── 11.2.5 — Authorization Enforcement
│   │   └── 11.2.6 — Secure Logging Practices
│   │
│   ├── Lesson 11.3 — Software Supply Chain Security
│   │   ├── 11.3.1 — Dependency Inventory
│   │   ├── 11.3.2 — Software Composition Analysis
│   │   ├── 11.3.3 — Software Bill of Materials (SBOM)
│   │   ├── 11.3.4 — Package Integrity and Signing
│   │   ├── 11.3.5 — Build Provenance
│   │   └── 11.3.6 — Third-Party Dependency Governance
│   │
│   ├── Lesson 11.4 — Application Security Testing
│   │   ├── 11.4.1 — Static Application Security Testing
│   │   ├── 11.4.2 — Dynamic Application Security Testing
│   │   ├── 11.4.3 — Interactive Application Security Testing Concepts
│   │   ├── 11.4.4 — Secret Detection
│   │   ├── 11.4.5 — Security Unit and Integration Tests
│   │   └── 11.4.6 — Triage and Remediation Verification
│   │
│   └── Lesson 11.5 — DevSecOps and CI/CD Security
│       ├── 11.5.1 — Pipeline Trust Boundaries
│       ├── 11.5.2 — Least-Privilege Build Identities
│       ├── 11.5.3 — Protected Branches and Review Gates
│       ├── 11.5.4 — Artifact Security Scanning
│       ├── 11.5.5 — Signed Releases and Provenance Verification
│       └── 11.5.6 — Security Policy Enforcement in Deployment
│
├── 12. Web Application Security
│   │
│   ├── Lesson 12.1 — Web Architecture and Browser Security
│   │   ├── 12.1.1 — Client-Server Architecture
│   │   ├── 12.1.2 — HTTP Requests and Responses
│   │   ├── 12.1.3 — Cookies and Browser Storage
│   │   ├── 12.1.4 — Same-Origin Policy
│   │   ├── 12.1.5 — Cross-Origin Resource Sharing
│   │   └── 12.1.6 — Content Security Policy
│   │
│   ├── Lesson 12.2 — Web Authentication and Session Security
│   │   ├── 12.2.1 — Login and Registration Flows
│   │   ├── 12.2.2 — Password Storage and Verification
│   │   ├── 12.2.3 — Session Identifiers
│   │   ├── 12.2.4 — Cookie Security Attributes
│   │   ├── 12.2.5 — Session Expiration and Revocation
│   │   └── 12.2.6 — Protection Against Account Abuse
│   │
│   ├── Lesson 12.3 — Injection and Input Handling Vulnerabilities
│   │   ├── 12.3.1 — SQL Injection Concepts and Prevention
│   │   ├── 12.3.2 — Command Injection Concepts and Prevention
│   │   ├── 12.3.3 — Cross-Site Scripting Concepts and Prevention
│   │   ├── 12.3.4 — Template Injection Risk
│   │   ├── 12.3.5 — Unsafe Deserialization Risk
│   │   └── 12.3.6 — Parameterized Queries and Contextual Encoding
│   │
│   ├── Lesson 12.4 — Web Access Control and Request Security
│   │   ├── 12.4.1 — Broken Access Control
│   │   ├── 12.4.2 — Object-Level Authorization
│   │   ├── 12.4.3 — Cross-Site Request Forgery
│   │   ├── 12.4.4 — Server-Side Request Forgery Risk
│   │   ├── 12.4.5 — File Upload Security
│   │   └── 12.4.6 — Path Traversal Prevention
│   │
│   └── Lesson 12.5 — Web Application Defense and Review
│       ├── 12.5.1 — OWASP Web Security Risk Categories
│       ├── 12.5.2 — Secure HTTP Headers
│       ├── 12.5.3 — Web Application Firewalls
│       ├── 12.5.4 — Rate Limiting and Abuse Protection
│       ├── 12.5.5 — Error and Security Event Monitoring
│       └── 12.5.6 — Authorized Web Security Verification
│
├── 13. API and Distributed Application Security
│   │
│   ├── Lesson 13.1 — API Security Foundations
│   │   ├── 13.1.1 — REST, GraphQL and RPC Interfaces
│   │   ├── 13.1.2 — API Resources and Endpoints
│   │   ├── 13.1.3 — Request and Response Contracts
│   │   ├── 13.1.4 — API Trust Boundaries
│   │   ├── 13.1.5 — API Inventory and Versioning
│   │   └── 13.1.6 — API Security Requirements
│   │
│   ├── Lesson 13.2 — API Authentication and Authorization
│   │   ├── 13.2.1 — API Keys and Their Limitations
│   │   ├── 13.2.2 — Bearer Tokens
│   │   ├── 13.2.3 — JWT Structure and Validation
│   │   ├── 13.2.4 — OAuth Scopes and Audience
│   │   ├── 13.2.5 — Object and Function-Level Authorization
│   │   └── 13.2.6 — Service-to-Service Authentication
│   │
│   ├── Lesson 13.3 — API Input and Business Logic Security
│   │   ├── 13.3.1 — Schema Validation
│   │   ├── 13.3.2 — Object Property-Level Authorization
│   │   ├── 13.3.3 — Resource Consumption Limits
│   │   ├── 13.3.4 — Sensitive Business Flow Protection
│   │   ├── 13.3.5 — Idempotency and Replay Protection
│   │   └── 13.3.6 — Secure Error Responses
│   │
│   ├── Lesson 13.4 — API Gateways and Distributed Service Security
│   │   ├── 13.4.1 — API Gateway Security Controls
│   │   ├── 13.4.2 — Service Mesh Security
│   │   ├── 13.4.3 — Mutual TLS Between Services
│   │   ├── 13.4.4 — Distributed Authorization Policies
│   │   ├── 13.4.5 — Workload Identity
│   │   └── 13.4.6 — API Telemetry and Trace Correlation
│   │
│   └── Lesson 13.5 — Modern Application Security
│       ├── 13.5.1 — Mobile Application Trust Boundaries
│       ├── 13.5.2 — Client-Side Secret Exposure
│       ├── 13.5.3 — Desktop Application Update Integrity
│       ├── 13.5.4 — GraphQL Security Considerations
│       ├── 13.5.5 — AI Application and Prompt Injection Risks
│       └── 13.5.6 — Secure Integration and Third-Party APIs
│
├── 14. Cloud Security
│   │
│   ├── Lesson 14.1 — Cloud Computing and Security Foundations
│   │   ├── 14.1.1 — IaaS, PaaS and SaaS
│   │   ├── 14.1.2 — Shared Responsibility Model
│   │   ├── 14.1.3 — Cloud Accounts and Resource Hierarchies
│   │   ├── 14.1.4 — Cloud Control and Data Planes
│   │   ├── 14.1.5 — Cloud Trust Boundaries
│   │   └── 14.1.6 — Cloud Security Baselines
│   │
│   ├── Lesson 14.2 — Cloud Identity and Access Management
│   │   ├── 14.2.1 — Cloud Users, Groups and Roles
│   │   ├── 14.2.2 — Resource-Based and Identity-Based Policies
│   │   ├── 14.2.3 — Temporary Credentials
│   │   ├── 14.2.4 — Workload Identities
│   │   ├── 14.2.5 — Cross-Account Access Governance
│   │   └── 14.2.6 — Cloud Permission Auditing
│   │
│   ├── Lesson 14.3 — Cloud Network and Compute Security
│   │   ├── 14.3.1 — Virtual Networks and Subnets
│   │   ├── 14.3.2 — Security Groups and Network ACLs
│   │   ├── 14.3.3 — Private Endpoints
│   │   ├── 14.3.4 — Virtual Machine Hardening
│   │   ├── 14.3.5 — Serverless Function Security
│   │   └── 14.3.6 — Cloud Network Logging
│   │
│   ├── Lesson 14.4 — Cloud Storage and Secret Security
│   │   ├── 14.4.1 — Object Storage Access Policies
│   │   ├── 14.4.2 — Managed Database Security
│   │   ├── 14.4.3 — Encryption and Managed Key Services
│   │   ├── 14.4.4 — Secrets Managers
│   │   ├── 14.4.5 — Public Exposure Prevention
│   │   └── 14.4.6 — Backup and Recovery Controls
│   │
│   └── Lesson 14.5 — Cloud Security Posture and Operations
│       ├── 14.5.1 — Cloud Asset Inventory
│       ├── 14.5.2 — Cloud Security Posture Management
│       ├── 14.5.3 — Cloud Workload Protection
│       ├── 14.5.4 — Cloud Audit and Activity Logs
│       ├── 14.5.5 — Multi-Cloud Security Governance
│       └── 14.5.6 — Infrastructure-as-Code Security Checks
│
├── 15. Container, Kubernetes and Platform Security
│   │
│   ├── Lesson 15.1 — Container Security Fundamentals
│   │   ├── 15.1.1 — Images and Running Containers
│   │   ├── 15.1.2 — Namespaces and Control Groups
│   │   ├── 15.1.3 — Container Isolation Limits
│   │   ├── 15.1.4 — Trusted Base Images
│   │   ├── 15.1.5 — Non-Root Execution
│   │   └── 15.1.6 — Container Runtime Configuration
│   │
│   ├── Lesson 15.2 — Container Image and Registry Security
│   │   ├── 15.2.1 — Image Layers and Build Context
│   │   ├── 15.2.2 — Dependency and Image Scanning
│   │   ├── 15.2.3 — Registry Access Controls
│   │   ├── 15.2.4 — Image Signing and Verification
│   │   ├── 15.2.5 — Immutable Image References
│   │   └── 15.2.6 — Image Update Lifecycle
│   │
│   ├── Lesson 15.3 — Kubernetes Security Architecture
│   │   ├── 15.3.1 — Control Plane and Worker Nodes
│   │   ├── 15.3.2 — Pods and Namespaces
│   │   ├── 15.3.3 — Kubernetes API Authentication
│   │   ├── 15.3.4 — Role-Based Access Control
│   │   ├── 15.3.5 — Service Accounts and Workload Identity
│   │   └── 15.3.6 — Cluster Trust Boundaries
│   │
│   ├── Lesson 15.4 — Kubernetes Workload and Network Security
│   │   ├── 15.4.1 — Pod Security Standards
│   │   ├── 15.4.2 — Security Contexts
│   │   ├── 15.4.3 — Network Policies
│   │   ├── 15.4.4 — Secret and Configuration Handling
│   │   ├── 15.4.5 — Admission Policy Enforcement
│   │   └── 15.4.6 — Runtime Detection and Logging
│   │
│   └── Lesson 15.5 — Platform Security and Policy Automation
│       ├── 15.5.1 — Infrastructure-as-Code Scanning
│       ├── 15.5.2 — Policy as Code
│       ├── 15.5.3 — GitOps Access Controls
│       ├── 15.5.4 — Cluster Configuration Auditing
│       ├── 15.5.5 — Platform Vulnerability Management
│       └── 15.5.6 — Secure Platform Recovery
│
├── 16. Data Security, Privacy and Resilience
│   │
│   ├── Lesson 16.1 — Data Classification and Lifecycle Security
│   │   ├── 16.1.1 — Data Inventory and Ownership
│   │   ├── 16.1.2 — Public, Internal and Sensitive Data
│   │   ├── 16.1.3 — Data Collection and Minimization
│   │   ├── 16.1.4 — Data Processing and Sharing
│   │   ├── 16.1.5 — Data Retention and Disposal
│   │   └── 16.1.6 — Classification-Based Controls
│   │
│   ├── Lesson 16.2 — Database and Storage Security
│   │   ├── 16.2.1 — Database Authentication
│   │   ├── 16.2.2 — Roles and Grants
│   │   ├── 16.2.3 — Row and Column-Level Access
│   │   ├── 16.2.4 — Encryption at Rest and in Transit
│   │   ├── 16.2.5 — Database Audit Logs
│   │   └── 16.2.6 — Secure Backup and Restoration
│   │
│   ├── Lesson 16.3 — Data Loss Prevention and Privacy Engineering
│   │   ├── 16.3.1 — Sensitive Data Discovery
│   │   ├── 16.3.2 — Data Loss Prevention Policies
│   │   ├── 16.3.3 — Data Masking
│   │   ├── 16.3.4 — Pseudonymization and Anonymization
│   │   ├── 16.3.5 — Privacy by Design
│   │   └── 16.3.6 — Privacy Risk Assessment
│   │
│   ├── Lesson 16.4 — Backup, Recovery and Ransomware Resilience
│   │   ├── 16.4.1 — Backup Types and Retention
│   │   ├── 16.4.2 — Offline and Immutable Backups
│   │   ├── 16.4.3 — Recovery Point Objective
│   │   ├── 16.4.4 — Recovery Time Objective
│   │   ├── 16.4.5 — Restore Testing
│   │   └── 16.4.6 — Ransomware Recovery Planning
│   │
│   └── Lesson 16.5 — Data Governance and Secure Data Flows
│       ├── 16.5.1 — Data Lineage and Provenance
│       ├── 16.5.2 — Ownership and Stewardship
│       ├── 16.5.3 — Data Access Approval
│       ├── 16.5.4 — Cross-System Data Transfers
│       ├── 16.5.5 — Data Security Monitoring
│       └── 16.5.6 — Retention and Deletion Verification
│
├── 17. Security Operations and Detection Engineering
│   │
│   ├── Lesson 17.1 — Security Operations Center Fundamentals
│   │   ├── 17.1.1 — SOC Purpose and Structure
│   │   ├── 17.1.2 — Security Analyst Roles
│   │   ├── 17.1.3 — Security Events, Alerts and Incidents
│   │   ├── 17.1.4 — Alert Triage Workflow
│   │   ├── 17.1.5 — Escalation and Case Management
│   │   └── 17.1.6 — SOC Operational Metrics
│   │
│   ├── Lesson 17.2 — Security Logging and Telemetry
│   │   ├── 17.2.1 — Endpoint and Server Logs
│   │   ├── 17.2.2 — Network and DNS Telemetry
│   │   ├── 17.2.3 — Identity and Authentication Logs
│   │   ├── 17.2.4 — Application and Cloud Audit Logs
│   │   ├── 17.2.5 — Log Normalization and Enrichment
│   │   └── 17.2.6 — Log Retention and Integrity
│   │
│   ├── Lesson 17.3 — Security Information and Event Management
│   │   ├── 17.3.1 — SIEM Architecture
│   │   ├── 17.3.2 — Log Collection and Ingestion
│   │   ├── 17.3.3 — Parsing and Field Extraction
│   │   ├── 17.3.4 — Search and Query Fundamentals
│   │   ├── 17.3.5 — Event Correlation
│   │   └── 17.3.6 — Dashboards and Alert Routing
│   │
│   ├── Lesson 17.4 — Detection Engineering
│   │   ├── 17.4.1 — Detection Hypotheses
│   │   ├── 17.4.2 — Behavioral and Signature-Based Rules
│   │   ├── 17.4.3 — Sigma Rule Concepts
│   │   ├── 17.4.4 — Detection Testing with Benign Events
│   │   ├── 17.4.5 — False Positive and False Negative Analysis
│   │   └── 17.4.6 — Detection Coverage and Rule Lifecycle
│   │
│   └── Lesson 17.5 — Security Automation and Orchestration
│       ├── 17.5.1 — SOAR Architecture
│       ├── 17.5.2 — Security Playbooks
│       ├── 17.5.3 — Alert Enrichment Automation
│       ├── 17.5.4 — Ticket and Case Integration
│       ├── 17.5.5 — Human Approval for Response Actions
│       └── 17.5.6 — Automation Audit and Reliability
│
├── 18. Cyber Threat Intelligence and Threat Hunting
│   │
│   ├── Lesson 18.1 — Threat Intelligence Fundamentals
│   │   ├── 18.1.1 — Strategic, Operational and Tactical Intelligence
│   │   ├── 18.1.2 — Indicators of Compromise
│   │   ├── 18.1.3 — Indicators of Attack
│   │   ├── 18.1.4 — Threat Intelligence Lifecycle
│   │   ├── 18.1.5 — Source Reliability and Confidence
│   │   └── 18.1.6 — Intelligence Requirements
│   │
│   ├── Lesson 18.2 — Threat Frameworks and Defensive Mapping
│   │   ├── 18.2.1 — Cyber Kill Chain Concepts
│   │   ├── 18.2.2 — MITRE ATT&CK Tactics and Techniques
│   │   ├── 18.2.3 — MITRE D3FEND Concepts
│   │   ├── 18.2.4 — Threat Behavior Mapping
│   │   ├── 18.2.5 — Control and Detection Coverage
│   │   └── 18.2.6 — Defensive Gap Analysis
│   │
│   ├── Lesson 18.3 — Threat Intelligence Collection and Sharing
│   │   ├── 18.3.1 — Public Threat Reports and Advisories
│   │   ├── 18.3.2 — Indicator Enrichment
│   │   ├── 18.3.3 — STIX and TAXII Concepts
│   │   ├── 18.3.4 — Threat Intelligence Platforms
│   │   ├── 18.3.5 — Indicator Expiration and Context
│   │   └── 18.3.6 — Responsible Intelligence Sharing
│   │
│   ├── Lesson 18.4 — Threat Hunting Methodology
│   │   ├── 18.4.1 — Hypothesis-Driven Hunting
│   │   ├── 18.4.2 — Data Source Selection
│   │   ├── 18.4.3 — Behavioral Baselines
│   │   ├── 18.4.4 — Historical Event Searching
│   │   ├── 18.4.5 — Evidence Correlation and Validation
│   │   └── 18.4.6 — Hunt Findings and Detection Improvements
│   │
│   └── Lesson 18.5 — Threat Analysis and Reporting
│       ├── 18.5.1 — Threat Actor Profiling from Public Reports
│       ├── 18.5.2 — Campaign and Infrastructure Relationships
│       ├── 18.5.3 — Intelligence Confidence Levels
│       ├── 18.5.4 — Organizational Relevance Assessment
│       ├── 18.5.5 — Technical and Executive Reports
│       └── 18.5.6 — Turning Intelligence into Defensive Actions
│
├── 19. Incident Response and Cyber Recovery
│   │
│   ├── Lesson 19.1 — Incident Response Foundations
│   │   ├── 19.1.1 — Incident Response Objectives
│   │   ├── 19.1.2 — Preparation and Readiness
│   │   ├── 19.1.3 — Detection and Analysis
│   │   ├── 19.1.4 — Containment, Eradication and Recovery
│   │   ├── 19.1.5 — Post-Incident Improvement
│   │   └── 19.1.6 — Incident Roles and Communications
│   │
│   ├── Lesson 19.2 — Incident Triage and Investigation
│   │   ├── 19.2.1 — Initial Alert Validation
│   │   ├── 19.2.2 — Incident Scope Assessment
│   │   ├── 19.2.3 — Severity and Priority
│   │   ├── 19.2.4 — Affected Asset Identification
│   │   ├── 19.2.5 — Evidence Preservation
│   │   └── 19.2.6 — Incident Timeline Development
│   │
│   ├── Lesson 19.3 — Containment and Eradication
│   │   ├── 19.3.1 — Short-Term and Long-Term Containment
│   │   ├── 19.3.2 — Endpoint and Account Isolation
│   │   ├── 19.3.3 — Malicious Artifact Removal
│   │   ├── 19.3.4 — Credential Reset and Revocation
│   │   ├── 19.3.5 — Configuration and Vulnerability Remediation
│   │   └── 19.3.6 — Containment Impact Assessment
│   │
│   ├── Lesson 19.4 — Recovery and Business Continuity
│   │   ├── 19.4.1 — Restoring Trusted Systems
│   │   ├── 19.4.2 — Backup Integrity Verification
│   │   ├── 19.4.3 — Service Recovery Sequencing
│   │   ├── 19.4.4 — Post-Recovery Security Monitoring
│   │   ├── 19.4.5 — Business Continuity Planning
│   │   └── 19.4.6 — Recovery Acceptance Criteria
│   │
│   └── Lesson 19.5 — Incident Response Playbooks and Exercises
│       ├── 19.5.1 — Phishing Response
│       ├── 19.5.2 — Account Compromise Response
│       ├── 19.5.3 — Malware and Ransomware Response
│       ├── 19.5.4 — Cloud Exposure Response
│       ├── 19.5.5 — Tabletop Exercise Design
│       └── 19.5.6 — Lessons Learned and Playbook Improvement
│
├── 20. Digital Forensics and Evidence Analysis
│   │
│   ├── Lesson 20.1 — Digital Forensics Foundations
│   │   ├── 20.1.1 — Digital Evidence Types
│   │   ├── 20.1.2 — Evidence Integrity
│   │   ├── 20.1.3 — Chain of Custody
│   │   ├── 20.1.4 — Collection and Preservation Principles
│   │   ├── 20.1.5 — Order of Volatility
│   │   └── 20.1.6 — Forensic Investigation Documentation
│   │
│   ├── Lesson 20.2 — Host and File System Forensics
│   │   ├── 20.2.1 — Disk and File System Artifacts
│   │   ├── 20.2.2 — File Metadata and Timestamps
│   │   ├── 20.2.3 — Operating System Artifacts
│   │   ├── 20.2.4 — User Activity Evidence
│   │   ├── 20.2.5 — File Hash Verification
│   │   └── 20.2.6 — Supporting an Evidence-Based Timeline
│   │
│   ├── Lesson 20.3 — Memory and Process Forensics
│   │   ├── 20.3.1 — Volatile Memory Concepts
│   │   ├── 20.3.2 — Memory Acquisition Considerations
│   │   ├── 20.3.3 — Process and Module Evidence
│   │   ├── 20.3.4 — Network Connection Artifacts
│   │   ├── 20.3.5 — Memory Analysis Tool Concepts
│   │   └── 20.3.6 — Correlating Memory and Disk Findings
│   │
│   ├── Lesson 20.4 — Network and Cloud Forensics
│   │   ├── 20.4.1 — Packet Capture Evidence
│   │   ├── 20.4.2 — Flow and DNS Records
│   │   ├── 20.4.3 — Web Proxy and Firewall Logs
│   │   ├── 20.4.4 — Cloud Audit Trail Evidence
│   │   ├── 20.4.5 — Ephemeral Workload Evidence
│   │   └── 20.4.6 — Cross-Source Event Correlation
│   │
│   └── Lesson 20.5 — Forensic Reporting and Validation
│       ├── 20.5.1 — Investigation Hypotheses
│       ├── 20.5.2 — Evidence Corroboration
│       ├── 20.5.3 — Distinguishing Facts from Inferences
│       ├── 20.5.4 — Tool Limitations and Uncertainty
│       ├── 20.5.5 — Forensic Report Structure
│       └── 20.5.6 — Evidence Retention and Secure Disposal
│
├── 21. Malware Defense and Specialized Security Domains
│   │
│   ├── Lesson 21.1 — Malware Types and Defensive Behavior Analysis
│   │   ├── 21.1.1 — Viruses and Worms
│   │   ├── 21.1.2 — Trojans and Spyware
│   │   ├── 21.1.3 — Ransomware
│   │   ├── 21.1.4 — Rootkits and Botnet Concepts
│   │   ├── 21.1.5 — Malware Behavioral Indicators
│   │   └── 21.1.6 — Prevention and Containment Strategies
│   │
│   ├── Lesson 21.2 — Defensive Malware Analysis Foundations
│   │   ├── 21.2.1 — Isolated Analysis Environments
│   │   ├── 21.2.2 — Benign Training Samples
│   │   ├── 21.2.3 — Static File Inspection
│   │   ├── 21.2.4 — Behavioral Analysis Concepts
│   │   ├── 21.2.5 — Hashes, Strings and Observable Artifacts
│   │   └── 21.2.6 — Malware Analysis Reporting
│   │
│   ├── Lesson 21.3 — Social Engineering and Human-Centered Security
│   │   ├── 21.3.1 — Phishing and Impersonation Risks
│   │   ├── 21.3.2 — Business Email Compromise
│   │   ├── 21.3.3 — Social Engineering Warning Signs
│   │   ├── 21.3.4 — Out-of-Band Verification
│   │   ├── 21.3.5 — Security Awareness and Reporting
│   │   └── 21.3.6 — Evaluating Awareness Programs
│   │
│   ├── Lesson 21.4 — IoT, Embedded and Operational Technology Security
│   │   ├── 21.4.1 — IoT and OT Trust Boundaries
│   │   ├── 21.4.2 — Device Identity and Firmware Integrity
│   │   ├── 21.4.3 — Industrial Network Segmentation
│   │   ├── 21.4.4 — Secure Device Updates
│   │   ├── 21.4.5 — Safety and Availability Requirements
│   │   └── 21.4.6 — Device Monitoring and Asset Lifecycle
│   │
│   └── Lesson 21.5 — AI Security and Emerging Threats
│       ├── 21.5.1 — AI System Trust Boundaries
│       ├── 21.5.2 — Prompt Injection and Data Leakage Risks
│       ├── 21.5.3 — Model and Training Data Integrity
│       ├── 21.5.4 — AI-Assisted Security Monitoring
│       ├── 21.5.5 — Post-Quantum Cryptography Concepts
│       └── 21.5.6 — Emerging Technology Risk Assessment
│
├── 22. Security Governance, Risk and Compliance
│   │
│   ├── Lesson 22.1 — Security Governance and Organization
│   │   ├── 22.1.1 — Security Strategy and Objectives
│   │   ├── 22.1.2 — Roles and Accountability
│   │   ├── 22.1.3 — Policies, Standards and Procedures
│   │   ├── 22.1.4 — Security Program Management
│   │   ├── 22.1.5 — Security Culture
│   │   └── 22.1.6 — Management Reporting
│   │
│   ├── Lesson 22.2 — Enterprise Risk Management
│   │   ├── 22.2.1 — Risk Register and Risk Ownership
│   │   ├── 22.2.2 — Qualitative and Quantitative Assessment
│   │   ├── 22.2.3 — Control Assessment
│   │   ├── 22.2.4 — Third-Party and Supply Chain Risk
│   │   ├── 22.2.5 — Risk Acceptance and Treatment Plans
│   │   └── 22.2.6 — Key Risk Indicators
│   │
│   ├── Lesson 22.3 — Security Frameworks and Standards
│   │   ├── 22.3.1 — NIST Cybersecurity Framework
│   │   ├── 22.3.2 — ISO 27001 and Information Security Management
│   │   ├── 22.3.3 — CIS Critical Security Controls
│   │   ├── 22.3.4 — Control Mapping
│   │   ├── 22.3.5 — Security Maturity Assessment
│   │   └── 22.3.6 — Framework Implementation Planning
│   │
│   ├── Lesson 22.4 — Compliance and Privacy Governance
│   │   ├── 22.4.1 — Regulatory and Contractual Obligations
│   │   ├── 22.4.2 — Compliance Scope
│   │   ├── 22.4.3 — Privacy and Data Protection Principles
│   │   ├── 22.4.4 — Security Evidence Collection
│   │   ├── 22.4.5 — Compliance Audits and Exceptions
│   │   └── 22.4.6 — Continuous Compliance
│   │
│   └── Lesson 22.5 — Security Assurance and Business Resilience
│       ├── 22.5.1 — Security Control Testing
│       ├── 22.5.2 — Business Impact Analysis
│       ├── 22.5.3 — Disaster Recovery and Continuity Testing
│       ├── 22.5.4 — Security Metrics and Management Review
│       ├── 22.5.5 — Supplier Security Assurance
│       └── 22.5.6 — Continuous Improvement Roadmaps
│
├── 23. Authorized Security Assessments and Validation
│   │
│   ├── Lesson 23.1 — Ethical Security Testing Foundations
│   │   ├── 23.1.1 — Permission and Written Authorization
│   │   ├── 23.1.2 — Assessment Scope and Rules of Engagement
│   │   ├── 23.1.3 — Test Environment and Safety Constraints
│   │   ├── 23.1.4 — Assessment Types and Objectives
│   │   ├── 23.1.5 — Data Handling and Confidentiality
│   │   └── 23.1.6 — Responsible Disclosure
│   │
│   ├── Lesson 23.2 — Security Assessment Planning
│   │   ├── 23.2.1 — Asset and Application Inventory
│   │   ├── 23.2.2 — Architecture and Threat Model Review
│   │   ├── 23.2.3 — Test Case Design
│   │   ├── 23.2.4 — Safe Configuration Verification
│   │   ├── 23.2.5 — Evidence Collection Plan
│   │   └── 23.2.6 — Assessment Exit Criteria
│   │
│   ├── Lesson 23.3 — Authorized Penetration Testing Concepts
│   │   ├── 23.3.1 — Black-Box, Gray-Box and White-Box Assessments
│   │   ├── 23.3.2 — Reconnaissance and Exposure Assessment Concepts
│   │   ├── 23.3.3 — Vulnerability Validation in Isolated Labs
│   │   ├── 23.3.4 — Impact Demonstration Using Benign Test Cases
│   │   ├── 23.3.5 — Prioritized Findings
│   │   └── 23.3.6 — Remediation and Retesting
│   │
│   ├── Lesson 23.4 — Security Control Validation and Purple Teaming
│   │   ├── 23.4.1 — Red, Blue and Purple Team Roles
│   │   ├── 23.4.2 — Approved Adversary Simulation Concepts
│   │   ├── 23.4.3 — Benign Detection Test Events
│   │   ├── 23.4.4 — Control Coverage Measurement
│   │   ├── 23.4.5 — Collaborative Remediation
│   │   └── 23.4.6 — Retest and Improvement Cycles
│   │
│   └── Lesson 23.5 — Security Assessment Reporting
│       ├── 23.5.1 — Finding Structure and Reproducible Evidence
│       ├── 23.5.2 — Severity and Business Impact
│       ├── 23.5.3 — Practical Remediation Recommendations
│       ├── 23.5.4 — Technical Report and Executive Summary
│       ├── 23.5.5 — Tracking Remediation Ownership
│       └── 23.5.6 — Closure and Residual Risk
│
└── 24. Practical Cybersecurity Engineering Projects
    │
    ├── Lesson 24.1 — Build a Hardened Linux and Windows Lab
    │   ├── 24.1.1 — Lab Network Isolation
    │   ├── 24.1.2 — Operating System Baseline Selection
    │   ├── 24.1.3 — Least-Privilege User Configuration
    │   ├── 24.1.4 — Host Firewall and Audit Logging
    │   ├── 24.1.5 — Hardening Verification
    │   └── 24.1.6 — Documenting Baseline Results
    │
    ├── Lesson 24.2 — Build a Secure Enterprise Network
    │   ├── 24.2.1 — Network Topology and Security Zones
    │   ├── 24.2.2 — Firewall Policy Design
    │   ├── 24.2.3 — Secure Remote Access Design
    │   ├── 24.2.4 — Network Monitoring Sensors
    │   ├── 24.2.5 — Traffic and Segmentation Verification
    │   └── 24.2.6 — Network Security Report
    │
    ├── Lesson 24.3 — Build a Secure Web Application and API
    │   ├── 24.3.1 — Application Threat Modeling
    │   ├── 24.3.2 — Authentication and Authorization Design
    │   ├── 24.3.3 — Secure Input and Data Handling
    │   ├── 24.3.4 — Dependency and Security Testing
    │   ├── 24.3.5 — Secure Deployment Pipeline
    │   └── 24.3.6 — Application Security Review
    │
    ├── Lesson 24.4 — Build a Mini Security Operations Center
    │   ├── 24.4.1 — Security Telemetry Collection
    │   ├── 24.4.2 — Centralized Log Ingestion
    │   ├── 24.4.3 — Detection Rules and Benign Test Events
    │   ├── 24.4.4 — Alert Triage and Investigation
    │   ├── 24.4.5 — Incident Response Playbook
    │   └── 24.4.6 — SOC Metrics and Coverage Review
    │
    └── Lesson 24.5 — End-to-End Enterprise Cybersecurity Capstone
        ├── 24.5.1 — Enterprise Asset and Risk Assessment
        ├── 24.5.2 — Identity, Network and Cloud Security Design
        ├── 24.5.3 — Vulnerability and Exposure Management
        ├── 24.5.4 — Detection and Incident Response Integration
        ├── 24.5.5 — Recovery and Compliance Validation
        └── 24.5.6 — Final Security Architecture and Assessment Report
```

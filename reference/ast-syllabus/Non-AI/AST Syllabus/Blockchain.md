# Blockchain — Syllabus

**AST-style hierarchical knowledge tree | Beginner → Advanced**

- **Category:** Security & Decentralized Systems
- **Sections:** 18
- **Lessons:** 90
- **Sublessons:** 540
- **Structure:** Subject → Section → Lesson → Numbered sublesson
- **Curriculum:** Independent

## Lesson generation rules

- Generate one lesson group for each node beginning with `Lesson <section.lesson ID> —`.
- Include every numbered sublesson in its parent group in tree order. Stop at the end of the lesson subtree.
- Do not skip, merge, split or renumber lessons or sublessons.
- Treat Blockchain as an independent curriculum covering distributed ledgers, cryptography, consensus, Bitcoin, Ethereum, Solidity, decentralized applications, tokens, DeFi, scaling, interoperability, security, enterprise applications, infrastructure and practical engineering. Use local or test networks with test assets for practical exercises.

## Complete syllabus tree

```text
Blockchain
│
├── 01. Blockchain and Distributed Ledger Foundations
│   │
│   ├── Lesson 1.1 — Introduction to Blockchain
│   │   ├── 1.1.1 — What Is a Blockchain?
│   │   ├── 1.1.2 — Centralized and Distributed Ledgers
│   │   ├── 1.1.3 — Digital Transactions and Records
│   │   ├── 1.1.4 — Blocks and Linked History
│   │   ├── 1.1.5 — Replication and Shared State
│   │   └── 1.1.6 — Blockchain Use Cases and Limitations
│   │
│   ├── Lesson 1.2 — Trust and Decentralization
│   │   ├── 1.2.1 — Trusted Intermediaries
│   │   ├── 1.2.2 — Peer-to-Peer Trust
│   │   ├── 1.2.3 — Permissionless and Permissioned Participation
│   │   ├── 1.2.4 — Decentralization Dimensions
│   │   ├── 1.2.5 — Transparency and Auditability
│   │   └── 1.2.6 — Tradeoffs Between Trust and Coordination
│   │
│   ├── Lesson 1.3 — Blockchain Architecture
│   │   ├── 1.3.1 — Nodes and Network Participants
│   │   ├── 1.3.2 — Transaction Layer
│   │   ├── 1.3.3 — Consensus Layer
│   │   ├── 1.3.4 — Execution Layer
│   │   ├── 1.3.5 — Data Availability and Storage Layer
│   │   └── 1.3.6 — Application and Interface Layer
│   │
│   ├── Lesson 1.4 — Blockchain State and Ledger Models
│   │   ├── 1.4.1 — Ledger History Versus Current State
│   │   ├── 1.4.2 — State Transitions
│   │   ├── 1.4.3 — Unspent Transaction Output Model
│   │   ├── 1.4.4 — Account-Based Model
│   │   ├── 1.4.5 — State Commitments
│   │   └── 1.4.6 — Deterministic State Reconstruction
│   │
│   └── Lesson 1.5 — Blockchain Ecosystem and Development Environment
│       ├── 1.5.1 — Public and Private Blockchain Networks
│       ├── 1.5.2 — Cryptocurrencies and Utility Applications
│       ├── 1.5.3 — Smart Contract Platforms
│       ├── 1.5.4 — Testnets and Local Development Networks
│       ├── 1.5.5 — Explorers, Wallets and Node Interfaces
│       └── 1.5.6 — Responsible Experimentation with Test Assets
│
├── 02. Cryptography for Blockchain
│   │
│   ├── Lesson 2.1 — Cryptographic Hash Functions
│   │   ├── 2.1.1 — Input Data and Hash Digests
│   │   ├── 2.1.2 — Deterministic Hashing
│   │   ├── 2.1.3 — Preimage and Collision Resistance
│   │   ├── 2.1.4 — SHA-256 and Keccak-256 Concepts
│   │   ├── 2.1.5 — Hash Avalanche Effect
│   │   └── 2.1.6 — Hashing Versus Encryption
│   │
│   ├── Lesson 2.2 — Public-Key Cryptography and Digital Signatures
│   │   ├── 2.2.1 — Public and Private Keys
│   │   ├── 2.2.2 — Elliptic Curve Cryptography Concepts
│   │   ├── 2.2.3 — Signing Transaction Data
│   │   ├── 2.2.4 — Signature Verification
│   │   ├── 2.2.5 — Address Derivation Concepts
│   │   └── 2.2.6 — Key Ownership and Authorization
│   │
│   ├── Lesson 2.3 — Hash Chains and Merkle Trees
│   │   ├── 2.3.1 — Hash Pointers
│   │   ├── 2.3.2 — Linking Blocks Cryptographically
│   │   ├── 2.3.3 — Merkle Tree Construction
│   │   ├── 2.3.4 — Merkle Roots
│   │   ├── 2.3.5 — Merkle Inclusion Proofs
│   │   └── 2.3.6 — Tamper-Evident Record Verification
│   │
│   ├── Lesson 2.4 — Cryptographic Commitments and State Proofs
│   │   ├── 2.4.1 — Commitment Schemes
│   │   ├── 2.4.2 — Binding and Hiding Properties
│   │   ├── 2.4.3 — State Root Commitments
│   │   ├── 2.4.4 — Merkle Patricia Trie Concepts
│   │   ├── 2.4.5 — Sparse Merkle Trees
│   │   └── 2.4.6 — Verifiable State Membership
│   │
│   └── Lesson 2.5 — Cryptographic Key Management
│       ├── 2.5.1 — Secure Random Key Generation
│       ├── 2.5.2 — Seed Phrases and Key Derivation
│       ├── 2.5.3 — Hierarchical Deterministic Wallets
│       ├── 2.5.4 — Hardware and Software Key Storage
│       ├── 2.5.5 — Multisignature and Threshold Concepts
│       └── 2.5.6 — Backup and Recovery Responsibilities
│
├── 03. Distributed Systems and Peer-to-Peer Networks
│   │
│   ├── Lesson 3.1 — Distributed System Fundamentals
│   │   ├── 3.1.1 — Nodes and Independent Processes
│   │   ├── 3.1.2 — Messages and Communication
│   │   ├── 3.1.3 — Replication
│   │   ├── 3.1.4 — Consistency and Availability
│   │   ├── 3.1.5 — Network Partitions
│   │   └── 3.1.6 — Fault Models and Failure Recovery
│   │
│   ├── Lesson 3.2 — Peer-to-Peer Network Architecture
│   │   ├── 3.2.1 — Peer Discovery
│   │   ├── 3.2.2 — Peer Connections
│   │   ├── 3.2.3 — Network Topologies
│   │   ├── 3.2.4 — Gossip Protocols
│   │   ├── 3.2.5 — Message Propagation
│   │   └── 3.2.6 — Peer Reputation and Network Health
│   │
│   ├── Lesson 3.3 — Distributed State and Ordering
│   │   ├── 3.3.1 — Replicated State Machines
│   │   ├── 3.3.2 — Transaction Ordering
│   │   ├── 3.3.3 — Clocks and Event Ordering
│   │   ├── 3.3.4 — Concurrent Transactions
│   │   ├── 3.3.5 — Deterministic Execution
│   │   └── 3.3.6 — State Convergence
│   │
│   ├── Lesson 3.4 — Fault Tolerance and Byzantine Behavior
│   │   ├── 3.4.1 — Crash Faults
│   │   ├── 3.4.2 — Byzantine Faults
│   │   ├── 3.4.3 — Byzantine Generals Problem
│   │   ├── 3.4.4 — Quorum Concepts
│   │   ├── 3.4.5 — Safety and Liveness
│   │   └── 3.4.6 — Network Synchrony Assumptions
│   │
│   └── Lesson 3.5 — Blockchain Network Operation
│       ├── 3.5.1 — Full Nodes and Light Clients
│       ├── 3.5.2 — Archive and Pruned Nodes
│       ├── 3.5.3 — Node Synchronization
│       ├── 3.5.4 — Block and Transaction Broadcasting
│       ├── 3.5.5 — Peer and Resource Management
│       └── 3.5.6 — Network Observation and Diagnostics
│
├── 04. Transactions, Blocks and Ledger Validation
│   │
│   ├── Lesson 4.1 — Blockchain Transaction Lifecycle
│   │   ├── 4.1.1 — Transaction Inputs and Outputs
│   │   ├── 4.1.2 — Transaction Construction
│   │   ├── 4.1.3 — Digital Signing
│   │   ├── 4.1.4 — Broadcasting and Validation
│   │   ├── 4.1.5 — Transaction Inclusion in Blocks
│   │   └── 4.1.6 — Confirmation and Finality
│   │
│   ├── Lesson 4.2 — Block Structure and Block Production
│   │   ├── 4.2.1 — Block Header and Body
│   │   ├── 4.2.2 — Previous Block Hash
│   │   ├── 4.2.3 — Transaction Root
│   │   ├── 4.2.4 — Block Height and Timestamp
│   │   ├── 4.2.5 — Block Assembly
│   │   └── 4.2.6 — Block Validation Rules
│   │
│   ├── Lesson 4.3 — Mempools and Transaction Fees
│   │   ├── 4.3.1 — Pending Transaction Pools
│   │   ├── 4.3.2 — Transaction Eligibility
│   │   ├── 4.3.3 — Fee Calculation Concepts
│   │   ├── 4.3.4 — Transaction Selection and Ordering
│   │   ├── 4.3.5 — Congestion and Fee Markets
│   │   └── 4.3.6 — Pending and Replaced Transactions
│   │
│   ├── Lesson 4.4 — Ledger Validation and Double-Spending Prevention
│   │   ├── 4.4.1 — Transaction Validity Rules
│   │   ├── 4.4.2 — Ownership and Balance Verification
│   │   ├── 4.4.3 — Duplicate Spending and Replay Risks
│   │   ├── 4.4.4 — Transaction Nonces and Spent Outputs
│   │   ├── 4.4.5 — Independent Block Verification
│   │   └── 4.4.6 — Invalid State Transition Rejection
│   │
│   └── Lesson 4.5 — Chain Forks and Finality
│       ├── 4.5.1 — Temporary Chain Forks
│       ├── 4.5.2 — Fork Choice Rules
│       ├── 4.5.3 — Chain Reorganizations
│       ├── 4.5.4 — Probabilistic Finality
│       ├── 4.5.5 — Deterministic and Economic Finality
│       └── 4.5.6 — Application Confirmation Policies
│
├── 05. Consensus Mechanisms and Cryptoeconomic Design
│   │
│   ├── Lesson 5.1 — Consensus Fundamentals
│   │   ├── 5.1.1 — Agreement on Ledger State
│   │   ├── 5.1.2 — Consensus Participants
│   │   ├── 5.1.3 — Leader Election and Block Proposals
│   │   ├── 5.1.4 — Voting and Quorums
│   │   ├── 5.1.5 — Sybil Resistance
│   │   └── 5.1.6 — Consensus Security Assumptions
│   │
│   ├── Lesson 5.2 — Proof of Work
│   │   ├── 5.2.1 — Computational Work and Hash Targets
│   │   ├── 5.2.2 — Mining Nonce Search Concepts
│   │   ├── 5.2.3 — Difficulty Adjustment
│   │   ├── 5.2.4 — Block Rewards and Fees
│   │   ├── 5.2.5 — Mining Pools and Hash Power Distribution
│   │   └── 5.2.6 — Security, Energy and Scalability Tradeoffs
│   │
│   ├── Lesson 5.3 — Proof of Stake
│   │   ├── 5.3.1 — Staking and Validator Participation
│   │   ├── 5.3.2 — Validator Selection
│   │   ├── 5.3.3 — Block Proposals and Attestations
│   │   ├── 5.3.4 — Stake-Weighted Voting
│   │   ├── 5.3.5 — Rewards, Penalties and Slashing
│   │   └── 5.3.6 — Economic Security and Validator Concentration
│   │
│   ├── Lesson 5.4 — Byzantine Fault Tolerant Consensus
│   │   ├── 5.4.1 — Practical Byzantine Fault Tolerance
│   │   ├── 5.4.2 — Proposal and Voting Phases
│   │   ├── 5.4.3 — Quorum Certificates
│   │   ├── 5.4.4 — Tendermint-Style Consensus
│   │   ├── 5.4.5 — HotStuff Concepts
│   │   └── 5.4.6 — Finality and Validator Set Changes
│   │
│   └── Lesson 5.5 — Alternative Consensus and Protocol Incentives
│       ├── 5.5.1 — Proof of Authority
│       ├── 5.5.2 — Delegated Proof of Stake
│       ├── 5.5.3 — Avalanche Consensus Concepts
│       ├── 5.5.4 — Game Theory and Incentive Alignment
│       ├── 5.5.5 — Maximal Extractable Value (MEV) Concepts
│       └── 5.5.6 — Consensus Comparison and Tradeoff Analysis
│
├── 06. Bitcoin Architecture and Transaction Model
│   │
│   ├── Lesson 6.1 — Bitcoin Foundations
│   │   ├── 6.1.1 — Bitcoin Network and Ledger
│   │   ├── 6.1.2 — Satoshis and Value Representation
│   │   ├── 6.1.3 — Bitcoin Issuance Schedule Concepts
│   │   ├── 6.1.4 — Bitcoin Addresses
│   │   ├── 6.1.5 — Bitcoin Node Roles
│   │   └── 6.1.6 — Bitcoin Protocol Rules and Upgrades
│   │
│   ├── Lesson 6.2 — Bitcoin UTXO Transactions
│   │   ├── 6.2.1 — Unspent Transaction Outputs
│   │   ├── 6.2.2 — Transaction Inputs and Output References
│   │   ├── 6.2.3 — Output Creation
│   │   ├── 6.2.4 — Change Outputs
│   │   ├── 6.2.5 — Transaction Fees and Conservation of Value
│   │   └── 6.2.6 — UTXO Selection Concepts
│   │
│   ├── Lesson 6.3 — Bitcoin Script and Spending Conditions
│   │   ├── 6.3.1 — Stack-Based Script Execution
│   │   ├── 6.3.2 — Locking and Unlocking Conditions
│   │   ├── 6.3.3 — Public-Key and Signature Checks
│   │   ├── 6.3.4 — Multisignature Spending
│   │   ├── 6.3.5 — Time Locks
│   │   └── 6.3.6 — Script Validation and Limitations
│   │
│   ├── Lesson 6.4 — Bitcoin Blocks, Mining and Verification
│   │   ├── 6.4.1 — Bitcoin Block Header
│   │   ├── 6.4.2 — Merkle Root of Transactions
│   │   ├── 6.4.3 — Proof-of-Work Target
│   │   ├── 6.4.4 — Coinbase Transaction
│   │   ├── 6.4.5 — Block Subsidy and Transaction Fees
│   │   └── 6.4.6 — Independent Chain Verification
│   │
│   └── Lesson 6.5 — Bitcoin Protocol Features and Payment Channels
│       ├── 6.5.1 — Segregated Witness (SegWit)
│       ├── 6.5.2 — Transaction Identifiers and Witness Data
│       ├── 6.5.3 — Taproot and Schnorr Signatures
│       ├── 6.5.4 — Bitcoin Payment Channels
│       ├── 6.5.5 — Lightning Network Concepts
│       └── 6.5.6 — Bitcoin Security and Scaling Tradeoffs
│
├── 07. Ethereum Architecture and Virtual Machine
│   │
│   ├── Lesson 7.1 — Ethereum Fundamentals
│   │   ├── 7.1.1 — Ethereum as a Programmable State Machine
│   │   ├── 7.1.2 — Ether, Wei and Gas Units
│   │   ├── 7.1.3 — Externally Owned Accounts
│   │   ├── 7.1.4 — Contract Accounts
│   │   ├── 7.1.5 — Account Balances and Nonces
│   │   └── 7.1.6 — Ethereum World State
│   │
│   ├── Lesson 7.2 — Ethereum Transactions and Gas
│   │   ├── 7.2.1 — Transaction Fields
│   │   ├── 7.2.2 — Value Transfers and Contract Calls
│   │   ├── 7.2.3 — Transaction Types
│   │   ├── 7.2.4 — Gas Limits and Gas Usage
│   │   ├── 7.2.5 — Base Fees and Priority Fees
│   │   └── 7.2.6 — Transaction Receipts and Failed Execution
│   │
│   ├── Lesson 7.3 — Ethereum Virtual Machine (EVM)
│   │   ├── 7.3.1 — EVM Bytecode
│   │   ├── 7.3.2 — Opcodes and Stack Execution
│   │   ├── 7.3.3 — Transient Memory
│   │   ├── 7.3.4 — Persistent Storage
│   │   ├── 7.3.5 — Calldata and Return Data
│   │   └── 7.3.6 — Execution Context and Gas Accounting
│   │
│   ├── Lesson 7.4 — Ethereum Block Production and Consensus
│   │   ├── 7.4.1 — Execution and Consensus Clients
│   │   ├── 7.4.2 — Proof-of-Stake Validators
│   │   ├── 7.4.3 — Slots and Epochs
│   │   ├── 7.4.4 — Proposing Blocks and Attestations
│   │   ├── 7.4.5 — Fork Choice and Finality
│   │   └── 7.4.6 — Execution Payload Validation
│   │
│   └── Lesson 7.5 — Ethereum State, Events and Interfaces
│       ├── 7.5.1 — Account State and Storage Roots
│       ├── 7.5.2 — Contract State Transitions
│       ├── 7.5.3 — Transaction Receipts and Logs
│       ├── 7.5.4 — Event Topics and Bloom Filters
│       ├── 7.5.5 — JSON-RPC Interfaces
│       └── 7.5.6 — Reading Blockchain State and History
│
├── 08. Smart Contracts and Solidity Programming
│   │
│   ├── Lesson 8.1 — Smart Contract Fundamentals
│   │   ├── 8.1.1 — On-Chain Programs
│   │   ├── 8.1.2 — Deterministic Contract Execution
│   │   ├── 8.1.3 — Contract State and Logic
│   │   ├── 8.1.4 — Deployment and Contract Addresses
│   │   ├── 8.1.5 — Function Calls and Transactions
│   │   └── 8.1.6 — Immutability and Upgrade Considerations
│   │
│   ├── Lesson 8.2 — Solidity Language Foundations
│   │   ├── 8.2.1 — Source Files and Contract Structure
│   │   ├── 8.2.2 — Primitive Data Types
│   │   ├── 8.2.3 — Variables and Constants
│   │   ├── 8.2.4 — Operators and Control Flow
│   │   ├── 8.2.5 — Functions and Return Values
│   │   └── 8.2.6 — Visibility and State Mutability
│   │
│   ├── Lesson 8.3 — Solidity Data Structures and Storage
│   │   ├── 8.3.1 — Arrays and Mappings
│   │   ├── 8.3.2 — Structs and Enums
│   │   ├── 8.3.3 — Value and Reference Types
│   │   ├── 8.3.4 — Storage, Memory and Calldata
│   │   ├── 8.3.5 — Storage Layout and Packing
│   │   └── 8.3.6 — Data Structure Gas Tradeoffs
│   │
│   ├── Lesson 8.4 — Solidity Contract Composition
│   │   ├── 8.4.1 — Constructors
│   │   ├── 8.4.2 — Inheritance and Interfaces
│   │   ├── 8.4.3 — Abstract Contracts
│   │   ├── 8.4.4 — Libraries
│   │   ├── 8.4.5 — Function Modifiers
│   │   └── 8.4.6 — Events and Custom Errors
│   │
│   └── Lesson 8.5 — Advanced Contract Execution Concepts
│       ├── 8.5.1 — Payable Functions and Ether Handling
│       ├── 8.5.2 — Receive and Fallback Functions
│       ├── 8.5.3 — External Contract Calls
│       ├── 8.5.4 — Call and Delegatecall Semantics
│       ├── 8.5.5 — Error Handling and Reverts
│       └── 8.5.6 — Checks-Effects-Interactions Pattern
│
├── 09. Smart Contract Development, Testing and Deployment
│   │
│   ├── Lesson 9.1 — Blockchain Development Toolchains
│   │   ├── 9.1.1 — Solidity Compiler and Compiler Settings
│   │   ├── 9.1.2 — Contract Bytecode and ABI
│   │   ├── 9.1.3 — Foundry Concepts
│   │   ├── 9.1.4 — Hardhat Concepts
│   │   ├── 9.1.5 — Local Blockchain Nodes
│   │   └── 9.1.6 — Project Structure and Dependency Management
│   │
│   ├── Lesson 9.2 — Contract Compilation and Deployment
│   │   ├── 9.2.1 — Compiling Smart Contracts
│   │   ├── 9.2.2 — Deployment Transactions
│   │   ├── 9.2.3 — Constructor Arguments
│   │   ├── 9.2.4 — Deployment Scripts
│   │   ├── 9.2.5 — Local and Testnet Deployment
│   │   └── 9.2.6 — Deployment Records and Source Verification
│   │
│   ├── Lesson 9.3 — Smart Contract Testing
│   │   ├── 9.3.1 — Unit Test Fundamentals
│   │   ├── 9.3.2 — Test Accounts and Fixtures
│   │   ├── 9.3.3 — Testing Events and Reverts
│   │   ├── 9.3.4 — Testing Permissions and State Changes
│   │   ├── 9.3.5 — Fuzz Testing
│   │   └── 9.3.6 — Invariant Testing
│   │
│   ├── Lesson 9.4 — Contract Interaction and Debugging
│   │   ├── 9.4.1 — ABI Encoding and Decoding
│   │   ├── 9.4.2 — Contract Read Calls
│   │   ├── 9.4.3 — Signed Write Transactions
│   │   ├── 9.4.4 — Transaction Traces
│   │   ├── 9.4.5 — Gas Usage Analysis
│   │   └── 9.4.6 — Debugging Reverted Transactions
│   │
│   └── Lesson 9.5 — Contract Lifecycle and Upgradeability
│       ├── 9.5.1 — Immutable Contract Design
│       ├── 9.5.2 — Proxy and Implementation Contracts
│       ├── 9.5.3 — Transparent and UUPS Proxy Concepts
│       ├── 9.5.4 — Storage Compatibility
│       ├── 9.5.5 — Upgrade Authorization and Timelocks
│       └── 9.5.6 — Migration and Upgrade Testing
│
├── 10. Blockchain Tokens, Standards and Digital Assets
│   │
│   ├── Lesson 10.1 — Token Fundamentals and Economic Models
│   │   ├── 10.1.1 — Native Coins Versus Contract Tokens
│   │   ├── 10.1.2 — Fungible and Non-Fungible Assets
│   │   ├── 10.1.3 — Utility and Governance Tokens
│   │   ├── 10.1.4 — Token Balances and Supply
│   │   ├── 10.1.5 — Issuance, Distribution and Burning
│   │   └── 10.1.6 — Token Design and Incentive Risks
│   │
│   ├── Lesson 10.2 — ERC-20 Fungible Tokens
│   │   ├── 10.2.1 — ERC-20 Interface
│   │   ├── 10.2.2 — Total Supply and Balances
│   │   ├── 10.2.3 — Transfer and TransferFrom
│   │   ├── 10.2.4 — Approvals and Allowances
│   │   ├── 10.2.5 — Transfer and Approval Events
│   │   └── 10.2.6 — Minting, Burning and Access Control
│   │
│   ├── Lesson 10.3 — Non-Fungible Tokens and ERC-721
│   │   ├── 10.3.1 — Unique Token Identifiers
│   │   ├── 10.3.2 — NFT Ownership and Transfers
│   │   ├── 10.3.3 — Metadata and Token URIs
│   │   ├── 10.3.4 — Minting and Burning NFTs
│   │   ├── 10.3.5 — Approvals and Safe Transfers
│   │   └── 10.3.6 — NFT Ownership Versus Intellectual Property Rights
│   │
│   ├── Lesson 10.4 — Multi-Token and Asset Standards
│   │   ├── 10.4.1 — ERC-1155 Multi-Token Model
│   │   ├── 10.4.2 — Fungible and Non-Fungible Token IDs
│   │   ├── 10.4.3 — Batch Transfers
│   │   ├── 10.4.4 — Safe Transfer Hooks
│   │   ├── 10.4.5 — Token Metadata Management
│   │   └── 10.4.6 — Comparing ERC-20, ERC-721 and ERC-1155
│   │
│   └── Lesson 10.5 — Tokenization and Asset Lifecycle
│       ├── 10.5.1 — Digital Representations of Assets
│       ├── 10.5.2 — On-Chain and Off-Chain Ownership Records
│       ├── 10.5.3 — Asset Issuance and Redemption Concepts
│       ├── 10.5.4 — Transfer Restrictions
│       ├── 10.5.5 — Custody and Legal Ownership Distinctions
│       └── 10.5.6 — Verifying Asset Backing and Dependencies
│
├── 11. Decentralized Applications and Web3 Integration
│   │
│   ├── Lesson 11.1 — Decentralized Application Architecture
│   │   ├── 11.1.1 — Frontend and Smart Contract Layers
│   │   ├── 11.1.2 — Wallets and Signers
│   │   ├── 11.1.3 — RPC Providers
│   │   ├── 11.1.4 — Off-Chain Services and Databases
│   │   ├── 11.1.5 — On-Chain and Off-Chain Responsibilities
│   │   └── 11.1.6 — Decentralization and User Experience Tradeoffs
│   │
│   ├── Lesson 11.2 — Wallet Connectivity and Account Management
│   │   ├── 11.2.1 — Browser and Mobile Wallets
│   │   ├── 11.2.2 — Wallet Connection Requests
│   │   ├── 11.2.3 — Account and Network Selection
│   │   ├── 11.2.4 — Message Signing
│   │   ├── 11.2.5 — Transaction Approval and Status
│   │   └── 11.2.6 — Permission Management and Safe User Interfaces
│   │
│   ├── Lesson 11.3 — Web3 Application Development
│   │   ├── 11.3.1 — JavaScript and TypeScript Integration
│   │   ├── 11.3.2 — Ethers.js and Viem Concepts
│   │   ├── 11.3.3 — Contract ABI Integration
│   │   ├── 11.3.4 — Reading Contract Data
│   │   ├── 11.3.5 — Submitting Test Transactions
│   │   └── 11.3.6 — Handling Pending, Confirmed and Failed Transactions
│   │
│   ├── Lesson 11.4 — Decentralized Storage and Indexing
│   │   ├── 11.4.1 — Content Addressing
│   │   ├── 11.4.2 — IPFS Architecture
│   │   ├── 11.4.3 — Content Identifiers and Pinning
│   │   ├── 11.4.4 — Filecoin and Persistence Concepts
│   │   ├── 11.4.5 — Event Indexing and Subgraphs
│   │   └── 11.4.6 — Designing Hybrid On-Chain and Off-Chain Storage
│   │
│   └── Lesson 11.5 — Account Abstraction and Web3 User Experience
│       ├── 11.5.1 — Smart Contract Wallets
│       ├── 11.5.2 — Account Abstraction Concepts
│       ├── 11.5.3 — User Operations and Bundlers
│       ├── 11.5.4 — Paymasters and Sponsored Gas Concepts
│       ├── 11.5.5 — Recovery and Spending Policies
│       └── 11.5.6 — Safe Transaction Previews and Wallet UX
│
├── 12. Decentralized Finance and Governance Protocols
│   │
│   ├── Lesson 12.1 — Decentralized Finance Fundamentals
│   │   ├── 12.1.1 — Financial Primitives as Smart Contracts
│   │   ├── 12.1.2 — Protocol Composability
│   │   ├── 12.1.3 — Custody and Automated Settlement
│   │   ├── 12.1.4 — Liquidity and Collateral Concepts
│   │   ├── 12.1.5 — Smart Contract and Economic Risk
│   │   └── 12.1.6 — Simulation with Test Assets
│   │
│   ├── Lesson 12.2 — Decentralized Exchanges and Automated Market Makers
│   │   ├── 12.2.1 — Order Books Versus Automated Market Makers
│   │   ├── 12.2.2 — Liquidity Pools
│   │   ├── 12.2.3 — Constant Product Formula
│   │   ├── 12.2.4 — Swap Calculation and Price Impact
│   │   ├── 12.2.5 — Liquidity Provider Accounting
│   │   └── 12.2.6 — Slippage and Liquidity Risk
│   │
│   ├── Lesson 12.3 — Lending, Borrowing and Collateral Protocols
│   │   ├── 12.3.1 — Lending Pools and Borrower Positions
│   │   ├── 12.3.2 — Collateralization
│   │   ├── 12.3.3 — Loan-to-Value and Health Factors
│   │   ├── 12.3.4 — Interest Rate Model Concepts
│   │   ├── 12.3.5 — Liquidation Mechanics
│   │   └── 12.3.6 — Oracle, Liquidity and Insolvency Risks
│   │
│   ├── Lesson 12.4 — Stablecoins and External Data Oracles
│   │   ├── 12.4.1 — Fiat-Backed and Crypto-Collateralized Models
│   │   ├── 12.4.2 — Algorithmic Stabilization Risks
│   │   ├── 12.4.3 — Minting and Redemption Concepts
│   │   ├── 12.4.4 — Oracle Data Feeds
│   │   ├── 12.4.5 — Price Aggregation and Data Freshness
│   │   └── 12.4.6 — Depegging and Oracle Failure Risks
│   │
│   └── Lesson 12.5 — Decentralized Autonomous Organizations (DAOs)
│       ├── 12.5.1 — Governance Tokens and Voting Power
│       ├── 12.5.2 — Proposals and Voting
│       ├── 12.5.3 — Delegation and Quorum
│       ├── 12.5.4 — Treasury and Multisignature Governance
│       ├── 12.5.5 — Execution Timelocks
│       └── 12.5.6 — Governance Capture and Accountability
│
├── 13. Blockchain Scalability and Layer 2 Systems
│   │
│   ├── Lesson 13.1 — Scalability Foundations
│   │   ├── 13.1.1 — Transaction Throughput
│   │   ├── 13.1.2 — Confirmation Latency
│   │   ├── 13.1.3 — Block Size and Gas Limits
│   │   ├── 13.1.4 — Execution and Storage Bottlenecks
│   │   ├── 13.1.5 — Decentralization, Security and Scalability Tradeoffs
│   │   └── 13.1.6 — Scaling Cost and Resource Metrics
│   │
│   ├── Lesson 13.2 — Layer 1 Scaling and Modular Architecture
│   │   ├── 13.2.1 — Vertical and Horizontal Scaling
│   │   ├── 13.2.2 — Parallel Transaction Execution
│   │   ├── 13.2.3 — Sharding Concepts
│   │   ├── 13.2.4 — Execution and Settlement Separation
│   │   ├── 13.2.5 — Modular Consensus and Data Availability
│   │   └── 13.2.6 — Layer 1 Scaling Tradeoffs
│   │
│   ├── Lesson 13.3 — Optimistic Rollups
│   │   ├── 13.3.1 — Layer 2 Transaction Execution
│   │   ├── 13.3.2 — Sequencers and Batch Submission
│   │   ├── 13.3.3 — State Commitments to Layer 1
│   │   ├── 13.3.4 — Fraud Proof Concepts
│   │   ├── 13.3.5 — Challenge Periods and Withdrawal Flow
│   │   └── 13.3.6 — Optimistic Rollup Security Assumptions
│   │
│   ├── Lesson 13.4 — Zero-Knowledge Rollups
│   │   ├── 13.4.1 — Validity Proof Fundamentals
│   │   ├── 13.4.2 — Off-Chain Execution and Proving
│   │   ├── 13.4.3 — State Transition Circuits
│   │   ├── 13.4.4 — Proof Verification on Layer 1
│   │   ├── 13.4.5 — zkEVM Concepts
│   │   └── 13.4.6 — Proving Cost and Rollup Tradeoffs
│   │
│   └── Lesson 13.5 — Data Availability and Layer 2 Infrastructure
│       ├── 13.5.1 — Data Availability Problem
│       ├── 13.5.2 — Calldata and Blob Data Concepts
│       ├── 13.5.3 — Data Availability Sampling
│       ├── 13.5.4 — Validium and Volition Concepts
│       ├── 13.5.5 — Sequencer Decentralization and Forced Inclusion
│       └── 13.5.6 — Rollup Finality and Exit Risks
│
├── 14. Blockchain Interoperability and Multi-Chain Ecosystems
│   │
│   ├── Lesson 14.1 — Alternative Blockchain Execution Models
│   │   ├── 14.1.1 — Solana Account and Program Model
│   │   ├── 14.1.2 — Parallel Execution and Account Access
│   │   ├── 14.1.3 — Cosmos Application-Specific Chains
│   │   ├── 14.1.4 — Polkadot Relay Chain and Parachains
│   │   ├── 14.1.5 — Move-Based Resource Models
│   │   └── 14.1.6 — Comparing Virtual Machines and State Models
│   │
│   ├── Lesson 14.2 — Cross-Chain Communication Foundations
│   │   ├── 14.2.1 — Independent Consensus Domains
│   │   ├── 14.2.2 — Cross-Chain Message Passing
│   │   ├── 14.2.3 — Source and Destination Chains
│   │   ├── 14.2.4 — Message Authentication and Finality
│   │   ├── 14.2.5 — Replay Protection
│   │   └── 14.2.6 — Cross-Chain Trust Assumptions
│   │
│   ├── Lesson 14.3 — Blockchain Bridges and Asset Transfers
│   │   ├── 14.3.1 — Lock-and-Mint Model
│   │   ├── 14.3.2 — Burn-and-Release Model
│   │   ├── 14.3.3 — Wrapped Assets
│   │   ├── 14.3.4 — Liquidity-Based Bridges
│   │   ├── 14.3.5 — Bridge Validators and Verification
│   │   └── 14.3.6 — Bridge Custody and Failure Risks
│   │
│   ├── Lesson 14.4 — Interoperability Protocols
│   │   ├── 14.4.1 — Inter-Blockchain Communication (IBC)
│   │   ├── 14.4.2 — Light Client Verification
│   │   ├── 14.4.3 — Cross-Chain Packet Lifecycle
│   │   ├── 14.4.4 — Shared Security Concepts
│   │   ├── 14.4.5 — Atomic Swap Concepts
│   │   └── 14.4.6 — Interoperability Protocol Comparison
│   │
│   └── Lesson 14.5 — Multi-Chain Application Design
│       ├── 14.5.1 — Chain Selection and Network Configuration
│       ├── 14.5.2 — Chain IDs and Address Formats
│       ├── 14.5.3 — Cross-Chain State Synchronization
│       ├── 14.5.4 — Delayed and Failed Message Handling
│       ├── 14.5.5 — Cross-Chain Indexing
│       └── 14.5.6 — User Experience and Trust-Boundary Design
│
├── 15. Blockchain and Smart Contract Security
│   │
│   ├── Lesson 15.1 — Blockchain Threat Modeling
│   │   ├── 15.1.1 — Assets and Trust Boundaries
│   │   ├── 15.1.2 — Protocol and Application Threats
│   │   ├── 15.1.3 — Consensus Security Risks
│   │   ├── 15.1.4 — Wallet and Key Management Risks
│   │   ├── 15.1.5 — Oracle and Bridge Dependencies
│   │   └── 15.1.6 — Defensive Security Requirements
│   │
│   ├── Lesson 15.2 — Smart Contract Vulnerabilities and Prevention
│   │   ├── 15.2.1 — Reentrancy Risk
│   │   ├── 15.2.2 — Broken Access Control
│   │   ├── 15.2.3 — Integer Arithmetic and Precision Risks
│   │   ├── 15.2.4 — Unsafe External Calls
│   │   ├── 15.2.5 — Unchecked Return Values
│   │   └── 15.2.6 — Transaction Ordering and Front-Running Risks
│   │
│   ├── Lesson 15.3 — Secure Smart Contract Design Patterns
│   │   ├── 15.3.1 — Role-Based Access Control
│   │   ├── 15.3.2 — Checks-Effects-Interactions and Reentrancy Guards
│   │   ├── 15.3.3 — Pull Payment Patterns
│   │   ├── 15.3.4 — Pausable Contracts and Circuit Breakers
│   │   ├── 15.3.5 — Safe Token Interaction Libraries
│   │   └── 15.3.6 — Least-Privilege Upgrade Controls
│   │
│   ├── Lesson 15.4 — Smart Contract Auditing and Verification
│   │   ├── 15.4.1 — Authorized Audit Scope
│   │   ├── 15.4.2 — Static Analysis Tool Concepts
│   │   ├── 15.4.3 — Fuzzing and Property-Based Testing
│   │   ├── 15.4.4 — Invariant and Formal Verification Concepts
│   │   ├── 15.4.5 — Finding Severity and Remediation
│   │   └── 15.4.6 — Retesting and Audit Documentation
│   │
│   └── Lesson 15.5 — Blockchain Incident Response and Operational Security
│       ├── 15.5.1 — Monitoring Abnormal Contract Events
│       ├── 15.5.2 — Privileged Key Protection
│       ├── 15.5.3 — Multisignature Emergency Controls
│       ├── 15.5.4 — Incident Containment Plans
│       ├── 15.5.5 — User Communication and Recovery
│       └── 15.5.6 — Responsible Vulnerability Disclosure
│
├── 16. Enterprise Blockchain, Privacy and Digital Identity
│   │
│   ├── Lesson 16.1 — Enterprise and Permissioned Blockchain
│   │   ├── 16.1.1 — Enterprise Trust Requirements
│   │   ├── 16.1.2 — Known Participants and Membership
│   │   ├── 16.1.3 — Permissioned Consensus
│   │   ├── 16.1.4 — Consortium Governance
│   │   ├── 16.1.5 — Shared Business Workflows
│   │   └── 16.1.6 — Blockchain Versus Conventional Databases
│   │
│   ├── Lesson 16.2 — Hyperledger Fabric Architecture
│   │   ├── 16.2.1 — Organizations and Membership Service Providers
│   │   ├── 16.2.2 — Peers and Ordering Service
│   │   ├── 16.2.3 — Channels and Private Data Collections
│   │   ├── 16.2.4 — Chaincode and World State
│   │   ├── 16.2.5 — Transaction Endorsement, Ordering and Validation
│   │   └── 16.2.6 — Enterprise Network Lifecycle
│   │
│   ├── Lesson 16.3 — Blockchain Privacy and Confidentiality
│   │   ├── 16.3.1 — Public Ledger Transparency
│   │   ├── 16.3.2 — Pseudonymity and Linkability
│   │   ├── 16.3.3 — Selective Disclosure
│   │   ├── 16.3.4 — Zero-Knowledge Proof Concepts
│   │   ├── 16.3.5 — Confidential Transactions and Private Data
│   │   └── 16.3.6 — Privacy-Preserving Application Design
│   │
│   ├── Lesson 16.4 — Decentralized Identity and Verifiable Credentials
│   │   ├── 16.4.1 — Decentralized Identifiers (DIDs)
│   │   ├── 16.4.2 — Issuer, Holder and Verifier Roles
│   │   ├── 16.4.3 — Verifiable Credential Structure
│   │   ├── 16.4.4 — Digital Signature Verification
│   │   ├── 16.4.5 — Credential Revocation and Status
│   │   └── 16.4.6 — Identity Privacy and Interoperability
│   │
│   └── Lesson 16.5 — Enterprise Applications and Governance
│       ├── 16.5.1 — Supply Chain Provenance
│       ├── 16.5.2 — Document and Credential Verification
│       ├── 16.5.3 — Asset Reconciliation
│       ├── 16.5.4 — On-Chain Evidence and Off-Chain Data Quality
│       ├── 16.5.5 — Data Retention and Regulatory Considerations
│       └── 16.5.6 — Evaluating Blockchain Suitability
│
├── 17. Blockchain Infrastructure, Data Engineering and Operations
│   │
│   ├── Lesson 17.1 — Blockchain Node Deployment and Management
│   │   ├── 17.1.1 — Execution and Consensus Node Requirements
│   │   ├── 17.1.2 — Genesis and Network Configuration
│   │   ├── 17.1.3 — Node Storage and Synchronization
│   │   ├── 17.1.4 — RPC Endpoint Management
│   │   ├── 17.1.5 — Node Upgrades and Backup
│   │   └── 17.1.6 — Operational Security and Access Control
│   │
│   ├── Lesson 17.2 — Blockchain Data Engineering
│   │   ├── 17.2.1 — Block and Transaction Data Schemas
│   │   ├── 17.2.2 — Event Log Extraction
│   │   ├── 17.2.3 — ETL and Streaming Pipelines
│   │   ├── 17.2.4 — Indexing and Historical Queries
│   │   ├── 17.2.5 — Reorganization-Aware Data Processing
│   │   └── 17.2.6 — Data Quality and Reconciliation
│   │
│   ├── Lesson 17.3 — Blockchain Observability and Analytics
│   │   ├── 17.3.1 — Node and Network Metrics
│   │   ├── 17.3.2 — Block Production Monitoring
│   │   ├── 17.3.3 — Transaction Failure and Latency Metrics
│   │   ├── 17.3.4 — Gas and Resource Usage Analysis
│   │   ├── 17.3.5 — Contract Event Monitoring
│   │   └── 17.3.6 — Dashboards and Alerting
│   │
│   ├── Lesson 17.4 — Blockchain Performance and Reliability Engineering
│   │   ├── 17.4.1 — Transaction Benchmark Design
│   │   ├── 17.4.2 — Throughput and Finality Measurement
│   │   ├── 17.4.3 — RPC Load Testing in a Lab
│   │   ├── 17.4.4 — Caching and Batch Requests
│   │   ├── 17.4.5 — Failure Recovery and High Availability
│   │   └── 17.4.6 — Performance, Cost and Security Tradeoffs
│   │
│   └── Lesson 17.5 — Protocol Governance and Production Lifecycle
│       ├── 17.5.1 — Blockchain Improvement Proposals
│       ├── 17.5.2 — Soft Forks and Hard Forks
│       ├── 17.5.3 — Network Upgrade Coordination
│       ├── 17.5.4 — Client Diversity and Compatibility
│       ├── 17.5.5 — Deployment and Monitoring Runbooks
│       └── 17.5.6 — Protocol Evolution and Risk Management
│
└── 18. Practical Blockchain Engineering Projects
    │
    ├── Lesson 18.1 — Build a Minimal Educational Blockchain
    │   ├── 18.1.1 — Block Data Structure
    │   ├── 18.1.2 — Cryptographic Hash Linking
    │   ├── 18.1.3 — Toy Transaction Ledger
    │   ├── 18.1.4 — Chain Validation
    │   ├── 18.1.5 — Simulated Consensus and Replication
    │   └── 18.1.6 — Demonstrating Tampering and Limitations
    │
    ├── Lesson 18.2 — Build and Test a Smart Contract Application
    │   ├── 18.2.1 — Contract Requirements and State Design
    │   ├── 18.2.2 — Solidity Contract Implementation
    │   ├── 18.2.3 — Access Control and Event Design
    │   ├── 18.2.4 — Unit and Invariant Tests
    │   ├── 18.2.5 — Local and Testnet Deployment
    │   └── 18.2.6 — Security Review and Documentation
    │
    ├── Lesson 18.3 — Build a Token and Wallet-Connected DApp
    │   ├── 18.3.1 — ERC-20 Test Token
    │   ├── 18.3.2 — Wallet Connectivity
    │   ├── 18.3.3 — Reading Balances and Allowances
    │   ├── 18.3.4 — Submitting Test Transfers
    │   ├── 18.3.5 — Transaction Status and Confirmation Handling
    │   └── 18.3.6 — Frontend Security and Permission Review
    │
    ├── Lesson 18.4 — Build a Decentralized Document Verification System
    │   ├── 18.4.1 — Document Hash Generation
    │   ├── 18.4.2 — On-Chain Hash Registration
    │   ├── 18.4.3 — Merkle Proof Verification
    │   ├── 18.4.4 — Decentralized Metadata Storage
    │   ├── 18.4.5 — Issuer and Verifier Workflows
    │   └── 18.4.6 — Privacy and Data Integrity Testing
    │
    └── Lesson 18.5 — End-to-End Blockchain Engineering Capstone
        ├── 18.5.1 — Assess Blockchain Suitability and Requirements
        ├── 18.5.2 — Design Ledger and Smart Contract Architecture
        ├── 18.5.3 — Implement Web3 Frontend and Data Pipeline
        ├── 18.5.4 — Threat Modeling and Contract Testing
        ├── 18.5.5 — Deploy to a Test Network and Monitor
        └── 18.5.6 — Final Architecture, Security and Performance Report
```
